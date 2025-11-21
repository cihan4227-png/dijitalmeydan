
import React, { useState } from 'react';
import { 
  Share2, Heart, MessageCircle, Send, ArrowLeft, MessageSquare, 
  Search, BadgeCheck, MapPin, AlertTriangle, Calendar, Bell, HelpCircle,
  TrendingUp, ChevronRight, MoreHorizontal, Phone, Navigation, Clock, Info, Star
} from 'lucide-react';
import { Post, Story, User, Trend } from '../types';
import { StoriesBar } from './Stories';
import { STORIES_DATA, VILLAGES, TRENDS, MOCK_ADS } from '../constants';

interface ForumViewProps {
  posts: Post[];
  onStoryClick: (story: Story) => void;
  onUserClick: (userName: string) => void;
  viewingUser: User | null;
  setViewingUser: (user: User | null) => void;
  onChatStart: (user: User) => void;
  onBack: () => void;
}

// --- PUBLIC PROFILE (Reused) ---
const PublicProfileView = ({ user, onBack, onChatStart }: { user: User, onBack: () => void, onChatStart: (user: User) => void }) => (
  <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
    <div className="relative">
       <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
       <button onClick={onBack} className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur rounded-full text-white"><ArrowLeft size={20}/></button>
       <div className="absolute -bottom-12 left-6">
          <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-500 shadow-lg overflow-hidden">
             {user.avatar ? (
                <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-indigo-600">{user.avatar}</div>
             ) : (
                <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-full h-full object-cover" alt="Profile" />
             )}
          </div>
       </div>
    </div>
    
    <div className="pt-14 px-6 pb-4 bg-white border-b border-gray-100">
       <div className="flex justify-between items-start">
          <div>
             <div className="flex items-center">
                <h2 className="text-xl font-bold text-gray-900 mr-1">{user.name}</h2>
                {user.isVerified && <BadgeCheck size={18} className="text-blue-500 fill-blue-50"/>}
             </div>
             <span className="text-sm text-gray-500 block mb-1">{user.username}</span>
             <span className="inline-block mt-1 text-xs font-bold text-gray-900 bg-gray-200 px-3 py-1 rounded-full border border-gray-300">
                {user.type === 'business' ? 'Kurumsal' : 'Bireysel'}
             </span>
          </div>
          <div className="flex space-x-2">
            <button onClick={() => onChatStart(user)} className="bg-white border-2 border-indigo-100 text-indigo-600 p-2 rounded-full shadow-sm hover:bg-indigo-50"><MessageSquare size={20}/></button>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-indigo-200">Takip Et</button>
          </div>
       </div>
       <p className="mt-3 text-sm text-gray-700 font-medium">{user.bio || "Çatalca aşığı, doğa sever."}</p>
       
       {user.badges && user.badges.length > 0 && (
           <div className="flex flex-wrap gap-2 mt-3">
               {user.badges.map((badge, i) => (
                   <span key={i} className="text-[10px] font-bold bg-yellow-50 text-yellow-700 px-2 py-1 rounded-md border border-yellow-200 flex items-center">
                       <div className="w-2 h-2 rounded-full bg-yellow-400 mr-1"></div> {badge}
                   </span>
               ))}
           </div>
       )}
    </div>
  </div>
);

// --- SUB-COMPONENTS: FEED CARDS ---

// 0. Sponsored Ad Card
const SponsoredCard = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-md border border-indigo-100 overflow-hidden mb-4 animate-fadeIn relative group">
        {/* Header */}
        <div className="p-3 flex items-center justify-between border-b border-gray-50">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 overflow-hidden shadow-sm">
                    <div className="w-full h-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">
                        {post.user.avatar}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center">
                        {post.user.name} 
                        {post.user.verified && <BadgeCheck size={14} className="ml-1 text-blue-500 fill-blue-100"/>}
                    </h4>
                    <span className="text-[9px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded uppercase tracking-wider">
                        SPONSORLU
                    </span>
                </div>
            </div>
            <MoreHorizontal size={18} className="text-gray-300" />
        </div>

        {/* Media */}
        <div className="relative">
            <img src={post.images?.[0]} className="w-full h-64 object-cover" alt="Sponsored" />
            {post.dealTitle && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10">
                    <h3 className="text-white font-bold text-xl leading-tight shadow-black drop-shadow-md">{post.dealTitle}</h3>
                </div>
            )}
        </div>

        {/* Content */}
        <div className="p-4">
            <p className="text-sm text-gray-700 mb-3 leading-relaxed">{post.content}</p>
            
            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors flex items-center justify-center">
                {post.ctaText || "Fırsatı İncele"} <ChevronRight size={16} className="ml-1"/>
            </button>
        </div>

        {/* Action Row */}
        <div className="px-4 py-2 border-t border-gray-50 flex items-center justify-between text-gray-400">
            <div className="flex space-x-4 text-xs font-medium">
                <span className="flex items-center"><Heart size={14} className="mr-1"/> {post.likes}</span>
                <span className="flex items-center"><Share2 size={14} className="mr-1"/> {post.shares}</span>
            </div>
        </div>
    </div>
);

// 1. Business Post (High Conversion)
const BusinessPost = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4 animate-fadeIn">
        <div className="p-4">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                        {post.user.avatar}
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm flex items-center">
                            {post.user.name} 
                            {post.user.verified && <BadgeCheck size={14} className="ml-1 text-blue-500 fill-blue-100"/>}
                        </h4>
                        <div className="flex items-center text-[10px] text-gray-500 space-x-2">
                            <span className="text-orange-600 font-bold bg-orange-50 px-1.5 py-0.5 rounded">{post.businessCategory}</span>
                            <span>• {post.timestamp}</span>
                            <span>• {post.village}</span>
                        </div>
                    </div>
                </div>
                <MoreHorizontal size={20} className="text-gray-300" />
            </div>

            {post.dealTitle && (
                <div className="mb-3">
                    <h3 className="text-lg font-black text-gray-900 leading-tight">{post.dealTitle}</h3>
                    <p className="text-sm text-gray-600 mt-1">{post.content}</p>
                </div>
            )}

            {post.images && (
                <div className="rounded-xl overflow-hidden mb-4 relative">
                    <img src={post.images[0]} className="w-full h-64 object-cover" alt="Offer" />
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        Fırsat
                    </div>
                </div>
            )}

            {post.features && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {post.features.map((f, i) => (
                        <span key={i} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-1 rounded-md font-medium flex items-center border border-gray-100">
                            <CheckCircleIcon size={10} className="mr-1 text-green-500"/> {f}
                        </span>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-3 gap-2">
                <button className="flex items-center justify-center py-2.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 transition-colors">
                    <Phone size={14} className="mr-2"/> Ara
                </button>
                <button className="flex items-center justify-center py-2.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 transition-colors">
                    <MessageCircle size={14} className="mr-2"/> WhatsApp
                </button>
                <button className="flex items-center justify-center py-2.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors">
                    <Navigation size={14} className="mr-2"/> Yol Tarifi
                </button>
            </div>
        </div>
    </div>
);

// 2. Real Estate Post (Metrics & Listing)
const RealEstatePost = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4 animate-fadeIn">
        <div className="p-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-200">
                    {post.user.avatar}
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 text-sm">{post.user.name}</h4>
                    <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-1.5 py-0.5 rounded">Emlak Ofisi</span>
                </div>
            </div>
            <div className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
                {post.estateSpecs?.type}
            </div>
        </div>

        <div className="relative">
            <img src={post.images?.[0]} className="w-full h-56 object-cover" alt="Estate" />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                <div className="text-white font-black text-2xl tracking-tight">{post.price} ₺</div>
                <div className="text-white/90 text-xs font-medium flex items-center">
                    <MapPin size={12} className="mr-1"/> {post.village}, Çatalca
                </div>
            </div>
        </div>

        {/* Metrics Strip */}
        <div className="flex divide-x divide-gray-100 border-b border-gray-100">
            <div className="flex-1 py-3 text-center">
                <span className="block text-xs font-bold text-gray-900">{post.estateSpecs?.roomCount}</span>
                <span className="block text-[9px] text-gray-400 uppercase">Oda</span>
            </div>
            <div className="flex-1 py-3 text-center">
                <span className="block text-xs font-bold text-gray-900">{post.estateSpecs?.m2}m²</span>
                <span className="block text-[9px] text-gray-400 uppercase">Alan</span>
            </div>
            <div className="flex-1 py-3 text-center">
                <span className="block text-xs font-bold text-gray-900">{post.estateSpecs?.floor}</span>
                <span className="block text-[9px] text-gray-400 uppercase">Kat</span>
            </div>
        </div>

        <div className="p-3">
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{post.content}</p>
            <button className="w-full mt-3 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
                İlanı İncele & Ara
            </button>
        </div>
    </div>
);

// 3. Personal Post (Casual)
const PersonalPost = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4 animate-fadeIn">
        <div className="p-4 pb-2 flex items-start justify-between">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-sm">
                    {post.user.avatar}
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 text-sm">{post.user.name}</h4>
                    <div className="flex items-center text-[10px] text-gray-500">
                        <span>{post.timestamp}</span>
                        {post.village && (
                            <>
                                <span className="mx-1">•</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 flex items-center">
                                    <MapPin size={8} className="mr-0.5"/> {post.village}
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>

        <div className="px-4 pb-3">
            <p className="text-sm text-gray-800 leading-relaxed">{post.content}</p>
        </div>

        {post.images && post.images.length > 0 && (
            <div className="px-4 pb-3">
                <div className="rounded-xl overflow-hidden border border-gray-100">
                    <img src={post.images[0]} className="w-full h-auto max-h-80 object-cover" alt="Post" />
                </div>
            </div>
        )}

        <div className="px-4 py-3 border-t border-gray-50 flex items-center justify-between">
            <div className="flex space-x-6">
                <button className="flex items-center space-x-1.5 text-gray-500 hover:text-red-500 transition-colors group">
                    <Heart size={20} className="group-active:scale-125 transition-transform"/>
                    <span className="text-xs font-bold">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-1.5 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle size={20} />
                    <span className="text-xs font-bold">{post.comments}</span>
                </button>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
                <Share2 size={18}/>
            </button>
        </div>
    </div>
);

// 4. Official Announcement (Serious)
const OfficialPost = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-md border-l-4 border-red-600 mb-4 animate-fadeIn overflow-hidden">
        <div className="bg-red-50 p-3 flex items-center border-b border-red-100">
            <div className="bg-red-600 p-1.5 rounded-full text-white mr-3 shadow-sm">
                <Bell size={16} className="animate-pulse"/>
            </div>
            <div className="flex-1">
                <h4 className="font-bold text-red-900 text-sm flex items-center">
                    RESMİ DUYURU
                    <BadgeCheck size={14} className="ml-1 text-blue-500 fill-blue-100"/>
                </h4>
                <span className="text-[10px] text-red-700 font-medium">{post.user.name} • {post.timestamp}</span>
            </div>
        </div>
        <div className="p-5">
            <p className="text-gray-800 font-medium text-sm leading-relaxed">
                {post.content}
            </p>
        </div>
        <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 text-right">
            <button className="text-xs font-bold text-gray-500 flex items-center justify-end w-full hover:text-gray-800">
                <Share2 size={14} className="mr-1"/> Vatandaşla Paylaş
            </button>
        </div>
    </div>
);

// 5. Event Post (Visual)
const EventPost = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden mb-4 animate-fadeIn group">
        <div className="relative h-40 overflow-hidden">
            <img src={post.images?.[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent p-4 flex flex-col justify-end">
                <div className="text-purple-200 text-xs font-bold mb-1 flex items-center">
                    <Calendar size={12} className="mr-1"/> ETKİNLİK
                </div>
                <h3 className="text-white font-bold text-xl leading-tight">{post.title}</h3>
            </div>
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-lg p-2 text-center min-w-[50px] shadow-lg">
                <span className="block text-xs font-extrabold text-purple-600 uppercase">{post.eventDate?.month}</span>
                <span className="block text-xl font-black text-gray-900 leading-none">{post.eventDate?.day}</span>
            </div>
        </div>
        <div className="p-4 flex items-center justify-between">
            <div>
                <div className="flex items-center text-sm font-bold text-gray-800 mb-1">
                    <MapPin size={16} className="mr-1 text-purple-500"/> {post.eventLocation}
                </div>
                <div className="flex items-center text-xs text-gray-500">
                    <Clock size={14} className="mr-1"/> {post.eventDate?.time}
                </div>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-purple-200 hover:bg-purple-700 transition-colors">
                Katılacağım
            </button>
        </div>
    </div>
);

// --- HELPER ICONS ---
const CheckCircleIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

// --- MAIN FEED VIEW ---

export const ForumView: React.FC<ForumViewProps> = ({ posts, onStoryClick, onUserClick, viewingUser, setViewingUser, onChatStart, onBack }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [scope, setScope] = useState<'all' | 'village'>('all');

  if (viewingUser) {
    return <PublicProfileView user={viewingUser} onBack={() => setViewingUser(null)} onChatStart={onChatStart} />;
  }

  // --- FEED LOGIC: MERGE ADS & POSTS ---
  // In a real app, this would happen on the backend.
  // We will inject 1 ad every 7 posts.
  
  const displayPosts = React.useMemo(() => {
      // 1. Filter Posts
      let filteredPosts = posts.filter(p => {
          if (activeFilter === 'all') return true;
          return p.type === activeFilter || (activeFilter === 'business' && (p.type === 'business' || p.type === 'real_estate'));
      });

      // 2. Inject Ads (only if filtering 'all' or 'business')
      if (activeFilter === 'all' || activeFilter === 'business') {
          const mixedFeed: Post[] = [];
          let adIndex = 0;
          
          filteredPosts.forEach((post, index) => {
              mixedFeed.push(post);
              // Inject after every 5th post
              if ((index + 1) % 5 === 0 && adIndex < MOCK_ADS.length) {
                  mixedFeed.push(MOCK_ADS[adIndex]);
                  adIndex = (adIndex + 1) % MOCK_ADS.length; // Rotate ads
              }
          });
          return mixedFeed;
      }
      
      return filteredPosts;
  }, [posts, activeFilter]);

  return (
    <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
      {/* 1. Sticky Filter Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
          <div className="p-2 px-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex bg-gray-100 p-0.5 rounded-lg">
                  <button 
                    onClick={() => setScope('all')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${scope === 'all' ? 'bg-white shadow text-indigo-700' : 'text-gray-500'}`}
                  >
                      Tüm Çatalca
                  </button>
                  <button 
                    onClick={() => setScope('village')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${scope === 'village' ? 'bg-white shadow text-indigo-700' : 'text-gray-500'}`}
                  >
                      Köyüm
                  </button>
              </div>
              <button className="text-indigo-600 font-bold text-xs flex items-center">
                  <Info size={12} className="mr-1"/> Filtrele
              </button>
          </div>
          
          <div className="flex overflow-x-auto no-scrollbar p-2 px-4 space-x-2">
              {[
                  { id: 'all', label: 'Tümü' },
                  { id: 'business', label: 'Fırsatlar' },
                  { id: 'real_estate', label: 'Emlak' },
                  { id: 'event', label: 'Etkinlik' },
                  { id: 'official', label: 'Resmi' },
              ].map(filter => (
                  <button 
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${activeFilter === filter.id ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                      {filter.label}
                  </button>
              ))}
          </div>
      </div>

      {/* 2. Stories Rail */}
      <StoriesBar stories={STORIES_DATA} onStoryClick={onStoryClick} />

      {/* 3. Feed Stream */}
      <div className="p-4 space-y-2">
          {displayPosts.map(post => {
              if (post.isSponsored) {
                  return <SponsoredCard key={post.id} post={post} />;
              }
              
              switch(post.type) {
                  case 'business': return <BusinessPost key={post.id} post={post} />;
                  case 'personal': return <PersonalPost key={post.id} post={post} />;
                  case 'real_estate': return <RealEstatePost key={post.id} post={post} />;
                  case 'official': return <OfficialPost key={post.id} post={post} />;
                  case 'event': return <EventPost key={post.id} post={post} />;
                  default: return <PersonalPost key={post.id} post={post} />;
              }
          })}
          
          <div className="text-center py-8 text-gray-400 text-xs font-bold uppercase tracking-widest">
              - Sonu Görmek Yok, Keşfetmeye Devam -
          </div>
      </div>
    </div>
  );
};
