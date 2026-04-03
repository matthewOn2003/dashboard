'use client';

import { useTasks } from '@/hooks/queries/useTasks';
import { useTaskStore } from '@/store/useTaskStore';
import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TaskList() {
  const { tasksQuery, toggleTask } = useTasks();
  const { searchQuery, filterStatus } = useTaskStore();

  const { data: tasks, isLoading } = tasksQuery;

  // 联动逻辑：基于 Zustand 状态过滤 API 返回的数据
  const filteredTasks = tasks?.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) return <div className="py-20 text-center text-gray-400">正在获取任务列表...</div>;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-50">
        {filteredTasks?.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center gap-3">
            <AlertCircle size={40} className="text-gray-200" />
            <p className="text-gray-500 font-medium">没有找到匹配的任务</p>
          </div>
        ) : (
          filteredTasks?.map((task) => (
            <div key={task.id} className="group flex items-center justify-between p-5 hover:bg-gray-50/50 transition-all">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className="transition-transform active:scale-90"
                >
                  {task.status === 'completed' ? (
                    <CheckCircle2 size={24} className="text-green-500 fill-green-50" />
                  ) : (
                    <Circle size={24} className="text-gray-300 hover:text-blue-500" />
                  )}
                </button>
                <div>
                  <p className={cn(
                    "font-semibold text-sm transition-all",
                    task.status === 'completed' ? "text-gray-400 line-through" : "text-gray-800"
                  )}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      <Clock size={10} /> {task.createdAt}
                    </span>
                  </div>
                </div>
              </div>
              
              <span className={cn(
                "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter",
                task.priority === 'high' ? "bg-red-50 text-red-600" : 
                task.priority === 'medium' ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"
              )}>
                {task.priority}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}