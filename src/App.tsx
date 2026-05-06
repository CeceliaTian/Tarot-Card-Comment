/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share, 
  MapPin, 
  Heart, 
  MessageCircle, 
  Star, 
  Send, 
  Smile, 
  AtSign, 
  Plus,
  Sparkles,
  X,
  RefreshCw,
  Battery,
  Wifi,
  Signal,
  Camera,
  Image as ImageIcon,
  BarChart2,
  LayoutGrid
} from 'lucide-react';
import { drawTarot, TarotCard } from './tarotService';

// --- Components ---

const TarotCardVisual = ({ card, size = 'md', showBack = false }: { card?: TarotCard, size?: 'sm' | 'md' | 'lg', showBack?: boolean }) => {
  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div className={`relative rounded-xl overflow-hidden border-2 border-amber-200/50 shadow-xl transition-transform duration-500 ${card?.isReversed ? 'rotate-180' : ''} ${isSmall ? 'w-12 h-20' : isLarge ? 'w-40 h-64' : 'w-24 h-40'}`}>
      {/* Card Background with mystical pattern */}
      <div className="absolute inset-0 bg-[#1a1a2e] flex flex-col items-center justify-center p-2">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #fcd34d 0%, transparent 70%)' }} />
        
        {showBack ? (
          <div className="w-full h-full border border-amber-500/30 rounded-lg flex items-center justify-center bg-[#16213e]">
            <div className="w-4/5 h-4/5 border border-amber-500/20 rounded flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center opacity-40">
                <div className="w-full h-px bg-amber-500/30 rotate-45" />
                <div className="w-full h-px bg-amber-500/30 -rotate-45" />
              </div>
              <Sparkles className="w-8 h-8 text-amber-400/60" />
            </div>
          </div>
        ) : (
          <div className="w-full h-full border border-amber-500/40 rounded-lg flex flex-col items-center justify-between py-4 bg-[#16213e] relative">
            <div className="text-[10px] text-amber-200/60 font-serif uppercase tracking-widest">Tarot</div>
            <div className={`flex flex-col items-center gap-2 ${isLarge ? 'scale-125' : ''}`}>
              <span className="text-4xl drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">{card?.image}</span>
            </div>
            <div className="text-[10px] text-amber-200/60 font-serif uppercase tracking-widest">Soul</div>
            
            {/* Decorative corners */}
            <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-amber-500/40" />
            <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-amber-500/40" />
            <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-amber-500/40" />
            <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-amber-500/40" />
          </div>
        )}
      </div>
    </div>
  );
};

// --- Types ---
interface Post {
  id: string;
  user: string;
  avatar: string;
  content: string;
  type: 'help' | 'greasy';
  images?: string[];
  tags: string[];
  likes: number;
  comments: number;
  time: string;
  location: string;
}

interface Comment {
  id: string;
  user: string;
  avatar: string;
  content: string;
  time: string;
  location: string;
  likes: number;
  tarotCard?: TarotCard;
  replies?: Comment[];
}

// --- Mock Data ---
const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    user: '林雾',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LinWu',
    content: '最近感觉状态很迷茫，尤其是这段感情，总觉得对方在刻意隐瞒什么。虽然表面上还是风平浪静，但女人的直觉真的准到可怕……我该怎么办？要不要当面问清楚？不想再这么自我消耗下去了。',
    type: 'help',
    tags: ['情感树洞', '直觉', '碎碎念'],
    likes: 135,
    comments: 60,
    time: '13小时前',
    location: '上海'
  },
  {
    id: 'p2',
    user: '自我感动的阿强',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    content: '今天又帅出了新高度，镜子里的我真是无可挑剔。😎 感觉走在广场上回头率百分百，这种与生俱来的魅力确实有点超负荷了。✨',
    type: 'greasy',
    images: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop'],
    tags: ['魅力时刻', '颜值天花板', '自信'],
    likes: 23,
    comments: 12,
    time: '2小时前',
    location: '上海'
  },
  {
    id: 'p3',
    user: '久清欢',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joy',
    content: '今天被主管气到手抖，辛辛苦苦改了三版的方案，最后他居然说还是第一版好。这种职场PUA真实存在吗？真的好想裸辞啊，但是房租和猫粮又不允许我任性。😭',
    type: 'help',
    images: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=400&auto=format&fit=crop'
    ],
    tags: ['打工人日常', '职场吐槽', '生活不易'],
    likes: 88,
    comments: 24,
    time: '5小时前',
    location: '上海'
  }
];

const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'c1',
    user: '小月亮 🌙',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Moon',
    content: '抱抱楼主，我也经历过这种时期，有时候直觉真的很准。',
    time: '1小时前',
    location: '江苏',
    likes: 12,
  },
  {
    id: 'c2',
    user: '星际漫游者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Star',
    content: '刚抽了一张牌，感觉你要注意沟通了，不要总是冷战。',
    time: '30分钟前',
    location: '广东',
    likes: 8,
    tarotCard: {
      name: "魔术师",
      interpretation: "你拥有掌控局面的力量",
      kindInterpretation: "你有无限潜能，只要行动起来，一切都会迎刃而解。",
      meanInterpretation: "只会耍点小聪明可成不了气候，别再沉溺于虚假的自我表现了。",
      isReversed: false,
      image: "🪄",
      keywords: ["创造力", "行动", "力量"]
    }
  }
];

export default function App() {
  const [view, setView] = useState<'feed' | 'detail'>('feed');
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [inputText, setInputText] = useState('');
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [isInteractionOpen, setIsInteractionOpen] = useState(false);
  const [selectedTarot, setSelectedTarot] = useState<TarotCard | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showTarotResult, setShowTarotResult] = useState(false);
  const [drawingStep, setDrawingStep] = useState<'shuffle' | 'pick' | 'reveal'>('shuffle');
  const [drawCount, setDrawCount] = useState(0);
  const [viewingCard, setViewingCard] = useState<TarotCard | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenPost = (post: Post) => {
    setCurrentPost(post);
    setView('detail');
    setComments(INITIAL_COMMENTS);
    setSelectedTarot(null);
  };

  const handleSend = () => {
    if (!inputText && !selectedTarot) return;
    
    const newComment: Comment = {
      id: Date.now().toString(),
      user: '我',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
      content: inputText,
      time: '刚刚',
      location: '上海',
      likes: 0,
      tarotCard: selectedTarot || undefined,
    };

    setComments([newComment, ...comments]);
    setInputText('');
    setSelectedTarot(null);
    setIsKeyboardOpen(false);
    setIsInteractionOpen(false);
  };

  const startDrawProcess = () => {
    if (drawCount >= 2 && !selectedTarot) return;
    setIsDrawing(true);
    setDrawingStep('shuffle');
    setTimeout(() => setDrawingStep('pick'), 1500);
  };

  const handlePickCard = () => {
    setDrawingStep('reveal');
    const tone = currentPost?.type === 'greasy' ? 'mean' : 'kind';
    const card = drawTarot(tone);
    setSelectedTarot(card);
    setDrawCount(prev => prev + 1);
    setTimeout(() => {
      setIsDrawing(false);
      setShowTarotResult(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 overflow-hidden">
      {/* Scaling Wrapper for Desktop View */}
      <div className="scale-[0.7] lg:scale-[0.75] xl:scale-[0.8] origin-center transition-transform duration-500">
        
        {/* iPhone 17 Pro Max Style Frame */}
        <div className="relative w-[393px] h-[852px] bg-white rounded-[55px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-[8px] border-gray-900 overflow-hidden flex flex-col">
          
          {/* Status Bar */}
          <div className="h-12 flex items-center justify-between px-8 pt-2 z-30">
            <span className="text-sm font-bold">10:34</span>
            {/* Dynamic Island */}
            <div className="absolute left-1/2 -translate-x-1/2 top-3 w-28 h-7 bg-black rounded-full flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-gray-800 absolute right-4" />
            </div>
            <div className="flex items-center gap-1.5">
              <Signal className="w-4 h-4" />
              <Wifi className="w-4 h-4" />
              <Battery className="w-5 h-5 flex items-center justify-center">
                <span className="text-[8px] font-bold">98</span>
              </Battery>
            </div>
          </div>

          {view === 'feed' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Feed Header */}
              <header className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
                <div className="w-8 h-8 rounded-full border-2 border-gray-100 p-0.5 overflow-hidden">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Me" alt="me" className="w-full h-full bg-gray-200" />
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-gray-400 text-sm font-medium">关注</span>
                  <span className="text-black text-lg font-bold border-b-2 border-cyan-400 pb-1">推荐</span>
                  <span className="text-gray-400 text-sm font-medium">上海</span>
                </div>
                <div className="flex items-center gap-4">
                  <Send className="w-6 h-6 text-gray-700" />
                  <LayoutGrid className="w-6 h-6 text-gray-700" />
                </div>
              </header>

              {/* Feed Scroll */}
              <main className="flex-1 overflow-y-auto scrollbar-hide">
                {MOCK_POSTS.map(post => (
                  <div 
                    key={post.id} 
                    onClick={() => handleOpenPost(post)}
                    className="p-4 border-b border-gray-50 active:bg-gray-50 transition-colors"
                  >
                    <div className="flex gap-3">
                      <img src={post.avatar} className="w-10 h-10 rounded-full bg-gray-100" alt="avatar" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-bold text-sm">{post.user}</div>
                            <div className="text-[10px] text-gray-400">你们的距离小于{Math.floor(Math.random() * 20 + 5)}km</div>
                          </div>
                          <button className="px-5 py-1.5 rounded-full border border-gray-100 text-xs font-bold">关注</button>
                        </div>
                        <p className="mt-3 text-[15px] leading-relaxed line-clamp-3">{post.content}</p>
                        
                        {post.images && post.images.length > 0 && (
                          <div className={`mt-3 grid gap-1.5 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                            {post.images.map((img, i) => (
                              <img 
                                key={i} 
                                src={img} 
                                className="w-full aspect-square object-cover rounded-xl border border-gray-100" 
                                alt="post" 
                              />
                            ))}
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap gap-2">
                          {post.tags.map(tag => (
                            <span key={tag} className="text-cyan-500 text-xs"># {tag}</span>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between text-gray-400">
                          <span className="text-[11px] flex items-center gap-1 text-cyan-500">
                            <MapPin className="w-3 h-3" /> 上海市 {'>'}
                          </span>
                          <div className="flex items-center gap-6">
                             <div className="flex items-center gap-1.5">
                               <Heart className="w-4 h-4" />
                               <span className="text-xs">{post.likes}</span>
                             </div>
                             <div className="flex items-center gap-1.5">
                               <MessageCircle className="w-4 h-4" />
                               <span className="text-xs">{post.comments}</span>
                             </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </main>

              {/* Tab Bar */}
              <nav className="h-16 border-t border-gray-100 flex items-center justify-around px-2 relative bg-white/80 backdrop-blur-md">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-black border-b-2 border-cyan-400">星球</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium text-gray-400">广场</span>
                </div>
                <div className="flex flex-col items-center gap-1 relative">
                   <div className="w-12 h-12 bg-cyan-400 rounded-2xl flex items-center justify-center -mt-8 shadow-lg shadow-cyan-100">
                     <Plus className="w-8 h-8 text-white" />
                   </div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium text-gray-400">聊天</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium text-gray-400">我</span>
                </div>
              </nav>
            </div>
          ) : (
            currentPost && (
              <div className="flex-1 flex flex-col overflow-hidden relative">
                {/* Detail Header */}
                <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white z-10">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setView('feed')}>
                      <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <div className="flex items-center gap-2">
                      <img src={currentPost.avatar} alt="Avatar" className="w-8 h-8 rounded-full bg-gray-200" />
                      <span className="font-bold text-sm">{currentPost.user}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="px-4 py-1 rounded-full border border-cyan-400 text-cyan-500 text-xs font-medium">关注</button>
                    <Share className="w-5 h-5 text-gray-700" />
                  </div>
                </header>

                {/* Detail Content */}
                <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
                  <section className="px-4 py-4 space-y-4">
                    {currentPost.images && currentPost.images.length > 0 && (
                      <div className={`grid gap-2 ${currentPost.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {currentPost.images.map((img, i) => (
                           <img key={i} src={img} className="w-full rounded-2xl border border-gray-50" alt="post" />
                        ))}
                      </div>
                    )}
                    <p className="text-[15px] leading-relaxed text-gray-800 whitespace-pre-wrap">{currentPost.content}</p>
                    <div className="flex flex-wrap gap-2 text-cyan-500 text-[15px]">
                      {currentPost.tags.map(tag => (
                        <span key={tag}># {tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-gray-400 text-[11px]">
                      <span>编辑于{currentPost.time} {currentPost.location}</span>
                      <div className="flex gap-4">
                        <Heart className="w-4 h-4" />
                        <Share className="w-4 h-4" />
                      </div>
                    </div>
                  </section>

                  {/* Comments */}
                  <section className="px-4 py-4 border-t border-gray-50 flex items-center justify-between">
                    <h2 className="font-bold text-base">全部评论</h2>
                  </section>

                  <section className="px-4 space-y-6">
                    {comments.map((comment) => (
                      <div key={comment.id} className="space-y-3">
                        <div className="flex gap-3">
                          <img src={comment.avatar} alt="Avatar" className="w-10 h-10 rounded-full bg-gray-100" />
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-500 text-sm">{comment.user}</span>
                              <Heart className="w-4 h-4 text-gray-300" />
                            </div>
                            
                            {comment.tarotCard && (
                              <button 
                                onClick={() => setViewingCard(comment.tarotCard!)}
                                className="my-1.5 p-2 bg-indigo-50/60 rounded-lg border border-indigo-100/50 flex items-center gap-2 active:scale-[0.98] transition-transform text-left w-fit max-w-full"
                              >
                                <div className="scale-50 origin-left -mr-6 -my-4">
                                  <TarotCardVisual card={comment.tarotCard} size="sm" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-bold text-indigo-600 whitespace-nowrap">{comment.tarotCard.name}</span>
                                    <span className="text-[10px] text-indigo-300">|</span>
                                    <span className="text-[10px] text-indigo-400 truncate italic">「{comment.tarotCard.interpretation}」</span>
                                  </div>
                                </div>
                              </button>
                            )}

                            <p className="text-[15px] text-gray-800">{comment.content}</p>
                            <div className="flex items-center gap-3 text-[11px] text-gray-400">
                              <span>{comment.time}</span>
                              <span>{comment.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </section>
                </main>

                {/* Input Bar */}
                <div className={`absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 transition-all duration-300 z-20 ${isKeyboardOpen ? 'pb-0' : 'pb-8'}`}>
                  {selectedTarot && !isKeyboardOpen && !isInteractionOpen && (
                    <div className="px-4 py-2 bg-indigo-50 border-t border-indigo-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="scale-50 origin-left -mr-6">
                          <TarotCardVisual card={selectedTarot} size="sm" />
                        </div>
                        <span className="text-xs font-bold text-indigo-600 truncate max-w-[200px]">{selectedTarot.name}: {selectedTarot.interpretation}</span>
                      </div>
                      <X className="w-4 h-4 text-indigo-300" onClick={() => setSelectedTarot(null)} />
                    </div>
                  )}

                  <div className="px-4 py-2 flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2">
                      <span className="text-gray-400">🖊️</span>
                      <input 
                        ref={inputRef}
                        type="text" 
                        placeholder="说点什么..." 
                        className="flex-1 bg-transparent text-sm outline-none"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onFocus={() => setIsKeyboardOpen(true)}
                      />
                      <div className="w-6 h-6 bg-[#ebf0ff] rounded-full flex items-center justify-center border border-[#d6e0ff]">
                        <Sparkles className="w-3.5 h-3.5 text-[#6b8cff]" />
                      </div>
                    </div>
                    
                    {!isKeyboardOpen ? (
                      <div className="flex items-center gap-4 text-gray-700">
                        <div className="flex flex-col items-center">
                          <Heart className="w-6 h-6" />
                          <span className="text-[10px] mt-0.5">{currentPost.likes}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Star className="w-6 h-6" />
                          <span className="text-[10px] mt-0.5">收藏</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <MessageCircle className="w-6 h-6" />
                          <span className="text-[10px] mt-0.5">{currentPost.comments}</span>
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={handleSend}
                        className={`p-2 rounded-full ${inputText || selectedTarot ? 'bg-cyan-500 text-white' : 'bg-gray-200 text-gray-400'}`}
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {isKeyboardOpen && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="bg-gray-50 overflow-hidden"
                      >
                        <div className="px-4 py-3 flex items-center justify-between border-y border-gray-100 bg-white">
                          <div className="flex items-center gap-6">
                            <Camera className="w-5 h-5 text-gray-400" />
                            <AtSign className="w-5 h-5 text-gray-400" />
                            <Smile className="w-5 h-5 text-gray-400" />
                            <ImageIcon className="w-5 h-5 text-gray-400" />
                            <button onClick={() => setIsInteractionOpen(!isInteractionOpen)}>
                              <Plus className={`w-5 h-5 transition-transform ${isInteractionOpen ? 'rotate-45 text-cyan-500' : 'text-gray-400'}`} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="min-h-[220px] bg-white">
                          {isInteractionOpen ? (
                            <div className="p-6 grid grid-cols-4 gap-y-8">
                              <div className="flex flex-col items-center gap-2">
                                <div className="w-14 h-14 bg-[#f0f7ff] rounded-2xl flex items-center justify-center text-[#2b88ff] shadow-sm border border-[#e1efff]">
                                  <BarChart2 className="w-7 h-7" />
                                </div>
                                <span className="text-[11px] text-gray-700 font-medium">投票</span>
                              </div>
                              <div className="flex flex-col items-center gap-2">
                                <div className="w-14 h-14 bg-[#fff9eb] rounded-2xl flex items-center justify-center text-[#ffbf00] shadow-sm border border-[#fff1d1]">
                                  <Star className="w-7 h-7 fill-[#ffbf00]" />
                                </div>
                                <span className="text-[11px] text-gray-700 font-medium">评分器</span>
                              </div>
                              <button 
                                onClick={startDrawProcess}
                                disabled={drawCount >= 2 && !selectedTarot}
                                className="flex flex-col items-center gap-2 group"
                              >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md border transition-all ${drawCount >= 2 && !selectedTarot ? 'bg-gray-200 border-gray-300 opacity-50' : 'bg-gradient-to-tr from-[#7c3aed] to-[#a855f7] border-[#8b5cf6] group-active:scale-95'}`}>
                                  <Sparkles className="w-7 h-7" />
                                </div>
                                <span className="text-[11px] text-gray-700 font-medium">抽塔罗</span>
                                {drawCount < 2 && (
                                   <span className="text-[9px] text-purple-400 font-bold -mt-1">余{2 - drawCount}次</span>
                                )}
                              </button>
                            </div>
                          ) : (
                            <div className="p-4 flex flex-col gap-4">
                              {selectedTarot && (
                                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex items-center gap-4">
                                  <TarotCardVisual card={selectedTarot} size="sm" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-bold text-indigo-600 truncate">{selectedTarot.name}</div>
                                    <div className="text-[11px] text-indigo-400 mt-0.5 line-clamp-2 italic">「{selectedTarot.interpretation}」</div>
                                  </div>
                                  <X className="w-4 h-4 text-indigo-300" onClick={() => setSelectedTarot(null)} />
                                </div>
                              )}
                              <div className="grid grid-cols-7 gap-4">
                                {['😳', '😭', '😁', '🤣', '😲', '🐶', '🥵', '🤔', '🙄', '😴', '🤤', '😎', '🤡', '👻', '🙏', '✨', '🔥', '💖', '👀', '🤐', '👋'].map(emoji => (
                                  <button key={emoji} className="text-2xl hover:scale-110 transition-transform p-1">{emoji}</button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full z-30" />
              </div>
            )
          )}

          {/* Tarot Drawing Animation Overlay */}
          <AnimatePresence>
            {isDrawing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a1a]/90 backdrop-blur-md rounded-[47px] p-8"
              >
                <div className="text-center space-y-12 w-full">
                  <h3 className="text-amber-200 text-xl font-serif tracking-[0.2em] opacity-80">
                    {drawingStep === 'shuffle' ? '正在洗牌...' : '请选择一张牌'}
                  </h3>

                  <div className="relative h-64 w-full flex items-center justify-center">
                    {drawingStep === 'shuffle' ? (
                      <div className="relative">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ 
                              x: [0, (i - 3) * 40, 0],
                              rotate: [0, (i - 3) * 10, 0],
                              scale: [1, 1.05, 1]
                            }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                            className="absolute top-0 left-1/2 -translate-x-1/2"
                          >
                            <TarotCardVisual showBack />
                          </motion.div>
                        ))}
                      </div>
                    ) : drawingStep === 'pick' ? (
                      <div className="flex -space-x-12">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -20, scale: 1.1, zIndex: 10 }}
                            onClick={handlePickCard}
                            className="cursor-pointer"
                          >
                            <TarotCardVisual showBack />
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.5, rotateY: 180 }}
                        animate={{ scale: 1.2, rotateY: 0 }}
                        transition={{ duration: 0.8 }}
                      >
                        <TarotCardVisual card={selectedTarot!} size="lg" />
                      </motion.div>
                    )}
                  </div>

                  <motion.div 
                    animate={{ opacity: [0.3, 0.7, 0.3] }} 
                    transition={{ duration: 2, repeat: Infinity }} 
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="w-px h-12 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />
                    <Sparkles className="w-5 h-5 text-amber-200/40" />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tarot Result Modal */}
          <AnimatePresence>
            {(showTarotResult || viewingCard) && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-6 rounded-[47px]"
              >
                <motion.div 
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="bg-[#1a1a2e] rounded-3xl w-full max-w-xs overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-amber-500/20"
                >
                  <div className="bg-gradient-to-b from-[#16213e] to-[#1a1a2e] p-8 flex flex-col items-center gap-6 relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                    
                    <div className="text-amber-200/40 text-[10px] uppercase tracking-[0.3em] font-serif">
                      {viewingCard ? '查看牌意' : '抽卡结果'}
                    </div>
                    
                    <motion.div 
                      initial={{ rotateY: 180 }}
                      animate={{ rotateY: 0 }}
                      transition={{ duration: 0.8, type: "spring" }}
                    >
                      <TarotCardVisual card={(viewingCard || selectedTarot)!} size="lg" />
                    </motion.div>

                    <div className="text-center space-y-3">
                      <h3 className="text-amber-200 text-2xl font-serif tracking-widest">{(viewingCard || selectedTarot)!.name}</h3>
                      <div className="flex gap-2 justify-center">
                        {(viewingCard || selectedTarot)!.keywords.map(kw => (
                          <span key={kw} className="text-[10px] px-2 py-0.5 rounded-full border border-amber-500/30 text-amber-400/70">{kw}</span>
                        ))}
                      </div>
                      <p className="text-amber-100/80 text-sm italic mt-4 leading-relaxed">「{(viewingCard || selectedTarot)!.interpretation}」</p>
                    </div>
                  </div>

                  <div className="p-6 space-y-3 bg-[#16213e]/50 text-center">
                    {!viewingCard ? (
                      <>
                        <button 
                          onClick={() => {
                            setShowTarotResult(false);
                            setIsKeyboardOpen(true);
                            setIsInteractionOpen(false); // Back to emojis
                            setTimeout(() => inputRef.current?.focus(), 100);
                          }}
                          className="w-full py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-900/20"
                        >
                          收下牌意并评论
                        </button>
                        <div className="text-[10px] text-amber-200/30 italic">今日免费抽取次数 2 次</div>
                      </>
                    ) : (
                      <button 
                        onClick={() => setViewingCard(null)}
                        className="w-full py-3 bg-white/5 text-amber-200 rounded-xl font-bold border border-white/10"
                      >
                        我知道了
                      </button>
                    )}
                    {!viewingCard && <button onClick={() => setShowTarotResult(false)} className="w-full py-2 text-gray-500 text-sm">取消</button>}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
