import React, { useState } from 'react';
import { Goal } from '../types';
import { Target, Flag, Plus, Trash2 } from 'lucide-react';

export const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', text: 'Read 2 books this month', type: 'small', completed: false },
    { id: '2', text: 'Fix sleep schedule', type: 'small', completed: true },
    { id: '3', text: 'Buy a house by 2030', type: 'big', completed: false },
    { id: '4', text: 'Reach 100k subscribers', type: 'big', completed: false },
  ]);
  const [newGoal, setNewGoal] = useState('');
  const [activeType, setActiveType] = useState<'small' | 'big'>('small');

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    setGoals([...goals, { id: Date.now().toString(), text: newGoal, type: activeType, completed: false }]);
    setNewGoal('');
  };

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const GoalSection = ({ title, type, icon: Icon, colorClass }: { title: string, type: 'small' | 'big', icon: any, colorClass: string }) => {
    const sectionGoals = goals.filter(g => g.type === type);
    const completedCount = sectionGoals.filter(g => g.completed).length;
    const percentage = sectionGoals.length > 0 ? Math.round((completedCount / sectionGoals.length) * 100) : 0;
    
    return (
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-3 rounded-2xl ${type === 'small' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
            <Icon size={24} />
          </div>
          <div>
              <h3 className="text-xl font-bold text-stone-800">{title}</h3>
              <p className="text-xs font-bold text-stone-400">{percentage}% Done</p>
          </div>
          <span className="ml-auto text-xs font-medium px-3 py-1 rounded-full bg-stone-100 text-stone-500">
            {completedCount}/{sectionGoals.length}
          </span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar max-h-[400px]">
          {sectionGoals.length === 0 && (
            <p className="text-center text-stone-400 py-10 italic">No goals set yet.</p>
          )}
          {sectionGoals.map(goal => (
            <div 
              key={goal.id}
              className={`flex items-start gap-3 p-4 rounded-xl border transition-all ${
                goal.completed ? 'bg-stone-50 border-transparent opacity-70' : 'bg-white border-stone-200 hover:border-stone-300'
              }`}
            >
               <button
                  onClick={() => toggleGoal(goal.id)}
                  className={`mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center border-2 transition-all ${
                    goal.completed 
                      ? `${type === 'small' ? 'bg-blue-500 border-blue-500' : 'bg-amber-500 border-amber-500'} text-white` 
                      : 'border-stone-300 hover:border-stone-400'
                  }`}
                >
                  {goal.completed && <div className="w-2 h-2 rounded-full bg-white" />}
                </button>
                <p className={`flex-1 text-sm leading-relaxed ${goal.completed ? 'line-through text-stone-400' : 'text-stone-700'}`}>
                  {goal.text}
                </p>
                <button onClick={() => removeGoal(goal.id)} className="text-stone-300 hover:text-red-400">
                  <Trash2 size={16} />
                </button>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-stone-100">
           <form 
            onSubmit={(e) => {
              setActiveType(type);
              addGoal(e);
            }} 
            className="flex gap-2"
           >
             <input
              type="text"
              value={activeType === type ? newGoal : ''}
              onChange={(e) => {
                setActiveType(type);
                setNewGoal(e.target.value);
              }}
              placeholder={`Add new ${type} goal...`}
              className="flex-1 px-4 py-3 bg-stone-50 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
             />
             <button type="submit" className="bg-stone-800 text-white p-3 rounded-xl hover:bg-stone-700 transition-colors">
               <Plus size={20} />
             </button>
           </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 h-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-stone-800">My Goals</h2>
        <p className="text-stone-500">Dream big, start small.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-10">
        <GoalSection 
          title="Small Wins" 
          type="small" 
          icon={Target} 
          colorClass="text-blue-600"
        />
        <GoalSection 
          title="Big Vision" 
          type="big" 
          icon={Flag} 
          colorClass="text-amber-600"
        />
      </div>
    </div>
  );
};