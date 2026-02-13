import React from 'react';
import { Calendar, Clock, MapPin, MoreHorizontal, AlertCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

const UserDashboard = () => {
    const bookings = [
        { id: 'SEVA-8923', service: 'Electrician', date: 'Feb 15, 2026', time: '5:00 PM', status: 'Pending', urgency: 'High' },
        { id: 'SEVA-8812', service: 'Plumbing', date: 'Feb 10, 2026', time: '11:00 AM', status: 'Completed', urgency: 'Normal' },
        { id: 'SEVA-8745', service: 'AC Repair', date: 'Jan 28, 2026', time: '2:30 PM', status: 'Cancelled', urgency: 'Normal' },
    ];

    return (
        <div className="min-h-screen pt-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
                    <p className="text-slate-400">Manage your past and upcoming service requests</p>
                </div>
                <Button variant="primary" className="hidden sm:inline-flex">
                    + New Booking
                </Button>
            </div>

            <GlassCard className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-slate-400 text-sm uppercase tracking-wider">
                                <th className="p-4 pl-6">Booking ID</th>
                                <th className="p-4">Service</th>
                                <th className="p-4">Date & Time</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right pr-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 pl-6 font-mono text-cyan-400 text-sm">{booking.id}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${booking.service === 'Electrician' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    booking.service === 'Plumbing' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                                                }`}>
                                                <span className="text-xs font-bold">{booking.service[0]}</span>
                                            </div>
                                            <span className="font-medium">{booking.service}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-col text-sm">
                                            <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3 text-slate-500" /> {booking.date}</span>
                                            <span className="flex items-center gap-1.5 text-slate-500"><Clock className="w-3 h-3" /> {booking.time}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${booking.status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                                booking.status === 'Cancelled' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                    'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                            }`}>
                                            {booking.status === 'Pending' && <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>}
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right pr-6">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </div>
    );
};

export default UserDashboard;
