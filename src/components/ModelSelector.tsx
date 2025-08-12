import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronDownIcon, CheckIcon } from '@heroicons/react/24/outline';
import { AIModel } from '../types';
import { useApp } from '../context/AppContext';
import { mockModels } from '../services/mockData';

export function ModelSelector() {
  const { selectedModel, setSelectedModel } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectModel = (model: AIModel) => {
    setSelectedModel(model);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-left bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        {selectedModel ? (
          <div className="flex-1 min-w-0">
            <div className="font-medium text-gray-900 dark:text-gray-100 truncate">
              {selectedModel.name}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
              by {selectedModel.provider}
            </div>
          </div>
        ) : (
          <div className="text-gray-500 dark:text-gray-400">
            Select a model
          </div>
        )}
        
        <ChevronDownIcon className={clsx(
          'ml-2 h-5 w-5 text-gray-400 transition-transform',
          isOpen && 'rotate-180'
        )} />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-96 overflow-auto">
          {mockModels.map((model) => (
            <button
              key={model.id}
              onClick={() => handleSelectModel(model)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {model.name}
                    </span>
                    {selectedModel?.id === model.id && (
                      <CheckIcon className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    by {model.provider}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {model.description}
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {model.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    ${model.pricing.input}/1K input tokens • ${model.pricing.output}/1K output tokens
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}