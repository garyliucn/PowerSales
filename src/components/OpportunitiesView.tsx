import { LayoutGrid, List, Plus, TrendingUp, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SalesStage, RiskLevel } from '../types';

const opportunities = [
  { id: '1', name: '郑州东郊食品加工厂入市合作', client: '食品加工厂', value: '预计年电量 300万度', stage: 'Proposal', risk: 'Low', updatedAt: '2小时前' },
  { id: '2', name: '盛世商业综合体虚拟电厂试点', client: '盛世商业', value: '预计年收益 ¥12w', stage: 'Contracting', risk: 'Medium', updatedAt: '5小时前' },
  { id: '3', name: '龙门石窟景区综合能源服务', client: '龙门石窟', value: '项目总额 ¥450w', stage: 'Filing', risk: 'High', updatedAt: '1天前' },
];

const RiskBadge = ({ risk }: { risk: string }) => {
  const colors: any = {
    Low: 'bg-emerald-100 text-emerald-700',
    Medium: 'bg-amber-100 text-amber-700',
    High: 'bg-red-100 text-red-700',
  };
  const labels: any = {
    Low: '低风险',
    Medium: '中风险',
    High: '高风险'
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${colors[risk]}`}>
      {labels[risk] || risk}
    </span>
  );
};

export const OpportunitiesView = () => {
  const columnLabels: any = {
    Qualified: '高潜线索',
    Proposal: '方案沟通',
    Contracting: '资料收集',
    Filing: '合同备案',
    Active: '已入市'
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-2xl text-slate-900">商机流程管理</h3>
          <p className="text-slate-500 text-sm mt-1">追踪并推动工商业客户从咨询到入市备案的全流程。</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            <button className="p-2 bg-slate-100 text-slate-900 rounded-lg"><LayoutGrid size={18} /></button>
            <button className="p-2 text-slate-400 hover:text-slate-600"><List size={18} /></button>
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            <Plus size={20} />
            新建商机
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
        {['Qualified', 'Proposal', 'Contracting', 'Filing', 'Active'].map((column) => (
          <div key={column} className="flex-shrink-0 w-80 space-y-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-slate-900 text-sm">{columnLabels[column]}</h4>
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {opportunities.filter(o => o.stage === column || column === 'Qualified').length}
                </span>
              </div>
              <Plus size={16} className="text-slate-400 cursor-pointer" />
            </div>
            
            <div className="space-y-4 min-h-[500px] p-2 bg-slate-100/50 rounded-3xl border border-slate-200/50">
              {opportunities.filter(o => o.stage === column || (column === 'Qualified' && o.id === '1')).map((opp) => (
                <motion.div 
                  layoutId={opp.id}
                  key={opp.id} 
                  className="bg-white p-5 rounded-2xl border border-slate-200 card-shadow cursor-grab active:cursor-grabbing hover:border-blue-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <RiskBadge risk={opp.risk} />
                    <span className="text-xs font-bold text-blue-600">{opp.value}</span>
                  </div>
                  <h5 className="font-bold text-slate-900 mb-1">{opp.name}</h5>
                  <p className="text-xs text-slate-500 mb-4">{opp.client}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-1 text-slate-400 text-[10px]">
                      <Clock size={12} />
                      {opp.updatedAt}
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden text-[8px] flex items-center justify-center font-bold text-slate-500">
                          用{i}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
