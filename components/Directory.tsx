import React, { useState } from 'react';
import { ArrowLeft, Phone, Navigation, Share2, Info, Clock, MapPin, Search, Grid, Stethoscope, Utensils, Wrench, ShoppingBag, Bus, Star, ChevronRight, MessageSquare } from 'lucide-react';
import { Business, User } from '../types';
import { USERS } from '../constants';

interface DirectoryViewProps {
  businessData: Business[];
  onChatStart: (user: User) => void;
  onBack: () => void;
}

const MapPlaceholder = () => (
  <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden relative flex items-center justify-center mb-4 border border-gray-300 group cursor-pointer">
    <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-300"></div>
    <div className="z-10 flex flex-col items-center text-gray-600">
      <MapPin size={32} className="text-red-600 mb-2 animate-bounce" />
      <span className="font-bold text-sm bg-white/80 px-3 py-1 rounded-full shadow-sm">Konumu Gör</span>
    </div>
  </div>
);

const ActionButton = ({ icon, label, color, onClick }: { icon: React.ReactNode, label: string, color: string, onClick: () => void }) => (
  <button onClick={onClick} className={`flex-1 py-3 px-2 rounded-xl flex flex-col items-center justify-center space-y-1 shadow-sm transition-transform active:scale-95 ${color}`}>
    {icon}
    <span className="text-[10px] font-bold">{label}</span>
  </button>
);

export const DirectoryView: React.FC<DirectoryViewProps> = ({ businessData, onChatStart, onBack }) => {
  const [activeCat, setActiveCat] = useState('Tümü');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const categories = [
      { label: 'Tümü', icon: <Grid size={16} /> },
      { label: 'Sağlık', icon: <Stethoscope size={16} /> },
      { label: 'Yemek', icon: <Utensils size={16} /> },
      { label: 'Hizmet', icon: <Wrench size={16} /> },
      { label: 'Market', icon: <ShoppingBag size={16} /> },
      { label: 'Ulaşım', icon: <Bus size={16} /> },
      { label: 'Fırın', icon: <ShoppingBag size={16} /> },
  ];

  const filteredData = businessData.filter(biz => 
    (activeCat === 'Tümü' || biz.category === activeCat) &&
    (biz.name.toLowerCase().includes(searchTerm.toLowerCase()) || biz.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleMessageClick = () => {
      if(!selectedBusiness) return;
      
      // Robust matching using ownerId, with fallback to name for legacy/mock safety
      const businessUser = USERS.find(u => 
        (selectedBusiness.ownerId && u.id === selectedBusiness.ownerId) || 
        (u.name === selectedBusiness.name && u.type === 'business')
      );
      
      if (businessUser) {
          onChatStart(businessUser);
      } else {
          alert("Bu işletme henüz mesajlaşmaya kapalı.");
      }
  };

  if (selectedBusiness) {
    return (
      <div className="pb-24 bg-white min-h-screen animate-fadeIn">
        <div className="relative h-64">
           <img src={selectedBusiness.cover} className="w-full h-full object-cover" alt={selectedBusiness.name} />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
           <button onClick={() => setSelectedBusiness(null)} className="absolute top-4 left-4 p-2 bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-black/50"><ArrowLeft size={20}/></button>
           <div className="absolute bottom-0 left-0 w-full p-4 text-white">
              <div className="flex items-end justify-between">
                 <div>
                    <span className="bg-green-500 text-white px-2 py-0.5 rounded text-[10px] font-bold mb-1 inline-block">{selectedBusiness.category}</span>
                    <h2 className="text-2xl font-bold leading-tight">{selectedBusiness.name}</h2>
                    <div className="flex items-center mt-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400 mr-1" />
                        <span className="font-bold text-sm">{selectedBusiness.rating}</span>
                    </div>
                 </div>
                 <div className={`px-3 py-1 rounded-full text-xs font-bold ${selectedBusiness.isOpen ? 'bg-green-500' : 'bg-red-500'}`}>
                    {selectedBusiness.isOpen ? 'AÇIK' : 'KAPALI'}
                 </div>
              </div>
           </div>
        </div>

        <div className="px-4 -mt-6 relative z-10">
           <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex justify-between">
              <ActionButton icon={<Phone size={20}/>} label="Ara" color="bg-green-50 text-green-600" onClick={() => alert("Aranıyor...")} />
              <ActionButton icon={<Navigation size={20}/>} label="Yol Tarifi" color="bg-blue-50 text-blue-600" onClick={() => {}} />
              <ActionButton icon={<MessageSquare size={20}/>} label="Mesaj" color="bg-purple-50 text-purple-600" onClick={handleMessageClick} />
           </div>
        </div>

        <div className="p-4 space-y-6">
           <div>
             <h3 className="font-bold text-gray-800 mb-2 flex items-center"><Info size={18} className="mr-2 text-gray-400"/> Hakkında</h3>
             <p className="text-gray-600 text-sm leading-relaxed">{selectedBusiness.desc}</p>
           </div>

           <div>
             <h3 className="font-bold text-gray-800 mb-2 flex items-center"><Clock size={18} className="mr-2 text-gray-400"/> Çalışma Saatleri</h3>
             <p className="text-green-600 font-medium text-sm">{selectedBusiness.hours || "09:00 - 18:00"}</p>
           </div>

           <div>
             <h3 className="font-bold text-gray-800 mb-2 flex items-center"><MapPin size={18} className="mr-2 text-gray-400"/> Adres</h3>
             <p className="text-gray-600 text-sm mb-3">{selectedBusiness.address}</p>
             <MapPlaceholder />
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-fadeIn">
      <div className="bg-green-600 px-4 py-6 text-white rounded-b-3xl shadow-lg mb-4">
        <div className="flex items-center mb-2">
            <button onClick={onBack} className="mr-3 bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"><ArrowLeft size={20} /></button>
            <h2 className="text-2xl font-bold">Esnaf Rehberi</h2>
        </div>
        
        <div className="bg-white rounded-lg flex items-center px-3 py-3 mt-2">
          <Search size={18} className="text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="İşletme Ara..." 
            className="bg-transparent w-full outline-none text-gray-800 text-sm placeholder-gray-400" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="px-4 mb-4 overflow-x-auto no-scrollbar flex space-x-2 pb-2">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            onClick={() => setActiveCat(cat.label)}
            className={`flex items-center px-3 py-2 rounded-xl whitespace-nowrap text-xs font-bold transition-all border ${activeCat === cat.label ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-100 shadow-sm'}`}
          >
            <span className="mr-2">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-3">
        {filteredData.map((biz) => (
          <div onClick={() => setSelectedBusiness(biz)} key={biz.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center active:scale-[0.98] transition-transform cursor-pointer">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-3 shrink-0 ${biz.category === 'Sağlık' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400'}`}>
              {biz.category === 'Sağlık' ? <Stethoscope /> : biz.category === 'Yemek' ? <Utensils /> : <ShoppingBag />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                 <h4 className="font-bold text-gray-800 text-sm">{biz.name}</h4>
                 {biz.isOnDuty && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold animate-pulse">NÖBETÇİ</span>}
              </div>
              <p className="text-xs text-gray-500 line-clamp-1">{biz.desc}</p>
              <div className="flex items-center mt-1 text-xs">
                 <Star size={10} className="text-yellow-500 fill-yellow-500 mr-1"/>
                 <span className="font-bold text-gray-700 mr-2">{biz.rating}</span>
                 <span className={biz.isOpen ? "text-green-600 font-bold" : "text-red-500 font-bold"}>{biz.isOpen ? "AÇIK" : "KAPALI"}</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </div>
        ))}
      </div>
    </div>
  );
};