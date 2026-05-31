import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useSecurityMatrix } from '../App';

export default function Register() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const { compileLoginSession } = useSecurityMatrix();
  const navigate = useNavigate();

  const handleAccountDeployment = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5002/api/auth/register', formData);
      compileLoginSession(response.data.token, response.data.user);
      navigate('/dashboard');
    } catch (err) {
      setFeedbackMsg(err.response?.data?.message || 'Profile cluster allocation failure.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="text-blue-400 text-xs font-bold tracking-widest text-center mb-2 uppercase">Initial Account Setup Wizard</div>
        <h2 className="text-3xl font-extrabold text-white text-center mb-6 tracking-tight">Forge Fiscal Profile</h2>
        {feedbackMsg && <div className="bg-red-950/50 border border-red-800 text-red-400 p-3 rounded-lg text-sm mb-4 text-center">{feedbackMsg}</div>}
        <form onSubmit={handleAccountDeployment} className="flex flex-col gap-4">
          <input type="text" placeholder="Desired Operational Username" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
          <input type="email" placeholder="Contact Verification Email Address" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Passphrase Cryptographic Key" required className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded-xl shadow-lg shadow-blue-900/30 transition duration-200 mt-2">Deploy Profile Node</button>
        </form>
        <p className="text-slate-400 text-xs text-center mt-6">Already possess system authorization? <Link to="/login" className="text-blue-400 hover:underline font-bold">Verify Entry Passphrase</Link></p>
      </div>
    </div>
  );
}