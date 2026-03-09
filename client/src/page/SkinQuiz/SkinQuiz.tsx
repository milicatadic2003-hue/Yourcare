import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import agent from '../../api/agent';
import { toast } from 'react-toastify';

const options = [
    {
        id: 'Suva', 
        title: 'Suva Koža',
        desc: 'Osećaj zatezanja, perutanje i hrapavost. Treba ti bogata hidratacija.',
        icon: '🌵',
        style: 'hover:border-orange-200 bg-orange-50/30'
    },
    {
        id: 'Masna',
        title: 'Masna Koža',
        desc: 'Sjaj na celom licu i proširene pore. Fokus je na balansu sebuma.',
        icon: '✨',
        style: 'hover:border-blue-200 bg-blue-50/30'
    },
    {
        id: 'Kombinovana',
        title: 'Kombinovana',
        desc: 'Masna T-zona (čelo, nos), ali suvi ili normalni obrazi.',
        icon: '🌗',
        style: 'hover:border-purple-200 bg-purple-50/30'
    },
    {
        id: 'Normalna',
        title: 'Normalna Koža',
        desc: 'Uravnotežena koža. Fokus je na održavanju zdravlja i sjaja.',
        icon: '🌿',
        style: 'hover:border-green-200 bg-green-50/30'
    }
];

const SkinQuiz = () => {
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSelect = async (type: string) => {
        setSubmitting(true);
        try {
            const response = await agent.Account.updateSkinType(type);
            
            localStorage.setItem('user', JSON.stringify(response.user));
            
            toast.success(`Profil ažuriran: ${type} koža`);
            
            setTimeout(() => navigate('/dashboard'), 800);
        } catch (error) {
            console.error(error);
            toast.error("Greška pri čuvanju tipa kože.");
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FBFBF9] flex flex-col items-center justify-center p-6 font-['Montserrat']">
            <div className="text-center mb-12 max-w-2xl">
                <h1 className="text-4xl font-bold text-[#2D3A15] mb-4">Upoznajmo tvoju kožu</h1>
                <p className="text-[#4A5D23] opacity-70 leading-relaxed">
                    Izaberi opciju koja najbolje opisuje tvoje lice.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        disabled={submitting}
                        onClick={() => handleSelect(opt.id)}
                        className={`group relative p-8 rounded-[35px] border-2 border-transparent transition-all duration-500 text-left shadow-sm hover:shadow-xl ${opt.style} ${submitting ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
                    >
                        <div className="flex flex-col h-full">
                            <span className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                {opt.icon}
                            </span>
                            <h3 className="text-2xl font-bold text-[#2D3A15] mb-3">{opt.title}</h3>
                            <p className="text-sm text-[#4A5D23] opacity-80 leading-relaxed italic">
                                {opt.desc}
                            </p>
                        </div>
                    </button>
                ))}
            </div>

            {submitting && (
                <div className="fixed inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="flex flex-col items-center">
                        <div className="animate-spin text-5xl mb-4">🌿</div>
                        <p className="text-[#2D3A15] font-bold tracking-widest uppercase text-xs">Ažuriramo tvoj profil...</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkinQuiz;