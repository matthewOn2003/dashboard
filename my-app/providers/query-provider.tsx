'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';
import { queryClient } from '@/lib/query-client';

export default function QueryProvider({ children }: { children: ReactNode }) {
  // 使用 useState 确保在客户端渲染期间只创建一个 QueryClient 实例
  const [client] = useState(() => queryClient);

  return (
    <QueryClientProvider client={client}>
      {children}
    </QueryClientProvider>
  );
}