import React, { useState, useMemo } from 'react';
import { Investment, Transaction } from '../types';
import { 
  TrendingUp, TrendingDown, DollarSign, PieChart, 
  ArrowUpRight, ArrowDownRight, Wallet, Plus, Coins, Building, LineChart, Briefcase,
  Pencil, Trash2, Check, X
} from 'lucide-react';

interface FinanceManagerProps {
  transactions: Transaction[];
  onAddTransaction: (t: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export const FinanceManager: React.FC<FinanceManagerProps> = ({ transactions, onAddTransaction, onDeleteTransaction }) => {
  // --- State ---
  const [investments, setInvestments] = useState<Investment[]>([
    { id: '1', name: 'S&P 500 ETF', amount: 12500, type: 'stock', change: 5.2 },
    { id: '2', name: 'Bitcoin', amount: 4200, type: 'crypto', change: -1.2 },
    { id: '3', name: 'Rental Property Fund', amount: 8000, type: 'real-estate', change: 3.5 },
  ]);

  const [newInvestName, setNewInvestName] = useState('');
  const [newInvestAmount, setNewInvestAmount] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // --- Derived Calculations ---
  
  // 1. Calculate Freelance Earnings (Linked)
  const freelanceIncome = useMemo(() => 
    transactions
      .filter(t => t.category === 'freelance' && t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0)
  , [transactions]);

  // 2. Calculate Total Expenses (Personal + Freelance)
  const totalExpenses = useMemo(() => 
    transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0)
  , [transactions]);

  // 3. Investment Total
  const investmentTotal = useMemo(() => 
    investments.reduce((acc, curr) => acc + curr.amount, 0)
  , [investments]);

  // 4. Net Worth (Simple approximation: Investments + Income - Expenses)
  // In a real app, you'd have a base 'Savings' amount. 
  // Here we assume Net Worth = Investments + Cash Balance (Income - Expenses)
  const cashBalance = (freelanceIncome + 
    transactions.filter(t => t.category === 'personal' && t.type === 'income').reduce((acc,t) => acc + t.amount, 0)) 
    - totalExpenses;
  
  const netWorth = investmentTotal + cashBalance;

  // --- Handlers ---
  const handleInvestmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!newInvestName || !newInvestAmount) return;

    if (editingId) {
        // Edit Mode
        setInvestments(prev => prev.map(inv => 
            inv.id === editingId 
            ? { ...inv, name: newInvestName, amount: parseFloat(newInvestAmount) } 
            : inv
        ));
        setEditingId(null);
    } else {
        // Add Mode
        const newInv: Investment = {
            id: Date.now().toString(),
            name: newInvestName,
            amount: parseFloat(newInvestAmount),
            type: 'other',
            change: 0
        };
        setInvestments([...investments, newInv]);
    }
    
    setNewInvestName('');
    setNewInvestAmount('');
  };

  const startEditing = (inv: Investment) => {
      setEditingId(inv.id);
      setNewInvestName(inv.name);
      setNewInvestAmount(inv.amount.toString());
  };

  const deleteInvestment = (id: string) => {
      setInvestments(prev => prev.filter(i => i.id !== id));
      if (editingId === id) {
          cancelEditing();
      }
  };

  const cancelEditing = () => {
      setEditingId(null);
      setNewInvestName('');
      setNewInvestAmount('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 mb-1">Financial Overview</h2>
          <p className="text-stone-500">Track your wealth and investments.</p>
        </div>
        <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-stone-400 uppercase tracking-wider">Total Net Worth</p>
            <p className="text-4xl font-bold text-stone-800">${netWorth.toLocaleString()}</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Net Worth (Mobile visible) */}
        <div className="bg-stone-800 text-white p-6 rounded-3xl shadow-lg md:hidden">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-2">Net Worth</p>
            <p className="text-3xl font-bold">${netWorth.toLocaleString()}</p>
        </div>

        {/* Investment Total */}
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <TrendingUp size={80} />
            </div>
            <div className="relative z-10">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl w-fit mb-4">
                    <LineChart size={24} />
                </div>
                <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Investments</p>
                <h3 className="text-2xl font-bold text-stone-800 mt-1">${investmentTotal.toLocaleString()}</h3>
                <p className="text-emerald-500 text-xs font-bold mt-2 flex items-center gap-1">
                    <ArrowUpRight size={14} /> +4.2% (Avg)
                </p>
            </div>
        </div>

        {/* Linked Freelance Earnings */}
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Briefcase size={80} />
            </div>
            <div className="relative z-10">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl w-fit mb-4">
                    <Wallet size={24} />
                </div>
                <div className="flex items-center gap-2">
                     <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Freelance Earnings</p>
                     <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold">LINKED</span>
                </div>
                <h3 className="text-2xl font-bold text-stone-800 mt-1">${freelanceIncome.toLocaleString()}</h3>
                <p className="text-stone-400 text-xs mt-2">
                    Active Income
                </p>
            </div>
        </div>

        {/* Expenses */}
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <TrendingDown size={80} />
            </div>
            <div className="relative z-10">
                <div className="p-3 bg-red-50 text-red-600 rounded-2xl w-fit mb-4">
                    <PieChart size={24} />
                </div>
                <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Total Expenses</p>
                <h3 className="text-2xl font-bold text-stone-800 mt-1">${totalExpenses.toLocaleString()}</h3>
                <p className="text-stone-400 text-xs mt-2">
                    Freelance & Personal
                </p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Investments Section */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                    <Coins className="text-amber-600" size={24} /> Portfolio
                </h3>
                <form onSubmit={handleInvestmentSubmit} className="flex gap-2">
                    <input 
                        placeholder="Asset name" 
                        value={newInvestName}
                        onChange={e => setNewInvestName(e.target.value)}
                        className={`w-32 border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-stone-400 ${
                            editingId ? 'bg-amber-50 border-amber-200' : 'bg-stone-50 border-stone-200'
                        }`}
                    />
                    <input 
                        placeholder="$" 
                        type="number"
                        value={newInvestAmount}
                        onChange={e => setNewInvestAmount(e.target.value)}
                        className={`w-20 border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-stone-400 ${
                            editingId ? 'bg-amber-50 border-amber-200' : 'bg-stone-50 border-stone-200'
                        }`}
                    />
                    {editingId ? (
                        <>
                             <button type="submit" className="bg-emerald-600 text-white p-2 rounded-xl hover:bg-emerald-700 transition-colors">
                                <Check size={18} />
                            </button>
                            <button type="button" onClick={cancelEditing} className="bg-stone-200 text-stone-500 p-2 rounded-xl hover:bg-stone-300 transition-colors">
                                <X size={18} />
                            </button>
                        </>
                    ) : (
                        <button type="submit" className="bg-stone-800 text-white p-2 rounded-xl hover:bg-stone-700 transition-colors">
                            <Plus size={18} />
                        </button>
                    )}
                </form>
            </div>
            
            <div className="space-y-4">
                {investments.map(inv => (
                    <div key={inv.id} className="group flex items-center justify-between p-4 rounded-2xl border border-stone-100 hover:border-amber-200 hover:bg-stone-50/50 transition-all relative">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${
                                inv.type === 'stock' ? 'bg-blue-50 text-blue-600' : 
                                inv.type === 'crypto' ? 'bg-purple-50 text-purple-600' :
                                inv.type === 'real-estate' ? 'bg-emerald-50 text-emerald-600' : 'bg-stone-100 text-stone-600'
                            }`}>
                                {inv.type === 'stock' ? <LineChart size={20} /> : 
                                 inv.type === 'crypto' ? <Coins size={20} /> :
                                 inv.type === 'real-estate' ? <Building size={20} /> : <Wallet size={20} />}
                            </div>
                            <div>
                                <h4 className="font-bold text-stone-800">{inv.name}</h4>
                                <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 capitalize">{inv.type}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="font-bold text-stone-800">${inv.amount.toLocaleString()}</p>
                                <p className={`text-xs font-bold flex items-center justify-end gap-1 ${inv.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                    {inv.change >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                    {Math.abs(inv.change)}%
                                </p>
                            </div>
                            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 border-l border-stone-200 pl-3">
                                <button 
                                    onClick={() => startEditing(inv)}
                                    className="p-1 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                                    title="Edit"
                                >
                                    <Pencil size={14} />
                                </button>
                                <button 
                                    onClick={() => deleteInvestment(inv.id)}
                                    className="p-1 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {investments.length === 0 && <p className="text-stone-400 italic text-center py-6">No investments added.</p>}
            </div>
        </div>

        {/* Combined Transactions */}
        <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
            <h3 className="text-xl font-bold text-stone-800 mb-6">Recent Activity</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                {transactions.slice().sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(t => (
                    <div key={t.id} className="flex justify-between items-center py-3 border-b border-stone-50 last:border-0">
                         <div>
                            <p className="font-bold text-stone-700 text-sm">{t.description}</p>
                            <div className="flex gap-2 text-[10px] mt-0.5">
                                <span className="text-stone-400">{t.date}</span>
                                <span className={`px-1.5 rounded-sm ${
                                    t.category === 'freelance' ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-500'
                                } uppercase tracking-wide`}>
                                    {t.category}
                                </span>
                            </div>
                         </div>
                         <div className="flex items-center gap-2">
                             <span className={`font-bold text-sm ${t.type === 'income' ? 'text-emerald-600' : 'text-stone-800'}`}>
                                 {t.type === 'income' ? '+' : '-'}${t.amount}
                             </span>
                             <button 
                                onClick={() => onDeleteTransaction(t.id)}
                                className="text-stone-300 hover:text-red-500 transition-colors"
                             >
                                <Trash2 size={14} />
                             </button>
                         </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-stone-100">
                <p className="text-xs text-stone-400 text-center mb-4">Quick Add Expense</p>
                <div className="grid grid-cols-2 gap-2">
                    <button 
                        onClick={() => onAddTransaction({
                            id: Date.now().toString(),
                            description: 'Personal Expense',
                            amount: 50,
                            type: 'expense',
                            category: 'personal',
                            date: new Date().toISOString().split('T')[0]
                        })}
                        className="p-2 rounded-xl bg-stone-50 text-stone-600 text-xs font-bold hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                        - $50 Food
                    </button>
                    <button 
                         onClick={() => onAddTransaction({
                            id: Date.now().toString(),
                            description: 'Invest Deposit',
                            amount: 100,
                            type: 'expense',
                            category: 'personal',
                            date: new Date().toISOString().split('T')[0]
                        })}
                        className="p-2 rounded-xl bg-stone-50 text-stone-600 text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                        - $100 Invest
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};