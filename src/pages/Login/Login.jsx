import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Mail, Lock } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard/GlassCard';

export const Login = () => {
    const [email, setEmail] = useState('test@org.com');
    const [password, setPassword] = useState('user123');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        const res = login(email); // password mocked away for demo 
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />

            <GlassCard className="w-full max-w-md z-10 p-8 shadow-[0_0_40px_rgba(6,182,212,0.15)] relative">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-4 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                        <Shield className="text-cyan-400" size={32} />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-2">AI-CCTV<span className="text-cyan-400">INDORE</span></h1>
                    <p className="text-slate-400 text-sm">Security & Threat Detection Platform</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-sm text-center">
                            {error}
                        </div>
                    )}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3">
                        Secure Login
                    </button>
                    
                    <div className="pt-4 border-t border-slate-700 flex justify-between text-xs text-slate-400">
                        <button type="button" onClick={() => { setEmail('test1@indore.com'); setPassword('mock'); }} className="hover:text-cyan-400">Demo User 1</button>
                        <button type="button" onClick={() => { setEmail('test2@indore.com'); setPassword('mock'); }} className="hover:text-cyan-400">Demo User 2</button>
                        <button type="button" onClick={() => { setEmail('admin@indore.com'); setPassword('mock'); }} className="hover:text-cyan-400">Admin</button>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
};
