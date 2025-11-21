
import React, { useState } from 'react';
import { 
  STORIES_DATA, 
  REAL_ESTATE_DATA_INIT,
  SECOND_HAND_DATA, // Imported
  FORUM_DATA_INIT, 
  COMPLAINTS_DATA_INIT, 
  GENERATED_BUSINESS_DATA, 
  USERS,
  MOCK_MESSAGES
} from './constants';
import { User, Listing, Post, Complaint, Business, Story, Message } from './types';
import { Header, BottomNav } from './components/Layout';
import { StoryViewer } from './components/Stories';
import { HomeView } from './components/Home';
import { ListingsView } from './components/RealEstate'; // Changed import name
import { DirectoryView } from './components/Directory';
import { ForumView } from './components/Forum';
import { ProfileView } from './components/Profile';
import { AuthView } from './components/Auth';
import { AddContentView } from './components/AddContent';
import { MessagesList, ChatDetail } from './components/Chat';
import { CheckCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('auth');
  const [user, setUser] = useState<User | null>(null);
  const [listings, setListings] = useState<Listing[]>(REAL_ESTATE_DATA_INIT);
  const [secondHandListings, setSecondHandListings] = useState<Listing[]>(SECOND_HAND_DATA); // New state
  const [posts, setPosts] = useState<Post[]>(FORUM_DATA_INIT);
  const [complaints, setComplaints] = useState<Complaint[]>(COMPLAINTS_DATA_INIT);
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  
  // Navigation Helpers for Views
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [viewingUser, setViewingUser] = useState<User | null>(null);
  
  // Chat State
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null); // User we are chatting WITH
  
  // Handlers
  const handleAddPost = (p: Post) => {
    setPosts([p, ...posts]);
    setSuccessMsg("Gönderi paylaşıldı.");
  };

  const handleAddListing = (l: Listing) => {
    if (l.category === 'secondHand') {
        setSecondHandListings([l, ...secondHandListings]);
    } else {
        setListings([l, ...listings]);
    }
    setSuccessMsg("İlan yayına alındı.");
  };

  const handleAddComplaint = (c: Complaint) => {
    setComplaints([c, ...complaints]);
    setSuccessMsg("Şikayet iletildi.");
  };

  const handleLogin = (u: User) => {
    setUser(u);
    setActiveTab('home');
  };

  const handleStoryNext = () => {
    if (!activeStory) return;
    const currentIndex = STORIES_DATA.findIndex(s => s.id === activeStory.id);
    if (currentIndex < STORIES_DATA.length - 1) {
      setActiveStory(STORIES_DATA[currentIndex + 1]);
    } else {
      setActiveStory(null);
    }
  };

  const handleStoryPrev = () => {
    if (!activeStory) return;
    const currentIndex = STORIES_DATA.findIndex(s => s.id === activeStory.id);
    if (currentIndex > 0) {
      setActiveStory(STORIES_DATA[currentIndex - 1]);
    } else {
      setActiveStory(null);
    }
  };

  const handleSendMessage = (text: string) => {
      if (!user || !activeChatUser) return;
      
      const newMessage: Message = {
          id: Date.now(),
          senderId: user.id,
          receiverId: activeChatUser.id,
          text: text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isRead: false
      };
      setMessages([...messages, newMessage]);
  };

  const startChat = (targetUser: User) => {
      setActiveChatUser(targetUser);
      setActiveTab('chat');
  };

  // Render Logic
  const renderContent = () => {
    if (successMsg) {
      return (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-8 animate-fadeIn">
          <CheckCircle size={80} className="text-green-500 mb-6" />
          <h2 className="text-2xl font-bold mb-2">Başarılı!</h2>
          <p className="text-center text-gray-500 mb-8">{successMsg}</p>
          <button 
            onClick={() => { setSuccessMsg(null); setActiveTab('home'); }} 
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
          >
            Devam Et
          </button>
        </div>
      );
    }

    switch (activeTab) {
      case 'auth':
        return <AuthView onLogin={handleLogin} />;
      case 'home':
        return (
          <HomeView 
            setActiveTab={setActiveTab} 
            onStoryClick={setActiveStory} 
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            businessData={GENERATED_BUSINESS_DATA}
          />
        );
      case 'listings': // Changed from 'estate'
        return <ListingsView 
            listings={listings} 
            secondHandListings={secondHandListings}
            onBack={() => setActiveTab('home')} 
        />;
      case 'estate': // Fallback for home quick links pointing here
        return <ListingsView 
            listings={listings} 
            secondHandListings={secondHandListings}
            onBack={() => setActiveTab('home')} 
        />;
      case 'guide':
        return <DirectoryView 
          businessData={GENERATED_BUSINESS_DATA} 
          onChatStart={startChat}
          onBack={() => setActiveTab('home')}
        />;
      case 'forum':
        return (
          <ForumView 
            posts={posts} 
            onStoryClick={setActiveStory} 
            onUserClick={(userName) => {
                const found = USERS.find(u => u.name === userName);
                if (found) setViewingUser(found);
            }} 
            viewingUser={viewingUser}
            setViewingUser={setViewingUser}
            onChatStart={startChat}
            onBack={() => setActiveTab('home')}
          />
        );
      case 'add':
        return (
          <AddContentView 
            user={user} 
            onAddPost={handleAddPost} 
            onAddListing={handleAddListing} 
            onAddComplaint={handleAddComplaint} 
            setActiveTab={setActiveTab} 
          />
        );
      case 'profile':
        return (
          <ProfileView 
            user={user} 
            onLogout={() => { setUser(null); setActiveTab('auth'); }} 
            onBack={() => setActiveTab('home')} 
            onMessagesClick={() => setActiveTab('messages')}
          />
        );
      case 'messages':
          if (!user) return null;
          return (
            <MessagesList 
                user={user} 
                messages={messages} 
                onChatSelect={(partner) => {
                    setActiveChatUser(partner);
                    setActiveTab('chat');
                }}
                onBack={() => setActiveTab('home')}
            />
          );
      case 'chat':
          if (!user || !activeChatUser) return null;
          return (
            <ChatDetail 
                currentUser={user} 
                chatPartner={activeChatUser} 
                messages={messages} 
                onSendMessage={handleSendMessage}
                onBack={() => setActiveTab('messages')}
            />
          );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans max-w-md mx-auto shadow-2xl relative overflow-hidden border-x border-gray-100 flex flex-col">
      {activeStory && (
        <StoryViewer 
          story={activeStory} 
          stories={STORIES_DATA}
          onClose={() => setActiveStory(null)} 
          onNext={handleStoryNext}
          onPrev={handleStoryPrev}
        />
      )}
      
      {/* Header: Show only on Home tab when not in a category sub-page */}
      {activeTab === 'home' && !viewingUser && !activeCategory && (
        <Header 
            user={user} 
            onProfileClick={() => setActiveTab(user ? 'profile' : 'auth')} 
            onMessagesClick={() => setActiveTab('messages')}
        />
      )}
      
      <div className="flex-1 bg-gray-50 pb-20 overflow-y-auto no-scrollbar">
        {renderContent()}
      </div>
      
      {/* Bottom Nav: Visible on main pages, categories, and public profiles */}
      {!['auth', 'add', 'chat', 'messages'].includes(activeTab) && (
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} onAddClick={() => setActiveTab('add')} />
      )}
    </div>
  );
}
