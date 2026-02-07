import React from 'react';

interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export const GlassContainer: React.FC<GlassContainerProps> = ({ children, className = '', dark = false }) => {
  return (
    <div className={`
      ${dark ? 'glass-dark' : 'glass'} 
      rounded-2xl p-6 
      ${className}
    `}>
      {children}
    </div>
  );
};
