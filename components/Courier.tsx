
import React, { useState, useEffect } from 'react';
import { 
  Bike, Car, Truck, Star, Clock, MapPin, Navigation, CreditCard, Wallet, 
  CheckCircle, ArrowRight, X, ChevronRight, User as UserIcon, Phone, MessageCircle, Map
} from 'lucide-react';
import { User, DeliveryRequest, CourierProfile } from '../types';
import { COURIERS, VILLAGES } from '../constants';

// --- 1. COURIER CARD (Directory Item) ---

export const CourierCard: React.FC<{ courier: User, onSelect: () => void }> = ({ courier, onSelect }) => {
  if (!courier.courierProfile) return null;
  const { vehicle, pricing, speedScore, isOnline } = courier.courierProfile;

  return (
    <div 
      onClick={onSelect} 
      className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 cursor-pointer transition-all active:scale-[0.98] flex items-center relative overflow-hidden group hover:border-cyan-200`}
    >
      {/* Left: Identity */}
      <div className="relative mr-4">
        <div className="w-16 h-16 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-black text-xl shadow-inner">
           {courier.avatar}
        </div>
        <div className={`absolute -bottom-1 -right-1 w-5 h-5 border-2 border-white rounded-full flex items-center justify-center ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}>
           {isOnline && <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>}
        </div>
      </div>

      {/* Middle: Stats */}
      <div className="flex-1">
         <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-800 leading-tight">{courier.name}</h3>
            <div className="flex items-center text-xs font-bold text-yellow-500">
               <Star size={10} fill="currentColor" className="mr-0.5"/> {courier.rating}
            </div>
         </div>
         
         <div className="flex items-center space-x-3 mt-2">
            <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
                {vehicle === 'motor' && <Bike size={14} className="mr-1 text-cyan-600"/>}
                {vehicle === 'car' && <Car size={14} className="mr-1 text-cyan-600"/>}
                <span className="font-medium capitalize">{vehicle}</span>
            </div>
            <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
                <Clock size={14} className="mr-1 text-orange-500"/>
                <span className="font-medium">{speedScore}</span>
            </div>
         </div>
      </div>

      {/* Right: Price & Action */}
      <div className="ml-3 flex flex-col items-end justify-center">
          <span className="text-xs font-bold text-gray-400 mb-1">Başlangıç</span>
          <span className="text-lg font-black text-gray-900">{pricing.base}₺</span>
          <button className="mt-2 bg-cyan-500 text-white p-2 rounded-full shadow-md group-hover:bg-cyan-600 transition-colors">
              <ArrowRight size={16} />
          </button>
      </div>
    </div>
  );
};

// --- 2. DELIVERY WIZARD (User Request Flow) ---

interface DeliveryWizardProps {
  onClose: () => void;
  onConfirm: (request: DeliveryRequest) => void;
  user: User;
}

export const DeliveryWizard: React.FC<DeliveryWizardProps> = ({ onClose, onConfirm, user }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [from, setFrom] = useState('Mevcut Konumum (Otomatik)');
  const [to, setTo] = useState('');
  const [type, setType] = useState<'document' | 'box' | 'food' | 'heavy'>('box');
  const [note, setNote] = useState('');
  const [selectedCourier, setSelectedCourier] = useState<User | null>(null);

  // Mock calculation
  const distance = 4.5; // km
  const totalPrice = selectedCourier?.courierProfile 
    ? selectedCourier.courierProfile.pricing.base + (selectedCourier.courierProfile.pricing.perKm * distance)
    : 0;

  const renderStep1 = () => (
      <div className="space-y-5 animate-fadeIn">
          <h3 className="font-bold text-gray-800 text-lg">Nereden Nereye?</h3>
          
          <div className="space-y-3">
              <div className="flex items-center bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <div className="flex-1">
                      <p className="text-xs text-gray-400 font-bold uppercase">Çıkış Noktası</p>
                      <input value={from} onChange={e => setFrom(e.target.value)} className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none" />
                  </div>
                  <MapPin size={18} className="text-gray-400" />
              </div>
              <div className="flex justify-center -my-2 relative z-10">
                  <div className="bg-gray-200 p-1 rounded-full"><ArrowRight size={12} className="text-gray-500 rotate-90" /></div>
              </div>
              <div className="flex items-center bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <div className="flex-1">
                      <p className="text-xs text-gray-400 font-bold uppercase">Varış Noktası</p>
                      <select value={to} onChange={e => setTo(e.target.value)} className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none appearance-none">
                          <option value="">Seçiniz...</option>
                          {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                  </div>
                  <Navigation size={18} className="text-gray-400" />
              </div>
          </div>

          <div>
              <h4 className="font-bold text-gray-700 text-sm mb-2">Paket Tipi</h4>
              <div className="grid grid-cols-4 gap-2">
                  {[{id: 'document', label: 'Evrak', icon: '📄'}, {id: 'box', label: 'Koli', icon: '📦'}, {id: 'food', label: 'Yemek', icon: '🍔'}, {id: 'heavy', label: 'Ağır', icon: '🏋️'}].map(t => (
                      <button 
                        key={t.id} 
                        onClick={() => setType(t.id as any)}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${type === t.id ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-gray-100 bg-white text-gray-500'}`}
                      >
                          <span className="text-xl mb-1">{t.icon}</span>
                          <span className="text-[10px] font-bold">{t.label}</span>
                      </button>
                  ))}
              </div>
          </div>

          <div>
              <h4 className="font-bold text-gray-700 text-sm mb-2">Not (Opsiyonel)</h4>
              <input 
                value={note} 
                onChange={e => setNote(e.target.value)} 
                placeholder="Örn: Zile basma, kapıya bırak."
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-cyan-400 transition-colors"
              />
          </div>

          <button 
            onClick={() => to && setStep(2)} 
            disabled={!to}
            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
              Devam Et <ArrowRight size={18} className="ml-2"/>
          </button>
      </div>
  );

  const renderStep2 = () => (
      <div className="space-y-4 animate-fadeIn">
          <h3 className="font-bold text-gray-800 text-lg">Kurye Seçimi</h3>
          <div className="bg-cyan-50 p-3 rounded-lg flex items-center justify-between text-cyan-800 text-xs font-medium mb-2">
              <span>Tahmini Mesafe: <b>{distance} km</b></span>
              <span>Ort. Varış: <b>20 dk</b></span>
          </div>
          
          <div className="space-y-2">
              {COURIERS.map(courier => (
                  <CourierCard key={courier.id} courier={courier} onSelect={() => { setSelectedCourier(courier); setStep(3); }} />
              ))}
          </div>
      </div>
  );

  const renderStep3 = () => (
      <div className="space-y-6 animate-fadeIn">
          <div className="text-center">
              <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 text-cyan-600 shadow-lg">
                  <CheckCircle size={40} />
              </div>
              <h3 className="font-black text-2xl text-gray-900">Özet ve Onay</h3>
              <p className="text-gray-500 text-sm">Lütfen bilgileri kontrol ediniz.</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                  <span className="text-gray-500">Kurye</span>
                  <span className="font-bold text-gray-800">{selectedCourier?.name}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                  <span className="text-gray-500">Mesafe / Tutar</span>
                  <span className="font-bold text-gray-800">{distance} km / {Math.round(totalPrice)} ₺</span>
              </div>
              <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ödeme Yöntemi</span>
                  <span className="font-bold text-indigo-600 flex items-center"><Wallet size={14} className="mr-1"/> Cüzdan</span>
              </div>
          </div>

          <div className="flex items-center justify-between bg-gray-900 text-white p-5 rounded-2xl shadow-xl">
              <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">Toplam Tutar</p>
                  <p className="text-3xl font-black tracking-tight">{Math.round(totalPrice)} <span className="text-lg">₺</span></p>
              </div>
              <button 
                onClick={() => {
                    if (selectedCourier) {
                        onConfirm({
                            id: Date.now(),
                            customerId: user.id,
                            courierId: selectedCourier.id,
                            courier: selectedCourier,
                            from, to, type, note,
                            price: Math.round(totalPrice),
                            distance: `${distance} km`,
                            status: 'pending',
                            timestamp: 'Şimdi'
                        });
                    }
                }}
                className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-transform active:scale-95 flex items-center"
              >
                  Kuryeyi Çağır <ChevronRight size={20} className="ml-1"/>
              </button>
          </div>
      </div>
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center pointer-events-none">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" onClick={onClose}></div>
        <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 pointer-events-auto relative animate-fadeIn shadow-2xl pb-safe">
            <div className="absolute top-4 right-4">
                <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-500"><X size={20}/></button>
            </div>
            <div className="mb-6">
                <h2 className="text-xs font-black text-cyan-600 uppercase tracking-widest mb-1">Hemen Kurye</h2>
                <div className="flex space-x-2">
                    <div className={`h-1 flex-1 rounded-full transition-colors ${step >= 1 ? 'bg-cyan-500' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-cyan-500' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded-full transition-colors ${step >= 3 ? 'bg-cyan-500' : 'bg-gray-200'}`}></div>
                </div>
            </div>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
        </div>
    </div>
  );
};

// --- 3. TRACKING CARD (Active Delivery) ---

export const TrackingCard: React.FC<{ request: DeliveryRequest }> = ({ request }) => {
  const [statusStep, setStatusStep] = useState(1);

  // Simulate progress
  useEffect(() => {
      const timer = setInterval(() => {
          setStatusStep(prev => prev < 4 ? prev + 1 : prev);
      }, 5000); // Move step every 5 seconds for demo
      return () => clearInterval(timer);
  }, []);

  const steps = ['Talep Alındı', 'Kurye Atandı', 'Yolda', 'Teslim Edildi'];
  const progress = (statusStep / 4) * 100;

  if (statusStep === 4) return null; // Hide on completion or show success view

  return (
      <div className="fixed bottom-20 left-4 right-4 bg-white rounded-2xl shadow-2xl border border-cyan-100 p-4 z-50 animate-fadeIn">
          <div className="flex justify-between items-center mb-3 border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <h4 className="font-bold text-gray-900 text-sm">Canlı Takip</h4>
              </div>
              <span className="text-xs font-bold text-cyan-600">{steps[statusStep - 1]}</span>
          </div>

          <div className="relative h-2 bg-gray-100 rounded-full mb-4 overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-cyan-500 transition-all duration-1000" style={{width: `${progress}%`}}></div>
          </div>

          <div className="flex items-center justify-between">
              <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden mr-3 border border-gray-100">
                      {request.courier?.avatar ? <div className="w-full h-full flex items-center justify-center bg-cyan-100 text-cyan-700 font-bold">{request.courier.avatar}</div> : null}
                  </div>
                  <div>
                      <p className="font-bold text-sm text-gray-800">{request.courier?.name}</p>
                      <p className="text-xs text-gray-500">34 KRY 01 • Motor</p>
                  </div>
              </div>
              <button className="bg-green-100 text-green-700 p-2 rounded-full hover:bg-green-200 transition-colors">
                  <Phone size={18} />
              </button>
          </div>
          
          {/* Simulated Map Placeholder */}
          <div className="mt-3 h-24 bg-gray-100 rounded-xl relative overflow-hidden flex items-center justify-center border border-gray-200">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/city-map.png')]"></div>
              <MapPin className="text-cyan-600 animate-bounce relative z-10" size={24} />
              <p className="absolute bottom-1 right-2 text-[10px] font-bold text-gray-400 bg-white/80 px-1 rounded">Harita Simülasyonu</p>
          </div>
      </div>
  );
};

// --- 4. COURIER DASHBOARD (Admin Panel) ---

export const CourierDashboard: React.FC = () => {
    const [isOnline, setIsOnline] = useState(true);
    const [earnings, setEarnings] = useState(450);
    const [requests, setRequests] = useState<any[]>([
        { id: 1, from: 'Kaleiçi Mah.', to: 'İnceğiz', earn: 120, dist: '5km', type: 'box' }
    ]);

    const handleAccept = (id: number) => {
        alert("İş kabul edildi! Navigasyon başlatılıyor.");
        setRequests(requests.filter(r => r.id !== id));
    };

    return (
        <div className="bg-gray-900 min-h-screen pb-24 text-white font-sans">
            {/* Header */}
            <div className="p-6 pt-safe bg-gray-800 rounded-b-3xl shadow-lg mb-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="font-black text-2xl">Kurye Paneli</h1>
                    <div className={`px-4 py-2 rounded-full font-bold text-xs flex items-center cursor-pointer transition-all ${isOnline ? 'bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-red-500 text-white'}`} onClick={() => setIsOnline(!isOnline)}>
                        {isOnline ? 'ÇEVRİMİÇİ' : 'ÇEVRİMDIŞI'}
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-700/50 p-4 rounded-2xl border border-gray-600">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-1">Bugünkü Kazanç</p>
                        <p className="text-3xl font-black text-green-400">{earnings} ₺</p>
                    </div>
                    <div className="bg-gray-700/50 p-4 rounded-2xl border border-gray-600">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-1">Tamamlanan</p>
                        <p className="text-3xl font-black text-blue-400">8</p>
                    </div>
                </div>
            </div>

            {/* Radar / Requests */}
            <div className="px-4">
                <h3 className="font-bold text-gray-400 text-sm uppercase mb-4 ml-2 flex items-center">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-ping mr-2"></span>
                    Gelen Talepler ({requests.length})
                </h3>

                {requests.map(req => (
                    <div key={req.id} className="bg-gray-800 rounded-3xl p-5 border border-gray-700 shadow-2xl relative overflow-hidden mb-4">
                        {/* Countdown Ring Sim */}
                        <div className="absolute top-0 right-0 w-20 h-20 border-4 border-cyan-500/20 rounded-bl-full"></div>
                        
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="flex items-center mb-2">
                                    <div className="w-8 h-8 bg-cyan-900/50 rounded-full flex items-center justify-center text-cyan-400 mr-2">
                                        <MapPin size={16} />
                                    </div>
                                    <span className="font-bold text-lg">{req.from}</span>
                                </div>
                                <div className="w-0.5 h-4 bg-gray-600 ml-4 mb-1"></div>
                                <div className="flex items-center">
                                    <div className="w-8 h-8 bg-green-900/50 rounded-full flex items-center justify-center text-green-400 mr-2">
                                        <Navigation size={16} />
                                    </div>
                                    <span className="font-bold text-lg">{req.to}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="block text-2xl font-black text-green-400">{req.earn} ₺</span>
                                <span className="text-xs text-gray-500 font-bold">{req.dist}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button className="bg-gray-700 text-gray-300 py-3 rounded-xl font-bold hover:bg-gray-600">Reddet</button>
                            <button onClick={() => handleAccept(req.id)} className="bg-cyan-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-cyan-900/50 hover:bg-cyan-400">Kabul Et</button>
                        </div>
                    </div>
                ))}

                {requests.length === 0 && (
                    <div className="text-center py-10 opacity-50">
                        <p>Yeni talep bekleniyor...</p>
                    </div>
                )}
            </div>
        </div>
    );
};
