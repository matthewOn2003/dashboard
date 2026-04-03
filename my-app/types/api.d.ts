// 1. 仪表盘指标卡片数据
export interface Metric {
  id: string;
  label: string;
  value: string | number;
  change: number; // 变化百分比
  trend: 'up' | 'down' | 'neutral';
}

// 2. 任务/待办事项
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

// 3. 通用 API 响应包裹格式
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}