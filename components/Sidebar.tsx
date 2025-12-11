import React from 'react';
import { Tab } from '../types';
import { LayoutDashboard, CheckCircle2, Lightbulb, Video, Briefcase, Settings, LogOut, Wallet, GraduationCap } from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: Tab.ROUTINE, icon: CheckCircle2, label: 'Routine' },
    { id: Tab.GOALS, icon: LayoutDashboard, label: 'Goals' },
    { id: Tab.IDEAS, icon: Lightbulb, label: 'Ideas' },
    { id: Tab.CONTENT, icon: Video, label: 'Content' },
    { id: Tab.FREELANCE, icon: Briefcase, label: 'Freelance' },
    { id: Tab.FINANCE, icon: Wallet, label: 'Finance' },
    { id: Tab.LEARNING, icon: GraduationCap, label: 'Learning' },
  ];

  return (
    // Changed bg-white/80 to bg-stone-50/90 (Cream) for warmth
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-stone-50/90 backdrop-blur-xl border-r border-stone-200 flex flex-col z-50 transition-all duration-300">
      <div className="p-6 flex items-center justify-center lg:justify-start gap-3 mb-6">
        {/* Logo box updated to dark brown */}
        <div className="w-8 h-8 rounded-lg bg-stone-800 flex items-center justify-center text-white font-bold">L</div>
        <span className="text-xl font-bold text-stone-800 hidden lg:block tracking-tight">LifeOS</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 group relative ${
                isActive 
                  ? 'bg-stone-200 text-stone-900 shadow-sm' 
                  : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
              }`}
            >
              <div className={`p-2 rounded-xl transition-colors ${isActive ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`font-medium hidden lg:block ${isActive ? 'text-stone-900' : 'text-stone-500'}`}>
                {item.label}
              </span>
              
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-amber-600 hidden lg:block"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone-200 space-y-2">
        <button className="w-full flex items-center gap-3 p-3 rounded-2xl text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors">
            <Settings size={20} />
            <span className="font-medium hidden lg:block">Settings</span>
        </button>
         <button className="w-full flex items-center gap-3 p-3 rounded-2xl text-stone-400 hover:text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={20} />
            <span className="font-medium hidden lg:block">Log Out</span>
        </button>
      </div>
    </aside>
  );
};