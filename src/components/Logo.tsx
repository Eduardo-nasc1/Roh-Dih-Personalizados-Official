import React from 'react';
import { Heart } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'dark',
  showSubtitle = true,
}) => {
  const isLight = variant === 'light';

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl sm:text-3xl',
    lg: 'text-3xl sm:text-4xl md:text-5xl',
  };

  const subClasses = {
    sm: 'text-[10px] tracking-[0.2em]',
    md: 'text-xs tracking-[0.25em]',
    lg: 'text-sm tracking-[0.3em]',
  };

  return (
    <div className="flex flex-col items-start select-none group cursor-pointer">
      <div className="flex items-center gap-1.5 font-extrabold tracking-tight">
        {/* Glow & 3D Effect Logo Text */}
        <span
          className={`font-heading font-black tracking-tight ${sizeClasses[size]} ${
            isLight ? 'text-white' : 'text-[#D946EF]'
          } drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.02]`}
          style={{
            background: isLight
              ? 'linear-gradient(135deg, #FFFFFF 0%, #E9D5FF 100%)'
              : 'linear-gradient(135deg, #E11D48 0%, #DB2777 50%, #C026D3 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Roh
        </span>

        <span
          className={`font-serif italic font-bold ${sizeClasses[size]} text-amber-500 relative -top-0.5 px-0.5`}
          style={{
            background: 'linear-gradient(135deg, #D4AF37 0%, #FBBF24 50%, #B45309 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          &
        </span>

        <span
          className={`font-heading font-black tracking-tight ${sizeClasses[size]} ${
            isLight ? 'text-white' : 'text-[#DB2777]'
          } relative flex items-center`}
          style={{
            background: isLight
              ? 'linear-gradient(135deg, #F3E8FF 0%, #FFFFFF 100%)'
              : 'linear-gradient(135deg, #C026D3 0%, #DB2777 50%, #E11D48 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Dih
          <Heart className="w-3 h-3 sm:w-4 sm:h-4 ml-1 text-pink-500 fill-pink-500 inline-block animate-pulse" />
        </span>
      </div>

      {showSubtitle && (
        <div className="flex items-center gap-1.5 w-full mt-0.5">
          <div className={`h-[1px] flex-1 ${isLight ? 'bg-purple-300/40' : 'bg-gradient-to-r from-amber-400/80 to-transparent'}`} />
          <span
            className={`font-heading font-semibold uppercase ${subClasses[size]} ${
              isLight ? 'text-purple-200' : 'text-[#1A365D]'
            }`}
          >
            Personalizados
          </span>
          <div className={`h-[1px] flex-1 ${isLight ? 'bg-purple-300/40' : 'bg-gradient-to-l from-amber-400/80 to-transparent'}`} />
        </div>
      )}
    </div>
  );
};
