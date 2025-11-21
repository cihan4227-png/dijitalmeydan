
import React, { useMemo } from 'react';
import { 
  Utensils, MapPin, Stethoscope, Bus, ShoppingBag, Globe, 
  Wrench, Calendar, TreePine, Grid, Flame, Star, Sparkles, ArrowLeft,
  ChevronRight, AlertCircle, Bike
} from 'lucide-react';
import { Story, Business } from '../types';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  onStoryClick: (story: Story) => void;
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
  businessData: Business[];
  searchTerm?: string;
  onCallCourier?: () => void;
}

const calculateAIScore = () => Math.floor(Math.random() * 100); 

const AIScoreBadge = ({ score }: { score: number }) => (
  score > 80 ? (
    <div className="absolute top-2 left-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center shadow-lg z-10">
       <Sparkles size={10} className="mr-1" /> YZ Önerisi
    </div>
  ) : null
);

const CategoryPage = ({ category, onBack, businessData }: { category: string, onBack: () => void, businessData: Business[] }) => {
  const sortedData = useMemo(() => {
     const data = businessData.filter(b => b.category === category);
     return data.map(item => ({ ...item, aiScore: calculateAIScore() })).sort((a, b) => b.aiScore - a.aiScore);
  }, [category, businessData]);

  return (
     <div className="pb-32 bg-white min-h-screen animate-fadeIn">
        <div className="bg-indigo-600 p-4 sticky top-0 z-30 flex items-center text-white">
           <button onClick={onBack} className="mr-3"><ArrowLeft/></button>
           <h2 className="font-bold text-lg">{category} Rehberi</h2>
        </div>
        <div className="p-4 space-y-4">
           <div className="bg-indigo-50 p-3 rounded-lg text-indigo-700 text-xs flex items-center">
              <Sparkles size={14} className="mr-2"/> Liste, yapay zeka tarafından ilgi alanlarınıza göre sıralanmıştır.
           </div>
           {sortedData.length === 0 && (
             <div className="text-center py-10 text-gray-500">
               <AlertCircle size={48} className="mx-auto mb-2 text-gray-300"/>
               <p>Bu kategoride henüz kayıt bulunamadı.</p>
             </div>
           )}
           {sortedData.map(biz => (
              <div key={biz.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-start relative overflow-hidden">
                 <AIScoreBadge score={biz.aiScore} />
                 <img src={biz.cover} className="w-20 h-20 rounded-lg object-cover mr-4 bg-gray-200" alt={biz.name} />
                 <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{biz.name}</h3>
                    <p className="text-xs text-gray-500 mb-2">{biz.desc}</p>
                    <div className="flex items-center text-xs font-bold text-orange-500"><Star size={12} className="mr-1 fill-orange-500"/> {biz.rating}</div>
                 </div>
              </div>
           ))}
        </div>
     </div>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, onStoryClick, activeCategory, setActiveCategory, businessData, searchTerm, onCallCourier }) => {
  if (activeCategory) {
    return <CategoryPage category={activeCategory} onBack={() => setActiveCategory(null)} businessData={businessData} />;
  }

  return (
    <div className="pb-32 space-y-6 animate-fadeIn pt-4">
      
      {/* HERO: CALL COURIER */}
      <div className="px-4">
          <button 
            onClick={onCallCourier}
            className="w-full h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl shadow-lg shadow-cyan-200 relative overflow-hidden flex items-center justify-between px-6 group active:scale-[0.98] transition-transform"
          >
              {/* Background Patterns */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 text-left">
                  <h2 className="text-2xl font-black text-white italic tracking-tight drop-shadow-md">HEMEN<br/>KURYE ÇAĞIR</h2>
                  <p className="text-cyan-100 text-xs font-bold mt-1 flex items-center"><Bike size={12} className="mr-1"/> 15 Dakikada Kapında</p>
              </div>
              
              <div className="relative z-10 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Bike size={28} className="text-cyan-600" />
              </div>
          </button>
      </div>

      {/* PROMOTIONAL SLIDER (MONETIZATION) - Redesigned */}
      <div className="px-4">
         <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-extrabold text-gray-800 tracking-tight flex items-center">
              <Sparkles size={16} className="text-indigo-500 mr-2 fill-indigo-100"/>
              Sponsorlu Vitrin
            </span>
         </div>
         <div className="overflow-x-auto no-scrollbar flex space-x-4 pb-2">
            {/* Banner 1: Restaurant - Graphic Design Style */}
            <div onClick={() => setActiveTab('guide')} className="min-w-[90%] h-48 relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer transform transition-transform active:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-red-600 to-purple-700 opacity-90 z-10"></div>
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=600" className="absolute inset-0 w-full h-full object-cover -z-0 opacity-60 group-hover:scale-110 transition-transform duration-700" alt="Food" />
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 z-10"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl -ml-10 -mb-10 z-10"></div>

                <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                   <div className="flex justify-between items-start">
                      <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
                        Özel Fırsat
                      </div>
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                        <Utensils size={20} />
                      </div>
                   </div>
                   <div>
                      <h3 className="text-3xl font-black text-white leading-none tracking-tight drop-shadow-lg mb-2">LEZZET<br/>ŞÖLENİ</h3>
                      <div className="flex items-center space-x-2">
                         <span className="bg-yellow-400 text-orange-900 px-2 py-1 rounded-lg text-xs font-bold shadow-md">%20 İNDİRİM</span>
                         <p className="text-orange-100 text-xs font-medium">Tarihi Köfteci Ali Usta</p>
                      </div>
                   </div>
                </div>
            </div>
            
            {/* Banner 2: Real Estate - Graphic Design Style */}
            <div onClick={() => setActiveTab('estate')} className="min-w-[90%] h-48 relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer transform transition-transform active:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-bl from-blue-600 via-indigo-700 to-cyan-800 opacity-90 z-10"></div>
                <img src="https://images.unsplash.com/photo-1600596542815-22b4899975d6?auto=format&fit=crop&q=80&w=600" className="absolute inset-0 w-full h-full object-cover -z-0 opacity-60 group-hover:scale-110 transition-transform duration-700" alt="Villa" />
                
                 {/* Decorative Elements */}
                 <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl -ml-10 -mt-10 z-10"></div>

                <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                   <div className="flex justify-between items-start">
                      <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
                        Emlak Vitrini
                      </div>
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                        <TreePine size={20} />
                      </div>
                   </div>
                   <div>
                      <h3 className="text-3xl font-black text-white leading-none tracking-tight drop-shadow-lg mb-2">HAYALİNİZDEKİ<br/>YAŞAM</h3>
                      <div className="flex items-center space-x-2">
                         <span className="bg-cyan-400 text-blue-900 px-2 py-1 rounded-lg text-xs font-bold shadow-md">ACİL SATILIK</span>
                         <p className="text-blue-100 text-xs font-medium">Gökçeali Villa</p>
                      </div>
                   </div>
                </div>
            </div>
         </div>
      </div>

      {/* STARS OF THE WEEK (Moved below Sponsored) */}
      <div className="px-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-gray-800 flex items-center text-sm"><Flame size={18} className="text-orange-500 mr-1 fill-orange-500"/> Haftanın Yıldızları</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
           <div onClick={() => setActiveTab('guide')} className="bg-white p-3 rounded-2xl shadow-sm border border-orange-100 relative overflow-hidden cursor-pointer active:scale-95 transition-transform group">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-yellow-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10 shadow-sm">POPÜLER</div>
              <div className="w-full h-24 mb-3 rounded-xl overflow-hidden bg-gray-100 relative">
                 <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Star 1" />
              </div>
              <h4 className="font-bold text-sm truncate text-gray-900">Ali Usta</h4>
              <p className="text-[10px] text-gray-500 mb-1">Cumhuriyet Meydanı</p>
              <div className="flex items-center">
                 <div className="flex bg-green-50 px-1.5 py-0.5 rounded text-green-700 font-bold text-[10px]">
                    <Star size={10} className="fill-green-700 mr-0.5" /> 4.9
                 </div>
              </div>
           </div>
           <div onClick={() => setActiveTab('guide')} className="bg-white p-3 rounded-2xl shadow-sm border border-orange-100 relative overflow-hidden cursor-pointer active:scale-95 transition-transform group">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-yellow-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10 shadow-sm">POPÜLER</div>
              <div className="w-full h-24 mb-3 rounded-xl overflow-hidden bg-gray-100 relative">
                  <img src="https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Star 2" />
              </div>
              <h4 className="font-bold text-sm truncate text-gray-900">Yöresel Süt</h4>
              <p className="text-[10px] text-gray-500 mb-1">Köy Meydanı</p>
               <div className="flex items-center">
                 <div className="flex bg-green-50 px-1.5 py-0.5 rounded text-green-700 font-bold text-[10px]">
                    <Star size={10} className="fill-green-700 mr-0.5" /> 4.7
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="px-4">
        <h3 className="font-bold text-gray-800 mb-3 ml-1 text-sm">Hızlı Erişim</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Nöbetçi", icon: <Stethoscope size={20}/>, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", action: () => setActiveCategory('Sağlık') },
            { label: "Otobüs", icon: <Bus size={20}/>, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100", action: () => setActiveCategory('Ulaşım') },
            { label: "Pazar", icon: <ShoppingBag size={20}/>, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", action: () => setActiveCategory('Market') },
            { label: "Haber", icon: <Globe size={20}/>, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", action: () => setActiveTab('forum') },
            { label: "Usta", icon: <Wrench size={20}/>, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100", action: () => setActiveCategory('Hizmet') },
            { label: "Etkinlik", icon: <Calendar size={20}/>, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100", action: () => {} },
            { label: "Emlak", icon: <TreePine size={20}/>, color: "text-teal-600", bg: "bg-teal-50", border: "border-teal-100", action: () => setActiveTab('estate') },
            { label: "Diğer", icon: <Grid size={20}/>, color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-100", action: () => {} },
          ].map((item, i) => (
            <button key={i} onClick={item.action} className={`flex flex-col items-center justify-center p-3 rounded-2xl border ${item.border} ${item.bg} active:scale-95 transition-transform shadow-sm`}>
               <div className={`mb-2 p-1.5 bg-white rounded-full shadow-sm ${item.color}`}>{item.icon}</div>
               <span className={`text-[10px] font-bold ${item.color}`}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
