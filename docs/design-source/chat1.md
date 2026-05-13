# 设计稿交付标准

_Started 2026-05-13 05:46 UTC_

---

## User

生成完整设计稿，能交付给前端进行开发

## Assistant

_[tool: questions_v2]_

我看到了三张完整的贷款App线框图，涵盖了从中介推荐、个人/公司认证、人脸识别、授信、合同签署、提现、贷后还款等完整流程。在开始制作高保真设计稿之前，有几个关键问题需要确认：

## User

Questions answered:
- product_name: 开泰银行
- brand_color: 0
- user_role: 借款人(C端，个人申请)
- scope_priority: 精选核心流程（10-15屏：注册→认证→授信→提现→还款）
- platform: PC端
- style_direction: Decide for me
- fidelity: 可点击Prototype，关键流程能跑通（推荐）
- loan_amount: 三种都展示
- delivery_format: 组件规范说明（颜色/字号/间距/圆角token）

## Assistant

_[tool: update_todos]_

_[tool: copy_starter_component]_

明白！我来做：开泰银行 PC端 借款人(C端) 授信平台，10-15个核心流程屏，可点击Prototype + 设计token交付。视觉方向我会用"稳重专业+现代克制"——白底深绿主色 (#2BB673)，卡片化布局，强调可读性和数据密度。

> 注：开泰银行(KBank)是泰国实际存在的银行品牌；按惯例，我会创建**原创设计**，仅使用"开泰银行"作为占位文字标签，不复刻其真实视觉资产。

开始搭建：

_[tool: read_file]_

_[tool: write_file]_

我开始搭建文件结构。先写设计 tokens 和共享组件。

_[tool: write_file]_

_[tool: write_file]_

Now I'll write the screens. To keep files manageable, I'll split into 3 files.

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: show_html]_

_[tool: done]_

_[tool: update_todos]_

_[tool: fork_verifier_agent]_

已完成 ✅ — 开泰银行 PC 端借款人 (C 端) 授信平台设计稿

## 交付内容

**📐 设计系统 (Design Tokens)** — `tokens.css`
- 完整的 CSS 变量定义：颜色 (主色 9 阶 / 中性色 10 阶 / 语义色 4 种)、字号 (7 级)、间距 (4px 基准 10 档)、圆角 (6 档)、阴影 (4 档)
- 控件规范、字体栈、动效缓动函数

**🧩 React 组件库** — `components.jsx`
- `Btn / Field / TextInput / Select / Checkbox / Radio / Card / Badge / Steps / TopBar / SideNav / Money / Modal / Logo / Icon`
- 全部基于 token，零硬编码

**🖥 21 个高保真屏** (1280×800)
- **入口** — 登录、注册
- **身份认证** — 身份证上传 / 人脸准备 / 人脸验证中 / 认证完成
- **授信申请** — 产品选择 (3 档：闪电贷/业主贷/安居贷) / 资料填写 / 信息授权
- **审核** — 审核中 / 授信通过 / 拒绝
- **提现签约** — 金额选择 / 合同签署 / 放款成功
- **贷后** — 账户概览 / 还款计划表 / 提前结清 (含弹窗) / 还款记录

**🎯 互动原型** — 顶部步骤导航 + 屏内 CTA 自动跳转下一步，整条贷款链路可点击跑通

## 视觉系统
- 主色 `#2BB673`，9 阶绿色 + 中性灰，原创设计 (非银行真实品牌资产)
- 字体栈：PingFang SC / Hiragino Sans GB / Microsoft YaHei
- 数字使用等宽 + tabular-nums

打开 `index.html` 即可浏览，每张屏卡片右上角有 ⋯ 菜单可单独导出 PNG / HTML，便于交付给前端切图参考。

