import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart as RePieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookOpenCheck,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  FileText,
  Gauge,
  GraduationCap,
  HeartHandshake,
  Home,
  Layers,
  Lightbulb,
  LockKeyhole,
  Mic,
  Network,
  PenLine,
  PieChart,
  Plus,
  Radar as RadarIcon,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Upload,
  Users,
  UserRound,
  Workflow,
} from 'lucide-react';
import {
  AiInsight,
  AppShell,
  Card,
  ChartCard,
  ConfirmModal,
  DataTable,
  FilterBar,
  MatchScore,
  PageHeader,
  PrimaryButton,
  ProgressBar,
  SecondaryButton,
  StatCard,
  StatusBadge,
  Timeline,
} from './components/ui.jsx';
import { AiConnectorPanel } from './components/AiConnectorPanel.jsx';
import {
  abilityRadar,
  archiveCards,
  collegeMatches,
  collegeParticipation,
  collegeResources,
  companyJobs,
  complianceNotes,
  enterpriseRecommendations,
  growthTimeline,
  intentDistribution,
  materialTools,
  organizationActivities,
  organizationRecommendations,
  pressureTrend,
  students,
  studentOpportunities,
  trendByGrade,
} from './data/mockData.js';

const chartColors = ['#15B8A6', '#38BDF8', '#60A5FA', '#A7F3D0', '#F59E0B', '#818CF8'];
const tagTones = ['teal', 'blue', 'green', 'amber', 'indigo', 'rose'];

const roleConfigs = {
  student: {
    name: '学生端',
    desc: '成长档案、AI 画像、机会推荐与材料生成',
    home: 'home',
    menu: [
      { id: 'home', label: '学生首页', icon: Home },
      { id: 'archive', label: '成长档案', icon: BookOpenCheck },
      { id: 'profile', label: 'AI 成长画像', icon: RadarIcon },
      { id: 'opportunities', label: '机会推荐', icon: Compass },
      { id: 'materials', label: '材料生成', icon: FileText },
    ],
  },
  college: {
    name: '学院端',
    desc: '学生管理、资源发布、AI 匹配与数据看板',
    home: 'dashboard',
    menu: [
      { id: 'dashboard', label: '数据总览', icon: BarChart3 },
      { id: 'students', label: '成长管理', icon: Users },
      { id: 'detail', label: '画像详情', icon: UserRound },
      { id: 'resources', label: '资源发布', icon: Plus },
      { id: 'review', label: 'AI 匹配审核', icon: Workflow },
      { id: 'care', label: '调研与就业分析', icon: Activity },
    ],
  },
  enterprise: {
    name: '企业端',
    desc: '岗位发布、人才推荐、邀约管理与招聘反馈',
    home: 'home',
    menu: [
      { id: 'home', label: '企业首页', icon: Building2 },
      { id: 'jobs', label: '岗位发布', icon: Briefcase },
      { id: 'recommend', label: 'AI 推荐学生', icon: Target },
    ],
  },
  organization: {
    name: '组织端',
    desc: '活动发布、成员招募、报名管理与志愿记录',
    home: 'home',
    menu: [
      { id: 'home', label: '组织首页', icon: Users },
      { id: 'publish', label: '活动发布', icon: CalendarDays },
      { id: 'recommend', label: 'AI 推荐成员', icon: HeartHandshake },
    ],
  },
};

const roleCards = [
  {
    id: 'student',
    icon: GraduationCap,
    title: '学生端',
    desc: '成长档案、AI 画像、机会推荐、材料生成',
    chips: ['成长分', '自主确认', '作品集'],
  },
  {
    id: 'college',
    icon: Building2,
    title: '学院端',
    desc: '学生管理、资源发布、AI 匹配、数据看板',
    chips: ['数据驾驶舱', '审核流', '关怀提醒'],
  },
  {
    id: 'enterprise',
    icon: Briefcase,
    title: '企业端',
    desc: '岗位发布、人才推荐、邀约管理、招聘反馈',
    chips: ['授权简历', '脱敏画像', '面试邀约'],
  },
  {
    id: 'organization',
    icon: HeartHandshake,
    title: '组织端',
    desc: '活动发布、成员招募、报名管理、志愿记录',
    chips: ['报名审核', '证明生成', '志愿时长'],
  },
];

const materialIconMap = {
  FileText,
  ClipboardCheck,
  Award,
  HeartHandshake,
  Trophy,
  BriefcaseBusiness: Briefcase,
  Layers,
  Mic,
};

function App() {
  const [screen, setScreen] = useState('login');
  const [role, setRole] = useState('student');
  const [activePages, setActivePages] = useState({
    student: 'home',
    college: 'dashboard',
    enterprise: 'home',
    organization: 'home',
  });
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [acceptedIds, setAcceptedIds] = useState([]);
  const [matches, setMatches] = useState(collegeMatches);
  const [enterpriseRows, setEnterpriseRows] = useState(enterpriseRecommendations);
  const [orgRows, setOrgRows] = useState(organizationRecommendations);

  const currentRole = roleConfigs[role];
  const activePage = activePages[role] || currentRole.home;

  const setActivePage = (page) => {
    setActivePages((prev) => ({ ...prev, [role]: page }));
  };

  const enterRole = (roleId) => {
    setRole(roleId);
    setActivePages((prev) => ({ ...prev, [roleId]: prev[roleId] || roleConfigs[roleId].home }));
    setScreen('app');
  };

  const confirmOpportunity = () => {
    if (selectedOpportunity) {
      setAcceptedIds((prev) => [...new Set([...prev, selectedOpportunity.id])]);
    }
    setSelectedOpportunity(null);
  };

  const page = useMemo(() => {
    if (role === 'student') {
      return (
        <StudentPages
          activePage={activePage}
          setActivePage={setActivePage}
          acceptedIds={acceptedIds}
          onAccept={setSelectedOpportunity}
        />
      );
    }
    if (role === 'college') {
      return (
        <CollegePages
          activePage={activePage}
          setActivePage={setActivePage}
          matches={matches}
          setMatches={setMatches}
        />
      );
    }
    if (role === 'enterprise') {
      return <EnterprisePages activePage={activePage} rows={enterpriseRows} setRows={setEnterpriseRows} />;
    }
    return <OrganizationPages activePage={activePage} rows={orgRows} setRows={setOrgRows} />;
  }, [acceptedIds, activePage, enterpriseRows, matches, orgRows, role]);

  if (screen === 'login') {
    return <LoginScreen onLogin={() => setScreen('roles')} />;
  }

  if (screen === 'roles') {
    return <RoleSelect onSelect={enterRole} onBack={() => setScreen('login')} />;
  }

  return (
    <>
      <AppShell
        roleName={currentRole.name}
        roleDesc={currentRole.desc}
        menu={currentRole.menu}
        activePage={activePage}
        setActivePage={setActivePage}
        onBackRoles={() => setScreen('roles')}
        onLogout={() => setScreen('login')}
      >
        {page}
      </AppShell>
      <ConfirmModal
        open={Boolean(selectedOpportunity)}
        title="确认接受 AI 推荐"
        item={selectedOpportunity?.name}
        reason={selectedOpportunity?.reason}
        onCancel={() => setSelectedOpportunity(null)}
        onConfirm={confirmOpportunity}
      />
    </>
  );
}

function LoginScreen({ onLogin }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-mesh-grid bg-[length:32px_32px]">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-brand-50/80 to-lake-50" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-[1fr_0.95fr]">
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 rounded-lg border border-brand-100 bg-white/80 px-3 py-2 text-sm font-semibold text-brand-700 shadow-soft">
            <Sparkles className="h-4 w-4" />
            校院联动型大学生 AI 成长画像与资源匹配平台
          </div>
          <h1 className="mt-7 text-5xl font-black leading-tight text-ink sm:text-6xl">
            青履云档
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold text-gradient">
            记录每一次成长，匹配每一个机会。
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            面向学生、学院、企业与学生组织的成长数据底座，以 AI 画像沉淀大学全过程成长档案，
            将资源发布、智能匹配、自主确认、审核归档串成一条可信闭环。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton icon={ArrowRight} onClick={onLogin}>
              进入路演原型
            </PrimaryButton>
            <SecondaryButton icon={ShieldCheck}>
              查看合规边界
            </SecondaryButton>
          </div>
          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['4', '角色端协同'],
              ['8+', '学生 mock 数据'],
              ['92%', '推荐匹配度示例'],
              ['AI', '辅助决策闭环'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-white/80 bg-white/76 p-4 shadow-soft backdrop-blur">
                <div className="text-2xl font-bold text-ink">{value}</div>
                <div className="mt-1 text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="relative"
        >
          <div className="glass-panel rounded-lg p-5 shadow-glow">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-brand-700">AI 成长驾驶舱</div>
                <div className="mt-1 text-xl font-bold text-ink">林沐晴成长画像</div>
              </div>
              <MatchScore value={86} size="lg" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-white p-4 shadow-soft">
                <div className="mb-3 text-sm font-semibold text-ink">能力结构</div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={abilityRadar}>
                      <PolarGrid stroke="#dbeafe" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11 }} />
                      <Radar dataKey="value" stroke="#15B8A6" fill="#15B8A6" fillOpacity={0.28} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="space-y-3">
                {studentOpportunities.slice(0, 3).map((item) => (
                  <div key={item.name} className="rounded-lg border border-slate-100 bg-white p-4 shadow-soft">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-semibold text-ink">{item.name}</div>
                        <div className="mt-1 text-xs text-slate-500">{item.publisher}</div>
                      </div>
                      <MatchScore value={item.match} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -right-3 -top-4 rounded-lg border border-brand-100 bg-white px-4 py-3 shadow-soft"
          >
            <div className="text-xs text-slate-500">本周推荐</div>
            <div className="text-lg font-bold text-brand-700">6 个机会</div>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}

function RoleSelect({ onSelect, onBack }) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-brand-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <button onClick={onBack} className="mb-8 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
          返回登录
        </button>
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
            <Network className="h-4 w-4" />
            选择演示角色
          </div>
          <h1 className="mt-4 text-4xl font-black text-ink">四端联动，一套成长资源闭环</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            请选择一个角色进入对应工作台。每个角色端都使用模拟数据与前端状态完成页面切换、审核和邀约演示。
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {roleCards.map((roleCard, index) => {
            const Icon = roleCard.icon;
            return (
              <motion.button
                key={roleCard.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelect(roleCard.id)}
                className="card-hover min-h-[300px] rounded-lg border border-slate-200 bg-white p-5 text-left shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-lake-400 text-white shadow-glow">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-ink">{roleCard.title}</h2>
                <p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">{roleCard.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {roleCard.chips.map((chip, chipIndex) => (
                    <StatusBadge key={chip} tone={tagTones[chipIndex]}>
                      {chip}
                    </StatusBadge>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-brand-700">
                  进入工作台
                  <ArrowRight className="h-4 w-4" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function StudentPages({ activePage, setActivePage, acceptedIds, onAccept }) {
  if (activePage === 'archive') return <StudentArchive />;
  if (activePage === 'profile') return <StudentProfile />;
  if (activePage === 'opportunities') return <StudentOpportunities acceptedIds={acceptedIds} onAccept={onAccept} />;
  if (activePage === 'materials') return <StudentMaterials />;
  return <StudentHome setActivePage={setActivePage} />;
}

function StudentHome({ setActivePage }) {
  return (
    <div>
      <PageHeader
        eyebrow="学生成长中心"
        title="你好，林沐晴"
        desc="AI 已根据你的成长档案生成阶段性画像，并为本周推荐了适合的竞赛、志愿服务与实习机会。"
        action={<PrimaryButton icon={RadarIcon} onClick={() => setActivePage('profile')}>查看 AI 画像</PrimaryButton>}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="成长分" value="86" trend="较上月提升 4 分" icon={Gauge} tone="teal" />
        <StatCard label="本周推荐机会" value="6 个" trend="3 个竞赛、2 个志愿服务、1 个实习岗位" icon={Compass} tone="blue" />
        <StatCard label="待完成任务" value="3 项" trend="完善技能标签、完成问卷、确认推荐" icon={ClipboardCheck} tone="amber" />
        <StatCard label="成长档案完整度" value="82%" trend="成绩数据需授权接入" icon={ShieldCheck} tone="green" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-ink">今日建议</h2>
              <p className="mt-1 text-sm text-slate-500">根据成长画像生成，可由你自主选择是否采纳。</p>
            </div>
            <Sparkles className="h-5 w-5 text-brand-500" />
          </div>
          <AiInsight>
            你当前实践经历较丰富，但专业证书积累不足，建议优先关注英语六级和专业技能证书；
            同时可选择一项与智能制造相关的竞赛，补足技术成果表达。
          </AiInsight>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <ProgressBar value={82} label="档案完整度" />
            <ProgressBar value={68} label="证书积累" tone="amber" />
            <ProgressBar value={91} label="实践活跃度" tone="green" />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-ink">最新提醒</h2>
          <div className="mt-4 space-y-3">
            {[
              ['压力趋势问卷提醒', '仅用于关怀提醒与趋势参考，不作为学生评价依据。', 'blue'],
              ['学院通知', '暑期社会实践队报名已开放，截止 7月18日。', 'teal'],
              ['待确认推荐', '学院迎新志愿服务等待你确认是否接受推荐。', 'amber'],
            ].map(([title, desc, tone]) => (
              <div key={title} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-ink">{title}</div>
                  <StatusBadge tone={tone}>待处理</StatusBadge>
                </div>
                <p className="mt-1 text-sm leading-5 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {studentOpportunities.slice(0, 3).map((item) => (
          <Card key={item.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <StatusBadge tone="blue">{item.type}</StatusBadge>
                <h3 className="mt-3 font-bold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
              </div>
              <MatchScore value={item.match} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StudentArchive() {
  return (
    <div>
      <PageHeader
        eyebrow="个人成长档案"
        title="从大一开始沉淀每一次成长"
        desc="档案用于机会匹配、材料生成与成果归档。成绩数据、证书材料和经历证明均由学生授权或上传后进入档案。"
        action={
          <>
            <PrimaryButton icon={Upload}>上传证书</PrimaryButton>
            <SecondaryButton icon={Plus}>新增经历</SecondaryButton>
            <SecondaryButton icon={ShieldCheck}>授权成绩数据</SecondaryButton>
          </>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {archiveCards.map((card, index) => (
          <Card key={card.title}>
            <StatusBadge tone={tagTones[index % tagTones.length]}>{card.title}</StatusBadge>
            <div className="mt-4 text-2xl font-bold text-ink">{card.value}</div>
            <p className="mt-2 text-sm leading-6 text-slate-600">{card.desc}</p>
          </Card>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <h2 className="text-lg font-bold text-ink">档案完整度</h2>
          <div className="mt-5 space-y-4">
            <ProgressBar label="基础信息" value={92} />
            <ProgressBar label="成绩概况" value={74} tone="blue" />
            <ProgressBar label="证书清单" value={58} tone="amber" />
            <ProgressBar label="实践与志愿" value={88} tone="green" />
            <ProgressBar label="实习经历" value={42} tone="amber" />
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-bold text-ink">成长时间轴</h2>
          <Timeline items={growthTimeline} />
        </Card>
      </div>
    </div>
  );
}

function StudentProfile() {
  return (
    <div>
      <PageHeader
        eyebrow="AI 成长画像"
        title="综合成长评分 86"
        desc="画像用于学生自我复盘与资源匹配，AI 只做推荐和辅助分析，最终选择由学生本人确认。"
      />
      <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-[0.8fr_1.2fr_1fr]">
        <Card className="bg-gradient-to-br from-brand-500 to-lake-400 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/78">综合成长评分</div>
              <div className="mt-2 text-6xl font-black">86</div>
            </div>
            <Gauge className="h-12 w-12 text-white/80" />
          </div>
          <div className="mt-6 space-y-3">
            <ProgressBar label="实践画像" value={92} tone="green" />
            <ProgressBar label="学业画像" value={78} tone="blue" />
            <ProgressBar label="就业画像" value={69} tone="amber" />
          </div>
        </Card>
        <ChartCard title="能力结构雷达图" desc="学业、技能、实践、竞赛、组织与就业准备的阶段性结构">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={abilityRadar}>
                <PolarGrid stroke="#dbeafe" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12 }} />
                <Radar dataKey="value" stroke="#15B8A6" fill="#15B8A6" fillOpacity={0.28} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="压力趋势" desc="仅用于关怀提醒与趋势参考">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pressureTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="value" name="压力趋势" stroke="#38BDF8" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="care" name="关怀提醒" stroke="#15B8A6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card>
          <h2 className="text-lg font-bold text-ink">AI 识别特点</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {['组织能力强', '志愿服务活跃', '专业证书不足', '实习经历待补充', '竞赛经历稳步增长', '表达协作较好'].map((tag, index) => (
              <StatusBadge key={tag} tone={tagTones[index % tagTones.length]}>
                {tag}
              </StatusBadge>
            ))}
          </div>
        </Card>
        <AiInsight title="下一阶段成长建议">
          建议将“证书补足”和“专业项目成果表达”作为下一阶段重点。优先完成英语六级备考、
          参与一项智能制造方向竞赛，并把课程设计整理为可展示的项目作品。
        </AiInsight>
      </div>
      <div className="mt-5">
        <AiConnectorPanel
          scenario="studentProfile"
          title="AI 成长路径生成"
          description="根据当前学生画像、能力雷达和成长档案生成下一阶段建议。真实接入时由后端接口返回结果。"
          prompt="请根据林沐晴的成长画像，生成下一阶段可执行的成长建议，注意不要使用诊断类表达。"
          payload={{
            student: students[0],
            abilityRadar,
            pressureTrend,
            archiveCards,
          }}
        />
      </div>
    </div>
  );
}

function StudentOpportunities({ acceptedIds, onAccept }) {
  return (
    <div>
      <PageHeader
        eyebrow="AI 机会推荐"
        title="本周适配机会"
        desc="推荐覆盖竞赛、证书、志愿服务、学院工作、组织活动、实习岗位、企业招聘与科研助理。学生可自主确认是否接受。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="studentOpportunity"
          title="AI 推荐策略调整"
          description="用于演示根据学生画像和当前机会列表重新排序或解释推荐逻辑。"
          prompt="请基于林沐晴的成长画像和本周机会列表，给出推荐排序与接受建议。"
          payload={{
            student: students[0],
            opportunities: studentOpportunities,
          }}
        />
      </div>
      <div className="grid gap-5 2xl:grid-cols-2">
        {studentOpportunities.map((item) => {
          const accepted = acceptedIds.includes(item.id);
          return (
            <Card key={item.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge tone="blue">{item.type}</StatusBadge>
                    <StatusBadge tone={item.audit === '无需审核' ? 'green' : 'amber'}>{item.audit}</StatusBadge>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-ink">{item.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
                  <div className="mt-4 grid gap-2 text-sm text-slate-500 sm:grid-cols-2">
                    <div>截止时间：{item.deadline}</div>
                    <div>发布方：{item.publisher}</div>
                  </div>
                </div>
                <MatchScore value={item.match} size="lg" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <SecondaryButton icon={FileText}>查看详情</SecondaryButton>
                <PrimaryButton icon={Check} onClick={() => onAccept(item)}>
                  {accepted ? '已接受推荐' : '接受推荐'}
                </PrimaryButton>
                <SecondaryButton>暂不感兴趣</SecondaryButton>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function StudentMaterials() {
  return (
    <div>
      <PageHeader
        eyebrow="AI 工具箱"
        title="基于成长档案自动生成材料"
        desc="系统仅根据真实成长档案与学生授权数据生成材料，不提供虚假材料、论文代写、成绩修改等服务。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="materialGenerate"
          title="AI 材料生成编排"
          description="根据成长档案完整度和材料用途，建议优先生成哪些材料，以及哪些材料需要补充数据。"
          prompt="请根据林沐晴的成长档案和材料工具箱状态，给出材料生成优先级。"
          payload={{
            student: students[0],
            archiveCards,
            materialTools,
          }}
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {materialTools.map((tool, index) => {
          const Icon = materialIconMap[tool.icon] || FileText;
          return (
            <Card key={tool.title}>
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <StatusBadge tone={tagTones[index % tagTones.length]}>{tool.status}</StatusBadge>
              </div>
              <h2 className="mt-5 text-lg font-bold text-ink">{tool.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{tool.scene}</p>
              <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
                开始生成
                <ArrowRight className="h-4 w-4" />
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function CollegePages({ activePage, setActivePage, matches, setMatches }) {
  if (activePage === 'students') return <CollegeStudents setActivePage={setActivePage} />;
  if (activePage === 'detail') return <CollegeStudentDetail />;
  if (activePage === 'resources') return <CollegeResources />;
  if (activePage === 'review') return <CollegeReview matches={matches} setMatches={setMatches} />;
  if (activePage === 'care') return <CollegeCare />;
  return <CollegeDashboard />;
}

function CollegeDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="学院数据驾驶舱"
        title="学生成长数据总览"
        desc="以学生授权和学院公开资源数据为基础，帮助学院识别资源供给、学生成长与关怀提醒之间的结构性关系。"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="学生总数" value="4,520" trend="覆盖 4 个年级" icon={Users} />
        <StatCard label="已建档人数" value="4,106" trend="建档率 90.8%" icon={BookOpenCheck} tone="blue" />
        <StatCard label="证书完成率" value="68%" trend="较上月提升 6%" icon={Award} tone="green" />
        <StatCard label="关怀提醒人数" value="126" trend="建议辅导员温和沟通" icon={HeartHandshake} tone="amber" />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <ChartCard title="成长参与率" desc="证书、竞赛、志愿、实习、问卷完成情况">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={collegeParticipation}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" name="参与率" radius={[8, 8, 0, 0]} fill="#15B8A6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="就业意向分布" desc="用于指导讲座、岗位与实践资源投放">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie data={intentDistribution} dataKey="value" nameKey="name" innerRadius={64} outerRadius={110} paddingAngle={3}>
                  {intentDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <ChartCard title="年级压力趋势与就业焦虑趋势" desc="仅用于趋势分析和关怀提醒">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendByGrade}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="pressure" name="压力趋势" stroke="#38BDF8" fill="#BAE6FD" />
                <Area type="monotone" dataKey="employment" name="就业焦虑趋势" stroke="#15B8A6" fill="#A7F3D0" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <Card>
          <h2 className="text-lg font-bold text-ink">AI 学院管理建议</h2>
          <div className="mt-4 space-y-3">
            <AiInsight>
              2024级学生问卷完成率较高，但专业证书积累偏低，建议在暑期前发布证书学习资源与训练营。
            </AiInsight>
            <AiInsight title="资源投放建议">
              智能制造、数字技术方向意向人数较多，建议优先引入短期实践岗位和科研助理项目。
            </AiInsight>
          </div>
        </Card>
      </div>
      <div className="mt-5">
        <AiConnectorPanel
          scenario="collegeDashboard"
          title="AI 学院治理建议生成"
          description="把数据看板、参与率和就业意向分布交给 AI 服务层，生成资源投放和关怀提醒建议。"
          prompt="请根据学院数据总览生成三条资源投放建议，并保持关怀提醒文案审慎。"
          payload={{
            participation: collegeParticipation,
            intentDistribution,
            trendByGrade,
            complianceNotes,
          }}
        />
      </div>
    </div>
  );
}

function CollegeStudents({ setActivePage }) {
  const columns = [
    { key: 'name', label: '姓名', render: (row) => <span className="font-semibold text-ink">{row.name}</span> },
    { key: 'className', label: '班级' },
    { key: 'major', label: '专业' },
    { key: 'score', label: '成长分', render: (row) => <MatchScore value={row.score} /> },
    { key: 'certificates', label: '证书数量' },
    { key: 'competitions', label: '竞赛次数' },
    { key: 'volunteerHours', label: '志愿时长', render: (row) => `${row.volunteerHours} 小时` },
    { key: 'internshipStatus', label: '实习状态' },
    { key: 'careerIntent', label: '就业意向' },
    { key: 'tags', label: 'AI 标签', render: (row) => <TagList tags={row.tags} /> },
    {
      key: 'action',
      label: '操作',
      render: () => (
        <button onClick={() => setActivePage('detail')} className="rounded-lg bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">
          查看画像
        </button>
      ),
    },
  ];
  return (
    <div>
      <PageHeader
        eyebrow="学生成长管理"
        title="学生成长画像列表"
        desc="支持按年级、专业、班级、成长分、就业方向和实习状态筛选，帮助辅导员快速定位资源匹配与关怀提醒。"
      />
      <FilterBar />
      <DataTable columns={columns} data={students} />
    </div>
  );
}

function CollegeStudentDetail() {
  const student = students[0];
  return (
    <div>
      <PageHeader
        eyebrow="学生画像详情"
        title={`${student.name} · ${student.major}`}
        desc="完整画像聚合基础信息、成绩概况、证书情况、技能标签、成长时间轴、推荐记录与学院审核记录。"
      />
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-ink">{student.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{student.grade} · {student.className}</p>
            </div>
            <MatchScore value={student.score} size="lg" />
          </div>
          <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <InfoLine label="GPA" value={student.gpa} />
            <InfoLine label="证书" value={`${student.certificates} 项`} />
            <InfoLine label="竞赛" value={`${student.competitions} 次`} />
            <InfoLine label="志愿服务" value={`${student.volunteerHours} 小时`} />
            <InfoLine label="实习状态" value={student.internshipStatus} />
            <InfoLine label="就业意向" value={student.careerIntent} />
          </div>
          <div className="mt-5">
            <TagList tags={student.tags.concat(student.skills.slice(0, 3))} />
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-bold text-ink">成长时间轴</h2>
          <Timeline items={growthTimeline} />
        </Card>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <AiInsight title="AI 建议">
          该学生实践经历与组织协作表现较好，建议重点补足专业证书与岗位相关项目成果展示。
        </AiInsight>
        <Card>
          <h3 className="text-base font-bold text-ink">压力趋势提示</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            该信息仅用于辅导员关怀与趋势参考，不作为学生评价依据。
          </p>
          <div className="mt-4 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pressureTrend}>
                <XAxis dataKey="month" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="value" name="压力趋势" stroke="#38BDF8" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="text-base font-bold text-ink">推荐与审核记录</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <InfoLine label="推荐资源" value="学院迎新志愿服务" />
            <InfoLine label="学生确认" value="已确认" />
            <InfoLine label="学院审核" value="待审核" />
            <InfoLine label="归档状态" value="完成后自动归档" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function CollegeResources() {
  return (
    <div>
      <PageHeader
        eyebrow="资源发布"
        title="发布学院资源与需求"
        desc="资源可触发 AI 匹配，学生确认后进入学院审核；是否计入综测或志愿时长由发布方配置。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="resourcePublish"
          title="AI 资源发布助手"
          description="发布前可让 AI 检查资源字段是否完整，并生成更利于匹配的技能标签。"
          prompt="请检查学院资源发布表单需要补充哪些字段，并给出适合 AI 匹配的技能标签建议。"
          payload={{
            resourceTypes: collegeResources,
            students,
          }}
        />
      </div>
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <Card>
          <h2 className="mb-4 text-lg font-bold text-ink">资源类型</h2>
          <div className="space-y-2">
            {['志愿服务需求', '学生工作岗位', '学院活动招募', '竞赛通知', '科研助理需求', '企业实习信息', '就业岗位', '压力趋势问卷', '讲座活动'].map((type, index) => (
              <button key={type} className={`w-full rounded-lg px-3 py-3 text-left text-sm ${index === 1 ? 'bg-brand-500 text-white' : 'bg-slate-50 text-slate-600 hover:bg-brand-50'}`}>
                {type}
              </button>
            ))}
          </div>
        </Card>
        <FormPanel
          title="发布表单"
          fields={[
            '资源名称',
            '类型',
            '适合年级',
            '适合专业',
            '所需技能',
            '人数',
            '截止时间',
            '是否需要学生确认',
            '是否需要学院审核',
            '是否计入综测或志愿时长',
            '资源说明',
          ]}
          submitText="发布并生成 AI 推荐"
        />
      </div>
    </div>
  );
}

function CollegeReview({ matches, setMatches }) {
  const update = (id, status) => {
    setMatches((prev) => prev.map((item) => (item.id === id ? { ...item, auditStatus: status } : item)));
  };

  return (
    <div>
      <PageHeader
        eyebrow="AI 精准匹配 · 学生自主确认"
        title="学院宣传中心新媒体助理招募"
        desc="AI 根据画像匹配候选学生，学生确认授权后进入学院审核，活动完成后成果自动归档至成长档案。"
      >
        <ProcessFlow steps={['AI 推荐', '学生确认', '学院审核', '成果归档']} />
      </PageHeader>
      <div className="mb-5">
        <AiConnectorPanel
          scenario="collegeReview"
          title="AI 审核辅助生成"
          description="用于根据匹配名单、学生确认状态和相关经历生成审核顺序建议。"
          prompt="请基于当前资源的推荐学生名单，给出学院审核顺序和暂缓理由，强调学生自主确认。"
          payload={{
            resource: '学院宣传中心新媒体助理招募',
            matches,
          }}
        />
      </div>
      <div className="grid gap-5">
        {matches.map((item) => (
          <Card key={item.id}>
            <div className="grid gap-4 2xl:grid-cols-[180px_1fr_220px] 2xl:items-center">
              <div className="flex items-center gap-4">
                <MatchScore value={item.match} size="lg" />
                <div>
                  <h2 className="text-lg font-bold text-ink">{item.student}</h2>
                  <p className="mt-1 text-sm text-slate-500">{item.majorClass}</p>
                </div>
              </div>
              <div className="grid gap-3 lg:grid-cols-2">
                <AiInsight title="AI 推荐理由">{item.reason}</AiInsight>
                <div className="rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  <div className="font-semibold text-ink">相关经历</div>
                  <div className="mt-1">{item.experience}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge tone={item.studentStatus === '已确认' ? 'green' : 'amber'}>{item.studentStatus}</StatusBadge>
                    <StatusBadge tone={item.auditStatus === '通过' ? 'green' : item.auditStatus === '暂缓' ? 'amber' : 'blue'}>
                      {item.auditStatus}
                    </StatusBadge>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 2xl:justify-end">
                <PrimaryButton icon={Check} onClick={() => update(item.id, '通过')}>通过</PrimaryButton>
                <SecondaryButton onClick={() => update(item.id, '暂缓')}>暂缓</SecondaryButton>
                <SecondaryButton icon={UserRound}>查看画像</SecondaryButton>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CollegeCare() {
  return (
    <div>
      <PageHeader
        eyebrow="调研与就业分析"
        title="压力趋势与就业意向分析"
        desc="文案仅用于压力趋势、关怀提醒和状态波动分析，建议辅导员基于实际情况温和沟通。"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="问卷完成率" value="87%" icon={ClipboardCheck} />
        <StatCard label="关怀提醒" value="126 人" icon={HeartHandshake} tone="amber" />
        <StatCard label="就业意向覆盖" value="5 类" icon={PieChart} tone="blue" />
        <StatCard label="建议主题活动" value="3 场" icon={Lightbulb} tone="green" />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <ChartCard title="班级与年级压力趋势" desc="仅展示趋势，不做诊断结论">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendByGrade}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="pressure" name="压力趋势" stroke="#38BDF8" strokeWidth={3} />
                <Line type="monotone" dataKey="employment" name="就业焦虑趋势" stroke="#15B8A6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="就业意向分布" desc="用于就业指导与资源对接">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={intentDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" name="人数占比" fill="#15B8A6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <AiInsight title="AI 建议开展的主题班会">
          建议围绕“暑期节奏管理”“就业方向探索”“项目经历表达”开展主题班会，并对状态波动较大的学生进行进一步人工关注。
        </AiInsight>
        <ComplianceBlock items={complianceNotes.slice(1, 5)} />
      </div>
    </div>
  );
}

function EnterprisePages({ activePage, rows, setRows }) {
  if (activePage === 'jobs') return <EnterpriseJobs />;
  if (activePage === 'recommend') return <EnterpriseRecommend rows={rows} setRows={setRows} />;
  return <EnterpriseHome />;
}

function EnterpriseHome() {
  return (
    <div>
      <PageHeader
        eyebrow="企业招聘工作台"
        title="岗位与邀约进度"
        desc="企业仅在学生授权后查看完整简历；未授权时仅展示脱敏画像、技能标签和求职意向。"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="已发布岗位" value="5 个" icon={Briefcase} />
        <StatCard label="AI 推荐学生" value="42 人" icon={Target} tone="blue" />
        <StatCard label="待邀约学生" value="18 人" icon={Send} tone="amber" />
        <StatCard label="合作学院" value="6 个" icon={Building2} tone="green" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ChartCard title="面试进度" desc="邀约、接受、面试、录用反馈">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: '已邀约', value: 18 },
                { name: '已接受', value: 11 },
                { name: '面试中', value: 7 },
                { name: '反馈完成', value: 4 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" name="人数" fill="#38BDF8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <Card>
          <h2 className="text-lg font-bold text-ink">近期岗位</h2>
          <div className="mt-4 space-y-3">
            {companyJobs.slice(0, 4).map((job) => (
              <div key={job.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-ink">{job.name}</div>
                    <div className="mt-1 text-sm text-slate-500">{job.company} · {job.city}</div>
                  </div>
                  <StatusBadge tone={job.type === '实习' ? 'blue' : 'green'}>{job.type}</StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function EnterpriseJobs() {
  return (
    <div>
      <PageHeader
        eyebrow="岗位发布"
        title="发布实习与校招岗位"
        desc="岗位发布后，AI 将基于学生授权画像生成推荐名单，企业可进行邀约和反馈管理。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="jobPublish"
          title="AI 岗位描述助手"
          description="帮助企业把岗位描述拆成专业、技能、证书、项目经历等结构化匹配条件。"
          prompt="请根据企业岗位发布字段，生成更适合学生画像匹配的岗位描述优化建议。"
          payload={{
            jobs: companyJobs,
            students,
          }}
        />
      </div>
      <FormPanel
        title="岗位信息"
        fields={[
          '岗位名称',
          '岗位类型：实习 / 校招',
          '专业要求',
          '技能要求',
          '证书要求',
          '项目经历要求',
          '工作地点',
          '薪资范围',
          '招聘人数',
          '截止时间',
          '岗位说明',
        ]}
        submitText="发布岗位并生成推荐"
      />
    </div>
  );
}

function EnterpriseRecommend({ rows, setRows }) {
  const invite = (id) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, invite: '已发送邀约' } : row)));
  };
  return (
    <div>
      <PageHeader
        eyebrow="授权优先 · 脱敏展示"
        title="AI 推荐学生与邀约管理"
        desc="学生授权后可查看完整简历；未授权时仅展示脱敏画像，保护学生隐私边界。"
      />
      <div className="mb-5">
        <ComplianceBlock items={['学生授权后可查看完整简历。', '未授权时仅展示脱敏画像。', '企业邀约与录用反馈进入学生成长档案，但需经学生确认。']} />
      </div>
      <div className="mb-5">
        <AiConnectorPanel
          scenario="enterpriseRecommend"
          title="AI 邀约策略生成"
          description="根据授权状态、岗位方向和匹配度生成邀约顺序，未授权学生仅作为脱敏画像参考。"
          prompt="请基于企业推荐学生列表，生成邀约顺序建议，必须体现学生授权后才可查看完整简历。"
          payload={{
            jobs: companyJobs,
            recommendations: rows,
          }}
        />
      </div>
      <div className="grid gap-5 2xl:grid-cols-2">
        {rows.map((row) => (
          <Card key={row.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge tone={row.auth.includes('未授权') ? 'amber' : 'green'}>{row.auth}</StatusBadge>
                  <StatusBadge tone={row.invite.includes('已发送') ? 'green' : 'blue'}>{row.invite}</StatusBadge>
                </div>
                <h2 className="mt-3 text-xl font-bold text-ink">{row.student}</h2>
                <p className="mt-1 text-sm text-slate-500">{row.major} · 求职意向：{row.intent}</p>
              </div>
              <MatchScore value={row.match} size="lg" />
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
              <InfoLine label="技能标签" value={row.skills.join('、')} />
              <InfoLine label="证书" value={row.certificate} />
              <InfoLine label="项目经历" value={row.project} />
              <InfoLine label="实习经历" value={row.internship} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <SecondaryButton icon={FileText}>查看简历</SecondaryButton>
              <PrimaryButton icon={Send} onClick={() => invite(row.id)}>发送面试邀请</PrimaryButton>
              <SecondaryButton>暂不邀约</SecondaryButton>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function OrganizationPages({ activePage, rows, setRows }) {
  if (activePage === 'publish') return <OrganizationPublish />;
  if (activePage === 'recommend') return <OrganizationRecommend rows={rows} setRows={setRows} />;
  return <OrganizationHome />;
}

function OrganizationHome() {
  return (
    <div>
      <PageHeader
        eyebrow="组织活动工作台"
        title="活动发布与报名管理"
        desc="面向学生会、社团、团委和学院组织，发布活动与招募成员，不展示成绩和压力趋势问卷信息。"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="已发布活动" value="18 个" icon={CalendarDays} />
        <StatCard label="报名人数" value="236 人" icon={Users} tone="blue" />
        <StatCard label="待审核人数" value="42 人" icon={ClipboardCheck} tone="amber" />
        <StatCard label="志愿时长累计" value="1,280 小时" icon={HeartHandshake} tone="green" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ChartCard title="活动类型报名趋势" desc="本周招募提醒与报名增长">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { name: '志愿服务', value: 72 },
                { name: '摄影摄像', value: 48 },
                { name: '推文写作', value: 38 },
                { name: '海报设计', value: 31 },
                { name: '活动策划', value: 47 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="value" name="报名人数" stroke="#15B8A6" fill="#A7F3D0" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <Card>
          <h2 className="text-lg font-bold text-ink">进行中活动</h2>
          <div className="mt-4 space-y-3">
            {organizationActivities.map((activity) => (
              <div key={activity.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-ink">{activity.name}</div>
                    <div className="mt-1 text-sm text-slate-500">截止 {activity.deadline} · 需要 {activity.people} 人</div>
                  </div>
                  <StatusBadge tone="blue">{activity.type}</StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function OrganizationPublish() {
  return (
    <div>
      <PageHeader
        eyebrow="活动发布"
        title="发布组织活动与招募需求"
        desc="可发布志愿服务、主持、摄影摄像、推文写作、海报设计、活动策划、竞赛组队、社会实践与迎新活动。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="activityPublish"
          title="AI 活动招募助手"
          description="帮助组织把活动岗位、所需技能和志愿时长规则写清楚，便于后续成员匹配。"
          prompt="请根据组织活动发布字段，生成活动招募说明和技能标签建议，不涉及成绩或问卷信息。"
          payload={{
            activities: organizationActivities,
            recommendations: organizationRecommendations,
          }}
        />
      </div>
      <FormPanel
        title="活动信息"
        fields={[
          '活动名称',
          '活动类型',
          '活动时间',
          '地点',
          '所需人数',
          '所需技能',
          '是否计入志愿时长',
          '是否需要审核',
          '活动说明',
        ]}
        submitText="发布活动并匹配成员"
      />
    </div>
  );
}

function OrganizationRecommend({ rows, setRows }) {
  const admit = (id) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, orgStatus: '已录用', proof: '活动结束后生成' } : row)));
  };
  return (
    <div>
      <PageHeader
        eyebrow="AI 推荐成员"
        title="迎新季摄影摄像志愿岗"
        desc="组织端仅查看学生技能标签、活动经历和确认状态，不查看学生成绩和压力趋势问卷信息。"
      />
      <div className="mb-5">
        <AiConnectorPanel
          scenario="organizationRecommend"
          title="AI 成员录用建议生成"
          description="根据活动需求、技能标签和学生确认状态生成录用建议，不包含成绩和问卷数据。"
          prompt="请根据迎新季摄影摄像志愿岗的推荐成员，生成录用建议和候补安排，不要涉及成绩或问卷信息。"
          payload={{
            activity: '迎新季摄影摄像志愿岗',
            recommendations: rows,
          }}
        />
      </div>
      <div className="grid gap-5 2xl:grid-cols-2">
        {rows.map((row) => (
          <Card key={row.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge tone={row.studentStatus === '已确认' ? 'green' : 'amber'}>{row.studentStatus}</StatusBadge>
                  <StatusBadge tone={row.orgStatus === '已录用' ? 'green' : 'blue'}>{row.orgStatus}</StatusBadge>
                </div>
                <h2 className="mt-3 text-xl font-bold text-ink">{row.student}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{row.reason}</p>
              </div>
              <MatchScore value={row.match} size="lg" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {row.skills.map((skill, index) => (
                <StatusBadge key={skill} tone={tagTones[index % tagTones.length]}>
                  {skill}
                </StatusBadge>
              ))}
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <InfoLine label="签到状态" value={row.checkIn} />
              <InfoLine label="活动证明" value={row.proof} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <PrimaryButton icon={Check} onClick={() => admit(row.id)}>录用</PrimaryButton>
              <SecondaryButton icon={FileText}>查看报名信息</SecondaryButton>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FormPanel({ title, fields, submitText }) {
  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">静态原型表单，点击按钮用于展示发布流程。</p>
        </div>
        <PenLine className="h-5 w-5 text-brand-500" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field, index) => (
          <label key={field} className={field.includes('说明') ? 'md:col-span-2' : ''}>
            <span className="text-sm font-semibold text-slate-700">{field}</span>
            {field.includes('说明') ? (
              <textarea
                className="mt-2 h-28 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                placeholder={`请输入${field}`}
              />
            ) : (
              <input
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                placeholder={index % 3 === 0 ? '示例：学院宣传中心新媒体助理招募' : `请选择或填写${field}`}
              />
            )}
          </label>
        ))}
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <SecondaryButton>保存草稿</SecondaryButton>
        <PrimaryButton icon={Sparkles}>{submitText}</PrimaryButton>
      </div>
    </Card>
  );
}

function ProcessFlow({ steps }) {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {steps.map((step, index) => (
        <div key={step} className="rounded-lg border border-brand-100 bg-white/82 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700">
              {index + 1}
            </div>
            {index < steps.length - 1 && <ArrowRight className="hidden h-4 w-4 text-brand-400 md:block" />}
          </div>
          <div className="mt-3 font-semibold text-ink">{step}</div>
        </div>
      ))}
    </div>
  );
}

function TagList({ tags }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <StatusBadge key={tag} tone={tagTones[index % tagTones.length]}>
          {tag}
        </StatusBadge>
      ))}
    </div>
  );
}

function InfoLine({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2">
      <span className="text-slate-500">{label}：</span>
      <span className="font-semibold text-slate-700">{value}</span>
    </div>
  );
}

function ComplianceBlock({ items }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center gap-2 font-semibold text-ink">
        <LockKeyhole className="h-4 w-4 text-brand-600" />
        合规与边界
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
