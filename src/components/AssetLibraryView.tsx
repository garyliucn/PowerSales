import { FileText, PlayCircle, BookOpen, Share2, Search, Filter, Star, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

const assets = [
  { id: '1', name: '河南工商业 AI 零售购电方案', type: 'PPT', industry: '通用', size: '4.2 MB', popularity: '高' },
  { id: '2', name: '食品加工行业购电节省案例', type: 'PDF', industry: '制造业', size: '1.8 MB', popularity: '中' },
  { id: '3', name: '虚拟电厂聚合商合作模式', type: 'Video', industry: '通用', size: '45 MB', popularity: '高' },
  { id: '4', name: '电力交易中心入市备案手册', type: 'PDF', industry: '通用', size: '2.4 MB', popularity: '低' },
  { id: '5', name: '购电节省 ROI 测算工具', type: 'Excel', industry: '通用', size: '0.5 MB', popularity: '高' },
];

export const AssetLibraryView = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-2xl text-slate-900">销售物料中心</h3>
          <p className="text-slate-500 text-sm mt-1">专业的电力市场政策解读与售电方案，助力成交。</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
          <BookOpen size={20} />
          创建新物料
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 card-shadow">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Filter size={18} className="text-blue-600" />
              分类筛选
            </h4>
            <div className="space-y-1">
              {['全部内容', '政策解读', '行业案例', '测算工具', '产品视频', '操作手册'].map((cat, i) => (
                <button 
                  key={cat} 
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${i === 0 ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200">
            <Star className="mb-4 text-blue-200" fill="currentColor" size={24} />
            <h4 className="font-bold text-lg mb-2">精品推荐</h4>
            <p className="text-blue-100 text-xs mb-6 leading-relaxed">《2026 河南工商业电力市场白皮书》现已面向内部销售开放下载。</p>
            <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-xs hover:bg-blue-50 transition-colors">
              立即获取
            </button>
          </div>
        </div>

        <div className="md:col-span-3 space-y-6">
          <div className="flex gap-4 p-4 bg-white rounded-3xl border border-slate-200 card-shadow">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="搜索标题、关键词或行业..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {assets.map((asset, idx) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={asset.id} 
                className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-blue-300 transition-all card-shadow group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl ${
                    asset.type === 'PPT' ? 'bg-orange-50 text-orange-600' :
                    asset.type === 'Video' ? 'bg-blue-50 text-blue-600' :
                    asset.type === 'Excel' ? 'bg-emerald-50 text-emerald-600' :
                    'bg-slate-50 text-slate-600'
                  }`}>
                    {asset.type === 'Video' ? <PlayCircle size={28} /> : <FileText size={28} />}
                  </div>
                  <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>

                <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">{asset.name}</h4>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
                  <span className="px-2 py-0.5 bg-slate-100 rounded-md text-slate-600">{asset.industry}</span>
                  <span>{asset.size}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                    asset.popularity === '高' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    使用率 {asset.popularity}
                  </span>
                  <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                    查看详情 <ExternalLink size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
