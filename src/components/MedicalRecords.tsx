import { ChevronLeft, Upload, ChevronRight, Activity, Droplets, Pill, Apple, FileText, ClipboardList } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const traceData = [
  { time: '2025-06', iron: 12, zinc: 8, d: 21, ca: 1.65 },
  { time: '2025-12', iron: 14, zinc: 9, d: 28, ca: 2.2 },
  { time: '2026-03', iron: 11, zinc: 7, d: 25, ca: 2.1 },
];

const bloodData = [
  { time: '2025-06', wbc: 6, rbc: 4, hb: 120, plt: 210 },
  { time: '2025-12', wbc: 8, rbc: 4, hb: 115, plt: 200 },
  { time: '2026-03', wbc: 6.5, rbc: 4.2, hb: 130, plt: 220 },
];

export default function MedicalRecords({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-white">
      {/* Header */}
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 text-emerald-500 hover:bg-emerald-50 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">医疗档案</h1>
          <p className="text-sm text-gray-400 mt-1">病例报告 · 医嘱汇总 · 指标趋势</p>
        </div>
      </header>

      {/* Body Report Section */}
      <div className="bg-emerald-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-emerald-900/30 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/5 rounded-full -ml-24 -mb-24 blur-2xl"></div>
        
        <div className="relative z-10 space-y-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-black tracking-tighter">身体年度报告</h2>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em] mt-1">Annual Health Report</p>
            </div>
            <div className="px-3 py-1 bg-emerald-800/50 rounded-full border border-white/10 text-[10px] font-bold">2025-2026</div>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-emerald-50/90">
            <p>
              麦禾儿，你已经记录自己的身体信息与信号共计 
              <span className="text-3xl font-black text-white mx-1 align-middle">128</span> 
              天，
              <span className="text-3xl font-black text-white mx-1 align-middle">2025</span> 
              年共记录 
              <span className="text-3xl font-black text-white mx-1 align-middle">32</span> 
              天。
            </p>

            <div className="py-6 border-y border-white/10">
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mb-3">你的年度关键词</p>
              <p className="text-5xl font-black text-white tracking-tighter italic drop-shadow-lg">“爱你老己”</p>
            </div>

            <div className="space-y-4">
              <p className="font-bold text-emerald-400 flex items-center gap-2">
                <Activity size={16} /> 需要关注的不适部位：
              </p>
              <ul className="space-y-4 pl-2 border-l-2 border-emerald-800">
                <li className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <span className="font-bold text-white block mb-1">头部</span> 
                  （<span className="text-2xl font-black text-white mx-0.5">3</span>次，平均疼痛指数 
                  <span className="text-2xl font-black text-white mx-0.5">4.5</span>，诱因集中在寒冷天气，请注意保暖）
                </li>
                <li className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <span className="font-bold text-white block mb-1">胸部</span> 
                  （<span className="text-2xl font-black text-white mx-0.5">2</span>次，平均疼痛指数 
                  <span className="text-2xl font-black text-white mx-0.5">2</span>，诱因不明，请及时就医）
                </li>
                <li className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <span className="font-bold text-white block mb-1">髋部</span> 
                  （<span className="text-2xl font-black text-white mx-0.5">1</span>次，疼痛指数 
                  <span className="text-2xl font-black text-white mx-0.5">2</span>）
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400">
                <ClipboardList size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">医疗档案摘要</span>
              </div>
              <p className="text-xs leading-relaxed">
                今年已更新体检报告，你如常得关怀自己身体状况，已经改善了贫血。
                <span className="text-2xl font-black text-white mx-1 align-middle">3</span> 月 
                <span className="text-2xl font-black text-white mx-1 align-middle">20</span> 
                日初诊湿疹，
                <span className="text-2xl font-black text-white mx-1 align-middle">4</span> 
                月请及时到皮肤科复查。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
            <Upload size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-gray-900">上传病例报告</h3>
            <p className="text-[10px] text-gray-400">支持图片、PDF，自动识别关键指标</p>
          </div>
        </div>
        <button className="w-full py-4 border-2 border-dashed border-emerald-100 rounded-2xl text-emerald-500 text-sm font-medium flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
          <Plus size={18} /> 点击上传或拍照
        </button>
      </div>

      {/* Recent Reports */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <ClipboardList size={20} className="text-emerald-500" />
          <h3 className="font-bold text-gray-900">近期报告</h3>
        </div>
        {[
          { 
            title: '皮肤科复诊报告', 
            date: '2026-04-01', 
            tags: ['皮肤科', '复诊'], 
            desc: '湿疹区域明显缩小，炎症指数下降，建议继续保持控糖饮食。' 
          },
          { 
            title: '年度常规体检报告', 
            date: '2026-03-15', 
            tags: ['常规体检'], 
            desc: '血红蛋白130g/L（回升），铁蛋白15μg/L（偏低），建议持续补充铁剂。' 
          },
        ].map((report, idx) => (
          <div key={idx} className="flex items-center gap-4 p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100/50 group cursor-pointer hover:bg-emerald-50 transition-colors">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
              <FileText size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-sm font-bold text-gray-900 truncate">{report.title}</h4>
                <span className="text-[10px] text-gray-400 font-mono">{report.date}</span>
              </div>
              <div className="flex gap-2 mb-2">
                {report.tags.map(tag => (
                  <span key={tag} className="text-[9px] px-2 py-0.5 bg-white text-emerald-600 rounded-md border border-emerald-100 font-medium">{tag}</span>
                ))}
              </div>
              <p className="text-[10px] text-gray-500 line-clamp-1">{report.desc}</p>
            </div>
            <ChevronRight size={16} className="text-emerald-200 group-hover:text-emerald-500" />
          </div>
        ))}
      </div>

      {/* Medical Summary */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={20} className="text-emerald-500" />
          <h3 className="font-bold text-gray-900">医嘱汇总</h3>
        </div>
        {[
          { date: '2026-03-20', tag: '复诊', tagBg: 'bg-emerald-50', tagText: 'text-emerald-600', dept: '妇科 · 王医生', content: '经期延长需复查，建议补充铁剂' },
          { date: '2026-02-15', tag: '用药', tagBg: 'bg-green-50', tagText: 'text-green-600', dept: '皮肤科 · 李医生', content: '湿疹避免辛辣刺激，外用药每日2次' },
          { date: '2026-01-10', tag: '营养', tagBg: 'bg-yellow-50', tagText: 'text-yellow-600', dept: '内分泌 · 张医生', content: '维生素D偏低，每日补充2000IU' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col gap-2 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 relative group cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-mono">{item.date}</span>
                <span className={cn("text-[10px] px-2 py-0.5 rounded-md font-medium", item.tagBg, item.tagText)}>{item.tag}</span>
              </div>
              <ChevronRight size={14} className="text-gray-300 group-hover:text-emerald-500" />
            </div>
            <p className="text-xs font-bold text-gray-700">{item.dept}</p>
            <p className="text-xs text-gray-500 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>

      {/* Trace Elements Trends */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={20} className="text-emerald-500" />
          <h3 className="font-bold text-gray-900">微量元素趋势</h3>
        </div>
        <p className="text-[10px] text-gray-400 -mt-2">铁 · 锌 · 维D · 钙</p>
        
        <div className="grid grid-cols-2 gap-4">
          <MiniChart title="铁 (μmol/L)" data={traceData} dataKey="iron" color="#F87171" />
          <MiniChart title="锌 (μmol/L)" data={traceData} dataKey="zinc" color="#10B981" />
          <MiniChart title="维生素D (ng/ml)" data={traceData} dataKey="d" color="#F59E0B" />
          <MiniChart title="钙 (mmol/L)" data={traceData} dataKey="ca" color="#3B82F6" />
        </div>
      </div>

      {/* Blood Routine Trends */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={20} className="text-orange-500" />
          <h3 className="font-bold text-gray-900">血常规趋势</h3>
        </div>
        <p className="text-[10px] text-gray-400 -mt-2">白细胞 · 红细胞 · 血红蛋白 · 血小板</p>
        
        <div className="grid grid-cols-2 gap-4">
          <MiniChart title="白细胞 (×10⁹/L)" data={bloodData} dataKey="wbc" color="#F87171" />
          <MiniChart title="红细胞 (×10¹²/L)" data={bloodData} dataKey="rbc" color="#10B981" />
          <MiniChart title="血红蛋白 (g/L)" data={bloodData} dataKey="hb" color="#F59E0B" />
          <MiniChart title="血小板 (×10⁹/L)" data={bloodData} dataKey="plt" color="#3B82F6" />
        </div>

        <div className="mt-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <p className="text-[11px] text-emerald-600 leading-relaxed">
            📈 3月体检显示血红蛋白回升至130，贫血情况改善；白细胞降至6.5，炎症已得到有效控制。
          </p>
        </div>
      </div>
    </div>
  );
}

function MiniChart({ title, data, dataKey, color }: any) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-[10px] text-gray-400">{title}</h4>
      <div className="h-24 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ r: 3, fill: color }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-[8px] text-gray-300">
        <span>2025-06</span>
        <span>2026-03</span>
      </div>
    </div>
  );
}

function Plus({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
