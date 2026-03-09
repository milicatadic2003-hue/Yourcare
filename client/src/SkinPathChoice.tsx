import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ClipboardList, Sparkles } from 'lucide-react';

const SkinPathChoice = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#FBFBF9] font-['Montserrat']">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Opcija 1: AI SKENER */}
        <div 
          onClick={() => navigate('/face-scanner')}
          className="group cursor-pointer bg-white p-10 rounded-[40px] border border-[#E9EBE0] shadow-sm hover:shadow-xl hover:border-[#A5C16D] transition-all flex flex-col items-center text-center space-y-6"
        >
          <div className="w-20 h-20 bg-[#F2F6F2] rounded-full flex items-center justify-center text-[#4A5D23] group-hover:bg-[#4A5D23] group-hover:text-white transition-all">
            <Camera size={32} />
          </div>
          <h2 className="text-2xl font-bold text-[#2D3A15]">AI Analiza Lica</h2>
          <p className="text-sm text-stone-500 leading-relaxed">
            Slikajte se i dozvolite našem AI-u da analizira vašu kožu u realnom vremenu. Najbrži način do rutine.
          </p>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#A5C16D]">Traje 30 sekundi</span>
        </div>

        {/* Opcija 2: KVIZ */}
        <div 
          onClick={() => navigate('/skin-quiz')}
          className="group cursor-pointer bg-white p-10 rounded-[40px] border border-[#E9EBE0] shadow-sm hover:shadow-xl hover:border-[#A5C16D] transition-all flex flex-col items-center text-center space-y-6"
        >
          <div className="w-20 h-20 bg-[#F2F6F2] rounded-full flex items-center justify-center text-[#4A5D23] group-hover:bg-[#4A5D23] group-hover:text-white transition-all">
            <ClipboardList size={32} />
          </div>
          <h2 className="text-2xl font-bold text-[#2D3A15]">Standardni Kviz</h2>
          <p className="text-sm text-stone-500 leading-relaxed">
            Odgovorite na nekoliko pitanja o vašim navikama i simptomima. Idealno ako ne želite koristiti kameru.
          </p>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#A5C16D]">Traje 2 minuta</span>
        </div>

      </div>

      {/* Dekorativni tekst u pozadini */}
      <div className="absolute bottom-10 text-center opacity-30">
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Nega.AI • Personalizovana nauka o koži</p>
      </div>
    </div>
  );
};

export default SkinPathChoice;