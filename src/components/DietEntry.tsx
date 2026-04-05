import { useState, useMemo } from 'react';
import { ChevronLeft, Search, Plus, X, Leaf, AlertTriangle, Minus } from 'lucide-react';
import { FOOD_DATA, FoodItem, FoodType } from '../constants/foodData';
import { cn } from '../lib/utils';

interface DietEntryProps {
  onBack: () => void;
  onSave: (data: any) => void;
  dietRecords?: any[];
}

export default function DietEntry({ onBack, onSave, dietRecords = [] }: DietEntryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<FoodItem[]>([]);
  const [notes, setNotes] = useState('');

  // Filter records for today
  const todaysRecords = useMemo(() => {
    const today = new Date();
    return dietRecords.filter(record => {
      const recordDate = new Date(record.timestamp);
      return recordDate.getDate() === today.getDate() &&
             recordDate.getMonth() === today.getMonth() &&
             recordDate.getFullYear() === today.getFullYear();
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [dietRecords]);

  const filteredFoods = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return FOOD_DATA.filter(food => 
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.category.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 10);
  }, [searchTerm]);

  const addFood = (food: FoodItem) => {
    if (!selectedFoods.find(f => f.name === food.name)) {
      setSelectedFoods([...selectedFoods, food]);
    }
    setSearchTerm('');
  };

  const removeFood = (foodName: string) => {
    setSelectedFoods(selectedFoods.filter(f => f.name !== foodName));
  };

  const handleSave = () => {
    if (selectedFoods.length === 0) return;
    
    const record = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      type: 'diet',
      foods: selectedFoods,
      notes,
    };

    onSave(record);
  };

  const getTypeLabel = (type: FoodType) => {
    switch (type) {
      case 'anti-inflammatory': return '抗炎';
      case 'neutral': return '中性';
      case 'pro-inflammatory': return '促炎';
    }
  };

  const getTypeColor = (type: FoodType) => {
    switch (type) {
      case 'anti-inflammatory': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'neutral': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'pro-inflammatory': return 'text-red-600 bg-red-50 border-red-100';
    }
  };

  const getTypeIcon = (type: FoodType) => {
    switch (type) {
      case 'anti-inflammatory': return <Leaf size={12} className="mr-1" />;
      case 'neutral': return <Minus size={12} className="mr-1" />;
      case 'pro-inflammatory': return <AlertTriangle size={12} className="mr-1" />;
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] min-h-screen animate-fade-in">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-emerald-900 tracking-tight">饮食记录</h1>
          <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Diet Entry</p>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {/* Search Section */}
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400" size={18} />
            <input
              type="text"
              placeholder="搜索食物 (如: 蓝莓, 绿茶...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl pl-12 pr-4 py-3 text-sm text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 placeholder:text-emerald-300"
            />
          </div>

          {filteredFoods.length > 0 && (
            <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
              <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest px-2">搜索结果</p>
              <div className="flex flex-col gap-1">
                {filteredFoods.map((food, idx) => (
                  <button
                    key={idx}
                    onClick={() => addFood(food)}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50 transition-colors text-left"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-emerald-900">{food.name}</span>
                      <span className="text-[10px] text-emerald-500">{food.category}</span>
                    </div>
                    <div className={cn("flex items-center px-2 py-1 rounded-lg border text-[10px] font-bold", getTypeColor(food.type))}>
                      {getTypeIcon(food.type)}
                      {getTypeLabel(food.type)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Selected Foods Section */}
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-emerald-900">今日摄入</h3>
            <span className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest">
              {selectedFoods.length + todaysRecords.reduce((acc, r) => acc + (r.foods?.length || 0), 0)} 项
            </span>
          </div>

          {/* Currently Selected (Not Yet Saved) */}
          {selectedFoods.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest px-1">正在添加</p>
              <div className="flex flex-wrap gap-2">
                {selectedFoods.map((food, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-xl border animate-in zoom-in duration-200",
                      getTypeColor(food.type)
                    )}
                  >
                    <span className="text-xs font-bold">{food.name}</span>
                    <button
                      onClick={() => removeFood(food.name)}
                      className="p-1 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Already Saved Records for Today */}
          {todaysRecords.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest px-1">已记录</p>
              <div className="flex flex-col gap-3">
                {todaysRecords.map((record, idx) => (
                  <div key={idx} className="bg-emerald-50/30 border border-emerald-100/50 rounded-2xl p-3 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-emerald-800/40 font-bold">
                        {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {record.foods.map((food: any, fIdx: number) => (
                        <div 
                          key={fIdx} 
                          className={cn(
                            "flex items-center px-2 py-0.5 rounded-md border text-[9px] font-bold",
                            getTypeColor(food.type)
                          )}
                        >
                          {food.name}
                        </div>
                      ))}
                    </div>
                    {record.notes && (
                      <p className="text-[10px] text-emerald-800/60 italic leading-relaxed">"{record.notes}"</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedFoods.length === 0 && todaysRecords.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 text-emerald-300 gap-2">
              <Plus size={32} strokeWidth={1} />
              <p className="text-xs font-medium">尚未添加食物</p>
            </div>
          )}
        </div>

        {/* Notes Section */}
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-3">
          <label className="text-xs font-bold text-emerald-900">备注</label>
          <textarea
            rows={3}
            placeholder="记录用餐心情或特殊情况..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-4 py-3 text-sm text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none placeholder:text-emerald-300"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={selectedFoods.length === 0}
          className={cn(
            "py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-95",
            selectedFoods.length > 0
              ? "bg-emerald-600 text-white shadow-emerald-900/20 hover:scale-[1.02]"
              : "bg-emerald-100 text-emerald-300 cursor-not-allowed shadow-none"
          )}
        >
          保存饮食记录
        </button>
      </div>
    </div>
  );
}
