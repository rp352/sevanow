import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import GlassCard from '../components/GlassCard';

const AdminLogin = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        setTimeout(() => {
            // Hardcoded admin credential check
            if (email === 'admin@sevanow.com' && password === 'admin') {
                navigate('/admin/dashboard');
            } else {
                setError('Invalid admin credentials. (Try admin@sevanow.com / admin)');
                setIsLoading(false);
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center bg-gradient-to-br from-slate-900 via-[#0a0e17] to-slate-900">
            <GlassCard className="max-w-md w-full p-8 md:p-10 relative border-l-4 border-l-cyan-500">
                <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>

                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/20">
                        <Shield className="w-8 h-8 text-cyan-400" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold mb-2">Admin Portal</h1>
                    <p className="text-slate-400">Secure access for staff only</p>
                </div>

                <form onSubmit={handleLogin} className="flex flex-col gap-5">
                    <Input
                        id="email"
                        label="Admin Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border-cyan-900/50 focus:border-cyan-500"
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        icon={<Lock className="w-5 h-5 text-slate-400" />}
                    />

                    {error && (
                        <div className="flex items-center gap-2 text-red-400 bg-red-500/10 p-3 rounded-lg text-sm border border-red-500/20">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full mt-2 bg-gradient-to-r from-cyan-600 to-blue-700" isLoading={isLoading}>
                        Access Dashboard
                    </Button>
                </form>
            </GlassCard>
        </div>
    );
};

export default AdminLogin;
