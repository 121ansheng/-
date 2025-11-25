import React from 'react';
import { Stats } from '../types';
import { User, Layers, CheckCircle, CircleDashed } from 'lucide-react';

interface HeaderProps {
  stats: Stats;
}

const Header: React.FC<HeaderProps> = ({ stats }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand / Profile */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
               <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800 leading-tight">My Studio</h1>
            <p className="text-xs text-gray-500">Keep creating, keep growing.</p>
          </div>
        </div>

        {/* Stats Pills */}
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-sm font-medium text-gray-600 whitespace-nowrap">
            <Layers size={14} />
            <span>Total: {stats.total}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full text-sm font-medium text-green-700 border border-green-100 whitespace-nowrap">
            <CheckCircle size={14} />
            <span>Done: {stats.completed}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 rounded-full text-sm font-medium text-orange-700 border border-orange-100 whitespace-nowrap">
            <CircleDashed size={14} />
            <span>Pending: {stats.pending}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;