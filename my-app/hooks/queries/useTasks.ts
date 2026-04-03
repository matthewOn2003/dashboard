'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Task } from '@/types/api';

// 模拟数据库初始数据
let mockTasks: Task[] = [
  { id: '1', title: '学习 Next.js App Router', status: 'completed', priority: 'high', createdAt: '2026-03-31' },
  { id: '2', title: '集成 Zustand 状态管理', status: 'pending', priority: 'medium', createdAt: '2026-03-31' },
  { id: '3', title: '配置 TanStack Query 缓存', status: 'pending', priority: 'low', createdAt: '2026-03-31' },
];

export function useTasks() {
  const queryClient = useQueryClient();

  // 1. 获取任务列表
  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 500)); // 模拟延迟
      return [...mockTasks];
    },
  });

  // 2. 切换任务状态 (Mutation)
  const toggleTaskMutation = useMutation({
    mutationFn: async (taskId: string) => {
      await new Promise(r => setTimeout(r, 300));
      mockTasks = mockTasks.map(t => 
        t.id === taskId ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
      );
    },
    onSuccess: () => {
      // 核心：操作成功后，让 'tasks' 缓存失效，触发 UI 自动重新获取最新列表
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    tasksQuery,
    toggleTask: toggleTaskMutation.mutate,
    isToggling: toggleTaskMutation.isPending,
  };
}