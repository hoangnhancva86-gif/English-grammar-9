
import React, { useState, useEffect } from 'react';
import { X, Key, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const MODELS = [
    { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', desc: 'Fastest & Efficient (Default)', recommended: true },
    { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro', desc: 'Higher quality reasoning', recommended: false },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', desc: 'Stable backup', recommended: false },
];

export const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
    const [apiKey, setApiKey] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const key = localStorage.getItem('GS9_API_KEY');
        if (key) setApiKey(key);
    }, [isOpen]);

    const handleSave = () => {
        if (!apiKey.trim()) return;
        localStorage.setItem('GS9_API_KEY', apiKey.trim());
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            onClose();
        }, 1000);
    };

    const clearKey = () => {
        localStorage.removeItem('GS9_API_KEY');
        setApiKey('');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
                    >
                        {/* Header */}
                        <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Cài đặt AI</h2>
                                <p className="text-sm text-gray-500">Quản lý kết nối và mô hình</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>

                        <div className="p-8 space-y-8">
                            {/* API Key Section */}
                            <div className="space-y-4">
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">
                                    Google Gemini API Key <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Key size={18} className="text-gray-400" />
                                    </div>
                                    <input
                                        type="password"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        placeholder="Nhập khóa API (bắt đầu bằng AIza...)"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-mono text-sm"
                                    />
                                </div>

                                <div className="flex justify-between items-center text-xs">
                                    <a
                                        href="https://aistudio.google.com/api-keys"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600 hover:underline font-semibold flex items-center"
                                    >
                                        👉 Lấy API Key miễn phí tại đây
                                    </a>
                                    {apiKey && (
                                        <button onClick={clearKey} className="text-red-500 hover:underline">Xóa key</button>
                                    )}
                                </div>

                                {!apiKey && (
                                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-start space-x-2">
                                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                                        <span>Bạn cần nhập API Key để sử dụng tính năng Chat và Giải thích.</span>
                                    </div>
                                )}
                            </div>

                            {/* Models Section (Read-only for info) */}
                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">
                                    Mô hình AI đang sử dụng
                                </label>
                                <div className="grid grid-cols-1 gap-2">
                                    {MODELS.map((m, idx) => (
                                        <div
                                            key={m.id}
                                            className={`p-3 rounded-xl border flex items-center justify-between ${idx === 0
                                                    ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-500' // Highlight Default
                                                    : 'bg-white border-gray-100 opacity-60'
                                                }`}
                                        >
                                            <div>
                                                <div className="flex items-center space-x-2">
                                                    <span className={`font-bold text-sm ${idx === 0 ? 'text-blue-800' : 'text-gray-600'}`}>
                                                        {m.name}
                                                    </span>
                                                    {m.recommended && (
                                                        <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                                                            Active
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-400 mt-0.5">{m.desc}</div>
                                            </div>
                                            {idx > 0 && <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold uppercase">Fallback {idx}</span>}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-gray-400 italic text-center mt-2">
                                    Hệ thống sẽ tự động chuyển đổi mô hình (Fallback) nếu gặp sự cố.
                                </p>
                            </div>

                            {/* Action */}
                            <button
                                onClick={handleSave}
                                disabled={!apiKey}
                                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 transition-all ${saved
                                        ? 'bg-green-500 text-white'
                                        : apiKey
                                            ? 'gradient-primary text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                {saved ? (
                                    <>
                                        <Check size={24} />
                                        <span>Đã lưu thành công!</span>
                                    </>
                                ) : (
                                    <span>Lưu cài đặt</span>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
