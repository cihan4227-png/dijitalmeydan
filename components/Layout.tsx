
import React from 'react';
import { User, Zap, Home, Layers, Plus, ShoppingBag, MessageCircle, User as UserIcon, MessageSquare } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType | null;
  onProfileClick: () => void;
  onMessagesClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onProfileClick, onMessagesClick }) => (
  <div className="bg-indigo-600 text-white p-4 pt-safe sticky top-0 z-40 shadow-lg rounded-b-3xl">
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
          <Zap size={20} className="text-yellow-300 fill-yellow-300" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none tracking-tight">Çatalca</h1>
          <span className="text-[10px] text-indigo-100 opacity-90 font-medium tracking-widest">DİJİTAL MEYDAN</span>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        {user && (
          <button 
            onClick={onMessagesClick}
            className="p-2 rounded-full hover:bg-white/20 transition-colors relative"
          >
             <MessageSquare size={20} />
          </button>
        )}
        <button 
          onClick={onProfileClick}
          className="p-1 rounded-full border-2 border-indigo-300 relative active:scale-95 transition-transform"
        >
          {user ? (
            <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center text-sm font-bold">
              {user.name ? user.name.substring(0,1) : 'U'}
            </div>
          ) : (
             <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center"><UserIcon size={18}/></div>
          )}
          <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-indigo-600"></div>
        </button>
      </div>
    </div>
  </div>
);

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
    <button onClick={() => setActiveTab('guide')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'guide' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <ShoppingBag size={22} className={activeTab === 'guide' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">Esnaf</span>
    </button>
    <button onClick={() => setActiveTab('forum')} className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'forum' ? 'text-indigo-600' : 'text-gray-400'}`}>
      <MessageCircle size={22} className={activeTab === 'forum' ? 'fill-indigo-100' : ''} />
      <span className="text-[10px] font-bold">Meydan</span>
    </button>
  </div>
);
