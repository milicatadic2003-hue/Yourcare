import React, { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import agent from '../../api/agent';
import { toast } from 'react-toastify';
import { UserFormValues } from '../../model/user';
import { Calendar, Mail, Lock, Sparkles, User as UserIcon } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    ime: '',
    prezime: '',
    email: '',
    lozinka: '',
    datumRodjenja: new Date() as Date | null
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.datumRodjenja) {
      toast.error("Molimo vas unesite datum rođenja");
      return;
    }

    const userFormValues: UserFormValues = {
      name: `${formData.ime} ${formData.prezime}`,
      email: formData.email,
      password: formData.lozinka,
      dateOfBirth: formData.datumRodjenja.toISOString().split('T')[0],
      skinType: 'Normalna' 
    };

    try {
      const response = await agent.Account.register(userFormValues);
      localStorage.setItem('user', JSON.stringify(response.user));
      localStorage.setItem('jwt', response.token);
      toast.success("Uspešna registracija! Dobrodošli.");
      setTimeout(() => navigate('/choose-path'), 1500);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Došlo je do greške");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 font-['Montserrat'] relative overflow-hidden bg-[#FBFBF9]">
      
      <style>{`
        .react-datepicker {
          font-family: 'Montserrat', sans-serif !important;
          border-radius: 24px !important;
          border: none !important;
          box-shadow: 0 25px 60px rgba(45, 58, 21, 0.12) !important;
          padding: 10px !important;
          background: white !important;
        }
        .react-datepicker__header {
          background: white !important;
          border-bottom: 1px solid #F0F1E8 !important;
          border-radius: 24px 24px 0 0 !important;
          padding-top: 15px !important;
        }
        .react-datepicker__current-month {
          font-family: 'Playfair Display', serif !important;
          font-style: italic !important;
          color: #2D3A15 !important;
          font-size: 1.1rem !important;
          margin-bottom: 10px !important;
        }
        .react-datepicker__day--selected {
          background-color: #A5C16D !important;
          border-radius: 50% !important;
          color: white !important;
        }
        .react-datepicker__day:hover {
          background-color: #F7F8F2 !important;
          border-radius: 50% !important;
        }
        .react-datepicker__navigation {
          top: 20px !important;
        }
      `}</style>

      {/* Pozadinske dekoracije */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#A5C16D]/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D1E0B0]/20 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-xl z-10">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-[#4A5D23]" size={28} />
            <h2 className="text-3xl font-serif tracking-[0.2em] text-[#2D3A15] font-bold uppercase">NEGA.AI</h2>
          </div>
          <p className="text-[#4A5D23]/40 text-[10px] uppercase tracking-[0.5em] font-black">Personalized Skincare Intelligence</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-10 md:p-14 rounded-[60px] shadow-[0_40px_100px_rgba(45,58,21,0.05)] border border-white/50">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-serif italic text-[#2D3A15] mb-3">Pridruži nam se</h1>
            <p className="text-[#4A5D23]/60 text-sm">Započni putovanje ka savršenoj koži</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Ime"
                  required
                  className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-4 px-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
                  onChange={(e) => setFormData({...formData, ime: e.target.value})}
                />
              </div>
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Prezime"
                  required
                  className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-4 px-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
                  onChange={(e) => setFormData({...formData, prezime: e.target.value})}
                />
              </div>
            </div>

            <div className="relative group">
              <label className="absolute left-6 -top-2.5 bg-white px-2 text-[10px] font-black text-[#A5C16D] uppercase tracking-widest z-20 transition-all group-focus-within:text-[#2D3A15]">
                Datum Rođenja
              </label>
              <div className="relative flex items-center">
                <Calendar className="absolute left-6 text-[#4A5D23]/40 group-focus-within:text-[#A5C16D] z-30 pointer-events-none" size={18} />
                <DatePicker
                  selected={formData.datumRodjenja}
                  onChange={(date: Date | null) => setFormData({...formData, datumRodjenja: date})}
                  dateFormat="dd.MM.yyyy"
                  showYearDropdown
                  scrollableYearDropdown
                  yearDropdownItemNumber={100}
                  className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-4 pl-14 pr-6 text-[#2D3A15] focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none cursor-pointer"
                  maxDate={new Date()} 
                />
              </div>
            </div>

            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-[#4A5D23]/40 group-focus-within:text-[#A5C16D] transition-colors" size={18} />
              <input 
                type="email"
                placeholder="E-mail adresa"
                required
                className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-4 pl-14 pr-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-[#4A5D23]/40 group-focus-within:text-[#A5C16D] transition-colors" size={18} />
              <input 
                type="password"
                placeholder="Lozinka"
                required
                className="w-full bg-[#F7F8F2] border border-[#E9EBE0] rounded-3xl py-4 pl-14 pr-6 text-[#2D3A15] placeholder-[#4A5D23]/30 focus:bg-white focus:ring-2 ring-[#A5C16D]/20 transition-all outline-none"
                onChange={(e) => setFormData({...formData, lozinka: e.target.value})}
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-[#2D3A15] text-white py-5 rounded-3xl text-sm font-bold tracking-[0.2em] uppercase shadow-xl shadow-[#2D3A15]/10 hover:bg-[#3d4f1d] hover:-translate-y-1 active:scale-[0.98] transition-all"
              >
                Kreiraj Nalog
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-[#4A5D23]/50">
              Već imate nalog?{' '}
              <Link to="/login" className="text-[#A5C16D] font-bold hover:underline underline-offset-4 decoration-2">
                Prijavite se ovde
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;