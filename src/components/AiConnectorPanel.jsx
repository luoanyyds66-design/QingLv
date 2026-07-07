import { useMemo, useState } from 'react';
import { AlertTriangle, Bot, CheckCircle2, Loader2, PlugZap, RotateCcw, Sparkles } from 'lucide-react';
import { generateAiResult, getAiRuntimeStatus } from '../services/aiClient.js';
import { Card, StatusBadge } from './ui.jsx';

export function AiConnectorPanel({
  scenario,
  title = 'AI 接入面板',
  description = '默认使用 mock 结果演示；配置接口后可请求真实 AI 服务。',
  prompt,
  payload,
}) {
  const runtime = useMemo(() => getAiRuntimeStatus(), []);
  const [input, setInput] = useState(prompt || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const isApiMode = runtime.mode === 'api';

  const run = async () => {
    setLoading(true);
    setError('');
    try {
      const next = await generateAiResult({
        scenario,
        prompt: input,
        payload,
      });
      setResult(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI 请求失败，请检查接口配置。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-white via-brand-50/60 to-lake-50/70">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500 text-white shadow-glow">
              <Bot className="h-5 w-5" />
            </div>
            <StatusBadge tone={isApiMode ? 'green' : 'amber'}>
              {isApiMode ? '真实接口模式' : 'Mock 演示模式'}
            </StatusBadge>
            <StatusBadge tone="blue">{runtime.provider}</StatusBadge>
          </div>
          <h2 className="mt-4 text-xl font-bold text-ink">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        </div>
        <div className="rounded-lg border border-white/80 bg-white/78 px-3 py-2 text-xs leading-5 text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <PlugZap className="h-3.5 w-3.5 text-brand-600" />
            接入状态
          </div>
          <div className="mt-1 max-w-xs truncate">{isApiMode ? runtime.endpoint : '未配置接口，使用本地 mock'}</div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.95fr]">
        <label>
          <span className="text-sm font-semibold text-slate-700">AI 提示词</span>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="mt-2 h-36 w-full resize-none rounded-lg border border-slate-200 bg-white/85 px-3 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-brand-300"
            placeholder="请输入希望 AI 分析的任务，例如：根据当前画像生成下一阶段成长建议。"
          />
        </label>

        <div className="rounded-lg border border-slate-200 bg-white/85 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Sparkles className="h-4 w-4 text-brand-600" />
            生成结果
          </div>
          {!result && !error && (
            <p className="text-sm leading-6 text-slate-500">
              点击生成后会返回标题、摘要和行动建议。部署到 GitHub Pages 时仍可使用 mock；
              真实 AI 需要配置一个安全的后端接口。
            </p>
          )}
          {error && (
            <div className="flex gap-2 rounded-lg border border-rose-100 bg-rose-50 p-3 text-sm text-rose-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
          {result && (
            <div>
              <div className="flex items-center gap-2 font-semibold text-ink">
                <CheckCircle2 className="h-4 w-4 text-brand-600" />
                {result.title}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{result.summary}</p>
              {result.actions.length > 0 && (
                <div className="mt-3 space-y-2">
                  {result.actions.map((item) => (
                    <div key={item} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          onClick={() => {
            setInput(prompt || '');
            setResult(null);
            setError('');
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
        >
          <RotateCcw className="h-4 w-4" />
          重置
        </button>
        <button
          onClick={run}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? '生成中' : '生成 AI 建议'}
        </button>
      </div>
    </Card>
  );
}
