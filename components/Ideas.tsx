import React, { useState } from 'react';
import { Idea } from '../types';
import { Lightbulb, Briefcase, Video, Plus, X } from 'lucide-react';

export const Ideas: React.FC = () => {
  const [ideas, setIdeas] = useState<Idea[]>([
    { id: '1', title: 'SaaS for Dog Walkers', description: 'App that connects walkers with owners, includes GPS tracking.', type: 'business', createdAt: new Date() },
    { id: '2', title: 'Day in Life Video', description: 'Film a day in the life of a software engineer, aesthetic vibes.', type: 'content', createdAt: new Date() },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newType, setNewType] = useState<'business' | 'content'>('content');

  const addIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setIdeas([{
      id: Date.now().toString(),
      title: newTitle,
      description: newDesc,
      type: newType,
      createdAt: new Date()
    }, ...ideas]);
    setNewTitle('');
    setNewDesc('');
    setIsModalOpen(false);
  };

  const IdeaCard = ({ idea }: { idea: Idea }) => (
    <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-xl ${idea.type === 'business' ? 'bg-emerald-50 text-emerald-600' : 'bg-purple-50 text-purple-600'}`}>
          {idea.type === 'business' ? <Briefcase size={20} /> : <Video size={20} />}
        </div>
        <button 
          onClick={() => setIdeas(ideas.filter(i => i.id !== idea.id))}
          className="text-stone-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X size={20} />
        </button>
      </div>
      <h3 className="text-lg font-bold text-stone-800 mb-2">{idea.title}</h3>
      <p className="text-stone-500 text-sm leading-relaxed mb-4 flex-1">{idea.description}</p>
      <div className="text-xs text-stone-400 font-medium">
        {idea.createdAt.toLocaleDateString()}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 mb-1">Idea Lab</h2>
          <p className="text-stone-500">Capture your next big thing.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-white px-6 py-3 rounded-2xl transition-colors shadow-lg shadow-stone-200"
        >
          <Plus size={20} />
          <span>New Idea</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map(idea => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
        
        {/* Empty State / Add Placeholder */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="border-2 border-dashed border-stone-300 bg-stone-50/50 rounded-3xl p-6 flex flex-col items-center justify-center text-stone-400 hover:border-amber-400 hover:text-amber-600 transition-colors min-h-[200px]"
        >
          <Lightbulb size={40} className="mb-4 opacity-50" />
          <span className="font-medium">Spark a new idea</span>
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-fade-in-up border border-stone-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-stone-800">Add New Idea</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-800">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={addIdea} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Title</label>
                <input 
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="e.g. New YouTube Series"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Type</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNewType('business')}
                    className={`flex-1 py-3 rounded-xl border font-medium text-sm transition-all ${newType === 'business' ? 'bg-stone-800 text-white border-stone-800' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                  >
                    Business
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewType('content')}
                    className={`flex-1 py-3 rounded-xl border font-medium text-sm transition-all ${newType === 'content' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                  >
                    Content
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Description</label>
                <textarea 
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30 min-h-[100px]"
                  placeholder="Details about the idea..."
                />
              </div>

              <button type="submit" className="w-full py-4 bg-stone-800 text-white rounded-xl font-bold hover:bg-stone-700 transition-colors">
                Save Idea
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};