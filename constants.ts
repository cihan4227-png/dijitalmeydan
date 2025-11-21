
import { Business, Complaint, Listing, Post, Story, User, Message } from "./types";
import { 
  Stethoscope, Utensils, Wrench, ShoppingBag, Bus, ShoppingCart, 
  Scissors, Home, Beef, Coffee, Shirt, Truck
} from 'lucide-react';

export const BUSINESS_CATEGORIES = [
  { id: 'Yemek', label: 'Restoran', icon: Utensils, color: 'orange' },
  { id: 'Emlak', label: 'Emlak', icon: Home, color: 'blue' },
  { id: 'Sağlık', label: 'Eczane/Sağlık', icon: Stethoscope, color: 'red' },
  { id: 'Hizmet', label: 'Tamir/Hizmet', icon: Wrench, color: 'slate' },
  { id: 'Fırın', label: 'Fırın/Pastane', icon: Coffee, color: 'yellow' },
  { id: 'Market', label: 'Market/Manav', icon: ShoppingBag, color: 'green' },
  { id: 'Kasap', label: 'Kasap', icon: Beef, color: 'rose' },
  { id: 'Giyim', label: 'Giyim/Tuhafiye', icon: Shirt, color: 'pink' },
  { id: 'Kuaför', label: 'Kuaför/Berber', icon: Scissors, color: 'purple' },
  { id: 'Ulaşım', label: 'Taksi/Nakliye', icon: Truck, color: 'indigo' },
];

export const STORIES_DATA: Story[] = [
  { id: 1, name: "Festival", img: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80&w=400", userImg: "https://randomuser.me/api/portraits/men/1.jpg", isLive: true },
  { id: 2, name: "Muhtar", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400", userImg: "https://randomuser.me/api/portraits/men/2.jpg", isLive: false },
  { id: 3, name: "Spor Kulübü", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400", userImg: "https://randomuser.me/api/portraits/women/3.jpg", isLive: false },
  { id: 4, name: "Köy Pazarı", img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=400", userImg: "https://randomuser.me/api/portraits/women/4.jpg", isLive: false },
  { id: 5, name: "Doğa Gezisi", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400", userImg: "https://randomuser.me/api/portraits/men/5.jpg", isLive: false },
];

export const REAL_ESTATE_DATA_INIT: Listing[] = [
  { id: 1, title: "Kalfaköy'de Manzaralı Arsa", location: "Kalfaköy, Çatalca", price: "3.250.000", type: "Satılık", category: 'estate', image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800", owner: "Güven Emlak", ownerId: 'b3', desc: "Kalfaköy tepelerinde, deniz manzaralı, %20 imarlı.", date: "Bugün" },
  { id: 2, title: "Subaşı'nda Taş Ev", location: "Subaşı", price: "6.500.000", type: "Satılık", category: 'estate', image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800", owner: "Ahmet Yılmaz", ownerId: 'u1', desc: "500m2 bahçe içerisinde, meyve ağaçları olan taş ev.", date: "Dün" },
  { id: 3, title: "İzzettin'de Tarla", location: "İzzettin", price: "1.800.000", type: "Satılık", category: 'estate', image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=800", owner: "Ahmet Yılmaz", ownerId: 'u1', desc: "Yatırımlık tarla.", date: "2 gün önce" },
  { id: 4, title: "Merkezde Kiralık Dükkan", location: "Kaleiçi", price: "15.000", type: "Kiralık", category: 'estate', image: "https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&q=80&w=800", owner: "Güven Emlak", ownerId: 'b3', desc: "Ana cadde üzerinde, 120m2 kullanım alanı.", date: "3 gün önce" },
];

export const SECOND_HAND_DATA: Listing[] = [
  { id: 101, title: "Temiz Dağ Bisikleti", location: "Ferhatpaşa", price: "3.500", type: "İkinci El", category: 'secondHand', image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80&w=800", owner: "Ayşe Demir", ownerId: 'u2', desc: "Az kullanılmış, bakımları yeni yapıldı.", date: "Bugün" },
  { id: 102, title: "iPhone 11 64GB", location: "Merkez", price: "12.000", type: "İkinci El", category: 'secondHand', image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800", owner: "Ahmet Yılmaz", ownerId: 'u1', desc: "Pil sağlığı %85, kutulu faturalı.", date: "Dün" },
  { id: 103, title: "Çocuk Çalışma Masası", location: "Kaleiçi", price: "750", type: "İkinci El", category: 'secondHand', image: "https://images.unsplash.com/photo-1519682577862-22b62b24e491?auto=format&fit=crop&q=80&w=800", owner: "Ayşe Demir", ownerId: 'u2', desc: "Beyaz renk, sağlam.", date: "5 gün önce" },
];

export const FORUM_DATA_INIT: Post[] = [
  { id: 1, user: "Ahmet Yılmaz", avatar: "AY", userType: "Bireysel", time: "2 saat önce", content: "Bu hafta sonu İnceğiz Mağaraları tarafında yürüyüş yapacak bir grup var mı? Havalar çok güzel.", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800", likes: 24, comments: 5 },
  { id: 2, user: "Muhtarın Yeri", avatar: "MY", userType: "Kurumsal", time: "5 saat önce", content: "Köy meydanındaki çeşme onarımı tamamlanmıştır.", likes: 56, comments: 12 },
];

export const COMPLAINTS_DATA_INIT: Complaint[] = [
  { id: 1, title: "Bozuk Yol", category: "Altyapı", status: "İşleme Alındı", date: "2 gün önce", desc: "Kaleiçi mahallesi fırın önünde büyük bir çukur var." },
  { id: 2, title: "Sokak Lambası", category: "Aydınlatma", status: "Beklemede", date: "1 hafta önce", desc: "Parkın yanındaki lamba yanmıyor, akşam çok karanlık oluyor." },
];

export const GENERATED_BUSINESS_DATA: Business[] = [
  // --- SAĞLIK (NÖBETÇİ) ---
  { id: 1, name: "Merkez Eczanesi", category: "Sağlık", cover: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800", desc: "7/24 Sağlık.", rating: 4.8, isOpen: true, address: "Merkez", hours: "08:30 - 19:00", isOnDuty: true, ownerId: 'b2' },
  { id: 7, name: "Hayat Eczanesi", category: "Sağlık", cover: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=800", desc: "Her zaman yanınızdayız.", rating: 4.7, isOpen: true, address: "Kaleiçi", hours: "08:30 - 19:00", isOnDuty: false },
  { id: 8, name: "Şifa Eczanesi", category: "Sağlık", cover: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=800", desc: "Dermokozmetik ürünler.", rating: 4.9, isOpen: true, address: "Ferhatpaşa", hours: "09:00 - 19:30", isOnDuty: false },
  { id: 9, name: "Deva Sağlık Kabini", category: "Sağlık", cover: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800", desc: "Evde bakım hizmetleri.", rating: 4.6, isOpen: true, address: "İzzettin", hours: "08:00 - 20:00", isOnDuty: false },
  { id: 10, name: "Yeni Umut Eczanesi", category: "Sağlık", cover: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=800", desc: "Vitamin ve destek ürünleri.", rating: 4.5, isOpen: false, address: "Subaşı", hours: "08:30 - 19:00", isOnDuty: false },

  // --- YEMEK (RESTORAN) ---
  { id: 2, name: "Tarihi Köfteci Ali", category: "Yemek", cover: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800", desc: "Meşhur Köfte.", rating: 4.9, isOpen: true, address: "Meydan", discount: "%10 İndirim", hours: "11:00 - 22:00", ownerId: 'b1' },
  { id: 11, name: "Liman Balıkçısı", category: "Yemek", cover: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800", desc: "Taze deniz ürünleri.", rating: 4.7, isOpen: true, address: "Sahil Yolu", hours: "12:00 - 23:00" },
  { id: 12, name: "Anadolu Sofrası", category: "Yemek", cover: "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&q=80&w=800", desc: "Sulu yemek çeşitleri.", rating: 4.5, isOpen: true, address: "Sanayi Girişi", hours: "07:00 - 18:00" },
  { id: 13, name: "Burger İstasyonu", category: "Yemek", cover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800", desc: "Ev yapımı hamburger.", rating: 4.8, isOpen: true, address: "Lise Arkası", hours: "11:00 - 02:00" },
  { id: 14, name: "Çınaraltı Çay Bahçesi", category: "Yemek", cover: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800", desc: "Tost ve çay keyfi.", rating: 4.6, isOpen: true, address: "Meydan", hours: "08:00 - 24:00" },

  // --- HİZMET (USTA/TAMİR) ---
  { id: 3, name: "Usta Oto Tamir", category: "Hizmet", cover: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&q=80&w=800", desc: "Tamir Bakım.", rating: 4.5, isOpen: true, address: "Sanayi", hours: "08:00 - 18:00", ownerId: 'b4' },
  { id: 15, name: "Elektrikçi Mehmet", category: "Hizmet", cover: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800", desc: "7/24 Acil elektrik.", rating: 4.9, isOpen: true, address: "Merkez", hours: "7/24" },
  { id: 16, name: "Tesisatçı Hakan", category: "Hizmet", cover: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800", desc: "Su kaçağı tespiti.", rating: 4.7, isOpen: true, address: "Kaleiçi", hours: "09:00 - 19:00" },
  { id: 17, name: "Çatalca Kuaför", category: "Hizmet", cover: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800", desc: "Saç tasarım ve bakım.", rating: 4.6, isOpen: true, address: "Meydan", hours: "09:00 - 20:00" },
  { id: 18, name: "Terzi Ayten", category: "Hizmet", cover: "https://images.unsplash.com/photo-1556765306-92c56639357c?auto=format&fit=crop&q=80&w=800", desc: "Tadilat ve dikim.", rating: 4.8, isOpen: true, address: "Pasaj İçi", hours: "10:00 - 18:00" },

  // --- MARKET (PAZAR/DOĞAL) ---
  { id: 4, name: "Yöresel Süt", category: "Market", cover: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=800", desc: "Doğal Ürünler.", rating: 4.7, isOpen: true, address: "Meydan", discount: "VIP", hours: "07:00 - 21:00" },
  { id: 19, name: "Organik Köy Pazarı", category: "Market", cover: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800", desc: "Tarladan sofraya.", rating: 4.9, isOpen: true, address: "Kapalı Pazar Yeri", hours: "Çarşamba - Pazar" },
  { id: 20, name: "Bereket Manav", category: "Market", cover: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=800", desc: "Günlük taze sebze.", rating: 4.6, isOpen: true, address: "Köşe Başı", hours: "08:00 - 22:00" },
  { id: 21, name: "Peynirci Baba", category: "Market", cover: "https://images.unsplash.com/photo-1634487359989-3e90c9432133?auto=format&fit=crop&q=80&w=800", desc: "Ezine ve yöresel peynirler.", rating: 4.8, isOpen: true, address: "Çarşı", hours: "08:00 - 20:00" },
  { id: 22, name: "Aktar Şifa", category: "Market", cover: "https://images.unsplash.com/photo-1564019472231-4013c174b38d?auto=format&fit=crop&q=80&w=800", desc: "Baharat ve bitkisel yağlar.", rating: 4.7, isOpen: true, address: "Meydan", hours: "09:00 - 19:00" },

  // --- ULAŞIM (OTOBÜS) ---
  { id: 5, name: "Çatalca Taksi", category: "Ulaşım", cover: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800", desc: "7/24 Hızlı.", rating: 4.6, isOpen: true, address: "Merkez", hours: "7/24" },
  { id: 23, name: "Kale Taksi Durağı", category: "Ulaşım", cover: "https://images.unsplash.com/photo-1558548724-9172424d8b32?auto=format&fit=crop&q=80&w=800", desc: "Merkez durak.", rating: 4.5, isOpen: true, address: "Kaleiçi", hours: "7/24" },
  { id: 24, name: "Özel Transfer", category: "Ulaşım", cover: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800", desc: "Havalimanı transferi.", rating: 4.9, isOpen: true, address: "Randevulu", hours: "7/24" },
  { id: 25, name: "Köy Minibüsleri", category: "Ulaşım", cover: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800", desc: "Tüm köylere ulaşım.", rating: 4.2, isOpen: true, address: "Otogar", hours: "06:00 - 23:00" },
  { id: 26, name: "Şehirlerarası Otobüs", category: "Ulaşım", cover: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800", desc: "Bilet satış noktası.", rating: 4.4, isOpen: true, address: "Otogar", hours: "09:00 - 18:00" },

  // --- FIRIN ---
  { id: 6, name: "Tarihi Taş Fırın", category: "Fırın", cover: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800", desc: "Odun ateşinde ekmek ve simit.", rating: 4.9, isOpen: true, address: "Kaleiçi", hours: "06:00-22:00", ownerId: 'b5' },
  { id: 27, name: "Sıcak Poğaça", category: "Fırın", cover: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=800", desc: "Sabah kahvaltısı için.", rating: 4.7, isOpen: true, address: "Lise Yolu", hours: "06:00 - 14:00" },
  { id: 28, name: "Tatlı Molası", category: "Fırın", cover: "https://images.unsplash.com/photo-1559507432-7d37a07640d7?auto=format&fit=crop&q=80&w=800", desc: "Yaş pasta ve tatlılar.", rating: 4.8, isOpen: true, address: "Meydan", hours: "08:00 - 21:00" },
  { id: 29, name: "Köy Ekmeği Evi", category: "Fırın", cover: "https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?auto=format&fit=crop&q=80&w=800", desc: "Ekşi mayalı trabzon ekmeği.", rating: 4.9, isOpen: true, address: "Giriş", hours: "07:00 - 20:00" },
  { id: 30, name: "Simit Sarayı", category: "Fırın", cover: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?auto=format&fit=crop&q=80&w=800", desc: "Sıcak simit ve açma.", rating: 4.5, isOpen: true, address: "Durak Yanı", hours: "06:00 - 18:00" }
];

export const USERS: User[] = [
  { id: 'u1', type: 'personal', name: 'Ahmet Yılmaz', avatar: 'AY', bio: 'Doğa tutkunu, kampçı.' },
  { id: 'u2', type: 'personal', name: 'Ayşe Demir', avatar: 'AD', bio: 'Öğretmen, kitap sever.' },
  { id: 'b1', type: 'business', category: 'Yemek', name: 'Tarihi Köfteci Ali', avatar: 'KA', bio: '1980\'den beri lezzet.', cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800', address: 'Meydan No:5', rating: 4.9, hours: '10:00-22:00', isOpen: true, phone: '0212 789 1111', desc: 'Meşhur Çatalca Köftesi.' },
  { id: 'b2', type: 'business', category: 'Sağlık', name: 'Merkez Eczanesi', avatar: 'ME', bio: 'Sağlığınız bize emanet.', cover: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800', address: 'Cumhuriyet Cad.', rating: 4.8, hours: '08:30-19:00', isOpen: true, phone: '0212 789 2222', desc: 'İlaç ve dermokozmetik.' },
  { id: 'b3', type: 'business', category: 'Emlak', name: 'Güven Emlak', avatar: 'GE', bio: 'Güvenilir yatırım.', cover: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800', address: 'Lise Yolu', rating: 4.5, hours: '09:00-18:00', isOpen: true, phone: '0532 123 4567', desc: 'Arsa ve konut danışmanlığı.' },
  { id: 'b4', type: 'business', category: 'Hizmet', name: 'Usta Oto Tamir', avatar: 'UO', bio: 'Yolda kalmazsınız.', cover: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&q=80&w=800', address: 'Sanayi Sitesi', rating: 4.6, hours: '08:00-20:00', isOpen: true, phone: '0533 987 6543', desc: 'Her marka araç bakımı.' },
  { id: 'b5', type: 'business', category: 'Fırın', name: 'Tarihi Taş Fırın', avatar: 'TF', bio: '1950\'den beri sıcak.', cover: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800', address: 'Kaleiçi', rating: 4.9, hours: '06:00-22:00', isOpen: true, phone: '0212 789 4444', desc: 'Odun ateşinde ekmek ve simit.' },
];

export const MOCK_MESSAGES: Message[] = [
   // Conversation between u1 (Ahmet) and b1 (Kofteci Ali)
   { id: 1, senderId: 'u1', receiverId: 'b1', text: 'Merhaba, bugün kaça kadar açıksınız?', timestamp: '14:30', isRead: true },
   { id: 2, senderId: 'b1', receiverId: 'u1', text: 'Merhaba Ahmet Bey, akşam 22:00\'a kadar hizmet vermekteyiz.', timestamp: '14:35', isRead: true },
   { id: 3, senderId: 'u1', receiverId: 'b1', text: 'Teşekkürler, 2 kişi için rezervasyon yapabilir miyiz?', timestamp: '14:36', isRead: false },

   // Conversation between u1 (Ahmet) and b2 (Eczane)
   { id: 4, senderId: 'u1', receiverId: 'b2', text: 'İyi günler, elinizde bebek maması var mı?', timestamp: 'Dün', isRead: true },
   { id: 5, senderId: 'b2', receiverId: 'u1', text: 'Evet efendim, hangi marka arıyorsunuz?', timestamp: 'Dün', isRead: true },

   // Conversation between b4 (Tamirci) and u2 (Ayşe)
   { id: 6, senderId: 'u2', receiverId: 'b4', text: 'Aracımın yağı değişecek, ne zaman uygun?', timestamp: '09:00', isRead: true },
   { id: 7, senderId: 'b4', receiverId: 'u2', text: 'Yarın sabah 10:00 uygun mudur Ayşe Hanım?', timestamp: '09:15', isRead: true },
];
