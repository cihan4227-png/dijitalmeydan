
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, User as UserIcon, MoreVertical } from 'lucide-react';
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
  // 1. Identify all unique conversation partners
  const conversationPartners = Array.from(new Set(
    messages
      .filter(m => m.senderId === user.id || m.receiverId === user.id)
      .map(m => m.senderId === user.id ? m.receiverId : m.senderId)
  ));

  // 2. Prepare data for list item
  const chats = conversationPartners.map(partnerId => {
    const partner = USERS.find(u => u.id === partnerId);
    // Find last message
    const chatMessages = messages.filter(
      m => (m.senderId === user.id && m.receiverId === partnerId) || 
           (m.senderId === partnerId && m.receiverId === user.id)
    );
    const lastMessage = chatMessages[chatMessages.length - 1];
    return { partner, lastMessage };
  }).sort((a, b) => {
      // Simple sort by id (proxy for time here)
      return (b.lastMessage?.id || 0) - (a.lastMessage?.id || 0);
  });

  return (
    <div className="pb-24 bg-white min-h-screen animate-fadeIn">
      <div className="bg-indigo-600 p-4 sticky top-0 z-30 flex items-center text-white shadow-md">
         <button onClick={onBack} className="mr-3 p-2 rounded-full hover:bg-white/20"><ArrowLeft size={20}/></button>
         <h2 className="font-bold text-lg">Mesajlar</h2>
      </div>
      
      <div className="divide-y divide-gray-100">
         {chats.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageBubbleIcon />
                </div>
                <p>Henüz bir mesajınız yok.</p>
            </div>
         ) : (
             chats.map(chat => {
               if(!chat.partner) return null;
               return (
                 <div key={chat.partner.id} onClick={() => onChatSelect(chat.partner!)} className="p-4 hover:bg-gray-50 cursor-pointer flex items-center transition-colors">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 font-bold text-lg shrink-0
                       ${chat.partner.type === 'business' ? 'bg-orange-100 text-orange-600' : 'bg-indigo-100 text-indigo-600'}`}>
                       {chat.partner.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-baseline mb-1">
                          <h3 className="font-bold text-gray-900 truncate">{chat.partner.name}</h3>
                          <span className="text-[10px] text-gray-400">{chat.lastMessage?.timestamp}</span>
                       </div>
                       <p className="text-sm text-gray-500 truncate">{chat.lastMessage?.text}</p>
                    </div>
                 </div>
               );
             })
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

  // Filter messages for this specific conversation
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
    <div className="flex flex-col h-screen bg-gray-50 animate-fadeIn relative z-50">
      {/* Header */}
      <div className="bg-white p-3 border-b border-gray-200 flex items-center shadow-sm shrink-0 pt-safe">
         <button onClick={onBack} className="mr-2 p-2 hover:bg-gray-100 rounded-full"><ArrowLeft size={20} className="text-gray-600"/></button>
         <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 font-bold text-sm
            ${chatPartner.type === 'business' ? 'bg-orange-100 text-orange-600' : 'bg-indigo-100 text-indigo-600'}`}>
            {chatPartner.avatar}
         </div>
         <div className="flex-1">
            <h3 className="font-bold text-gray-800 text-sm">{chatPartner.name}</h3>
            <p className="text-[10px] text-gray-700 font-medium">{chatPartner.type === 'business' ? chatPartner.category : 'Bireysel'}</p>
         </div>
         <button className="p-2 text-gray-400"><MoreVertical size={20}/></button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
         {chatHistory.length === 0 && (
            <div className="text-center text-gray-400 text-sm mt-10">
               <p>Konuşmayı başlatın 👋</p>
            </div>
         )}
         {chatHistory.map(msg => {
            const isMe = msg.senderId === currentUser.id;
            return (
               <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-end max-w-[90%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mb-1 shadow-sm
                         ${isMe 
                            ? (currentUser.type === 'business' ? 'bg-orange-100 text-orange-600 ml-2' : 'bg-indigo-100 text-indigo-600 ml-2')
                            : (chatPartner.type === 'business' ? 'bg-orange-100 text-orange-600 mr-2' : 'bg-indigo-100 text-indigo-600 mr-2')
                         }`}>
                         {isMe ? currentUser.avatar : chatPartner.avatar}
                      </div>

                      {/* Message Block */}
                      <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                          <span className="text-[10px] text-gray-600 font-medium mb-1 px-1">
                            {isMe ? currentUser.name : chatPartner.name}
                          </span>
                          <div className={`px-4 py-2 rounded-2xl text-sm shadow-sm relative
                             ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'}`}>
                             <p>{msg.text}</p>
                             <span className={`text-[9px] block text-right mt-1 opacity-70 ${isMe ? 'text-indigo-100' : 'text-gray-400'}`}>{msg.timestamp}</span>
                          </div>
                      </div>
                  </div>
               </div>
            );
         })}
      </div>

      {/* Input */}
      <div className="bg-white p-3 border-t border-gray-200 pb-safe shrink-0">
         <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
            <input 
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent outline-none text-sm text-gray-800"
              placeholder="Bir mesaj yazın..."
            />
            <button 
               onClick={handleSend}
               disabled={!text.trim()} 
               className={`ml-2 p-2 rounded-full transition-colors ${text.trim() ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400'}`}
            >
               <Send size={18} className={text.trim() ? 'fill-indigo-600' : ''}/>
            </button>
         </div>
      </div>
    </div>
  );
};

const MessageBubbleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);
