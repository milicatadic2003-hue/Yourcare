import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import agent from '../../api/agent';
import { toast } from 'react-toastify';
import { Mail, Lock, Sparkles, ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    lozinka: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  try {
    const response = await agent.Account.login({
      email: formData.email,
      password: formData.lozinka
    });

    console.log("Server Response:", response); 

    if (response) {
      const token = response.token ;
      const userData = response.user || response; 
      localStorage.setItem('jwt', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      toast.success(`Dobrodošli nazad!`);
      setTimeout(() => navigate('/dashboard'), 1500);
    }
  } catch (error: any) {
    console.error("Login Error:", error);
    toast.error(error.response?.data?.message || "Pogrešan email ili lozinka");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center p-6 font-['Montserrat'] relative overflow-hidden bg-[#FBFBF9]">
      
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#A5C16D]/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D1E0B0]/20 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-lg z-10">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-[#4A5D23]" size={28} />
            <h2 className="text-3xl font-serif tracking-[0.2em] text-[#2D3A15] font-bold uppercase">NEGA.AI</h2>
          </div>
          <p className="text-[#4A5D23]/40 text-[10px] uppercase tracking-[0.5em] font-black">Personalized Skincare Intelligence</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-10 md:p-14 rounded-[60px] shadow-[0_40px_100px_rgba(45,58,21,0.05)] border border-white/50">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-serif italic text-[#2D3A15] mb-3">Dobrodošli nazad</h1>
            <p className="text-[#4A5D23]/60 text-sm">Pristupite svom personalizovanom profilu</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-[#4A5D23]/40 group-focus-within:text-[#A5C16D] transition-colors" size={18} />
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="E-mail adresa"
                required
                className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-5 pl-14 pr-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-[#4A5D23]/40 group-focus-within:text-[#A5C16D] transition-colors" size={18} />
              <input 
                type="password"
                name="lozinka"
                value={formData.lozinka}
                onChange={handleChange}
                placeholder="Lozinka"
                required
                className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-5 pl-14 pr-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
              />
            </div>

          

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-[#2D3A15] text-white py-5 rounded-3xl text-sm font-bold tracking-[0.2em] uppercase shadow-xl shadow-[#2D3A15]/10 hover:bg-[#3d4f1d] hover:-translate-y-1 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                Prijavi se
                <ArrowRight size={18} />
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-[#4A5D23]/50">
              Nemate nalog?{' '}
              <Link to="/register" className="text-[#A5C16D] font-bold hover:underline underline-offset-4 decoration-2">
                Registrujte se besplatno
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;