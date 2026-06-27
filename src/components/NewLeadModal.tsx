import React, { useState } from 'react';
import { X, Sparkles, Building2, Zap, User, Phone, MapPin, Info, MessageSquareText, Table } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Industry, SalesStage } from '../types';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const NewLeadModal = ({ isOpen, onClose, onSuccess }: NewLeadModalProps) => {
  const [mode, setMode] = useState<'form' | 'note'>('form');
  const [note, setNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    industry: Industry.Manufacturing,
    annualConsumption: '',
    voltageLevel: '10kV',
    region: '河南',
    isMarketActive: false,
    contactName: '',
    contactRole: '',
    phone: '',
    source: '手动录入',
    painPoints: [] as string[]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          annualConsumption: Number(formData.annualConsumption),
          stage: SalesStage.Untouched,
        }),
      });

      if (response.ok) {
        onSuccess();
        onClose();
        setFormData({
          name: '',
          industry: Industry.Manufacturing,
          annualConsumption: '',
          voltageLevel: '10kV',
          region: '河南',
          isMarketActive: false,
          contactName: '',
          contactRole: '',
          phone: '',
          source: '手动录入',
          painPoints: []
        });
      }
    } catch (error) {
      console.error('Failed to create lead:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAnalyzeNote = async () => {
    if (!note) return;
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/ai/parse-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note }),
      });
      if (response.ok) {
        const data = await response.json();
        setFormData({
          ...formData,
          ...data,
          annualConsumption: data.annualConsumption?.toString() || '',
        });
        setMode('form'); // Switch to form to review
      }
    } catch (error) {
      console.error('Note analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900">新增工商业线索</h3>
                  <p className="text-slate-500 text-sm">录入潜在用电客户，AI 将自动进行高潜识别。</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                  <X size={24} />
                </button>
              </div>

              <div className="flex bg-white border border-slate-200 rounded-2xl p-1 w-fit">
                <button
                  onClick={() => setMode('form')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    mode === 'form' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Table size={16} /> 表格填写
                </button>
                <button
                  onClick={() => setMode('note')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    mode === 'note' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <MessageSquareText size={16} /> 沟通纪要录入
                </button>
              </div>
            </div>

            {mode === 'note' ? (
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Sparkles size={14} className="text-blue-500" /> 沟通纪要原文
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="请输入或粘贴沟通纪要，AI 将自动提取客户信息。如：今天去了郑州食品加工厂，见了王总，年用电约 300 万度..."
                    className="w-full h-64 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-slate-700 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all resize-none"
                  />
                </div>
                <button
                  onClick={handleAnalyzeNote}
                  disabled={!note || isAnalyzing}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles size={18} />
                      开始 AI 解析
                    </>
                  )}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Building2 size={14} /> 企业名称
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                    placeholder="如：郑州某某食品厂"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    所属行业
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value as Industry })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  >
                    <option value={Industry.Manufacturing}>制造业</option>
                    <option value={Industry.Commercial}>商业综合体</option>
                    <option value={Industry.DataCenter}>数据中心</option>
                    <option value={Industry.Hospital}>医院</option>
                    <option value={Industry.School}>学校</option>
                    <option value={Industry.ChargingStation}>充电站</option>
                  </select>
                </div>
              </div>

              {/* Power Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Zap size={14} /> 年用电量 (万度)
                  </label>
                  <input
                    required
                    type="number"
                    value={formData.annualConsumption}
                    onChange={(e) => setFormData({ ...formData, annualConsumption: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                    placeholder="100"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    电压等级
                  </label>
                  <select
                    value={formData.voltageLevel}
                    onChange={(e) => setFormData({ ...formData, voltageLevel: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  >
                    <option value="10kV">10kV</option>
                    <option value="35kV">35kV</option>
                    <option value="110kV">110kV</option>
                    <option value="不满1kV">不满1kV</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} /> 所在区域
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                    placeholder="如：郑州、洛阳"
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={14} /> 决策人姓名
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="王总"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    角色/职位
                  </label>
                  <input
                    type="text"
                    value={formData.contactRole}
                    onChange={(e) => setFormData({ ...formData, contactRole: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="如：厂长、能源主管"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Phone size={14} /> 联系方式
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="138..."
                  />
                </div>
              </div>

              {/* Additional Options */}
              <div className="flex items-center gap-6 p-4 border border-slate-100 rounded-2xl">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={formData.isMarketActive}
                      onChange={(e) => setFormData({ ...formData, isMarketActive: e.target.checked })}
                      className="sr-only"
                    />
                    <div className={`w-10 h-5 rounded-full transition-colors ${formData.isMarketActive ? 'bg-blue-600' : 'bg-slate-200'}`} />
                    <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${formData.isMarketActive ? 'translate-x-5' : ''}`} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">是否已入市</span>
                </label>
                <div className="h-4 w-px bg-slate-100" />
                <div className="flex items-center gap-2 text-slate-400">
                  <Info size={14} />
                  <span className="text-[10px]">已入市客户将评估续约潜力</span>
                </div>
              </div>
            </form>
          )}

          {mode === 'form' && (
              <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex gap-4">
                <button
                  onClick={onClose}
                  className="flex-1 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles size={18} />
                      确认添加并开启 AI 诊断
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
