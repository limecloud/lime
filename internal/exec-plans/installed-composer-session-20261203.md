# 安装态首发会话与输入框

目标为真实安装态发送首条消息后直接进入同一会话，并按用户给出的两张截图显示首页和会话 Composer。

- 版本 1.180.0 Apple Silicon。Computer Use 实测首发后主区留在首页，侧栏出现正在输出。10 秒后模型正常回复，手动打开与切走后重开均成功。
- 写集为首页 Composer、共享输入样式、会话首发导航及相关回归。技能修订已同步 GUI 事实源。
- 用户截图为本次 Desktop 布局证据。首页增加卡片下方的项目、插件与本地/远端模式操作，适配 Lime 品牌。会话沿用现役 Composer owner。
- 验证覆盖同一 App Server Thread 的首发、回复、重开，定向用例及真实 Electron GUI smoke。安装态原包观察与开发候选复测分别记录。

## 实现与验证

- 用户参考图：首页输入卡宽度约 640px，项目、插件、模式位于下方托盘；会话卡约 736px。公开 Codex checkout 为 `0e8c7683c4`，`codex-rs/tui/src/app/session_lifecycle.rs` 是 TUI 会话切换实现。Desktop 布局按用户截图修改 Lime 当前 `EmptyStateComposerPanel` 和共享 `InputbarCore` 样式。
- 正常首发沿用 Electron IPC、App Server 的 `thread/start`、`turn/start` 回执和线程投影。Composer 同步提交文档并清除草稿身份，随后异步提升草稿 scope。导航在原 scope 下可凭同一捕获对象、实际回执与未变化的文档 revision 继续，仍校验 scope、workspace、导航代际和目标会话。
- 预期失败可在首发守卫单测复现。修复后首发/草稿/公共导航定向 80 项、输入布局 27 项通过，renderer 类型检查与生产构建通过。两项更新后的技能通过 `quick_validate.py`。
- 本地 Forge arm64 包使用开发签名。替换 `/Applications/Lime.app` 后核对签名、`app.asar` 及实际 App Server 子进程。安装包 GUI smoke 的三种窗口尺寸均通过。首轮证据在 `.lime/qc/project-gates/standalone-shell-01-20261203022728-4857/shell-01-electron-smoke/`，记录了未配置服务商时输入卡的完整状态。实测 `rem` 受根字号影响后改为 640px，并保留窄屏自适应。安装包 Code Mode 受控回归通过，证据为 `.lime/installed-composer-code-mode.json`。
- 修复包的 Computer Use 尝试在连接窗口前即返回 `Sky Computer Use native pipe startup failed`，重置工具及重启该次启动的辅助进程后仍复现。受控回归与 smoke 的结果单独记录。
- 640px 安装候选的 GUI smoke 在 1536px 和 1280px 窗口实测为 640px，980px 窗口收缩为 578px。真实安装包使用隔离 profile 和受控 external backend 验证首页首发只创建一个 Turn，自动进入会话并显示回复，输入框恢复可编辑，切回首页后可从侧栏打开同一会话。证据为 `.lime/installed-composer-packaged-first-send.json`。
- 2026-12-03 补充用户侧栏参考图。将 2560px Retina 截图按 2× 换算后与 1280px 参考对照。当前侧栏的项目与会话正文统一使用 14px 常规字重，分组标签及展开按钮使用 13px，并按约 31px 行距和 24px 项目内缩进排列。品牌标题保留 16px 层级。
- 侧栏定向测试 78 项、类型检查、`npm run verify:gui-smoke` 和最终安装包独立 smoke 通过。最终安装包复测首页首发及侧栏重开，通过实际渲染确认侧栏标题 13px、项目和会话 14px、20px 行高、30px 行盒及 24px 缩进。证据见 `.lime/installed-sidebar-typography-evidence.json` 和同名布局截图 `.lime/installed-sidebar-typography.png`。另跑的设置导航夹具因已移除的 `ModelFeaturesSection.tsx` 仍出现在文件指纹清单而启动失败。

## v1.180.1 发布

- 基于 `main` 的 `015b8788b` 纳入首发导航、输入卡与侧栏、E2E 技能及 DeepSWE 评分脚本变更。版本同步应用、CLI、Rust workspace 和 Cargo 锁文件。中英文发布说明覆盖相对 `v1.180.0` 的变更。
- 版本一致性、类型检查、合同检查与 196 项定向测试通过。版本更新后的 GUI smoke 日志位于 `.lime/qc/release-v1.180.1/gui-smoke.log`。发布完成以 GitHub Release 流水线和公开资产为准。
