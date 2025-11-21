
import React from 'react';
import { ChefHat, UtensilsCrossed, Flame, Star, MapPin } from 'lucide-react';
import { MenuTemplate } from '../types';

interface MenuCardProps {
  data: MenuTemplate;
  restaurantName: string;
}

export const MenuCard: React.FC<MenuCardProps> = ({ data, restaurantName }) => {
  const today = new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
  const bgImage = data.customImage || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800";
  const theme = data.theme || 'modern';
  const accentColor = data.accentColor || '#f97316'; // Default orange

  // --- THEME 1: MODERN (Dark, Cinematic, Glassmorphism) ---
  if (theme === 'modern') {
    return (
      <div className="relative w-full aspect-[4/5] bg-gray-900 rounded-xl overflow-hidden shadow-2xl text-white flex flex-col group font-sans">
        {/* Background */}
        <div className="absolute inset-0">
            <img src={bgImage} className="w-full h-full object-cover opacity-100 transform scale-105 group-hover:scale-110 transition-transform duration-[20s] ease-linear" alt="Background"/>
            {/* Dark Gradient Overlay for Contrast - Darkened for better visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40"></div>
        </div>
        
        <div className="relative z-10 p-6 flex flex-col h-full">
          <div className="text-center mb-2">
            <div className="inline-flex items-center justify-center p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 mb-2 shadow-lg overflow-hidden">
               {data.logo ? (
                  <img src={data.logo} alt="Logo" className="w-8 h-8 object-cover rounded-full" />
               ) : (
                  <ChefHat size={20} className="text-white" />
               )}
            </div>
            <h3 className="text-xs font-bold tracking-widest text-gray-200 uppercase drop-shadow-md">{restaurantName}</h3>
          </div>

          <div className="flex-1 flex flex-col justify-center">
             <div className="mb-4 text-center">
                 <h2 className="text-3xl font-black leading-tight mb-1 drop-shadow-lg text-white filter drop-shadow-lg">{data.title || "Özel Menü"}</h2>
                 <p className="text-[10px] text-gray-300 uppercase tracking-widest">{today}</p>
             </div>

             <div className="space-y-4 px-2 overflow-hidden">
                {data.categories.map((cat) => (
                    <div key={cat.id} className="bg-black/60 backdrop-blur-md rounded-lg p-3 border-l-2 border-indigo-500 shadow-lg">
                        {cat.title && (
                            <h4 className="text-indigo-300 text-xs font-extrabold uppercase mb-2 tracking-wide drop-shadow-sm">{cat.title}</h4>
                        )}
                        <div className="space-y-1">
                            {cat.items.map((item) => (
                                <div key={item.id} className="flex items-start">
                                    <div className="w-1 h-1 rounded-full bg-white mt-2 mr-2 shrink-0 opacity-80"></div>
                                    <span className="text-sm font-medium text-white leading-snug drop-shadow-md">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
             </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
             {data.location && (
                 <div className="flex items-center text-gray-400 text-[10px] font-medium bg-black/30 px-2 py-1 rounded-md">
                    <MapPin size={10} className="mr-1"/> {data.location}
                 </div>
             )}
             
             {data.price && (
               <div className="inline-block bg-indigo-600 text-white border border-indigo-400 px-6 py-1.5 rounded-full shadow-xl relative overflow-hidden ml-auto">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <span className="text-xl font-black tracking-tight relative z-10 drop-shadow-md">{data.price} <span className="text-xs font-bold">₺</span></span>
               </div>
             )}
          </div>
        </div>
      </div>
    );
  }

  // --- THEME 2: ELEGANT (Light, Serif, Clean) ---
  if (theme === 'elegant') {
    return (
      <div className="relative w-full aspect-[4/5] bg-[#fffefc] rounded-xl overflow-hidden shadow-2xl text-gray-800 flex flex-col group font-sans border border-stone-200">
         {/* Top Image Section */}
         <div className="h-[30%] w-full relative overflow-hidden">
             <img src={bgImage} className="w-full h-full object-cover" alt="Top Banner"/>
             <div className="absolute inset-0 bg-black/30"></div>
             <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#fffefc] to-transparent"></div>
         </div>

         {/* Content Section */}
         <div className="flex-1 px-6 pb-6 flex flex-col items-center -mt-8 relative z-10">
            <div className="bg-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center border border-stone-100 mb-2 overflow-hidden">
               {data.logo ? (
                  <img src={data.logo} alt="Logo" className="w-full h-full object-cover" />
               ) : (
                  <UtensilsCrossed size={20} className="text-stone-600"/>
               )}
            </div>
            
            <div className="text-center w-full border-b border-stone-200 pb-2 mb-3">
               <h3 className="text-xl font-bold text-stone-900 tracking-wide">{data.title || "Menümüz"}</h3>
               <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-[0.2em]">{restaurantName}</p>
               {data.location && <p className="text-[9px] text-stone-400 mt-0.5 flex items-center justify-center"><MapPin size={8} className="mr-1"/> {data.location}</p>}
            </div>

            <div className="w-full flex-1 overflow-y-auto no-scrollbar space-y-4">
               {data.categories.map((cat) => (
                   <div key={cat.id} className="text-center">
                       {cat.title && (
                           <h4 className="text-stone-600 text-xs font-black uppercase tracking-widest mb-2 border-b border-stone-100 inline-block pb-1">{cat.title}</h4>
                       )}
                       <div className="space-y-1.5">
                           {cat.items.map((item) => (
                               <p key={item.id} className="text-sm font-bold text-stone-800">{item.text}</p>
                           ))}
                       </div>
                   </div>
               ))}
            </div>

            <div className="mt-3 pt-2 w-full text-center border-t border-stone-100">
                {data.price && (
                   <div className="inline-flex flex-col items-center">
                      <span className="text-3xl text-stone-800 font-bold">{data.price} ₺</span>
                   </div>
                )}
            </div>
         </div>
      </div>
    );
  }

  // --- THEME 3: VIBRANT (Bold, High Contrast) ---
  if (theme === 'vibrant') {
    return (
      <div 
        className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl flex flex-col font-sans transition-colors duration-300"
        style={{ backgroundColor: accentColor }}
      >
         {/* Top Half: Image in a shape */}
         <div className="h-[30%] w-full relative bg-white p-2">
             <div className="w-full h-full rounded-t-lg rounded-b-[2rem] overflow-hidden relative shadow-inner">
                 <img src={bgImage} className="w-full h-full object-cover" alt="Header"/>
                 <div className="absolute top-3 left-3 bg-white text-black px-3 py-1 text-[10px] font-black uppercase transform -rotate-2 shadow-md rounded-sm border border-gray-200">
                    {restaurantName}
                 </div>
             </div>
         </div>

         {/* Bottom Half: Content */}
         <div className="flex-1 px-5 pb-5 flex flex-col text-center relative">
             <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 bg-white p-1.5 rounded-full shadow-lg border-4 z-10 overflow-hidden" style={{ borderColor: accentColor, color: accentColor }}>
                {data.logo ? (
                   <img src={data.logo} alt="Logo" className="w-10 h-10 rounded-full object-cover" />
                ) : (
                   <div className="w-10 h-10 flex items-center justify-center rounded-full">
                      <Flame size={24} fill="currentColor" />
                   </div>
                )}
             </div>

             <div className="mt-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-black uppercase leading-none drop-shadow-md mb-4 text-white">{data.title || "FIRSAT"}</h3>

                <div className="space-y-3 overflow-y-auto no-scrollbar flex-1">
                    {data.categories.map((cat) => (
                        <div key={cat.id} className="bg-white/95 rounded-xl p-3 shadow-md">
                            {cat.title && (
                                <h4 className="text-gray-400 text-[10px] font-extrabold uppercase mb-1 tracking-wider">{cat.title}</h4>
                            )}
                            {cat.items.map((item) => (
                                <div key={item.id} className="py-0.5 border-b border-gray-100 last:border-0">
                                    <span className="text-sm font-bold leading-tight text-gray-900">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
             </div>

             <div className="mt-3 flex items-center justify-between">
                 {data.location && (
                    <div className="bg-white/20 text-white px-2 py-1 rounded-lg text-[9px] font-bold flex items-center">
                        <MapPin size={10} className="mr-1"/> {data.location}
                    </div>
                 )}
                 
                 <div className="bg-white rounded-xl py-2 px-4 shadow-xl transform rotate-1 border-2 border-white/50 ml-auto" style={{ color: accentColor }}>
                    <div className="flex items-center justify-center">
                       <span className="text-[10px] font-bold mr-1 text-gray-400 uppercase">FİYAT</span>
                       <span className="text-2xl font-black tracking-tighter">{data.price}₺</span>
                    </div>
                 </div>
             </div>
         </div>
      </div>
    );
  }

  return null;
};
