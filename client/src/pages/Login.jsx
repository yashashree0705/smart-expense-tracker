import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useSecurityMatrix } from '../App';

export default function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [feedbackError, setFeedbackError] = useState('');
  const { compileLoginSession } = useSecurityMatrix();
  const navigate = useNavigate();

  const processFormAuthentication = async (e) => {
    e.preventDefault();
    try {
      const infrastructureHit = await axios.post('http://localhost:5002/api/auth/login', credentials);
      compileLoginSession(infrastructureHit.data.token, infrastructureHit.data.user);
      navigate('/dashboard');
    } catch (err) {
      setFeedbackError(err.response?.data?.message || 'Identity clearance authentication trace dropped.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="text-emerald-400 text-xs font-bold tracking-widest text-center mb-2 uppercase">System Entry Portal</div>
        <h2 className="text-3xl font-extrabold text-white text-center mb-6 tracking-tight">Nexus Capital Sync</h2>
        {feedbackError && <div className="bg-red-950/50 border border-red-800 text-red-400 p-3 rounded-lg text-sm mb-4 text-center">{feedbackError}</div>}
        <form onSubmit={processFormAuthentication} className="flex flex-col gap-4">
          <input type="email" placeholder="Verification Account Email" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500 transition" value={credentials.email} onChange={e => setCredentials({...credentials, email: e.target.value})} />
          <input type="password" placeholder="Passphrase Signature Secret" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500 transition" value={credentials.password} onChange={e => setCredentials({...credentials, password: e.target.value})} />
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold p-3 rounded-xl shadow-lg shadow-emerald-900/30 transition duration-200 mt-2">Decrypt Ledger Access</button>
        </form>
        <p className="text-slate-400 text-xs text-center mt-6">New financial node footprint? <Link to="/register" className="text-emerald-400 hover:underline font-bold">Instantiate Profile Node</Link></p>
      </div>
    </div>
  );
}