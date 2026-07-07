# AI 接入说明

本项目已经预留 AI 接入层：

- `src/services/aiClient.js`：统一 AI 请求入口
- `src/components/AiConnectorPanel.jsx`：页面中的 AI 生成面板
- `.env.example`：本地环境变量示例

## 默认模式

默认使用 mock 模式，不需要任何密钥：

```env
VITE_AI_PROVIDER=mock
VITE_AI_API_ENDPOINT=
```

这种模式适合路演、截图和 GitHub Pages 静态展示。

## 真实 AI 接入方式

前端不要直接保存 AI API Key。任何 `VITE_` 开头的变量都会被打进浏览器包里，不能放密钥。

推荐结构：

```text
浏览器前端 -> 你的后端/云函数 -> AI 服务商接口
```

前端只配置你的安全后端地址：

```env
VITE_AI_PROVIDER=api
VITE_AI_API_ENDPOINT=https://你的域名/api/ai/generate
```

## 后端接口约定

前端会向 `VITE_AI_API_ENDPOINT` 发送 POST 请求：

```json
{
  "scenario": "studentProfile",
  "prompt": "请根据学生画像生成成长建议",
  "payload": {
    "student": {},
    "abilityRadar": []
  }
}
```

后端建议返回：

```json
{
  "title": "下一阶段成长路径",
  "summary": "建议优先补齐证书与项目成果表达。",
  "actions": ["完成证书计划", "整理项目作品", "报名竞赛"]
}
```

## GitHub Pages 与 AI 的关系

GitHub Pages 只能托管静态前端，不能安全保存密钥，也不能运行后端接口。

如果只部署到 GitHub Pages：

- 可以正常展示所有页面
- 可以使用 mock AI 演示
- 不能直接安全调用真实 AI 服务

如果要接入真实 AI：

- 前端仍可部署在 GitHub Pages
- 另行部署一个后端接口到 Vercel、Netlify Functions、Cloudflare Workers、学校服务器或自己的服务器
- 在 GitHub Actions 或托管平台中配置环境变量，不把密钥提交到仓库

## 已接入 AI 面板的页面

- 学生端：AI 成长画像、机会推荐、材料生成
- 学院端：数据总览、资源发布、AI 匹配审核
- 企业端：岗位发布、AI 推荐学生
- 组织端：活动发布、AI 推荐成员
