import { useState } from 'react';
import { ChevronRight, ClipboardList, Utensils, Moon, Zap, Droplets, Smile, Pill, Ruler, Plus, Leaf, Activity, User, PlusCircle } from 'lucide-react';
import MedicalRecords from './MedicalRecords';
import SymptomEntry from './SymptomEntry';
import BodyDiscomfortEntry from './BodyDiscomfortEntry';
import DietEntry from './DietEntry';

const recordCards = [
  { id: 'period', icon: Droplets, title: '经期', desc: '标记经期状态和症状', color: 'text-emerald-500', bg: 'bg-emerald-50/50', value: null, valueColor: '' },
  { id: 'medication', icon: Pill, title: '用药', desc: '记录用药情况和剂量', color: 'text-emerald-600', bg: 'bg-emerald-50/50', value: '● 今日未服药', valueColor: 'text-orange-500' },
  { id: 'diet', icon: Utensils, title: '饮食', desc: '记录今日饮食，识别抗炎/忌口食物', color: 'text-green-500', bg: 'bg-green-50/50', value: '未记录', valueColor: 'text-emerald-600' },
  { id: 'sleep', icon: Moon, title: '睡眠', desc: '记录入睡和起床时间', color: 'text-emerald-600', bg: 'bg-emerald-50/50', value: '7.5h', valueColor: 'text-emerald-600' },
  { id: 'exercise', icon: Zap, title: '运动', desc: '记录运动类型 and 时长', color: 'text-green-600', bg: 'bg-green-50/50', value: '30min', valueColor: 'text-emerald-600' },
  { id: 'mood', icon: Smile, title: '心情', desc: '记录今日情绪和精力水平', color: 'text-green-500', bg: 'bg-green-50/50', value: '😊', valueColor: 'text-emerald-600' },
  { id: 'body', icon: Ruler, title: '身体数据', desc: '更新身高、体重等基础数据', color: 'text-green-600', bg: 'bg-green-50/50', value: null, valueColor: '' },
];

export default function Record({ 
  onSaveSymptom, 
  onSaveDiscomfort,
  onSaveDiet,
  dietRecords = [],
  initialPart = null,
  onClearInitialPart
}: { 
  onSaveSymptom?: (symptom: any) => void,
  onSaveDiscomfort?: (record: any) => void,
  onSaveDiet?: (record: any) => void,
  dietRecords?: any[],
  initialPart?: string | null,
  onClearInitialPart?: () => void
}) {
  const [view, setView] = useState<'main' | 'medical' | 'symptom' | 'body-discomfort' | 'diet'>(initialPart ? 'body-discomfort' : 'main');

  const handleBack = () => {
    setView('main');
    onClearInitialPart?.();
  };

  if (view === 'medical') {
    return <MedicalRecords onBack={handleBack} />;
  }
  if (view === 'symptom') {
    return <SymptomEntry onBack={handleBack} onSave={(data) => {
      onSaveSymptom?.(data);
      handleBack();
    }} />;
  }
  if (view === 'body-discomfort') {
    return <BodyDiscomfortEntry 
      onBack={handleBack} 
      onSave={(data) => {
        onSaveDiscomfort?.(data);
        handleBack();
      }} 
      initialPart={initialPart} 
    />;
  }
  if (view === 'diet') {
    return <DietEntry 
      onBack={handleBack} 
      onSave={(data) => {
        onSaveDiet?.(data);
        handleBack();
      }} 
      dietRecords={dietRecords}
    />;
  }

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] animate-fade-in">
      {/* Header */}
      <header className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
          <PlusCircle size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-emerald-900 tracking-tight">记录+</h1>
          <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Health Logging</p>
        </div>
      </header>

      {/* Quick Entry Points */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setView('symptom')}
          className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 flex flex-col items-center gap-3 shadow-sm hover:bg-white transition-all group"
        >
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
            <Activity size={24} />
          </div>
          <div className="text-center">
            <h4 className="text-sm font-bold text-emerald-900">记录症状</h4>
            <p className="text-[8px] text-emerald-800/40 font-bold uppercase tracking-widest mt-0.5">Symptom Entry</p>
          </div>
        </button>
        <button 
          onClick={() => setView('body-discomfort')}
          className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 flex flex-col items-center gap-3 shadow-sm hover:bg-white transition-all group"
        >
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
            <User size={24} />
          </div>
          <div className="text-center">
            <h4 className="text-sm font-bold text-emerald-900">部位不适</h4>
            <p className="text-[8px] text-emerald-800/40 font-bold uppercase tracking-widest mt-0.5">Body Discomfort</p>
          </div>
        </button>
      </div>

      {/* Multi-dimensional Health Cards */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-emerald-900 text-sm mb-1">多维健康卡片</h3>
        {recordCards.map((card, idx) => (
          <div 
            key={idx} 
            onClick={() => {
              if (card.id === 'diet') setView('diet');
            }}
            className="bg-white/80 backdrop-blur-md border border-white/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:bg-white transition-all cursor-pointer group"
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", card.bg)}>
              <card.icon size={22} className={card.color} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <h4 className="font-bold text-emerald-900 text-sm">{card.title}</h4>
                {card.value && (
                  <span className={cn("text-[9px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-bold uppercase tracking-tighter", card.valueColor)}>
                    {card.value}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-emerald-800/40 font-medium truncate">{card.desc}</p>
            </div>
            <ChevronRight size={16} className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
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
