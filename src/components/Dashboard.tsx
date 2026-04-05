import { useState, useMemo } from 'react';
import { Bell, Flame, Droplets, Utensils, Bed, Lightbulb, ChevronRight, Plus, Leaf, Calendar as CalendarIcon, ChevronLeft, RotateCcw, Smile, Zap, Moon, Activity, User, Search, X } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Label } from 'recharts';

const weeklyDays = [
  { day: '30', active: false },
  { day: '31', active: false },
  { day: '1', active: false },
  { day: '2', active: false },
  { day: '3', active: false },
  { day: '4', active: false },
  { day: '5', active: true },
];

const bodyParts = [
  { id: 'head', name: '头部', x: '50%', y: '10%', description: '过去一年头部疼痛共12次，平均疼痛等级3级，冬季高发，注意头部保暖' },
  { id: 'neck', name: '颈部', x: '50%', y: '18%', description: '暂无记录' },
  { id: 'chest', name: '胸部', x: '50%', y: '30%', description: '过去一年不适共三次，建议及时检查' },
  { id: 'abdomen', name: '腹部', x: '50%', y: '45%', description: '暂无记录' },
  { id: 'pelvis', name: '盆腔', x: '50%', y: '55%', description: '过去一个月有不适' },
  { id: 'left-shoulder', name: '左肩', x: '35%', y: '25%', description: '暂无记录' },
  { id: 'right-shoulder', name: '右肩', x: '65%', y: '25%', description: '暂无记录' },
  { id: 'left-arm', name: '左臂', x: '25%', y: '40%', description: '暂无记录' },
  { id: 'right-arm', name: '右臂', x: '75%', y: '40%', description: '暂无记录' },
  { id: 'left-leg', name: '左腿', x: '40%', y: '75%', description: '暂无记录' },
  { id: 'right-leg', name: '右腿', x: '60%', y: '75%', description: '暂无记录' },
];

const cycleData = [
  { name: 'Menstruation', value: 5, color: '#10B981' },
  { name: 'Follicular', value: 7, color: '#34D399' },
  { name: 'Ovulation', value: 4, color: '#6EE7B7' },
  { name: 'Luteal', value: 12, color: '#D1FAE5' },
];

export default function Dashboard({ 
  onAddClick, 
  onAddDiscomfort,
  onCalendarClick,
  symptoms = [],
  discomfortRecords = [],
  dietRecords = []
}: { 
  onAddClick?: () => void, 
  onAddDiscomfort?: (partId: string) => void,
  onCalendarClick?: () => void,
  symptoms?: any[],
  discomfortRecords?: any[],
  dietRecords?: any[]
}) {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [showInflammation, setShowInflammation] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string>(weeklyDays.find(d => d.active)?.day || '5');
  const [searchQuery, setSearchQuery] = useState('');

  // Group symptoms and discomfort records by body part
  const partSeverity = useMemo(() => [...symptoms, ...discomfortRecords].reduce((acc: any, curr: any) => {
    const partId = curr.part || (curr.symptoms && curr.symptoms[0]?.part);
    if (!partId) return acc;

    if (!acc[partId]) acc[partId] = { total: 0, count: 0, latestDesc: '' };
    
    const severity = curr.severity || curr.painIndex || 0;
    acc[partId].total += severity;
    acc[partId].count += 1;
    
    const date = new Date(curr.timestamp).toLocaleDateString();
    const symptomsList = curr.symptoms && Array.isArray(curr.symptoms) 
      ? curr.symptoms.join('、') 
      : (curr.symptoms || '');
      
    acc[partId].latestDesc = `${date}: ${symptomsList || '不适'} (程度 ${severity})`;
    return acc;
  }, {}), [symptoms, discomfortRecords]);

  const getPartHighlight = (partId: string) => {
    const data = partSeverity[partId];
    if (!data) return null;
    const avg = data.total / data.count;
    
    // Color based on severity
    let color = "#10B981"; // Emerald-500 for low
    if (avg > 7) color = "#065F46"; // Emerald-800 for high
    else if (avg > 4) color = "#059669"; // Emerald-600 for medium
    
    return { color, opacity: avg / 10, size: 5 + (avg * 2) };
  };

  const getDayRecords = (day: string) => {
    return [...discomfortRecords, ...symptoms, ...dietRecords].filter(r => {
      const recordDate = new Date(r.timestamp);
      const rDay = recordDate.getDate().toString();
      const month = recordDate.getMonth();
      const isMarch = ['29', '30', '31'].includes(day);
      const expectedMonth = isMarch ? 2 : 3;
      return rDay === day && month === expectedMonth;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return [...discomfortRecords, ...symptoms, ...dietRecords].filter(r => {
      const title = (r.type === 'diet' ? '今日饮食' : r.partName || (r.symptoms?.[0]?.name || '')).toLowerCase();
      const notes = (r.notes || r.feelings || r.factors || '').toLowerCase();
      const foods = r.foods ? r.foods.map((f: any) => f.name).join(' ').toLowerCase() : '';
      const symptomsStr = r.symptoms ? r.symptoms.map((s: any) => typeof s === 'string' ? s : s.name).join(' ').toLowerCase() : '';
      
      return title.includes(query) || notes.includes(query) || foods.includes(query) || symptomsStr.includes(query);
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [searchQuery, discomfortRecords, symptoms, dietRecords]);

  const renderRecordCard = (record: any, idx: number) => (
    <div key={idx} className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-4 shadow-sm animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center",
            record.type === 'diet' ? "bg-green-100 text-green-600" : "bg-emerald-100 text-emerald-600"
          )}>
            {record.type === 'diet' ? <Utensils size={16} /> : record.partName ? <User size={16} /> : <Activity size={16} />}
          </div>
          <div>
            <h4 className="text-sm font-bold text-emerald-900">
              {record.type === 'diet' ? '今日饮食' : record.partName || (record.symptoms?.[0]?.name + (record.symptoms?.length > 1 ? ` 等${record.symptoms.length}项` : ''))}
            </h4>
            <div className="flex items-center gap-2">
              <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest">
                {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              {searchQuery && (
                <p className="text-[10px] text-emerald-600/60 font-bold uppercase tracking-widest">
                  · {new Date(record.timestamp).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>
        {record.type !== 'diet' && (
          <div className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg border border-emerald-100/50">
            程度 {record.painIndex || record.severity || 0}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2">
        {record.type === 'diet' ? (
          <>
            <div className="flex flex-wrap gap-1.5">
              {record.foods.map((food: any, i: number) => (
                <div 
                  key={i} 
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
            {record.notes && (
              <p className="text-[10px] text-emerald-900 font-medium leading-relaxed italic">"{record.notes}"</p>
            )}
          </>
        ) : (
          <>
            {record.symptoms && record.symptoms.length > 0 && (
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-bold text-emerald-800/40 shrink-0 mt-0.5">症状:</span>
                <div className="flex flex-wrap gap-1">
                  {(Array.isArray(record.symptoms) ? record.symptoms : []).map((s: any, i: number) => (
                    <span key={i} className="text-[10px] text-emerald-900 font-medium bg-white/40 px-1.5 py-0.5 rounded-md border border-white/60">
                      {typeof s === 'string' ? s : s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {record.duration && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-emerald-800/40 shrink-0">时长:</span>
                <span className="text-[10px] text-emerald-900 font-medium">{record.duration}</span>
              </div>
            )}

            {record.cycle && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-emerald-800/40 shrink-0">周期:</span>
                <span className="text-[10px] text-emerald-900 font-medium">{record.cycle}</span>
              </div>
            )}

            {record.factors && (
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-bold text-emerald-800/40 shrink-0 mt-0.5">因素:</span>
                <span className="text-[10px] text-emerald-900 font-medium leading-relaxed">{record.factors}</span>
              </div>
            )}

            {record.feelings && (
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-bold text-emerald-800/40 shrink-0 mt-0.5">感受:</span>
                <span className="text-[10px] text-emerald-900 font-medium leading-relaxed italic">"{record.feelings}"</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 bg-[#F0FDF4] min-h-screen relative animate-fade-in font-sans">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3 flex-1">
          <button 
            onClick={onCalendarClick}
            className="p-2 bg-emerald-600 rounded-xl shadow-lg shadow-emerald-200 hover:scale-105 transition-transform active:scale-95 shrink-0"
          >
            <CalendarIcon size={20} className="text-white" />
          </button>
          <div className="flex flex-col shrink-0">
            <h1 className="text-xl font-bold text-emerald-900 tracking-tight">VitalMint</h1>
            <p className="text-[10px] text-emerald-700/50 font-bold uppercase tracking-widest">Dashboard</p>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 max-w-[200px] ml-auto group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search size={14} className="text-emerald-800/40 group-focus-within:text-emerald-600 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索记录..."
              className="w-full bg-white/50 backdrop-blur-md border border-white/20 rounded-xl py-2 pl-9 pr-8 text-[11px] font-medium text-emerald-900 placeholder:text-emerald-800/30 focus:outline-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 transition-all shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-2 flex items-center text-emerald-800/40 hover:text-emerald-600 transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <div className="relative p-2 bg-white/50 backdrop-blur-md rounded-xl border border-white/20 shadow-sm ml-3 shrink-0">
          <Bell size={20} className="text-emerald-800" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 border-2 border-white rounded-full"></span>
        </div>
      </header>

      {/* Today's Suggestions Bar */}
      <div className="bg-emerald-900 rounded-2xl p-4 flex flex-col gap-3 shadow-lg shadow-emerald-900/20 animate-slide-up">
        <div className="flex items-center gap-3 pb-2 border-b border-emerald-800/50">
          <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center shrink-0">
            <span className="text-lg">🌸</span>
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-emerald-100/60 font-bold uppercase tracking-widest mb-0.5">当前周期阶段</p>
            <p className="text-xs text-white font-bold">排卵期 · 代谢巅峰</p>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium bg-emerald-800/50 px-2 py-1 rounded-md">营养吸收峰值，高效燃脂</span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center shrink-0">
            <Lightbulb size={16} className="text-yellow-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-emerald-100/60 font-bold uppercase tracking-widest mb-0.5">今日建议</p>
            <p className="text-xs text-white font-medium truncate">
              湿疹复诊4月12日；忌晚睡；控糖摄入
            </p>
          </div>
          <ChevronRight size={16} className="text-emerald-400" />
        </div>
      </div>

      {searchQuery ? (
        <div className="flex flex-col gap-4 animate-fade-in">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-widest">搜索结果 ({searchResults.length})</h3>
            <button onClick={() => setSearchQuery('')} className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">清除</button>
          </div>
          <div className="flex flex-col gap-3 px-2">
            {searchResults.map((record, idx) => renderRecordCard(record, idx))}
            {searchResults.length === 0 && (
              <div className="py-12 flex flex-col items-center justify-center text-emerald-800/20 gap-2">
                <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center border border-white/60">
                  <Search size={24} />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest">未找到相关记录</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Weekly Calendar */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <button className="p-1 text-emerald-800/30"><ChevronLeft size={20} /></button>
              <div className="flex gap-4">
                {weeklyDays.map((d, i) => {
                  const dayRecords = [...discomfortRecords, ...symptoms, ...dietRecords].filter(r => {
                    const recordDate = new Date(r.timestamp);
                    const day = recordDate.getDate().toString();
                    const month = recordDate.getMonth();
                    const isMarch = ['29', '30', '31'].includes(d.day);
                    const expectedMonth = isMarch ? 2 : 3;
                    return day === d.day && month === expectedMonth;
                  });

                  const hasRecord = dayRecords.length > 0;
                  const isSevere = dayRecords.some(r => (r.severity || r.painIndex || 0) > 5);

                  const isActive = selectedDay === d.day;

                  return (
                    <button 
                      key={i} 
                      onClick={() => setSelectedDay(d.day)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className={cn(
                        "flex flex-col items-center justify-center w-10 h-10 rounded-xl transition-all relative",
                        isActive ? "bg-emerald-600 shadow-md text-white font-bold" : "text-emerald-800/30"
                      )}>
                        <span className="text-sm">{d.day}</span>
                        {hasRecord && (
                          <div className={cn(
                            "absolute -bottom-1 w-1 h-1 rounded-full",
                            isSevere ? "bg-red-500" : (isActive ? "bg-emerald-400" : "bg-emerald-500")
                          )}></div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
              <button className="p-1 text-emerald-800/30"><ChevronRight size={20} /></button>
            </div>

            {/* Selected Day Records */}
            <div className="flex flex-col gap-3 px-2">
              {getDayRecords(selectedDay).map((record, idx) => renderRecordCard(record, idx))}
              
              {getDayRecords(selectedDay).length === 0 && (
                <div className="py-8 flex flex-col items-center justify-center text-emerald-800/20 gap-2">
                  <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center border border-white/60">
                    <Leaf size={24} />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">今日暂无记录</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Body Model Section */}
      <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-[2.5rem] p-8 flex flex-col items-center justify-center min-h-[480px] shadow-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/20 to-transparent pointer-events-none"></div>
        
        <div className="w-full flex justify-between items-center mb-6 relative z-10">
          <p className="text-[10px] text-emerald-800/40 font-bold uppercase tracking-widest">点击标注不适位置</p>
          <button 
            onClick={() => setShowInflammation(!showInflammation)}
            className={cn(
              "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border",
              showInflammation 
                ? "bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-200" 
                : "bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50"
            )}
          >
            {showInflammation ? "隐藏记录" : "过往不适部位"}
          </button>
        </div>
        
        <div className="relative w-64 h-[450px] z-10">
          {/* Detailed Female Silhouette SVG from BodyDiscomfortEntry */}
          <svg 
            viewBox="0 0 100 200" 
            className="w-full h-full text-emerald-200 fill-current drop-shadow-2xl cursor-pointer"
            onClick={() => onAddDiscomfort?.('select')}
          >
            <path d="M50,5 C58,5 65,12 65,20 C65,28 58,35 50,35 C42,35 35,28 35,20 C35,12 42,5 50,5 Z M50,38 C65,38 78,48 78,75 L78,110 L68,110 L68,195 L32,195 L32,110 L22,110 L22,75 C22,48 35,38 50,38 Z" />
            {/* Shading for 3D effect */}
            <path d="M50,5 C58,5 65,12 65,20 C65,28 58,35 50,35 L50,5 Z" className="text-emerald-300/30" />
            <path d="M50,38 C65,38 78,48 78,75 L78,110 L68,110 L68,195 L50,195 L50,38 Z" className="text-emerald-300/30" />

            {/* Inflammation Visualizations */}
            {showInflammation && (
              <g className="animate-pulse">
                {/* Dynamic Highlights from Symptoms */}
                {Object.entries(partSeverity).map(([partId, data]: [string, any]) => {
                  const highlight = getPartHighlight(partId);
                  if (!highlight) return null;
                  const part = bodyParts.find(p => p.id === partId);
                  if (!part) return null;
                  
                  return (
                    <g 
                      key={partId} 
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPart(partId);
                      }}
                    >
                      <circle 
                        cx={parseFloat(part.x)} 
                        cy={parseFloat(part.y) * 2} 
                        r={highlight.size} 
                        fill={highlight.color} 
                        fillOpacity={highlight.opacity} 
                      />
                      <circle 
                        cx={parseFloat(part.x)} 
                        cy={parseFloat(part.y) * 2} 
                        r={highlight.size / 2} 
                        fill={highlight.color} 
                        fillOpacity={highlight.opacity + 0.2} 
                      />
                    </g>
                  );
                })}

                {/* Default/Historical Highlights if no dynamic data for these parts */}
                {!partSeverity['head'] && (
                  <circle 
                    cx="50" cy="20" r="10"
                    fill="#059669" 
                    fillOpacity="0.6" 
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPart('head');
                    }}
                  />
                )}
                
                {!partSeverity['chest'] && (
                  <g 
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPart('chest');
                    }}
                  >
                    <circle cx="50" cy="60" r="15" fill="#10B981" fillOpacity="0.4" />
                    <circle cx="50" cy="60" r="8" fill="#10B981" fillOpacity="0.6" />
                  </g>
                )}
                
                {!partSeverity['pelvis'] && (
                  <g 
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPart('pelvis');
                    }}
                  >
                    <circle cx="45" cy="110" r="3" fill="#3B82F6" />
                    <circle cx="55" cy="110" r="3" fill="#3B82F6" />
                    <circle cx="50" cy="117" r="3" fill="#3B82F6" />
                    <circle cx="42" cy="120" r="2" fill="#3B82F6" fillOpacity="0.5" />
                    <circle cx="58" cy="120" r="2" fill="#3B82F6" fillOpacity="0.5" />
                  </g>
                )}
              </g>
            )}

          </svg>

          {/* Tooltips - Unified for both modes */}
          {selectedPart && (
            <div 
              className="absolute z-30 animate-in fade-in zoom-in duration-200"
              style={{ 
                left: `calc(${bodyParts.find(p => p.id === selectedPart)?.x} + 15px)`, 
                top: `calc(${bodyParts.find(p => p.id === selectedPart)?.y} - 40px)` 
              }}
            >
              <div className="bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-xl border border-emerald-100 w-36">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-bold text-emerald-900">
                    {bodyParts.find(p => p.id === selectedPart)?.name}
                  </span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (showInflammation) {
                        setSelectedPart(null);
                      } else {
                        onAddDiscomfort?.(selectedPart);
                      }
                    }} 
                    className="p-1 bg-emerald-100 rounded-lg"
                  >
                    <Plus size={8} className={cn("text-emerald-600", showInflammation && "rotate-45")} />
                  </button>
                </div>
                <p className="text-[9px] leading-relaxed text-emerald-800/70 font-medium">
                  {partSeverity[selectedPart]?.latestDesc || bodyParts.find(p => p.id === selectedPart)?.description}
                </p>
              </div>
            </div>
          )}

          {/* Hotspots - Follow BodyDiscomfortEntry style */}
          {!showInflammation && bodyParts.map((part) => (
            <button
              key={part.id}
              onClick={() => setSelectedPart(part.id)}
              className={cn(
                "absolute w-6 h-6 rounded-full border-2 transition-all -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20",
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

        {selectedPart && !showInflammation && (
          <button 
            onClick={() => onAddDiscomfort?.(selectedPart)}
            className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-emerald-900/20 animate-bounce relative z-10 hover:scale-105 transition-transform active:scale-95"
          >
            已选择: {bodyParts.find(p => p.id === selectedPart)?.name} · 点击记录
          </button>
        )}
      </div>

      {/* Cycle & Inflammation Cards Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Menstrual Cycle Card */}
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col items-center">
          <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cycleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={50}
                  paddingAngle={2}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {cycleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                  <Label
                    content={({ viewBox }) => {
                      const { cx, cy } = viewBox as any;
                      return (
                        <g>
                          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" className="fill-emerald-900 text-lg font-black">
                            14天
                          </text>
                        </g>
                      );
                    }}
                  />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
            <h4 className="text-xs font-bold text-emerald-900">排卵期</h4>
            <p className="text-[8px] text-emerald-800/40 font-bold uppercase tracking-widest mt-0.5">Cycle Day 14</p>
          </div>
        </div>

        {/* Inflammation Card */}
        <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-emerald-900">过往不适部位</h4>
            <Activity size={14} className="text-emerald-500" />
          </div>
          <div className="flex flex-col gap-3">
            {[
              { label: '高频', color: 'bg-red-500', partId: 'head' },
              { label: '关注', color: 'bg-emerald-500', partId: 'chest' },
              { label: '偶尔', color: 'bg-emerald-300', partId: 'pelvis' },
            ].map((item, i) => {
              const part = bodyParts.find(p => p.id === item.partId);
              const severityData = partSeverity[item.partId];
              return (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", item.color)}></div>
                    <span className="text-[10px] font-bold text-emerald-800/60">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-900">
                    {part?.name} {severityData ? `(${severityData.count})` : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={onAddClick}
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-900/20 z-40 hover:scale-110 transition-transform active:scale-95"
      >
        <Plus size={32} />
      </button>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
