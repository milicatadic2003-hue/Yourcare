import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#FBFBF9] text-[#2D3A15] overflow-x-hidden">
            <Helmet>
                <title>Nega.ai | Budućnost vaše kože počinje ovde</title>
                <meta name="description" content="Personalizovana nega lica vođena veštačkom inteligencijom." />
            </Helmet>

            <section className="relative h-screen flex items-center justify-center px-6">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#A5C16D]/10 blur-[120px] rounded-full"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D1E0B0]/20 blur-[120px] rounded-full"></div>
                </div>

                <div className="relative z-10 text-center max-w-4xl">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#A5C16D] mb-4 block">
                            Powered by Artificial Intelligence
                        </span>
                        <h1 className="text-6xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tighter">
                            Koža koja priča <br /> 
                            <span className="italic text-[#A5C16D]">Vašu priču.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#4A5D23]/70 mb-12 max-w-2xl mx-auto leading-relaxed">
                            Zaboravite na nagađanje. Naš AI analizira vaš profil i kreira 
                            savršen ritual nege, uz ekskluzivne popuste u partnerskim radnjama.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button 
                                onClick={() => navigate('/choose-path')}
                                className="bg-[#2D3A15] text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#4A5D23] transition-all shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-2 group"
                            >
                                Započni Analizu <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button 
                                onClick={() => navigate('/login')}
                                className="bg-white border border-[#E9EBE0] text-[#2D3A15] px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-50 transition-all"
                             >
                                Prijavi se
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="py-32 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        <FeatureCard 
                            icon={<Sparkles className="text-[#A5C16D]" size={32} />}
                            title="AI Preciznost"
                            description="Algoritam obučen na hiljadama dermatoloških podataka prepoznaje specifične potrebe vašeg lica."
                        />
                        <FeatureCard 
                            icon={<Zap className="text-[#A5C16D]" size={32} />}
                            title="Instant Rutina"
                            description="Dobijate kompletan protokol za jutro i veče u manje od 2 minuta."
                        />
                        <FeatureCard 
                            icon={<ShieldCheck className="text-[#A5C16D]" size={32} />}
                            title="Provereni Brendovi"
                            description="Samo najkvalitetniji proizvodi koji su prošli strogu selekciju naših stručnjaka."
                        />
                    </div>
                </div>
            </section>

            <section className="py-32 px-6">
                <div className="max-w-5xl mx-auto bg-[#2D3A15] rounded-[60px] p-12 md:p-20 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <Smartphone size={300} />
                    </div>
                    
                    <div className="relative z-10 md:w-2/3">
                        <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                            Vaš popust je uvek <br /> uz Vas.
                        </h2>
                        <p className="text-emerald-100/70 mb-10 leading-relaxed">
                            Svaka preporuka dolazi sa unikatnim QR kodom. Pokažite ga na kasi 
                            u bilo kojoj partnerskoj radnji i ostvarite instant 20% popusta.
                        </p>
                        <div className="flex items-center gap-4 text-[#A5C16D] font-bold uppercase tracking-widest text-xs">
                            <span className="w-8 h-[1px] bg-[#A5C16D]"></span>
                            Dostupno u 15+ lokacija
                        </div>
                    </div>
                </div>
            </section>

            <footer className="py-12 border-t border-[#E9EBE0] text-center text-[10px] uppercase tracking-[0.3em] opacity-40">
                &copy; 2026 nega.ai — Sva prava zadržana.
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: any, title: string, description: string }) => (
    <motion.div 
        whileHover={{ y: -10 }}
        className="text-center md:text-left space-y-4"
    >
        <div className="w-16 h-16 bg-[#FBFBF9] rounded-2xl flex items-center justify-center mx-auto md:mx-0 shadow-sm border border-[#E9EBE0]">
            {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm text-[#4A5D23]/60 leading-relaxed">{description}</p>
    </motion.div>
);

const Smartphone = ({ size, className }: { size: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
    </svg>
);

export default Home;