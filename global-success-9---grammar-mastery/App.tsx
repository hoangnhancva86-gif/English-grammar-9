
import React, { useState, useEffect, useMemo } from 'react';
import { UNITS, LEADERBOARD_MOCK } from './constants';
import { View, Unit, UserProgress, Note, GrammarPoint } from './types';
import { ChatWidget } from './components/ChatWidget';
import { DailyChallenge } from './components/DailyChallenge';
import { SettingsModal } from './components/SettingsModal';
import {
  Home,
  BookOpen,
  PenTool,
  BarChart2,
  Trophy,
  Notebook as NotebookIcon,
  ChevronRight,
  Play,
  CheckCircle,
  HelpCircle,
  Plus,
  Trash2,
  X,
  BrainCircuit,
  Settings,
  Gamepad2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

// --- Sub-components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <motion.button
    whileHover={{ x: 4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${active
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
      : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
      }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </motion.button>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-8">
    <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
    {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

// --- Main App Component ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [progress, setProgress] = useState<UserProgress[]>(() => {
    const saved = localStorage.getItem('gs9_progress');
    return saved ? JSON.parse(saved) : [];
  });
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('gs9_notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(!!localStorage.getItem('GS9_API_KEY'));

  // Persistence
  useEffect(() => {
    localStorage.setItem('gs9_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('gs9_notes', JSON.stringify(notes));
  }, [notes]);

  const handleStartLesson = (unit: Unit) => {
    setSelectedUnit(unit);
    setCurrentView('lesson');
  };

  const handleStartQuiz = (unit: Unit) => {
    setSelectedUnit(unit);
    setCurrentView('quiz');
  };

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toLocaleDateString('vi-VN')
    };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const handleQuizFinish = (unitId: number, score: number) => {
    const newProgress: UserProgress = {
      unitId,
      score,
      completedAt: new Date().toLocaleDateString('vi-VN')
    };
    setProgress([...progress, newProgress]);
    if (score >= 80) confetti();
    setCurrentView('stats');
  };

  // Views rendering logic
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard units={UNITS} onStartLesson={handleStartLesson} progress={progress} />;
      case 'lesson':
        return selectedUnit ? (
          <LessonView
            unit={selectedUnit}
            onBack={() => setCurrentView('dashboard')}
            onTakeQuiz={() => handleStartQuiz(selectedUnit)}
          />
        ) : null;
      case 'quiz':
        return selectedUnit ? (
          <QuizView
            unit={selectedUnit}
            onFinish={handleQuizFinish}
            onBack={() => setCurrentView('lesson')}
          />
        ) : null;
      case 'notebook':
        return <NotebookView notes={notes} onAdd={addNote} onDelete={deleteNote} />;
      case 'leaderboard':
        return <LeaderboardView data={LEADERBOARD_MOCK} />;
      case 'stats':
        return <StatsView progress={progress} />;
      case 'challenge':
        return <DailyChallenge />;
      default:
        return <Dashboard units={UNITS} onStartLesson={handleStartLesson} progress={progress} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center text-white shadow-lg">
              <BookOpen size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-500">
              GS9 Mastery
            </span>
          </div>

          <nav className="space-y-2">
            <SidebarItem icon={Home} label="Tổng quan" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
            <SidebarItem icon={Gamepad2} label="Thử thách ngày" active={currentView === 'challenge'} onClick={() => setCurrentView('challenge')} />
            <SidebarItem icon={BarChart2} label="Tiến độ" active={currentView === 'stats'} onClick={() => setCurrentView('stats')} />
            <SidebarItem icon={NotebookIcon} label="Sổ tay" active={currentView === 'notebook'} onClick={() => setCurrentView('notebook')} />
            <SidebarItem icon={Trophy} label="Bảng xếp hạng" active={currentView === 'leaderboard'} onClick={() => setCurrentView('leaderboard')} />
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-gray-100">
          <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
            <p className="text-xs text-orange-600 font-semibold uppercase tracking-wider mb-2">Mục tiêu hôm nay</p>
            <p className="text-sm text-gray-700 mb-3">Hoàn thành bài tập Unit 3 để nhận huy hiệu mới!</p>
            <div className="w-full bg-orange-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full w-[60%]" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen custom-scrollbar">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="md:hidden text-gray-600 p-2"
            >
              <Settings size={20} />
            </button>
            <div className="text-sm font-medium text-gray-500">Chào mừng trở lại, <span className="text-blue-600">Học sinh</span></div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSettingsOpen(true)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${hasApiKey
                  ? 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  : 'text-red-500 bg-red-50 hover:bg-red-100 animate-pulse'
                }`}
            >
              <Settings size={18} />
              {!hasApiKey && <span>Lấy API Key để sử dụng app</span>}
            </button>

            <div className="relative group">
              <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                <BrainCircuit size={22} />
              </button>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">H</div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {renderView()}
        </div>

        <ChatWidget />
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => {
            setIsSettingsOpen(false);
            setHasApiKey(!!localStorage.getItem('GS9_API_KEY'));
          }}
        />
      </main>
    </div>
  );
}

// --- View Components ---

function Dashboard({ units, onStartLesson, progress }: { units: Unit[], onStartLesson: (u: Unit) => void, progress: UserProgress[] }) {
  return (
    <div>
      <SectionHeader title="Lộ trình học tập" subtitle="Các đơn vị bài học bám sát chương trình Global Success 9" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit) => {
          const isDone = progress.some(p => p.unitId === unit.id);
          return (
            <div key={unit.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${isDone ? 'bg-green-500' : 'gradient-primary'}`}>
                  {isDone ? <CheckCircle size={24} /> : <span className="text-xl font-bold">{unit.id}</span>}
                </div>
                {isDone && <span className="bg-green-100 text-green-600 text-xs font-bold px-2 py-1 rounded-full uppercase">Đã học</span>}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">{unit.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{unit.subtitle}</p>
              <button
                onClick={() => onStartLesson(unit)}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl border-2 border-blue-500 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                <span>Vào học ngay</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LessonView({ unit, onBack, onTakeQuiz }: { unit: Unit, onBack: () => void, onTakeQuiz: () => void }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="text-blue-600 flex items-center space-x-2 mb-6 hover:underline">
        <Home size={18} />
        <span>Trở về</span>
      </button>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden mb-8">
        <div className="gradient-primary p-8 text-white">
          <div className="flex items-center space-x-4 mb-2 opacity-80">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase">Lý thuyết</span>
            <span className="text-sm">Global Success 9</span>
          </div>
          <h1 className="text-3xl font-bold">{unit.title}</h1>
          <p className="text-blue-100 mt-2 text-lg italic">{unit.subtitle}</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {unit.grammarPoints.map((point) => (
                <div key={point.id} className="border-l-4 border-blue-500 pl-6 py-2">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800">{point.title}</h2>
                  </div>
                  <p className="text-gray-600 mb-4 bg-gray-50 p-4 rounded-xl italic">"{point.description}"</p>
                  <div className="prose prose-blue max-w-none whitespace-pre-wrap text-gray-700">
                    {point.content}
                  </div>
                  {point.videoUrl && (
                    <div className="mt-6 aspect-video rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                      <iframe className="w-full h-full" src={point.videoUrl} title="Grammar Video" allowFullScreen></iframe>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 sticky top-24">
                <h3 className="font-bold text-blue-800 mb-4 flex items-center space-x-2">
                  <Play size={18} className="fill-blue-800" />
                  <span>Sẵn sàng thực hành?</span>
                </h3>
                <p className="text-sm text-blue-600 mb-6 leading-relaxed">
                  Lý thuyết chỉ là bước đầu. Hãy bắt đầu làm bài tập ngay để nắm vững kiến thức nhé!
                </p>
                <button
                  onClick={onTakeQuiz}
                  className="w-full gradient-accent text-white py-3 rounded-xl font-bold shadow-lg shadow-orange-100 hover:scale-105 transition-transform"
                >
                  Làm bài tập ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuizView({ unit, onFinish, onBack }: { unit: Unit, onFinish: (id: number, score: number) => void, onBack: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>(new Array(unit.quizzes.length).fill(''));
  const [showResult, setShowResult] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuiz = unit.quizzes[currentIdx];

  const handleSelect = (ans: string) => {
    if (isSubmitted) return;
    const newAns = [...answers];
    newAns[currentIdx] = ans;
    setAnswers(newAns);
  };

  const handleNext = () => {
    if (currentIdx < unit.quizzes.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsSubmitted(true);
      setShowResult(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    unit.quizzes.forEach((q, i) => {
      if (answers[i].trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) correct++;
    });
    return Math.round((correct / unit.quizzes.length) * 100);
  };

  if (showResult) {
    const score = calculateScore();
    return (
      <div className="max-w-2xl mx-auto py-12 text-center animate-in zoom-in duration-500">
        <div className="w-32 h-32 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center text-white shadow-2xl">
          <Trophy size={64} />
        </div>
        <h2 className="text-4xl font-black text-gray-800 mb-2">Hoàn thành!</h2>
        <p className="text-gray-500 mb-8 text-xl">Điểm số của bạn là: <span className={`font-bold ${score >= 80 ? 'text-green-600' : 'text-orange-600'}`}>{score}/100</span></p>

        <div className="space-y-4 mb-12 text-left">
          {unit.quizzes.map((q, i) => (
            <div key={q.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-2 mb-2">
                {answers[i].trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
                  ? <CheckCircle className="text-green-500" size={18} />
                  : <HelpCircle className="text-red-500" size={18} />}
                <span className="font-bold">Câu {i + 1}</span>
              </div>
              <p className="mb-2 text-gray-700">{q.question}</p>
              <p className="text-sm text-gray-500">Đáp án của bạn: <span className="font-medium">{answers[i]}</span></p>
              <p className="text-sm text-green-600 font-bold">Đáp án đúng: {q.correctAnswer}</p>
              <div className="mt-4 p-3 bg-blue-50 rounded-xl text-sm text-blue-700 italic border border-blue-100">
                {q.explanation}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => onFinish(unit.id, score)}
          className="gradient-primary text-white px-12 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform"
        >
          Tiếp tục
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="text-gray-500 flex items-center space-x-1">
          <X size={20} />
          <span>Thoát</span>
        </button>
        <div className="flex-1 mx-8 bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-500"
            style={{ width: `${((currentIdx + 1) / unit.quizzes.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold text-gray-500">{currentIdx + 1}/{unit.quizzes.length}</span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 min-h-[400px] flex flex-col">
        <span className="text-xs font-bold text-blue-600 uppercase mb-2">Câu hỏi {currentIdx + 1}</span>
        <h2 className="text-2xl font-bold text-gray-800 mb-8">{currentQuiz.question}</h2>

        <div className="flex-1 space-y-3">
          {currentQuiz.type === 'mcq' && currentQuiz.options?.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group ${answers[currentIdx] === opt ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-gray-100 hover:border-blue-200 text-gray-600'
                }`}
            >
              <span className="font-medium">{opt}</span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${answers[currentIdx] === opt ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                }`}>
                {answers[currentIdx] === opt && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
            </button>
          ))}

          {currentQuiz.type === 'rewrite' && (
            <textarea
              value={answers[currentIdx]}
              onChange={(e) => handleSelect(e.target.value)}
              placeholder="Nhập câu trả lời của bạn tại đây..."
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none min-h-[120px] transition-colors"
            />
          )}
        </div>

        <button
          disabled={!answers[currentIdx]}
          onClick={handleNext}
          className={`mt-12 w-full py-4 rounded-2xl font-bold transition-all ${answers[currentIdx] ? 'gradient-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
        >
          {currentIdx === unit.quizzes.length - 1 ? 'Nộp bài' : 'Tiếp theo'}
        </button>
      </div>
    </div>
  );
}

function NotebookView({ notes, onAdd, onDelete }: { notes: Note[], onAdd: (t: string, c: string) => void, onDelete: (id: string) => void }) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (title && content) {
      onAdd(title, content);
      setTitle('');
      setContent('');
      setIsAdding(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <SectionHeader title="Sổ tay cá nhân" subtitle="Lưu trữ những cấu trúc quan trọng của riêng bạn" />
        <button
          onClick={() => setIsAdding(true)}
          className="gradient-primary text-white px-6 py-2 rounded-xl flex items-center space-x-2 font-bold shadow-lg shadow-blue-100"
        >
          <Plus size={20} />
          <span>Thêm ghi chú</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl border-2 border-blue-100 mb-8 shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-xl font-bold border-b border-gray-100 pb-2 mb-4 focus:outline-none focus:border-blue-500"
            placeholder="Tiêu đề (VD: Câu điều kiện loại 1)"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-32 focus:outline-none custom-scrollbar"
            placeholder="Nội dung ghi chú..."
          />
          <div className="flex justify-end space-x-4 mt-4">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-500 font-bold">Hủy</button>
            <button onClick={handleSave} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">Lưu lại</button>
          </div>
        </div>
      )}

      {notes.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
          <NotebookIcon size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Chưa có ghi chú nào. Hãy tạo cái đầu tiên!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notes.map(note => (
            <div key={note.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative group hover:shadow-md transition-shadow">
              <button
                onClick={() => onDelete(note.id)}
                className="absolute top-4 right-4 text-red-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={18} />
              </button>
              <span className="text-xs text-blue-500 font-bold mb-2 block">{note.createdAt}</span>
              <h4 className="text-lg font-bold text-gray-800 mb-2">{note.title}</h4>
              <p className="text-gray-600 text-sm whitespace-pre-wrap">{note.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatsView({ progress }: { progress: UserProgress[] }) {
  const chartData = useMemo(() => {
    return progress.slice(-10).map((p, i) => ({
      name: `Unit ${p.unitId}`,
      score: p.score
    }));
  }, [progress]);

  const avgScore = useMemo(() => {
    if (progress.length === 0) return 0;
    return Math.round(progress.reduce((acc, curr) => acc + curr.score, 0) / progress.length);
  }, [progress]);

  return (
    <div>
      <SectionHeader title="Thống kê học tập" subtitle="Phân tích chi tiết quá trình rèn luyện của bạn" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
          <span className="text-gray-500 text-sm font-semibold uppercase mb-4">Điểm trung bình</span>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
              <circle
                cx="64" cy="64" r="58"
                stroke="#4A90E2" strokeWidth="12" fill="transparent"
                strokeDasharray={364.4}
                strokeDashoffset={364.4 - (364.4 * avgScore) / 100}
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute text-3xl font-black text-gray-800">{avgScore}%</span>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm min-h-[300px]">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Lịch sử điểm 10 bài gần nhất</h3>
          {progress.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    cursor={{ stroke: '#4A90E2', strokeWidth: 2 }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#4A90E2" strokeWidth={4} dot={{ r: 6, fill: '#4A90E2', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 italic">Chưa có dữ liệu bài tập</div>
          )}
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Kết quả chi tiết</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-50">
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase">Unit</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase">Ngày hoàn thành</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase text-right">Điểm số</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {progress.map((p, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-bold text-gray-800">Unit {p.unitId}</td>
                  <td className="py-4 text-gray-500 text-sm">{p.completedAt}</td>
                  <td className={`py-4 text-right font-black ${p.score >= 80 ? 'text-green-500' : 'text-orange-500'}`}>
                    {p.score}%
                  </td>
                </tr>
              ))}
              {progress.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-400">Hãy bắt đầu bài tập đầu tiên để thấy kết quả tại đây!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function LeaderboardView({ data }: { data: any[] }) {
  return (
    <div>
      <SectionHeader title="Bảng xếp hạng" subtitle="Những chiến binh chăm chỉ nhất tuần này" />
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="gradient-primary p-8 text-white flex justify-between items-end">
          <div>
            <h3 className="text-2xl font-bold">Hạng của bạn: --</h3>
            <p className="opacity-80">Tiếp tục cố gắng để lọt top 10 nhé!</p>
          </div>
          <Trophy size={48} className="opacity-30" />
        </div>
        <div className="p-4">
          {data.map((user) => (
            <div key={user.rank} className="flex items-center p-4 hover:bg-gray-50 rounded-2xl transition-colors">
              <div className={`w-10 h-10 flex items-center justify-center font-bold text-lg rounded-full mr-4 ${user.rank === 1 ? 'bg-yellow-100 text-yellow-600' :
                user.rank === 2 ? 'bg-gray-100 text-gray-600' :
                  user.rank === 3 ? 'bg-orange-100 text-orange-600' : 'text-gray-400'
                }`}>
                {user.rank}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">{user.name}</h4>
                <p className="text-xs text-gray-400">Đã hoàn thành 12 Unit</p>
              </div>
              <div className="text-right">
                <div className="text-blue-600 font-black">{user.score}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase">Điểm</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
