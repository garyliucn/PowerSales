import React from 'react';
import { 
  ArrowLeft, Mail, Phone, MapPin, Zap, Building2, 
  TrendingUp, AlertTriangle, FileText, MessageSquare, 
  Target, Calendar, Plus, Share2, MoreHorizontal,
  Lightbulb, ShieldCheck, Battery, Sun, Workflow
} from 'lucide-react';
import { motion } from 'motion/react';
import { Customer, Industry, SalesStage } from '../types';

interface DetailProps {
  customer: Customer;
  onBack: () => void;
}

const AgentCard = ({ title, icon: Icon, children, confidence }: any) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-6 card-shadow relative overflow-hidden group">
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
          <Icon size={20} />
        </div>
        <h4 className="font-display font-bold text-slate-900">{title}</h4>
      </div>
      {confidence && (
        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
          AI 置信度 {confidence}%
        </span>
      )}
    </div>
    <div className="space-y-3">
      {children}
    </div>
    <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform" />
  </div>
);

export const CustomerDetailView = ({ customer, onBack }: DetailProps) => {
  const industryLabels: any = {
    Manufacturing: '制造业',
    Commercial: '商业',
    DataCenter: '数据中心',
    Hospital: '医院',
    School: '学校',
    ChargingStation: '充电站',
    Other: '其他'
  };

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

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-8 max-w-7xl mx-auto space-y-8"
    >
      {/* Top Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 transition-all hover:border-blue-200"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-3xl font-display font-bold text-slate-900">{customer.name}</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                customer.grade === 'A' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-blue-100 text-blue-700 border-blue-200'
              }`}>
                等级 {customer.grade}
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <span className="flex items-center gap-1"><Building2 size={14} /> {industryLabels[customer.industry]}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {customer.region}</span>
              <span>•</span>
              <span className="flex items-center gap-1 font-bold text-blue-600">{stageLabels[customer.stage]}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Share2 size={18} /> 分享
          </button>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            <Plus size={18} /> 录入新纪要
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Core Profile */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 card-shadow space-y-8">
            {/* Essential Info */}
            <section>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">核心用电画像</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">年用电量</p>
                  <p className="text-xl font-display font-bold text-slate-900">{customer.annualConsumption} <span className="text-xs">万度</span></p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">电压等级</p>
                  <p className="text-xl font-display font-bold text-slate-900">{customer.voltageLevel}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">市场化状态</p>
                  <p className={`text-xl font-display font-bold ${customer.isMarketActive ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {customer.isMarketActive ? '已入市' : '未入市'}
                  </p>
                </div>
              </div>
            </section>

            {/* Infrastructure */}
            <section>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">能源基础设施</h4>
              <div className="flex gap-4">
                <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all ${customer.hasSolar ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-slate-50 border-slate-100 text-slate-400 opacity-50'}`}>
                  <Sun size={20} />
                  <span className="font-bold">分布式光伏</span>
                </div>
                <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all ${customer.hasStorage ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-100 text-slate-400 opacity-50'}`}>
                  <Battery size={20} />
                  <span className="font-bold">储能系统</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border bg-emerald-50 border-emerald-200 text-emerald-700">
                  <Workflow size={20} />
                  <span className="font-bold">可调节负荷</span>
                </div>
              </div>
            </section>

            {/* Contacts */}
            <section>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">联系人信息</h4>
              <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                  {customer.contactName.charAt(0)}
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-slate-900">{customer.contactName}</h5>
                  <p className="text-xs text-slate-500">{customer.contactRole}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 bg-white border border-slate-200 rounded-xl text-blue-600 hover:bg-blue-50 transition-all"><Phone size={18} /></button>
                  <button className="p-3 bg-white border border-slate-200 rounded-xl text-blue-600 hover:bg-blue-50 transition-all"><Mail size={18} /></button>
                </div>
              </div>
            </section>
          </div>

          {/* Timeline / Interactions */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 card-shadow">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-display font-bold text-xl text-slate-900">互动时间线</h4>
              <button className="text-sm font-bold text-blue-600">查看完整历史</button>
            </div>
            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {[
                { date: '2026-06-25', type: 'Visit', title: '实地拜访及账单收集', desc: '确认年用电量 300 万度，客户表达了对现货价格波动的担忧。' },
                { date: '2026-06-22', type: 'Call', title: '首次电话触达', desc: '初步介绍海豚 AI 售电优势，客户同意安排面谈。' }
              ].map((item, i) => (
                <div key={i} className="relative pl-12">
                  <div className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm ${
                    item.type === 'Visit' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {item.type === 'Visit' ? <Building2 size={16} /> : <Phone size={16} />}
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{item.date}</p>
                  <h5 className="font-bold text-slate-900 mb-1">{item.title}</h5>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Insights */}
        <div className="space-y-6">
          <AgentCard title="ICP 识别 Agent" icon={Target} confidence={92}>
            <div className="text-center p-4 bg-emerald-50 rounded-2xl mb-4">
              <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">成交概率预测</p>
              <p className="text-3xl font-display font-bold text-emerald-700">85%</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">推荐切入点</p>
              {['电费结构优化', '峰谷平衡诊断', '虚拟电厂补贴'].map(point => (
                <div key={point} className="flex items-center gap-2 text-sm text-slate-700">
                  <Lightbulb size={14} className="text-amber-500" />
                  {point}
                </div>
              ))}
            </div>
          </AgentCard>

          <AgentCard title="痛点诊断 Agent" icon={AlertTriangle} confidence={88}>
            <div className="space-y-3">
              {customer.painPoints.map(pain => (
                <div key={pain} className="p-3 bg-red-50 rounded-xl border border-red-100 flex items-start gap-2">
                  <AlertTriangle size={14} className="text-red-600 mt-0.5 shrink-0" />
                  <span className="text-xs font-medium text-red-700">{pain}</span>
                </div>
              ))}
            </div>
          </AgentCard>

          <AgentCard title="推荐作战动作" icon={Zap}>
            <div className="space-y-4">
              <button className="w-full p-4 bg-blue-600 text-white rounded-2xl font-bold text-xs flex items-center justify-between group hover:bg-blue-700 transition-all">
                生成年度节省测算
                <TrendingUp size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full p-4 bg-slate-900 text-white rounded-2xl font-bold text-xs flex items-center justify-between group hover:bg-slate-800 transition-all">
                发送政策解读物料
                <FileText size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </AgentCard>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck size={20} className="text-blue-200" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">智能话术推荐</span>
              </div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                {customer.talkingPoints && customer.talkingPoints.length > 0 
                  ? customer.talkingPoints[0] 
                  : "“针对贵司的用电结构，我们发现通过零售购电方案，年度电费成本有显著的优化空间...”"}
              </p>
              <button className="mt-6 flex items-center gap-2 text-xs font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-all">
                复制完整话术
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 blur-2xl rounded-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
