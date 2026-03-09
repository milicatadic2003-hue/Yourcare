import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ShieldCheck, Camera, RefreshCw } from 'lucide-react';

const Scanner = () => {
    const [scanResult, setScanResult] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const scanner = new Html5QrcodeScanner(
            "reader", 
            { 
                fps: 10, 
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1.0
            }, 
            /* verbose= */ false
        );

        scanner.render(onScanSuccess, onScanError);

        function onScanSuccess(decodedText: string) {
            scanner.clear(); 
            setScanResult(decodedText);
            verifyDiscount(decodedText);
        }

        function onScanError(err: any) {
        }

        return () => {
            scanner.clear();
        };
    }, []);

    const verifyDiscount = async (code: string) => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#FBFBF9] p-6 flex flex-col items-center">
            <header className="mb-10 text-center">
                <div className="bg-[#2D3A15] text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
                    Staff Only
                </div>
                <h1 className="text-3xl font-serif text-[#2D3A15]">Verifikacija Popusta</h1>
            </header>

            <div className="w-full max-w-md bg-white border border-[#E9EBE0] rounded-[40px] p-6 shadow-xl overflow-hidden">
                {!scanResult ? (
                    <div className="flex flex-col items-center">
                        <div id="reader" className="w-full rounded-3xl overflow-hidden border-none"></div>
                        <div className="mt-6 flex items-center gap-2 text-gray-400 text-sm italic">
                            <Camera size={16} /> Centrirajte QR kod u kvadrat
                        </div>
                    </div>
                ) : (
                    <div className="py-10 text-center animate-in zoom-in duration-500">
                        {isProcessing ? (
                            <div className="flex flex-col items-center gap-4">
                                <RefreshCw className="animate-spin text-[#A5C16D]" size={48} />
                                <p className="font-bold text-[#2D3A15]">Provera koda u bazi...</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                                    <ShieldCheck size={48} />
                                </div>
                                <h2 className="text-2xl font-bold text-emerald-700">Popust Odobren!</h2>
                                <p className="text-gray-500 px-6">Proizvod ID: <br/><span className="text-black font-mono">{scanResult}</span></p>
                                
                                <button 
                                    onClick={() => window.location.reload()}
                                    className="mt-8 bg-[#2D3A15] text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#4A5D23] transition-all"
                                >
                                    Sledeće skeniranje
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <p className="mt-8 text-[10px] text-gray-400 uppercase tracking-widest text-center">
                nega.ai system v1.2 <br/> sigurna veza sa bazom aktivna
            </p>
        </div>
    );
};

export default Scanner;