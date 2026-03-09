import React, { useEffect, useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Sun, Moon, LogOut, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import agent from '../../api/agent';
import { Product } from '../../model/product';
import { User } from '../../model/user';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductModal from '../../components/ProductModal/ProductModal';
import { useBasket } from '../../context/BasketContext';

const UnifiedDashboard = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { itemCount } = useBasket(); 
    const navigate = useNavigate();
    const location = useLocation();
    
    const incomingProducts = location.state?.incomingProducts;
    const analysisType = location.state?.analysisType;

    const handleLogout = useCallback(() => {
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');
        toast.success("Uspešno ste se odjavili");
        navigate('/login', { replace: true });
        window.location.reload();
    }, [navigate]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const response = await agent.Account.getMe();
            setUser(response.user);
            localStorage.setItem('user', JSON.stringify(response.user)); 
            
            let fetchedProducts: Product[] = [];
            
            if (incomingProducts && incomingProducts.length > 0) {
                fetchedProducts = incomingProducts;
            } else if (analysisType) {
                fetchedProducts = await agent.Products.getSmart(analysisType);
            } else {
                const recResponse = await agent.Account.getSavedRecommendations();
                fetchedProducts = recResponse.recommendations || [];
            }
            
            setProducts(fetchedProducts);
        } catch (error: any) {
            console.error("Dashboard error:", error);
            if (error.response?.status === 401) {
                handleLogout();
            } else {
                toast.warning("Trenutno ne možemo da učitamo vašu rutinu.");
            }
        } finally {
            setLoading(false);
        }
    }, [incomingProducts, analysisType, handleLogout]);

    useEffect(() => {
        fetchData();
    }, [fetchData, location.key]);

    const morningRoutine = products.filter(p => p.timeOfDay === 'Jutro' || p.timeOfDay === 'Oba');
    const eveningRoutine = products.filter(p => p.timeOfDay === 'Veče' || p.timeOfDay === 'Oba');

    if (loading) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FBFBF9] gap-4">
            <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
                <Sun className="text-[#A5C16D]" size={40} />
            </motion.div>
            <p className="text-[#2D3A15] font-serif italic animate-pulse">Analiziramo sastojke za vas...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FBFBF9] text-[#2D3A15] relative overflow-x-hidden">
            <Helmet><title>Moja Rutina | Nega.ai</title></Helmet>
            
            <nav className="relative z-50 bg-white/70 backdrop-blur-lg border-b border-[#E9EBE0] px-6 py-4 flex justify-between items-center sticky top-0">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <span className="text-[#4A5D23] text-xl font-bold tracking-tighter">nega.ai</span>
                </div>
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate('/basket')} className="relative p-2 text-[#2D3A15] hover:scale-110 transition-transform">
                        <ShoppingBag size={22} />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#A5C16D] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                                {itemCount}
                            </span>
                        )}
                    </button>
                    <button onClick={handleLogout} className="text-stone-400 hover:text-red-500 transition-colors">
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 pb-40">
                <header className="mb-20">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-5xl md:text-6xl font-serif tracking-tighter mb-4">
                            Zdravo, <span className="italic text-[#A5C16D]">{user?.name || 'Korisniče'}</span>.
                        </h1>
                        <p className="text-[#4A5D23]/70 text-lg">
                             {products.length > 0 
                                ? `Personalizovani protokol za vašu ${user?.skinType || 'kožu'}.` 
                                : "Vaš profil nije kompletiran."}
                        </p>
                    </motion.div>
                </header>

                {products.length > 0 ? (
                    <div className="space-y-32">
                        {morningRoutine.length > 0 && (
                            <RoutineSection 
                                title="Jutarnji Protokol" 
                                icon={<Sun size={28} className="text-orange-400" />} 
                                products={morningRoutine} 
                                onSelect={(p: Product) => { setSelectedProduct(p); setIsModalOpen(true); }} 
                            />
                        )}
                        {eveningRoutine.length > 0 && (
                            <RoutineSection 
                                title="Večernja Restauracija" 
                                icon={<Moon size={28} className="text-indigo-400" />} 
                                products={eveningRoutine} 
                                onSelect={(p: Product) => { setSelectedProduct(p); setIsModalOpen(true); }} 
                            />
                        )}
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-[#E9EBE0] rounded-[40px] bg-white/50"
                    >
                        <Sparkles size={48} className="text-[#A5C16D] mb-6 animate-pulse" />
                        <h2 className="text-2xl font-serif italic mb-4 text-[#2D3A15]">Vaša polica je trenutno prazna.</h2>
                        <p className="max-w-md text-[#4A5D23]/60 mb-8 font-medium">
                            Potrebno je da uradite brzu analizu kako bismo znali koji sastojci odgovaraju vašem licu.
                        </p>
                        <button 
                            onClick={() => navigate('/choose-path')} 
                            className="bg-[#2D3A15] text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-black transition-all"
                        >
                            Započni Analizu <ArrowRight size={16} />
                        </button>
                    </motion.div>
                )}
            </main>

            <ProductModal 
                product={selectedProduct} 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </div>
    );
};

const RoutineSection = ({ title, icon, products, onSelect }: any) => (
    <section>
        <div className="flex items-center gap-4 mb-10 border-b border-[#E9EBE0] pb-4">
            {icon}
            <h2 className="text-3xl font-serif italic">{title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p: Product, i: number) => (
                <ProductCard key={p._id} product={p} index={i} onSelect={() => onSelect(p)} />
            ))}
        </div>
    </section>
);

export default UnifiedDashboard;