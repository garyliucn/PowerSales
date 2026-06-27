import { Search, Plus, Filter, MoreVertical, Star, TrendingUp, MapPin, Store } from 'lucide-react';
import { Customer, Industry, SalesStage } from '../types';
import { motion } from 'motion/react';
import { useState } from 'react';
import { NewLeadModal } from './NewLeadModal';

const GradeBadge = ({ grade }: { grade: string }) => {
  const colors: any = {
    A: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    B: 'bg-blue-100 text-blue-700 border-blue-200',
    C: 'bg-amber-100 text-amber-700 border-amber-200',
    D: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${colors[grade]}`}>
      等级 {grade}
    </span>
  );
};

export const CustomerListView = ({ 
  customers, 
  onSelectCustomer,
  onRefresh
}: { 
  customers: Customer[], 
  onSelectCustomer?: (id: string) => void,
  onRefresh?: () => void
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const stageLabels: any = {
    Untouched: '未触达',
    Reached: '已触达',
    Diagnosed: '已诊断',
    Proposal: '方案中',
    Contracting: '资料收集',
    Filing: '合同备案',
    Active: '已入市',
    Renewal: '续约中',
    Lost: '已流失'
  };

  const industryLabels: any = {
    Manufacturing: '制造业',
    Commercial: '商业',
    DataCenter: '数据中心',
    Hospital: '医院',
    School: '学校',
    ChargingStation: '充电站',
    Other: '其他'
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-2xl text-slate-900">客户与线索</h3>
          <p className="text-slate-500 text-sm mt-1">管理您的销售漏斗和 AI 评分的高潜力客户。</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <Plus size={20} />
          新增线索
        </button>
      </div>

      <NewLeadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => onRefresh?.()} 
      />

      <div className="flex gap-4 p-4 bg-white rounded-3xl border border-slate-200 card-shadow">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜索客户名称、行业或地区..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/10"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-semibold text-sm hover:bg-slate-200 transition-colors">
          <Filter size={18} />
          筛选
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {customers.map((customer, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={customer.id} 
            onClick={() => onSelectCustomer?.(customer.id)}
            className="group bg-white rounded-3xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-500" />
            
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 font-bold text-xl border border-slate-100">
                {customer.name.charAt(0)}
              </div>
              <div className="flex flex-col items-end gap-2">
                <GradeBadge grade={customer.grade} />
                <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
                  <TrendingUp size={14} />
                  {customer.score}
                </div>
              </div>
            </div>

            <div className="space-y-1 mb-6">
              <h4 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                {customer.name}
              </h4>
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <span className="font-medium px-2 py-0.5 bg-slate-100 rounded-md">{industryLabels[customer.industry] || customer.industry}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Store size={12} /> {customer.annualConsumption} 万度/年</span>
                <span>•</span>
                <span className="flex items-center gap-1"><MapPin size={12} /> {customer.region}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">当前阶段</p>
                <p className="text-sm font-bold text-slate-700">{stageLabels[customer.stage] || customer.stage}</p>
              </div>
              <button className="p-3 bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white rounded-2xl transition-all">
                <MoreVertical size={20} />
              </button>
            </div>
            
            {customer.painPoints && customer.painPoints.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {customer.painPoints.slice(0, 2).map(pp => (
                  <span key={pp} className="text-[10px] bg-red-50 text-red-600 px-2 py-1 rounded-lg font-bold">
                    {pp}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
