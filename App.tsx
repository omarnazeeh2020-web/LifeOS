import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DailyRoutine } from './components/DailyRoutine';
import { Goals } from './components/Goals';
import { Ideas } from './components/Ideas';
import { ContentManager } from './components/ContentManager';
import { FreelanceManager } from './components/FreelanceManager';
import { FinanceManager } from './components/FinanceManager';
import { LearningManager } from './components/LearningManager';
import { Tab, Transaction } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.ROUTINE);
  
  // Shared State for Finance and Freelance linking
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 't1', projectId: 'p2', description: 'Final Payment', amount: 800, type: 'income', category: 'freelance', date: '2023-10-02' },
    { id: 't2', projectId: 'p1', description: 'Stock Footage', amount: 50, type: 'expense', category: 'freelance', date: '2023-11-01' },
    { id: 't3', description: 'Grocery', amount: 150, type: 'expense', category: 'personal', date: '2023-10-05' },
    { id: 't4', description: 'Dividends', amount: 45, type: 'income', category: 'personal', date: '2023-10-15' },
  ]);

  const addTransaction = (t: Transaction) => {
    setTransactions(prev => [t, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    // Changed bg-stone-50 to bg-stone-100 for a visible "light brown/beige" background
    <div className="min-h-screen bg-stone-100 font-sans selection:bg-amber-200 selection:text-amber-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="lg:pl-64 pl-20 min-h-screen transition-all duration-300">
        <div className="max-w-7xl mx-auto p-6 lg:p-12">
          {/* Header Area */}
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-stone-500 text-sm font-bold uppercase tracking-widest mb-1">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h1>
              <p className="text-xl font-medium text-stone-800">
                Welcome back, Creator.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden border-2 border-white shadow-md">
              <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </header>

          <div className="animate-fade-in-up">
            {activeTab === Tab.ROUTINE && <DailyRoutine />}
            {activeTab === Tab.GOALS && <Goals />}
            {activeTab === Tab.IDEAS && <Ideas />}
            {activeTab === Tab.CONTENT && <ContentManager />}
            {activeTab === Tab.FREELANCE && (
              <FreelanceManager 
                transactions={transactions} 
                onAddTransaction={addTransaction} 
                onDeleteTransaction={deleteTransaction}
              />
            )}
            {activeTab === Tab.FINANCE && (
              <FinanceManager 
                transactions={transactions} 
                onAddTransaction={addTransaction}
                onDeleteTransaction={deleteTransaction}
              />
            )}
            {activeTab === Tab.LEARNING && <LearningManager />}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #D5C2A5; /* stone-300 */
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #B09B7B; /* stone-400 */
        }
      `}</style>
    </div>
  );
};

export default App;