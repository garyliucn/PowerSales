import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { deepseekChat, extractJson, isDeepSeekConfigured } from './deepseek';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const aiEnabled = isDeepSeekConfigured();

// In-memory "DB" for MVP
let customers = [
  {
    id: '1',
    name: '郑州东郊食品加工厂',
    industry: 'Manufacturing',
    annualConsumption: 300,
    voltageLevel: '10kV',
    region: '郑州',
    lat: 34.7486,
    lng: 113.6654,
    isMarketActive: false,
    contactName: '王总',
    contactRole: '厂长',
    phone: '13800000001',
    source: '实地拜访',
    stage: 'Reached',
    score: 85,
    grade: 'A',
    estimatedSaving: 12,
    owner: '管理员',
    lastContact: '2026-06-20',
    tags: ['高潜力', '电费敏感'],
    painPoints: ['电费成本高', '供电稳定性担忧'],
    talkingPoints: [
      '针对食品加工行业的季节性用电波动，我们的售电方案可提供更灵活的偏差考核豁免...',
      '贵司 10kV 变压器目前的负载率有优化空间，通过 AI 需量管理可降低基本电费...',
      '屋顶光伏与售电业务组合，可进一步降低综合度电成本约 3 分钱...'
    ],
    hasSolar: true
  },
  {
    id: '2',
    name: '河南盛世商业综合体',
    industry: 'Commercial',
    annualConsumption: 850,
    voltageLevel: '35kV',
    region: '洛阳',
    lat: 34.6200,
    lng: 112.4500,
    isMarketActive: true,
    contactName: '李经理',
    contactRole: '能耗主管',
    phone: '13800000002',
    source: '官网咨询',
    stage: 'Diagnosed',
    score: 72,
    grade: 'B',
    estimatedSaving: 35,
    owner: '管理员',
    lastContact: '2026-06-22',
    tags: ['大客户', '需量管理'],
    painPoints: ['峰谷差大', '基本电费高'],
    talkingPoints: [
      '商业综合体中央空调负荷具有极高的虚拟电厂响应价值，参与需求响应年收益预计 5 万元...',
      '35kV 直供模式下，我们可以申请更优的批发市场价差比例...',
      '建议在地下车库部署储能系统，利用峰谷价差实现削峰填谷，年节省可达 8 万元...'
    ],
    hasStorage: false
  },
  {
    id: '3',
    name: '开封华研数据中心',
    industry: 'DataCenter',
    region: '开封',
    lat: 34.7970,
    lng: 114.3413,
    annualConsumption: 5000,
    voltageLevel: '110kV',
    isMarketActive: true,
    contactName: '赵总',
    contactRole: '运维总监',
    phone: '13800000003',
    source: '合作伙伴',
    stage: 'Active',
    score: 95,
    grade: 'A',
    estimatedSaving: 120,
    owner: '管理员',
    lastContact: '2026-06-25',
    tags: ['超大客户', '能效优化'],
    painPoints: ['PUE 考核压力', '电费支出巨大'],
    hasSolar: false
  },
  {
    id: '4',
    name: '南阳中原重工',
    industry: 'Manufacturing',
    region: '南阳',
    lat: 33.0000,
    lng: 112.5300,
    annualConsumption: 2400,
    voltageLevel: '35kV',
    isMarketActive: false,
    contactName: '孙厂长',
    contactRole: '厂长',
    phone: '13800000004',
    source: '存量客户',
    stage: 'Proposal',
    score: 88,
    grade: 'A',
    estimatedSaving: 45,
    owner: '管理员',
    lastContact: '2026-06-26',
    tags: ['高价值', '潜力股'],
    painPoints: ['电价政策变动', '峰谷排产难'],
    hasSolar: true
  }
];

// API Routes
app.get('/api/customers', (req, res) => {
  res.json(customers);
});

app.post('/api/customers', (req, res) => {
  const newCustomer = {
    ...req.body,
    id: (customers.length + 1).toString(),
    score: Math.floor(Math.random() * 40) + 50, // 初始随机分
    grade: 'C',
    lastContact: new Date().toISOString().split('T')[0],
    owner: '管理员',
    talkingPoints: [],
    tags: ['新线索']
  };
  
  if (newCustomer.annualConsumption > 500) {
    newCustomer.score += 20;
    newCustomer.grade = 'A';
    newCustomer.tags.push('大客户');
  } else if (newCustomer.annualConsumption > 100) {
    newCustomer.score += 10;
    newCustomer.grade = 'B';
  }

  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

app.post('/api/ai/parse-note', async (req, res) => {
  if (!aiEnabled) {
    return res.status(500).json({ error: 'DeepSeek API 未配置' });
  }

  const { note } = req.body;
  try {
    const prompt = `你是一个资深的售电专家 AI Agent。请从以下口语化的沟通纪要中提取工商业用电线索的结构化信息。
    纪要内容：${note}
    
    请严格返回以下 JSON 格式对象（如果某项未提到，请填入默认值或合理推断）：
    {
      "name": "企业名称",
      "industry": "行业 (必须从以下枚举中选择: Manufacturing, Commercial, DataCenter, Hospital, School, ChargingStation, Other)",
      "annualConsumption": 数字(万度),
      "voltageLevel": "电压等级 (如 10kV, 35kV, 110kV)",
      "region": "区域",
      "isMarketActive": 布尔值(是否已入市),
      "contactName": "联系人姓名",
      "contactRole": "联系人职位",
      "phone": "电话",
      "painPoints": ["痛点1", "痛点2"],
      "hasSolar": 布尔值,
      "hasStorage": 布尔值
    }`;

    const text = await deepseekChat(prompt, { jsonMode: true });
    res.json(JSON.parse(extractJson(text)));
  } catch (error) {
    console.error('Note parse error:', error);
    res.status(500).json({ error: 'AI 解析失败' });
  }
});

app.post('/api/ai/score-lead', async (req, res) => {
  if (!aiEnabled) {
    return res.status(500).json({ error: 'DeepSeek API 未配置' });
  }

  const { customer } = req.body;
  try {
    const prompt = `分析此工商业用电线索，针对“海豚 AI 虚拟电厂售电业务”：
    名称：${customer.name}
    行业：${customer.industry}
    年用电量：${customer.annualConsumption}万度
    痛点：${customer.painPoints.join(', ')}
    
    返回 JSON 对象：
    - score (0-100)
    - grade (A, B, C, or D)
    - talkingPoints (3 个针对性电改话术)
    - estimatedSaving (预计年节省万元，数字)`;

    const text = await deepseekChat(prompt, { jsonMode: true });
    res.json({ recommendation: extractJson(text) });
  } catch (error) {
    console.error('Score lead error:', error);
    res.status(500).json({ error: 'AI analysis failed' });
  }
});

app.get('/api/stats', (req, res) => {
  res.json({
    newLeads: 45,
    highPotential: 12,
    pendingFollowUp: 15,
    conversionRate: 0.22,
    pipelineValue: 1240000
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
