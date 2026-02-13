import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mic } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const location = useLocation();
    const isAuthPage = ['/login', '/signup', '/admin'].includes(location.pathname);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center justify-between px-6 md:px-12">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
                <div className="relative">
                    <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <Mic className="w-8 h-8 text-cyan-400 relative z-10" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">
                    SevaNow
                </span>
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-4">
                {!isAuthPage && (
                    <>
                        <Link to="/booking">
                            <Button variant="primary" className="hidden md:inline-flex">
                                Start Booking
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="ghost">Login</Button>
                        </Link>
                    </>
                )}

                {location.pathname === '/' && (
                    <Link to="/admin">
                        <Button variant="ghost" className="text-sm opacity-70 hover:opacity-100">Admin</Button>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
