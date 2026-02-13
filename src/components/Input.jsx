import React from 'react';

const Input = ({
    label,
    error,
    id,
    className = '',
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-slate-300">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`bg-[rgba(255,255,255,0.03)] border rounded-lg px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-opacity-50
          ${error
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400/20'
                    }
        `}
                {...props}
            />
            {error && (
                <span className="text-xs text-red-400">{error}</span>
            )}
        </div>
    );
};

export default Input;
