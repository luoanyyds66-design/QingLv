import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  ChevronRight,
  Circle,
  Cpu,
  Filter,
  Home,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const toneMap = {
  teal: 'bg-brand-50 text-brand-700 border-brand-100',
  blue: 'bg-lake-50 text-lake-500 border-sky-100',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  rose: 'bg-rose-50 text-rose-700 border-rose-100',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  violet: 'bg-violet-50 text-violet-700 border-violet-100',
};

export function BrandMark({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-lake-400 text-white shadow-glow">
        <Sparkles className="h-5 w-5" />
      </div>
      {!compact && (
        <div>
          <div className="text-lg font-bold text-ink">青履云档</div>
          <div className="text-xs text-slate-500">AI 成长画像与资源匹配</div>
        </div>
      )}
    </div>
  );
}

export function AppShell({
  roleName,
  roleDesc,
  menu,
  activePage,
  setActivePage,
  onBackRoles,
  onLogout,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white/88 px-5 py-5 backdrop-blur xl:block">
          <BrandMark />
          <div className="mt-7 rounded-lg border border-brand-100 bg-gradient-to-br from-brand-50 to-lake-50 p-4">
            <div className="text-sm font-semibold text-brand-700">{roleName}</div>
            <p className="mt-1 text-xs leading-5 text-slate-600">{roleDesc}</p>
          </div>
          <nav className="mt-6 space-y-2">
            {menu.map((item) => {
              const Icon = item.icon || Circle;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition ${
                    active
                      ? 'bg-brand-500 text-white shadow-glow'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  <ChevronRight className={`h-4 w-4 ${active ? 'opacity-90' : 'opacity-35'}`} />
                </button>
              );
            })}
          </nav>
          <div className="absolute bottom-5 left-5 right-5 space-y-2">
            <button
              onClick={onBackRoles}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
            >
              <ArrowLeft className="h-4 w-4" />
              返回角色选择
            </button>
            <button
              onClick={onLogout}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-100 px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-200"
            >
              回到登录页
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <TopBar
            roleName={roleName}
            menu={menu}
            activePage={activePage}
            setActivePage={setActivePage}
            onBackRoles={onBackRoles}
          />
          <motion.div
            key={`${roleName}-${activePage}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function TopBar({ roleName, menu, activePage, setActivePage, onBackRoles }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/82 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 xl:hidden">
          <BrandMark compact />
          <button
            onClick={onBackRoles}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-brand-200 hover:text-brand-700"
            title="返回角色选择"
          >
            <Home className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden xl:block">
          <div className="text-sm text-slate-500">当前工作台</div>
          <div className="text-base font-semibold text-ink">{roleName}</div>
        </div>
        <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto xl:hidden">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm ${
                activePage === item.id
                  ? 'bg-brand-500 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-brand-200 hover:text-brand-700">
            <Bell className="h-4 w-4" />
          </button>
          <div className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 sm:block">
            演示数据
          </div>
        </div>
      </div>
    </header>
  );
}

export function PageHeader({ eyebrow, title, desc, action, children }) {
  return (
    <section className="mb-5 overflow-hidden rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          {eyebrow && (
            <div className="mb-2 inline-flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
          {desc && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{desc}</p>}
        </div>
        {action && <div className="flex flex-wrap gap-2">{action}</div>}
      </div>
      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}

export function StatCard({ label, value, icon: Icon = Sparkles, trend, tone = 'teal' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-slate-500">{label}</div>
          <div className="mt-2 text-2xl font-bold text-ink">{value}</div>
        </div>
        <div className={`grid h-10 w-10 place-items-center rounded-lg border ${toneMap[tone] || toneMap.teal}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {trend && <div className="mt-3 text-xs font-medium text-brand-700">{trend}</div>}
    </motion.div>
  );
}

export function Card({ className = '', children }) {
  return (
    <div className={`card-hover min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-soft ${className}`}>
      {children}
    </div>
  );
}

export function ChartCard({ title, desc, children, action }) {
  return (
    <Card className="min-h-[300px]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
        </div>
        {action}
      </div>
      {children}
    </Card>
  );
}

export function StatusBadge({ children, tone = 'teal' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold ${toneMap[tone] || toneMap.teal}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function ProgressBar({ value, tone = 'teal', label }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
        <span>{label}</span>
        <span className="font-semibold text-slate-700">{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${
            tone === 'blue'
              ? 'bg-lake-400'
              : tone === 'green'
                ? 'bg-emerald-500'
                : tone === 'amber'
                  ? 'bg-amber-400'
                  : 'bg-brand-500'
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function MatchScore({ value, size = 'md' }) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const box = size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';
  const text = size === 'lg' ? 'text-lg' : 'text-sm';
  return (
    <div className={`relative grid ${box} place-items-center`}>
      <svg viewBox="0 0 52 52" className="h-full w-full -rotate-90">
        <circle cx="26" cy="26" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="6" />
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="url(#matchGradient)"
          strokeLinecap="round"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="matchGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#15B8A6" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`absolute font-bold text-ink ${text}`}>{value}%</span>
    </div>
  );
}

export function AiInsight({ title = 'AI 辅助建议', children }) {
  return (
    <div className="rounded-lg border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-lake-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand-700">
        <Cpu className="h-4 w-4" />
        {title}
      </div>
      <div className="text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}

export function Timeline({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.title} className="relative flex gap-4">
          <div className="flex flex-col items-center">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-brand-100">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            {index < items.length - 1 && <div className="h-full w-px bg-slate-200" />}
          </div>
          <div className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-brand-700">{item.date}</span>
              <StatusBadge tone="blue">{item.type}</StatusBadge>
              <StatusBadge tone="green">{item.status}</StatusBadge>
            </div>
            <div className="mt-2 font-semibold text-ink">{item.title}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FilterBar({ filters = ['年级', '专业', '班级', '成长分', '就业方向', '实习状态'], placeholder = '搜索学生、资源或标签' }) {
  return (
    <div className="mb-4 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-slate-500 ring-1 ring-slate-100">
        <Search className="h-4 w-4" />
        <input className="w-full bg-transparent text-sm outline-none" placeholder={placeholder} />
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
          >
            <Filter className="h-3.5 w-3.5" />
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}

export function DataTable({ columns, data }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-semibold">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {data.map((row) => (
              <tr key={row.id || row.name} className="transition hover:bg-brand-50/40">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-4 align-top text-slate-600">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ConfirmModal({ open, title, item, reason, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/35 px-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg rounded-lg border border-white/70 bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink">{title}</h3>
            <p className="text-sm text-slate-500">学生自主确认后进入审核流程</p>
          </div>
        </div>
        <div className="space-y-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <div>
            <span className="font-semibold text-ink">推荐项目：</span>
            {item}
          </div>
          <div>
            <span className="font-semibold text-ink">推荐理由：</span>
            {reason}
          </div>
          <div>
            <span className="font-semibold text-ink">成长沉淀：</span>
            参与后可自动沉淀至成长档案，形成志愿、竞赛或实习记录。
          </div>
          <div>
            <span className="font-semibold text-ink">授权说明：</span>
            是否授权将个人基础信息提交给学院、组织或企业进行审核。
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600"
          >
            确认接受
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function PrimaryButton({ children, icon: Icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600"
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}

export function SecondaryButton({ children, icon: Icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}
