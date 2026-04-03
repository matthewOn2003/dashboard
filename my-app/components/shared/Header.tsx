'use client';

import { useIsFetching } from '@tanstack/react-query';
import { Loader2, Bell, Search } from 'lucide-react';

export default function Header() {
  // TanStack Query 的全局 Hook，当有任何接口在请求时，isFetching 会大于 0
  const isFetching = useIsFetching();

  return (
    <header className="h-16 border-b bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        {isFetching > 0 && (
          <div className="flex items-center gap-2 text-xs text-blue-500 font-medium bg-blue-50 px-3 py-1 rounded-full animate-pulse">
            <Loader2 size={12} className="animate-spin" />
            同步中...
          </div>
        )}
      </div>

      <div className="flex items-center gap-5 text-gray-500">
        <button className="hover:text-gray-900 transition-colors"><Search size={20} /></button>
        <button className="hover:text-gray-900 transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 border border-white shadow-sm"></div>
      </div>
    </header>
  );
}