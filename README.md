# 青履云档

校院联动型大学生 AI 成长画像与资源匹配平台静态原型。

项目用于创业路演展示，使用 mock 数据实现登录入口、角色选择、学生端、学院端、企业端、组织端等完整交互流程，不连接真实后端。

## 技术栈

- React + Vite
- Tailwind CSS
- lucide-react
- recharts
- framer-motion
- AI 接入层：mock 演示 + 可配置后端接口

## 启动方式

```bash
npm install
npm run dev
```

如果在 Windows PowerShell 中遇到脚本执行策略限制，可以使用：

```bash
npm.cmd install
npm.cmd run dev
```

## 部署成网页

生成静态网页文件：

```bash
npm run build
```

构建结果在 `dist/` 目录。可以把 `dist/` 上传到 Vercel、Netlify、GitHub Pages、学校服务器或任意静态网站服务器，即可得到可分享的网页链接。

本地预览打包结果：

```bash
npm run preview
```

## 部署到 GitHub Pages

项目已经包含 GitHub Actions 工作流：

```text
.github/workflows/deploy.yml
```

推送到 GitHub 仓库的 `main` 分支后，在仓库设置里启用 Pages，并选择 GitHub Actions 作为部署来源即可。

## AI 接入

项目默认使用 mock AI，不需要密钥，适合静态演示。真实 AI 接入请配置后端接口，不要把 API Key 放进前端代码或 GitHub 仓库。

详细说明见：

```text
docs/AI_INTEGRATION.md
```

## 演示入口

启动后打开终端提示的本地地址，默认进入登录页：

1. 点击“进入路演原型”
2. 在角色选择页选择学生端、学院端、企业端或组织端
3. 通过侧边栏切换各端页面

## 已实现内容

- 登录页与角色选择页
- 学生端：学生首页、成长档案、AI 成长画像、机会推荐、材料生成
- 学院端：数据总览、学生成长管理、画像详情、资源发布、AI 匹配审核、调研与就业分析
- 企业端：企业首页、岗位发布、AI 推荐学生与邀约管理
- 组织端：组织首页、活动发布、AI 推荐成员与报名管理
- 前端状态交互：接受推荐、学院审核通过、发送面试邀约、组织录用
- AI 接入面板：学生画像、机会推荐、材料生成、资源发布、岗位发布、活动发布、审核与推荐页面
- 合规边界文案：学生授权、脱敏画像、压力趋势关怀提醒、AI 辅助决策

## 项目结构

```text
src/
  App.jsx                 页面与交互入口
  components/AiConnectorPanel.jsx  AI 生成面板
  components/ui.jsx       通用布局、卡片、表格、标签、弹窗等组件
  data/mockData.js        学生、资源、岗位、活动、推荐与图表 mock 数据
  services/aiClient.js    AI mock/API 统一请求入口
  index.css               Tailwind 与全局样式
```

## 说明

原型中的学生、学院、组织与企业名称均为模拟数据。压力趋势相关内容仅用于关怀提醒与趋势参考，不作为诊断依据。
