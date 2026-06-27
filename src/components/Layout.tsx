import { LayoutDashboard, Users, FileBarChart, BookOpen, Target, Settings, Bell, Search, Plus, Filter, MessageSquareText, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface NavItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon: Icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col p-4 fixed left-0 top-0">
      <div className="flex items-center gap-2 px-4 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          海
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-none">海豚 AI</h1>
          <p className="text-xs text-slate-400 font-medium tracking-wider">销售作战系统</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem icon={LayoutDashboard} label="增长看板" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
        <NavItem icon={Users} label="客户画像" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
        <NavItem icon={Target} label="商机管理" active={activeTab === 'opportunities'} onClick={() => setActiveTab('opportunities')} />
        <NavItem icon={MessageSquareText} label="沟通纪要" active={activeTab === 'notes'} onClick={() => setActiveTab('notes')} />
        <NavItem icon={FileBarChart} label="经营诊断" active={activeTab === 'diagnostics'} onClick={() => setActiveTab('diagnostics')} />
        <NavItem icon={BookOpen} label="内容中心" active={activeTab === 'assets'} onClick={() => setActiveTab('assets')} />
      </nav>

      <div className="mt-auto space-y-2 pt-4 border-t border-slate-100">
        <NavItem icon={Settings} label="系统设置" onClick={() => {}} />
        <div className="p-4 bg-slate-50 rounded-2xl">
          <p className="text-xs font-semibold text-slate-400 mb-2 uppercase">AI 额度使用</p>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 w-3/4 rounded-full" />
          </div>
          <p className="text-[10px] text-slate-500 mt-2">750 / 1000 积分已使用</p>
        </div>
      </div>
    </aside>
  );
};

export const Header = ({ title }: { title: string }) => {
  const titles: any = {
    dashboard: '增长驾驶舱',
    customers: '工商业线索库',
    customerDetail: '客户全景画像',
    opportunities: '商机与入市进度',
    notes: '沟通纪要中心',
    diagnostics: '用电诊断与测算',
    assets: '电力物料库'
  };

  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white/50 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
      <h2 className="font-display font-bold text-xl text-slate-900 capitalize">{titles[title] || title}</h2>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜索任何内容..." 
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
          />
        </div>
        
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900">管理员</p>
            <p className="text-[10px] font-medium text-slate-400">销售经理</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="avatar" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
