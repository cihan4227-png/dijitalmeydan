
import React from 'react';
import { Share2, Heart, MessageCircle, Send, ArrowLeft, MessageSquare } from 'lucide-react';
import { Post, Story, User } from '../types';
import { StoriesBar } from './Stories';
import { STORIES_DATA } from '../constants';
import { MenuCard } from './PostCards';

interface ForumViewProps {
  posts: Post[];
  onStoryClick: (story: Story) => void;
  onUserClick: (userName: string) => void;
  viewingUser: User | null;
  setViewingUser: (user: User | null) => void;
  onChatStart: (user: User) => void;
  onBack: () => void;
}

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
             <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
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
       
       <div className="flex mt-4 space-x-6 text-sm">
          <div className="text-center"><span className="block font-bold text-gray-800">142</span><span className="text-gray-400 text-xs">Takipçi</span></div>
          <div className="text-center"><span className="block font-bold text-gray-800">85</span><span className="text-gray-400 text-xs">Takip</span></div>
          <div className="text-center"><span className="block font-bold text-gray-800">24</span><span className="text-gray-400 text-xs">Gönderi</span></div>
       </div>
    </div>

    <div className="p-4">
       <h3 className="font-bold text-gray-800 mb-3">Son Paylaşımlar</h3>
       <div className="grid grid-cols-3 gap-1">
          {[1,2,3,4,5,6].map(i => (
             <div key={i} className="aspect-square bg-gray-200 rounded-md overflow-hidden relative group">
                <img src={`https://picsum.photos/200/200?random=${i}`} className="w-full h-full object-cover" alt="Post"/>
             </div>
          ))}
       </div>
    </div>
  </div>
);

export const ForumView: React.FC<ForumViewProps> = ({ posts, onStoryClick, onUserClick, viewingUser, setViewingUser, onChatStart, onBack }) => {
  if (viewingUser) {
    return <PublicProfileView user={viewingUser} onBack={() => setViewingUser(null)} onChatStart={onChatStart} />;
  }

  return (
    <div className="pb-24 bg-gray-50 min-h-screen animate-fadeIn">
      <div className="bg-white p-4 border-b border-gray-200 sticky top-0 z-30 flex items-center shadow-sm">
        <button onClick={onBack} className="mr-3 p-2 hover:bg-gray-100 rounded-full text-gray-700">
            <ArrowLeft size={20}/>
        </button>
        <h2 className="text-lg font-bold text-gray-800">Köy Meydanı</h2>
      </div>

      <StoriesBar stories={STORIES_DATA} onStoryClick={onStoryClick} />

      <div className="p-4 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fadeIn">
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onUserClick(post.user)}>
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-sm font-bold">
                  {post.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900 hover:text-indigo-600 transition-colors">{post.user}</h4>
                  <span className="text-[10px] text-gray-500 font-medium">{post.time}</span>
                </div>
              </div>
              <button className="text-gray-400"><Share2 size={16} /></button>
            </div>
            
            <div className="px-3 pb-2">
              {/* Render Menu Template if it exists */}
              {post.templateType === 'menu' && post.menuData ? (
                  <div className="my-2">
                      <MenuCard data={post.menuData} restaurantName={post.user} />
                  </div>
              ) : (
                  <>
                    <p className="text-sm text-gray-800 mb-3 font-medium leading-relaxed">{post.content}</p>
                    {post.image && (
                        <div className="rounded-lg overflow-hidden h-64 mb-2 bg-gray-100">
                        <img src={post.image} alt="Post Content" className="w-full h-full object-cover" />
                        </div>
                    )}
                  </>
              )}
            </div>

            <div className="px-3 py-3 border-t border-gray-50 flex items-center justify-between text-gray-500 text-xs font-medium">
              <button className="flex items-center space-x-1 hover:text-red-500 group">
                <Heart size={18} className="group-active:scale-125 transition-transform" /> 
                <span>{post.likes} Beğeni</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-blue-500">
                <MessageCircle size={18} /> <span>{post.comments} Yorum</span>
              </button>
              <button className="flex items-center space-x-1">
                <Send size={18} /> <span>Gönder</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
