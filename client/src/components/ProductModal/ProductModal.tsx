import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Tag, Smartphone } from 'lucide-react';
import { Product } from '../../model/product';
import { useBasket } from '../../context/BasketContext';
import agent from '../../api/agent';
import { toast } from 'react-toastify';

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: Props) => {
  const { setBasket } = useBasket();

  if (!isOpen || !product) return null;

  const handleAddWithDiscount = async () => {
    try {
      const updatedBasket = await agent.BasketActions.addItem(product._id, 1, 20);
      setBasket(updatedBasket);
      toast.success(`${product.name} dodat u korpu sa 20% popusta!`, {
        icon: <Tag className="text-[#A5C16D]" />,
        style: { borderRadius: '20px', background: '#2D3A15', color: '#fff' }
      });
      onClose();
    } catch (error) {
      toast.error("Greška pri aktivaciji popusta.");
      console.error(error);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row border border-white/20">
        
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors shadow-sm"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 bg-[#F2F4E8] p-8 flex items-center justify-center relative overflow-hidden">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-auto max-h-[300px] object-contain mix-blend-multiply relative z-10" 
          />
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-[#A5C16D]/10 rounded-full blur-3xl" />
        </div>

        <div className="w-full md:w-1/2 p-10 flex flex-col">
          <div className="mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A5C16D] mb-2 block">
                {product.brand}
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#2D3A15] leading-tight">
                {product.name}
            </h2>
          </div>

          <div className="bg-[#FAFBF6] border border-[#E9EBE0] rounded-3xl p-6 mb-8 text-center relative overflow-hidden group">
            <div className="flex justify-center mb-4 bg-white p-2 inline-block rounded-xl mx-auto shadow-sm relative z-10 transition-transform group-hover:scale-105 duration-500">
              <QRCodeSVG 
                value={`https://tvojanega.ai/redeem/${product._id}`} 
                size={110}
                fgColor="#2D3A15"
                level="H"
              />
            </div>
            <div className="flex items-center justify-center gap-2 text-[#4A5D23] font-bold text-sm mb-1 uppercase tracking-tighter relative z-10">
              <Tag size={16} className="animate-pulse" /> Popust -20% Aktivan
            </div>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest relative z-10">Skeniraj ili dodaj u korpu</p>
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <div className="flex justify-between items-end mb-2">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 line-through tracking-wider">
                  {product.price} RSD
                </span>
                <span className="text-xs opacity-50 italic text-[#2D3A15]">Cena sa popustom:</span>
              </div>
              <span className="text-3xl font-black text-[#4A5D23]">
                {(product.price * 0.8).toFixed(0)} <small className="text-xs">RSD</small>
              </span>
            </div>
            
            <button 
              onClick={handleAddWithDiscount}
              className="w-full bg-[#2D3A15] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#4A5D23] transition-all active:scale-95 shadow-lg shadow-black/10 group"
            >
              <Smartphone size={18} className="group-hover:rotate-12 transition-transform" /> 
              Sačuvaj popust u korpu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;