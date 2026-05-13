# 原始设计稿源码（冻结副本）

> ⚠️ **只读参考资料**。这里的文件来自 Claude Design 的交付包，是用户的原始设计稿，**不要修改**。
> 要改 UI，去 [`src/screens/`](../../src/screens/) 和 [`src/components/`](../../src/components/)。

## 文件清单

| 文件 | 大小 | 用途 |
|---|---|---|
| [`chat1.md`](./chat1.md) | 3.4 KB | 设计稿生成时的对话历史 —— 用户原始诉求和决策点都在这里 |
| [`index.html`](./index.html) | 1.8 KB | 原型入口（React + Babel UMD + 浏览器内编译） |
| [`app.jsx`](./app.jsx) | 5.3 KB | 设计稿主入口，列出 21 屏 |
| [`prototype.jsx`](./prototype.jsx) | 5 KB | 17 步可点击主流程跳转配置 |
| [`components.jsx`](./components.jsx) | 18.9 KB | 原版组件库（Icon / Btn / Field / Card / Steps / Money / Modal 等 19 个） |
| [`screens-flow1.jsx`](./screens-flow1.jsx) | 27.5 KB | 屏 1-7（登录 / 注册 / KYC 4 屏 / 选产品） |
| [`screens-flow2.jsx`](./screens-flow2.jsx) | 42.4 KB | 屏 8-15（申请表 / 授权 / 审核 / 提现 / 合同 / 放款） |
| [`screens-dashboard.jsx`](./screens-dashboard.jsx) | 21.8 KB | 屏 16-20（贷后 4 屏 + 结清弹窗） |
| [`screens-system.jsx`](./screens-system.jsx) | 12.4 KB | 屏 21（设计系统总览） |

## 没复制过来的

- **`design-canvas.jsx`**（49 KB）—— 是设计稿的画布工具层（缩放、平移、选屏菜单），跟产品需求无关，故意省略。
- **`tokens.css`** —— 已经在 [`src/tokens.css`](../../src/tokens.css)，零修改直接复用。
- **`uploads/{1,2,3}.png`**（共 6 MB）—— 原始线框图，本机 `C:/Users/90717/design-spec-work/untitled/project/uploads/`。

## 怎么对照实现？

当你改 `src/screens/LoginScreen.tsx` 时，先看 [`screens-flow1.jsx`](./screens-flow1.jsx) 里的 `ScreenLogin` 是怎么写的 —— 原版用 JSX-in-script + inline style，目标实现把它翻译到了 TS + React Router。两者结构应高度一致。

视觉差异（颜色 / 间距 / 圆角 / 字号）以 [`src/tokens.css`](../../src/tokens.css) 为准，跟原版完全一致。
