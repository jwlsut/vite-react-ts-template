# Claude Code 项目入口

> **本仓库不是空白模板**，尽管名字叫 `vite-react-ts-template`。
> 它承载的是**开泰银行（KBank）个人贷款 PC 端平台**的完整前端实现 —— 22 个路由对应 PRD 里 21 个屏 + 1 个兜底重定向。
> 模板形态在仓库历史的第一个 commit ([`cdda1cb`](https://github.com/jwlsut/vite-react-ts-template/commit/cdda1cb))；当前 main 是贷款平台 demo。

---

## 关键文档（**新对话首读**）

| 文档                                                           | 用途                                                                                                                                                                      |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`docs/PRD.md`](./docs/PRD.md)                                 | **完整需求规格**（10 章节 / 850 行）：21 屏逐屏字段+组件+交互+示例数据 + 业务规则（利率/月供/违约金/KYC/授权）+ 设计 token + 组件 API + 接口数据模型建议 + 验收 checklist |
| [`docs/design-source/`](./docs/design-source/)                 | 原始设计稿源码冻结副本（**只读参考**），9 个文件（设计对话 + index.html + 7 个 JSX）。改 UI 改 `src/screens/` 和 `src/components/`，**不要**改这里                        |
| [`docs/design-source/chat1.md`](./docs/design-source/chat1.md) | 设计稿生成时的对话历史 —— 用户原始诉求 + 决策点都在这                                                                                                                     |
| 设计 PNG 参考图                                                | **本机** `C:/Users/90717/design-spec-work/untitled/project/uploads/{1,2,3}.png` —— 用户的原始线框图（移动端，~6 MB），未入仓                                              |

---

## 技术栈

Vite 8 · React 19 · TypeScript 6 · Tailwind CSS v4 · React Router 7 · Vitest 4 · Husky 9 · pnpm 10

## 项目结构

```
src/
├── App.tsx                  # 22 条 Route
├── routes.ts                # 17 步主流程 FLOW 数组 + nextPath()
├── tokens.css               # 设计 token（来自设计稿原版，零修改复用）
├── index.css                # @import 'tailwindcss' + './tokens.css'
├── components/
│   ├── primitives/          # 15 原子组件（Btn / Field / TextInput / Card / Steps / Money / Modal / Icon ...）
│   ├── layout/              # 5 布局（TopBar / SideNav / FlowLayout / AuthLayout / DashboardLayout）
│   └── face/FaceCircle.tsx
└── screens/                 # 21 屏
    ├── LoginScreen.tsx, RegisterScreen.tsx, DesignSystemScreen.tsx
    ├── kyc/   (4 屏)
    ├── apply/ (6 屏，含 RejectedScreen)
    ├── withdraw/ (3 屏)
    └── my/    (4 屏，SettleScreen 兼任 /my/settle 和 /my/settle/confirm)
```

## 运行

```powershell
pnpm install
pnpm dev          # http://localhost:5173 → 自动跳 /login
pnpm typecheck    # tsc -b --noEmit
pnpm lint         # ESLint 10 flat config
pnpm test:run     # Vitest 一次性
pnpm build        # 生产构建到 dist/
```

## 路由速查表

| 路由                                                                                     | 屏                       |
| ---------------------------------------------------------------------------------------- | ------------------------ |
| `/`                                                                                      | → `/login`（重定向）     |
| `/login`                                                                                 | 登录                     |
| `/register`                                                                              | 注册                     |
| `/kyc/id` `/kyc/face/ready` `/kyc/face/active` `/kyc/done`                               | KYC 4 屏                 |
| `/apply/products` `/apply/form` `/apply/authorize` `/apply/processing` `/apply/approved` | 申请 5 屏                |
| `/apply/rejected`                                                                        | 审核未通过               |
| `/withdraw/amount` `/withdraw/contract` `/withdraw/done`                                 | 提现 3 屏                |
| `/my/overview` `/my/plan` `/my/settle` `/my/history`                                     | 个人中心 4 屏            |
| `/my/settle/confirm`                                                                     | 提前结清（弹窗自动打开） |
| `/system`                                                                                | 设计系统总览             |
| `*`                                                                                      | → `/login`（兜底）       |

主流程 17 步在 [`src/routes.ts`](./src/routes.ts) 的 `FLOW` 数组，从 `/login` 起，每屏的主 CTA 调 `useNavigate()` 跳下一步。

---

## 关键技术约束（修代码时不踩坑）

1. **视觉用 `kt-*` class（定义在 [`src/tokens.css`](./src/tokens.css)）+ inline style** —— 这是设计稿原版的写法，**不要**重写成 Tailwind utility 类。理由：原型大量靠 inline style 精确控制布局，强行 Tailwind 化引入风险且工作量大。
2. **数字 / 金额一律走 `<Money>` 组件**（`src/components/primitives/Money.tsx`），保证 tabular-nums + 货币符 + 双字号。
3. **屏跳转走 `useNavigate()` + 路径硬编码**（不通过 routes.ts 的 nextPath 自动化 —— 因为不是每屏都进主流程）。
4. **跨屏数据不持久化** —— 当前是 demo，每屏内部 `useState`。生产化需补 Zustand 或 React Context。
5. **TypeScript 严格度**：`verbatimModuleSyntax` + `noUnusedLocals` + `noUnusedParameters`。type-only 必须 `import type`。
6. **提交规范**：Conventional Commits 强制（husky `commit-msg` 钩子跑 commitlint）。type 必须是 `feat/fix/chore/docs/refactor/test/style/perf/ci` 之一。
7. **图标系统**：[`src/components/primitives/Icon.tsx`](./src/components/primitives/Icon.tsx) 内联 33 个 SVG，加图标改这一个文件 + `IconName` 联合字面量。
8. **Windows + Husky**：`.gitattributes` 强制 LF（特别是 `.husky/*`），CRLF 化的 hook 在 Windows Git Bash 下会失败。

---

## 测试入口

### 本地

```powershell
pnpm dev   # → 浏览器手动从 /login 一路点 CTA 走到 /my/history
```

### e2e（playwright-mcp）

`.claude/launch.json` 已配好 `pnpm dev` 在 5173 端口。新对话里 playwright-mcp 工具可以直接 navigate 到 `http://localhost:5173/login` 并交互。

测试矩阵建议：

| 类别       | 路径                                                                                |
| ---------- | ----------------------------------------------------------------------------------- |
| 路由烟测   | 22 条全访问，确认渲染不报错                                                         |
| 主流程串接 | `/login` → 17 步 CTA → `/my/history`                                                |
| 交互       | 登录页 Tab 切换 / KycId 双格上传 toggle / 申请表单切模块 / 提现金额变化触发月供重算 |
| 异常路径   | `/apply/rejected`、`/my/settle/confirm` 直接访问                                    |

### 已有单测

[`src/App.test.tsx`](./src/App.test.tsx) 3 个：`/login` 渲染、`/apply/products` 渲染、未匹配路径回退到 `/login`。补单测时遵循 `MemoryRouter + initialEntries` 模式。

---

## 不在仓库里的资产

- **3 张原始线框图 PNG**（共 6 MB）—— 本机 `C:/Users/90717/design-spec-work/untitled/project/uploads/`。**线框图是移动端**，但设计 AI 按用户问卷把范围裁成了 PC + C 端，移动端 / 中介推荐 / 公司认证均不在本期范围（见 PRD §9）。
- **原始 PRD**：`C:/Users/90717/design-spec-work/PRD.md` —— 与 `docs/PRD.md` 同源。**唯一权威版本是 `docs/PRD.md`**（跟代码同分支同 commit）。
- **`design-canvas.jsx`**（49 KB，设计画布工具层）—— 跟产品需求无关，故意没复制进来。

---

## 给 AI 的协作偏好

- **保留原设计的 inline style 风格**，不强行重构（除非用户明确要求）
- 改屏先看 [`docs/design-source/screens-*.jsx`](./docs/design-source/) 里的原版实现作对照
- 改组件 API 前看 [`docs/PRD.md`](./docs/PRD.md) §7 的组件 API 表
- 业务规则（利率/月供/违约金）改之前看 PRD §5 —— 这些规则有法规依据，不要随意改
