import React from 'react';
import { useBasket } from '../../context/BasketContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, Tag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import agent from '../../api/agent';
import { toast } from 'react-toastify';

const BasketPage = () => {
  const { basket, setBasket, itemCount } = useBasket();
  const navigate = useNavigate();

  const handleQuantityChange = async (productId: string, delta: number) => {
    try {
      const updatedBasket = await agent.BasketActions.updateQuantity(productId, delta);
      setBasket(updatedBasket);
    } catch (error) {
      toast.error("Greška pri ažuriranju količine");
    }
  };

  const handleRemove = async (productId: string) => {
    try {
      const updatedBasket = await agent.BasketActions.removeItem(productId);
      setBasket(updatedBasket);
      toast.info("Proizvod uklonjen iz korpe");
    } catch (error) {
      toast.error("Greška pri brisanju proizvoda");
    }
  };

  const subtotal = basket?.items?.reduce((sum, item) => {
    const price = item?.productId?.price || item?.priceAtPurchase || 0;
    return sum + (price * item.quantity);
  }, 0) || 0;

  const totalSavings = basket?.items?.reduce((sum, item) => {
    if (!item.productId) return sum;
    const originalPrice = item.productId.price || 0;
    const actualPrice = item.priceAtPurchase || originalPrice;
    const savingsPerUnit = originalPrice > actualPrice ? originalPrice - actualPrice : 0;
    return sum + (savingsPerUnit * item.quantity);
  }, 0) || 0;

  const finalTotal = subtotal - totalSavings;

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#2D3A15] pb-20">
      <div className="max-w-7xl mx-auto px-8 py-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h1 className="text-5xl md:text-6xl font-serif italic tracking-tight">Tvoja Korpa</h1>
          </div>
          <div className="flex items-center gap-4 text-stone-400">
            <ShoppingBag size={20} />
            <span className="text-[12px] font-black uppercase tracking-widest">{itemCount} STAVKI</span>
          </div>
        </div>

        {itemCount === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[60px] border border-[#E9EBE0] p-20 text-center shadow-sm">
            <div className="w-20 h-20 bg-[#F2F4E8] rounded-full flex items-center justify-center mx-auto mb-6 text-[#A5C16D]">
                <ShoppingBag size={32} />
            </div>
            <h2 className="text-3xl font-serif italic mb-4 text-[#2D3A15]">Tvoja korpa je trenutno prazna</h2>
            <p className="text-gray-400 mb-8 max-w-xs mx-auto">Izgleda da još uvek nisi dodala ništa u svoju rutinu nege.</p>
            <button onClick={() => navigate('/dashboard')} className="bg-[#2D3A15] text-white px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#4A5D23] transition-all active:scale-95 shadow-lg shadow-black/10">
              Otkrij preporuke
            </button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode='popLayout'>
                {basket?.items.map((item) => {

                  if (!item.productId) return null;

                  const currentPrice = item.productId.price;
                  const purchasePrice = item.priceAtPurchase;
                  const hasDiscount = purchasePrice < currentPrice;
                  
                  return (
                    <motion.div 
                      key={item.productId._id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, x: -20 }}
                      className="bg-white p-6 md:p-8 rounded-[40px] border border-[#E9EBE0] flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                      {hasDiscount && (
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#A5C16D]" />
                      )}

                      <div className="w-32 h-32 bg-[#FBFBFB] rounded-3xl p-4 flex items-center justify-center border border-[#F2F4E8]">
                        <img src={item.productId.imageUrl} alt={item.productId.name} className="max-h-full object-contain" />
                      </div>

                      <div className="flex-1 text-center md:text-left">
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#A5C16D] mb-1 block">{item.productId.brand}</span>
                        <h3 className="text-xl font-serif italic mb-2 text-[#2D3A15]">{item.productId.name}</h3>
                        
                        <div className="flex items-center justify-center md:justify-start gap-3">
                          <p className="text-lg font-bold text-[#2D3A15]">{purchasePrice} RSD</p>
                          {hasDiscount && (
                            <div className="flex items-center gap-1 text-[9px] font-black text-[#4A5D23] bg-[#F2F4E8] px-2 py-1 rounded-full border border-[#E9EBE0]">
                              <Tag size={10} /> AKCIJSKA CENA
                            </div>
                          )}
                        </div>
                        {hasDiscount && (
                          <p className="text-[10px] text-gray-300 line-through mt-1">Standardna cena: {currentPrice} RSD</p>
                        )}
                      </div>

                      <div className="flex items-center gap-5 bg-[#FBFBF9] rounded-full p-2 border border-[#E9EBE0]">
                        <button 
                          onClick={() => handleQuantityChange(item.productId._id, -1)}
                          disabled={item.quantity <= 1}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 ${item.quantity <= 1 ? 'text-gray-200' : 'hover:bg-white hover:shadow-sm'}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(item.productId._id, 1)}
                          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all active:scale-90"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button 
                        onClick={() => handleRemove(item.productId._id)}
                        className="p-4 text-stone-200 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-[#2D3A15] text-[#FBFBF9] p-10 rounded-[50px] sticky top-12 shadow-2xl overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] mb-10 border-b border-white/10 pb-4 flex items-center gap-2">
                    <Sparkles size={14} /> Rezime Porudžbine
                </h3>

                <div className="space-y-6 mb-12">
                  <div className="flex justify-between text-white/50 text-sm">
                    <span className="italic">Međuzbir</span>
                    <span className="font-bold">{subtotal} RSD</span>
                  </div>

                  {totalSavings > 0 && (
                    <div className="flex justify-between text-[#A5C16D] text-sm font-bold">
                      <span className="flex items-center gap-2 italic"> <Tag size={14}/> Ukupna ušteda</span>
                      <span>-{totalSavings} RSD</span>
                    </div>
                  )}

                  <div className="flex justify-between text-white/50 text-sm">
                    <span className="italic">Dostava</span>
                    <span className="font-bold">Besplatna</span>
                  </div>

                  <div className="pt-8 border-t border-white/10 flex justify-between items-end">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/30 block mb-1">Ukupno za uplatu</span>
                        <span className="text-4xl font-serif italic text-white">{finalTotal} <small className="text-sm not-italic opacity-50">RSD</small></span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#A5C16D] text-[#2D3A15] py-6 rounded-[24px] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-white hover:scale-[1.02] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 group">
                  Nastavi na plaćanje
                </button>
                
                <p className="text-[9px] text-white/30 text-center mt-6 uppercase tracking-widest">Sigurna kupovina • 24/7 Podrška</p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default BasketPage;