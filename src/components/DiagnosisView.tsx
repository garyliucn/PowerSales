import { FileText, Download, CheckCircle, ArrowRight, Zap, TrendingUp, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export const DiagnosisView = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowReport(true);
    }, 2000);
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      {!showReport ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-6 card-shadow">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mx-auto">
            <Zap size={40} fill="currentColor" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-slate-900">企业购电成本与能效诊断</h3>
            <p className="text-slate-500 max-w-md mx-auto mt-2">
              通过解析电费账单，评估市场化购电节省空间、峰谷结构优化及虚拟电厂参与潜力。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto py-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">选择目标线索</p>
              <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>郑州东郊食品加工厂</option>
                <option>河南盛世商业综合体</option>
              </select>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">解析类型</p>
              <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>市场化购电节省测算</option>
                <option>虚拟电厂响应潜力评估</option>
                <option>峰谷结构优化分析</option>
              </select>
            </div>
          </div>

          <div className="max-w-2xl mx-auto border-2 border-dashed border-slate-200 rounded-2xl p-8 hover:border-blue-400 transition-colors cursor-pointer group">
            <div className="flex flex-col items-center gap-2">
              <Download className="text-slate-300 group-hover:text-blue-500 transition-colors" size={32} />
              <p className="text-sm font-bold text-slate-500">点击或拖拽上传电费账单 (PDF/图片)</p>
              <p className="text-xs text-slate-400">支持河南电力交易中心导出的 PDF 账单</p>
            </div>
          </div>

          <button 
            onClick={generateReport}
            disabled={isGenerating}
            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-3 mx-auto shadow-lg shadow-blue-200 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                AI 正在解析账单...
              </>
            ) : (
              <>
                <Zap size={20} fill="white" />
                开始智能诊断
              </>
            )}
          </button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-display font-bold text-slate-900">购电成本分析报告</h3>
            <div className="flex gap-3">
              <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all">
                <Download size={20} />
              </button>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                发送给客户
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 card-shadow text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">节省潜力评分</p>
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="364.4" strokeDashoffset="40" className="text-blue-600" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900 font-display">88</span>
                </div>
              </div>
              <p className="text-sm font-bold text-blue-600 mt-4">具备极高入市价值</p>
            </div>

            <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 card-shadow">
              <h4 className="font-display font-bold text-lg text-slate-900 mb-6">能效细分分析</h4>
              <div className="space-y-6">
                {[
                  { label: '峰谷平衡度', score: 42, color: 'bg-red-500' },
                  { label: '市场化购电适配度', score: 95, color: 'bg-emerald-500' },
                  { label: '需量响应潜力', score: 65, color: 'bg-amber-500' },
                  { label: '变压器利用率', score: 78, color: 'bg-blue-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-bold text-slate-700">{item.label}</span>
                      <span className="text-sm font-bold text-slate-900">{item.score}%</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${item.color}`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 card-shadow">
              <div className="flex items-center gap-3 text-red-600 mb-6">
                <AlertTriangle size={24} />
                <h4 className="font-display font-bold text-xl">电费成本漏洞</h4>
              </div>
              <div className="space-y-6">
                {[
                  { title: '代理购电高溢价', value: '约 ¥1.8w / 月', desc: '目前通过国网代理购电，电价包含服务费且未享受批发市场差价。' },
                  { title: '需量峰值超标', value: '约 ¥0.5w / 月', desc: '部分时段瞬时功率超过合同容量，产生高额基本电费罚款。' },
                ].map((leak, i) => (
                  <div key={i} className="p-4 bg-red-50 rounded-2xl border border-red-100">
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-bold text-red-900">{leak.title}</h5>
                      <span className="text-sm font-bold text-red-600">{leak.value}</span>
                    </div>
                    <p className="text-xs text-red-700 leading-relaxed">{leak.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white card-shadow relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-emerald-400 mb-6">
                  <TrendingUp size={24} />
                  <h4 className="font-display font-bold text-xl">海豚 AI 零售购电方案</h4>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  通过切换至海豚 AI 零售购电，并参与虚拟电厂需求响应，我们预计年节省电费 ¥24.5w。
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">预计年度节省</p>
                    <p className="text-xl font-bold text-emerald-400 font-display">¥245,000</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">回报周期</p>
                    <p className="text-xl font-bold text-emerald-400 font-display">即时见效</p>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                  <CheckCircle size={18} />
                  生成售电合作方案
                </button>
              </div>
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-600/10 blur-3xl rounded-full" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
