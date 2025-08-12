import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, AIModel, ChatMessage, ModelParameters, PromptTemplate, Theme } from '../types';
import { mockModels, mockTemplates } from '../services/mockData';

interface AppContextValue extends AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  setSelectedModel: (model: AIModel) => void;
  addMessage: (message: ChatMessage) => void;
  updateParameters: (parameters: Partial<ModelParameters>) => void;
  setCurrentPrompt: (prompt: string) => void;
  sendPrompt: () => Promise<void>;
  clearChat: () => void;
  loadTemplate: (template: PromptTemplate) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

type AppAction = 
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'SET_SELECTED_MODEL'; payload: AIModel }
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'UPDATE_PARAMETERS'; payload: Partial<ModelParameters> }
  | { type: 'SET_CURRENT_PROMPT'; payload: string }
  | { type: 'CLEAR_CHAT' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_TEMPLATE'; payload: PromptTemplate };

const initialState: AppState & { theme: Theme } = {
  selectedModel: null,
  messages: [],
  parameters: {
    temperature: 0.7,
    maxTokens: 1000,
    topP: 1,
    frequencyPenalty: 0,
    presencePenalty: 0,
  },
  currentPrompt: '',
  templates: [],
  isLoading: false,
  error: null,
  theme: 'light',
};

function appReducer(state: AppState & { theme: Theme }, action: AppAction): AppState & { theme: Theme } {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_SELECTED_MODEL':
      return { ...state, selectedModel: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'UPDATE_PARAMETERS':
      return { ...state, parameters: { ...state.parameters, ...action.payload } };
    case 'SET_CURRENT_PROMPT':
      return { ...state, currentPrompt: action.payload };
    case 'CLEAR_CHAT':
      return { ...state, messages: [], currentPrompt: '' };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'LOAD_TEMPLATE':
      return { ...state, currentPrompt: action.payload.content };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('ai-interface-theme') as Theme;
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      dispatch({ type: 'SET_THEME', payload: savedTheme });
    }
  }, []);

  // Update localStorage when theme changes
  useEffect(() => {
    localStorage.setItem('ai-interface-theme', state.theme);
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (mockModels.length > 0) {
          dispatch({ type: 'SET_SELECTED_MODEL', payload: mockModels[0] });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load models' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadInitialData();
  }, []);

  const setTheme = (theme: Theme) => {
    dispatch({ type: 'SET_THEME', payload: theme });
  };

  const setSelectedModel = (model: AIModel) => {
    dispatch({ type: 'SET_SELECTED_MODEL', payload: model });
  };

  const addMessage = (message: ChatMessage) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message });
  };

  const updateParameters = (parameters: Partial<ModelParameters>) => {
    dispatch({ type: 'UPDATE_PARAMETERS', payload: parameters });
  };

  const setCurrentPrompt = (prompt: string) => {
    dispatch({ type: 'SET_CURRENT_PROMPT', payload: prompt });
  };

  const sendPrompt = async () => {
    if (!state.currentPrompt.trim() || !state.selectedModel) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: state.currentPrompt,
      timestamp: new Date().toISOString(),
      model: state.selectedModel.id,
    };

    addMessage(userMessage);
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_CURRENT_PROMPT', payload: '' });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a simulated response from ${state.selectedModel.name}. In a real implementation, this would be the actual AI response based on your prompt: "${userMessage.content}"`,
        timestamp: new Date().toISOString(),
        model: state.selectedModel.id,
      };

      addMessage(assistantMessage);
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to send prompt' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
  };

  const loadTemplate = (template: PromptTemplate) => {
    dispatch({ type: 'LOAD_TEMPLATE', payload: template });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const value: AppContextValue = {
    ...state,
    templates: mockTemplates,
    setTheme,
    setSelectedModel,
    addMessage,
    updateParameters,
    setCurrentPrompt,
    sendPrompt,
    clearChat,
    loadTemplate,
    setLoading,
    setError,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}