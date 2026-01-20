import React from 'react';
import { History, FileCheck, User } from 'lucide-react';
import { TABS } from '../constants';

interface NavBarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ currentTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 pb-[env(safe-area-inset-bottom)] shadow-sm">
      <div className="grid grid-cols-3 h-[56px] max-w-[480px] mx-auto">
        <button
          onClick={() => onTabChange(TABS.HISTORY)}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
            currentTab === TABS.HISTORY ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <History size={22} strokeWidth={currentTab === TABS.HISTORY ? 2.5 : 2} />
          <span className="text-[10px] font-medium">历史</span>
        </button>

        <button
          onClick={() => onTabChange(TABS.AUDIT)}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
            currentTab === TABS.AUDIT ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <FileCheck size={22} className={currentTab === TABS.AUDIT ? 'fill-current' : ''} />
          <span className="text-[10px] font-medium">审核</span>
        </button>

        <button
          onClick={() => onTabChange(TABS.PROFILE)}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
            currentTab === TABS.PROFILE ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <User size={22} strokeWidth={currentTab === TABS.PROFILE ? 2.5 : 2} />
          <span className="text-[10px] font-medium">我的</span>
        </button>
      </div>
    </nav>
  );
};