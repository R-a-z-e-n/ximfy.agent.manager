
import React from 'react';
import { COLORS } from '../constants';

interface BrandProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
}

export const XimfyLogo: React.FC<BrandProps> = ({ className = "", size = 'md', color = COLORS.primary }) => {
  const sizes = {
    sm: { text: 'text-xl', leaf: 10, offset: '-right-1.5', top: '-top-0.5' },
    md: { text: 'text-2xl', leaf: 14, offset: '-right-2', top: '-top-1' },
    lg: { text: 'text-4xl', leaf: 20, offset: '-right-3', top: '-top-1.5' },
    xl: { text: 'text-6xl', leaf: 28, offset: '-right-4', top: '-top-2' },
  };

  const current = sizes[size];

  return (
    <div className={`flex items-center gap-0 font-bold tracking-tighter cursor-pointer select-none ${current.text} ${className}`} style={{ color }}>
      <span className="lowercase">ximf</span>
      <div className="relative">
        <span className="lowercase">y</span>
        <svg 
          width={current.leaf} 
          height={current.leaf} 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className={`absolute ${current.top} ${current.offset} rotate-[15deg] drop-shadow-sm`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 22C12 22 20 12 20 8C20 3.58 16.42 0 12 0C7.58 0 4 3.58 4 8C4 12 12 22 12 22ZM12 4C13.1 4 14 4.9 14 6C14 7.1 13.1 8 12 8C10.9 8 10 7.1 10 6C10 4.9 10.9 4 12 4Z" opacity="0.9" />
          <path d="M12 20C12 20 18 11 18 8C18 4.69 15.31 2 12 2C8.69 2 6 4.69 6 8C6 11 12 20 12 20Z" fillOpacity="0.3" />
        </svg>
      </div>
    </div>
  );
};
