import React from 'react';
import { clsx } from 'clsx';
import { ChatMessage } from '../../types';
import { UserIcon, CpuChipIcon, ClipboardIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { Button } from './Button';

interface ChatBubbleProps {
  message: ChatMessage;
  onCopy: (content: string) => void;
  onDownload: (message: ChatMessage) => void;
}

export function ChatBubble({ message, onCopy, onDownload }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={clsx(
      'flex gap-3 p-4 group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
      isUser ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-gray-900'
    )}>
      {/* Avatar */}
      <div className={clsx(
        'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
        isUser 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
      )}>
        {isUser ? (
          <UserIcon className="w-5 h-5" />
        ) : (
          <CpuChipIcon className="w-5 h-5" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm text-gray-900 dark:text-gray-100">
            {isUser ? 'You' : (message.model || 'Assistant')}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {timestamp}
          </span>
        </div>
        
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed">
            {message.content}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCopy(message.content)}
            className="text-xs"
          >
            <ClipboardIcon className="w-3 h-3 mr-1" />
            Copy
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDownload(message)}
            className="text-xs"
          >
            <ArrowDownTrayIcon className="w-3 h-3 mr-1" />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}