import { create } from 'zustand';

export const useStore = create((set) => ({
  // Navigation
  currentSection: 'home',
  setCurrentSection: (section) => set({ currentSection: section }),
  
  // Sidebar
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  
  // Chat
  isChatOpen: false,
  setChatOpen: (isOpen) => set({ isChatOpen: isOpen }),
  messages: [
    {
      role: 'assistant',
      content: '¡Hola! Soy Aura, tu guía en La Otra Sala 🌟\n\n¿Qué te gustaría descubrir hoy?'
    }
  ],
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  
  // Context for AI
  activeContext: null,
  setActiveContext: (context) => set({ activeContext: context }),
  
  // Data
  data: null,
  insights: null,
  setData: (data) => set({ data }),
  setInsights: (insights) => set({ insights }),
  
  // Loading states
  isLoading: false,
  setLoading: (isLoading) => set({ isLoading }),
}));
