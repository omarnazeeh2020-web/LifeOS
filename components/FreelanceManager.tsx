import React, { useState, useMemo } from 'react';
import { Client, Project, Transaction } from '../types';
import { Users, Briefcase, DollarSign, Plus, CheckCircle2, Clock, TrendingUp, TrendingDown, ArrowUpRight, Trash2 } from 'lucide-react';
import { PieChart as RePieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface FreelanceManagerProps {
    transactions: Transaction[];
    onAddTransaction: (t: Transaction) => void;
    onDeleteTransaction: (id: string) => void;
}

export const FreelanceManager: React.FC<FreelanceManagerProps> = ({ transactions, onAddTransaction, onDeleteTransaction }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'clients' | 'projects' | 'finance'>('dashboard');
  
  // Filter for freelance only transactions
  const freelanceTransactions = useMemo(() => transactions.filter(t => t.category === 'freelance'), [transactions]);

  // --- Data State (Mock Database) ---
  const [clients, setClients] = useState<Client[]>([
    { id: 'c1', name: 'Acme Corp', email: 'contact@acme.com', company: 'Acme Inc.' },
    { id: 'c2', name: 'John Doe', email: 'john@gmail.com' },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    { id: 'p1', clientId: 'c1', name: 'Promo Video Q3', status: 'in-progress', deadline: '2023-11-15', budget: 1500 },
    { id: 'p2', clientId: 'c2', name: 'Wedding Highlight', status: 'done', deadline: '2023-10-01', budget: 800 },
  ]);

  // --- Derived Metrics ---
  const totalEarnings = useMemo(() => freelanceTransactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0), [freelanceTransactions]);
  const totalExpenses = useMemo(() => freelanceTransactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0), [freelanceTransactions]);
  const netProfit = totalEarnings - totalExpenses;
  const profitMargin = totalEarnings > 0 ? Math.round((netProfit / totalEarnings) * 100) : 0;
  
  const activeProjectsCount = projects.filter(p => p.status === 'in-progress' || p.status === 'todo').length;

  // --- Helpers for Charts ---
  const pieData = [
    { name: 'Profit', value: netProfit > 0 ? netProfit : 0 },
    { name: 'Expenses', value: totalExpenses },
  ];
  const COLORS = ['#d97706', '#ef4444']; // Amber-600, Red-500

  // --- Handlers ---
  const [newClientName, setNewClientName] = useState('');
  const addClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName) return;
    setClients([...clients, { id: Date.now().toString(), name: newClientName, email: '' }]);
    setNewClientName('');
  };
  
  const deleteClient = (id: string) => {
      setClients(clients.filter(c => c.id !== id));
  };

  const [newProjectName, setNewProjectName] = useState('');
  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName) return;
    // defaults
    setProjects([...projects, { 
        id: Date.now().toString(), 
        clientId: clients[0]?.id || '', 
        name: newProjectName, 
        status: 'todo', 
        deadline: new Date().toISOString().split('T')[0], 
        budget: 0 
    }]);
    setNewProjectName('');
  };

  const deleteProject = (id: string) => {
      setProjects(projects.filter(p => p.id !== id));
  };

  // Finance form state
  const [earningDesc, setEarningDesc] = useState('');
  const [earningAmount, setEarningAmount] = useState('');

  const handleAddEarning = (e: React.FormEvent) => {
      e.preventDefault();
      if(!earningDesc || !earningAmount) return;
      onAddTransaction({
          id: Date.now().toString(),
          description: earningDesc,
          amount: parseFloat(earningAmount),
          type: 'income',
          category: 'freelance',
          date: new Date().toISOString().split('T')[0]
      });
      setEarningDesc('');
      setEarningAmount('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h2 className="text-3xl font-bold text-stone-800">Freelance Hub</h2>
                <p className="text-stone-500">Manage clients, projects & cashflow.</p>
            </div>
            <div className="flex bg-white p-1 rounded-2xl border border-stone-200 shadow-sm">
                {(['dashboard', 'clients', 'projects', 'finance'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                            activeTab === tab ? 'bg-stone-800 text-white shadow-md' : 'text-stone-500 hover:bg-stone-50'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
        </div>

        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4 relative overflow-hidden">
                        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl"><DollarSign size={32} /></div>
                        <div>
                            <p className="text-stone-500 text-sm font-medium">Net Profit</p>
                            <div className="flex items-center gap-2">
                                <p className="text-2xl font-bold text-stone-800">${netProfit.toLocaleString()}</p>
                                <span className="flex items-center text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                    <ArrowUpRight size={10} className="mr-0.5" /> 12.5%
                                </span>
                            </div>
                        </div>
                    </div>
                     <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                        <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Briefcase size={32} /></div>
                        <div>
                            <p className="text-stone-500 text-sm font-medium">Active Projects</p>
                            <div className="flex items-center gap-2">
                                <p className="text-2xl font-bold text-stone-800">{activeProjectsCount}</p>
                                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                                    +2 new
                                </span>
                            </div>
                        </div>
                    </div>
                     <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
                        <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl"><Users size={32} /></div>
                        <div>
                            <p className="text-stone-500 text-sm font-medium">Total Clients</p>
                             <div className="flex items-center gap-2">
                                <p className="text-2xl font-bold text-stone-800">{clients.length}</p>
                                <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                                    +1 this month
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm h-[300px] flex items-center">
                        <div className="w-1/2">
                             <h3 className="text-xl font-bold text-stone-800 mb-2">Income vs Expense</h3>
                             <p className="text-stone-500 text-sm">Visual breakdown of your freelance finances.</p>

                             <div className="space-y-3 mt-8">
                                <div className="flex items-center gap-2 text-sm text-stone-600">
                                    <div className="w-3 h-3 rounded-full bg-amber-600"></div> Profit (${netProfit})
                                </div>
                                <div className="flex items-center gap-2 text-sm text-stone-600">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div> Expenses (${totalExpenses})
                                </div>
                             </div>
                        </div>
                        <div className="w-1/2 h-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="fill-stone-800 text-3xl font-bold">
                                        {profitMargin}%
                                    </text>
                                    <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle" className="fill-stone-400 text-[10px] font-bold uppercase tracking-widest">
                                        Margin
                                    </text>
                                </RePieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm overflow-y-auto custom-scrollbar">
                         <h3 className="text-xl font-bold text-stone-800 mb-6">Recent Activity</h3>
                         <div className="space-y-4">
                            {freelanceTransactions.slice(0, 4).map(t => (
                                <div key={t.id} className="flex justify-between items-center py-2 border-b border-stone-50 last:border-0">
                                    <span className="font-medium text-stone-700">{t.description}</span>
                                    <span className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
                                        {t.type === 'income' ? '+' : '-'}${t.amount}
                                    </span>
                                </div>
                            ))}
                            {freelanceTransactions.length === 0 && <p className="text-stone-400 italic">No transactions yet.</p>}
                         </div>
                    </div>
                </div>
            </div>
        )}

        {/* Projects View */}
        {activeTab === 'projects' && (
            <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-stone-800">Projects</h3>
                    <form onSubmit={addProject} className="flex gap-2">
                        <input 
                            value={newProjectName}
                            onChange={(e) => setNewProjectName(e.target.value)}
                            placeholder="New Project Name..." 
                            className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-stone-400"
                        />
                        <button type="submit" className="bg-stone-800 text-white p-2 rounded-xl hover:bg-stone-700">
                            <Plus size={20} />
                        </button>
                    </form>
                </div>
                <div className="space-y-3">
                    {projects.map(p => (
                        <div key={p.id} className="flex items-center justify-between p-4 rounded-2xl border border-stone-100 hover:border-amber-200 transition-all bg-stone-50/30 group">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${p.status === 'done' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                    {p.status === 'done' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                                </div>
                                <div>
                                    <h4 className="font-bold text-stone-800">{p.name}</h4>
                                    <p className="text-xs text-stone-500">Client: {clients.find(c => c.id === p.clientId)?.name || 'Unknown'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase ${
                                        p.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 
                                        p.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-stone-200 text-stone-600'
                                    }`}>
                                        {p.status}
                                    </span>
                                    <p className="text-xs text-stone-400 mt-1">Due: {p.deadline}</p>
                                </div>
                                <button 
                                    onClick={() => deleteProject(p.id)}
                                    className="p-2 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {projects.length === 0 && <p className="text-stone-400 italic text-center py-6">No active projects.</p>}
                </div>
            </div>
        )}

        {/* Clients View */}
        {activeTab === 'clients' && (
             <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-stone-800">Clients</h3>
                    <form onSubmit={addClient} className="flex gap-2">
                        <input 
                            value={newClientName}
                            onChange={(e) => setNewClientName(e.target.value)}
                            placeholder="Client Name..." 
                            className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-stone-400"
                        />
                        <button type="submit" className="bg-stone-800 text-white p-2 rounded-xl hover:bg-stone-700">
                            <Plus size={20} />
                        </button>
                    </form>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clients.map(c => (
                        <div key={c.id} className="p-6 rounded-2xl border border-stone-100 bg-stone-50 hover:bg-white hover:shadow-md transition-all group relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-500 text-lg">
                                    {c.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-stone-800 text-lg">{c.name}</h4>
                                    <p className="text-stone-500 text-sm">{c.company}</p>
                                </div>
                            </div>
                            <div className="text-sm text-stone-400">
                                <p>{c.email || 'No email'}</p>
                            </div>
                            <button 
                                onClick={() => deleteClient(c.id)}
                                className="absolute top-4 right-4 p-2 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {clients.length === 0 && <p className="text-stone-400 italic text-center col-span-2 py-6">No clients added.</p>}
                </div>
             </div>
        )}

        {/* Finance View (List of Transactions specific to Freelance) */}
        {activeTab === 'finance' && (
             <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <h3 className="text-xl font-bold text-stone-800">Earnings & Expenses</h3>
                    <form onSubmit={handleAddEarning} className="flex gap-2 w-full md:w-auto">
                        <input
                            placeholder="Desc (e.g. Deposit)"
                            value={earningDesc}
                            onChange={e => setEarningDesc(e.target.value)}
                            className="w-full md:w-40 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-stone-400"
                        />
                         <input
                            type="number"
                            placeholder="$ Amount"
                            value={earningAmount}
                            onChange={e => setEarningAmount(e.target.value)}
                            className="w-24 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-stone-400"
                        />
                        <button 
                            type="submit"
                            className="flex items-center gap-2 bg-stone-800 text-white px-4 py-2 rounded-xl hover:bg-stone-700 text-sm font-bold whitespace-nowrap shadow-lg shadow-stone-200"
                        >
                            <Plus size={16} /> Add Income
                        </button>
                    </form>
                </div>
                <div className="space-y-2">
                    {freelanceTransactions.map(t => (
                         <div key={t.id} className="flex justify-between items-center p-4 rounded-xl border border-stone-100 bg-stone-50 group hover:border-amber-200 transition-all">
                             <div>
                                <p className="font-bold text-stone-700">{t.description}</p>
                                <p className="text-xs text-stone-400">{t.date}</p>
                             </div>
                             <div className="flex items-center gap-4">
                                <span className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {t.type === 'income' ? '+' : '-'}${t.amount}
                                </span>
                                <button 
                                    onClick={() => onDeleteTransaction(t.id)}
                                    className="text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={16} />
                                </button>
                             </div>
                         </div>
                    ))}
                     {freelanceTransactions.length === 0 && <p className="text-stone-400 italic text-center py-10">No freelance transactions found.</p>}
                </div>
             </div>
        )}
    </div>
  );
};