
import React, { useState } from 'react';
import { 
  ArrowLeft, CreditCard, TrendingUp, User as UserIcon, Wallet, Bell, Shield, 
  HelpCircle, ChevronRight, Save, Eye, Phone, Heart, Megaphone, ChefHat, 
  Warehouse, Plus, Thermometer, Activity, Wrench, Clock, Calendar, ShoppingBag,
  DollarSign, Users, FileText, AlertCircle, ClipboardList, BarChart2, Camera, CheckCircle, Sparkles,
  MousePointer, Edit2, Settings, LogOut, Star, X, ChevronDown, Bike
} from 'lucide-react';
import { User } from '../types';

interface ProfileViewProps {
  user: User | null;
  onLogout: () => void;
  onBack: () => void;
  onMessagesClick: () => void;
  onUpdateUser: (user: User) => void;
  onOpenCourierPanel?: () => void; // New Prop
}

// --- SUB-VIEWS (Wallet, Notification, etc.) ---

const WalletView = ({ user, onUpdateUser, onBack }: { user: User, onUpdateUser: (u: User) => void, onBack: () => void }) => {
    const balance = user.wallet?.balance || 0;
    
    const handleAddFunds = (amount: number) => {
        const updatedWallet = {
            balance: balance + amount,
            transactions: [
                {
                    id: Date.now(),
                    type: 'credit' as const,
                    amount: amount,
                    description: 'Bakiye Yükleme',
                    date: 'Bugün'
                },
                ...(user.wallet?.transactions || [])
            ]
        };
        onUpdateUser({ ...user, wallet: updatedWallet });
    };

    return (
        <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
            <div className="bg-indigo-600 p-6 text-white rounded-b-3xl relative shadow-lg">
                <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30"><ArrowLeft size={20}/></button>
                <h2 className="text-2xl font-bold text-center mt-2">Cüzdanım</h2>
                
                <div className="mt-6 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <p className="text-indigo-100 text-xs mb-2 font-bold opacity-80 tracking-widest uppercase">Mevcut Bakiye</p>
                    <h3 className="text-5xl font-black tracking-tight mb-2">{balance} <span className="text-2xl">₺</span></h3>
                    <p className="text-xs flex items-center justify-center text-indigo-200 bg-indigo-800/30 py-1 px-3 rounded-full inline-flex mx-auto">
                        <TrendingUp size={12} className="mr-1"/> Reklam ve öne çıkarma işlemleri için
                    </p>
                </div>
            </div>

            <div className="p-4 space-y-6">
                {/* Quick Add */}
                <div>
                    <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider ml-1">Bakiye Yükle</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {[100, 250, 500].map(amount => (
                            <button 
                                key={amount} 
                                onClick={() => handleAddFunds(amount)}
                                className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center hover:border-green-500 hover:bg-green-50 transition-all active:scale-95 shadow-sm"
                            >
                                <Plus size={24} className="text-green-500 mb-1"/>
                                <span className="font-bold text-gray-800">{amount} ₺</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Transactions */}
                <div>
                    <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider ml-1">Geçmiş İşlemler</h3>
                    <div className="space-y-2">
                        {user.wallet?.transactions.map(t => (
                            <div key={t.id} className="bg-white p-3 rounded-xl flex items-center justify-between shadow-sm border border-gray-50">
                                <div className="flex items-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${t.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {t.type === 'credit' ? <CreditCard size={18}/> : <Megaphone size={18}/>}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-gray-800">{t.description}</p>
                                        <p className="text-[10px] text-gray-400">{t.date}</p>
                                    </div>
                                </div>
                                <span className={`font-bold ${t.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                    {t.type === 'credit' ? '+' : '-'}{t.amount} ₺
                                </span>
                            </div>
                        ))}
                        {(!user.wallet?.transactions || user.wallet.transactions.length === 0) && (
                            <p className="text-center text-gray-400 text-sm py-4">Henüz işlem yapılmadı.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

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

const AdPerformanceView = ({ onBack }: { onBack: () => void }) => (
    <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
        <div className="bg-indigo-600 p-6 text-white rounded-b-3xl relative shadow-lg">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full"><ArrowLeft size={20}/></button>
            <h2 className="text-2xl font-bold text-center mt-2">Reklam Performansı</h2>
        </div>
        
        <div className="p-4 space-y-4 -mt-6">
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 grid grid-cols-3 gap-2 text-center relative z-10">
                <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Görüntülenme</p>
                    <p className="text-xl font-black text-gray-800">12.5K</p>
                </div>
                <div className="border-l border-r border-gray-100">
                    <p className="text-xs text-gray-400 font-bold uppercase">Tıklama</p>
                    <p className="text-xl font-black text-indigo-600">450</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Harcama</p>
                    <p className="text-xl font-black text-gray-800">320 ₺</p>
                </div>
            </div>

            <h3 className="font-bold text-gray-800 mt-4 ml-1">Aktif Reklamlar</h3>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-indigo-100">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold">AKTİF</span>
                        <h4 className="font-bold text-gray-800 mt-1">Haftasonu İndirimi</h4>
                    </div>
                    <div className="text-right">
                        <span className="text-xs text-gray-500">Bitiş:</span>
                        <span className="block text-xs font-bold text-gray-800">2 Gün Kaldı</span>
                    </div>
                </div>
                
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '65%'}}></div>
                </div>
                
                <div className="flex justify-between text-xs text-gray-500">
                    <span className="flex items-center"><Eye size={12} className="mr-1"/> 8.2K</span>
                    <span className="flex items-center"><MousePointer size={12} className="mr-1"/> 3.4% CTR</span>
                </div>
            </div>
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
            setTimeout(() => {
                setScanning(false);
                setScanned(true);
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

const BusinessSpecificPanel = ({ category, onBack, onMessagesClick, onGoToAdBuilder }: { category: string, onBack: () => void, onMessagesClick: () => void, onGoToAdBuilder: () => void }) => {
  const [dailyRevenue, setDailyRevenue] = useState(8450);
  const [showScanner, setShowScanner] = useState(false);

  if (showScanner) {
      return <ReceiptScannerView onBack={() => setShowScanner(false)} onScanComplete={(amount) => setDailyRevenue(prev => prev + amount)} />;
  }

  // Generic dashboard for demo
  return (
      <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
         <div className="bg-indigo-600 p-6 text-white rounded-b-3xl relative shadow-lg">
            <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><ArrowLeft/></button>
            <h2 className="text-2xl font-bold text-center flex items-center justify-center"><ChefHat className="mr-2"/> İşletme Paneli</h2>
            <div className="mt-4 flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-md border border-white/10">
               <div>
                  <p className="text-indigo-100 text-xs font-bold">GÜNLÜK CİRO</p>
                  <p className="text-2xl font-bold">{dailyRevenue} ₺</p>
               </div>
               <div className="w-10 h-10 bg-white text-indigo-600 rounded-full flex items-center justify-center shadow-md">
                  <DollarSign size={20}/>
               </div>
            </div>
         </div>

         <div className="p-4 space-y-4">
             <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wider ml-1">Hızlı İşlemler</h3>
             <div className="space-y-3">
                <button onClick={onGoToAdBuilder} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-indigo-50 transition-colors border border-gray-50">
                    <Megaphone className="mr-3 text-indigo-500 bg-indigo-100 p-1 rounded-md box-content" size={18}/> Reklam Ver / Öne Çıkar
                </button>
                <button onClick={() => setShowScanner(true)} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-indigo-50 transition-colors border border-gray-50">
                    <Camera className="mr-3 text-indigo-500 bg-indigo-100 p-1 rounded-md box-content" size={18}/> Fiş Tara / Satış Ekle
                </button>
                <button onClick={onMessagesClick} className="w-full bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-medium hover:bg-blue-50 transition-colors border border-gray-50">
                    <Phone className="mr-3 text-blue-500 bg-blue-100 p-1 rounded-md box-content" size={18}/> Müşteri Mesajları
                </button>
             </div>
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

// --- MAIN PROFILE VIEW ---

const MetricCard = ({ icon: Icon, value, label, color }: { icon: any, value: string | number, label: string, color: string }) => (
    <div className="bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-white/60 shadow-sm flex flex-col items-center justify-center text-center">
        <Icon size={20} className={`mb-1 text-${color}-500`} />
        <span className="text-xl font-black text-gray-800 leading-none">{value}</span>
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-1">{label}</span>
    </div>
);

const ActionTile = ({ icon: Icon, label, onClick, primary }: { icon: any, label: string, onClick: () => void, primary?: boolean }) => (
    <button 
        onClick={onClick}
        className={`p-4 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center transition-all active:scale-95
            ${primary 
                ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white' 
                : 'bg-white text-gray-700 border border-gray-100 hover:bg-gray-50'}`}
    >
        <Icon size={28} className={`mb-2 ${primary ? 'text-indigo-100' : 'text-gray-500'}`} />
        <span className={`text-xs font-bold ${primary ? 'text-white' : 'text-gray-700'}`}>{label}</span>
    </button>
);

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout, onBack, onMessagesClick, onUpdateUser, onOpenCourierPanel }) => {
  const [subView, setSubView] = useState<string | null>(null);

  if (!user) return null;

  // Sub-view routing
  if (subView === 'wallet') return <WalletView user={user} onUpdateUser={onUpdateUser} onBack={()=>setSubView(null)}/>;
  if (subView === 'notifications') return <NotificationSettingsView onBack={()=>setSubView(null)}/>;
  if (subView === 'ad_stats') return <AdPerformanceView onBack={()=>setSubView(null)}/>;
  if (subView === 'business') return <BusinessSpecificPanel category={user.category || 'Genel'} onBack={()=>setSubView(null)} onMessagesClick={onMessagesClick} onGoToAdBuilder={() => alert("Lütfen alt menüdeki (+) butonuna basarak 'Reklam Ver' seçeneğini kullanınız.")} />;
  if (subView === 'settings') return <SettingsView user={user} onBack={()=>setSubView(null)}/>;

  // --- BUSINESS COMMAND CENTER ---
  if (user.type === 'business') {
      return (
        <div className="min-h-screen bg-[#f8fafc] pb-32 relative overflow-hidden animate-fadeIn font-sans">
            {/* Background Accents */}
            <div className="absolute top-0 left-0 right-0 h-80 bg-gradient-to-b from-indigo-100/50 to-transparent -z-10"></div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute top-40 -left-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl pointer-events-none"></div>

            {/* Header Area */}
            <div className="pt-safe px-6 pb-4">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={onBack} className="p-2 bg-white/60 backdrop-blur rounded-full hover:bg-white shadow-sm transition-all">
                        <ArrowLeft size={20} className="text-gray-700"/>
                    </button>
                    <button onClick={onLogout} className="p-2 bg-red-50 rounded-full hover:bg-red-100 transition-colors text-red-500">
                        <LogOut size={20} />
                    </button>
                </div>

                {/* Premium Card */}
                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 shadow-2xl border border-white/50 relative overflow-hidden group">
                    {/* Noise Texture Overlay (Simulated) */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-4 border border-gray-100 transform group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                            {user.cover ? (
                                <img src={user.cover} className="w-full h-full object-cover" alt="Logo" />
                            ) : (
                                <span className="text-3xl font-black text-indigo-600">{user.name[0]}</span>
                            )}
                        </div>
                        
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-none mb-1">{user.name}</h1>
                        <p className="text-sm text-gray-500 font-medium mb-3">{user.username || '@isletme'}</p>
                        
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-[10px] font-extrabold uppercase tracking-wide border border-orange-100 shadow-sm">
                                {user.category || "İşletme"}
                            </span>
                            <span className="flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-extrabold uppercase tracking-wide border border-green-100 shadow-sm">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></div> Açık
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 space-y-6">
                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <MetricCard icon={Star} value={user.rating || "0.0"} label="Puan" color="yellow" />
                    <MetricCard icon={Users} value="1.2k" label="Takipçi" color="blue" />
                    <MetricCard icon={Eye} value="8.5k" label="Ziyaret" color="indigo" />
                </div>

                {/* Highlight Zone */}
                <div className="bg-gradient-to-r from-indigo-50 to-white p-5 rounded-3xl border border-indigo-100 relative overflow-hidden shadow-sm">
                    <div className="absolute right-[-10px] top-[-10px] text-indigo-100 opacity-50 transform rotate-12">
                        <Megaphone size={80} />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center mb-2">
                            <div className="p-1.5 bg-indigo-600 rounded-lg mr-2 shadow-md">
                                <TrendingUp size={14} className="text-white"/>
                            </div>
                            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider">Aktif Kampanya</span>
                        </div>
                        <h3 className="text-lg font-black text-gray-800 leading-tight mb-2">Haftasonu İndirimi</h3>
                        <div className="w-full h-2 bg-indigo-100 rounded-full overflow-hidden mb-2">
                            <div className="h-full bg-indigo-500 w-3/4 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                        </div>
                        <p className="text-[10px] font-bold text-indigo-400 text-right">Bitiş: 2 Gün Kaldı</p>
                    </div>
                </div>

                {/* Action Deck */}
                <div className="grid grid-cols-2 gap-4">
                    {user.category === 'Kurye' ? (
                        <ActionTile 
                            icon={Bike} 
                            label="Kurye Paneli" 
                            onClick={() => onOpenCourierPanel && onOpenCourierPanel()} 
                            primary 
                        />
                    ) : (
                        <ActionTile 
                            icon={Plus} 
                            label="Gönderi Oluştur" 
                            onClick={() => alert("Lütfen ana menüdeki (+) butonunu kullanınız.")} 
                            primary 
                        />
                    )}
                    
                    <ActionTile 
                        icon={TrendingUp} 
                        label="Öne Çıkar" 
                        onClick={() => setSubView('ad_stats')} 
                    />
                    <ActionTile 
                        icon={BarChart2} 
                        label="İstatistikler" 
                        onClick={() => setSubView('business')} 
                    />
                    <ActionTile 
                        icon={Edit2} 
                        label="Profili Düzenle" 
                        onClick={() => setSubView('settings')} 
                    />
                    <ActionTile 
                        icon={Wallet} 
                        label="Cüzdan" 
                        onClick={() => setSubView('wallet')} 
                    />
                    <ActionTile 
                        icon={Settings} 
                        label="Ayarlar" 
                        onClick={() => setSubView('settings')} 
                    />
                </div>
            </div>
        </div>
      );
  }

  // --- PERSONAL PROFILE (Standard) ---
  const menuItems = [
     { id: 'settings', label: "Hesap Bilgileri", icon: <UserIcon size={18}/>, desc: "Kişisel bilgilerini düzenle" },
     { id: 'wallet', label: "Cüzdanım", icon: <Wallet size={18}/>, desc: `Bakiye: ${user.wallet?.balance || 0} ₺` },
     { id: 'notifications', label: "Bildirim Ayarları", icon: <Bell size={18}/>, desc: "Hangi bildirimleri alacaksın?" },
     { id: 'security', label: "Gizlilik ve Güvenlik", icon: <Shield size={18}/>, desc: "Şifre ve giriş yöntemleri" },
     { id: 'help', label: "Yardım Merkezi", icon: <HelpCircle size={18}/>, desc: "SSS ve Canlı Destek" },
  ];

  return (
    <div className="pb-32 bg-gray-50 min-h-screen animate-fadeIn">
       <div className="bg-indigo-600 p-6 pt-safe text-white rounded-b-[2.5rem] shadow-xl relative text-center">
          <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ArrowLeft className="text-white" size={20}/></button>
          <div className="w-24 h-24 bg-white rounded-full mx-auto flex items-center justify-center text-indigo-600 text-3xl font-bold mb-2 shadow-lg">{user.name[0]}</div>
          <h2 className="text-2xl font-bold tracking-tight">{user.name}</h2>
          
          <div className="inline-block mt-2 px-4 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/50 backdrop-blur-sm">
              <p className="text-white text-sm font-semibold tracking-wide">Bireysel Hesap</p>
          </div>
       </div>
       <div className="px-4 -mt-6 relative z-10 space-y-3">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-50">
             {menuItems.map(m => (
                <div key={m.id} onClick={()=>setSubView(m.id)} className="p-4 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition-colors">
                   <div className="flex items-center"><div className="mr-3 text-gray-400">{m.icon}</div><div><h4 className="text-sm font-bold text-gray-700">{m.label}</h4><p className="text-[10px] text-gray-400 font-medium">{m.desc}</p></div></div><ChevronRight size={16} className="text-gray-300"/>
                </div>
             ))}
          </div>
          <button onClick={onLogout} className="w-full bg-white text-red-500 py-4 rounded-xl font-bold shadow-sm cursor-pointer border border-red-50 hover:bg-red-50 transition-colors">Çıkış Yap</button>
       </div>
    </div>
  );
};
