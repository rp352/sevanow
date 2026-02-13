import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Search, Filter, MoreVertical, X, Check, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const [selectedBooking, setSelectedBooking] = useState(null);

    const bookings = [
        { id: 'BLK-9921', user: 'Rahul Verma', service: 'Electrician', status: 'Pending', urgency: 'High', date: 'Feb 14, 2026' },
        { id: 'BLK-9922', user: 'Sneha Gupta', service: 'Plumbing', status: 'Confirmed', urgency: 'Normal', date: 'Feb 14, 2026' },
        { id: 'BLK-9923', user: 'Vikram Singh', service: 'Carpenter', status: 'Completed', urgency: 'Normal', date: 'Feb 13, 2026' },
        { id: 'BLK-9924', user: 'Anjali Rao', service: 'Cleaning', status: 'Cancelled', urgency: 'Normal', date: 'Feb 12, 2026' },
        { id: 'BLK-9925', user: 'Amit Kumar', service: 'AC Repair', status: 'Pending', urgency: 'Emergency', date: 'Feb 15, 2026' },
    ];

    return (
        <div className="min-h-screen bg-slate-900">
            <Sidebar />

            <main className="pl-64 pt-24 pr-8 pb-8">
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                        <p className="text-slate-400 text-sm">Welcome back, Admin</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                            <input type="text" placeholder="Search bookings..." className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 w-64" />
                        </div>
                        <button className="p-2 bg-white/5 rounded-lg border border-white/10 text-slate-400 hover:text-white">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                    <StatCard title="Total Bookings" value="1,248" change="+12.5%" />
                    <StatCard title="Active Users" value="843" change="+5.2%" />
                    <StatCard title="Revenue (Est)" value="₹1.2L" change="+8.1%" />
                    <StatCard title="Pending" value="34" change="-2.4%" color="text-yellow-400" />
                </div>

                {/* Recent Bookings Table */}
                <GlassCard className="p-0 overflow-hidden">
                    <div className="p-6 border-b border-white/10 flex justify-between items-center">
                        <h3 className="font-bold">Recent Bookings</h3>
                        <Button variant="ghost" className="text-xs">View All</Button>
                    </div>
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="bg-white/5 text-slate-400 border-b border-white/10">
                                <th className="p-4 pl-6">ID</th>
                                <th className="p-4">User</th>
                                <th className="p-4">Service</th>
                                <th className="p-4">Urgency</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Date</th>
                                <th className="p-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {bookings.map(booking => (
                                <tr
                                    key={booking.id}
                                    className="hover:bg-white/5 cursor-pointer transition-colors group"
                                    onClick={() => setSelectedBooking(booking)}
                                >
                                    <td className="p-4 pl-6 font-mono text-cyan-400">{booking.id}</td>
                                    <td className="p-4 font-medium">{booking.user}</td>
                                    <td className="p-4">{booking.service}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${booking.urgency === 'High' ? 'bg-red-500/10 text-red-400' :
                                                booking.urgency === 'Emergency' ? 'bg-red-600/20 text-red-500 animate-pulse' :
                                                    'bg-green-500/10 text-green-400'
                                            }`}>
                                            {booking.urgency}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <StatusBadge status={booking.status} />
                                    </td>
                                    <td className="p-4 text-slate-400">{booking.date}</td>
                                    <td className="p-4 text-right pr-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </GlassCard>
            </main>

            {/* Detail Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                    <GlassCard className="max-w-md w-full relative">
                        <button
                            onClick={() => setSelectedBooking(null)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h2 className="text-xl font-bold mb-1">Booking Details</h2>
                        <p className="text-slate-400 text-sm mb-6">ID: {selectedBooking.id}</p>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-slate-400">Customer</span>
                                <span>{selectedBooking.user}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-slate-400">Service Required</span>
                                <span>{selectedBooking.service}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-slate-400">Date</span>
                                <span>{selectedBooking.date}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/10 pb-2">
                                <span className="text-slate-400">Current Status</span>
                                <StatusBadge status={selectedBooking.status} />
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="primary" className="flex-1 bg-green-600 hover:bg-green-700 border-none">
                                <Check className="w-4 h-4 mr-2" /> Accept
                            </Button>
                            <Button variant="danger" className="flex-1">
                                <Trash2 className="w-4 h-4 mr-2" /> Reject
                            </Button>
                        </div>
                    </GlassCard>
                </div>
            )}
        </div>
    );
};

const StatCard = ({ title, value, change, color = 'text-white' }) => (
    <GlassCard className="p-5">
        <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">{title}</p>
        <div className="flex items-end justify-between">
            <h3 className={`text-2xl font-bold ${color}`}>{value}</h3>
            <span className={`text-xs ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</span>
        </div>
    </GlassCard>
);

const StatusBadge = ({ status }) => (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
            status === 'Cancelled' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
        }`}>
        {status}
    </span>
);

export default AdminDashboard;
