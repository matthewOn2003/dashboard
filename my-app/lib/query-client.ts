import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 数据在 5 分钟内被认为是“新鲜”的，不会自动重新请求
      staleTime: 1000 * 60 * 5,
      // 失败后自动重试的次数
      retry: 1,
      // 窗口重新聚焦时是否自动刷新数据
      refetchOnWindowFocus: false,
    },
  },
});