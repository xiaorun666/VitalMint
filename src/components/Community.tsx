import { Search, MessageSquare, Heart, Share2, Plus, Filter, Leaf } from 'lucide-react';

const tags = [
  '全部', 'PCOS', '子宫内膜异位', '皮肤炎症', '抗炎饮食', '备孕心得', '经期调理', '情绪树洞'
];

const posts = [
  {
    id: 1,
    user: '小草莓',
    avatar: 'https://picsum.photos/seed/strawberry/100/100',
    tag: '抗炎饮食',
    content: '最近尝试了地中海饮食模式，午餐是希腊沙拉配橄榄油，感觉身体负担轻了很多。这种高纤维、高健康脂肪的饮食对缓解皮肤炎症真的有帮助！',
    likes: 142,
    comments: 56,
    time: '1小时前'
  },
  {
    id: 2,
    user: 'Minty',
    avatar: 'https://picsum.photos/seed/mint/100/100',
    tag: '地中海饮食',
    content: '今天尝试了鲜虾西瓜地中海沙拉！🍉🦐 咸鲜的虾仁配上清甜的西瓜和浓郁的费塔奶酪，口感层次超级丰富，而且低卡又抗炎，强烈推荐！',
    images: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000'],
    likes: 289,
    comments: 94,
    time: '4小时前'
  },
  {
    id: 3,
    user: '悦悦',
    avatar: 'https://picsum.photos/seed/yue/100/100',
    tag: '经期调理',
    content: '姐妹们，经期肚子疼得厉害，除了喝热水还有什么好办法吗？感觉这次特别难受。',
    likes: 64,
    comments: 120,
    time: '10小时前'
  }
];

export default function Community() {
  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-emerald-900 tracking-tight">姐妹说</h1>
            <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Community</p>
          </div>
        </div>
        <button className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <Filter size={20} />
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-800/40" size={18} />
        <input
          type="text"
          placeholder="搜索话题、经验、姐妹..."
          className="w-full bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl py-3 pl-12 pr-4 text-sm text-emerald-900 placeholder:text-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm"
        />
      </div>

      {/* Tags */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tags.map((tag, idx) => (
          <button
            key={idx}
            className={cn(
              "px-4 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap border transition-all uppercase tracking-wider",
              idx === 0
                ? "bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-900/20"
                : "bg-white/60 text-emerald-800/60 border-white/40 backdrop-blur-md hover:bg-white"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 flex flex-col gap-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-900">{post.user}</h4>
                  <p className="text-[9px] text-emerald-800/40 font-bold uppercase tracking-widest">{post.time}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded-lg border border-emerald-100/50 uppercase tracking-tighter">
                #{post.tag}
              </span>
            </div>
            <p className="text-xs text-emerald-900/80 leading-relaxed font-medium">
              {post.content}
            </p>
            
            {/* Post Images */}
            {post.images && post.images.length > 0 && (
              <div className={cn(
                "grid gap-2 mt-1 rounded-2xl overflow-hidden",
                post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"
              )}>
                {post.images.map((img, i) => (
                  <img 
                    key={i} 
                    src={img} 
                    alt="post" 
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer" 
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-6 pt-2 border-t border-emerald-50/50">
              <button className="flex items-center gap-1.5 text-emerald-800/40 hover:text-red-500 transition-colors">
                <Heart size={18} />
                <span className="text-[10px] font-bold">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1.5 text-emerald-800/40 hover:text-emerald-500 transition-colors">
                <MessageSquare size={18} />
                <span className="text-[10px] font-bold">{post.comments}</span>
              </button>
              <button className="flex items-center gap-1.5 text-emerald-800/40 hover:text-blue-500 transition-colors ml-auto">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-900/20 z-40 hover:scale-110 transition-transform active:scale-95">
        <Plus size={32} />
      </button>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
