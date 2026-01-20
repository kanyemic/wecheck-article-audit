import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  Link as LinkIcon, 
  RefreshCw, 
  Wand2, 
  Edit3, 
  ArrowLeft,
  CheckCheck,
  Eye,
  Loader2,
  FileCheck
} from 'lucide-react';
import { NavBar } from './components/NavBar';
import { ReviewCard } from './components/ReviewCard';
import { analyzeArticle } from './services/geminiService';
import { ReviewSegment, ReviewStatus, AuditStats } from './types';
import { TABS, MOCK_URL } from './constants';

const App = () => {
  // State
  const [activeTab, setActiveTab] = useState(TABS.AUDIT);
  const [viewState, setViewState] = useState<'input' | 'loading' | 'results'>('input');
  const [urlInput, setUrlInput] = useState('');
  const [segments, setSegments] = useState<ReviewSegment[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Computed Stats
  const pendingCount = segments.filter(s => s.status === ReviewStatus.PENDING).length;
  const totalIssues = segments.length;
  
  const handleStartAudit = async () => {
    if (!urlInput.trim()) return;
    
    setViewState('loading');
    // Call Gemini API
    const results = await analyzeArticle(urlInput);
    setSegments(results);
    setViewState('results');
  };

  const handleAccept = (id: string) => {
    setSegments(prev => prev.map(s => s.id === id ? { ...s, status: ReviewStatus.ACCEPTED } : s));
  };

  const handleReject = (id: string) => {
    setSegments(prev => prev.map(s => s.id === id ? { ...s, status: ReviewStatus.REJECTED } : s));
  };

  const handleUndo = (id: string) => {
    setSegments(prev => prev.map(s => s.id === id ? { ...s, status: ReviewStatus.PENDING } : s));
  };

  const handleAcceptAll = () => {
    setSegments(prev => prev.map(s => s.status === ReviewStatus.PENDING ? { ...s, status: ReviewStatus.ACCEPTED } : s));
  };

  const resetAudit = () => {
    setViewState('input');
    setSegments([]);
    setUrlInput('');
  };

  // --- Views ---

  // 1. Input View
  const renderInputView = () => (
    <div className="flex-1 flex flex-col p-4 pt-4 animate-fade-in relative z-10 bg-[#ededed]">
       <div className="flex items-center justify-between mb-6 px-1">
          <h1 className="text-lg font-bold text-gray-900">文章审核</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-black/5 transition-colors">
            <Menu className="text-gray-900" size={20} />
          </button>
       </div>

       <div className="bg-white rounded-xl shadow-sm p-8 flex flex-col gap-8 mb-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Wand2 size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">智能纠错 & 润色</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              支持公众号、文档链接。<br/>AI 将自动检测错别字、标点及敏感词。
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <LinkIcon className="text-gray-400" size={20} />
            </div>
            <input 
              type="url" 
              placeholder="在此粘贴文章链接" 
              className="w-full pl-10 pr-16 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-gray-900 placeholder-gray-400"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStartAudit()}
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <button 
                className="px-2 py-1 text-primary hover:bg-primary/5 rounded text-xs font-bold transition-colors"
                onClick={async () => {
                   try {
                     const text = await navigator.clipboard.readText();
                     setUrlInput(text || MOCK_URL);
                   } catch (e) {
                     setUrlInput(MOCK_URL);
                   }
                }}
              >
                粘贴
              </button>
            </div>
          </div>

          <button 
            onClick={handleStartAudit}
            disabled={!urlInput}
            className="w-full h-12 bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
             <Wand2 size={18} />
             开始诊断
          </button>
       </div>

       <div className="px-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">最近记录</h3>
            <button className="text-xs text-primary font-medium">查看全部</button>
          </div>
          <div className="space-y-3">
             {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm active:scale-[0.99] transition-transform cursor-pointer">
                   <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 shrink-0">
                      <FileCheck size={20} />
                   </div>
                   <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">2024年微信生态趋势报告.pdf</p>
                      <p className="text-xs text-gray-400 mt-0.5">2小时前 • 发现 12 个问题</p>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );

  // 2. Loading View
  const renderLoadingView = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-8 animate-fade-in text-center bg-[#ededed]">
       <div className="relative mb-6">
         <Loader2 size={40} className="text-primary animate-spin relative z-10" />
       </div>
       <h2 className="text-lg font-bold text-gray-900 mb-2">正在分析文章</h2>
       <p className="text-xs text-gray-500">AI 正在逐段扫描错别字、语气和格式问题...</p>
    </div>
  );

  // 3. Results View
  const renderResultsView = () => (
    <div className="flex flex-col h-full bg-[#ededed]">
       {/* Header */}
       <header className="sticky top-0 z-30 w-full glass-effect border-b border-gray-200/50 transition-all">
          <div className="flex items-center justify-between px-4 h-[50px]">
            <button 
              onClick={resetAudit}
              className="flex size-10 items-center justify-start text-gray-900 -ml-2"
            >
               <ArrowLeft size={22} />
            </button>
            <h2 className="text-base font-bold text-gray-900">审核报告</h2>
            <div className="flex size-10 items-center justify-end">
               <button className="text-gray-900">
                 <Menu size={22} />
               </button>
            </div>
          </div>

          <div className="px-4 pb-3">
            <div className="relative flex w-full items-center rounded-lg bg-white border-none shadow-sm h-9 overflow-hidden">
               <div className="pl-3 pr-2 text-gray-400">
                  <LinkIcon size={14} />
               </div>
               <input 
                  className="flex-1 w-full bg-transparent border-none text-xs text-gray-600 focus:ring-0 h-9 px-0 truncate" 
                  readOnly 
                  value={urlInput} 
               />
            </div>
          </div>

          <div className="flex px-4 pb-3 gap-3 overflow-x-auto no-scrollbar">
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-white shrink-0 shadow-sm">
                <Wand2 size={12} />
                <span className="text-xs font-medium">综合评分 85</span>
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white text-gray-600 shrink-0 shadow-sm">
                <Edit3 size={12} />
                <span className="text-xs font-medium">{totalIssues} 处待优化</span>
             </div>
          </div>
       </header>

       {/* Content List */}
       <main ref={scrollRef} className="flex-1 overflow-y-auto w-full p-4 pb-32 space-y-3">
          {segments.map((segment, index) => (
             <div key={segment.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <ReviewCard 
                  segment={segment} 
                  index={index} 
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onUndo={handleUndo}
                />
             </div>
          ))}
       </main>

       {/* Floating Action Bar */}
       <div className="absolute bottom-[70px] z-30 w-full p-4 pointer-events-none">
          <div className="flex gap-3 pointer-events-auto max-w-[480px] mx-auto">
             <button className="flex-1 h-11 bg-white text-gray-900 rounded-lg font-bold text-sm shadow-md border border-gray-100 active:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <Eye size={18} />
                预览
             </button>
             {pendingCount > 0 && (
                <button 
                  onClick={handleAcceptAll}
                  className="flex-[2] h-11 bg-primary text-white rounded-lg font-bold text-sm shadow-md shadow-primary/20 active:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                >
                   <CheckCheck size={18} />
                   一键采纳 ({pendingCount})
                </button>
             )}
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-[#ededed] text-gray-900 font-sans overflow-hidden">
      {activeTab === TABS.AUDIT && (
        <>
          {viewState === 'input' && renderInputView()}
          {viewState === 'loading' && renderLoadingView()}
          {viewState === 'results' && renderResultsView()}
        </>
      )}
      
      {activeTab !== TABS.AUDIT && (
         <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
            功能开发中...
         </div>
      )}

      <NavBar currentTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;