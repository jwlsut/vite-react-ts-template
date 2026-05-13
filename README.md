# vite-react-ts-template

> 一个开箱即用的 Vite + React + TypeScript 前端模板,集成 Tailwind CSS v4、ESLint、Prettier、Vitest、Husky 全套工作流,适合作为新项目的脚手架或练手底座。

## 技术栈

| 类别     | 技术                                                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 构建工具 | [Vite 8](https://vite.dev/)                                                                                                                                               |
| UI 框架  | [React 19](https://react.dev/)                                                                                                                                            |
| 类型系统 | [TypeScript 6](https://www.typescriptlang.org/)                                                                                                                           |
| 样式方案 | [Tailwind CSS v4](https://tailwindcss.com/)(`@tailwindcss/vite` 插件,无 PostCSS)                                                                                          |
| 代码规范 | [ESLint 10 (flat config)](https://eslint.org/) + [Prettier 3](https://prettier.io/) + `prettier-plugin-tailwindcss`                                                       |
| 单元测试 | [Vitest 4](https://vitest.dev/) + [Testing Library](https://testing-library.com/) + jsdom                                                                                 |
| Git Hook | [Husky 9](https://typicode.github.io/husky/) + [lint-staged](https://github.com/lint-staged/lint-staged) + [commitlint](https://commitlint.js.org/)(Conventional Commits) |
| 包管理器 | [pnpm 10](https://pnpm.io/)                                                                                                                                               |
| CI       | GitHub Actions(lint + typecheck + test + build)                                                                                                                           |

## 快速开始

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

## 脚本命令

| 命令                | 用途                              |
| ------------------- | --------------------------------- |
| `pnpm dev`          | 启动开发服务器(HMR)               |
| `pnpm build`        | 生产构建(`tsc -b` + `vite build`) |
| `pnpm preview`      | 预览生产构建产物                  |
| `pnpm lint`         | ESLint 检查                       |
| `pnpm lint:fix`     | ESLint 自动修复                   |
| `pnpm format`       | Prettier 格式化全部文件           |
| `pnpm format:check` | Prettier 仅检查(用于 CI)          |
| `pnpm typecheck`    | TypeScript 类型检查               |
| `pnpm test`         | Vitest watch 模式                 |
| `pnpm test:run`     | Vitest 单次跑(CI 用)              |
| `pnpm test:ui`      | 启动 Vitest UI 面板               |

## 文档

- [`CLAUDE.md`](./CLAUDE.md) — Claude Code 项目入口（新对话首读，含项目背景/路由表/技术约束）
- [`docs/PRD.md`](./docs/PRD.md) — 完整需求文档（21 屏详细规格 + 业务规则 + 设计 token + 组件 API + 验收清单）
- [`docs/design-source/`](./docs/design-source/) — 原始设计稿源码冻结副本（只读参考；改 UI 改 `src/screens/`）

## 目录结构

```
.
├── .github/workflows/ci.yml   # GitHub Actions CI
├── .husky/                    # Git hooks(pre-commit / commit-msg)
├── .vscode/                   # 推荐的编辑器配置
├── public/                    # 静态资源(直接复制到 dist)
├── src/
│   ├── assets/                # 由代码 import 的资源
│   ├── App.tsx
│   ├── App.test.tsx           # 冒烟测试样例
│   ├── index.css              # 仅一行: @import 'tailwindcss';
│   ├── main.tsx
│   └── setupTests.ts          # Testing Library 全局 setup
├── commitlint.config.cjs
├── eslint.config.js           # ESLint flat config
├── .prettierrc.json
├── tsconfig.app.json          # 业务代码 TS 配置
├── tsconfig.node.json         # Vite 配置文件的 TS 配置
└── vite.config.ts             # Vite + Tailwind + Vitest 一站式配置
```

## 开发约定

### Commit 规范

强制 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/v1.0.0/),由 commitlint 在 `commit-msg` 钩子里校验。常见类型:

- `feat:` 新功能
- `fix:` 修 bug
- `chore:` 工程化/杂项
- `docs:` 文档
- `refactor:` 重构
- `test:` 测试
- `style:` 代码风格(不影响行为)
- `perf:` 性能优化
- `ci:` CI 配置

### Pre-commit 自动化

每次 `git commit` 前,`pre-commit` 钩子会用 lint-staged 仅对**暂存的**文件跑:

- `*.{ts,tsx,js,jsx}` → `eslint --fix` + `prettier --write`
- `*.{json,css,md,html,yml,yaml}` → `prettier --write`

修复后自动重新 `git add`,无需手动操作。

### CI 流水线

`.github/workflows/ci.yml` 在 `push` / `pull_request` 到 `main` 分支时触发,依次跑:

1. `pnpm install --frozen-lockfile`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm test:run`
5. `pnpm build`

任一步失败即红灯。

## License

[MIT](./LICENSE) © 2026 jwlsut
