import MetricCards from "@/components/dashboard/MetricCards";
import { ArrowRight, Activity, Users, CreditCard } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* 头部欢迎区域 */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">仪表盘概览</h1>
          <p className="text-gray-500 mt-1">控制台数据每 5 秒自动同步，保持实时更新。</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          查看详细报告 <ArrowRight size={16} />
        </button>
      </div>

      {/* 渲染 TanStack Query 驱动的指标卡片 */}
      <MetricCards />

      {/* 下方数据图表占位 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-80 bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center border-dashed">
          <Activity className="text-gray-200 mb-2" size={48} />
          <p className="text-gray-400 font-medium">交互式趋势图表 (待集成 Recharts)</p>
        </div>
        <div className="h-80 bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-bold text-gray-800 mb-4">最近动态</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Users size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">新用户注册</p>
                  <p className="text-xs text-gray-400">2 分钟前</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}