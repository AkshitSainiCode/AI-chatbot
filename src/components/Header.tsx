import React from 'react';
import { CpuChipIcon, Bars3Icon } from '@heroicons/react/24/outline';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './ui/Button';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleSidebar}
          className="lg:hidden"
        >
          <Bars3Icon className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-3">
          <CpuChipIcon className="h-8 w-8 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            AI Application
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}