import { Settings, ChevronRight, Shield, Heart, Bell, HelpCircle, LogOut, Leaf, AlertCircle, ClipboardList } from 'lucide-react';

const menuItems = [
  { icon: Shield, title: '隐私与安全', color: 'text-blue-500', bg: 'bg-blue-50/50' },
  { icon: Heart, title: '收藏的话题', color: 'text-red-500', bg: 'bg-red-50/50' },
  { icon: Bell, title: '通知设置', color: 'text-yellow-500', bg: 'bg-yellow-50/50' },
  { icon: HelpCircle, title: '帮助与反馈', color: 'text-emerald-500', bg: 'bg-emerald-50/50' },
];

export default function Profile() {
  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-emerald-900 tracking-tight">我的</h1>
            <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Profile</p>
          </div>
        </div>
        <button className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <Settings size={20} />
        </button>
      </header>

      {/* User Info */}
      <div className="flex items-center gap-4 p-6 bg-emerald-600 rounded-[2.5rem] border border-emerald-500 shadow-xl shadow-emerald-900/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <img
          src="https://picsum.photos/seed/user/200/200"
          alt="User Avatar"
          className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg relative z-10"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 relative z-10">
          <h2 className="text-lg font-bold text-white tracking-tight">活力薄荷酱</h2>
          <p className="text-[10px] text-emerald-100/60 font-bold uppercase tracking-widest mt-0.5">Member since 2025</p>
        </div>
        <ChevronRight size={20} className="text-white/50" />
      </div>

      {/* Health Summary Grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '记录天数', value: '128' },
          { label: '抗炎积分', value: '2,450' },
          { label: '姐妹互助', value: '15' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
            <span className="text-lg font-bold text-emerald-900 tracking-tighter">{item.value}</span>
            <span className="text-[8px] text-emerald-800/40 font-bold uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Menu List */}
      <div className="flex flex-col gap-3">
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <h3 className="text-xs font-bold text-emerald-900/40 uppercase tracking-widest">健康档案</h3>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
                <AlertCircle size={20} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-emerald-900">我的过敏原</h4>
                <p className="text-[10px] text-emerald-800/40 font-medium">花粉、海鲜、青霉素</p>
              </div>
              <ChevronRight size={16} className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                <ClipboardList size={20} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-emerald-900">疾病历史档案</h4>
                <p className="text-[10px] text-emerald-800/40 font-medium">PCOS (2023), 慢性胃炎 (2024)</p>
              </div>
              <ChevronRight size={16} className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
            </div>
          </div>
        </div>

        {menuItems.map((item, idx) => (
          <div key={idx} className="bg-white/80 backdrop-blur-md border border-white/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:bg-white transition-all cursor-pointer group">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", item.bg)}>
              <item.icon size={20} className={item.color} />
            </div>
            <span className="flex-1 text-sm font-bold text-emerald-900/80">{item.title}</span>
            <ChevronRight size={16} className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <button className="mt-4 p-4 bg-red-50/50 backdrop-blur-md border border-red-100/50 text-red-500 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:bg-red-50 transition-all">
        <LogOut size={16} />
        退出登录
      </button>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
