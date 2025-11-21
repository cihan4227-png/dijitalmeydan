
import React, { useState } from 'react';
import { User as UserIcon, Briefcase, ArrowRight, Store, Mail, Lock, Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';
import { User } from '../types';
import { USERS, BUSINESS_CATEGORIES } from '../constants';

interface AuthViewProps {
  onLogin: (user: User) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [userType, setUserType] = useState<'personal' | 'business'>('personal');
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [businessCategory, setBusinessCategory] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);

  // Helper to switch modes smoothly
  const switchMode = (newMode: 'login' | 'register') => {
      setMode(newMode);
      // Reset form for cleaner UX
      setEmail('');
      setPassword('');
      setName('');
      setBusinessCategory('');
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      // --- SIMULATION LOGIC ---
      if (mode === 'login') {
          // For demo purposes, if they try to login, we find a matching type user from mock data 
          // to allow them to enter the app, ignoring the actual email/pass check for the prototype.
          const mockUser = USERS.find(u => u.type === userType && (userType === 'personal' || u.category === 'Yemek')); // Default fallback
          if (mockUser) {
              onLogin(mockUser);
          } else {
              // Fallback if no exact match in mocks
              onLogin(USERS[0]); 
          }
      } else {
          // Register Logic
          const newUser: User = {
              id: `new_${Date.now()}`,
              type: userType,
              name: name || (userType === 'personal' ? 'Yeni Kullanıcı' : 'Yeni İşletme'),
              avatar: name ? name[0].toUpperCase() : 'N',
              bio: 'Yeni üye.',
              category: userType === 'business' ? businessCategory : undefined,
              rating: 0,
              isOpen: true
          };
          onLogin(newUser);
      }
  };

  const renderPersonalForm = () => (
      <div className="space-y-4 animate-fadeIn">
          {mode === 'register' && (
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 ml-1">Ad Soyad</label>
                <div className="relative">
                    <UserIcon className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input 
                        type="text" 
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        placeholder="Adınız Soyadınız"
                    />
                </div>
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 ml-1">E-posta</label>
            <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="ornek@email.com"
                />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 ml-1">Şifre</label>
            <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="••••••••"
                />
                <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
            </div>
          </div>
      </div>
  );

  const renderBusinessForm = () => (
      <div className="space-y-4 animate-fadeIn">
          {mode === 'register' && (
             <div className="space-y-4">
                 {/* Business Name */}
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 ml-1">İşletme Adı</label>
                    <div className="relative">
                        <Store className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            placeholder="İşletmenizin Adı"
                        />
                    </div>
                 </div>

                 {/* Category Selection Grid */}
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Faaliyet Alanı Seçiniz</label>
                    <div className="grid grid-cols-3 gap-2">
                        {BUSINESS_CATEGORIES.map(cat => (
                            <button 
                                key={cat.id}
                                type="button"
                                onClick={() => setBusinessCategory(cat.id)}
                                className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all active:scale-95 ${businessCategory === cat.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200' : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'}`}
                            >
                                <cat.icon size={20} className={`mb-1 ${businessCategory === cat.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                                <span className="text-[9px] font-bold text-center leading-tight">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                 </div>
             </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 ml-1">İşletme E-posta</label>
            <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="isletme@email.com"
                />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 ml-1">Şifre</label>
            <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="••••••••"
                />
                <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
            </div>
          </div>
      </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative overflow-hidden">
      
      {/* --- ANIMATED BACKGROUND --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-48 left-20 w-96 h-96 bg-pink-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 relative z-10">
          
          {/* HEADER */}
          <div className="text-center mb-8">
             <div className="inline-flex p-4 bg-white rounded-3xl shadow-xl shadow-indigo-100 mb-4">
                <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                   {userType === 'personal' ? <UserIcon size={24} /> : <Store size={24} />}
                </div>
             </div>
             <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-1">
                {mode === 'login' ? 'Tekrar Hoşgeldiniz' : 'Hesap Oluştur'}
             </h1>
             <p className="text-gray-500 text-sm">
                {mode === 'login' 
                    ? 'Devam etmek için bilgilerinizi girin.' 
                    : 'Çatalca Rehberi\'ne katılın.'}
             </p>
          </div>

          {/* MAIN CARD */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 relative overflow-hidden">
              
              {/* USER TYPE TABS */}
              <div className="flex bg-gray-100 p-1 rounded-xl mb-6 relative">
                 <button 
                    onClick={() => setUserType('personal')}
                    className={`flex-1 flex items-center justify-center py-2.5 text-sm font-bold rounded-lg transition-all relative z-10 ${userType === 'personal' ? 'text-indigo-700 shadow-sm bg-white' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                    <UserIcon size={16} className="mr-2"/> Bireysel
                 </button>
                 <button 
                    onClick={() => setUserType('business')}
                    className={`flex-1 flex items-center justify-center py-2.5 text-sm font-bold rounded-lg transition-all relative z-10 ${userType === 'business' ? 'text-indigo-700 shadow-sm bg-white' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                    <Briefcase size={16} className="mr-2"/> Esnaf
                 </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                  {userType === 'personal' ? renderPersonalForm() : renderBusinessForm()}

                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 flex items-center justify-center transition-all active:scale-[0.98]"
                  >
                    {mode === 'login' ? (
                        <>Giriş Yap <ArrowRight size={20} className="ml-2"/></>
                    ) : (
                        <>Kayıt Ol <ArrowRight size={20} className="ml-2"/></>
                    )}
                  </button>
              </form>
          </div>

          {/* FOOTER TOGGLE */}
          <div className="mt-8 text-center">
             <p className="text-gray-500 text-sm font-medium">
                {mode === 'login' ? "Hesabınız yok mu?" : "Zaten üye misiniz?"}
             </p>
             <button 
                onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                className="mt-2 text-indigo-600 font-bold flex items-center justify-center mx-auto hover:underline"
             >
                {mode === 'login' ? (
                    <><UserPlus size={16} className="mr-1"/> Şimdi Kayıt Olun</>
                ) : (
                    <><LogIn size={16} className="mr-1"/> Giriş Yapın</>
                )}
             </button>
          </div>

      </div>
    </div>
  );
};
