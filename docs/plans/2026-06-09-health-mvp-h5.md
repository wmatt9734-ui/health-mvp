# 全身心健康管理系统 H5 MVP 实施方案

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将微信小程序原生方案转为 H5 移动端网页，实现全链路开发+部署+验证

**Architecture:** React + Vite + Tailwind CSS 前端，Node.js + Express 后端，JSON 文件存储，ECharts 图表，Railway 部署

**Tech Stack:** React 18, Vite, Tailwind CSS 4, React Router, Express, ECharts, Railway

---

## 技术映射（小程序 → H5）

| 原方案 | H5 方案 |
|--------|---------|
| 微信小程序原生 | React + Vite + Tailwind CSS |
| 微信云开发 | Node.js + Express |
| 云数据库 | JSON 文件存储（同 counselor-booking） |
| 云函数 | Express API 路由 |
| 微信登录 openid | 浏览器指纹 + localStorage 简易用户标识 |
| 小程序 TabBar | React Router + 底部 Tab 组件 |
| 小程序页面 | React 页面组件 |
| 小程序组件 | React 组件 |
| wx.cloud.callFunction | fetch('/api/...') |
| 微信开发者工具真机测试 | 浏览器移动端模拟 + Railway 线上验证 |

## 项目结构

```text
/health-mvp
  /client
    /src
      /pages
        Home.jsx
        Record.jsx
        Summary.jsx
        Care.jsx
        CareDetail.jsx
        History.jsx
        RecordDetail.jsx
        Profile.jsx
        Privacy.jsx
      /components
        Card.jsx
        Tag.jsx
        Empty.jsx
        ScoreSlider.jsx
        RiskNotice.jsx
        LoadingState.jsx
        TabBar.jsx
      /services
        api.js
      /utils
        date.js
        validators.js
        constants.js
      /data
        resources.js
        quotes.js
      App.jsx
      main.jsx
      index.css
    index.html
    vite.config.js
    package.json
  /server
    index.js
    db.js
    /routes
      users.js
      checkins.js
      summaries.js
      resources.js
      profile.js
    /rules
      analysis.js
      riskRules.js
      resourceRules.js
      profileSummary.js
  package.json
```

## 数据库集合（JSON 文件）

1. `users.json` — 用户信息
2. `daily_checkins.json` — 每日打卡记录
3. `daily_summaries.json` — 每日总结
4. `resources.json` — 自我照顾资源
5. `user_resource_actions.json` — 用户资源行为
6. `risk_events.json` — 风险事件

## API 路由

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/user | 获取/创建当前用户 |
| PUT | /api/user/privacy | 同意隐私条款 |
| GET | /api/checkins/today | 获取今日记录 |
| POST | /api/checkins | 创建/更新记录 |
| GET | /api/checkins/recent?days=7 | 获取最近N天记录 |
| GET | /api/checkins/:date | 获取指定日期记录 |
| GET | /api/summaries/today | 获取今日总结 |
| GET | /api/summaries/:date | 获取指定日期总结 |
| GET | /api/resources | 获取资源列表 |
| GET | /api/resources/:id | 获取资源详情 |
| POST | /api/resources/:id/complete | 记录完成行为 |
| GET | /api/profile | 获取个人统计 |

---

## Task 1: 项目骨架 — 后端

**Files:**
- Create: `package.json`
- Create: `server/index.js`
- Create: `server/db.js`

**Step 1: 初始化项目**

```bash
cd /home/z/my-project/health-mvp
npm init -y
```

修改 package.json 添加 scripts 和依赖。

**Step 2: 创建 db.js**

JSON 文件存储工具，提供 read/write/query 方法。

**Step 3: 创建 server/index.js**

Express 服务器，静态文件服务 + API 路由挂载。

**Step 4: 安装依赖并验证启动**

```bash
npm install
npm start
# 验证 http://localhost:3000/api/user 返回用户信息
```

---

## Task 2: 后端 API — 用户与打卡

**Files:**
- Create: `server/routes/users.js`
- Create: `server/routes/checkins.js`

**Step 1: 用户路由**

- GET /api/user — 通过浏览器指纹获取或创建用户
- PUT /api/user/privacy — 更新隐私同意状态

**Step 2: 打卡路由**

- GET /api/checkins/today — 获取今日记录
- POST /api/checkins — 创建/更新记录（同日更新逻辑）
- GET /api/checkins/recent?days=7 — 最近N天
- GET /api/checkins/:date — 指定日期

**Step 3: 验证 API**

```bash
curl http://localhost:3000/api/user
curl -X POST http://localhost:3000/api/checkins -H "Content-Type: application/json" -d '{...}'
```

---

## Task 3: 后端规则模块

**Files:**
- Create: `server/rules/analysis.js`
- Create: `server/rules/riskRules.js`
- Create: `server/rules/resourceRules.js`
- Create: `server/rules/profileSummary.js`

**Step 1: analysis.js**

生成身体观察、情绪观察、近期观察、今日建议。

**Step 2: riskRules.js**

文本关键词风险、情绪高风险评分组合、身体高风险提示词。

**Step 3: resourceRules.js**

根据主情绪、情绪强度、疲劳/睡眠/活动状态推荐资源。

**Step 4: profileSummary.js**

生成个人统计的轻量观察文本。

---

## Task 4: 后端 API — 总结、资源、个人

**Files:**
- Create: `server/routes/summaries.js`
- Create: `server/routes/resources.js`
- Create: `server/routes/profile.js`
- Create: `server/data/resources.js`
- Create: `server/data/quotes.js`

**Step 1: 总结路由**

- GET /api/summaries/today
- GET /api/summaries/:date

逻辑：查缓存 → 无则读 checkins + 近7天 → 执行规则 → 缓存结果

**Step 2: 资源路由**

- GET /api/resources — 分类列表
- GET /api/resources/:id — 详情
- POST /api/resources/:id/complete — 完成行为

**Step 3: 个人路由**

- GET /api/profile — 累计天数、连续天数、7天波动、资源完成次数

**Step 4: 静态数据**

resources.js — 预置 10-15 条自我照顾资源
quotes.js — 预置 20+ 条金句

---

## Task 5: 前端骨架

**Files:**
- Create: `client/` 全部基础文件
- Create: `client/src/App.jsx`
- Create: `client/src/main.jsx`
- Create: `client/src/index.css`
- Create: `client/src/components/TabBar.jsx`
- Create: `client/src/services/api.js`

**Step 1: Vite + React 初始化**

```bash
cd /home/z/my-project/health-mvp
npm create vite@latest client -- --template react
cd client
npm install react-router-dom echarts echarts-for-react
```

**Step 2: 配置 Tailwind CSS**

**Step 3: 路由与 TabBar**

4 个 Tab 页：首页/记录/趋势/我的
5 个非 Tab 页：总结/资源/资源详情/单日详情/隐私

**Step 4: api.js 服务层**

封装所有 API 调用，含浏览器指纹生成。

---

## Task 6: 通用组件

**Files:**
- Create: `client/src/components/Card.jsx`
- Create: `client/src/components/Tag.jsx`
- Create: `client/src/components/Empty.jsx`
- Create: `client/src/components/ScoreSlider.jsx`
- Create: `client/src/components/RiskNotice.jsx`
- Create: `client/src/components/LoadingState.jsx`

每个组件支持 loading/empty/error 三态。

---

## Task 7: 首页 + 记录页

**Files:**
- Create: `client/src/pages/Home.jsx`
- Create: `client/src/pages/Record.jsx`
- Create: `client/src/utils/validators.js`
- Create: `client/src/utils/constants.js`
- Create: `client/src/utils/date.js`

**Step 1: 首页**

展示：今日日期、是否已记录、连续天数、4个入口按钮

**Step 2: 记录页**

身体模块：食欲/睡眠/排便/运动/疲劳 5项滑块 + 不适标签 + 备注
情绪模块：主情绪多选 + 情绪分值 + 事件/身体感受/想法/行为/反思文本

**Step 3: 校验逻辑**

必填项检查、分值范围检查

---

## Task 8: 总结页 + 资源页

**Files:**
- Create: `client/src/pages/Summary.jsx`
- Create: `client/src/pages/Care.jsx`
- Create: `client/src/pages/CareDetail.jsx`

**Step 1: 总结页**

金句、身体观察、7天观察、情绪观察、建议、推荐资源

**Step 2: 资源页**

分类切换 + 资源列表

**Step 3: 资源详情页**

标题/场景/时长/步骤 + "我完成了"按钮

---

## Task 9: 趋势页 + 详情页 + 我的页 + 隐私页

**Files:**
- Create: `client/src/pages/History.jsx`
- Create: `client/src/pages/RecordDetail.jsx`
- Create: `client/src/pages/Profile.jsx`
- Create: `client/src/pages/Privacy.jsx`

**Step 1: 趋势页**

ECharts 身体趋势图 + 情绪趋势图 + 历史记录列表

**Step 2: 单日详情页**

展示某天完整记录 + 总结

**Step 3: 我的页**

累计天数、连续天数、7天波动、资源完成次数、隐私入口

**Step 4: 隐私页**

非医疗说明、数据收集说明、删除说明、高风险建议

---

## Task 10: 联调、部署、验证

**Step 1: 本地全流程联调**

**Step 2: 推送 GitHub**

**Step 3: Railway 部署**

**Step 4: 线上验证全部 API 和页面**

**Step 5: 移动端适配验证**
