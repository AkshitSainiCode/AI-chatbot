import React, { useState } from 'react';
import { ChevronDownIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import { useApp } from '../context/AppContext';
import { Button } from './ui/Button';
import { clsx } from 'clsx';

export function PromptEditor() {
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
  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt();
  };

  const handleTemplateSelect = (template: any) => {
    loadTemplate(template);
    setShowTemplates(false);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          Prompt Editor
        </h3>
        
        <div className="relative">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <DocumentDuplicateIcon className="w-4 h-4" />
            Templates
            <ChevronDownIcon className={clsx(
              'w-4 h-4 transition-transform',
              showTemplates && 'rotate-180'
            )} />
          </button>

          {showTemplates && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex gap-2 flex-wrap">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={clsx(
                        'px-3 py-1 text-sm rounded-full transition-colors',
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
              
              <div className="max-h-60 overflow-y-auto">
                {filteredTemplates.map(template => (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateSelect(template)}
                    className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-700"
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
          )}
        </div>
      </div>

      {/* Editor */}
      <form onSubmit={handleSend} className="flex-1 flex flex-col">
        <textarea
          value={currentPrompt}
          onChange={(e) => setCurrentPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className="flex-1 p-4 resize-none border-0 focus:outline-none focus:ring-0 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          style={{ minHeight: '200px' }}
        />
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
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