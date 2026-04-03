'use client';

import { useUiStore } from '@/store/useUiStore';
import { cn } from '@/lib/utils';
import { LayoutDashboard, CheckSquare, Settings, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { icon: LayoutDashboard, label: '概览 (Dashboard)', href: '/dashboard' },
  { icon: CheckSquare, label: '任务列表 (Tasks)', href: '/tasks' },
  { icon: Settings, label: '系统设置 (Settings)', href: '/settings' },
];

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useUiStore();
  const pathname = usePathname();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-white border-r transition-all duration-300 z-50 shadow-sm",
        isSidebarOpen ? "w-64" : "w-20"
      )}
    >
      {/* Logo 区域 */}
      <div className="flex items-center justify-between p-4 h-16 border-b overflow-hidden">
        <div className="flex items-center gap-3 text-blue-600">
          <Zap fill="currentColor" size={24} />
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-gray-900">NextDash</span>}
        </div>
        <button 
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 transition-colors"
        >
          {isSidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {/* 导航菜单 */}
      <nav className="p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center p-3 rounded-xl transition-all group",
                isActive 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900",
                !isSidebarOpen && "justify-center"
              )}
            >
              <Icon size={20} className={cn(isActive ? "text-white" : "group-hover:scale-110 transition-transform")} />
              {isSidebarOpen && <span className="ml-3 font-medium text-sm">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}