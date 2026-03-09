import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Sparkles, Clock, CheckCircle2, Navigation, ShoppingBag } from 'lucide-react';
import { toast } from 'react-toastify';
import agent from '../../api/agent';
import { useBasket } from '../../context/BasketContext'; 

interface Product {
  _id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
  detail?: string;
  timeOfDay?: string;
  steps?: string;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { setBasket } = useBasket(); 
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const locations = [
    { name: 'Lilly Drogerie', address: 'Knez Mihailova 47, Beograd', status: 'Dostupno' },
    { name: 'DM Market', address: 'Terazije 12, Beograd', status: 'Nisko stanje' },
    { name: 'Benu Apoteka', address: 'Trg Slavija, Beograd', status: 'Dostupno' },
    { name: 'Lilly Drogerie', address: 'Bulevar kralja Aleksandra 82, Beograd', status: 'Dostupno' }
  ];
  
  const [activeLocation, setActiveLocation] = useState(locations[0]);

  useEffect(() => {
    if (id) {
      setLoading(true);
      agent.Products.details(id)
        .then((data) => setProduct(data))
        .catch((err) => console.error("Greška pri učitavanju proizvoda:", err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!product?._id) return;

    try {
      const updatedBasket = await agent.BasketActions.addItem(product._id, 1);
      

      if (setBasket) {
        setBasket(updatedBasket);
      }
      
      toast.success(`${product.name} dodat u korpu!`, {
        icon: <ShoppingBag size={16} className="text-[#A5C16D]" />,
        style: { 
          borderRadius: '24px', 
          background: '#2D3A15', 
          color: '#FBFBF9',
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase'
        }
      });
      
    } catch (error: any) {
      console.error("Greška pri dodavanju:", error);
      
      // Ako je greška 401, znači da token nije poslat ili je nevažeći
      if (error.response?.status === 401) {
        toast.error("Morate biti ulogovani da biste dodali u korpu.");
      } else {
        toast.error("Nije uspelo dodavanje u korpu.");
      }
    }
  };

  const getMapUrl = (address: string) => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center font-serif italic text-2xl gap-4 bg-[#FBFBF9]">
      <div className="w-12 h-12 border-4 border-[#A5C16D] border-t-transparent rounded-full animate-spin" />
      Učitavanje...
    </div>
  );

  if (!product) return (
    <div className="h-screen flex items-center justify-center">Proizvod nije pronađen.</div>
  );

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#2D3A15] pb-32">
      <nav className="p-8 flex justify-between items-center max-w-7xl mx-auto sticky top-0 bg-[#FBFBF9]/80 backdrop-blur-md z-50">
        <button onClick={() => navigate(-1)} className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
          <div className="w-8 h-8 rounded-full border border-[#E9EBE0] flex items-center justify-center group-hover:bg-[#2D3A15] group-hover:text-white transition-all">
            <ArrowLeft size={14} />
          </div>
          Nazad
        </button>
        <div className="text-[12px] font-serif italic text-stone-400 uppercase tracking-wider">
          Tvoja Nega / {product.category}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 pt-10">
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            <div className="bg-white rounded-[80px] border border-[#E9EBE0] p-16 aspect-square flex items-center justify-center shadow-sm relative overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="max-h-full object-contain z-10 hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#A5C16D]/5 rounded-full blur-[100px]" />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-6 bg-white rounded-3xl border border-[#E9EBE0] flex items-center gap-4">
                <Clock className="text-[#A5C16D]" size={20} />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-stone-400">Vreme korišćenja</p>
                  <p className="text-sm font-bold">{product.timeOfDay || "Oba"}</p>
                </div>
              </div>
              <div className="p-6 bg-white rounded-3xl border border-[#E9EBE0] flex items-center gap-4">
                <MapPin className="text-[#A5C16D]" size={20} />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-stone-400">Status</p>
                  <p className="text-sm font-bold truncate">Dostupno odmah</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles size={18} className="text-[#A5C16D]" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em] text-[#A5C16D]">{product.brand}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-serif italic mb-6 leading-tight">{product.name}</h1>
            
            <div className="flex items-end gap-6 mb-10">
                <p className="text-4xl font-light text-[#2D3A15]">{product.price} <span className="text-sm font-black uppercase">RSD</span></p>
                <button 
                    onClick={handleAddToCart}
                    className="hidden md:flex items-center gap-3 bg-[#2D3A15] text-white px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#A5C16D] transition-colors shadow-xl"
                >
                  <ShoppingBag size={16} /> Dodaj u korpu
                </button>
            </div>

            <div className="space-y-12">
              <section>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] mb-4 border-b border-[#E9EBE0] pb-2 text-stone-400">O Formuli</h3>
                <p className="text-lg text-[#4A5D23]/80 leading-relaxed font-light italic">
                  {product.detail || product.description}
                </p>
              </section>

              {product.steps && (
                <section className="bg-[#2D3A15] text-[#F2F4EB] p-8 rounded-[40px] shadow-xl relative overflow-hidden group">
                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <CheckCircle2 size={20} className="text-[#A5C16D]" />
                    <h3 className="text-[11px] font-black uppercase tracking-[0.2em]">Ritual Primene</h3>
                  </div>
                  <p className="text-sm leading-relaxed opacity-90 italic relative z-10">
                    {product.steps}
                  </p>
                </section>
              )}
            </div>
          </motion.div>
        </div>

        <motion.section 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="mt-32"
        >
          <div className="bg-white rounded-[60px] border border-[#E9EBE0] overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-3">
              
              <div className="p-12 flex flex-col justify-between border-r border-[#E9EBE0] bg-white">
                <div>
                  <div className="flex items-center gap-2 text-[#A5C16D] mb-4">
                    <Navigation size={18} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Store Locator</span>
                  </div>
                  <h2 className="text-4xl font-serif italic mb-6">Pronađi u blizini</h2>
                  
                  <div className="space-y-3">
                    {locations.map((loc, i) => (
                      <button 
                        key={i} 
                        onClick={() => setActiveLocation(loc)}
                        className={`w-full text-left p-5 rounded-3xl border transition-all duration-300 ${
                          activeLocation.address === loc.address 
                          ? 'border-[#A5C16D] bg-[#A5C16D]/5' 
                          : 'border-transparent hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <p className={`text-[11px] font-black uppercase tracking-widest ${activeLocation.address === loc.address ? 'text-[#A5C16D]' : 'text-[#2D3A15]'}`}>{loc.name}</p>
                          <span className="text-[7px] font-bold uppercase text-stone-400">{loc.status}</span>
                        </div>
                        <p className="text-[10px] text-stone-400">{loc.address}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 h-[600px] bg-[#f0f0f0]">
                <iframe
                  key={activeLocation.address}
                  title="Google Maps"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  src={getMapUrl(activeLocation.address)}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-xl border-t border-[#E9EBE0] z-[100]">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-[#2D3A15] text-white py-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-transform"
          >
            <ShoppingBag size={18} /> Dodaj u korpu — {product.price} RSD
          </button>
      </div>
    </div>
  );
};

export default ProductDetail;