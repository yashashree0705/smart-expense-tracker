import React, { useState } from 'react';

export default function App() {
  // Navigation State (Which page are we looking at?)
  const [currentPage, setCurrentPage] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  // Category Filter State
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Budget Limit Alert Threshold (Set to Rs. 30,000)
  const [monthlyBudgetLimit, setMonthlyBudgetLimit] = useState(30000);

  // Sample data to start with
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Freelance Design Project', amount: 45000, type: 'income', category: 'Salary', date: '2026-05-15' },
    { id: 2, text: 'D-Mart Groceries', amount: -6500, type: 'expense', category: 'Food', date: '2026-05-18' },
    { id: 3, text: 'House Rent', amount: -15000, type: 'expense', category: 'Housing', date: '2026-05-20' },
    { id: 4, text: 'Petrol Refuel', amount: -2200, type: 'expense', category: 'Transportation', date: '2026-05-22' },
    { id: 5, text: 'Movie & Dinner Night Out', amount: -3800, type: 'expense', category: 'Entertainment', date: '2026-05-25' },
  ]);

  // Form Input States
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');

  // --- MATH ENGINE ---
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + Math.abs(t.amount), 0);
  const netBalance = income - totalExpenses;

  // Calculate totals for each category
  const categoryTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const amt = Math.abs(t.amount);
      acc[t.category] = (acc[t.category] || 0) + amt;
      return acc;
    }, {});

  const categoriesList = ['Food', 'Housing', 'Transportation', 'Entertainment', 'Utilities', 'Salary'];
  const maxCategoryValue = Math.max(...Object.values(categoryTotals), 1);

  // Filter the list based on user selection
  const filteredTransactions = transactions.filter(t => {
    if (selectedCategory === 'All') return true;
    return t.category === selectedCategory;
  });

  // --- ACTIONS & HANDLERS ---
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setCurrentPage('dashboard');
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text: description,
      amount: type === 'expense' ? -Math.abs(parseFloat(amount)) : parseFloat(amount),
      type,
      category: type === 'income' ? 'Salary' : category,
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions([newTransaction, ...transactions]);
    setDescription('');
    setAmount('');
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Fake CSV Import
  const handleCSVImportSimulate = () => {
    const mockCSVData = [
      { id: 201, text: 'Zomato Delivery', amount: -750, type: 'expense', category: 'Food', date: '2026-05-29' },
      { id: 202, text: 'Electricity Bill', amount: -3200, type: 'expense', category: 'Utilities', date: '2026-05-30' }
    ];
    setTransactions(prev => [...mockCSVData, ...prev]);
    alert('✔ CSV Import successful! Added 2 new items to your list.');
  };

  // Fake CSV Export
  const handleCSVExportSimulate = () => {
    let csvContent = "data:text/csv;charset=utf-8,ID,Description,Amount,Type,Category,Date\n";
    transactions.forEach(t => {
      csvContent += `${t.id},"${t.text}",${t.amount},${t.type},${t.category},${t.date}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "My_Expense_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: 'system-ui, sans-serif', color: '#fff', padding: '20px' },
    card: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' },
    input: { padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#fff', fontSize: '15px', outline: 'none' },
    button: { padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#38bdf8', color: '#0f172a', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
    link: { color: '#38bdf8', textDecoration: 'none', cursor: 'pointer', fontWeight: '500' }
  };

  // --- VIEW 1: LOGIN ---
  if (currentPage === 'login') {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ marginBottom: '32px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '26px', fontWeight: '700', color: '#38bdf8', margin: '0 0 8px 0' }}>Welcome Back!</h1>
            <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Log in to check your budget</p>
          </div>
          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#cbd5e1' }}>Email Address</label>
              <input type="email" placeholder="e.g. rahul@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#cbd5e1' }}>Password</label>
              <input type="password" placeholder="••••••••" style={styles.input} required />
            </div>
            <button type="submit" style={styles.button}>Sign In</button>
          </form>
          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
            Don't have an account? <span onClick={() => { setEmail(''); setCurrentPage('register'); }} style={styles.link}>Sign Up</span>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: REGISTER ---
  if (currentPage === 'register') {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ marginBottom: '32px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '26px', fontWeight: '700', color: '#38bdf8', margin: '0 0 8px 0' }}>Create Account</h1>
            <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Sign up to start tracking your expenses</p>
          </div>
          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#cbd5e1' }}>Full Name</label>
              <input type="text" placeholder="e.g. Rahul Sharma" value={fullName} onChange={(e) => setFullName(e.target.value)} style={styles.input} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#cbd5e1' }}>Email Address</label>
              <input type="email" placeholder="e.g. rahul@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#cbd5e1' }}>Password</label>
              <input type="password" placeholder="••••••••" style={styles.input} required />
            </div>
            <button type="submit" style={styles.button}>Sign Up</button>
          </form>
          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
            Already have an account? <span onClick={() => { setEmail(''); setCurrentPage('login'); }} style={styles.link}>Sign In</span>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 3: LIVE DASHBOARD ---
  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', color: '#fff' }}>
      {/* Top Navbar */}
      <nav style={{ backgroundColor: '#1e293b', padding: '16px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' }}>
        <h2 style={{ margin: 0, color: '#38bdf8', fontSize: '20px', fontWeight: '700' }}>💸 Smart Expense Tracker</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <span style={{ color: '#94a3b8', fontSize: '14px' }}>Logged in as: {email || 'user@example.com'}</span>
          <button onClick={() => { setEmail(''); setCurrentPage('login'); }} style={{ background: 'none', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Logout</button>
        </div>
      </nav>

      {/* OVER-SPENDING ALARM BANNER */}
      {totalExpenses > monthlyBudgetLimit && (
        <div style={{ backgroundColor: '#7f1d1d', color: '#fca5a5', padding: '14px 40px', textAlign: 'center', fontWeight: '600', borderBottom: '1px solid #b91c1c' }}>
          <span>⚠️ Overspending Warning: Your total monthly expenses (₹{totalExpenses.toLocaleString('en-IN')}) have crossed your safe budget limit of ₹{monthlyBudgetLimit.toLocaleString('en-IN')}!</span>
        </div>
      )}

      {/* Grid Layout */}
      <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '30px' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* BUDGET CARDS SUMMARY */}
          <div style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', fontWeight: '600' }}>Total Balance</div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: netBalance >= 0 ? '#10b981' : '#ef4444', marginTop: '6px' }}>₹{netBalance.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', fontWeight: '600' }}>Income This Month</div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#10b981', marginTop: '6px' }}>+₹{income.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', fontWeight: '600' }}>Total Spent</div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#ef4444', marginTop: '6px' }}>-₹{totalExpenses.toLocaleString('en-IN')}</div>
            </div>
          </div>

          {/* SPENDING CHARTS */}
          <div style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '600', color: '#38bdf8' }}>📊 Spending Breakdown by Category</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {categoriesList.filter(c => c !== 'Salary').map(cat => {
                const amountSpent = categoryTotals[cat] || 0;
                const percentageFilled = Math.min((amountSpent / maxCategoryValue) * 100, 100);
                return (
                  <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: '#cbd5e1' }}>{cat}</span>
                      <span style={{ fontWeight: '600' }}>₹{amountSpent.toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', backgroundColor: '#0f172a', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${percentageFilled}%`, height: '100%', backgroundColor: cat === 'Food' ? '#f59e0b' : cat === 'Housing' ? '#3b82f6' : cat === 'Transportation' ? '#ec4899' : cat === 'Entertainment' ? '#8b5cf6' : '#10b981', transition: 'width 0.4s' }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ADD NEW TRANSACTION FORM */}
          <div style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '600' }}>Add New Expense or Income</h3>
            <form onSubmit={handleAddTransaction} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: '#cbd5e1' }}>What did you pay for?</label>
                <input type="text" placeholder="e.g. Swiggy food, Office salary, Electric bill" value={description} onChange={(e) => setDescription(e.target.value)} style={styles.input} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', color: '#cbd5e1' }}>Amount (₹)</label>
                  <input type="number" placeholder="How much?" value={amount} onChange={(e) => setAmount(e.target.value)} style={styles.input} required />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', color: '#cbd5e1' }}>Type</label>
                  <select value={type} onChange={(e) => setType(e.target.value)} style={styles.input}>
                    <option value="expense">Spent Money (Expense)</option>
                    <option value="income">Earned Money (Income)</option>
                  </select>
                </div>
              </div>
              {type === 'expense' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', color: '#cbd5e1' }}>Choose Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
                    {categoriesList.filter(c => c !== 'Salary').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
              <button type="submit" style={{ ...styles.button, backgroundColor: '#10b981', color: '#fff', marginTop: '6px' }}>Save Transaction</button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>Your Transaction History</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleCSVImportSimulate} style={{ padding: '6px 12px', fontSize: '12px', backgroundColor: '#334155', color: '#fff', border: '1px solid #475569', borderRadius: '6px', cursor: 'pointer' }}>Import CSV</button>
              <button onClick={handleCSVExportSimulate} style={{ padding: '6px 12px', fontSize: '12px', backgroundColor: '#334155', color: '#38bdf8', border: '1px solid #475569', borderRadius: '6px', cursor: 'pointer' }}>Export CSV</button>
            </div>
          </div>

          {/* QUICK CATEGORY FILTERS */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {['All', ...categoriesList].map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} style={{ padding: '6px 12px', borderRadius: '20px', border: 'none', fontSize: '12px', cursor: 'pointer', backgroundColor: selectedCategory === cat ? '#38bdf8' : '#0f172a', color: selectedCategory === cat ? '#0f172a' : '#94a3b8', fontWeight: '600', transition: 'all 0.2s' }}>
                {cat}
              </button>
            ))}
          </div>

          {/* SCROLLABLE LIST OF ITEMS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '560px' }}>
            {filteredTransactions.map((t) => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', backgroundColor: '#0f172a', borderRadius: '8px', borderLeft: `4px solid ${t.type === 'income' ? '#10b981' : '#ef4444'}` }}>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{t.text}</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px', display: 'flex', gap: '10px' }}>
                    <span>📅 {t.date}</span>
                    <span style={{ color: '#38bdf8', backgroundColor: '#1e293b', padding: '1px 6px', borderRadius: '4px' }}>{t.category}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ fontWeight: '700', fontSize: '15px', color: t.type === 'income' ? '#10b981' : '#ef4444' }}>
                    {t.type === 'income' ? '+' : '-'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                  </span>
                  <button onClick={() => handleDeleteTransaction(t.id)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: '14px' }}>✕</button>
                </div>
              </div>
            ))}
            {filteredTransactions.length === 0 && (
              <div style={{ textAlign: 'center', color: '#64748b', padding: '40px 0', fontSize: '14px' }}>No transactions found under this category filter.</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}