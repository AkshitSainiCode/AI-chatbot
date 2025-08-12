import React from 'react';
import { CpuChipIcon } from '@heroicons/react/24/outline';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './ui/Button';

interface HeaderProps {
  onToggleSidebar?: () => void;
  onShowConversation?: () => void;
}

export function Header({ onToggleSidebar, onShowConversation }: HeaderProps) {
  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="lg:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        )}
        <CpuChipIcon className="h-8 w-8 text-blue-600" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          AI 
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="sm"
          onClick={onShowConversation}
          className="sm:inline-flex lg:hidden"
        >
          Prompt answer
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
