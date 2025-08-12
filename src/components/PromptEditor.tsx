import React, { useState } from 'react';
import { ChevronDownIcon, DocumentDuplicateIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useApp } from '../context/AppContext';
import { Button } from './ui/Button';
import clsx from 'clsx';

interface PromptEditorProps {
  onSendPrompt?: () => void;
}

export function PromptEditor({ onSendPrompt }: PromptEditorProps) {
  const {
    currentPrompt,
    setCurrentPrompt,
    templates,
    loadTemplate,
    sendPrompt,
    isLoading
  } = useApp();

  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(templates.map(t => t.category)))];
  const filteredTemplates =
    selectedCategory === 'all'
      ? templates
      : templates.filter(t => t.category === selectedCategory);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt();
    if (onSendPrompt) onSendPrompt();
  };

  const handleTemplateSelect = (template: any) => {
    loadTemplate(template);
    setShowTemplates(false);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg w-full max-w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          Prompt Editor
        </h3>

        <div className="relative">
          <button
            onClick={() => setShowTemplates(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <DocumentDuplicateIcon className="w-4 h-4" />
            Templates
            <ChevronDownIcon className="w-4 h-4" />
          </button>

          {/* Template Modal / Dropdown */}
          {showTemplates && (
            <div
              className={clsx(
                'fixed inset-0 z-50 flex items-center justify-center sm:static sm:inset-auto sm:z-10',
                'bg-black/50 sm:bg-transparent'
              )}
            >
              <div
                className={clsx(
                  'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg',
                  'w-[90vw] sm:w-96 max-h-[90vh] flex flex-col relative'
                )}
              >
                {/* Close button for mobile */}
                <button
                  onClick={() => setShowTemplates(false)}
                  className="absolute right-3 top-3 sm:hidden p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <XMarkIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>

                {/* Categories */}
                <div className="p-3 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
                  <div className="flex gap-2 flex-nowrap">
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={clsx(
                          'px-3 py-1 text-sm rounded-full transition-colors whitespace-nowrap',
                          selectedCategory === category
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        )}
                      >
                        {category === 'all' ? 'All' : category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Template List */}
                <div className="flex-1 overflow-y-auto">
                  {filteredTemplates.map(template => (
                    <button
                      key={template.id}
                      onClick={() => handleTemplateSelect(template)}
                      className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors"
                    >
                      <div className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                        {template.name}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {template.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Editor */}
      <form onSubmit={handleSend} className="flex-1 flex flex-col min-h-[200px]">
        <textarea
          value={currentPrompt}
          onChange={(e) => setCurrentPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className="flex-1 p-4 resize-none border-0 focus:outline-none focus:ring-0 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />

        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-3 justify-between items-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {currentPrompt.length} characters
          </div>

          <Button
            type="submit"
            disabled={!currentPrompt.trim()}
            isLoading={isLoading}
          >
            Send Prompt
          </Button>
        </div>
      </form>
    </div>
  );
}
