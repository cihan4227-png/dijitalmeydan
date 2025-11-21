
import React, { useState } from 'react';
import { ArrowLeft, MapPin, Share2, Heart, Phone, LayoutGrid, List, Car, Home, ShoppingBag, Package } from 'lucide-react';
import { Listing } from '../types';

interface ListingsViewProps {
  listings: Listing[];
  secondHandListings: Listing[];
  onBack: () => void;
}

// Categories for the main screen
const CATEGORIES = [
    { id: 'estate_sale', label: 'Satılık Emlak', icon: <Home size={24}/>, color: 'bg-blue-100 text-blue-600', type: 'estate', filterType: 'Satılık' },
    { id: 'estate_rent', label: 'Kiralık Emlak', icon: <Home size={24}/>, color: 'bg-indigo-100 text-indigo-600', type: 'estate', filterType: 'Kiralık' },
    { id: 'second_hand', label: 'İkinci El', icon: <ShoppingBag size={24}/>, color: 'bg-green-100 text-green-600', type: 'secondHand' },
    { id: 'vehicle', label: 'Vasıta', icon: <Car size={24}/>, color: 'bg-orange-100 text-orange-600', type: 'vehicle' }, // Mock category for UI
    { id: 'spare_parts', label: 'Yedek Parça', icon: <Package size={24}/>, color: 'bg-gray-100 text-gray-600', type: 'other' },
];

export const ListingsView: React.FC<ListingsViewProps> = ({ listings, secondHandListings, onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | null>(null); // e.g., 'Satılık', 'Kiralık'
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  // --- DETAIL VIEW ---
  if (selectedListing) return (
    <div className="pb-32 bg-white min-h-screen animate-fadeIn">
      <div className="relative h-72">
        <img src={selectedListing.image} className="w-full h-full object-cover" alt={selectedListing.title} />
        <button onClick={() => setSelectedListing(null)} className="absolute top-4 left-4 p-2 bg-white/30 backdrop-blur-md rounded-full text-white hover:bg-white/50"><ArrowLeft size={24}/></button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-20">
           <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-bold mb-2 inline-block">{selectedListing.type}</span>
           <h2 className="text-white font-bold text-2xl leading-tight mb-1">{selectedListing.title}</h2>
           <p className="text-gray-300 text-sm flex items-center"><MapPin size={14} className="mr-1"/> {selectedListing.location}</p>
        </div>
      </div>
      <div className="p-6 -mt-6 bg-white rounded-t-3xl relative z-10 space-y-6">
         <div className="flex justify-between items-center">
            <div>
               <p className="text-xs text-gray-400 font-bold uppercase">Fiyat</p>
               <p className="text-2xl font-extrabold text-indigo-600">{selectedListing.price} ₺</p>
            </div>
            <div className="flex space-x-2">
               <button className="p-3 bg-indigo-50 rounded-full text-indigo-600"><Share2 size={20}/></button>
               <button className="p-3 bg-rose-50 rounded-full text-rose-600"><Heart size={20}/></button>
            </div>
         </div>
         <div>
            <h3 className="font-bold text-gray-800 mb-2">Detaylar</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{selectedListing.desc}</p>
         </div>
         <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
               <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-lg mr-3">
                  {selectedListing.owner[0]}
               </div>
               <div>
                  <p className="text-xs text-gray-400 font-bold">İLAN SAHİBİ</p>
                  <p className="font-bold text-gray-800">{selectedListing.owner}</p>
               </div>
            </div>
            <button className="bg-green-500 text-white p-3 rounded-xl shadow-lg hover:bg-green-600 transition-colors"><Phone size={20}/></button>
         </div>
      </div>
    </div>
  );

  // --- LIST VIEW (Items) ---
  if (activeCategory) {
      // Combine all listings to filter
      const allListings = [...listings, ...secondHandListings];
      
      let filteredListings = allListings.filter(l => l.category === activeCategory);
      if (activeFilter) {
          filteredListings = filteredListings.filter(l => l.type === activeFilter);
      }

      // Title Helper
      const categoryTitle = CATEGORIES.find(c => c.type === activeCategory)?.label || 'İlanlar';

      return (
        <div className="pb-32 animate-fadeIn bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 shadow-sm">
                <div className="flex items-center">
                    <button onClick={() => { setActiveCategory(null); setActiveFilter(null); }} className="mr-3 p-2 hover:bg-gray-100 rounded-full text-gray-700">
                        <ArrowLeft size={20}/>
                    </button>
                    <h2 className="font-bold text-lg text-gray-800">{activeFilter ? `${activeFilter} ${activeCategory === 'estate' ? 'Emlak' : ''}` : (activeCategory === 'secondHand' ? 'İkinci El' : 'İlanlar')}</h2>
                </div>
                <div className="flex bg-gray-100 rounded-lg p-1">
                    <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white shadow text-indigo-600' : 'text-gray-400'}`}>
                        <LayoutGrid size={18}/>
                    </button>
                    <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white shadow text-indigo-600' : 'text-gray-400'}`}>
                        <List size={18}/>
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className={`p-4 ${viewMode === 'grid' ? 'grid grid-cols-2 gap-4' : 'space-y-4'}`}>
                {filteredListings.length === 0 ? (
                    <div className="col-span-2 text-center text-gray-400 mt-10">
                        <p>Bu kategoride henüz ilan bulunmamaktadır.</p>
                    </div>
                ) : (
                    filteredListings.map(l => (
                        <div 
                            onClick={() => setSelectedListing(l)} 
                            key={l.id} 
                            className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group cursor-pointer
                                ${viewMode === 'list' ? 'flex h-32' : ''}
                            `}
                        >
                            <div className={`relative overflow-hidden bg-gray-200 ${viewMode === 'list' ? 'w-32 h-full' : 'h-40'}`}>
                                <img src={l.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={l.title} />
                                {viewMode === 'grid' && (
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-indigo-900 shadow-sm">
                                        {l.price} ₺
                                    </div>
                                )}
                            </div>
                            <div className={`p-3 flex flex-col justify-between ${viewMode === 'list' ? 'flex-1' : ''}`}>
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1 line-clamp-2">{l.title}</h3>
                                        {viewMode === 'list' && <span className="text-indigo-600 font-bold text-sm">{l.price} ₺</span>}
                                    </div>
                                    <p className="text-[10px] text-gray-500 flex items-center mt-1"><MapPin size={10} className="mr-1"/> {l.location}</p>
                                </div>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-[10px] text-gray-400">{l.date}</span>
                                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{l.type}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
      );
  }

  // --- MAIN CATEGORY SELECTOR ---
  return (
    <div className="pb-32 animate-fadeIn bg-gray-50 min-h-screen">
       <div className="bg-white p-4 sticky top-0 z-30 flex items-center border-b border-gray-100 shadow-sm">
          <button onClick={onBack} className="mr-3 p-2 hover:bg-gray-100 rounded-full text-gray-700">
            <ArrowLeft size={20}/>
          </button>
          <h2 className="font-bold text-lg text-gray-800">İlan Kategorileri</h2>
       </div>

       <div className="p-4 grid grid-cols-2 gap-4">
          {CATEGORIES.map(cat => (
             <button 
                key={cat.id} 
                onClick={() => {
                    setActiveCategory(cat.type);
                    if(cat.filterType) setActiveFilter(cat.filterType);
                    else setActiveFilter(null);
                }}
                className="aspect-square bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center p-4 hover:shadow-md transition-all active:scale-95"
             >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 ${cat.color}`}>
                    {cat.icon}
                </div>
                <span className="font-bold text-gray-700">{cat.label}</span>
             </button>
          ))}
       </div>
    </div>
  );
};
