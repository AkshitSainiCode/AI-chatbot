import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PromptEditor } from './components/PromptEditor';
import { ChatArea } from './components/ChatArea';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-950 flex flex-col">
      <Header onToggleSidebar={() => setSidebarOpen(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />
        
        <main className="flex-1 flex gap-6 p-6 overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            <PromptEditor />
          </div>
          
          <div className="w-1/2 min-w-0">
            <ChatArea />
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;