/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  PenTool, 
  Sparkles, 
  X, 
  CheckCircle2, 
  ArrowLeft,
  GraduationCap,
  MessageSquareQuote
} from 'lucide-react';
import Markdown from 'react-markdown';
import { QUESTIONS, TOPICS, Question } from './constants';
import { getFeedback } from './services/geminiService';
import { cn } from './lib/utils';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [paraphrase, setParaphrase] = useState('');
  const [thesis, setThesis] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Filter questions by topic
  const filteredQuestions = selectedTopic 
    ? QUESTIONS.filter(q => q.topic === selectedTopic)
    : [];

  const handlePractice = (question: Question) => {
    setSelectedQuestion(question);
    setParaphrase('');
    setThesis('');
    setFeedback(null);
  };

  const handleSubmit = async () => {
    if (!selectedQuestion || !paraphrase || !thesis) return;
    
    setIsAnalyzing(true);
    try {
      const result = await getFeedback(selectedQuestion.questionEn, paraphrase, thesis);
      setFeedback(result);
    } catch (error) {
      setFeedback("Đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setSelectedQuestion(null);
    setParaphrase('');
    setThesis('');
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-black/5 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setSelectedTopic(null); reset(); }}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={20} />
            </div>
            <h1 className="font-semibold text-lg tracking-tight">IELTS Writing Master</h1>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-500">
            <span className="text-indigo-600">Agree/Disagree</span>
            <span>Task 2</span>
            <span>Introduction Practice</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {!selectedQuestion ? (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="text-center space-y-4">
                <h2 className="text-4xl font-light tracking-tight sm:text-5xl">
                  Luyện tập viết <span className="font-semibold text-indigo-600 italic">Mở bài</span>
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                  30 câu hỏi IELTS Writing Task 2 (Agree/Disagree) dành cho người mới bắt đầu. 
                  Sử dụng công thức 2 câu để có một khởi đầu hoàn hảo.
                </p>
              </section>

              {/* Topics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TOPICS.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setSelectedTopic(topic === selectedTopic ? null : topic)}
                    className={cn(
                      "p-6 rounded-2xl text-left transition-all duration-300 border",
                      selectedTopic === topic 
                        ? "bg-white border-indigo-200 shadow-lg ring-1 ring-indigo-100" 
                        : "bg-white border-black/5 hover:border-indigo-200 hover:shadow-md"
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        selectedTopic === topic ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
                      )}>
                        <BookOpen size={20} />
                      </div>
                      <ChevronRight size={18} className={cn(
                        "transition-transform",
                        selectedTopic === topic ? "rotate-90 text-indigo-600" : "text-gray-300"
                      )} />
                    </div>
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-1">Topic</h3>
                    <p className="font-medium text-lg leading-tight">{topic}</p>
                  </button>
                ))}
              </div>

              {/* Questions List */}
              <AnimatePresence>
                {selectedTopic && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white rounded-3xl border border-black/5 p-8 shadow-sm space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">Danh sách câu hỏi: {selectedTopic}</h3>
                        <span className="text-sm text-gray-400 font-mono">{filteredQuestions.length} QUESTIONS</span>
                      </div>
                      <div className="grid gap-4">
                        {filteredQuestions.map((q, idx) => (
                          <div 
                            key={q.id}
                            className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100"
                            onClick={() => handlePractice(q)}
                          >
                            <span className="text-indigo-600 font-mono text-sm pt-1">{String(idx + 1).padStart(2, '0')}</span>
                            <div className="flex-1 space-y-1">
                              <p className="font-medium text-gray-900">{q.questionEn}</p>
                              <p className="text-sm text-gray-500 italic">{q.questionVi}</p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                                <PenTool size={14} />
                                Viết ngay
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="practice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Practice Header */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={reset}
                  className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <h2 className="text-2xl font-semibold">Luyện tập Mở bài</h2>
                  <p className="text-gray-500 text-sm">{selectedQuestion.topic}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Writing Area */}
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl border border-black/5 p-8 shadow-sm space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Question</h3>
                      <p className="text-xl font-medium leading-relaxed">{selectedQuestion.questionEn}</p>
                      <p className="text-gray-500 italic">{selectedQuestion.questionVi}</p>
                    </div>

                    <div className="h-px bg-black/5" />

                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span className="text-sm font-semibold uppercase tracking-widest text-gray-400">Câu 1: Paraphrase</span>
                          <span className="text-xs text-gray-400 italic">Viết lại đề bài bằng ngôn ngữ của bạn</span>
                        </label>
                        <textarea
                          value={paraphrase}
                          onChange={(e) => setParaphrase(e.target.value)}
                          placeholder="It is argued that..."
                          className="w-full h-24 p-4 rounded-xl border border-black/5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none resize-none"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span className="text-sm font-semibold uppercase tracking-widest text-gray-400">Câu 2: Thesis Statement</span>
                          <span className="text-xs text-gray-400 italic">Đưa ra quan điểm rõ ràng (Agree/Disagree)</span>
                        </label>
                        <textarea
                          value={thesis}
                          onChange={(e) => setThesis(e.target.value)}
                          placeholder="I completely agree with this point of view because..."
                          className="w-full h-24 p-4 rounded-xl border border-black/5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none resize-none"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={!paraphrase || !thesis || isAnalyzing}
                      className={cn(
                        "w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all",
                        !paraphrase || !thesis || isAnalyzing
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                      )}
                    >
                      {isAnalyzing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          AI đang phân tích...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Nhận phản hồi từ AI
                        </>
                      )}
                    </button>
                  </div>

                  {/* Formula Guide */}
                  <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100 space-y-4">
                    <div className="flex items-center gap-2 text-indigo-900 font-semibold">
                      <MessageSquareQuote size={18} />
                      Gợi ý công thức
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <p className="font-medium text-indigo-700">Câu 1 (Paraphrase):</p>
                        <p className="text-indigo-600/80 italic">It is argued that [Chủ đề bài viết].</p>
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-indigo-700">Câu 2 (Thesis):</p>
                        <p className="text-indigo-600/80 italic">I completely agree/disagree with this point of view for several reasons.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feedback Area */}
                <div className="space-y-6 sticky top-24">
                  <AnimatePresence mode="wait">
                    {feedback ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-3xl border border-black/5 p-8 shadow-sm space-y-6 overflow-hidden relative"
                      >
                        <div className="absolute top-0 right-0 p-4">
                          <CheckCircle2 className="text-emerald-500" size={24} />
                        </div>
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-emerald-600">AI Feedback</h3>
                        <div className="prose prose-sm prose-indigo max-w-none markdown-body">
                          <Markdown>{feedback}</Markdown>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="h-[400px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-center p-8 space-y-4"
                      >
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                          <Sparkles size={32} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-400">Chưa có phản hồi</p>
                          <p className="text-sm text-gray-300 max-w-[200px]">Hoàn thành bài viết và nhấn nút để nhận nhận xét từ AI</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-black/5 py-12 mt-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-gray-500">
              <GraduationCap size={14} />
            </div>
            <span className="font-semibold text-sm text-gray-400 uppercase tracking-widest">IELTS Writing Master</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 • Công cụ luyện tập IELTS Writing Task 2</p>
        </div>
      </footer>
    </div>
  );
}
