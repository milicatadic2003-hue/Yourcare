import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Tag, Sparkles, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  product: any;
  onSelect: () => void; 
  index: number;
}

const ProductCard: React.FC<Props> = ({ product, onSelect, index }) => {
  const navigate = useNavigate();

  const handleGoToDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/product/${product._id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1, 
        ease: [0.21, 0.45, 0.32, 0.9] 
      }}
      className="group bg-white rounded-[48px] p-5 border border-[#F0F2E8] hover:border-[#A5C16D]/30 transition-all duration-700 relative overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_60px_rgba(165,193,109,0.12)]"
    >
      <button 
        onClick={handleGoToDetails}
        className="absolute top-6 right-6 z-30 p-3 bg-white/50 backdrop-blur-md rounded-full border border-[#E9EBE0] opacity-0 group-hover:opacity-100 hover:bg-[#2D3A15] hover:text-white transition-all duration-300"
      >
        <ArrowUpRight size={18} />
      </button>

      <div className="absolute top-5 left-5 z-20">
        <div className="flex items-center gap-1.5 bg-[#2D3A15] px-3 py-1.5 rounded-full shadow-lg">
          <Tag size={10} className="text-[#A5C16D]" />
          <span className="text-[#A5C16D] text-[9px] font-black uppercase tracking-widest leading-none">
            -20% AKTIVNO
          </span>
        </div>
      </div>

      <div 
        onClick={handleGoToDetails}
        className="aspect-[4/5] mb-8 overflow-hidden rounded-[36px] bg-[#F8F9F3] flex items-center justify-center p-10 relative group-hover:bg-[#F2F4E8] transition-colors duration-500 cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[#A5C16D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-contain z-10 drop-shadow-2xl group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-1000 ease-out" 
        />
        
        <div className="absolute bottom-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 translate-y-2 group-hover:translate-y-0">
            <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#2D3A15] shadow-sm">
                Pogledaj Detalje
            </span>
        </div>
      </div>

      <div className="px-2 pb-2 space-y-3">
        <div className="space-y-1 cursor-pointer" onClick={handleGoToDetails}>
          <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#A5C16D]/80">
            {product.brand}
          </h4>
          <h3 className="text-2xl font-serif italic text-[#2D3A15] leading-tight group-hover:text-[#4A5D23] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>
        
        <div className="flex items-end justify-between pt-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-[#2D3A15] tracking-tighter">
                    {(product.price * 0.8).toFixed(0)} <small className="text-[10px] font-medium opacity-60">RSD</small>
                </span>
                <span className="text-xs text-gray-300 line-through">
                    {product.price}
                </span>
            </div>
            <div className="flex items-center gap-1.5">
                <Sparkles size={10} className="text-[#A5C16D]" />
                <p className="text-[9px] font-bold text-[#A5C16D] uppercase tracking-wider">
                    AI Preporuka
                </p>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}
            className="relative flex items-center justify-center w-14 h-14 z-30"
          >
             <div className="absolute inset-0 bg-[#2D3A15] rounded-[22px] group-hover:rotate-12 transition-transform duration-500" />
             <div className="absolute inset-0 bg-[#A5C16D] rounded-[22px] scale-0 group-hover:scale-100 transition-transform duration-500 delay-75 group-hover:rotate-0" />
             <Plus size={24} className="relative z-10 text-white group-hover:text-[#2D3A15] transition-colors duration-500" />
          </motion.button>
        </div>
      </div>

      <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#A5C16D]/5 rounded-full blur-2xl pointer-events-none" />
    </motion.div>
  );
};

export default ProductCard;