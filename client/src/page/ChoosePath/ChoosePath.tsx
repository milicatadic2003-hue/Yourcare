import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, Fingerprint, Sparkles, ArrowRight, LayoutGrid } from 'lucide-react';
import agent from 'api/agent';

const ChoosePath = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FBFBF9] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#A5C16D]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-[#D1E0B0]/10 blur-[100px] rounded-full" />
      </div>

      <div className="w-full max-w-5xl z-10">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#A5C16D]" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#A5C16D]">Metoda Analize</span>
            <div className="h-[1px] w-8 bg-[#A5C16D]" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-serif italic text-[#2D3A15] tracking-tight">
            Izaberite vaš <span className="font-light">put do sjaja.</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <PathCard 
            onClick={() => navigate('/face-scanner')}
            icon={<Camera size={32} strokeWidth={1.2} />}
            title="Biometrijski Scan"
            subtitle="AI VIZIJA"
            description="Najsavremenija tehnologija mapiranja lica. Naš algoritam analizira teksturu i ton kože u realnom vremenu."
            cta="Aktiviraj Kameru"
          />

          <PathCard 
            onClick={() => navigate('/skin-quiz')}
            icon={<Fingerprint size={32} strokeWidth={1.2} />}
            title="Analitički Profil"
            subtitle="DERMA PROTOKOL"
            description="Precizno definisanje tipa kože kroz naučno utemeljene parametre. Idealno za personalizaciju rutine."
            cta="Definiši Profil"
          />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-12 flex justify-center">
            <button 
                onClick={async () => {
                    const allProducts = await agent.Products.list();
                    navigate('/dashboard', { state: { incomingProducts: allProducts } });
                }}
                className="flex items-center gap-3 text-[#2D3A15]/40 hover:text-[#A5C16D] transition-colors font-black uppercase tracking-[0.2em] text-[9px]"
            >
                <LayoutGrid size={14} /> Nastavi bez analize (Pregledaj sve proizvode)
            </button>
        </motion.div>
      </div>
    </div>
  );
};

const PathCard = ({ icon, title, subtitle, description, cta, onClick }: any) => (
  <motion.div 
    whileHover={{ y: -12 }}
    onClick={onClick}
    className="group cursor-pointer bg-white rounded-[60px] p-12 border border-[#F0F2E8] shadow-[0_10px_50px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(165,193,109,0.1)] hover:border-[#A5C16D]/30 transition-all duration-700 relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#A5C16D]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    <div className="relative z-10">
      <div className="mb-10 text-[#A5C16D] group-hover:scale-110 transition-transform duration-500 origin-left">{icon}</div>
      <div className="space-y-4 mb-10">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#A5C16D] opacity-70">{subtitle}</h4>
        <h2 className="text-3xl font-serif italic text-[#2D3A15]">{title}</h2>
        <p className="text-[#4A5D23]/60 leading-relaxed text-sm font-medium">{description}</p>
      </div>
      <div className="flex items-center gap-4 text-[#2D3A15] font-black uppercase tracking-widest text-[10px]">
        <span className="group-hover:mr-4 transition-all duration-500">{cta}</span>
        <ArrowRight size={16} className="text-[#A5C16D] group-hover:translate-x-2 transition-transform duration-500" />
      </div>
    </div>
  </motion.div>
);

export default ChoosePath;