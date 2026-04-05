/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { LayoutGrid, PlusCircle, ClipboardList, Users, User } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Record from './components/Record';
import MedicalRecords from './components/MedicalRecords';
import Community from './components/Community';
import Profile from './components/Profile';
import SplashScreen from './components/SplashScreen';
import CalendarView from './components/CalendarView';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showSplash, setShowSplash] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);
  const [symptoms, setSymptoms] = useState<any[]>([
    {
      id: 'mock-s1',
      timestamp: '2026-03-10T10:30:00Z',
      symptoms: [{ id: 'headache', name: '头痛', category: '神经', part: 'head' }],
      severity: 4,
      duration: '2小时',
      factors: '工作压力大',
      feelings: '太阳穴跳痛'
    },
    {
      id: 'mock-s2',
      timestamp: '2026-03-15T14:20:00Z',
      symptoms: [{ id: 'gastritis', name: '胃炎', category: '消化', part: 'abdomen' }],
      severity: 6,
      duration: '3小时',
      factors: '辛辣饮食',
      feelings: '胃部灼烧感'
    },
    {
      id: 'mock-s3',
      timestamp: '2026-03-22T09:00:00Z',
      symptoms: [{ id: 'insomnia', name: '失眠', category: '睡眠', part: 'head' }],
      severity: 7,
      duration: '一整晚',
      factors: '咖啡因摄入过多',
      feelings: '大脑兴奋无法入睡'
    },
    {
      id: 'mock-s4',
      timestamp: '2026-03-28T16:45:00Z',
      symptoms: [{ id: 'eczema', name: '湿疹', category: '皮肤', part: 'abdomen' }],
      severity: 3,
      duration: '持续性',
      factors: '换季过敏',
      feelings: '局部瘙痒红肿'
    },
    {
      id: 'mock-s5',
      timestamp: '2026-04-01T11:15:00Z',
      symptoms: [{ id: 'fatigue', name: '疲劳', category: '全身', part: 'chest' }],
      severity: 5,
      duration: '半天',
      factors: '睡眠不足',
      feelings: '浑身乏力，提不起精神'
    },
    {
      id: 'mock-s6',
      timestamp: '2026-04-02T20:30:00Z',
      symptoms: [{ id: 'bloating', name: '腹胀', category: '消化', part: 'abdomen' }],
      severity: 4,
      duration: '1小时',
      factors: '晚餐过饱',
      feelings: '肚子胀气不舒服'
    },
    {
      id: 'mock-s7',
      timestamp: '2026-04-03T08:00:00Z',
      symptoms: [{ id: 'toothache', name: '牙痛', category: '口腔', part: 'head' }],
      severity: 8,
      duration: '持续性',
      factors: '上火',
      feelings: '牙龈肿痛，不敢咀嚼'
    }
  ]);
  const [discomfortRecords, setDiscomfortRecords] = useState<any[]>([
    {
      id: 'mock-d1',
      timestamp: '2026-03-05T15:00:00Z',
      part: 'neck',
      partName: '颈部',
      painIndex: 5,
      duration: '1小时',
      factors: '长时间低头看手机',
      feelings: '颈部僵硬，酸痛'
    },
    {
      id: 'mock-d2',
      timestamp: '2026-03-12T18:30:00Z',
      part: 'left-shoulder',
      partName: '左肩',
      painIndex: 4,
      duration: '45分钟',
      factors: '侧卧姿势不当',
      feelings: '肩膀发沉'
    },
    {
      id: 'mock-d3',
      timestamp: '2026-03-18T10:00:00Z',
      part: 'pelvis',
      partName: '盆腔',
      painIndex: 6,
      duration: '2小时',
      cycle: '经期前',
      factors: '受凉',
      feelings: '下腹坠胀感'
    },
    {
      id: 'mock-d4',
      timestamp: '2026-03-25T21:00:00Z',
      part: 'right-leg',
      partName: '右腿',
      painIndex: 3,
      duration: '30分钟',
      factors: '运动过量',
      feelings: '小腿肌肉酸胀'
    },
    {
      id: 'mock-d5',
      timestamp: '2026-03-30T14:00:00Z',
      part: 'chest',
      partName: '胸部',
      painIndex: 2,
      duration: '10分钟',
      factors: '情绪波动',
      feelings: '胸口发闷'
    },
    {
      id: 'mock-d6',
      timestamp: '2026-04-01T09:30:00Z',
      part: 'right-shoulder',
      partName: '右肩',
      painIndex: 5,
      duration: '1小时',
      factors: '鼠标手/肩周劳损',
      feelings: '活动受限'
    },
    {
      id: 'mock-d7',
      timestamp: '2026-04-03T16:00:00Z',
      part: 'left-leg',
      partName: '左腿',
      painIndex: 4,
      duration: '1小时',
      factors: '久坐',
      feelings: '腿部发麻'
    },
    {
      id: 'mock-d8',
      timestamp: '2026-04-04T10:00:00Z',
      part: 'abdomen',
      partName: '腹部',
      painIndex: 5,
      duration: '2小时',
      factors: '冷饮摄入',
      feelings: '隐隐作痛'
    }
  ]);
  const [dietRecords, setDietRecords] = useState<any[]>([
    {
      id: 'mock-diet-1',
      timestamp: '2026-04-04T12:30:00Z',
      type: 'diet',
      title: '午餐',
      foods: [
        { name: '三文鱼', type: 'anti-inflammatory' },
        { name: '西兰花', type: 'anti-inflammatory' },
        { name: '糙米饭', type: 'neutral' }
      ],
      notes: '清淡饮食，感觉不错'
    },
    {
      id: 'mock-diet-2',
      timestamp: '2026-04-05T08:30:00Z',
      type: 'diet',
      title: '早餐',
      foods: [
        { name: '牛角包', type: 'pro-inflammatory' },
        { name: '拿铁咖啡', type: 'neutral' },
        { name: '蓝莓', type: 'anti-inflammatory' }
      ],
      notes: '偶尔放纵一下'
    }
  ]);
  const [initialPart, setInitialPart] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveSymptom = (newSymptom: any) => {
    setSymptoms(prev => [...prev, { ...newSymptom, id: Date.now() }]);
    setActiveTab('dashboard');
  };

  const handleSaveDiscomfort = (record: any) => {
    setDiscomfortRecords(prev => [...prev, record]);
    setActiveTab('dashboard');
  };

  const handleSaveDiet = (record: any) => {
    setDietRecords(prev => [...prev, record]);
    setActiveTab('dashboard');
  };

  const handleAddDiscomfort = (partId: string) => {
    setInitialPart(partId);
    setActiveTab('record');
  };

  const renderContent = () => {
    if (showCalendar) {
      return (
        <CalendarView 
          onBack={() => setShowCalendar(false)} 
          symptoms={symptoms} 
          discomfortRecords={discomfortRecords} 
          dietRecords={dietRecords}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            onAddClick={() => setActiveTab('record')} 
            onAddDiscomfort={handleAddDiscomfort}
            onCalendarClick={() => setShowCalendar(true)}
            symptoms={symptoms} 
            discomfortRecords={discomfortRecords}
            dietRecords={dietRecords}
          />
        );
      case 'record':
        return (
          <Record 
            onSaveSymptom={handleSaveSymptom} 
            onSaveDiscomfort={handleSaveDiscomfort}
            onSaveDiet={handleSaveDiet}
            initialPart={initialPart}
            onClearInitialPart={() => setInitialPart(null)}
          />
        );
      case 'medical':
        return <MedicalRecords onBack={() => setActiveTab('dashboard')} />;
      case 'community':
        return <Community />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard symptoms={symptoms} />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: '看板', icon: LayoutGrid },
    { id: 'record', label: '记录', icon: PlusCircle },
    { id: 'medical', label: '医疗档案', icon: ClipboardList },
    { id: 'community', label: '姐妹说', icon: Users },
    { id: 'profile', label: '我的', icon: User },
  ];

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-[#F0FDF4] pb-20 font-sans text-gray-900">
      <main className="max-w-md mx-auto min-h-screen bg-[#F0FDF4] shadow-sm overflow-x-hidden relative">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 backdrop-blur-xl border-t border-emerald-100/50 flex justify-around py-3 px-2 z-50 rounded-t-3xl shadow-2xl shadow-emerald-900/10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              if (item.id === 'record') setInitialPart(null);
            }}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              activeTab === item.id ? "text-emerald-600 scale-110" : "text-emerald-900/30"
            )}
          >
            <item.icon size={24} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span className="text-[10px] font-bold tracking-wider">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
