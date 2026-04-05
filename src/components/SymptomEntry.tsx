import React, { useState } from 'react';
import { ChevronLeft, Check, Search, Leaf, Camera, X } from 'lucide-react';

const symptoms = [
  { id: 'eczema', name: '湿疹', category: '皮肤', part: 'abdomen' },
  { id: 'gastritis', name: '胃炎', category: '消化', part: 'abdomen' },
  { id: 'toothache', name: '牙痛', category: '口腔', part: 'head' },
  { id: 'headache', name: '头痛', category: '神经', part: 'head' },
  { id: 'insomnia', name: '失眠', category: '睡眠', part: 'head' },
  { id: 'fatigue', name: '疲劳', category: '全身', part: 'chest' },
  { id: 'bloating', name: '腹胀', category: '消化', part: 'abdomen' },
  { id: 'acne', name: '痤疮', category: '皮肤', part: 'head' },
];

export default function SymptomEntry({ onBack, onSave }: { onBack: () => void, onSave?: (data: any) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState(5);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    duration: '',
    cycle: '',
    factors: '',
    feelings: '',
  });

  const toggleSymptom = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredSymptoms = symptoms.filter(s => s.name.includes(search));

  const handleSave = () => {
    if (selected.length === 0) return;
    
    // Map selected IDs to symptom objects to get their parts
    const selectedSymptoms = selected.map(id => symptoms.find(s => s.id === id));
    
    onSave?.({
      symptoms: selectedSymptoms,
      severity,
      images,
      timestamp: new Date().toISOString(),
      ...formData
    });
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-32 bg-[#F0FDF4] min-h-screen animate-fade-in">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-emerald-900 tracking-tight">记录症状</h1>
          <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Symptom Logging</p>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-800/40" size={18} />
        <input
          type="text"
          placeholder="搜索症状..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl py-3 pl-12 pr-4 text-sm text-emerald-900 placeholder:text-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm"
        />
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-emerald-900 text-sm">常见症状</h3>
        <div className="grid grid-cols-2 gap-3">
          {filteredSymptoms.map((s) => (
            <div 
              key={s.id}
              onClick={() => toggleSymptom(s.id)}
              className={cn(
                "p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between",
                selected.includes(s.id) 
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
                  : "bg-white/60 border-white/40 text-emerald-900"
              )}
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold">{s.name}</span>
                <span className={cn("text-[8px] font-bold uppercase tracking-widest", selected.includes(s.id) ? "text-emerald-100/60" : "text-emerald-800/40")}>
                  {s.category}
                </span>
              </div>
              {selected.includes(s.id) && <Check size={16} />}
            </div>
          ))}
        </div>
      </div>

      {/* Severity Slider */}
      <div className="flex flex-col gap-4 bg-white/60 backdrop-blur-md border border-white/40 rounded-3xl p-6 shadow-sm">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-emerald-900 text-sm">严重程度</h3>
          <span className="text-emerald-600 font-bold text-lg">{severity}</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="10" 
          value={severity}
          onChange={(e) => setSeverity(parseInt(e.target.value))}
          className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
        />
        <div className="flex justify-between text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest">
          <span>轻微</span>
          <span>剧烈</span>
        </div>
      </div>

      {/* Detailed Fields */}
      <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-6">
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

        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">其他感受</label>
          <textarea 
            rows={3}
            placeholder="请详细描述您的身体感受..."
            value={formData.feelings}
            onChange={(e) => setFormData({...formData, feelings: e.target.value})}
            className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-4 py-3 text-xs text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-emerald-900 text-sm">图片上传</h3>
        <div className="flex flex-wrap gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
              <img src={img} alt="upload" className="w-full h-full object-cover" />
              <button 
                onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))}
                className="absolute top-1 right-1 p-1 bg-black/40 text-white rounded-full backdrop-blur-sm"
              >
                <X size={10} />
              </button>
            </div>
          ))}
          <label className="w-20 h-20 bg-white/60 backdrop-blur-md border-2 border-dashed border-emerald-200 rounded-2xl flex flex-col items-center justify-center text-emerald-400 cursor-pointer hover:bg-white transition-all">
            <Camera size={24} />
            <span className="text-[8px] font-bold mt-1">添加图片</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>
      </div>

      {selected.length > 0 && (
        <button 
          onClick={handleSave}
          className="fixed bottom-24 left-6 right-6 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-900/20 z-40 hover:scale-[1.02] transition-transform active:scale-95"
        >
          保存记录 ({selected.length})
        </button>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
