import React from 'react';
import { X, Check, Bot, RotateCcw } from 'lucide-react';
import { ReviewSegment, ReviewStatus, IssueType } from '../types';

interface ReviewCardProps {
  segment: ReviewSegment;
  index: number;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onUndo: (id: string) => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ segment, index, onAccept, onReject, onUndo }) => {
  const isRejected = segment.status === ReviewStatus.REJECTED;
  const isAccepted = segment.status === ReviewStatus.ACCEPTED;
  const isPending = segment.status === ReviewStatus.PENDING;

  // Visual opacity for rejected items
  const containerClass = `group relative flex flex-col rounded-xl overflow-hidden transition-all duration-300 ${
    isRejected 
      ? 'bg-white/60 dark:bg-surface-dark/60 opacity-60 shadow-none border border-transparent' 
      : isAccepted
      ? 'bg-white dark:bg-primary/5 shadow-sm border border-primary/20'
      : 'bg-white dark:bg-surface-dark shadow-sm border border-transparent' // Cleaner look in light mode (no gray border, just shadow)
  }`;

  return (
    <div className={containerClass}>
      {/* Overlay for Rejected State */}
      {isRejected && (
        <div className="absolute inset-0 bg-gray-100/50 dark:bg-black/40 z-10 flex items-center justify-center backdrop-blur-[1px]">
          <div className="bg-red-500/90 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1 animate-fade-in">
            <X size={14} strokeWidth={3} /> 已驳回
          </div>
        </div>
      )}

      {/* Overlay for Accepted State */}
      {isAccepted && (
        <div className="absolute top-3 right-3 z-10">
           <div className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 animate-fade-in">
            <Check size={12} strokeWidth={3} /> 已采纳
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`flex items-center justify-between p-4 pb-2 ${
        isAccepted ? 'bg-primary/[0.02]' : ''
      }`}>
        <div className="flex items-center gap-2">
           <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">
             {index + 1}
           </span>
           <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
             {segment.type}
           </span>
        </div>
        
        {/* Undo Button visible if not pending */}
        {!isPending && (
          <div className="flex gap-1 z-20">
            <button 
              onClick={() => onUndo(segment.id)}
              className="size-7 flex items-center justify-center rounded-full text-gray-400 hover:text-primary hover:bg-gray-100 transition-colors"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`px-4 pb-4 grid grid-cols-1 gap-3 ${isAccepted ? 'bg-primary/[0.02]' : ''}`}>
        {/* Original */}
        <div className="relative">
          <div className="text-sm text-gray-400 line-through decoration-gray-300 decoration-1 whitespace-pre-wrap leading-relaxed">
            {segment.originalText}
          </div>
        </div>

        {/* Suggestion */}
        <div className="relative">
          <div className="text-[15px] text-gray-900 dark:text-white font-medium whitespace-pre-wrap leading-relaxed">
             {segment.suggestedText}
          </div>
          {segment.description && (
             <p className="text-xs text-primary mt-1.5 flex items-center gap-1">
               <Bot size={12} /> {segment.description}
             </p>
          )}
        </div>
      </div>

      {/* Actions (Only for Pending) */}
      {isPending && (
        <div className="grid grid-cols-2 border-t border-gray-100 dark:border-gray-800 divide-x divide-gray-100 dark:divide-gray-800">
          <button 
            onClick={() => onReject(segment.id)}
            className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors active:bg-gray-100"
          >
            <X size={16} /> 忽略
          </button>
          <button 
            onClick={() => onAccept(segment.id)}
            className="flex items-center justify-center gap-2 py-3 text-sm font-bold text-primary hover:bg-primary/5 transition-colors active:bg-primary/10"
          >
            <Check size={16} /> 采纳
          </button>
        </div>
      )}
    </div>
  );
};