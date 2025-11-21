import React, { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { Story } from '../types';

interface StoriesBarProps {
  stories: Story[];
  onStoryClick: (story: Story) => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({ stories, onStoryClick }) => (
  <div className="pt-4 overflow-x-auto no-scrollbar px-4">
     <div className="flex space-x-4">
        {stories.map(story => (
          <div key={story.id} onClick={() => onStoryClick(story)} className="flex flex-col items-center space-y-1 cursor-pointer active:scale-95 transition-transform shrink-0">
             <div className={`p-[3px] rounded-full ${story.isLive ? 'bg-gradient-to-tr from-rose-500 via-orange-500 to-yellow-500 animate-pulse' : 'bg-gradient-to-tr from-indigo-400 to-purple-500'}`}>
               <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden bg-gray-100">
                  <img src={story.img} className="w-full h-full object-cover" alt={story.name} />
               </div>
             </div>
             <span className="text-[10px] font-bold text-gray-600">{story.name}</span>
          </div>
        ))}
     </div>
  </div>
);

interface StoryViewerProps {
  story: Story;
  stories: Story[];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const StoryViewer: React.FC<StoryViewerProps> = ({ story, stories, onClose, onNext, onPrev }) => {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProgress(0); 
    const timer = setInterval(() => {
      setProgress(old => {
        if (old >= 100) { 
          onNext(); 
          return 0; 
        }
        return old + 1;
      });
    }, 50); 
    return () => clearInterval(timer);
  }, [story, onNext]);

  const handleSendMessage = () => {
    if (message.trim()) {
      alert(`Mesaj gönderildi: ${message}`);
      setMessage("");
      if(inputRef.current) inputRef.current.blur();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col animate-fadeIn">
      {/* Touch Zones */}
      <div className="absolute inset-y-0 left-0 w-1/3 z-10" onClick={onPrev}></div>
      <div className="absolute inset-y-0 right-0 w-1/3 z-10" onClick={onNext}></div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 flex space-x-1 p-2 z-20">
        {stories.map((s, i) => (
           <div key={i} className="h-1 bg-gray-500/50 flex-1 rounded-full overflow-hidden">
             <div 
                className="h-full bg-white transition-all duration-75 ease-linear" 
                style={{ width: s.id === story.id ? `${progress}%` : s.id < story.id ? '100%' : '0%' }}
             ></div>
           </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-4 left-0 right-0 p-4 flex justify-between items-center z-20">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src={story.userImg} alt="User" className="w-full h-full object-cover" />
          </div>
          <span className="text-white font-bold text-sm drop-shadow-md">{story.name}</span>
          <span className="text-gray-300 text-xs drop-shadow-md">10dk</span>
        </div>
        <button onClick={onClose} className="text-white z-30 p-2"><X size={24}/></button>
      </div>

      {/* Content */}
      <div className="flex-1 relative flex items-center justify-center bg-gray-900">
        <img src={story.img} className="w-full h-full object-cover" alt="Story" />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent pb-12 z-30">
           <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
              <input ref={inputRef} value={message} onChange={(e) => setMessage(e.target.value)} type="text" placeholder="Mesaj gönder..." className="bg-transparent border border-white/50 rounded-full px-4 py-2 text-white w-full outline-none focus:border-white backdrop-blur-sm" />
              <button onClick={handleSendMessage} className="p-2"><Send className="text-white w-8 h-8" /></button>
           </div>
        </div>
      </div>
    </div>
  );
};