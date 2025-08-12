import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PromptEditor } from './components/PromptEditor';
import { ChatArea } from './components/ChatArea';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-950 flex flex-col">
      <Header 
        onToggleSidebar={() => setSidebarOpen(true)} 
        onShowConversation={() => setChatOpen(true)} 
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />

        {/* Main content */}
        <main className="flex-1 flex gap-6 p-6 overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            <PromptEditor />
          </div>

          {/* Desktop chat */}
          <div className="w-1/2 min-w-0 hidden lg:block">
            <ChatArea />
          </div>
        </main>
      </div>

      {/* Mobile chat overlay */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end lg:hidden">
          <div className="w-full max-w-md bg-white dark:bg-gray-900 h-full shadow-lg">
            <ChatArea onClose={() => setChatOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
