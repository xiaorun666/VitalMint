import { useState } from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal, Activity, Zap, Moon, Utensils, Droplets, Pill, Smile, Ruler, ClipboardList, Filter } from 'lucide-react';

interface CalendarViewProps {
  onBack: () => void;
  symptoms?: any[];
  discomfortRecords?: any[];
  dietRecords?: any[];
}

const recordTypes = [
  { id: 'symptom', label: '症状', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'discomfort', label: '不适', icon: ClipboardList, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 'period', label: '经期', icon: Droplets, color: 'text-pink-500', bg: 'bg-pink-50' },
  { id: 'medication', label: '用药', icon: Pill, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'diet', label: '饮食', icon: Utensils, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 'sleep', icon: Moon, label: '睡眠', color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { id: 'exercise', icon: Zap, label: '运动', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { id: 'mood', icon: Smile, label: '心情', color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 'body', icon: Ruler, label: '身体数据', color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function CalendarView({ onBack, symptoms = [], discomfortRecords = [], dietRecords = [] }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(3); // 0-indexed, 3 is April
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['symptom', 'discomfort', 'exercise', 'diet']);
  const [showFilters, setShowFilters] = useState(false);

  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  
  // Get days in month
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentYear, currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  // Filter records for the selected day
  const allRecords = [
    ...symptoms.map(s => ({ ...s, type: 'symptom', title: s.symptoms?.map((sym: any) => typeof sym === 'string' ? sym : sym.name).join('、') || '症状' })),
    ...discomfortRecords.map(r => ({ ...r, type: 'discomfort', title: r.partName || '部位不适' })),
    ...dietRecords.map(r => ({ ...r, type: 'diet', title: '今日饮食' })),
    // Mocking others for the demo
    { id: 'm1', type: 'exercise', title: '运动', timestamp: '2026-04-05T18:56:00Z' },
  ].filter(r => {
    const date = new Date(r.timestamp);
    return date.getDate() === selectedDate && 
           date.getMonth() === currentMonth && 
           date.getFullYear() === currentYear &&
           selectedTypes.includes(r.type);
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Check if a day has records and if any are severe
  const getDayStatus = (day: number) => {
    const dayRecords = [...symptoms, ...discomfortRecords, ...dietRecords].filter(r => {
      const date = new Date(r.timestamp);
      return date.getDate() === day && 
             date.getMonth() === currentMonth && 
             date.getFullYear() === currentYear;
    });
    
    return {
      hasRecord: dayRecords.length > 0,
      isSevere: dayRecords.some(r => (r.severity || r.painIndex || 0) > 5)
    };
  };

  const toggleType = (id: string) => {
    setSelectedTypes(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] min-h-screen animate-fade-in font-sans">
      {/* Header */}
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm text-emerald-800">
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <h1 className="text-xl font-bold text-emerald-900 tracking-tight">日期查看</h1>
          <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Calendar View</p>
        </div>
        <button 
          onClick={() => setShowFilters(!showFilters)} 
          className={cn(
            "p-2 backdrop-blur-md rounded-xl border shadow-sm transition-all",
            showFilters ? "bg-emerald-600 text-white border-emerald-500" : "bg-white/50 text-emerald-800 border-white/20"
          )}
        >
          <Filter size={20} />
        </button>
      </header>

      {/* Filter Selection */}
      {showFilters && (
        <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-3xl p-4 flex flex-wrap gap-2 animate-in slide-in-from-top duration-300 shadow-sm">
          {recordTypes.map(type => (
            <button
              key={type.id}
              onClick={() => toggleType(type.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                selectedTypes.includes(type.id)
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                  : "bg-white text-emerald-800/40 border-emerald-100 hover:bg-emerald-50"
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      )}

      {/* Calendar Card */}
      <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-[2.5rem] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <button onClick={handlePrevMonth} className="p-1 text-emerald-800/30 hover:text-emerald-800"><ChevronLeft size={20} /></button>
          <h2 className="text-lg font-bold text-emerald-900">{currentYear}年{monthNames[currentMonth]}</h2>
          <button onClick={handleNextMonth} className="p-1 text-emerald-800/30 hover:text-emerald-800"><ChevronRight size={20} /></button>
        </div>

        <div className="grid grid-cols-7 gap-y-6 text-center mb-4">
          {weekDays.map(day => (
            <span key={day} className="text-[10px] font-bold text-emerald-800/30">{day}</span>
          ))}
          
          {/* Empty slots for start of month */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="h-8 w-8"></div>
          ))}
          
            {days.map(day => {
              const { hasRecord, isSevere } = getDayStatus(day);
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    "relative flex items-center justify-center h-8 w-8 mx-auto rounded-full text-sm font-medium transition-all",
                    selectedDate === day 
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-110" 
                      : "text-emerald-900/60 hover:bg-emerald-50"
                  )}
                >
                  {day}
                  {hasRecord && (
                    <div className={cn(
                      "absolute -bottom-1 w-1 h-1 rounded-full",
                      isSevere ? "bg-red-500" : (selectedDate === day ? "bg-white animate-pulse" : "bg-emerald-400")
                    )}></div>
                  )}
                </button>
              );
            })}
        </div>
      </div>

      {/* Records List */}
      <div className="flex flex-col gap-4">
        {allRecords.length > 0 ? (
          allRecords.map((record, i) => {
            const typeInfo = recordTypes.find(t => t.id === record.type) || recordTypes[0];
            const date = new Date(record.timestamp || Date.now());
            const timeStr = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
            
            return (
              <div key={i} className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 flex flex-col gap-4 shadow-sm animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner", typeInfo.bg, typeInfo.color)}>
                    <typeInfo.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-emerald-900">{record.title}</h4>
                      <span className="text-[10px] text-emerald-800/40 font-bold">{timeStr}</span>
                    </div>
                    {(record.painIndex || record.severity) && (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">严重程度:</span>
                        <span className="text-xs font-bold text-emerald-600">{record.painIndex || record.severity}</span>
                      </div>
                    )}
                  </div>
                  <button className="p-2 text-emerald-800/20 hover:text-emerald-800 transition-colors">
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                {/* Detailed Fields */}
                <div className="flex flex-col gap-3 pl-16">
                  {record.type === 'diet' && record.foods && (
                    <div className="flex flex-wrap gap-1.5">
                      {record.foods.map((food: any, idx: number) => (
                        <div 
                          key={idx} 
                          className={cn(
                            "flex items-center px-2 py-0.5 rounded-md border text-[10px] font-bold",
                            food.type === 'anti-inflammatory' ? "text-emerald-600 bg-emerald-50 border-emerald-100" :
                            food.type === 'neutral' ? "text-blue-600 bg-blue-50 border-blue-100" :
                            "text-red-600 bg-red-50 border-red-100"
                          )}
                        >
                          {food.name}
                        </div>
                      ))}
                    </div>
                  )}

                  {record.type === 'symptom' && record.symptoms && record.symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {record.symptoms.map((s: any, idx: number) => (
                        <span key={idx} className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-md text-[10px] font-bold">
                          {typeof s === 'string' ? s : s.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {record.duration && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest shrink-0">持续时长:</span>
                      <span className="text-xs text-emerald-900 font-medium">{record.duration}</span>
                    </div>
                  )}

                  {record.cycle && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest shrink-0">持续周期:</span>
                      <span className="text-xs text-emerald-900 font-medium">{record.cycle}</span>
                    </div>
                  )}

                  {record.factors && (
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest shrink-0 mt-0.5">因病因素:</span>
                      <span className="text-xs text-emerald-900 font-medium leading-relaxed">{record.factors}</span>
                    </div>
                  )}

                  {(record.feelings || record.notes) && (
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest">
                        {record.type === 'diet' ? '备注:' : '其他感受:'}
                      </span>
                      <p className="text-xs text-emerald-800/70 leading-relaxed italic">"{record.feelings || record.notes}"</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center bg-white/40 rounded-[2rem] border border-dashed border-emerald-200">
            <p className="text-sm text-emerald-800/30 font-medium tracking-wide">当日暂无记录</p>
          </div>
        )}
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
