import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RefreshCw, Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import agent from '../../api/agent';

interface SkinAnalysis {
    key: string;
    type: string;
    insight: string;
    color: string;
    valR: number;
    valH: number;
}

interface Props {
    onSkip?: () => void;
    onComplete?: (analysis: SkinAnalysis, products: any[]) => void;
}

const FaceScanner: React.FC<Props> = ({ 
    onSkip = () => window.history.back(), 
    onComplete 
}) => {
    const [image, setImage] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [status, setStatus] = useState("IDLE");
    const [analysis, setAnalysis] = useState<SkinAnalysis | null>(null);
    const [recommendedProducts, setRecommendedProducts] = useState<any[]>([]);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const navigate = useNavigate();

    const runDermalAnalysis = (imgElement: HTMLImageElement): SkinAnalysis | undefined => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return undefined;
        canvas.width = 100;
        canvas.height = 100;
        ctx.drawImage(imgElement, 0, 0, 100, 100);
        const data = ctx.getImageData(0, 0, 100, 100).data;
        let r = 0, g = 0, b = 0;
        for (let i = 0; i < data.length; i += 4) {
            r += data[i]; g += data[i + 1]; b += data[i + 2];
        }
        const count = data.length / 4;
        const avgR = r / count;
        const avgG = g / count;
        const avgB = b / count;
        const brightness = (avgR + avgG + avgB) / 3;
        const isActuallyRed = avgR > avgG + 35 && avgR > avgB + 35;
        const isVeryBright = brightness > 185;
        const isBalanced = Math.abs(avgR - avgG) < 20 && Math.abs(avgG - avgB) < 20;
        const isDull = brightness < 135;
        const isDesaturated = Math.abs(avgR - avgG) < 10; 

        if (isActuallyRed && !isVeryBright) {
            return { key: "sensitive", type: "Akne / Inflamacija", insight: "Detektovano odstupanje crvenih tonova. Barijera je pod stresom.", color: "#E11D48", valR: 85, valH: 30 };
        } else if (isDull && isDesaturated) {
            return { key: "dry", type: "Dehidrirana / Umorna", insight: "Nizak stepen luminoznosti ukazuje na nedostatak vlage.", color: "#D97706", valR: 15, valH: 18 };
        } else if (isVeryBright || (isBalanced && brightness > 150)) {
            return { key: "normal", type: "Čisto lice / Glass Skin", insight: "Optimalna refleksija svetlosti. Koža je hidrirana.", color: "#A5C16D", valR: 5, valH: 95 };
        } else {
            return { key: "oily", type: "Mešovita / Balansirana", insight: "Stabilna pigmentacija. Potreban je balans sebuma.", color: "#4A5D23", valR: 35, valH: 50 };
        }
    };

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setImage(url);
        setIsScanning(true);
        const img = new Image();
        img.src = url;
        img.onload = async () => {
            setStatus("SKENIRANJE STRUKTURE...");
            await new Promise(r => setTimeout(r, 1200));
            const result = runDermalAnalysis(img);
            if (result) {
                setAnalysis(result);
                setStatus("DOHVATANJE SASTOJAKA...");
                try {
                    const products = await agent.Products.getSmart(result.key);
                    setRecommendedProducts(products); 
                } catch (error) {
                    console.error(error);
                }
                setStatus("ANALIZA ZAVRŠENA");
            }
            setIsScanning(false);
        };
    };

    const finalizeAnalysis = async () => {
        if (analysis) {
            try {
                await agent.Account.updateSkinType(analysis.key);
                if (onComplete) onComplete(analysis, recommendedProducts);
                navigate('/dashboard', { 
                    state: { 
                        incomingProducts: recommendedProducts, 
                        analysisType: analysis.type 
                    } 
                });
            } catch (error) {
                navigate('/dashboard', { 
                    state: { 
                        incomingProducts: recommendedProducts, 
                        analysisType: analysis.type 
                    } 
                });
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#FBFBF9] text-[#2D3A15] p-6 md:p-20 font-sans">
            <canvas ref={canvasRef} className="hidden" />
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div className="relative">
                    <div className="aspect-[3/4] bg-white rounded-[60px] border border-[#E9EBE0] overflow-hidden shadow-2xl relative">
                        {!image ? (
                            <label className="flex flex-col items-center justify-center h-full cursor-pointer hover:bg-stone-50 transition-all">
                                <input type="file" onChange={handleUpload} hidden accept="image/*" />
                                <div className="w-20 h-20 bg-[#FBFBF9] rounded-full flex items-center justify-center mb-6 border border-[#E9EBE0]">
                                    <Camera className="text-[#A5C16D]" size={30} />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Otpremiti portret</span>
                            </label>
                        ) : (
                            <div className="h-full relative">
                                <img src={image} className={`w-full h-full object-cover ${isScanning ? 'brightness-50 grayscale' : ''}`} alt="Profile" />
                                {isScanning && <motion.div animate={{ top: ["0%", "100%", "0%"] }} transition={{ duration: 3, repeat: Infinity }} className="absolute inset-x-0 h-[2px] bg-[#A5C16D] shadow-[0_0_20px_#A5C16D] z-10" />}
                                {!isScanning && analysis && (
                                    <>
                                        <Marker top="30%" left="50%" label="HIDRATACIJA" />
                                        <Marker top="55%" left="40%" label="TEKSTURA" />
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                    {!image && <button onClick={onSkip} className="w-full mt-8 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-stone-800 transition-colors">Preskoči i popuni kviz →</button>}
                </div>
                <div className="flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        {isScanning ? (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                <Activity className="text-[#A5C16D] animate-spin" />
                                <h2 className="text-3xl font-serif italic">{status}</h2>
                            </motion.div>
                        ) : analysis ? (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#A5C16D]">Analiza Završena</span>
                                    <h2 className="text-5xl font-serif italic mt-2">{analysis.type}</h2>
                                    <p className="mt-4 text-[#4A5D23]/60 italic leading-relaxed">"{analysis.insight}"</p>
                                </div>
                                <div className="space-y-4 pt-6 border-t border-[#E9EBE0]">
                                    <div className="grid grid-cols-1 gap-3">
                                        {recommendedProducts.slice(0, 3).map((p: any) => (
                                            <div key={p._id} className="p-4 bg-white border border-[#E9EBE0] rounded-3xl flex items-center gap-4">
                                                <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center shrink-0">
                                                    <img src={p.imageUrl} className="max-h-10 object-contain" alt={p.name} />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-[10px] font-bold uppercase">{p.name}</h4>
                                                    <p className="text-[8px] text-stone-400 uppercase">{p.category}</p>
                                                </div>
                                                <ArrowRight size={14} className="text-stone-300" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button onClick={finalizeAnalysis} className="flex-1 bg-[#2D3A15] text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px]">Dodaj u personalnu rutinu</button>
                                    <button onClick={() => {setImage(null); setAnalysis(null);}} className="p-5 border border-[#E9EBE0] rounded-2xl hover:bg-white transition-all"><RefreshCw size={18} /></button>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="space-y-6">
                                <h2 className="text-5xl font-serif leading-tight">Inteligentni <br /> <span className="italic text-[#A5C16D]">Skin-Scanner.</span></h2>
                                <p className="text-stone-400 text-sm max-w-sm">Algoritam identifikuje tri ključna parametra: nivo inflamacije, epidermalnu vlagu i luminoznost tena.</p>
                                <div className="flex items-center gap-4 text-[#A5C16D] pt-4"><ShieldCheck size={20} /><span className="text-[10px] font-black uppercase tracking-widest">Podaci ostaju lokalni</span></div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const Marker = ({ top, left, label }: any) => (
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ top, left }} className="absolute z-20 -translate-x-1/2">
        <div className="w-3 h-3 bg-white border-2 border-[#A5C16D] rounded-full shadow-[0_0_10px_#A5C16D] animate-pulse" />
        <div className="ml-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded border text-[8px] font-bold uppercase tracking-tighter whitespace-nowrap">{label}</div>
    </motion.div>
);

export default FaceScanner;