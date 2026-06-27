import { TrendingUp, Users, Target, Activity, AlertCircle, ChevronRight, Zap, Map as MapIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { AMapComponent } from './AMap';
import { Customer } from '../types';

const StatCard = ({ label, value, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 card-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
        <TrendingUp size={14} />
        <span className="text-xs font-bold">{trend}</span>
      </div>
    </div>
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <h3 className="text-2xl font-bold text-slate-900 mt-1 font-display">{value}</h3>
  </div>
);

export const DashboardView = ({ customers }: { customers: Customer[] }) => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="新增线索" value="128" trend="+12%" icon={Users} color="bg-blue-600" />
        <StatCard label="预计年电量" value="1.42B kWh" trend="+8%" icon={TrendingUp} color="bg-indigo-600" />
        <StatCard label="入市客户" value="24" trend="+15%" icon={Target} color="bg-purple-600" />
        <StatCard label="平均节省" value="¥0.045/度" trend="+4%" icon={Activity} color="bg-emerald-600" />
      </div>

      {/* Map Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <div>
            <h3 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
              <MapIcon size={20} className="text-blue-600" />
              全省工商业增长地图 (高德)
            </h3>
            <p className="text-sm text-slate-500">基于高德地图 SDK 的实时线索分布视图</p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">郑州: 42</span>
            <span className="text-xs font-bold bg-slate-50 text-slate-600 px-3 py-1 rounded-full border border-slate-200">洛阳: 28</span>
            <span className="text-xs font-bold bg-slate-50 text-slate-600 px-3 py-1 rounded-full border border-slate-200">南阳: 15</span>
          </div>
        </div>
        <AMapComponent customers={customers} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 overflow-hidden card-shadow">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-display font-bold text-lg text-slate-900">高价值工商业线索</h3>
            <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              查看全部 <ChevronRight size={16} />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
                    {i === 1 ? '工' : i === 2 ? '商' : '能'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{i === 1 ? '郑州东郊食品加工厂' : i === 2 ? '河南盛世商业综合体' : '工商业用电企业 ' + i}</h4>
                    <p className="text-xs text-slate-500">{i === 1 ? '制造业' : '商业'} • {i * 100}万度/年 • 河南</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-400 uppercase">评分</p>
                    <p className="text-sm font-bold text-emerald-600">{90 - i * 2}/100</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-400 uppercase">阶段</p>
                    <p className="text-sm font-bold text-slate-700">已诊断</p>
                  </div>
                  <button className="p-2 bg-slate-100 rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-blue-400 mb-4">
                <Zap size={20} fill="currentColor" />
                <span className="text-xs font-bold uppercase tracking-widest">AI 增长助手</span>
              </div>
              <h3 className="text-xl font-bold font-display mb-2">需要智能行动</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                有 3 个处于“已演示”阶段的商机在 48 小时内未跟进。AI 建议发送“河南工商业购电 ROI 案例”。
              </p>
              <button className="w-full py-3 bg-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-colors">
                应用建议动作
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-blue-600/20 blur-3xl rounded-full" />
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 card-shadow">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-4">风险预警</h3>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-4 p-4 bg-red-50 rounded-2xl border border-red-100">
                  <div className="p-2 bg-white rounded-xl text-red-600 h-fit">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-red-900">丢单风险: 客户企业 {i}</h4>
                    <p className="text-xs text-red-700 mt-1">决策人“CEO”已有 5 天未响应试点方案。</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
