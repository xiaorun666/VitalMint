import { useState } from 'react';
import { ChevronLeft, Check, Leaf, AlertCircle } from 'lucide-react';

const bodyParts = [
  { id: 'head', name: '头部', x: '50%', y: '10%' },
  { id: 'neck', name: '颈部', x: '50%', y: '18%' },
  { id: 'chest', name: '胸部', x: '50%', y: '30%' },
  { id: 'abdomen', name: '腹部', x: '50%', y: '45%' },
  { id: 'pelvis', name: '盆腔', x: '50%', y: '55%' },
  { id: 'left-shoulder', name: '左肩', x: '35%', y: '25%' },
  { id: 'right-shoulder', name: '右肩', x: '65%', y: '25%' },
  { id: 'left-arm', name: '左臂', x: '25%', y: '40%' },
  { id: 'right-arm', name: '右臂', x: '75%', y: '40%' },
  { id: 'left-leg', name: '左腿', x: '40%', y: '75%' },
  { id: 'right-leg', name: '右腿', x: '60%', y: '75%' },
];

export default function BodyDiscomfortEntry({ 
  onBack, 
  onSave,
  initialPart = null 
}: { 
  onBack: () => void, 
  onSave?: (data: any) => void,
  initialPart?: string | null 
}) {
  const [selectedPart, setSelectedPart] = useState<string | null>(initialPart === 'select' ? null : initialPart);
  const [formData, setFormData] = useState({
    painIndex: 5,
    duration: '',
    cycle: '',
    factors: '',
    feelings: '',
    symptoms: [] as string[],
  });

  const symptomOptions = ['疼痛', '热', '红', '肿', '功能减退'];

  const toggleSymptom = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const handleSave = () => {
    if (!selectedPart) return;
    
    const record = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      part: selectedPart,
      partName: bodyParts.find(p => p.id === selectedPart)?.name,
      ...formData
    };

    onSave?.(record);
    onBack();
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] min-h-screen animate-fade-in">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-emerald-900 tracking-tight">部位不适</h1>
          <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Body Discomfort</p>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {/* Body Model Selection */}
        <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-[2.5rem] p-8 flex flex-col items-center justify-center min-h-[450px] shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/20 to-transparent pointer-events-none"></div>
          <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest mb-6 relative z-10">点击标注不适位置</p>
          
          <div className="relative w-56 h-96 z-10">
            {/* Detailed Female Silhouette SVG */}
            <svg viewBox="0 0 100 200" className="w-full h-full text-emerald-200 fill-current drop-shadow-2xl">
              <path d="M50,5 C58,5 65,12 65,20 C65,28 58,35 50,35 C42,35 35,28 35,20 C35,12 42,5 50,5 Z M50,38 C65,38 78,48 78,75 L78,110 L68,110 L68,195 L32,195 L32,110 L22,110 L22,75 C22,48 35,38 50,38 Z" />
              {/* Shading for 3D effect */}
              <path d="M50,5 C58,5 65,12 65,20 C65,28 58,35 50,35 L50,5 Z" className="text-emerald-300/30" />
              <path d="M50,38 C65,38 78,48 78,75 L78,110 L68,110 L68,195 L50,195 L50,38 Z" className="text-emerald-300/30" />
            </svg>

            {/* Hotspots */}
            {bodyParts.map((part) => (
              <button
                key={part.id}
                onClick={() => setSelectedPart(part.id)}
                className={cn(
                  "absolute w-6 h-6 rounded-full border-2 transition-all -translate-x-1/2 -translate-y-1/2 flex items-center justify-center",
                  selectedPart === part.id 
                    ? "bg-emerald-600 border-white scale-125 shadow-xl shadow-emerald-500/50" 
                    : "bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/30 hover:scale-110"
                )}
                style={{ left: part.x, top: part.y }}
              >
                {selectedPart === part.id && <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>}
              </button>
            ))}
          </div>

          {selectedPart && (
            <div className="mt-8 px-6 py-2.5 bg-emerald-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-emerald-900/20 animate-bounce">
              已选择: {bodyParts.find(p => p.id === selectedPart)?.name}
            </div>
          )}
        </div>

        {/* Details Form - Only visible when a part is selected */}
        {selectedPart && (
          <div className="flex flex-col gap-6 animate-slide-up">
            <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-6">
              {/* Symptoms Checkboxes */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold text-emerald-900">症状选择</label>
                <div className="flex flex-wrap gap-2">
                  {symptomOptions.map(symptom => (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-bold transition-all border",
                        formData.symptoms.includes(symptom)
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                          : "bg-white text-emerald-800/60 border-emerald-100 hover:bg-emerald-50"
                      )}
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pain Index */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-emerald-900">严重指数</label>
                  <span className="text-lg font-bold text-emerald-600">{formData.painIndex}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={formData.painIndex}
                  onChange={(e) => setFormData({...formData, painIndex: parseInt(e.target.value)})}
                  className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[8px] text-emerald-800/40 font-bold uppercase tracking-widest">
                  <span>轻微</span>
                  <span>严重</span>
                </div>
              </div>

              {/* Duration & Cycle */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">持续时长</label>
                  <input 
                    type="text" 
                    placeholder="如: 2小时"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl px-4 py-3 text-xs text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">持续周期</label>
                  <input 
                    type="text" 
                    placeholder="如: 每月一次"
                    value={formData.cycle}
                    onChange={(e) => setFormData({...formData, cycle: e.target.value})}
                    className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl px-4 py-3 text-xs text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* Causal Factors */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">因病因素</label>
                <input 
                  type="text" 
                  placeholder="如: 饮食不当、受凉等"
                  value={formData.factors}
                  onChange={(e) => setFormData({...formData, factors: e.target.value})}
                  className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl px-4 py-3 text-xs text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Inflammatory Phase Feelings */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">炎症感受</label>
                <textarea 
                  rows={4}
                  placeholder="请详细描述炎症期间的身体感受..."
                  value={formData.feelings}
                  onChange={(e) => setFormData({...formData, feelings: e.target.value})}
                  className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-4 py-3 text-xs text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                />
              </div>
            </div>

            <button 
              onClick={handleSave}
              className="py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-900/20 hover:scale-[1.02] transition-transform active:scale-95"
            >
              保存记录
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
