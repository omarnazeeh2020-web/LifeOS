
import React, { useState, useEffect } from 'react';
import { Script } from '../types';
import { generateScript, GeneratedScriptData } from '../services/geminiService';
import { 
  Bot, FileText, BarChart2, Calendar as CalIcon, 
  Youtube, Instagram, Twitter, Facebook, Loader2, Play,
  History, User, Clock, Copy, Hash, Type, AlignLeft, Save, Plus, Trash2, PenTool
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

// --- Sub-components ---

const ScriptWriter: React.FC = () => {
  // --- AI Configuration State ---
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('YouTube');
  const [tone, setTone] = useState('Storytelling');
  const [audience, setAudience] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- Editor State ---
  const [activeScriptId, setActiveScriptId] = useState<string | null>(null);
  const [editorTitle, setEditorTitle] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [editorCaption, setEditorCaption] = useState('');
  const [editorHashtags, setEditorHashtags] = useState(''); // Comma separated string for editing

  // --- History State ---
  const [history, setHistory] = useState<Script[]>([
    { 
      id: '1', 
      title: 'Day in the Life of a Dev', 
      suggestedTitle: 'Day in the Life: Software Engineer Edition 💻',
      platform: 'YouTube', 
      content: '1. Hook: Ever wondered what a dev does all day?\n2. Intro: Hi, I\'m Alex...', 
      caption: 'Code, coffee, repeat! ☕️ Check out what a real day looks like behind the screens. #coding #developer',
      hashtags: ['#coding', '#developer', '#tech', '#dayinthelife'],
      status: 'ready', 
      date: new Date(Date.now() - 86400000) 
    },
    { 
      id: '2', 
      title: '5 Tips for Productivity', 
      suggestedTitle: 'Stop Wasting Time! 5 Productivity Hacks 🚀',
      platform: 'Instagram', 
      content: '1. Hook: Stop wasting time! Here is how to fix it.', 
      caption: 'Productivity isn\'t about doing more, it\'s about doing better. Here are my top 5 tips! 👇',
      hashtags: ['#productivity', '#hacks', '#growth'],
      status: 'draft', 
      date: new Date(Date.now() - 172800000) 
    }
  ]);

  // --- Actions ---

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    // We don't save immediately anymore. We populate the editor.
    const result = await generateScript(topic, platform, tone, audience);
    
    if (result) {
      // Set editor values
      setEditorTitle(result.title);
      setEditorContent(result.script);
      setEditorCaption(result.caption);
      setEditorHashtags(result.hashtags.join(', '));
      
      // If we were editing an existing script, we might want to keep that ID, 
      // but usually generating new content implies a new draft or overwriting.
      // Let's treat generation as "filling the form".
    }
    setIsLoading(false);
  };

  const handleNewDraft = () => {
    setActiveScriptId(null);
    setEditorTitle('');
    setEditorContent('');
    setEditorCaption('');
    setEditorHashtags('');
    setTopic('');
    // Platform usually stays as user preference
  };

  const handleSave = () => {
    if (!editorTitle.trim()) {
      alert("Please enter a title before saving.");
      return;
    }

    const tagsArray = editorHashtags.split(',').map(t => t.trim()).filter(t => t.length > 0);

    const scriptData: Script = {
      id: activeScriptId || Date.now().toString(),
      title: topic || editorTitle, // Use topic as internal name, or title if topic missing
      suggestedTitle: editorTitle,
      platform: platform,
      content: editorContent,
      caption: editorCaption,
      hashtags: tagsArray,
      status: 'draft',
      date: new Date()
    };

    if (activeScriptId) {
      // Update existing
      setHistory(history.map(h => h.id === activeScriptId ? scriptData : h));
    } else {
      // Create new
      setHistory([scriptData, ...history]);
      setActiveScriptId(scriptData.id);
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(history.filter(h => h.id !== id));
    if (activeScriptId === id) {
      handleNewDraft();
    }
  };

  const loadScript = (script: Script) => {
    setActiveScriptId(script.id);
    setEditorTitle(script.suggestedTitle || script.title);
    setEditorContent(script.content);
    setEditorCaption(script.caption || '');
    setEditorHashtags((script.hashtags || []).join(', '));
    setPlatform(script.platform);
    setTopic(script.title);
  };

  return (
    <div className="flex flex-col xl:flex-row gap-6 h-[750px]">
      {/* Input / Control Section */}
      <div className="w-full xl:w-1/4 bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex flex-col gap-4 overflow-y-auto custom-scrollbar">
        <div className="flex items-center gap-2 text-stone-800 font-bold text-lg mb-2">
           <Bot className="text-amber-600" /> AI Generator
        </div>
        
        <div className="space-y-1">
          <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Platform</label>
          <div className="grid grid-cols-3 gap-2">
            {['YouTube', 'TikTok', 'Instagram'].map(p => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={`py-2 text-xs font-medium rounded-xl border transition-all ${
                  platform === p ? 'bg-stone-800 text-white border-stone-800' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Tone</label>
          <select 
            value={tone} 
            onChange={(e) => setTone(e.target.value)}
            className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
          >
            <option>Storytelling</option>
            <option>Educational</option>
            <option>Funny</option>
            <option>Inspirational</option>
            <option>Controversial</option>
            <option>Professional</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Target Audience</label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-3.5 text-stone-400" />
            <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="e.g. Gen Z, Entrepreneurs..."
                className="w-full pl-9 p-3 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1 flex-1 flex flex-col">
          <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Topic</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What is this video about?"
            className="w-full flex-1 p-4 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 outline-none resize-none focus:ring-2 focus:ring-amber-500/20 text-sm"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading || !topic}
          className="w-full py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-stone-300 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <Play size={20} fill="currentColor" />}
          Generate Script
        </button>
      </div>

      {/* Editor Section (Center) */}
      <div className="flex-1 bg-white p-8 rounded-3xl border border-stone-100 shadow-sm overflow-hidden flex flex-col relative">
        <div className="flex justify-between items-center mb-6">
           <div>
              <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                <PenTool size={20} className="text-stone-400" />
                {activeScriptId ? 'Edit Script' : 'New Script'}
              </h3>
              <p className="text-xs text-stone-400">
                {activeScriptId ? 'Editing existing draft' : 'Create manually or generate with AI'}
              </p>
           </div>
           <div className="flex gap-2">
              <button 
                onClick={handleNewDraft}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-stone-500 hover:bg-stone-50 font-bold text-sm transition-colors"
              >
                <Plus size={16} /> New Draft
              </button>
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 rounded-xl bg-stone-800 text-white hover:bg-stone-700 font-bold text-sm transition-colors shadow-lg shadow-stone-200"
              >
                <Save size={16} /> Save
              </button>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
            
            {/* Title Input */}
            <div className="relative group">
                <div className="flex items-center gap-2 mb-2">
                    <Type size={16} className="text-amber-600" />
                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Title</span>
                </div>
                <input
                    value={editorTitle}
                    onChange={(e) => setEditorTitle(e.target.value)}
                    placeholder="Video Title..."
                    className="w-full text-xl font-bold text-stone-800 bg-stone-50 p-5 rounded-2xl border border-stone-200 outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all placeholder:text-stone-300"
                />
            </div>

            {/* Main Script Editor */}
            <div className="relative group">
                <div className="flex items-center gap-2 mb-2">
                      <AlignLeft size={16} className="text-amber-600" />
                      <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Script Content</span>
                </div>
                <textarea
                    value={editorContent}
                    onChange={(e) => setEditorContent(e.target.value)}
                    placeholder="Write your script here..."
                    className="w-full whitespace-pre-wrap text-stone-700 leading-relaxed bg-stone-50 p-6 rounded-2xl border border-stone-200 min-h-[300px] text-sm md:text-base outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all resize-y placeholder:text-stone-300"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Caption Input */}
                <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 focus-within:ring-2 focus-within:ring-amber-500/20 focus-within:bg-white transition-all">
                    <div className="flex items-center gap-2 mb-2">
                        <FileText size={16} className="text-amber-600" />
                        <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Caption</span>
                    </div>
                    <textarea
                        value={editorCaption}
                        onChange={(e) => setEditorCaption(e.target.value)}
                        placeholder="Write a caption..."
                        className="w-full bg-transparent outline-none text-sm text-stone-600 leading-relaxed min-h-[100px] resize-none placeholder:text-stone-300"
                    />
                </div>

                {/* Hashtags Input */}
                <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 focus-within:ring-2 focus-within:ring-amber-500/20 focus-within:bg-white transition-all">
                    <div className="flex items-center gap-2 mb-3">
                        <Hash size={16} className="text-amber-600" />
                        <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Hashtags</span>
                    </div>
                    <textarea
                        value={editorHashtags}
                        onChange={(e) => setEditorHashtags(e.target.value)}
                        placeholder="#tag1, #tag2..."
                        className="w-full bg-transparent outline-none text-sm text-stone-600 min-h-[100px] resize-none placeholder:text-stone-300"
                    />
                    <p className="text-[10px] text-stone-400 mt-2 text-right">Comma separated</p>
                </div>
            </div>
        </div>
      </div>

      {/* History Sidebar */}
      <div className="w-full xl:w-1/5 bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex flex-col overflow-hidden">
        <h3 className="flex items-center gap-2 font-bold text-stone-800 mb-4 text-lg">
            <History size={20} className="text-stone-400" /> History
        </h3>
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
            {history.length === 0 && <p className="text-stone-400 text-sm italic">No scripts saved.</p>}
            {history.map(script => (
                <div 
                    key={script.id}
                    onClick={() => loadScript(script)}
                    className={`relative w-full text-left p-3 rounded-xl border transition-all cursor-pointer group ${
                      activeScriptId === script.id 
                      ? 'bg-amber-50 border-amber-200 shadow-sm' 
                      : 'bg-stone-50 border-stone-100 hover:border-amber-300 hover:bg-white'
                    }`}
                >
                    <div className="flex justify-between items-start mb-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            script.platform === 'YouTube' ? 'bg-red-100 text-red-600' : 
                            script.platform === 'Instagram' ? 'bg-pink-100 text-pink-600' : 
                            'bg-stone-200 text-stone-600'
                        }`}>
                            {script.platform}
                        </span>
                        <button 
                          onClick={(e) => handleDelete(script.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 text-stone-400 transition-opacity"
                        >
                          <Trash2 size={12} />
                        </button>
                    </div>
                    <p className="font-medium text-stone-700 text-sm line-clamp-2 mt-1">
                        {script.suggestedTitle || script.title || 'Untitled Script'}
                    </p>
                    <p className="text-[10px] text-stone-400 mt-1">
                      {script.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}
                    </p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const SocialStats: React.FC = () => {
    // Mock Data
    const data = [
        { name: 'Mon', views: 4000, subs: 240 },
        { name: 'Tue', views: 3000, subs: 139 },
        { name: 'Wed', views: 2000, subs: 980 },
        { name: 'Thu', views: 2780, subs: 390 },
        { name: 'Fri', views: 1890, subs: 480 },
        { name: 'Sat', views: 2390, subs: 380 },
        { name: 'Sun', views: 3490, subs: 430 },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-red-50 text-red-600 rounded-2xl"><Youtube size={32} /></div>
                    <div>
                        <p className="text-stone-500 text-sm">YouTube</p>
                        <p className="text-2xl font-bold text-stone-800">124.5K</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-pink-50 text-pink-600 rounded-2xl"><Instagram size={32} /></div>
                    <div>
                        <p className="text-stone-500 text-sm">Instagram</p>
                        <p className="text-2xl font-bold text-stone-800">45.2K</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-black/5 text-black rounded-2xl"><div className="font-bold text-xl">Tk</div></div>
                    <div>
                        <p className="text-stone-500 text-sm">TikTok</p>
                        <p className="text-2xl font-bold text-stone-800">89.1K</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Facebook size={32} /></div>
                    <div>
                        <p className="text-stone-500 text-sm">Facebook</p>
                        <p className="text-2xl font-bold text-stone-800">12.8K</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm h-[400px]">
                <h3 className="text-lg font-bold text-stone-800 mb-6">Weekly Performance</h3>
                <ResponsiveContainer width="100%" height="85%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#d97706" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#d97706" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a8a29e'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#a8a29e'}} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <CartesianGrid vertical={false} stroke="#f5f5f4" />
                        <Area type="monotone" dataKey="views" stroke="#d97706" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const ContentCalendar: React.FC = () => {
    // Simple calendar logic
    const days = Array.from({ length: 30 }, (_, i) => i + 1);
    const [scheduled, setScheduled] = useState<{ day: number, title: string, platform: string }[]>([
        { day: 5, title: 'Day in Life', platform: 'YouTube' },
        { day: 12, title: 'Tutorial', platform: 'TikTok' },
        { day: 25, title: 'Q&A', platform: 'Instagram' },
    ]);

    return (
        <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-stone-800">October 2023</h3>
                <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-xs text-stone-500"><span className="w-2 h-2 rounded-full bg-red-500"></span> YouTube</span>
                    <span className="flex items-center gap-1 text-xs text-stone-500"><span className="w-2 h-2 rounded-full bg-black"></span> TikTok</span>
                </div>
            </div>
            
            <div className="grid grid-cols-7 gap-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="text-center text-xs font-bold text-stone-400 uppercase mb-2">{d}</div>
                ))}
                
                {/* Offset for start of month (mock) */}
                <div className="col-span-2"></div>

                {days.map(day => {
                    const item = scheduled.find(s => s.day === day);
                    return (
                        <div key={day} className="min-h-[100px] border border-stone-100 rounded-xl p-2 relative hover:border-amber-200 transition-colors group">
                            <span className="text-sm font-medium text-stone-400 group-hover:text-stone-800">{day}</span>
                            {item && (
                                <div className={`mt-2 p-2 rounded-lg text-xs font-medium text-white shadow-sm ${
                                    item.platform === 'YouTube' ? 'bg-red-500' : 
                                    item.platform === 'TikTok' ? 'bg-black' : 'bg-pink-600'
                                }`}>
                                    {item.title}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};


// --- Main Wrapper ---

export const ContentManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'scripts' | 'stats' | 'calendar'>('scripts');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
         <div>
            <h2 className="text-3xl font-bold text-stone-800">Content Studio</h2>
            <p className="text-stone-500">Create, analyze, and schedule.</p>
         </div>
         
         <div className="flex bg-white p-1 rounded-2xl border border-stone-200 shadow-sm">
            {[
                { id: 'scripts', icon: FileText, label: 'Scripts' },
                { id: 'stats', icon: BarChart2, label: 'Stats' },
                { id: 'calendar', icon: CalIcon, label: 'Calendar' },
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                        activeTab === tab.id 
                        ? 'bg-stone-800 text-white shadow-md' 
                        : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'
                    }`}
                >
                    <tab.icon size={16} />
                    {tab.label}
                </button>
            ))}
         </div>
      </div>

      <div className="animate-fade-in">
        {activeTab === 'scripts' && <ScriptWriter />}
        {activeTab === 'stats' && <SocialStats />}
        {activeTab === 'calendar' && <ContentCalendar />}
      </div>
    </div>
  );
};
