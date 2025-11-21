
import React, { useState } from 'react';
import { 
  ArrowLeft, CreditCard, TrendingUp, User as UserIcon, Wallet, Bell, Shield, 
  HelpCircle, ChevronRight, Save, Eye, Phone, Heart, Megaphone, ChefHat, 
  Warehouse, Plus, Thermometer, Activity, Wrench, Clock, Calendar, ShoppingBag,
  DollarSign, Users, FileText, AlertCircle, ClipboardList, BarChart2, Camera, CheckCircle, Sparkles
} from 'lucide-react';
import { User } from '../types';

interface ProfileViewProps {
  user: User | null;
  onLogout: () => void;
  onBack: () => void;
  onMessagesClick: () => void;
}

const WalletView = ({ onBack }: { onBack: () => void }) => (
  <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
    <div className="bg-indigo-600 p-6 text-white rounded-b-3xl relative">
       <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full"><ArrowLeft size={20}/></button>
       <h2 className="text-2xl font-bold text-center mt-2">Cüzdanım</h2>
       <div className="mt-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <p className="text-indigo-100 text-xs mb-1 font-bold opacity-80">MEVCUT BAKİYE</p>
          <h3 className="text-4xl font-bold">1.250 ₺</h3>
          <p className="text-xs mt-2 flex items-center text-indigo-100"><TrendingUp size={12} className="mr-1"/> Reklam harcamaları için kullanılabilir</p>
       </div>
    </div>
    <div className="p-4 space-y-3">
       <h3 className="font-bold text-gray-700">Son İşlemler</h3>
       {[1,2,3].map(i => (
         <div key={i} className="bg-white p-3 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center">
               <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-3"><CreditCard size={20}/></div>
               <div>
                  <p className="font-bold text-sm text-gray-800">Bakiye Yükleme</p>
                  <p className="text-[10px] text-gray-400">Bugün, 14:30</p>
               </div>
            </div>
            <span className="font-bold text-green-600">+500 ₺</span>
         </div>
       ))}
    </div>
  </div>
);

const NotificationSettingsView = ({ onBack }: { onBack: () => void }) => (
   <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
      <div className="bg-white p-4 sticky top-0 z-30 flex items-center border-b border-gray-100">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full mr-2"><ArrowLeft size={20}/></button>
        <h2 className="font-bold text-gray-800">Bildirim Ayarları</h2>
      </div>
      <div className="p-4 space-y-3">
         {["Yeni İlanlar", "Kampanyalar", "Forum Yanıtları", "Haberler", "Etkinlik Hatırlatıcı"].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between">
               <span className="text-sm font-medium text-gray-700">{item}</span>
               <div className={`w-10 h-6 rounded-full p-1 transition-colors ${i < 3 ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${i < 3 ? 'translate-x-4' : ''}`}></div>
               </div>
            </div>
         ))}
      </div>
   </div>
);

const ReceiptScannerView = ({ onBack, onScanComplete }: { onBack: () => void, onScanComplete: (amount: number) => void }) => {
    const [scanning, setScanning] = useState(false);
    const [scanned, setScanned] = useState(false);
    const [detectedAmount, setDetectedAmount] = useState(0);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setScanning(true);
            // Simulate AI processing delay
            setTimeout(() => {
                setScanning(false);
                setScanned(true);
                // Simulate a random amount detected from receipt
                const amount = Math.floor(Math.random() * 500) + 50; 
                setDetectedAmount(amount);
            }, 2000);
        }
    };

    const handleConfirm = () => {
        onScanComplete(detectedAmount);
        onBack();
    };

    return (
        <div className="pb-24 bg-gray-900 min-h-screen animate-fadeIn flex flex-col">
            <div className="p-4 flex items-center text-white">
                <button onClick={onBack} className="p-2 bg-white/10 rounded-full mr-3"><ArrowLeft size={20}/></button>
                <h2 className="font-bold text-lg">Fiş Tarayıcı</h2>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                {!scanning && !scanned && (
                    <div className="w-full max-w-sm bg-gray-800 rounded-3xl border-2 border-dashed border-gray-600 p-8 flex flex-col items-center justify-center relative overflow-hidden group">
                        <input type="file" accept="image/*" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                        <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                            <Camera size={32} className="text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Fişin Fotoğrafını Çek</h3>
                        <p className="text-gray-400 text-sm">Veya galeriden yükle. Yapay zeka otomatik olarak tutarı okuyacaktır.</p>
                    </div>
                )}

                {scanning && (
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 relative mb-6">
                            <div className="absolute inset-0 border-4 border-indigo-500/30 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                            <Sparkles className="absolute inset-0 m-auto text-indigo-400 animate-pulse" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Fiş Analiz Ediliyor...</h3>
                        <p className="text-gray-400 text-sm">Lütfen bekleyin</p>
                    </div>
                )}

                {scanned && (
                    <div className="w-full max-w-sm bg-gray-800 rounded-3xl p-8 flex flex-col items-center border border-green-500/30 animate-fadeIn">
                        <CheckCircle size={64} className="text-green-500 mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-1">{detectedAmount} ₺</h3>
                        <p className="text-green-400 text-sm font-bold mb-6">Tutar Başarıyla Okundu</p>
                        <button onClick={handleConfirm} className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold transition-colors shadow-lg">
                            Ciroyu Güncelle
                        </button>
                        <button onClick={() => { setScanned(false); setDetectedAmount(0); }} className="mt-4 text-gray-400 text-sm">
                            Tekrar Tara
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const BusinessSpecificPanel = ({ category, onBack, onMessagesClick }: { category: string, onBack: () => void, onMessagesClick: () => void }) => {
  const [dailyRevenue, setDailyRevenue] = useState(8450);
  const [showScanner, setShowScanner] = useState(false);

  if (showScanner) {
      return <ReceiptScannerView onBack={() => setShowScanner(false)} onScanComplete={(amount) => setDailyRevenue(prev => prev + amount)} />;
  }

  // RESTORAN DASHBOARD
  if (category === 'Yemek') {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-orange-500 p-6 text-white rounded-b-3xl relative shadow-lg">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><ChefHat className="mr-2"/> Restoran Paneli</h2>
            <div className="mt-4 flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-md border border-white/10">
               <div>
                  <p className="text-orange-100 text-xs font-bold">GÜNLÜK CİRO</p>
                  <p className="text-2xl font-bold">{dailyRevenue} ₺</p>
               </div>
               <div className="w-10 h-10 bg-white text-orange-600 rounded-full flex items-center justify-center shadow-md">
                  <DollarSign size={20}/>
               </div>
            </div>
         </div>

         <div className="p-4 space-y-4">
             {/* Key Metrics */}
             <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-orange-400">
                   <span className="text-2xl font-bold text-gray-800 block">24</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Sipariş</span>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-green-500">
                   <span className="text-2xl font-bold text-gray-800 block">%85</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Doluluk</span>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-yellow-400">
                   <span className="text-2xl font-bold text-gray-800 block">4.9</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Puan</span>
                </div>
             </div>

             {/* Insight Card */}
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start">
                <div className="bg-blue-50 p-2 rounded-lg mr-3 text-blue-600"><TrendingUp size={20}/></div>
                <div>
                    <h4 className="font-bold text-sm text-gray-800">Popüler Ürünler</h4>
                    <p className="text-xs text-gray-500 mt-1">Bugün en çok <span className="font-bold text-gray-700">Köfte Porsiyon</span> ve <span className="font-bold text-gray-700">Piyaz</span> satıldı.</p>
                </div>
             </div>

             <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wider ml-1">Hızlı İşlemler</h3>
             <div className="space-y-3">
                <button onClick={() => setShowScanner(true)} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-indigo-50 transition-colors border border-gray-50">
                    <Camera className="mr-3 text-indigo-500 bg-indigo-100 p-1 rounded-md box-content" size={18}/> Fiş Tara / Satış Ekle
                </button>
                <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-orange-50 transition-colors border border-gray-50">
                    <Plus className="mr-3 text-orange-500 bg-orange-100 p-1 rounded-md box-content" size={18}/> Günün Menüsünü Güncelle
                </button>
                <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-purple-50 transition-colors border border-gray-50">
                    <Megaphone className="mr-3 text-purple-500 bg-purple-100 p-1 rounded-md box-content" size={18}/> İndirim Kampanyası Başlat
                </button>
                <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-blue-50 transition-colors border border-gray-50">
                    <Phone className="mr-3 text-blue-500 bg-blue-100 p-1 rounded-md box-content" size={18}/> Müşteri Mesajları
                </button>
             </div>
         </div>
      </div>
    );
  }

  // EMLAK DASHBOARD
  if (category === 'Emlak') {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-blue-600 p-6 text-white rounded-b-3xl relative shadow-lg">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><Warehouse className="mr-2"/> Emlak Paneli</h2>
             <div className="mt-4 flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-md border border-white/10">
               <div>
                  <p className="text-blue-100 text-xs font-bold">PORTFÖY DEĞERİ</p>
                  <p className="text-xl font-bold">12.5 Milyon ₺</p>
               </div>
               <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-md">
                  <BarChart2 size={20}/>
               </div>
            </div>
         </div>

         <div className="p-4 space-y-4">
             {/* Key Metrics */}
             <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-blue-500">
                   <span className="text-2xl font-bold text-gray-800 block">12</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Aktif İlan</span>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-indigo-500">
                   <span className="text-2xl font-bold text-gray-800 block">145</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Görüntülenme</span>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-center border-t-4 border-cyan-500">
                   <span className="text-2xl font-bold text-gray-800 block">3</span>
                   <span className="text-[10px] text-gray-500 font-bold uppercase">Yeni Lead</span>
                </div>
             </div>
             
             {/* Performance Insight */}
             <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start">
                 <div className="mr-3 mt-1 text-indigo-600"><Activity size={20}/></div>
                 <div>
                     <h4 className="font-bold text-sm text-indigo-900">Haftalık Performans</h4>
                     <p className="text-xs text-indigo-700 mt-1 leading-relaxed">
                         <span className="font-bold">"Subaşı Taş Ev"</span> ilanınız son 24 saatte normalden <span className="font-bold">%40 daha fazla</span> görüntülendi. Öne çıkarmak için iyi bir zaman!
                     </p>
                 </div>
             </div>

             <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wider ml-1">Hızlı İşlemler</h3>
             <div className="space-y-3">
                <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-blue-50 transition-colors border border-gray-50">
                    <TrendingUp className="mr-3 text-blue-500 bg-blue-100 p-1 rounded-md box-content" size={18}/> İlanları Öne Çıkar
                </button>
                <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-gray-50 transition-colors border border-gray-50">
                    <Users className="mr-3 text-gray-500 bg-gray-100 p-1 rounded-md box-content" size={18}/> Müşteri Talepleri
                </button>
             </div>
         </div>
      </div>
    );
  }

  // SAĞLIK / ECZANE DASHBOARD
  if (category === 'Sağlık') {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-red-600 p-6 text-white rounded-b-3xl relative shadow-lg">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><Activity className="mr-2"/> Eczane Paneli</h2>
         </div>
         
         <div className="p-4 space-y-4">
            {/* Duty Status Card */}
            <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-red-500 flex justify-between items-center relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="font-bold text-gray-800 text-lg">Nöbet Durumu</h3>
                  <p className="text-xs text-gray-500 mt-1">Şu an nöbetçi değilsiniz.</p>
               </div>
               <div className="w-14 h-8 bg-gray-200 rounded-full p-1 cursor-pointer transition-colors relative">
                  <div className="w-6 h-6 bg-white rounded-full shadow-md transform transition-transform"></div>
               </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-t-4 border-red-400">
                  <div className="flex justify-center mb-2 text-red-500"><FileText size={24}/></div>
                  <span className="text-2xl font-bold text-gray-800 block">18</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Reçete Girişi</span>
               </div>
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-t-4 border-blue-400">
                  <div className="flex justify-center mb-2 text-blue-500"><ClipboardList size={24}/></div>
                  <span className="text-2xl font-bold text-gray-800 block">5</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Stok Uyarısı</span>
               </div>
            </div>

            {/* Alert */}
            <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start">
                <AlertCircle className="text-red-500 mr-3 mt-0.5" size={20}/>
                <div>
                    <h4 className="font-bold text-sm text-red-800">Kritik Stok Uyarısı</h4>
                    <p className="text-xs text-red-600 mt-1">
                        Antibiyotik grubunda 3 kalemde stok seviyesi %15'in altına düştü.
                    </p>
                </div>
            </div>

            <div className="space-y-3">
               <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-red-50 transition-colors border border-gray-50">
                  <Thermometer className="mr-3 text-red-500 bg-red-100 p-1 rounded-md box-content" size={18}/> Hızlı İlaç Sorgula
               </button>
               <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-blue-50 transition-colors border border-gray-50">
                  <Phone className="mr-3 text-blue-500 bg-blue-100 p-1 rounded-md box-content" size={18}/> Müşteri Mesajları
               </button>
            </div>
         </div>
      </div>
    );
  }

  // HİZMET / TAMİR DASHBOARD
  if (category === 'Hizmet') {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-slate-700 p-6 text-white rounded-b-3xl relative">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><Wrench className="mr-2"/> Servis Paneli</h2>
         </div>
         
         <div className="p-4">
            <div className="grid grid-cols-2 gap-4 mb-4">
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-b-4 border-slate-500">
                  <span className="text-3xl font-bold text-gray-800 block">4</span>
                  <span className="text-xs text-gray-500">Bekleyen Araç</span>
               </div>
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-b-4 border-yellow-500">
                  <span className="text-3xl font-bold text-gray-800 block">2</span>
                  <span className="text-xs text-gray-500">Randevu</span>
               </div>
            </div>

            <h3 className="font-bold text-gray-700 mb-3">İşlemler</h3>
            <div className="space-y-3">
               <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-slate-50 transition-colors">
                  <Clock className="mr-2 text-slate-600"/> Randevu Oluştur
               </button>
               <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-green-50 transition-colors">
                  <Bell className="mr-2 text-green-600"/> Mesajlara Git
               </button>
               <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-blue-50 transition-colors">
                  <Calendar className="mr-2 text-blue-500"/> Haftalık Program
               </button>
            </div>
         </div>
      </div>
    );
  }

  // FIRIN DASHBOARD
  if (category === 'Fırın') {
    return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-yellow-600 p-6 text-white rounded-b-3xl relative">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><ShoppingBag className="mr-2"/> Fırın Paneli</h2>
         </div>
         
         <div className="p-4">
             <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 text-white shadow-lg mb-6 flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform">
                <div>
                   <h3 className="font-bold text-lg">Sıcak Ekmek Çıktı! 🥖</h3>
                   <p className="text-xs text-yellow-100">Müşterilerine bildirim gönder.</p>
                </div>
                <Bell size={24} className="animate-bounce"/>
             </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-b-4 border-yellow-400">
                  <span className="text-3xl font-bold text-gray-800 block">450</span>
                  <span className="text-xs text-gray-500">Ekmek Üretimi</span>
               </div>
               <div className="bg-white p-4 rounded-xl shadow-sm text-center border-b-4 border-orange-400">
                  <span className="text-3xl font-bold text-gray-800 block">12</span>
                  <span className="text-xs text-gray-500">Askıda Ekmek</span>
               </div>
            </div>

            <div className="space-y-3">
               <button onClick={() => setShowScanner(true)} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-indigo-50 transition-colors border border-gray-50">
                   <Camera className="mr-3 text-indigo-500 bg-indigo-100 p-1 rounded-md box-content" size={18}/> Fiş Tara / Satış Ekle
               </button>
               <button className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-yellow-50 transition-colors">
                  <Plus className="mr-2 text-yellow-600"/> Ürün Ekle (Simit, Poğaça)
               </button>
               <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-orange-50 transition-colors">
                  <Heart className="mr-2 text-orange-500"/> Müşteri Mesajları
               </button>
            </div>
         </div>
      </div>
    );
  }

  // GENEL ESNAF PANELI (FALLBACK)
  return (
    <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
       <div className="bg-indigo-600 p-6 text-white rounded-b-3xl relative">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center">Esnaf Paneli</h2>
       </div>
       <div className="p-4 text-center text-gray-500">Genel işletme istatistikleri...</div>
    </div>
  );
};

const BusinessPanelView = ({ onBack, category, onMessagesClick }: { onBack: () => void, category?: string, onMessagesClick: () => void }) => {
   if (category) return <BusinessSpecificPanel category={category} onBack={onBack} onMessagesClick={onMessagesClick} />;

   const [activeTab, setActiveTab] = useState('stats'); 
   return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <div className="bg-white p-4 border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center">
           <button onClick={onBack} className="mr-3 p-2 hover:bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
           <h2 className="font-bold text-gray-800">Esnaf Paneli</h2>
        </div>
      </div>
      
      <div className="p-4">
         <div className="flex bg-gray-200 p-1 rounded-xl mb-4">
            <button onClick={()=>setActiveTab('stats')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab==='stats' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}>İstatistikler</button>
            <button onClick={()=>setActiveTab('ads')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab==='ads' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}>Reklamlar</button>
         </div>

         {activeTab === 'stats' ? (
            <div className="space-y-4 animate-fadeIn">
                <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                   <Eye size={32} className="mx-auto text-blue-500 mb-2" />
                   <h3 className="text-3xl font-bold text-gray-800">1,240</h3>
                   <p className="text-gray-500 text-sm">Bu hafta görüntülenme</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                      <Phone size={24} className="mx-auto text-green-500 mb-1"/>
                      <span className="text-xl font-bold">86</span>
                      <p className="text-xs text-gray-400">Arama</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                      <Heart size={24} className="mx-auto text-red-500 mb-1"/>
                      <span className="text-xl font-bold">45</span>
                      <p className="text-xs text-gray-400">Favori</p>
                   </div>
                </div>
            </div>
         ) : (
            <div className="space-y-4 animate-fadeIn">
               <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-xl text-white shadow-lg flex items-center justify-between">
                  <div>
                     <h3 className="font-bold text-lg">Yeni Reklam Oluştur</h3>
                     <p className="text-xs text-indigo-100">İşletmeni öne çıkar, daha çok müşteriye ulaş.</p>
                  </div>
                  <button className="bg-white text-indigo-600 p-2 rounded-lg"><Megaphone size={20}/></button>
               </div>
               <h3 className="font-bold text-gray-700 mt-4">Aktif Reklamlar</h3>
               <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                  <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded">AKTİF</div>
                  <h4 className="font-bold text-gray-800">Ana Sayfa Vitrin</h4>
                  <p className="text-xs text-gray-500 mb-2">Bitiş: 25 Kasım 2025</p>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                     <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">3.400 Görüntülenme</p>
               </div>
            </div>
         )}
      </div>
    </div>
   );
};

const SettingsView = ({ user, onBack }: { user: User, onBack: () => void }) => {
  const [name, setName] = useState(user.name);
  return (
    <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
      <div className="bg-white p-4 sticky top-0 z-30 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full mr-2"><ArrowLeft size={20}/></button>
        <h2 className="font-bold text-gray-800">Hesap Bilgileri</h2>
        <button onClick={() => { onBack(); }} className="text-green-600 font-bold text-sm flex items-center"><Save size={16} className="mr-1"/> Kaydet</button>
      </div>
      <div className="p-4">
         <div className="bg-white p-4 rounded-xl shadow-sm">
            <label className="text-xs font-bold text-gray-500">İSİM / ÜNVAN</label>
            <input value={name} onChange={e=>setName(e.target.value)} className="w-full border-b border-gray-200 py-2 outline-none focus:border-green-500"/>
         </div>
      </div>
    </div>
  );
};

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout, onBack, onMessagesClick }) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  if (!user) return null;

  if (activeTab === 'wallet') return <WalletView onBack={()=>setActiveTab(null)}/>;
  if (activeTab === 'notifications') return <NotificationSettingsView onBack={()=>setActiveTab(null)}/>;
  if (activeTab === 'business') return <BusinessPanelView onBack={()=>setActiveTab(null)} category={user.category} onMessagesClick={onMessagesClick} />;
  if (activeTab === 'settings') return <SettingsView user={user} onBack={()=>setActiveTab(null)}/>;

  const menuItems = [
     { id: 'settings', label: "Hesap Bilgileri", icon: <UserIcon size={18}/>, desc: "Kişisel bilgilerini düzenle" },
     { id: 'wallet', label: "Cüzdanım", icon: <Wallet size={18}/>, desc: "Puan ve ödeme yöntemleri" },
     { id: 'notifications', label: "Bildirim Ayarları", icon: <Bell size={18}/>, desc: "Hangi bildirimleri alacaksın?" },
     { id: 'security', label: "Gizlilik ve Güvenlik", icon: <Shield size={18}/>, desc: "Şifre ve giriş yöntemleri" },
     { id: 'help', label: "Yardım Merkezi", icon: <HelpCircle size={18}/>, desc: "SSS ve Canlı Destek" },
  ];

  return (
    <div className="pb-32 bg-gray-50 min-h-screen animate-fadeIn">
       {/* Profile Header */}
       <div className="bg-indigo-600 p-6 pt-safe text-white rounded-b-[2.5rem] shadow-xl relative text-center">
          <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ArrowLeft className="text-white" size={20}/></button>
          <div className="w-24 h-24 bg-white rounded-full mx-auto flex items-center justify-center text-indigo-600 text-3xl font-bold mb-2 shadow-lg">{user.name[0]}</div>
          <h2 className="text-2xl font-bold tracking-tight">{user.name}</h2>
          
          <div className="inline-block mt-2 px-4 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/50 backdrop-blur-sm">
              <p className="text-white text-sm font-semibold tracking-wide">
                {user.type === 'business' ? 'Kurumsal' : 'Bireysel'}
              </p>
          </div>
       </div>
       <div className="px-4 -mt-6 relative z-10 space-y-3">
          {user.type === 'business' && <div onClick={()=>setActiveTab('business')} className="bg-white p-4 rounded-xl shadow-sm font-bold flex justify-between items-center cursor-pointer border-l-4 border-orange-500 hover:shadow-md transition-shadow">Esnaf Paneli <ChevronRight className="text-gray-400"/></div>}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-50">
             {menuItems.map(m => (
                <div key={m.id} onClick={()=>setActiveTab(m.id)} className="p-4 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition-colors">
                   <div className="flex items-center"><div className="mr-3 text-gray-400">{m.icon}</div><div><h4 className="text-sm font-bold text-gray-700">{m.label}</h4><p className="text-[10px] text-gray-400 font-medium">{m.desc}</p></div></div><ChevronRight size={16} className="text-gray-300"/>
                </div>
             ))}
          </div>
          <button onClick={onLogout} className="w-full bg-white text-red-500 py-4 rounded-xl font-bold shadow-sm cursor-pointer border border-red-50 hover:bg-red-50 transition-colors">Çıkış Yap</button>
       </div>
    </div>
  );
};
