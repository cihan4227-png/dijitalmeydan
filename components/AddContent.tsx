
import React, { useState } from 'react';
import { 
  Lock, ChefHat, Store, FolderPlus, Edit2, Star, X, CheckCircle, ArrowLeft, ArrowRight,
  Palette, Image as ImageIcon, RefreshCcw, Trash2, Bike, Plus, Sparkles, 
  MapPin, Utensils, MessageCircle, Box, AlertTriangle, Home, DollarSign,
  Maximize, LayoutGrid, Thermometer, Layers, Calendar, FileText, Camera,
  Map, Grid3X3, HelpCircle, Info, Megaphone, CreditCard, TrendingUp, Wallet
} from 'lucide-react';
import { User, Post, Listing, Complaint, MenuTemplate, MenuItem, PostType } from '../types';
import { MenuCard } from './PostCards';
import { VILLAGES } from '../constants';

interface AddContentViewProps {
  user: User | null;
  onAddPost: (post: Post) => void;
  onAddListing: (listing: Listing) => void;
  onAddComplaint: (complaint: Complaint) => void;
  onUpdateUser: (user: User) => void;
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
const CATALCA_LOCATIONS = VILLAGES; 
const ROOM_OPTIONS = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1", "Villa", "Dükkan"];
const HEATING_OPTIONS = ["Doğalgaz (Kombi)", "Merkezi", "Merkezi (Pay Ölçer)", "Soba", "Klima", "Yerden Isıtma", "Yok"];
const FLOOR_OPTIONS = ["Bahçe Katı", "Giriş Katı", "1. Kat", "2. Kat", "3. Kat", "4. Kat", "5+ Kat", "Çatı Katı"];
const ZONING_OPTIONS = ["Konut İmarlı", "Ticari İmarlı", "Sanayi İmarlı", "Tarla", "Bağ/Bahçe", "Zeytinlik", "Sit Alanı"];

export const AddContentView: React.FC<AddContentViewProps> = ({ user, onAddPost, onAddListing, onAddComplaint, onUpdateUser, setActiveTab }) => {
  const [subFlow, setSubFlow] = useState<string | null>(null);
  const [addType, setAddType] = useState<string>('post');
  
  // Post Builder State
  const [postText, setPostText] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [selectedPostType, setSelectedPostType] = useState<PostType>('personal');

  // Ad Builder State
  const [adDuration, setAdDuration] = useState<number>(1);
  const [adContent, setAdContent] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adPrice, setAdPrice] = useState(50); // 1 Day = 50 TL

  // Estate Flow State
  const [showEstateMenu, setShowEstateMenu] = useState(true);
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
      const confirmed = window.confirm("Yakındaki müsait kuryelere çağrı gönderilsin mi?");
      if(confirmed) {
          alert("Çağrı oluşturuldu! En yakın kurye yönlendiriliyor.");
          setActiveTab('home');
      }
  };

  const handlePublishAd = () => {
      if (!user || !user.wallet) return;
      
      if (user.wallet.balance < adPrice) {
          alert("Yetersiz bakiye! Lütfen cüzdanınıza para yükleyin.");
          return;
      }

      const confirmed = window.confirm(`Bu işlem için cüzdanınızdan ${adPrice} TL çekilecektir. Onaylıyor musunuz?`);
      if (!confirmed) return;

      // 1. Deduct Balance
      const updatedWallet = {
          balance: user.wallet.balance - adPrice,
          transactions: [
              {
                  id: Date.now(),
                  type: 'debit' as const,
                  amount: adPrice,
                  description: `Reklam (${adDuration} Gün) - ${adTitle}`,
                  date: 'Bugün'
              },
              ...user.wallet.transactions
          ]
      };
      onUpdateUser({ ...user, wallet: updatedWallet });

      // 2. Create Sponsored Post
      onAddPost({
          id: Date.now(),
          type: 'business',
          isSponsored: true,
          adDuration: adDuration,
          dealTitle: adTitle,
          content: adContent,
          user: {
            id: user.id,
            name: user.name,
            avatar: user.avatar || user.name[0],
            type: 'business',
            verified: user.isVerified
          },
          timestamp: "Sponsorlu",
          likes: 0,
          comments: 0,
          shares: 0,
          ctaText: "Detaylı Bilgi",
          images: [STOCK_IMAGES[0]] // Mock image for ad
      });

      setActiveTab('forum');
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
      const hasItems = menuData.categories.some(c => c.items.length > 0);
      if (!menuData.title || !hasItems || !menuData.price) return;

      onAddPost({
          id: Date.now(),
          type: 'business',
          user: {
            id: user.id,
            name: user.name,
            avatar: user.avatar || user.name[0],
            type: user.type === 'business' ? 'business' : 'personal',
            verified: user.isVerified
          },
          timestamp: "Şimdi",
          likes: 0,
          comments: 0,
          shares: 0,
          templateType: 'menu',
          menuData: menuData
      });
      setActiveTab('forum');
  };

  const handleStandardPostPublish = () => {
      if(!postText) return;
      onAddPost({
          id: Date.now(),
          type: selectedPostType,
          user: {
            id: user.id,
            name: user.name,
            avatar: user.avatar || user.name[0],
            type: user.type === 'business' ? 'business' : 'personal',
            verified: user.isVerified
          },
          timestamp: "Şimdi",
          content: postText,
          likes: 0,
          comments: 0,
          shares: 0,
          village: selectedVillage || 'Merkez',
          problemStatus: selectedPostType === 'problem' ? 'pending' : undefined
      });
      setActiveTab('forum');
  }

  const handleEstatePublish = () => {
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
          type: estateData.type,
          category: 'estate',
          owner: user.name,
          ownerId: user.id,
          image: "https://images.unsplash.com/photo-1600596542815-22b4899975d6?auto=format&fit=crop&q=80&w=800",
          desc: richDescription.trim(),
          date: "Yeni"
      });
      setActiveTab('estate');
  };

  // --- RENDER SUB-FLOWS ---

  const renderMenuBuilder = () => (
      <div className="p-4 pb-32 space-y-5 animate-fadeIn">
          <div className="flex items-center mb-4 sticky top-0 bg-gray-50 z-10 py-2">
               <button onClick={() => setSubFlow(null)} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-700"/></button>
               <h2 className="font-bold text-xl text-gray-800">Menü Oluştur</h2>
          </div>

          {/* PREVIEW AREA */}
          <div className="flex justify-center mb-6">
              <div className="w-3/4 transform hover:scale-105 transition-transform duration-300">
                  <MenuCard data={menuData} restaurantName={user?.name || "Restoran Adı"} />
              </div>
          </div>

          {/* THEME & STYLE CONTROLS */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
              <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Tasarım Teması</label>
                  <div className="flex space-x-2">
                      {['modern', 'elegant', 'vibrant'].map(t => (
                          <button 
                              key={t}
                              onClick={() => setMenuData({ ...menuData, theme: t as any })}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border-2 transition-all ${menuData.theme === t ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                          >
                              {t}
                          </button>
                      ))}
                  </div>
              </div>
              
              {menuData.theme === 'vibrant' && (
                  <div>
                      <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Vurgu Rengi</label>
                      <div className="flex space-x-2">
                          {VIBRANT_COLORS.map(c => (
                              <button 
                                  key={c} 
                                  onClick={() => setMenuData({ ...menuData, accentColor: c })}
                                  className={`w-8 h-8 rounded-full border-2 ${menuData.accentColor === c ? 'border-gray-400 scale-110' : 'border-transparent'}`}
                                  style={{ backgroundColor: c }}
                              />
                          ))}
                      </div>
                  </div>
              )}
          </div>

          {/* CONTENT EDITING */}
          <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-3">
                  <input 
                      value={menuData.title}
                      onChange={(e) => setMenuData({ ...menuData, title: e.target.value })}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Menü Başlığı (Örn: Günün Menüsü)"
                  />
                  <div className="relative">
                      <input 
                          value={menuData.price}
                          onChange={(e) => setMenuData({ ...menuData, price: e.target.value })}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none pl-10"
                          placeholder="Toplam Fiyat"
                      />
                      <div className="absolute left-3 top-3 text-gray-400 font-bold">₺</div>
                  </div>
              </div>

              {menuData.categories.map((cat) => (
                  <div key={cat.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative group">
                      <button onClick={() => handleRemoveCategory(cat.id)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500"><X size={16}/></button>
                      
                      <input 
                          value={cat.title}
                          onChange={(e) => handleUpdateCategoryTitle(cat.id, e.target.value)}
                          className="w-full mb-3 font-bold text-sm text-indigo-600 border-b border-gray-100 pb-1 outline-none placeholder-indigo-300"
                          placeholder="Kategori Başlığı (Örn: Ana Yemek)"
                      />

                      <div className="space-y-2 mb-3">
                          {cat.items.map(item => (
                              <div key={item.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg group/item">
                                  <span className="text-sm text-gray-700">{item.text}</span>
                                  <button onClick={() => handleRemoveItemFromCategory(cat.id, item.id)} className="text-gray-300 hover:text-red-500"><Trash2 size={14}/></button>
                              </div>
                          ))}
                      </div>

                      <div className="flex items-center space-x-2">
                          <input 
                              value={newItemTexts[cat.id] || ''}
                              onChange={(e) => setNewItemTexts({ ...newItemTexts, [cat.id]: e.target.value })}
                              onKeyDown={(e) => e.key === 'Enter' && handleAddItemToCategory(cat.id)}
                              className="flex-1 p-2 bg-gray-50 rounded-lg text-sm outline-none border border-transparent focus:border-indigo-200 transition-colors"
                              placeholder="Yeni yemek/içecek ekle..."
                          />
                          <button onClick={() => handleAddItemToCategory(cat.id)} className="bg-indigo-100 text-indigo-600 p-2 rounded-lg hover:bg-indigo-200"><Plus size={18}/></button>
                      </div>
                  </div>
              ))}

              <button onClick={handleAddCategory} className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-bold hover:border-indigo-400 hover:text-indigo-500 transition-colors flex items-center justify-center">
                  <Plus size={18} className="mr-2"/> Yeni Kategori Ekle
              </button>
          </div>

          {/* ACTIONS */}
          <div className="pt-4">
              <button onClick={handleMenuPublish} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors">
                  Menüyü Yayınla
              </button>
          </div>
      </div>
  );

  const renderAdBuilder = () => (
      <div className="p-4 pb-32 space-y-5 animate-fadeIn">
          <div className="flex items-center mb-4 sticky top-0 bg-gray-50 z-10 py-2">
              <button onClick={() => setSubFlow(null)} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-700"/></button>
              <h2 className="font-bold text-xl text-gray-800">Reklam Oluştur</h2>
          </div>

          {/* Campaign Details */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-3">
              <h3 className="font-bold text-sm text-gray-700 uppercase border-b border-gray-100 pb-2">Kampanya Detayları</h3>
              <input 
                  value={adTitle}
                  onChange={e => setAdTitle(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Reklam Başlığı (Örn: %20 Yaz İndirimi)"
              />
              <textarea 
                  value={adContent}
                  onChange={e => setAdContent(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
                  placeholder="Kampanya açıklamasını buraya yazın..."
              />
          </div>

          {/* Duration & Budget */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-3">
              <h3 className="font-bold text-sm text-gray-700 uppercase border-b border-gray-100 pb-2">Süre ve Bütçe</h3>
              <div className="grid grid-cols-3 gap-2">
                  {[
                      { days: 1, price: 50, label: '1 Gün' },
                      { days: 3, price: 120, label: '3 Gün (Popüler)' },
                      { days: 7, price: 250, label: '1 Hafta' }
                  ].map(opt => (
                      <button 
                          key={opt.days}
                          onClick={() => { setAdDuration(opt.days); setAdPrice(opt.price); }}
                          className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${adDuration === opt.days ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                      >
                          <span className="text-xs font-bold mb-1">{opt.label}</span>
                          <span className="text-lg font-black">{opt.price} ₺</span>
                      </button>
                  ))}
              </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-5 rounded-2xl shadow-lg">
              <div className="flex justify-between items-center mb-4">
                  <span className="text-indigo-100 text-sm font-bold">Toplam Tutar</span>
                  <span className="text-3xl font-black">{adPrice} ₺</span>
              </div>
              <div className="flex justify-between items-center mb-6 border-t border-white/20 pt-4">
                  <span className="text-indigo-100 text-xs flex items-center"><Wallet size={14} className="mr-1"/> Cüzdan Bakiyesi</span>
                  <span className="font-bold">{user?.wallet?.balance || 0} ₺</span>
              </div>
              
              <button 
                  onClick={handlePublishAd}
                  disabled={(user?.wallet?.balance || 0) < adPrice}
                  className="w-full bg-white text-indigo-700 py-3 rounded-xl font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                  {(user?.wallet?.balance || 0) < adPrice ? "Yetersiz Bakiye" : "Onayla ve Yayınla"}
              </button>
          </div>
      </div>
  );

  const renderRealEstateForm = () => (
     <div className="p-4 pb-32 space-y-4 animate-fadeIn">
          <div className="flex items-center mb-2 sticky top-0 bg-gray-50 z-10 py-2">
               <button onClick={() => setSubFlow(null)} className="p-2 bg-white border border-gray-200 shadow-sm rounded-full mr-3 hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-700"/></button>
               <h2 className="font-bold text-xl text-gray-800">Yeni İlan</h2>
          </div>

          {/* Category Toggle */}
          <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
              <button 
                  onClick={() => setListingCategory('Konut')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${listingCategory === 'Konut' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                  Konut
              </button>
              <button 
                  onClick={() => setListingCategory('Arazi')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${listingCategory === 'Arazi' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                  Arsa / Tarla
              </button>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              {/* Common Fields */}
              <div className="space-y-4">
                  <div>
                      <label className="text-xs font-bold text-gray-500 mb-1 block">İlan Başlığı</label>
                      <input 
                          value={estateData.title}
                          onChange={e => setEstateData({...estateData, title: e.target.value})}
                          className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-100" 
                          placeholder="Örn: Kalfaköy'de Satılık Müstakil Ev" 
                      />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div>
                          <label className="text-xs font-bold text-gray-500 mb-1 block">Fiyat (TL)</label>
                          <input 
                              value={estateData.price}
                              onChange={e => setEstateData({...estateData, price: e.target.value})}
                              type="number"
                              className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-100" 
                              placeholder="0" 
                          />
                      </div>
                      <div>
                          <label className="text-xs font-bold text-gray-500 mb-1 block">Metrekare (m²)</label>
                          <input 
                              value={estateData.m2}
                              onChange={e => setEstateData({...estateData, m2: e.target.value})}
                              type="number"
                              className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-100" 
                              placeholder="0" 
                          />
                      </div>
                  </div>

                  <div>
                      <label className="text-xs font-bold text-gray-500 mb-1 block">Konum</label>
                      <select 
                          value={estateData.location}
                          onChange={e => setEstateData({...estateData, location: e.target.value})}
                          className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-100"
                      >
                          <option value="">Seçiniz</option>
                          {CATALCA_LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                      </select>
                  </div>

                  <div className="flex items-center space-x-4 py-2">
                      <label className="flex items-center cursor-pointer">
                          <input 
                              type="radio" 
                              name="type" 
                              checked={estateData.type === 'Satılık'} 
                              onChange={() => setEstateData({...estateData, type: 'Satılık'})}
                              className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                          />
                          <span className="ml-2 text-sm font-bold text-gray-700">Satılık</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                          <input 
                              type="radio" 
                              name="type" 
                              checked={estateData.type === 'Kiralık'} 
                              onChange={() => setEstateData({...estateData, type: 'Kiralık'})}
                              className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                          />
                          <span className="ml-2 text-sm font-bold text-gray-700">Kiralık</span>
                      </label>
                  </div>
              </div>

              {/* Category Specific Fields */}
              {listingCategory === 'Konut' ? (
                  <div className="space-y-4 pt-2 border-t border-gray-100">
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Oda Sayısı</label>
                              <select 
                                  value={estateData.roomCount}
                                  onChange={e => setEstateData({...estateData, roomCount: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              >
                                  <option value="">Seçiniz</option>
                                  {ROOM_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Isıtma</label>
                              <select 
                                  value={estateData.heating}
                                  onChange={e => setEstateData({...estateData, heating: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              >
                                  <option value="">Seçiniz</option>
                                  {HEATING_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Bulunduğu Kat</label>
                              <select 
                                  value={estateData.floor}
                                  onChange={e => setEstateData({...estateData, floor: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              >
                                  <option value="">Seçiniz</option>
                                  {FLOOR_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                           <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Bina Yaşı</label>
                              <input 
                                  value={estateData.age}
                                  onChange={e => setEstateData({...estateData, age: e.target.value})}
                                  type="number"
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                                  placeholder="0" 
                              />
                          </div>
                      </div>
                  </div>
              ) : (
                  <div className="space-y-4 pt-2 border-t border-gray-100">
                      <div>
                           <label className="text-xs font-bold text-gray-500 mb-1 block">İmar Durumu</label>
                           <select 
                              value={estateData.zoning}
                              onChange={e => setEstateData({...estateData, zoning: e.target.value})}
                              className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                           >
                               <option value="">Seçiniz</option>
                               {ZONING_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                           </select>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Ada</label>
                              <input 
                                  value={estateData.block}
                                  onChange={e => setEstateData({...estateData, block: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              />
                          </div>
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Parsel</label>
                              <input 
                                  value={estateData.parcel}
                                  onChange={e => setEstateData({...estateData, parcel: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              />
                          </div>
                          <div>
                              <label className="text-xs font-bold text-gray-500 mb-1 block">Kaks/Emsal</label>
                              <input 
                                  value={estateData.kaks}
                                  onChange={e => setEstateData({...estateData, kaks: e.target.value})}
                                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none"
                              />
                          </div>
                      </div>
                  </div>
              )}
              
              <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">Açıklama</label>
                  <textarea 
                      value={estateData.desc}
                      onChange={e => setEstateData({...estateData, desc: e.target.value})}
                      className="w-full h-32 p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none resize-none" 
                      placeholder="İlan detayları..." 
                  />
              </div>

              <button onClick={handleEstatePublish} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-colors">
                  İlanı Yayınla
              </button>
          </div>
     </div>
  );

  if (subFlow === 'menu') return renderMenuBuilder();
  if (subFlow === 'ad') return renderAdBuilder();

  const renderDynamicForm = () => {
    // Esnaf için Dinamik Formlar
    if (user?.type === 'business') {
      if (user.category === 'Emlak') {
         if (showEstateMenu) {
             return (
                 <div className="p-4 space-y-4 animate-fadeIn">
                     <h3 className="font-bold text-xl text-blue-600 mb-3 flex items-center"><Store className="mr-2"/> Emlakçı İşlemleri</h3>
                     
                     <button 
                        onClick={() => setShowEstateMenu(false)}
                        className="w-full bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 flex flex-col items-start justify-between shadow-lg hover:scale-[1.02] transition-transform relative overflow-hidden group text-left h-40"
                     >
                        <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-6 -mb-6 pointer-events-none"></div>
                        <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm text-white mb-auto">
                            <Home size={28} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-1">İlan Ver</h3>
                            <p className="text-blue-100 text-sm font-medium">Portföyünüze yeni bir mülk ekleyin.</p>
                        </div>
                        <div className="absolute top-4 right-4 bg-white/20 text-white p-2 rounded-full opacity-70 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={20} />
                        </div>
                     </button>

                     <button 
                        onClick={() => setSubFlow('ad')} 
                        className="w-full bg-white border border-indigo-100 p-4 rounded-2xl flex items-center shadow-sm hover:bg-indigo-50 transition-colors group"
                     >
                         <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600 mr-4 group-hover:bg-white group-hover:text-indigo-700 transition-colors">
                             <TrendingUp size={24} />
                         </div>
                         <div className="text-left">
                             <h4 className="font-bold text-gray-800">Reklam Ver</h4>
                             <p className="text-xs text-gray-500">Mevcut ilanlarınızı öne çıkarın.</p>
                         </div>
                     </button>
                 </div>
             );
         }
         return renderRealEstateForm();
      }
      
      // Other Business Types...
      return (
         <div className="p-4 space-y-4">
            <h3 className="font-bold text-xl text-indigo-600 mb-3 flex items-center"><Store className="mr-2"/> İşletme Paneli</h3>
            
            <button onClick={() => setSubFlow('ad')} className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-4 rounded-xl font-bold shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                <Megaphone className="mr-2"/> Sponsorlu Reklam Oluştur
            </button>

            <div className="grid grid-cols-2 gap-4">
                {user.category === 'Yemek' && (
                    <>
                        <button onClick={() => setSubFlow('menu')} className="bg-orange-50 text-orange-700 p-4 rounded-xl font-bold border border-orange-100 flex flex-col items-center justify-center shadow-sm hover:bg-orange-100">
                            <Utensils size={24} className="mb-2"/> Menü Ekle
                        </button>
                        <button onClick={handleCallCourier} className="bg-blue-50 text-blue-700 p-4 rounded-xl font-bold border border-blue-100 flex flex-col items-center justify-center shadow-sm hover:bg-blue-100">
                            <Bike size={24} className="mb-2"/> Kurye Çağır
                        </button>
                    </>
                )}
                {user.category === 'Fırın' && (
                    <button className="col-span-2 bg-yellow-50 text-yellow-700 p-4 rounded-xl font-bold border border-yellow-100 flex items-center justify-center shadow-sm hover:bg-yellow-100">
                        <Sparkles className="mr-2"/> Sıcak Ekmek Çıktı!
                    </button>
                )}
            </div>

            <textarea className="w-full p-3 bg-gray-50 rounded-lg border h-32 mb-4" placeholder="Müşterilerinize duyuru yapın..." />
            <button onClick={()=>onAddPost({
                id: Date.now(), 
                type: 'business',
                content:"Yeni duyuru", 
                user: {
                    id: user.id,
                    name: user.name,
                    avatar: user.avatar || user.name[0],
                    type: user.type === 'business' ? 'business' : 'personal',
                    verified: user.isVerified
                },
                timestamp:"Şimdi", 
                likes:0, 
                comments:0,
                shares:0
            })} className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold">Normal Gönderi Paylaş</button>
         </div>
      );
    }

    // Bireysel Kullanıcı için Standart Form
    return (
      <div className="p-4">
        <div className="flex space-x-2 mb-6 overflow-x-auto no-scrollbar">
           {[{id:'post', label:'Meydan Gönderisi', icon:<MessageCircle size={16}/>}, {id:'listing', label:'İlan (2.El)', icon:<Box size={16}/>}, {id:'complaint', label:'Şikayet/Talep', icon:<AlertTriangle size={16}/>}].map(t => (
             <button key={t.id} onClick={()=>setAddType(t.id)} className={`flex items-center px-4 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${addType===t.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-gray-500 border border-gray-200'}`}>
               {t.icon}<span className="ml-2">{t.label}</span>
             </button>
           ))}
        </div>

        {addType === 'post' && (
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 animate-fadeIn">
              <div className="mb-3 flex space-x-2 overflow-x-auto no-scrollbar">
                  <button 
                    onClick={() => setSelectedPostType('personal')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${selectedPostType === 'personal' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'}`}
                  >
                      Standart
                  </button>
                  <button 
                    onClick={() => setSelectedPostType('question')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors flex items-center ${selectedPostType === 'question' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-500'}`}
                  >
                      <HelpCircle size={12} className="mr-1"/> Soru
                  </button>
                  <button 
                    onClick={() => setSelectedPostType('problem')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors flex items-center ${selectedPostType === 'problem' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'}`}
                  >
                      <AlertTriangle size={12} className="mr-1"/> Sorun Bildir
                  </button>
              </div>

              <textarea 
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                className="w-full h-32 p-3 bg-gray-50 rounded-xl border-none resize-none focus:ring-2 focus:ring-indigo-100 outline-none text-gray-900" 
                placeholder={selectedPostType === 'problem' ? "Sorunu ve konumunu detaylıca anlatın..." : "Köy meydanında ne paylaşmak istersin?"}
              />
              
              <div className="mt-3">
                  <label className="text-xs font-bold text-gray-500 flex items-center mb-1"><MapPin size={12} className="mr-1"/> Konum Seçimi (Hangi Köy?)</label>
                  <select 
                    value={selectedVillage}
                    onChange={(e) => setSelectedVillage(e.target.value)}
                    className="w-full p-2 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-800"
                  >
                      <option value="">Genel (Tüm Çatalca)</option>
                      {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
              </div>

              <div className="flex justify-between items-center mt-4">
                   <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                       <ImageIcon size={20}/>
                   </button>
                   <button onClick={handleStandardPostPublish} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-indigo-700">Paylaş</button>
              </div>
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
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-blue-700 text-xs font-bold flex items-center">
                  <Info size={16} className="mr-2"/> Bu bildirimler doğrudan belediye sistemine düşecektir.
              </div>
              <input className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none" placeholder="Şikayet Konusu" />
              <textarea className="w-full h-32 p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none" placeholder="Detaylı Açıklama (Konum belirtiniz)" />
              <button onClick={()=>onAddComplaint({id: Date.now(), title:"Yeni Şikayet", status:"İletildi", desc:"..."})} className="w-full bg-red-600 text-white py-4 rounded-xl font-bold shadow-lg">Şikayeti Gönder</button>
           </div>
        )}
      </div>
    );
  };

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
