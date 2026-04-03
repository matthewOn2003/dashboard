'use client';

import TaskList from "@/components/tasks/TaskList";
import { useTaskStore } from "@/store/useTaskStore";
import { Search, Plus, Filter, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TasksPage() {
  const { searchQuery, setSearchQuery, filterStatus, setFilterStatus } = useTaskStore();

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* 标题栏 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">任务管理</h1>
          <p className="text-gray-500 mt-1">配合 Zustand 状态管理实现丝滑的本地过滤搜索。</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-gray-500 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 transition-all">
            <Download size={20} />
          </button>
          <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
            <Plus size={18} /> 新建任务
          </button>
        </div>
      </div>

      {/* 搜索与过滤工具栏 (Zustand 驱动) */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text"
            placeholder="搜索任务标题..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm font-medium"
          />
        </div>
        
        <div className="flex items-center bg-white border border-gray-100 rounded-2xl p-1 shadow-sm">
          {(['all', 'pending', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={cn(
                "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all",
                filterStatus === status 
                  ? "bg-gray-900 text-white shadow-sm" 
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              {status === 'all' ? '全部' : status === 'pending' ? '进行中' : '已完成'}
            </button>
          ))}
        </div>
      </div>

      {/* 任务列表组件 */}
      <TaskList />
    </div>
  );
}