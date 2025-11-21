
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Send, User as UserIcon, MoreVertical, Search, Settings, Edit, 
  Phone, Video, Image, Mic, Smile, Check, CheckCheck, Trash2, Archive, BellOff, 
  ChevronLeft
} from 'lucide-react';
import { User, Message } from '../types';
import { USERS } from '../constants';

// --- MESSAGES LIST (INBOX) ---

interface MessagesListProps {
  user: User;
  messages: Message[];
  onChatSelect: (partner: User) => void;
  onBack: () => void;
}

export const MessagesList: React.FC<MessagesListProps> = ({ user, messages, onChatSelect, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'business' | 'personal'>('all');

  // 1. Identify and process chats
  const processedChats = React.useMemo(() => {
    const partnerIds = Array.from(new Set(
        messages
          .filter(m => m.senderId === user.id || m.receiverId === user.id)
          .map(m => m.senderId === user.id ? m.receiverId : m.senderId)
    ));

    return partnerIds.map(partnerId => {
        const partner = USERS.find(u => u.id === partnerId);
        if (!partner) return null;

        const chatMessages = messages.filter(
          m => (m.senderId === user.id && m.receiverId === partnerId) || 
               (m.senderId === partnerId && m.receiverId === user.id)
        ).sort((a, b) => a.id - b.id);

        const lastMessage = chatMessages[chatMessages.length - 1];
        const unreadCount = chatMessages.filter(m => m.receiverId === user.id && !m.isRead).length;

        return { partner, lastMessage, unreadCount };
    })
    .filter((chat): chat is NonNullable<typeof chat> => chat !== null)
    .sort((a, b) => (b.lastMessage?.id || 0) - (a.lastMessage?.id || 0));
  }, [messages, user.id]);

  // 2. Filter logic
  const filteredChats = processedChats.filter(chat => {
      // Search Filter
      const matchesSearch = chat.partner.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      // Tab Filter
      if (activeFilter === 'unread') return chat.unreadCount > 0;
      if (activeFilter === 'business') return chat.partner.type === 'business';
      if (activeFilter === 'personal') return chat.partner.type === 'personal';
      return true;
  });

  return (
    <div className="bg-white min-h-screen flex flex-col animate-fadeIn font-sans">
      
      {/* HEADER */}
      <div className="px-6 pt-safe pb-2 bg-white sticky top-0 z-30">
          <div className="flex items-center justify-between mb-4 mt-2">
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Mesajlar</h1>
              <div className="flex space-x-3">
                  <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-700">
                      <Edit size={20} />
                  </button>
                  <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-700">
                      <Settings size={20} />
                  </button>
              </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                  type="text" 
                  placeholder="Ara..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-100 text-gray-800 rounded-full pl-11 pr-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder-gray-500"
              />
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-2">
              {[
                  { id: 'all', label: 'Tümü' },
                  { id: 'unread', label: 'Okunmamış' },
                  { id: 'business', label: 'Esnaf' },
                  { id: 'personal', label: 'Bireysel' }
              ].map(tab => (
                  <button 
                      key={tab.id}
                      onClick={() => setActiveFilter(tab.id as any)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                          activeFilter === tab.id 
                          ? 'bg-indigo-900 text-white shadow-md' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                      {tab.label}
                  </button>
              ))}
          </div>
      </div>

      {/* CHAT LIST */}
      <div className="flex-1 overflow-y-auto">
         {filteredChats.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <Search size={24} />
                </div>
                <p className="text-sm font-medium">Mesaj bulunamadı</p>
            </div>
         ) : (
             filteredChats.map(({ partner, lastMessage, unreadCount }) => (
                 <div 
                    key={partner.id} 
                    onClick={() => onChatSelect(partner)} 
                    className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-none group"
                 >
                    {/* Avatar */}
                    <div className="relative mr-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold shadow-sm border border-gray-100 overflow-hidden
                           ${partner.type === 'business' ? 'bg-orange-50 text-orange-600' : 'bg-indigo-50 text-indigo-600'}`}>
                           {partner.avatar}
                        </div>
                        {/* Online Status Dot (Simulated) */}
                        <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-base font-bold text-gray-900 truncate">{partner.name}</h3>
                            <span className={`text-[11px] font-medium ${unreadCount > 0 ? 'text-indigo-600' : 'text-gray-400'}`}>
                                {lastMessage?.timestamp}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <p className={`text-sm truncate pr-4 ${unreadCount > 0 ? 'font-bold text-gray-900' : 'text-gray-500 font-medium'}`}>
                                {lastMessage?.senderId === user.id && <span className="text-gray-400 font-normal">Siz: </span>}
                                {lastMessage?.text}
                            </p>
                            {unreadCount > 0 && (
                                <div className="min-w-[20px] h-5 bg-indigo-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white px-1.5 shadow-sm">
                                    {unreadCount}
                                </div>
                            )}
                        </div>
                    </div>
                 </div>
             ))
         )}
      </div>
    </div>
  );
};

// --- CHAT DETAIL (CONVERSATION) ---

interface ChatDetailProps {
  currentUser: User;
  chatPartner: User;
  messages: Message[];
  onSendMessage: (text: string) => void;
  onBack: () => void;
}

export const ChatDetail: React.FC<ChatDetailProps> = ({ currentUser, chatPartner, messages, onSendMessage, onBack }) => {
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Filter messages
  const chatHistory = messages.filter(
    m => (m.senderId === currentUser.id && m.receiverId === chatPartner.id) || 
         (m.senderId === chatPartner.id && m.receiverId === currentUser.id)
  ).sort((a, b) => a.id - b.id);

  useEffect(() => {
    if(scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text);
    setText("");
  };

  return (
    <div className="flex flex-col h-screen bg-[#f2f4f7] relative z-50 font-sans">
      
      {/* PREMIUM HEADER */}
      <div className="bg-white/80 backdrop-blur-xl p-3 border-b border-gray-200 flex items-center justify-between shadow-sm pt-safe sticky top-0 z-40">
         <div className="flex items-center flex-1">
             <button onClick={onBack} className="mr-2 p-2 hover:bg-gray-100 rounded-full transition-colors text-indigo-600">
                 <ChevronLeft size={26} />
             </button>
             
             <div className="relative">
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-3 border border-gray-100 shadow-sm
                    ${chatPartner.type === 'business' ? 'bg-orange-100 text-orange-600' : 'bg-indigo-100 text-indigo-600'}`}>
                    {chatPartner.avatar}
                 </div>
                 <div className="absolute bottom-0 right-3 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
             </div>

             <div>
                <h3 className="font-bold text-gray-900 text-sm leading-tight">{chatPartner.name}</h3>
                <p className="text-[10px] text-green-600 font-bold">Çevrimiçi</p>
             </div>
         </div>

         <div className="flex items-center space-x-1">
             <button className="p-2.5 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                 <Phone size={20} />
             </button>
             <button className="p-2.5 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                 <Video size={20} />
             </button>
         </div>
      </div>

      {/* MESSAGES STREAM */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')]" ref={scrollRef}>
         
         {/* Date Divider */}
         <div className="flex justify-center py-4">
             <span className="bg-gray-200/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-gray-600 shadow-sm border border-gray-300/50">
                 Bugün
             </span>
         </div>

         {chatHistory.length === 0 && (
            <div className="flex flex-col items-center justify-center mt-10 opacity-60">
               <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
                   <span className="text-2xl">👋</span>
               </div>
               <p className="text-sm font-medium text-gray-500">Sohbeti başlatın</p>
            </div>
         )}

         {chatHistory.map(msg => {
            const isMe = msg.senderId === currentUser.id;
            return (
               <div key={msg.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-end max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      
                      {/* Avatar next to bubble for receiver */}
                      {!isMe && (
                          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-600 mr-2 mb-1 shadow-sm shrink-0">
                              {chatPartner.avatar}
                          </div>
                      )}

                      {/* Bubble */}
                      <div className={`px-4 py-2.5 text-sm shadow-sm relative group transition-all
                         ${isMe 
                            ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl rounded-tr-sm shadow-indigo-200' 
                            : 'bg-white text-gray-800 rounded-2xl rounded-tl-sm border border-gray-100 shadow-sm'}`}>
                         
                         <p className="leading-relaxed">{msg.text}</p>
                         
                         {/* Meta Info */}
                         <div className={`flex items-center justify-end space-x-1 mt-1 text-[9px] font-medium ${isMe ? 'text-indigo-100' : 'text-gray-400'}`}>
                             <span>{msg.timestamp}</span>
                             {isMe && (
                                 msg.isRead ? <CheckCheck size={12} /> : <Check size={12} />
                             )}
                         </div>
                      </div>
                  </div>
               </div>
            );
         })}
         
         {/* Typing Indicator Simulation */}
         {/* 
         <div className="flex justify-start items-end">
             <div className="w-6 h-6 rounded-full bg-gray-200 mr-2 mb-1"></div>
             <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100">
                 <div className="flex space-x-1">
                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                 </div>
             </div>
         </div> 
         */}
      </div>

      {/* MODERN INPUT BAR */}
      <div className="bg-white p-3 pb-safe border-t border-gray-200 relative z-50">
         <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-gray-100">
                <PlusButtonIcon />
            </button>
            
            <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:bg-white transition-all border border-transparent focus-within:border-indigo-200">
                <input 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-500 font-medium"
                  placeholder="Mesaj yazın..."
                />
                <button className="text-gray-400 hover:text-gray-600 ml-2">
                    <Smile size={20} />
                </button>
            </div>

            <button 
               onClick={handleSend}
               className={`p-3 rounded-full shadow-md transition-all transform active:scale-95 flex items-center justify-center
                  ${text.trim() 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg' 
                    : 'bg-gray-100 text-gray-500'}`}
            >
               {text.trim() ? <Send size={18} className="ml-0.5"/> : <Mic size={20}/>}
            </button>
         </div>
      </div>
    </div>
  );
};

const PlusButtonIcon = () => (
    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600"><path d="M12 5v14M5 12h14"/></svg>
    </div>
);
