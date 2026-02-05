
import React, { useState, useEffect } from 'react';
import { Trophy, Clock, RotateCcw, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface Challenge {
    id: number;
    jumbled: string[];
    original: string;
    hint: string;
}

const CHALLENGES: Challenge[] = [
    {
        id: 1,
        jumbled: ["been", "London", "have", "you", "to", "ever", "?"],
        original: "Have you ever been to London?",
        hint: "Thì hiện tại hoàn thành (Present Perfect)"
    },
    {
        id: 2,
        jumbled: ["if", "rain", "stay", "we", "will", "home", "it", "s"],
        original: "If it rains we will stay home",
        hint: "Câu điều kiện loại 1 (First Conditional)"
    },
    {
        id: 3,
        jumbled: ["used", "to", "go", "swimming", "I"],
        original: "I used to go swimming",
        hint: "Thói quen trong quá khứ (Used to)"
    }
];

export const DailyChallenge = () => {
    const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
    const [userOrder, setUserOrder] = useState<string[]>([]);
    const [availableWords, setAvailableWords] = useState<string[]>([]);
    const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
    const [streak, setStreak] = useState(0);

    useEffect(() => {
        loadNewChallenge();
    }, []);

    const loadNewChallenge = () => {
        const random = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
        setCurrentChallenge(random);
        setAvailableWords([...random.jumbled].sort(() => Math.random() - 0.5));
        setUserOrder([]);
        setResult(null);
    };

    const handleWordClick = (word: string, index: number) => {
        // Move from available to userOrder
        const newAvailable = [...availableWords];
        newAvailable.splice(index, 1);
        setAvailableWords(newAvailable);
        setUserOrder([...userOrder, word]);
        setResult(null);
    };

    const handleRemoveWord = (word: string, index: number) => {
        // Move back from userOrder to available
        const newUserOrder = [...userOrder];
        newUserOrder.splice(index, 1);
        setUserOrder(newUserOrder);
        setAvailableWords([...availableWords, word]);
        setResult(null);
    };

    const checkAnswer = () => {
        if (!currentChallenge) return;

        // Simple check: join words and compare (ignoring case/punctuation for simplicity if needed, but here exact match)
        // Note: The data has punctuation as separate tokens sometimes, or attached. 
        // Let's assume strict token matching for now.

        const submitted = userOrder.join(' ');
        // Remove punctuation for looser check if needed, but let's try strict first
        // Actually, looking at the data: "London" "London?" -> split logic
        // Let's just normalize for the "game" feel

        // Normalize: Remove spaces, convert to lower case for comparison? 
        // Or just check if the sequence matches exactly what the original sentence is.

        const normalize = (s: string) => s.replace(/[?.!]/g, '').toLowerCase().replace(/\s+/g, '');
        const isCorrect = normalize(submitted) === normalize(currentChallenge.original);

        if (isCorrect) {
            setResult('correct');
            setStreak(s => s + 1);
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } else {
            setResult('wrong');
            setStreak(0);
        }
    };

    if (!currentChallenge) return <div>Loading...</div>;

    return (
        <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 rounded-3xl shadow-2xl mx-auto max-w-2xl text-white">
            <div className="bg-white/10 backdrop-blur-md rounded-[20px] p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-2">
                        <Trophy className="text-yellow-300" />
                        <span className="font-bold text-lg">Daily Challenge</span>
                    </div>
                    <div className="bg-white/20 px-4 py-1 rounded-full text-sm font-bold">
                        🔥 Streak: {streak}
                    </div>
                </div>

                <div className="mb-8 text-center">
                    <p className="text-white/60 mb-2 text-sm uppercase font-bold tracking-wider">Sắp xếp thành câu đúng</p>
                    <p className="text-blue-100 italic text-sm mb-4">Gợi ý: {currentChallenge.hint}</p>

                    {/* Answer Area */}
                    <div className="min-h-[80px] bg-black/20 rounded-2xl p-4 flex flex-wrap gap-2 justify-center items-center mb-4 border border-white/10">
                        {userOrder.length === 0 && <span className="text-white/30 text-sm">Chọn từ bên dưới...</span>}
                        <AnimatePresence>
                            {userOrder.map((word, idx) => (
                                <motion.button
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    key={`${word}-${idx}`}
                                    onClick={() => handleRemoveWord(word, idx)}
                                    className="bg-white text-indigo-600 font-bold px-3 py-1.5 rounded-lg shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors"
                                >
                                    {word}
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Word Bank */}
                    <div className="flex flex-wrap gap-2 justify-center min-h-[60px]">
                        <AnimatePresence>
                            {availableWords.map((word, idx) => (
                                <motion.button
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    key={`${word}-${idx}`}
                                    onClick={() => handleWordClick(word, idx)}
                                    className="bg-white/20 hover:bg-white/40 text-white font-medium px-4 py-2 rounded-xl transition-all border border-white/10"
                                >
                                    {word}
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex justify-between items-center mt-6">
                    <button
                        onClick={loadNewChallenge}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        title="Đổi câu hỏi"
                    >
                        <RotateCcw size={20} />
                    </button>

                    {result === 'correct' ? (
                        <div className="flex items-center space-x-4 animate-in zoom-in duration-300">
                            <span className="font-bold text-green-300 flex items-center">
                                <Check size={20} className="mr-1" /> Chính xác!
                            </span>
                            <button
                                onClick={loadNewChallenge}
                                className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold hover:scale-105 transition-transform"
                            >
                                Tiếp tục
                            </button>
                        </div>
                    ) : result === 'wrong' ? (
                        <div className="flex items-center space-x-4 animate-in slide-in-from-right duration-300">
                            <span className="font-bold text-red-300 flex items-center">
                                <X size={20} className="mr-1" /> Sai rồi
                            </span>
                            <button
                                onClick={checkAnswer}
                                className="bg-white/20 text-white px-6 py-2 rounded-xl font-bold hover:bg-white/30 transition-colors"
                            >
                                Thử lại
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={checkAnswer}
                            disabled={userOrder.length === 0}
                            className={`px-8 py-3 rounded-xl font-bold transition-all shadow-lg ${userOrder.length > 0
                                    ? 'bg-white text-indigo-600 hover:scale-105'
                                    : 'bg-black/20 text-white/40 cursor-not-allowed'
                                }`}
                        >
                            Kiểm tra
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
