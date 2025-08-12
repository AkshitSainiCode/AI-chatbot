import React from 'react';
import { useApp } from '../context/AppContext';
import { ChatBubble } from './ui/ChatBubble';
import { ChatMessage } from '../types';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface ChatAreaProps {
  onClose?: () => void;
}

export function ChatArea({ onClose }: ChatAreaProps) {
  const { messages, isLoading, clearChat } = useApp();

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleDownload = (message: ChatMessage) => {
    const blob = new Blob([JSON.stringify(message, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `message-${message.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          Prompt Answer
        </h3>

        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
              Clear Chat
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center p-8">
            <p className="text-gray-500 dark:text-gray-400">
              Start a conversation by sending a prompt.
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                message={message}
                onCopy={handleCopy}
                onDownload={handleDownload}
              />
            ))}
            {isLoading && (
              <div className="p-4 text-gray-500 dark:text-gray-400">
                Assistant is typing...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
