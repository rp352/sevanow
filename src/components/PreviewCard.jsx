import React from 'react';
import { Calendar, MapPin, AlertCircle, Wrench, Edit2 } from 'lucide-react';
import GlassCard from './GlassCard';
import Button from './Button';

const PreviewCard = ({ data, onEdit }) => {
    if (!data) return null;

    return (
        <div className="animate-slide-in-right">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                    Live Booking Preview
                </h3>
                <button onClick={onEdit} className="text-slate-400 hover:text-white transition-colors">
                    <Edit2 className="w-4 h-4" />
                </button>
            </div>

            <GlassCard className="border-t-4 border-t-cyan-500 bg-gradient-to-b from-white/10 to-transparent">
                {/* Service Type */}
                <div className="mb-6">
                    <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">Service</label>
                    <div className="flex items-center gap-3 text-xl font-bold">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <Wrench className="w-5 h-5 text-blue-400" />
                        </div>
                        {data.service || '...'}
                    </div>
                </div>

                {/* Issue Description */}
                <div className="mb-6">
                    <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">Issue</label>
                    <p className="text-slate-300 bg-white/5 p-3 rounded-lg border border-white/5">
                        {data.issue || 'Pending details...'}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    {/* Date & Time */}
                    <div>
                        <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">When</label>
                        <div className="flex items-start gap-2">
                            <Calendar className="w-4 h-4 text-slate-400 mt-1" />
                            <div>
                                <div className="font-medium">{data.date || '--'}</div>
                                <div className="text-sm text-slate-400">{data.time || '--'}</div>
                            </div>
                        </div>
                    </div>

                    {/* Urgency */}
                    <div>
                        <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">Urgency</label>
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${data.urgency === 'High' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                                data.urgency === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                    'bg-green-500/20 text-green-400 border-green-500/30'
                            }`}>
                            <AlertCircle className="w-3 h-3" />
                            {data.urgency || 'Normal'}
                        </div>
                    </div>
                </div>

                {/* Address */}
                <div>
                    <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">Location</label>
                    <div className="flex items-start gap-2 text-slate-300">
                        <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                        {data.address || '...'}
                    </div>
                </div>
            </GlassCard>
        </div>
    );
};

export default PreviewCard;
