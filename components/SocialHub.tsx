import React, { useState } from 'react';
import { SocialTrend, SocialPost } from '../types';
import { Share2, TrendingUp, MessageCircle, Heart, Repeat, Globe, Send, RefreshCw, BarChart2, Hash } from 'lucide-react';

const MOCK_TRENDS: SocialTrend[] = [
  { id: 't-1', topic: '#InfrastructureBill', volume: '1.2M', sentiment: 'positive', velocity: 'rising' },
  { id: 't-2', topic: 'Bear Market', volume: '850K', sentiment: 'negative', velocity: 'stable' },
  { id: 't-3', topic: 'Tech Rally', volume: '500K', sentiment: 'positive', velocity: 'rising' },
  { id: 't-4', topic: 'Gas Prices', volume: '2.1M', sentiment: 'negative', velocity: 'falling' },
  { id: 't-5', topic: 'Convenience Store Bear', volume: '4.5M', sentiment: 'positive', velocity: 'rising' },
];

const MOCK_POSTS: SocialPost[] = [
  { 
    id: 'p-1', 
    platform: 'TWITTER', 
    content: 'BREAKING: Senate passes Infrastructure Bill 67-33. A historic moment for bipartisan cooperation? Full analysis at 6pm. #Politics #Senate', 
    status: 'posted', 
    engagement: { likes: 1205, shares: 450, comments: 89 } 
  },
  { 
    id: 'p-2', 
    platform: 'TIKTOK', 
    content: '[VIDEO SCRIPT]: Tech stocks are going to the moon 🚀 NVIDIA up 12% today. Are you buying or selling? 👇', 
    status: 'scheduled', 
    scheduledTime: '18:30' 
  },
  { 
    id: 'p-3', 
    platform: 'WEB', 
    content: 'HEADLINE: 5 Things You Need to Know About the New Emissions Targets.', 
    status: 'draft' 
  }
];

const SocialHub: React.FC = () => {
  const [trends, setTrends] = useState(MOCK_TRENDS);
  const [posts, setPosts] = useState(MOCK_POSTS);

  const getPlatformColor = (p: string) => {
    switch(p) {
      case 'TWITTER': return 'text-sky-400 border-sky-900 bg-sky-900/10';
      case 'TIKTOK': return 'text-pink-400 border-pink-900 bg-pink-900/10';
      case 'INSTAGRAM': return 'text-purple-400 border-purple-900 bg-purple-900/10';
      default: return 'text-slate-400 border-slate-800 bg-slate-900';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <header className="mb-6 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight flex items-center gap-2">
              <Share2 className="text-purple-500" size={24} />
              Digital Command Center
           </h1>
           <p className="text-slate-500 text-sm font-mono uppercase tracking-wider">
              ENGAGEMENT RATE: <span className="text-green-400 font-bold">4.8%</span> | ACTIVE USERS: <span className="text-white">842K</span>
           </p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-900 border border-slate-700 text-slate-300 text-xs font-bold uppercase rounded hover:text-white transition-colors flex items-center gap-2">
               <RefreshCw size={14} /> Refresh Feeds
            </button>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        
        {/* LEFT: TREND MONITOR */}
        <div className="w-1/4 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <TrendingUp size={14} /> Real-Time Trends
              </span>
           </div>
           <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {trends.map(trend => (
                <div key={trend.id} className="p-3 bg-slate-950 border border-slate-800 rounded hover:border-slate-600 transition-colors">
                   <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-slate-200">{trend.topic}</h4>
                      {trend.velocity === 'rising' && <TrendingUp size={14} className="text-green-500" />}
                      {trend.velocity === 'falling' && <TrendingUp size={14} className="text-red-500 rotate-180" />}
                   </div>
                   <div className="flex justify-between items-center text-xs text-slate-500 font-mono mt-2">
                      <span>VOL: {trend.volume}</span>
                      <span className={`px-1.5 py-0.5 rounded uppercase text-[9px] ${
                        trend.sentiment === 'positive' ? 'bg-green-900/20 text-green-400' :
                        trend.sentiment === 'negative' ? 'bg-red-900/20 text-red-400' :
                        'bg-slate-800 text-slate-400'
                      }`}>{trend.sentiment}</span>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* MIDDLE: PUBLISHING DESK */}
        <div className="w-2/4 flex flex-col bg-black border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <Send size={14} /> Multi-Platform Publisher
              </span>
           </div>
           
           <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {/* Composer */}
              <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 mb-6">
                 <textarea 
                    className="w-full bg-transparent text-white text-sm focus:outline-none resize-none h-20 placeholder-slate-600"
                    placeholder="Draft a new update or ask Agent 23 to generate one..."
                 />
                 <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-800">
                    <div className="flex gap-2">
                       <button className="p-1.5 rounded hover:bg-slate-800 text-slate-400"><Hash size={14} /></button>
                       <button className="p-1.5 rounded hover:bg-slate-800 text-slate-400"><Globe size={14} /></button>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded flex items-center gap-2">
                       Queue Post
                    </button>
                 </div>
              </div>

              {/* Feed */}
              {posts.map(post => (
                 <div key={post.id} className="bg-slate-900 border border-slate-800 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                       <span className={`text-[10px] font-bold px-2 py-1 rounded border uppercase ${getPlatformColor(post.platform)}`}>
                          {post.platform}
                       </span>
                       <span className={`text-[10px] uppercase font-mono ${
                          post.status === 'posted' ? 'text-green-500' :
                          post.status === 'scheduled' ? 'text-amber-500' : 'text-slate-500'
                       }`}>
                          {post.status} {post.scheduledTime && `@ ${post.scheduledTime}`}
                       </span>
                    </div>
                    <p className="text-sm text-slate-200 mb-4 font-light leading-relaxed">
                       {post.content}
                    </p>
                    {post.engagement && (
                       <div className="flex gap-4 border-t border-slate-800 pt-3">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                             <Heart size={12} /> {post.engagement.likes}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                             <Repeat size={12} /> {post.engagement.shares}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                             <MessageCircle size={12} /> {post.engagement.comments}
                          </div>
                       </div>
                    )}
                    {post.status !== 'posted' && (
                       <div className="flex gap-2 mt-2">
                          <button className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded transition-colors">Edit</button>
                          <button className="flex-1 py-1.5 bg-green-900/30 hover:bg-green-900/50 text-green-400 border border-green-900 text-xs rounded transition-colors">Approve</button>
                       </div>
                    )}
                 </div>
              ))}
           </div>
        </div>

        {/* RIGHT: ANALYTICS */}
        <div className="w-1/4 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <BarChart2 size={14} /> Performance
              </span>
           </div>
           <div className="flex-1 p-4 space-y-6">
              <div>
                 <h4 className="text-[10px] font-mono text-slate-500 uppercase mb-2">Total Impressions (24h)</h4>
                 <div className="text-3xl font-bold text-white mb-1">2.4M</div>
                 <div className="text-xs text-green-400 flex items-center gap-1">
                    <TrendingUp size={12} /> +12.5% vs avg
                 </div>
              </div>
              
              <div>
                 <h4 className="text-[10px] font-mono text-slate-500 uppercase mb-2">Audience Sentiment</h4>
                 <div className="h-4 w-full bg-slate-800 rounded-full flex overflow-hidden">
                    <div className="w-[65%] bg-green-500 h-full"></div>
                    <div className="w-[15%] bg-slate-500 h-full"></div>
                    <div className="w-[20%] bg-red-500 h-full"></div>
                 </div>
                 <div className="flex justify-between mt-1 text-[9px] text-slate-400 font-mono">
                    <span>POS 65%</span>
                    <span>NEG 20%</span>
                 </div>
              </div>

              <div className="p-3 bg-slate-950 rounded border border-slate-800">
                 <h4 className="text-[10px] font-mono text-blue-400 uppercase mb-2">Top Performing Asset</h4>
                 <div className="aspect-video bg-slate-900 rounded mb-2 flex items-center justify-center text-slate-700">
                    <Globe size={24} />
                 </div>
                 <div className="text-xs text-slate-300 truncate">Video: Bear in Store (Raw)</div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default SocialHub;