import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowLeft, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import GlassCard from '../components/GlassCard';

const SignupPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSignup = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setIsLoading(false);
            return;
        }

        // Simulate API
        setTimeout(() => {
            navigate('/booking');
        }, 1500);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
            <GlassCard className="max-w-md w-full p-8 md:p-10 relative">
                <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                    <p className="text-slate-400">Join SevaNow to book services instantly</p>
                </div>

                <form onSubmit={handleSignup} className="flex flex-col gap-5">
                    <Input
                        id="fullName"
                        label="Full Name"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        icon={<User className="w-5 h-5 text-slate-400" />}
                    />

                    <Input
                        id="email"
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        icon={<Mail className="w-5 h-5 text-slate-400" />}
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        icon={<Lock className="w-5 h-5 text-slate-400" />}
                    />

                    <Input
                        id="confirmPassword"
                        label="Confirm Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        error={error}
                        icon={<Lock className="w-5 h-5 text-slate-400" />}
                    />

                    {error && (
                        <div className="flex items-center gap-2 text-red-400 bg-red-500/10 p-3 rounded-lg text-sm border border-red-500/20">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full mt-2" isLoading={isLoading}>
                        Create Account
                    </Button>

                    <p className="text-center text-slate-400 text-sm mt-4">
                        Already have an account?{' '}
                        <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                            Login
                        </Link>
                    </p>
                </form>
            </GlassCard>
        </div>
    );
};

export default SignupPage;
