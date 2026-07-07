const mockResponses = {
  studentProfile: {
    title: '下一阶段成长路径',
    summary:
      '建议优先补齐专业证书与项目成果表达，同时选择一个智能制造方向竞赛，把已有实践经历转化为可展示作品。',
    actions: ['完成英语六级备考计划', '整理电气课程设计作品', '报名智能制造创新竞赛'],
  },
  studentOpportunity: {
    title: '机会匹配优化',
    summary:
      '当前推荐更偏实践与志愿服务，建议在保留高匹配志愿岗位的同时，增加一个证书类任务来平衡画像结构。',
    actions: ['接受学院迎新志愿服务', '关注英语六级冲刺训练营', '暂缓低匹配企业岗位'],
  },
  materialGenerate: {
    title: '材料生成建议',
    summary:
      '建议优先生成简历、志愿服务总结和竞赛经历介绍；奖学金材料需等待证书与荣誉记录补充后再生成。',
    actions: ['生成实习简历初稿', '整理志愿服务总结', '补充证书后生成奖学金材料'],
  },
  collegeDashboard: {
    title: '学院资源投放建议',
    summary:
      '证书完成率和实习参与率仍有提升空间，建议学院发布短周期训练营，并联合企业提供低门槛实践岗位。',
    actions: ['发布证书学习资源', '优先匹配科研助理岗位', '对状态波动学生温和沟通'],
  },
  collegeReview: {
    title: '审核辅助意见',
    summary:
      '推荐名单中已确认学生可优先审核；对技能匹配高但确认状态未完成的学生，建议保留候补并等待学生自主确认。',
    actions: ['优先通过已确认高匹配学生', '暂缓未确认学生', '审核完成后归档成果'],
  },
  resourcePublish: {
    title: '资源发布优化',
    summary:
      '建议发布时明确适合年级、所需技能和是否计入综测，便于 AI 匹配时生成可解释推荐理由。',
    actions: ['完善技能标签', '开启学生自主确认', '发布后查看 AI 推荐名单'],
  },
  jobPublish: {
    title: '岗位描述优化',
    summary:
      '建议把岗位要求拆成专业、技能、证书和项目经历四类，减少泛化描述，提高学生画像匹配质量。',
    actions: ['拆分硬性要求与加分项', '说明授权后查看完整简历', '配置面试反馈字段'],
  },
  enterpriseRecommend: {
    title: '邀约策略建议',
    summary:
      '已授权完整简历的高匹配学生适合优先邀约；未授权学生仅保留脱敏画像，不建议直接进入简历评估。',
    actions: ['优先邀约已授权学生', '向未授权学生发送授权提醒', '记录面试反馈'],
  },
  activityPublish: {
    title: '活动招募优化',
    summary:
      '建议活动发布时突出岗位分工、所需技能和志愿时长规则，组织端仅使用技能与活动经历参与匹配。',
    actions: ['明确活动岗位', '标注是否计入志愿时长', '设置报名审核流程'],
  },
  organizationRecommend: {
    title: '成员录用建议',
    summary:
      '摄影摄像与新媒体排版标签匹配度最高的学生适合优先录用；活动结束后可自动生成证明并沉淀志愿记录。',
    actions: ['录用已确认高匹配学生', '保留待确认学生为候补', '活动结束后生成证明'],
  },
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getAiRuntimeStatus() {
  const endpoint = import.meta.env.VITE_AI_API_ENDPOINT || '';
  const provider = import.meta.env.VITE_AI_PROVIDER || 'mock';
  const isApiMode = Boolean(endpoint) && provider !== 'mock';

  return {
    mode: isApiMode ? 'api' : 'mock',
    endpoint,
    provider,
  };
}

export async function generateAiResult({ scenario, prompt, payload }) {
  const runtime = getAiRuntimeStatus();

  if (runtime.mode === 'mock') {
    await delay(480);
    const fallback = mockResponses[scenario] || mockResponses.studentProfile;
    return {
      ...fallback,
      source: 'mock',
      prompt,
      payload,
    };
  }

  const response = await fetch(runtime.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      scenario,
      prompt,
      payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`AI 接口请求失败：${response.status}`);
  }

  const data = await response.json();

  return {
    title: data.title || 'AI 生成结果',
    summary: data.summary || data.text || data.message || '接口已返回结果，但缺少 summary 字段。',
    actions: Array.isArray(data.actions) ? data.actions : [],
    source: 'api',
    raw: data,
  };
}
