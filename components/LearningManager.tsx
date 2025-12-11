
import React, { useState } from 'react';
import { LearningResource } from '../types';
import { 
  BookOpen, Video, Trophy, Star, Plus, 
  Trash2, CheckCircle, Book, PlayCircle, Award, Medal, Shield, GraduationCap, X
} from 'lucide-react';

export const LearningManager: React.FC = () => {
  // State
  const [resources, setResources] = useState<LearningResource[]>([
    { 
      id: '1', title: 'Zero to One', authorOrPlatform: 'Peter Thiel', 
      type: 'book', category: 'business', status: 'completed', progress: 100 
    },
    { 
      id: '2', title: 'Premiere Pro Masterclass', authorOrPlatform: 'Udemy', 
      type: 'course', category: 'editing', status: 'in-progress', progress: 45 
    },
    { 
      id: '3', title: '$100M Offers', authorOrPlatform: 'Alex Hormozi', 
      type: 'book', category: 'business', status: 'in-progress', progress: 20 
    },
    { 
      id: '4', title: 'Advanced Color Grading', authorOrPlatform: 'Skillshare', 
      type: 'course', category: 'editing', status: 'todo', progress: 0 
    },
    {
      id: '5', title: 'Spanish for Beginners', authorOrPlatform: 'Duolingo',
      type: 'course', category: 'other', status: 'completed', progress: 100
    }
  ]);

  const [activeCategory, setActiveCategory] = useState<'business' | 'editing' | 'other'>('business');
  
  // Add Resource Form State
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSource, setNewSource] = useState('');
  const [newType, setNewType] = useState<'book' | 'course'>('book');

  // Add External Badge Modal State
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState(false);
  const [badgeTitle, setBadgeTitle] = useState('');
  const [badgeProvider, setBadgeProvider] = useState('');
  const [badgeCategory, setBadgeCategory] = useState<'business' | 'editing' | 'other'>('business');

  // --- Actions ---

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const newResource: LearningResource = {
      id: Date.now().toString(),
      title: newTitle,
      authorOrPlatform: newSource,
      type: newType,
      category: activeCategory,
      status: 'todo',
      progress: 0
    };
    setResources([newResource, ...resources]);
    setNewTitle('');
    setNewSource('');
    setIsAdding(false);
  };

  const handleAddExternalBadge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeTitle) return;
    // Adding an external badge is essentially adding a completed course
    const newBadge: LearningResource = {
        id: Date.now().toString(),
        title: badgeTitle,
        authorOrPlatform: badgeProvider,
        type: 'course', // Default to course for badges
        category: badgeCategory,
        status: 'completed',
        progress: 100
    };
    setResources([newBadge, ...resources]);
    setBadgeTitle('');
    setBadgeProvider('');
    setIsBadgeModalOpen(false);
  };

  const deleteResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
  };

  const updateProgress = (id: string, newProgress: number) => {
    setResources(resources.map(r => {
      if (r.id === id) {
        return { 
          ...r, 
          progress: newProgress,
          status: newProgress === 100 ? 'completed' : newProgress > 0 ? 'in-progress' : 'todo'
        };
      }
      return r;
    }));
  };

  // --- Derived Data for Views ---
  
  // Resources for the main list view (Active learning)
  // We generally show everything here so users can see what they finished in the list too
  const currentCategoryResources = resources.filter(r => r.category === activeCategory);
  const books = currentCategoryResources.filter(r => r.type === 'book');
  const courses = currentCategoryResources.filter(r => r.type === 'course');

  // Badges (Completed Items)
  const completedResources = resources.filter(r => r.status === 'completed');
  const businessBadges = completedResources.filter(r => r.category === 'business');
  const editingBadges = completedResources.filter(r => r.category === 'editing');
  const otherBadges = completedResources.filter(r => r.category === 'other');

  // --- Components ---

  const BadgeCard = ({ item, colorClass, icon: Icon }: { item: LearningResource, colorClass: string, icon: any }) => (
      <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/50 border border-white/10 relative group">
          <div className={`p-2 rounded-full ${colorClass} shrink-0`}>
              <Icon size={16} />
          </div>
          <div className="min-w-0">
              <p className="font-bold text-sm text-white truncate">{item.title}</p>
              <p className="text-[10px] text-stone-400 truncate">{item.authorOrPlatform}</p>
          </div>
          <button 
            onClick={() => deleteResource(item.id)}
            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
            title="Remove Badge"
          >
              <X size={10} />
          </button>
      </div>
  );

  const ResourceCard = ({ item }: { item: LearningResource }) => (
    <div className={`p-5 rounded-2xl border transition-all group relative ${
        item.status === 'completed' 
        ? 'bg-stone-50 border-stone-100 opacity-75' 
        : 'bg-white border-stone-100 shadow-sm hover:shadow-md'
    }`}>
      <div className="flex justify-between items-start mb-3">
        <div className={`p-2 rounded-xl ${item.type === 'book' ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-sky-700'}`}>
          {item.type === 'book' ? <Book size={20} /> : <PlayCircle size={20} />}
        </div>
        <button 
          onClick={() => deleteResource(item.id)}
          className="text-stone-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <h4 className="font-bold text-stone-800 line-clamp-1" title={item.title}>{item.title}</h4>
      <p className="text-xs text-stone-500 mb-4">{item.authorOrPlatform}</p>
      
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-stone-400">
          <span>{item.status === 'completed' ? 'Completed' : `${item.progress}%`}</span>
          {item.status === 'completed' && <Shield size={14} className="text-emerald-500 fill-emerald-500" />}
        </div>
        <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden cursor-pointer relative group/bar">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              item.status === 'completed' ? 'bg-emerald-500' : 
              item.type === 'book' ? 'bg-amber-400' : 'bg-sky-400'
            }`}
            style={{ width: `${item.progress}%` }}
          />
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={item.progress}
            onChange={(e) => updateProgress(item.id, parseInt(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize"
            title="Drag to update progress"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
         <div>
            <h2 className="text-3xl font-bold text-stone-800 mb-1">Learning Hub</h2>
            <p className="text-stone-500">Track books, courses, and skills.</p>
         </div>
         <button 
            onClick={() => setIsBadgeModalOpen(true)}
            className="flex items-center gap-2 bg-stone-800 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-stone-700 transition-colors shadow-lg shadow-stone-200"
         >
            <Award size={16} /> Add Outside Badge
         </button>
      </div>

      {/* Badges / Hall of Fame Section */}
      <div className="bg-stone-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <Medal size={200} className="text-white" />
        </div>
        
        <div className="relative z-10">
             <div className="flex items-center gap-3 mb-8">
                 <div className="p-2 bg-amber-500 rounded-lg text-stone-900">
                     <Trophy size={24} fill="currentColor" />
                 </div>
                 <h3 className="text-2xl font-bold">Achievements</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {/* Business Section */}
                 <div className="space-y-4">
                     <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span> Business
                     </h4>
                     <div className="space-y-2">
                        {businessBadges.length === 0 && <p className="text-stone-600 text-sm italic">No business badges yet.</p>}
                        {businessBadges.map(item => (
                            <BadgeCard key={item.id} item={item} colorClass="bg-blue-500 text-white" icon={BriefcaseIcon} />
                        ))}
                     </div>
                 </div>

                 {/* Editing Section */}
                 <div className="space-y-4">
                     <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-500"></span> Editing
                     </h4>
                     <div className="space-y-2">
                        {editingBadges.length === 0 && <p className="text-stone-600 text-sm italic">No editing badges yet.</p>}
                        {editingBadges.map(item => (
                            <BadgeCard key={item.id} item={item} colorClass="bg-purple-500 text-white" icon={Video} />
                        ))}
                     </div>
                 </div>

                 {/* Other Section */}
                 <div className="space-y-4">
                     <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Other
                     </h4>
                     <div className="space-y-2">
                        {otherBadges.length === 0 && <p className="text-stone-600 text-sm italic">No other badges yet.</p>}
                        {otherBadges.map(item => (
                            <BadgeCard key={item.id} item={item} colorClass="bg-emerald-500 text-white" icon={GraduationCap} />
                        ))}
                     </div>
                 </div>
             </div>
        </div>
      </div>

      {/* Main Library Content */}
      <div className="bg-white rounded-3xl border border-stone-100 shadow-sm min-h-[500px] flex flex-col">
        {/* Tabs */}
        <div className="border-b border-stone-100 p-2">
          <div className="flex p-1 bg-stone-50 rounded-2xl w-full md:w-fit">
            {(['business', 'editing', 'other'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-1 md:flex-none px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                  activeCategory === cat 
                    ? 'bg-white text-stone-800 shadow-sm' 
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                {cat === 'editing' ? 'Video Editing' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="p-8 flex-1">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-stone-800 capitalize">
                {activeCategory === 'editing' ? 'Video Editing' : activeCategory} Library
              </h3>
              <button 
                onClick={() => setIsAdding(!isAdding)}
                className="flex items-center gap-2 bg-stone-100 text-stone-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-stone-200 transition-colors"
              >
                <Plus size={16} /> Add Item
              </button>
           </div>

           {/* Add Resource Form */}
           {isAdding && (
             <form onSubmit={handleAddResource} className="mb-8 bg-stone-50 p-6 rounded-2xl border border-stone-100 animate-fade-in-up">
               <div className="flex justify-between items-center mb-4">
                   <h4 className="font-bold text-stone-800">Add New Learning Resource</h4>
                   <button type="button" onClick={() => setIsAdding(false)}><X size={20} className="text-stone-400" /></button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                 <input 
                   placeholder="Title (e.g. Masterclass)" 
                   value={newTitle}
                   onChange={e => setNewTitle(e.target.value)}
                   className="px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-300"
                   autoFocus
                 />
                 <input 
                   placeholder="Author or Platform" 
                   value={newSource}
                   onChange={e => setNewSource(e.target.value)}
                   className="px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-300"
                 />
                 <div className="flex bg-white rounded-xl border border-stone-200 p-1">
                   {(['book', 'course'] as const).map(t => (
                     <button
                       key={t}
                       type="button"
                       onClick={() => setNewType(t)}
                       className={`flex-1 rounded-lg text-sm font-bold capitalize transition-all ${
                         newType === t ? 'bg-stone-800 text-white' : 'text-stone-500 hover:bg-stone-50'
                       }`}
                     >
                       {t}
                     </button>
                   ))}
                 </div>
               </div>
               <div className="flex justify-end">
                 <button 
                   type="submit"
                   className="px-6 py-2 bg-stone-800 text-white font-bold rounded-xl hover:bg-stone-700 transition-colors"
                 >
                   Save to Library
                 </button>
               </div>
             </form>
           )}

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Books Column */}
             <div>
               <h4 className="flex items-center gap-2 text-stone-400 font-bold uppercase tracking-wider text-xs mb-4">
                 <Book size={14} /> Books
               </h4>
               <div className="space-y-4">
                 {books.map(item => <ResourceCard key={item.id} item={item} />)}
                 {books.length === 0 && <p className="text-stone-400 italic text-sm">No books added yet.</p>}
               </div>
             </div>

             {/* Courses Column */}
             <div>
               <h4 className="flex items-center gap-2 text-stone-400 font-bold uppercase tracking-wider text-xs mb-4">
                 <PlayCircle size={14} /> Online Courses
               </h4>
               <div className="space-y-4">
                 {courses.map(item => <ResourceCard key={item.id} item={item} />)}
                 {courses.length === 0 && <p className="text-stone-400 italic text-sm">No courses added yet.</p>}
               </div>
             </div>
           </div>
        </div>
      </div>

      {/* External Badge Modal */}
      {isBadgeModalOpen && (
          <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-fade-in-up">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                          <Award className="text-amber-500" /> Add External Badge
                      </h3>
                      <button onClick={() => setIsBadgeModalOpen(false)} className="text-stone-400 hover:text-stone-800">
                          <X size={24} />
                      </button>
                  </div>
                  <form onSubmit={handleAddExternalBadge} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-stone-600 mb-1">Certificate / Course Name</label>
                          <input 
                            required
                            value={badgeTitle}
                            onChange={e => setBadgeTitle(e.target.value)}
                            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                            placeholder="e.g. Google UX Certificate"
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-stone-600 mb-1">Provider</label>
                          <input 
                            required
                            value={badgeProvider}
                            onChange={e => setBadgeProvider(e.target.value)}
                            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                            placeholder="e.g. Coursera"
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-stone-600 mb-1">Category</label>
                          <div className="flex bg-stone-50 p-1 rounded-xl border border-stone-200">
                              {(['business', 'editing', 'other'] as const).map(c => (
                                  <button
                                    key={c}
                                    type="button"
                                    onClick={() => setBadgeCategory(c)}
                                    className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                                        badgeCategory === c ? 'bg-stone-800 text-white' : 'text-stone-500 hover:text-stone-800'
                                    }`}
                                  >
                                      {c === 'editing' ? 'Editing' : c}
                                  </button>
                              ))}
                          </div>
                      </div>
                      <button type="submit" className="w-full py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors mt-2">
                          Award Badge
                      </button>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

// Helper Icon for Business to avoid import conflict if Lucide changes
const BriefcaseIcon = ({ size, className }: { size?: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);
