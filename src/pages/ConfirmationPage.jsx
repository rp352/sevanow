import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';

const ConfirmationPage = () => {
    // Simulate confetti or success effect on mount
    useEffect(() => {
        // Could add confetti library here
    }, []);

    return (
        <div className="min-h-screen pt-24 px-6 flex items-center justify-center">
            <GlassCard className="max-w-xl w-full text-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent pointer-events-none"></div>

                <div className="mb-6 flex justify-center">
                    <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center animate-bounce-in">
                        <CheckCircle className="w-12 h-12 text-green-400" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
                <p className="text-slate-400 mb-8">
                    Your request has been received. A professional will be assigned shortly.
                </p>

                <div className="bg-white/5 rounded-xl p-6 mb-8 text-left border border-white/5">
                    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                        <span className="text-slate-400">Booking ID</span>
                        <span className="font-mono text-cyan-400">#SEVA-8923</span>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-slate-400">Service</span>
                            <span className="font-medium">Electrician</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-400">Date</span>
                            <span className="font-medium">Tomorrow, 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-400">Status</span>
                            <span className="text-yellow-400 text-sm bg-yellow-400/10 px-2 py-0.5 rounded">Pending Assignment</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/dashboard">
                        <Button variant="primary" className="w-full sm:w-auto">
                            View My Bookings
                        </Button>
                    </Link>
                    <Link to="/">
                        <Button variant="secondary" className="w-full sm:w-auto">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </GlassCard>
        </div>
    );
};

export default ConfirmationPage;
