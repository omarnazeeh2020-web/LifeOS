import React, { useState } from 'react';
import { Task } from '../types';
import { Plus, Check, Trash2, Sun, Coffee } from 'lucide-react';

export const DailyRoutine: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Morning Meditation (10 mins)', completed: false },
    { id: '2', text: 'Review Daily Goals', completed: false },
    { id: '3', text: 'Check Emails', completed: false },
    { id: '4', text: 'Gym Workout', completed: true },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const progress = tasks.length > 0 ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sun size={120} className="text-amber-500" />
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-stone-800 mb-2 flex items-center gap-3">
            <Coffee className="text-amber-700" /> Daily Routine
          </h2>
          <p className="text-stone-500 mb-6">Build consistency, one check at a time.</p>
          
          <div className="w-full bg-stone-100 h-3 rounded-full mb-8 overflow-hidden">
            <div 
              className="bg-amber-600 h-full rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>

          <form onSubmit={addTask} className="flex gap-4 mb-8">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add a new routine..."
              className="flex-1 px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all text-stone-700 placeholder-stone-400"
            />
            <button 
              type="submit" 
              className="bg-stone-800 hover:bg-stone-700 text-white p-4 rounded-2xl transition-colors shadow-lg shadow-stone-200"
            >
              <Plus size={24} />
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => (
              <div 
                key={task.id} 
                className={`group flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                  task.completed 
                    ? 'bg-stone-50 border-stone-100' 
                    : 'bg-white border-stone-200 shadow-sm hover:shadow-md hover:border-amber-200'
                }`}
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    task.completed 
                      ? 'bg-amber-500 border-amber-500 text-white' 
                      : 'border-stone-300 hover:border-amber-400 text-transparent'
                  }`}
                >
                  <Check size={16} strokeWidth={3} />
                </button>
                <span className={`flex-1 text-lg ${task.completed ? 'text-stone-400 line-through' : 'text-stone-700'}`}>
                  {task.text}
                </span>
                <button 
                  onClick={() => removeTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-red-400 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};