import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSecurityMatrix } from '../App';

export default function Dashboard() {
  const { sessionToken, activeUser, terminateSession } = useSecurityMatrix();
  const [summaryData, setSummaryData] = useState({ balanceSummary: { income: 0, expenses: 0, netSavings: 0 }, categoricalDistribution: [], budgets: [] });
  const [ledgerEntries, setLedgerEntries] = useState([]);
  const [filterCat, setFilterCat] = useState('');
  
  // Modals / Input Frame Form States
  const [txnForm, setTxnForm] = useState({ title: '', amount: '', type: 'expense', category: 'Food', date: new Date().toISOString().split('T')[0], description: '' });
  const [budgetForm, setBudgetForm] = useState({ category: 'Food', limitAmount: '' });

  const networkHeaders = { headers: { Authorization: `Bearer ${sessionToken}` } };

  const loadSystemDataMatrices = async () => {
    try {
      const summaryHit = await axios.get('http://localhost:5002/api/dashboard/summary', networkHeaders);
      setSummaryData(summaryHit.data);

      let urlString = 'http://localhost:5002/api/transactions';
      if (filterCat) urlString += `?category=${filterCat}`;
      const ledgerHit = await axios.get(urlString, networkHeaders);
      setLedgerEntries(ledgerHit.data);
    } catch (err) {
      console.error('API Pipeline synchronization failure:', err);
    }
  };

  useEffect(() => { loadSystemDataMatrices(); }, [filterCat]);

  const executeTxnCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5002/api/transactions', { ...txnForm, amount: Number(txnForm.amount) }, networkHeaders);
      setTxnForm({ title: '', amount: '', type: 'expense', category: 'Food', date: new Date().toISOString().split('T')[0], description: '' });
      loadSystemDataMatrices();
    } catch (err) { console.error(err); }
  };

  const executeBudgetConfig = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5002/api/budgets', { ...budgetForm, limitAmount: Number(budgetForm.limitAmount) }, networkHeaders);
      setBudgetForm({ category: 'Food', limitAmount: '' });
      loadSystemDataMatrices();
    } catch (err) { console.error(err); }
  };

  const purgeLedgerItem = async (targetId) => {
    if (!window.confirm('Confirm permanent deletion vector from database ledger?')) return;
    try {
      await axios.delete(`http://localhost:5002/api/transactions/${targetId}`, networkHeaders);
      loadSystemDataMatrices();
    } catch (err) { console.error(err); }
  };

  // Mathematical cross reference helper for matching active spending parameters against budget limits
  const captureCategorySpentVal = (catName) => {
    const trackingMatch = summaryData.categoricalDistribution.find(c => c.category === catName);
    return trackingMatch ? trackingMatch.amount : 0;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="bg-slate-900 border-b border-slate-800 px-8 py-4 flex justify-between items-center shadow-xl">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Nexus Ledger Console</h1>
          <p className="text-slate-400 text-xs">Operator Node identity signature: <span className="text-emerald-400 font-mono">@{activeUser?.username}</span></p>
        </div>
        <button onClick={terminateSession} className="bg-slate-950 hover:bg-red-950 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-900 px-4 py-2 rounded-xl text-xs font-bold transition duration-150">Terminate System Session</button>
      </header>

      <main className="p-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: KPI blocks and Form fields */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Real-time Dynamic KPI Display Panel */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Aggregated Income</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">₹{summaryData.balanceSummary.income.toLocaleString()}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Combined Outflow</div>
              <div className="text-3xl font-black text-rose-500 mt-1">₹{summaryData.balanceSummary.expenses.toLocaleString()}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Net Retained Valuation</div>
              <div className="text-3xl font-black text-blue-400 mt-1">₹{summaryData.balanceSummary.netSavings.toLocaleString()}</div>
            </div>
          </div>

          {/* Add Transaction Form Module Container */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">📂 Log Matrix Action</h3>
            <form onSubmit={executeTxnCreate} className="flex flex-col gap-3 text-sm">
              <input type="text" placeholder="Transaction Title Description" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={txnForm.title} onChange={e => setTxnForm({...txnForm, title: e.target.value})} />
              <input type="number" placeholder="Value Amount (INR)" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={txnForm.amount} onChange={e => setTxnForm({...txnForm, amount: e.target.value})} />
              <div className="grid grid-cols-2 gap-2">
                <select className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={txnForm.type} onChange={e => setTxnForm({...txnForm, type: e.target.value, category: e.target.value === 'income' ? 'Salary' : 'Food'})}>
                  <option value="expense">Debit Outflow</option>
                  <option value="income">Credit Inflow</option>
                </select>
                <select className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={txnForm.category} onChange={e => setTxnForm({...txnForm, category: e.target.value})}>
                  {txnForm.type === 'expense' ? (
                    <>
                      <option value="Food">Food</option><option value="Rent">Rent</option><option value="Travel">Travel</option>
                      <option value="Shopping">Shopping</option><option value="Bills">Bills</option><option value="Education">Education</option><option value="Other">Other</option>
                    </>
                  ) : (
                    <>
                      <option value="Salary">Salary</option><option value="Freelance">Freelance</option><option value="Other">Other</option>
                    </>
                  )}
                </select>
              </div>
              <input type="date" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={txnForm.date} onChange={e => setTxnForm({...txnForm, date: e.target.value})} />
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 font-bold p-3 rounded-xl transition mt-2 text-white">Commit Balanced Vector</button>
            </form>
          </div>

          {/* Budget Calibration Threshold Input Block */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">🛡️ Calibrate Ceiling Thresholds</h3>
            <form onSubmit={executeBudgetConfig} className="flex flex-col gap-3 text-sm">
              <select className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={budgetForm.category} onChange={e => setBudgetForm({...budgetForm, category: e.target.value})}>
                <option value="Food">Food</option><option value="Rent">Rent</option><option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option><option value="Bills">Bills</option><option value="Education">Education</option>
              </select>
              <input type="number" placeholder="Ceiling Threshold Amount (INR)" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none" value={budgetForm.limitAmount} onChange={e => setBudgetForm({...budgetForm, limitAmount: e.target.value})} />
              <button type="submit" className="bg-blue-600 hover:bg-blue-500 font-bold p-3 rounded-xl transition text-white">Deploy Ceiling Limit</button>
            </form>
          </div>

        </div>

        {/* RIGHT COLUMNS: Alerts, Analytics Visualization fallback display loops, and Ledger logs */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Live Reactive Budget Violation Alert Engine Display Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">⚠️ Active Budget Capacity Guard Status</h3>
            <div className="flex flex-col gap-3">
              {summaryData.budgets.length === 0 ? (
                <p className="text-slate-500 text-xs italic">No boundary metrics configured within active memory pools.</p>
              ) : (
                summaryData.budgets.map(b => {
                  const currentSpentVal = captureCategorySpentVal(b.category);
                  const exhaustionRatioPercentage = Math.min((currentSpentVal / b.limitAmount) * 100, 100);
                  const isViolated = currentSpentVal > b.limitAmount;

                  return (
                    <div key={b._id} className={`p-4 rounded-xl border ${isViolated ? 'bg-red-950/30 border-red-900 text-red-200' : 'bg-slate-950 border-slate-800'}`}>
                      <div className="flex justify-between items-center text-sm font-bold mb-1">
                        <span>{b.category} Tracking Sector</span>
                        <span className={isViolated ? 'text-red-400 animate-pulse' : 'text-slate-400'}>
                          {currentSpentVal} / {b.limitAmount} INR ({exhaustionRatioPercentage.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${isViolated ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${exhaustionRatioPercentage}%` }}></div>
                      </div>
                      {isViolated && <div className="text-xs text-red-400 font-black mt-2">🚨 THRESHOLD CRITICAL BREAK: Expenditures in {b.category} exceed safe balance boundary bounds!</div>}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Categorical Distribution Visual Graph Blocks */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">📊 Resource Allocation Distribution Metrics</h3>
            {summaryData.categoricalDistribution.length === 0 ? (
              <p className="text-slate-500 text-xs italic">Insufficient balance record vectors to compile chart assets.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {summaryData.categoricalDistribution.map((item, index) => {
                  const maximumValueRef = Math.max(...summaryData.categoricalDistribution.map(o => o.amount), 1);
                  const itemRatioWidth = (item.amount / maximumValueRef) * 100;
                  return (
                    <div key={index} className="text-xs">
                      <div className="flex justify-between text-slate-300 font-mono mb-1">
                        <span>{item.category}</span>
                        <span className="font-bold">₹{item.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full h-3 bg-slate-950 rounded-md overflow-hidden border border-slate-800">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-md" style={{ width: `${itemRatioWidth}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Ledger History Listing Log Frame with Categories Aggregators */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex-1">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
              <h3 className="text-lg font-bold text-white">📜 Complete Financial Ledger Log</h3>
              <select className="bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-slate-300 focus:outline-none" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                <option value="">Display All Sectors</option>
                <option value="Food">Food</option><option value="Rent">Rent</option><option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option><option value="Bills">Bills</option><option value="Education">Education</option>
                <option value="Salary">Salary</option><option value="Freelance">Freelance</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-bold text-xs uppercase tracking-wider">
                    <th className="pb-3">Timestamp</th>
                    <th className="pb-3">Descriptor</th>
                    <th className="pb-3">Sector</th>
                    <th className="pb-3 text-right">Valuation</th>
                    <th className="pb-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {ledgerEntries.length === 0 ? (
                    <tr><td colSpan="5" className="py-8 text-center text-slate-500 italic text-xs">No accounting entries recorded within target query vector filters.</td></tr>
                  ) : (
                    ledgerEntries.map(txn => (
                      <tr key={txn._id} className="hover:bg-slate-800/20 transition">
                        <td className="py-3 text-xs text-slate-400 font-mono">{new Date(txn.date).toLocaleDateString()}</td>
                        <td className="py-3 font-semibold text-slate-200">{txn.title}</td>
                        <td className="py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${txn.type === 'income' ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>{txn.category}</span></td>
                        <td className={`py-3 text-right font-mono font-bold ${txn.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {txn.type === 'income' ? '+' : '-'}₹{txn.amount.toLocaleString()}
                        </td>
                        <td className="py-3 text-center">
                          <button onClick={() => purgeLedgerItem(txn._id)} className="text-slate-600 hover:text-red-400 font-bold transition text-xs px-2">Purge</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}