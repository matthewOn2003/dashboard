'use client';

import { useMetrics } from '@/hooks/queries/useMetrics';
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MetricCards() {
  const { data: metrics, isLoading } = useMetrics();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-2xl border border-gray-100" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics?.map((m) => (
        <div key={m.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start">
            <p className="text-sm font-medium text-gray-500">{m.label}</p>
            <div className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
              <ArrowUpRight size={14} className="text-gray-400 group-hover:text-blue-500" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold tracking-tight text-gray-900">{m.value}</h3>
            <span className={cn(
              "flex items-center text-xs font-bold px-2 py-0.5 rounded-full",
              m.trend === 'up' ? "bg-green-50 text-green-600" : 
              m.trend === 'down' ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-500"
            )}>
              {m.trend === 'up' && <TrendingUp size={12} className="mr-1" />}
              {m.trend === 'down' && <TrendingDown size={12} className="mr-1" />}
              {m.change !== 0 && `${m.change}%`}
              {m.change === 0 && <Minus size={12} />}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}