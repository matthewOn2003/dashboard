'use client';

import { useQuery } from '@tanstack/react-query';
import { Metric } from '@/types/api';

// 模拟 API 请求函数
const fetchMetrics = async (): Promise<Metric[]> => {
  // 模拟网络延迟 800ms
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  return [
    { id: '1', label: '总收入 (Revenue)', value: '$45,231.89', change: 20.1, trend: 'up' },
    { id: '2', label: '新增订阅 (Subs)', value: '+2,350', change: 10.5, trend: 'up' },
    { id: '3', label: '活跃用户 (Active)', value: '12,234', change: -4.8, trend: 'down' },
    { id: '4', label: '实时负载 (Load)', value: '42%', change: 0, trend: 'neutral' },
  ];
};

export function useMetrics() {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: fetchMetrics,
    // 每 5 秒自动重新请求一次，演示实时感
    refetchInterval: 5000, 
  });
}