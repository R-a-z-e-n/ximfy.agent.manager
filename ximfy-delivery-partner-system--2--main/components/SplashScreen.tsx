
import React, { useEffect, useState } from 'react';
import { XimfyLogo } from './Brand';
import { COLORS } from '../constants';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center animate-in fade-in duration-500">
      <style>
        {`
          @keyframes rotate-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-rotate {
            animation: rotate-slow 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
        `}
      </style>
      <div className="animate-rotate mb-8">
        <XimfyLogo size="xl" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-[#14532d]">ximfy</h2>
        <p className="text-gray-400 font-medium tracking-widest uppercase text-[10px]">Empowering Every Delivery</p>
      </div>
      <div className="absolute bottom-12 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-[#22c55e] w-1/2 animate-[progress_2s_ease-in-out_infinite]" />
      </div>
      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
