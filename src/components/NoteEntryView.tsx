import React, { useState } from 'react';
import { Mic, Send, Sparkles, CheckCircle2, AlertCircle, FileText, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExtractedField {
  label: string;
  value: string;
  confidence: 'high' | 'medium' | 'low';
  agent: string;
}

export const NoteEntryView = () => {
  const [note, setNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fields, setFields] = useState<ExtractedField[] | null>(null);

  const analyzeNote = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setFields([
        { label: '客户名称', value: '郑州东郊食品加工厂', confidence: 'high', agent: 'ICP识别' },
        { label: '年用电量', value: '约 300 万度', confidence: 'medium', agent: '账单解析' },
        { label: '入市状态', value: '未入市 (国网代理)', confidence: 'high', agent: '诊断Agent' },
        { label: '客户痛点', value: '电费成本过高，担心供电稳性', confidence: 'high', agent: '方案Agent' },
        { label: '决策人', value: '王总 (已见面)', confidence: 'high', agent: '商机推进' },
        { label: '增值机会', value: '屋顶面积大，适合装光伏', confidence: 'medium', agent: '增值转化' },
        { label: '下一步', value: '下周跟进，准备节省测算', confidence: 'high', agent: '任务中心' },
      ]);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-2xl text-slate-900">沟通纪要中心</h3>
          <p className="text-slate-500 text-sm mt-1">一份纪要，自动喂养全套 AI Agent。录入即分析。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 card-shadow space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">纪要录入</span>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                  <Mic size={20} />
                </button>
              </div>
            </div>
            
            <textarea 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="说说今天拜访了谁，聊了什么内容... (例如：今天见了郑州食品加工厂王总，年用电量300万度，还没入市，担心供电稳性，屋顶很大...)"
              className="w-full h-64 bg-slate-50 border-none rounded-2xl p-6 text-slate-700 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-blue-500/10 resize-none transition-all"
            />

            <button 
              onClick={analyzeNote}
              disabled={!note || isAnalyzing}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  AI 正在解析纪要字段...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  提交并由 AI 解析
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
            <AlertCircle size={18} className="text-slate-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500 leading-relaxed">
              提示：您可以直接输入口语化的纪要。AI 会自动识别客户名称、用电量、痛点、决策人等 12 个关键字段，并同步给诊断和方案 Agent。
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!fields && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-slate-400"
              >
                <FileText size={48} className="mb-4 opacity-20" />
                <p className="text-sm font-medium">录入左侧纪要后<br/>AI 解析结果将在此显示</p>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="h-16 bg-slate-100 animate-pulse rounded-2xl w-full" />
                ))}
              </motion.div>
            )}

            {fields && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between px-2">
                  <h4 className="font-bold text-slate-900">AI 结构化解析结果</h4>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">解析成功</span>
                </div>

                <div className="space-y-3">
                  {fields.map((field, idx) => (
                    <motion.div 
                      key={field.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white p-4 rounded-2xl border border-slate-200 card-shadow group hover:border-blue-300 transition-all"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{field.label}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${
                            field.confidence === 'high' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                          }`}>
                            {field.confidence === 'high' ? '高置信' : '中置信'}
                          </span>
                          <span className="text-[8px] font-bold text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded">{field.agent}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-bold text-slate-800">{field.value}</p>
                        <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-4 space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={20} className="text-emerald-600" />
                      <div className="text-left">
                        <p className="text-sm font-bold text-emerald-900">确认分发至下游 Agent</p>
                        <p className="text-[10px] text-emerald-700">自动同步至客户画像、诊断报告、售电方案</p>
                      </div>
                    </div>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors">
                      确认并分发
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => setFields(null)}
                    className="w-full py-3 text-slate-400 text-xs font-bold hover:text-slate-600 transition-colors"
                  >
                    重置并重新解析
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
