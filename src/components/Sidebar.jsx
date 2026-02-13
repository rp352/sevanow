import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const links = [
        { icon: LayoutDashboard, label: 'Overview', to: '/admin/dashboard' },
        { icon: Calendar, label: 'Bookings', to: '/admin/bookings' },
        { icon: Users, label: 'Users', to: '/admin/users' },
        { icon: Settings, label: 'Settings', to: '/admin/settings' },
    ];

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 pt-24 bg-white/5 border-r border-white/10 flex flex-col">
            <div className="px-6 mb-8">
                <h2 className="text-xs uppercase text-slate-500 font-bold tracking-wider">Main Menu</h2>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
              ${isActive
                                ? 'bg-cyan-500/10 text-cyan-400'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }
            `}
                    >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-white/10">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg text-sm font-medium transition-colors">
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
