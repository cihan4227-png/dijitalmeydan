
import React, { useState, useEffect, useRef } from 'react';
import { Zap, Home, Layers, Plus, User as UserIcon, MessageSquare, Search, BadgeCheck, Activity } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType | null;
  allUsers: UserType[];
  onProfileClick: () => void;
  onMessagesClick: () => void;
  onUserSelect: (user: UserType) => void;
}

export const Header: React.FC<HeaderProps> = ({ user, allUsers, onProfileClick, onMessagesClick, onUserSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<UserType[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Real-time search logic
  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const results = allUsers.filter(u => 
        u.name.toLowerCase().includes(query) || 
        (u.username && u.username.toLowerCase().includes(query)) ||
        u.id.toLowerCase().includes(query)
      );
      setSearchResults(results);
      setIsSearching(true);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, allUsers]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearching(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectUser = (selectedUser: UserType) => {
      onUserSelect(selectedUser);
      setSearchQuery('');
      setIsSearching(false);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white pt-safe sticky top-0 z-40 shadow-xl rounded-b-[2rem] border-b border-white/10 relative overflow-visible">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl pointer-events-none overflow-hidden"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-8 -mb-8 blur-2xl pointer-events-none overflow-hidden"></div>

      <div className="p-4 pb-6 relative z-10">
        {/* Top Row: Logo Centered, Actions on sides */}
        <div className="flex justify-between items-center mb-4">
          
          {/* Left Action (Profile - swapped for balance if needed, or keep layout) */}
          <button
            onClick={onProfileClick}
            className="p-1 rounded-full border-2 border-white/30 relative active:scale-95 transition-transform hover:border-white/60"
          >
            {user ? (
              <div className="w-9 h-9 rounded-full bg-white text-indigo-600 flex items-center justify-center text-sm font-black shadow-sm">
                {user.avatar || user.name.substring(0,1)}
              </div>
            ) : (
               <div className="w-9 h-9 rounded-full bg-indigo-800/50 flex items-center justify-center backdrop-blur-sm"><UserIcon size={18} className="text-indigo-100"/></div>
            )}
            {user && <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-indigo-600 shadow-sm"></div>}
          </button>

          {/* Center: Branding */}
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2 mb-0.5">
               <Zap size={18} className="text-yellow-300 fill-yellow-300 drop-shadow-sm" />
               <h1 className="font-black text-xl leading-none tracking-tight drop-shadow-md">Çatalca</h1>
            </div>
            <span className="text-[10px] text-indigo-100 font-bold tracking-[0.2em] opacity-90">DİJİTAL MEYDAN</span>
          </div>

          {/* Right Action: Messages */}
          {user ? (
            <button
              onClick={onMessagesClick}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all border border-white/10 relative group active:scale-95"
            >
               <MessageSquare size={20} className="text-white group-hover:text-indigo-100" />
               <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-indigo-600"></div>
            </button>
          ) : (
            <div className="w-10"></div> // Spacer to keep logo centered if no user
          )}
        </div>

        {/* Bottom Row: Search Bar */}
        <div className="relative" ref={searchRef}>
            <div className="flex items-center bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-2.5 shadow-inner focus-within:bg-white/30 transition-all">
                <Search size={18} className="text-indigo-100 mr-2" />
                <input 
                    type="text" 
                    placeholder="Kullanıcı Ara (@kullaniciadi)..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => searchQuery && setIsSearching(true)}
                    className="bg-transparent w-full outline-none text-sm text-white placeholder-indigo-200 font-medium"
                />
                {isSearching && (
                   <button onClick={() => { setSearchQuery(''); setIsSearching(false); }} className="text-indigo-200 hover:text-white">
                       <BadgeCheck size={16} />
                   </button>
                )}
            </div>

            {/* Search Results Dropdown */}
            {isSearching && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fadeIn max-h-64 overflow-y-auto">
                    <div className="p-2 bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                        Sonuçlar
                    </div>
                    {searchResults.map(result => (
                        <div 
                            key={result.id} 
                            onClick={() => handleSelectUser(result)}
                            className="p-3 hover:bg-indigo-50 cursor-pointer flex items-center transition-colors border-b border-gray-50 last:border-0"
                        >
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-xs font-bold ${result.type === 'business' ? 'bg-orange-100 text-orange-600' : 'bg-indigo-100 text-indigo-600'}`}>
                                {result.avatar}
                             </div>
                             <div className="flex-1 min-w-0">
                                 <div className="flex items-center">
                                     <p className="text-sm font-bold text-gray-800 truncate mr-1">{result.name}</p>
                                     {result.isVerified && <BadgeCheck size={12} className="text-blue-500 fill-blue-50"/>}
                                 </div>
                                 <p className="text-xs text-gray-500 truncate">{result.username}</p>
                             </div>
                             <div className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                                {result.type === 'business' ? 'Kurumsal' : 'Kişi'}
                             </div>
                        </div>
                    ))}
                </div>
            )}
            {isSearching && searchQuery && searchResults.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl p-4 text-center z-50 animate-fadeIn">
                    <p className="text-sm text-gray-500">Kullanıcı bulunamadı.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onAddClick: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, onAddClick }) => (
  <div className="fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md border border-gray-100 rounded-2xl px-4 py-3 flex justify-between items-center shadow-2xl shadow-indigo-100 z-[60] pb-safe">
    <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'home' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <Home size={22} className={activeTab === 'home' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">Keşfet</span>
    </button>
    <button onClick={() => setActiveTab('listings')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'listings' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <Layers size={22} className={activeTab === 'listings' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">İlanlar</span>
    </button>
    <div className="relative -top-8">
      <button onClick={onAddClick} className="bg-gradient-to-tr from-indigo-600 to-violet-600 text-white p-4 rounded-2xl shadow-xl shadow-indigo-300 hover:scale-105 transition-transform border-4 border-gray-50">
        <Plus size={28} />
      </button>
    </div>
    <button onClick={() => setActiveTab('messages')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'messages' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <MessageSquare size={22} className={activeTab === 'messages' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">Mesajlar</span>
    </button>
    <button onClick={() => setActiveTab('forum')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'forum' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <Activity size={22} className={activeTab === 'forum' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">Akış</span>
    </button>
  </div>
);
