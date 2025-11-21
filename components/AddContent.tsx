
import React, { useState } from 'react';
import { 
  Lock, ChefHat, Store, FolderPlus, Edit2, Star, X, CheckCircle, ArrowLeft, 
  Palette, Image as ImageIcon, RefreshCcw, Trash2, Bike, Plus, Sparkles, 
  MapPin, Utensils, MessageCircle, Box, AlertTriangle, Home, DollarSign,
  Maximize, LayoutGrid, Thermometer, Layers, Calendar, FileText, Camera,
  Map, Grid3X3, Wand2, Crop, Aperture, Sun, Download
} from 'lucide-react';
import { User, Post, Listing, Complaint, MenuTemplate, MenuItem } from '../types';
import { MenuCard } from './PostCards';

interface AddContentViewProps {
  user: User | null;
  onAddPost: (post: Post) => void;
  onAddListing: (listing: Listing) => void;
  onAddComplaint: (complaint: Complaint) => void;
  setActiveTab: (tab: string) => void;
}

const STOCK_IMAGES = [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800", // Kofte
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800", // Burger
    "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800", // Pizza
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800", // Healthy
    "https://images.unsplash.com/photo-1599189619744-b7d955a8433d?auto=format&fit=crop&q=80&w=800", // Dessert
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", // Restaurant Ambience
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800", // Fish
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800", // Bakery
];

const MOCK_LOGOS = [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=100", 
    "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&q=80&w=100",
    "https://images.unsplash.com/photo-1595475207225-428b62bda831?auto=format&fit=crop&q=80&w=100",
    "https://cdn-icons-png.flaticon.com/512/1904/1904221.png",
    "https://cdn-icons-png.flaticon.com/512/1046/1046747.png"
];

const VIBRANT_COLORS = [
    '#f97316', // Orange
    '#ef4444', // Red
    '#eab308', // Yellow
    '#8b5cf6', // Purple
    '#3b82f6', // Blue
    '#10b981', // Emerald
    '#1f2937', // Dark
];

// Real Estate Options
const CATALCA_LOCATIONS = [
    "Çatalca Merkez", "Akalan", "Atatürk", "Aydınlar", "Bahşayiş", "Başak", "Belgrat", 
    "Celepköy", "Çakıl", "Çanakça", "Çiftlikköy", "Dağyenice", "Elbasan", "Fatih", 
    "Ferhatpaşa", "Gökçeali", "Gümüşpınar", "Hallaçlı", "Hisarbeyli", "İhsaniye", 
    "İnceğiz", "İzzettin", "Kabakça", "Kaleiçi", "Kalfa", "Karacaköy", "Karamandere", 
    "Kestanelik", "Kızılcaali", "Muratbey", "Nakkaş", "Oklalı", "Ormanlı", "Ovayenice", 
    "Örcünlü", "Subaşı", "Yalıköy", "Yaylacık", "Yazlık"
];
const ROOM_OPTIONS = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1", "Villa", "Dükkan"];
const HEATING_OPTIONS = ["Doğalgaz (Kombi)", "Merkezi", "Merkezi (Pay Ölçer)", "Soba", "Klima", "Yerden Isıtma", "Yok"];
const FLOOR_OPTIONS = ["Bahçe Katı", "Giriş Katı", "1. Kat", "2. Kat", "3. Kat", "4. Kat", "5+ Kat", "Çatı Katı"];
const ZONING_OPTIONS = ["Konut İmarlı", "Ticari İmarlı", "Sanayi İmarlı", "Tarla", "Bağ/Bahçe", "Zeytinlik", "Sit Alanı"];

export const AddContentView: React.FC<AddContentViewProps> = ({ user, onAddPost, onAddListing, onAddComplaint, setActiveTab }) => {
  const [subFlow, setSubFlow] = useState<string | null>(null);
  const [addType, setAddType] = useState<string>('post');
  
  // Estate Flow State
  const [estateFlow, setEstateFlow] = useState<'menu' | 'form' | 'photoEditor'>('menu');
  const [listingCategory, setListingCategory] = useState<'Konut' | 'Arazi'>('Konut');
  
  // Menu Builder State
  const [menuData, setMenuData] = useState<MenuTemplate>({
    title: '',
    categories: [
        { id: 1, title: 'Başlangıçlar', items: [] }
    ],
    price: '',
    theme: 'modern',
    accentColor: '#f97316',
    customImage: STOCK_IMAGES[0],
    logo: '',
    location: user?.address || ''
  });
  
  // Real Estate Builder State
  const [estateData, setEstateData] = useState({
      title: '',
      price: '',
      m2: '',
      location: user?.address || '',
      type: 'Satılık', // Satılık, Kiralık
      category: 'estate',
      // Residential Fields
      roomCount: '',
      heating: '',
      floor: '',
      age: '',
      // Land Fields
      zoning: '', // İmar
      block: '', // Ada
      parcel: '', // Parsel
      kaks: '', // Emsal
      desc: ''
  });
  
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [showLogoSelector, setShowLogoSelector] = useState(false);
  
  // Temporary states for adding items to specific categories
  const [newItemTexts, setNewItemTexts] = useState<{[key: number]: string}>({});

  // Photo Editor State
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);
  const [photoFilter, setPhotoFilter] = useState<'none' | 'enhanced' | 'hdr'>('none');


  if (!user) return (
    <div className="flex h-screen items-center justify-center flex-col p-4">
      <Lock className="text-gray-300 mb-4" size={48}/>
      <p className="mb-4 text-gray-500">İçerik eklemek için giriş yapmalısınız.</p>
      <button onClick={()=>setActiveTab('auth')} className="bg-indigo-600 text-white px-6 py-2 rounded-lg">Giriş Yap</button>
      <button onClick={()=>setActiveTab('home')} className="mt-4 text-gray-400">İptal</button>
    </div>
  );

  // --- HANDLERS ---

  const handleCallCourier = () => {
      // Mock functionality
      const confirmed = window.confirm("Yakındaki müsait kuryelere çağrı gönderilsin mi?");
      if(confirmed) {
          alert("Çağrı oluşturuldu! En yakın kurye (Moto Kurye Programı) yönlendiriliyor.");
          setActiveTab('home');
      }
  };

  const handleAddCategory = () => {
      const newCatId = Date.now();
      setMenuData({
          ...menuData,
          categories: [...menuData.categories, { id: newCatId, title: 'Yeni Kategori', items: [] }]
      });
  };

  const handleRemoveCategory = (catId: number) => {
      setMenuData({
          ...menuData,
          categories: menuData.categories.filter(c => c.id !== catId)
      });
  };

  const handleUpdateCategoryTitle = (catId: number, newTitle: string) => {
      setMenuData({
          ...menuData,
          categories: menuData.categories.map(c => c.id === catId ? { ...c, title: newTitle } : c)
      });
  };

  const handleAddItemToCategory = (catId: number) => {
      const text = newItemTexts[catId];
      if(!text || !text.trim()) return;

      const newItem: MenuItem = { id: Date.now(), text: text };
      
      setMenuData({
          ...menuData,
          categories: menuData.categories.map(c => 
              c.id === catId ? { ...c, items: [...c.items, newItem] } : c
          )
      });
      
      // Clear input for this category
      setNewItemTexts({ ...newItemTexts, [catId]: '' });
  };

  const handleRemoveItemFromCategory = (catId: number, itemId: number) => {
      setMenuData({
          ...menuData,
          categories: menuData.categories.map(c => 
              c.id === catId ? { ...c, items: c.items.filter(i => i.id !== itemId) } : c
          )
      });
  };

  const handleMenuPublish = () => {
      // Flatten items to check if empty
      const hasItems = menuData.categories.some(c => c.items.length > 0);
      
      if (!menuData.title || !hasItems || !menuData.price) return;

      onAddPost({
          id: Date.now(),
          user: user.name,
          avatar: user.name[0],
          time: "Şimdi",
          likes: 0,
          comments: 0,
          templateType: 'menu',
          menuData: menuData
      });
      setActiveTab('forum');
  };

  const handleEstatePublish = () => {
      // Combine rich details into description for now since backend is mocked
      let richDescription = `${estateData.desc}\n\n--- ÖZELLİKLER ---\n`;
      richDescription += `📐 Alan: ${estateData.m2} m²\n`;

      if (listingCategory === 'Konut') {
          richDescription += `🏠 Oda: ${estateData.roomCount || '-'}\n`;
          richDescription += `🔥 Isıtma: ${estateData.heating || '-'}\n`;
          richDescription += `🏢 Kat: ${estateData.floor || '-'}\n`;
          richDescription += `📅 Bina Yaşı: ${estateData.age || '-'}\n`;
      } else {
          richDescription += `🏗️ İmar: ${estateData.zoning || '-'}\n`;
          richDescription += `🗺️ Ada/Parsel: ${estateData.block}/${estateData.parcel}\n`;
          richDescription += `📏 KAKS/Emsal: ${estateData.kaks || '-'}\n`;
      }

      onAddListing({
          id: Date.now(),
          title: estateData.title,
          price: estateData.price,
          location: estateData.location,
          type: estateData.type, // Satılık/Kiralık
          category: 'estate',
          owner: user.name,
          ownerId: user.id,
          image: "https://images.unsplash.com/photo-1600596542815-22b4899975d6?auto=format&fit=crop&q=80&w=800", // Default Mock Image
          desc: richDescription.trim(),
          date: "Yeni"
      });
      setActiveTab('estate');
  };

  const renderMenuBuilder = () => (
    <div className="p-4 animate-fadeIn pb-24 bg-gray-50 min-h-screen">
        <div className="flex items-center mb-4 sticky top-0 bg-gray-50 z-10 py-2">
            <button onClick={() => setSubFlow(null)} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-700"/></button>
            <h2 className="font-bold text-xl text-gray-800">Menü Tasarımcısı</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* --- CONTROLS --- */}
            <div className="space-y-6">
                
                {/* THEME SELECTOR */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                   <label className="block text-xs font-extrabold text-gray-500 mb-3 uppercase tracking-wide flex items-center">
                      <Palette size={14} className="mr-1"/> Tasarım Şablonu
                   </label>
                   <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => setMenuData({...menuData, theme: 'modern'})}
                        className={`p-3 rounded-xl border-2 text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1 ${menuData.theme === 'modern' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                      >
                         <span className="w-full h-2 bg-gray-800 rounded-full mb-1"></span>
                         <span>Modern</span>
                      </button>
                      <button 
                        onClick={() => setMenuData({...menuData, theme: 'elegant'})}
                        className={`p-3 rounded-xl border-2 text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1 ${menuData.theme === 'elegant' ? 'border-stone-600 bg-stone-50 text-stone-700' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                      >
                         <span className="w-full h-2 bg-[#fdfbf7] border border-gray-300 rounded-full mb-1"></span>
                         <span>Klasik</span>
                      </button>
                      <button 
                        onClick={() => setMenuData({...menuData, theme: 'vibrant'})}
                        className={`p-3 rounded-xl border-2 text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1 ${menuData.theme === 'vibrant' ? 'border-orange-600 bg-orange-50 text-orange-700' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                      >
                         <span className="w-full h-2 bg-orange-500 rounded-full mb-1"></span>
                         <span>Canlı</span>
                      </button>
                   </div>

                   {/* Vibrant Color Picker */}
                   {menuData.theme === 'vibrant' && (
                       <div className="mt-4 animate-fadeIn">
                           <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase">Renk Teması</label>
                           <div className="flex flex-wrap gap-2">
                               {VIBRANT_COLORS.map(color => (
                                   <button 
                                      key={color}
                                      onClick={() => setMenuData({...menuData, accentColor: color})}
                                      className={`w-8 h-8 rounded-full border-2 shadow-sm transition-transform ${menuData.accentColor === color ? 'scale-110 border-gray-400' : 'border-transparent scale-100'}`}
                                      style={{ backgroundColor: color }}
                                   />
                               ))}
                           </div>
                       </div>
                   )}
                </div>

                {/* LOGO SELECTOR */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                        <label className="block text-xs font-extrabold text-gray-500 uppercase tracking-wide flex items-center">
                            <Star size={14} className="mr-1"/> İşletme Logosu
                        </label>
                        <button onClick={() => setShowLogoSelector(!showLogoSelector)} className="text-indigo-600 text-xs font-bold flex items-center bg-indigo-50 px-2 py-1 rounded-md">
                            <RefreshCcw size={12} className="mr-1"/> Seç
                        </button>
                    </div>

                    {showLogoSelector && (
                        <div className="grid grid-cols-5 gap-2 mb-3 animate-fadeIn">
                            {MOCK_LOGOS.map((logo, i) => (
                                <button key={i} onClick={() => { setMenuData({...menuData, logo: logo}); setShowLogoSelector(false); }} className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-indigo-500 focus:border-indigo-500 relative p-1 bg-gray-50">
                                    <img src={logo} className="w-full h-full object-contain rounded-full" alt="Logo Option"/>
                                    {menuData.logo === logo && <div className="absolute inset-0 bg-indigo-500/30 flex items-center justify-center rounded-lg"><CheckCircle className="text-white" size={16}/></div>}
                                </button>
                            ))}
                            {/* Option to remove logo */}
                            <button onClick={() => { setMenuData({...menuData, logo: ''}); setShowLogoSelector(false); }} className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300">
                                <X size={16}/>
                            </button>
                        </div>
                    )}
                    
                    <div className="flex items-center space-x-3 bg-gray-50 p-2 rounded-xl border border-gray-200">
                        {menuData.logo ? (
                            <img src={menuData.logo} className="w-10 h-10 rounded-full object-cover bg-white border border-gray-200" alt="Selected Logo"/>
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400"><Store size={20}/></div>
                        )}
                        <span className="text-xs text-gray-500 font-medium">{menuData.logo ? 'Logo seçildi' : 'Varsayılan ikon kullanılacak'}</span>
                    </div>
                </div>
                
                {/* IMAGE SELECTOR */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                        <label className="block text-xs font-extrabold text-gray-500 uppercase tracking-wide flex items-center">
                            <ImageIcon size={14} className="mr-1"/> Kapak Fotoğrafı
                        </label>
                        <button onClick={() => setShowImageSelector(!showImageSelector)} className="text-indigo-600 text-xs font-bold flex items-center bg-indigo-50 px-2 py-1 rounded-md">
                            <RefreshCcw size={12} className="mr-1"/> Değiştir
                        </button>
                    </div>
                    
                    {showImageSelector && (
                        <div className="grid grid-cols-4 gap-2 mb-3 animate-fadeIn">
                            {STOCK_IMAGES.map((img, i) => (
                                <button key={i} onClick={() => { setMenuData({...menuData, customImage: img}); setShowImageSelector(false); }} className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-indigo-500 focus:border-indigo-500 relative">
                                    <img src={img} className="w-full h-full object-cover" alt="Stock"/>
                                    {menuData.customImage === img && <div className="absolute inset-0 bg-indigo-500/30 flex items-center justify-center"><CheckCircle className="text-white" size={20}/></div>}
                                </button>
                            ))}
                        </div>
                    )}
                    
                    <div className="h-24 w-full rounded-xl overflow-hidden relative">
                        <img src={menuData.customImage} className="w-full h-full object-cover" alt="Current"/>
                    </div>
                </div>

                {/* CONTENT INPUTS */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                    <div>
                        <label className="block text-xs font-extrabold text-gray-500 mb-1 uppercase">Menü Ana Başlığı</label>
                        <input 
                            value={menuData.title}
                            onChange={e => setMenuData({...menuData, title: e.target.value})}
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-gray-900 font-bold focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                            placeholder="Örn: Günün Fırsat Menüsü"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-extrabold text-gray-500 mb-1 uppercase">İşletme Konumu</label>
                        <input 
                            value={menuData.location || ''}
                            onChange={e => setMenuData({...menuData, location: e.target.value})}
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-gray-900 font-bold focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                            placeholder="Örn: Çatalca Meydan"
                        />
                    </div>

                    <div>
                         <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-extrabold text-gray-500 uppercase">Menü Kategorileri</label>
                            <button onClick={handleAddCategory} className="text-[10px] bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-md font-bold flex items-center">
                                <FolderPlus size={12} className="mr-1"/> Kategori Ekle
                            </button>
                         </div>

                        <div className="space-y-4">
                            {menuData.categories.map((cat) => (
                                <div key={cat.id} className="border border-gray-200 rounded-xl p-3 bg-gray-50/50">
                                    {/* Category Title */}
                                    <div className="flex items-center mb-3">
                                        <Edit2 size={14} className="text-gray-400 mr-2"/>
                                        <input 
                                            value={cat.title}
                                            onChange={(e) => handleUpdateCategoryTitle(cat.id, e.target.value)}
                                            className="flex-1 bg-transparent border-b border-gray-300 text-sm font-bold text-gray-800 focus:border-indigo-500 outline-none px-1 py-0.5"
                                            placeholder="Kategori Adı (Örn: Çorbalar)"
                                        />
                                        <button onClick={() => handleRemoveCategory(cat.id)} className="ml-2 text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                                    </div>

                                    {/* Add Item to Category */}
                                    <div className="flex space-x-2 mb-2">
                                        <input 
                                            value={newItemTexts[cat.id] || ''}
                                            onChange={e => setNewItemTexts({ ...newItemTexts, [cat.id]: e.target.value })}
                                            onKeyDown={e => e.key === 'Enter' && handleAddItemToCategory(cat.id)}
                                            className="flex-1 p-2 bg-white rounded-lg border border-gray-200 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-500"
                                            placeholder="Ürün ekle (Enter)"
                                        />
                                        <button 
                                            onClick={() => handleAddItemToCategory(cat.id)}
                                            className="p-2 bg-indigo-600 text-white rounded-lg"
                                        >
                                            <Plus size={16}/>
                                        </button>
                                    </div>

                                    {/* Items List */}
                                    <div className="space-y-1">
                                        {cat.items.map(item => (
                                            <div key={item.id} className="flex justify-between items-center bg-white p-2 rounded-md border border-gray-100 text-sm text-gray-700">
                                                <span>{item.text}</span>
                                                <button onClick={() => handleRemoveItemFromCategory(cat.id, item.id)} className="text-gray-400 hover:text-red-500"><X size={14}/></button>
                                            </div>
                                        ))}
                                        {cat.items.length === 0 && <p className="text-xs text-gray-400 italic px-1">Henüz ürün eklenmedi.</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-extrabold text-gray-500 mb-1 uppercase">Toplam Menü Fiyatı</label>
                        <input 
                            value={menuData.price}
                            onChange={e => setMenuData({...menuData, price: e.target.value})}
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-gray-900 font-bold focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                            placeholder="Örn: 150"
                        />
                    </div>
                </div>
                
                <button 
                    onClick={handleMenuPublish}
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 transition-colors"
                >
                    Menüyü Paylaş
                </button>
            </div>
            
            {/* --- LIVE PREVIEW --- */}
            <div>
                 <div className="sticky top-20">
                    <div className="flex items-center justify-between mb-2 px-1">
                        <label className="text-xs font-extrabold text-gray-500 uppercase flex items-center">
                            <Sparkles size={14} className="mr-1 text-indigo-500"/> Canlı Önizleme
                        </label>
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-bold border border-indigo-100">
                            {user?.name}
                        </span>
                    </div>
                    <div className="transform scale-95 origin-top">
                        <MenuCard data={menuData} restaurantName={user?.name || "Restoran Adı"} />
                    </div>
                 </div>
            </div>
        </div>
    </div>
  );

  const renderRealEstateForm = () => (
    <div className="p-4 pb-32 space-y-5 animate-fadeIn">
        <div className="flex items-center mb-4">
            <button onClick={() => setEstateFlow('menu')} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100">
                <ArrowLeft size={20} className="text-gray-700"/>
            </button>
            <h2 className="font-bold text-xl text-gray-800">Yeni İlan Ekle</h2>
        </div>
        
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-xl">
            <h2 className="font-bold text-xl text-blue-800 flex items-center"><Home className="mr-2"/> Profesyonel Emlak İlanı</h2>
            <p className="text-blue-600 text-xs mt-1">Detaylı bilgiler girerek ilanınızın öne çıkmasını sağlayın.</p>
        </div>

        {/* Category Switch: Residential vs Land */}
        <div className="flex p-1 bg-gray-200 rounded-xl mb-2">
            <button 
                onClick={() => setListingCategory('Konut')}
                className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center justify-center ${listingCategory === 'Konut' ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500'}`}
            >
                <Home size={16} className="mr-2"/> Konut / İşyeri
            </button>
            <button 
                onClick={() => setListingCategory('Arazi')}
                className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center justify-center ${listingCategory === 'Arazi' ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500'}`}
            >
                <Map size={16} className="mr-2"/> Arsa / Arazi
            </button>
        </div>

        {/* Transaction Type */}
        <div className="flex p-1 bg-gray-100 rounded-xl">
            <button 
                onClick={() => setEstateData({...estateData, type: 'Satılık'})}
                className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${estateData.type === 'Satılık' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
            >
                Satılık
            </button>
            <button 
                onClick={() => setEstateData({...estateData, type: 'Kiralık'})}
                className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${estateData.type === 'Kiralık' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
            >
                Kiralık
            </button>
        </div>

        {/* Basic Info */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-bold text-gray-700 text-sm uppercase border-b border-gray-100 pb-2">Temel Bilgiler</h3>
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">İlan Başlığı</label>
                <input 
                    value={estateData.title} 
                    onChange={e => setEstateData({...estateData, title: e.target.value})}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                    placeholder="Örn: Merkezde Lüks Daire" 
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 flex items-center"><DollarSign size={12} className="mr-1"/> Fiyat (TL)</label>
                    <input 
                        type="number"
                        value={estateData.price} 
                        onChange={e => setEstateData({...estateData, price: e.target.value})}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                        placeholder="0" 
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 flex items-center"><MapPin size={12} className="mr-1"/> Konum</label>
                    <select 
                        value={estateData.location} 
                        onChange={e => setEstateData({...estateData, location: e.target.value})}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black"
                    >
                        <option value="">Seçiniz</option>
                        {CATALCA_LOCATIONS.map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>

        {/* Property Details - Conditional Rendering */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-bold text-gray-700 text-sm uppercase border-b border-gray-100 pb-2">
                {listingCategory === 'Konut' ? 'Mülk Özellikleri' : 'Arazi Özellikleri'}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
                {/* Common Field */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 flex items-center"><Maximize size={12} className="mr-1"/> Metrekare</label>
                    <input 
                        type="number"
                        value={estateData.m2} 
                        onChange={e => setEstateData({...estateData, m2: e.target.value})}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                        placeholder="m²" 
                    />
                </div>

                {listingCategory === 'Konut' ? (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><LayoutGrid size={12} className="mr-1"/> Oda Sayısı</label>
                            <select 
                                    value={estateData.roomCount} 
                                    onChange={e => setEstateData({...estateData, roomCount: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black"
                            >
                                <option value="">Seçiniz</option>
                                {ROOM_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Thermometer size={12} className="mr-1"/> Isıtma Tipi</label>
                            <select 
                                    value={estateData.heating} 
                                    onChange={e => setEstateData({...estateData, heating: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black"
                            >
                                <option value="">Seçiniz</option>
                                {HEATING_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Layers size={12} className="mr-1"/> Bulunduğu Kat</label>
                            <select 
                                    value={estateData.floor} 
                                    onChange={e => setEstateData({...estateData, floor: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black"
                            >
                                <option value="">Seçiniz</option>
                                {FLOOR_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Calendar size={12} className="mr-1"/> Bina Yaşı</label>
                            <input 
                                    value={estateData.age} 
                                    onChange={e => setEstateData({...estateData, age: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                                    placeholder="Örn: 5, Sıfır" 
                            />
                        </div>
                    </>
                ) : (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Map size={12} className="mr-1"/> İmar Durumu</label>
                            <select 
                                    value={estateData.zoning} 
                                    onChange={e => setEstateData({...estateData, zoning: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black"
                            >
                                <option value="">Seçiniz</option>
                                {ZONING_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Grid3X3 size={12} className="mr-1"/> Ada</label>
                            <input 
                                    value={estateData.block} 
                                    onChange={e => setEstateData({...estateData, block: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                                    placeholder="Örn: 123" 
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Grid3X3 size={12} className="mr-1"/> Parsel</label>
                            <input 
                                    value={estateData.parcel} 
                                    onChange={e => setEstateData({...estateData, parcel: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                                    placeholder="Örn: 4" 
                            />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-xs font-bold text-gray-500 flex items-center"><Maximize size={12} className="mr-1"/> KAKS / Emsal</label>
                            <input 
                                    value={estateData.kaks} 
                                    onChange={e => setEstateData({...estateData, kaks: e.target.value})}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none text-black" 
                                    placeholder="Örn: 0.30, 1.20" 
                            />
                        </div>
                    </>
                )}
            </div>
        </div>

        {/* Description & Media */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-bold text-gray-700 text-sm uppercase border-b border-gray-100 pb-2">Açıklama ve Medya</h3>
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 flex items-center"><FileText size={12} className="mr-1"/> Detaylı Açıklama</label>
                <textarea 
                    value={estateData.desc}
                    onChange={e => setEstateData({...estateData, desc: e.target.value})}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:border-blue-500 outline-none h-32 resize-none text-black" 
                    placeholder="İlan detaylarını buraya yazınız..." 
                />
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors cursor-pointer">
                <Camera size={32} className="mb-2"/>
                <span className="text-sm font-bold">Fotoğraf Yükle</span>
                <span className="text-xs">(Simülasyon)</span>
            </div>
        </div>

        <button onClick={handleEstatePublish} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-colors">
            İlanı Yayınla
        </button>
    </div>
  );

  const renderPhotoEditor = () => (
    <div className="p-4 pb-32 space-y-5 animate-fadeIn">
        <div className="flex items-center mb-4">
            <button onClick={() => setEstateFlow('menu')} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100">
                <ArrowLeft size={20} className="text-gray-700"/>
            </button>
            <h2 className="font-bold text-xl text-gray-800">Emlak Stüdyosu</h2>
        </div>

        <div className="bg-gray-900 rounded-2xl overflow-hidden aspect-square relative shadow-xl flex items-center justify-center">
            <img 
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800" 
                className={`w-full h-full object-cover transition-all duration-700 ${photoFilter === 'enhanced' ? 'brightness-110 contrast-110 saturate-110' : ''} ${photoFilter === 'hdr' ? 'brightness-105 contrast-125 saturate-105' : ''}`}
                alt="Editing"
            />
            
            {isProcessingPhoto && (
                 <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                     <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                     <p className="text-white font-bold">Yapay Zeka İyileştiriyor...</p>
                 </div>
            )}

            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                {photoFilter === 'none' ? 'Orijinal' : photoFilter === 'enhanced' ? 'Akıllı İyileştirme' : 'HDR Modu'}
            </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
             <button 
                onClick={() => {
                    setIsProcessingPhoto(true);
                    setTimeout(() => { setIsProcessingPhoto(false); setPhotoFilter('enhanced'); }, 1500);
                }}
                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center space-y-2 transition-all ${photoFilter === 'enhanced' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
             >
                 <Wand2 size={24}/>
                 <span className="text-xs font-bold text-center">Otomatik İyileştir</span>
             </button>
             
             <button 
                 onClick={() => {
                    setIsProcessingPhoto(true);
                    setTimeout(() => { setIsProcessingPhoto(false); setPhotoFilter('hdr'); }, 1500);
                }}
                className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center space-y-2 transition-all ${photoFilter === 'hdr' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
             >
                 <Aperture size={24}/>
                 <span className="text-xs font-bold text-center">HDR Modu</span>
             </button>

             <button 
                 onClick={() => {
                    setIsProcessingPhoto(true);
                    setTimeout(() => { setIsProcessingPhoto(false); setPhotoFilter('none'); }, 500);
                }}
                className="p-4 rounded-xl border-2 border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex flex-col items-center justify-center space-y-2 transition-all"
             >
                 <RefreshCcw size={24}/>
                 <span className="text-xs font-bold text-center">Sıfırla</span>
             </button>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 text-sm mb-3">Manuel Ayarlar</h3>
             <div className="space-y-4">
                 <div className="flex items-center">
                     <Sun size={16} className="text-gray-400 mr-3"/>
                     <input type="range" className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"/>
                 </div>
                 <div className="flex items-center">
                     <Crop size={16} className="text-gray-400 mr-3"/>
                     <input type="range" className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"/>
                 </div>
             </div>
        </div>

        <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 flex items-center justify-center transition-colors">
            <Download size={20} className="mr-2"/> Fotoğrafı Kaydet
        </button>
    </div>
  );

  const renderDynamicForm = () => {
    // Esnaf için Dinamik Formlar
    if (user?.type === 'business') {
      if (user.category === 'Emlak') {
         if (estateFlow === 'menu') {
             return (
                 <div className="p-4 pb-32 space-y-4 animate-fadeIn h-full flex flex-col justify-center">
                      <h2 className="text-center font-bold text-2xl text-gray-800 mb-6">Ne Yapmak İstersiniz?</h2>
                      
                      <button 
                        onClick={() => setEstateFlow('form')}
                        className="w-full py-8 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-3xl shadow-xl transform transition-transform active:scale-95 flex flex-col items-center justify-center group"
                      >
                          <div className="bg-white/20 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
                              <Home size={40} />
                          </div>
                          <span className="text-2xl font-bold">İlan Ver</span>
                          <span className="text-blue-100 text-sm mt-1">Yeni mülk girişi yap</span>
                      </button>

                      <button 
                        onClick={() => setEstateFlow('photoEditor')}
                        className="w-full py-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl shadow-xl transform transition-transform active:scale-95 flex flex-col items-center justify-center group"
                      >
                          <div className="bg-white/20 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
                              <Wand2 size={40} />
                          </div>
                          <span className="text-2xl font-bold">Emlak Stüdyosu</span>
                          <span className="text-indigo-100 text-sm mt-1">Fotoğrafları yapay zeka ile düzenle</span>
                      </button>
                 </div>
             );
         }
         if (estateFlow === 'form') return renderRealEstateForm();
         if (estateFlow === 'photoEditor') return renderPhotoEditor();
      }
      if (user.category === 'Yemek') {
         return (
            <div className="p-4 space-y-4">
               <h3 className="font-bold text-xl text-orange-600 mb-3 flex items-center"><ChefHat className="mr-2"/> Restoran İşlemleri</h3>
               
               <button onClick={() => setSubFlow('menu')} className="w-full bg-orange-50 text-orange-700 p-4 rounded-xl font-bold border border-orange-100 flex items-center justify-center shadow-sm hover:bg-orange-100 transition-colors">
                  <Utensils className="mr-2"/> Günün Menüsünü Ekle
               </button>

               <button onClick={handleCallCourier} className="w-full bg-blue-50 text-blue-700 p-4 rounded-xl font-bold border border-blue-100 flex items-center justify-center shadow-sm hover:bg-blue-100 transition-colors">
                  <Bike className="mr-2"/> Kurye Çağır
               </button>
            </div>
         );
      }
      if (user.category === 'Sağlık') {
          return (
              <div className="p-4 space-y-4">
                  <h3 className="font-bold text-xl text-red-600 mb-3 flex items-center"><Store className="mr-2"/> Eczane İşlemleri</h3>
                  
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-red-100 flex justify-between items-center">
                      <span className="font-bold text-gray-700">Nöbet Durumu</span>
                      <button className="bg-red-100 text-red-600 px-4 py-1.5 rounded-full text-sm font-bold">Aktif Değil</button>
                  </div>

                  <button className="w-full bg-red-50 text-red-700 p-4 rounded-xl font-bold border border-red-100 flex items-center justify-center shadow-sm hover:bg-red-100 transition-colors">
                      <MessageCircle className="mr-2"/> Duyuru / Uyarı Ekle
                  </button>
              </div>
          );
      }
      if (user.category === 'Fırın') {
        return (
            <div className="p-4 space-y-4">
                <h3 className="font-bold text-xl text-yellow-600 mb-3 flex items-center"><Store className="mr-2"/> Fırın İşlemleri</h3>
                
                <button className="w-full bg-yellow-50 text-yellow-700 p-4 rounded-xl font-bold border border-yellow-100 flex items-center justify-center shadow-sm hover:bg-yellow-100 transition-colors">
                    <Sparkles className="mr-2"/> Sıcak Ekmek Çıktı!
                </button>

                <button className="w-full bg-orange-50 text-orange-700 p-4 rounded-xl font-bold border border-orange-100 flex items-center justify-center shadow-sm hover:bg-orange-100 transition-colors">
                    <Plus className="mr-2"/> Ürün Ekle
                </button>
            </div>
        );
      }
      if (user.category === 'Hizmet') {
        return (
            <div className="p-4 space-y-4">
                <h3 className="font-bold text-xl text-slate-600 mb-3 flex items-center"><Store className="mr-2"/> Servis İşlemleri</h3>
                
                <button className="w-full bg-slate-50 text-slate-700 p-4 rounded-xl font-bold border border-slate-100 flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors">
                    <Plus className="mr-2"/> Randevu Saati Aç
                </button>
            </div>
        );
      }
      return (
         <div className="p-4 space-y-4">
            <h3 className="font-bold text-xl text-indigo-600 mb-3 flex items-center"><Store className="mr-2"/> Genel İşletme Gönderisi</h3>
            <textarea className="w-full p-3 bg-gray-50 rounded-lg border h-32 mb-4" placeholder="Müşterilerinize duyuru yapın..." />
            <button onClick={()=>onAddPost({id: Date.now(), content:"Yeni duyuru", user:user.name, time:"Şimdi", avatar:user.name[0], likes:0, comments:0})} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Paylaş</button>
         </div>
      );
    }

    // Bireysel Kullanıcı için Standart Form
    return (
      <div className="p-4">
        <div className="flex space-x-2 mb-6 overflow-x-auto no-scrollbar">
           {[{id:'post', label:'Gönderi', icon:<MessageCircle size={16}/>}, {id:'listing', label:'İlan (2.El)', icon:<Box size={16}/>}, {id:'complaint', label:'Şikayet/Talep', icon:<AlertTriangle size={16}/>}].map(t => (
             <button key={t.id} onClick={()=>setAddType(t.id)} className={`flex items-center px-4 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${addType===t.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-gray-500 border border-gray-200'}`}>
               {t.icon}<span className="ml-2">{t.label}</span>
             </button>
           ))}
        </div>

        {addType === 'post' && (
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 animate-fadeIn">
              <textarea className="w-full h-40 p-3 bg-gray-50 rounded-xl border-none resize-none focus:ring-2 focus:ring-indigo-100 outline-none" placeholder="Ne paylaşmak istersiniz? (Köy Meydanı)" />
              <button onClick={()=>onAddPost({id: Date.now(), content:"Yeni bireysel gönderi", user:user.name, time:"Şimdi", avatar:user.name[0], likes:0, comments:0})} className="w-full mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg">Paylaş</button>
           </div>
        )}

        {addType === 'listing' && (
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4 animate-fadeIn">
              <input className="w-full p-3 bg-gray-50 rounded-xl border outline-none" placeholder="Ürün Adı / İlan Başlığı (2. El Eşya)" />
              <textarea className="w-full h-24 p-3 bg-gray-50 rounded-xl border outline-none" placeholder="Detaylı Açıklama" />
              <button onClick={()=>onAddListing({id: Date.now(), title:"2. El Eşya", price:"100 ₺", location:"Merkez", type:"Eşya", category: 'secondHand', owner:user.name, image:"https://via.placeholder.com/400/200"})} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg">İlanı Yayınla</button>
           </div>
        )}
        
        {addType === 'complaint' && (
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4 animate-fadeIn">
              <input className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none" placeholder="Şikayet Konusu" />
              <textarea className="w-full h-32 p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none" placeholder="Detaylı Açıklama (Belediye veya Muhtarlığa iletilecek)" />
              <button onClick={()=>onAddComplaint({id: Date.now(), title:"Yeni Şikayet", status:"İletildi", desc:"..."})} className="w-full bg-red-600 text-white py-4 rounded-xl font-bold shadow-lg">Şikayeti Gönder</button>
           </div>
        )}
      </div>
    );
  };

  if (subFlow === 'menu') return renderMenuBuilder();

  return (
    <div className="min-h-screen bg-gray-50 pb-32 pt-safe">
       <div className="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-30">
          <h2 className="font-bold text-lg text-gray-800">Yeni İçerik Ekle</h2>
          <button onClick={() => setActiveTab('home')} className="p-2 bg-gray-100 rounded-full"><X size={20}/></button>
       </div>
       {renderDynamicForm()}
    </div>
  );
};
