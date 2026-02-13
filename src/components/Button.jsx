import React from 'react';
import { Loader2 } from 'lucide-react';
import '../styles/global.css';

const Button = ({
    children,
    variant = 'primary',
    isLoading = false,
    disabled = false,
    className = '',
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] border border-transparent',
        // We using vanilla CSS classes defined below for gradients since tailwind isn't fully set up yet
        // Actually, I should use inline styles or specific classes for the gradient since I promised Vanilla CSS.
        // Let's use specific classes and define them in a module or just use style objects for now for simplicity in this component
    };

    // Defining styles inline or via class template to ensure it works without Tailwind
    let variantClass = '';
    switch (variant) {
        case 'primary':
            variantClass = 'btn-primary';
            break;
        case 'secondary':
            variantClass = 'btn-secondary';
            break;
        case 'ghost':
            variantClass = 'btn-ghost';
            break;
        case 'danger':
            variantClass = 'btn-danger';
            break;
        default:
            variantClass = 'btn-primary';
    }

    return (
        <button
            className={`${baseStyles} ${variantClass} ${className}`}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </button>
    );
};

export default Button;
