import React from 'react';

const GlassCard = ({ children, className = '', hoverEffect = false, ...props }) => {
    return (
        <div
            className={`
        glass-panel p-6 
        ${hoverEffect ? 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,240,255,0.1)]' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassCard;
