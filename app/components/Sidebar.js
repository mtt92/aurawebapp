'use client';

import { Home, Briefcase, Calendar, MessageCircle, User, Info, Menu, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'espacios', label: 'Espacios', icon: Briefcase },
  { id: 'eventos', label: 'Eventos', icon: Calendar },
  { id: 'chat', label: 'Chat con Aura', icon: MessageCircle },
  { id: 'cuenta', label: 'Mi Cuenta', icon: User },
  { id: 'sobre', label: 'Sobre Nosotros', icon: Info },
];

export default function Sidebar() {
  const { currentSection, setCurrentSection, isSidebarOpen, toggleSidebar } = useStore();

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-orange text-cream rounded-full shadow-lg"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed lg:sticky top-0 left-0 h-screen w-72 bg-gradient-to-b from-orange to-orange/90 text-cream p-6 flex flex-col z-40 shadow-2xl"
          >
            {/* Logo/Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="30" y="20" width="40" height="60" rx="4" fill="#C85826" stroke="#C85826" strokeWidth="2"/>
                    <path d="M 50 20 L 50 80" stroke="#C85826" strokeWidth="2"/>
                    <circle cx="58" cy="50" r="2" fill="#C85826"/>
                    <path d="M 30 20 Q 20 20 20 30 L 20 70 Q 20 80 30 80" stroke="#DDBACB" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">La Otra Sala</h1>
                  <p className="text-xs text-cream/70">Coworking Creativo</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1">
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentSection === item.id;
                  
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setCurrentSection(item.id);
                          if (window.innerWidth < 1024) toggleSidebar();
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          isActive
                            ? 'bg-cream text-orange shadow-lg scale-105'
                            : 'hover:bg-cream/10 hover:scale-102'
                        }`}
                      >
                        <Icon size={20} />
                        <span className="font-medium">{item.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="ml-auto w-2 h-2 rounded-full bg-orange"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer */}
            <div className="mt-auto pt-6 border-t border-cream/20">
              <div className="text-xs text-cream/70 mb-3">
                <p className="font-handwritten text-lg">més amor si us plau</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-green animate-pulse"></div>
                <span className="text-cream/80">Siamo aperti</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
