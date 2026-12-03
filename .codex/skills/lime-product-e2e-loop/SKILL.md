---
name: lime-product-e2e-loop
description: Run real Lime user journeys through reproduction, focused fixes, and reruns. Use Computer Use for installed desktop flows and repository fixtures for deterministic regression.
---

# Lime 产品 E2E 闭环

按用户报告的版本、入口和现象复现。已安装 Lime 的回归直接使用 Computer Use 操作该窗口。用户指定 Computer Use 时，界面动作全程沿用该工具。桌面、浏览器和 fixture 的操作入口见 [GUI 验证手册](../../../internal/aiprompts/playwright-e2e.md)。

## 正常会话

1. 已有卡住的会话时，先观察该会话能否从侧栏打开，记录可见正文和运行状态。
2. 从「新聊天」使用当前模型发送一段无私密信息的短消息。验证主区切入对应会话、用户消息可见、回复出现、回合结束且输入框可继续使用。
3. 切走后从「最近」重新打开同一会话，确认标题、消息和回复加载成功。涉及停止时额外验证停止后可继续输入并完成下一轮。
4. 首次出现阻塞时保留界面证据。通过脱敏的已安装进程日志、App Server 请求和同一 Thread/Turn 的状态定位原因，按证据修复。用相同入口复走失败步骤。

## 自动回归与记录

按[质量事实源](../../../internal/aiprompts/quality-workflow.md)选门禁。会话主路径可用 `npm run smoke:agent-runtime-current`，历史读取用 `npm run smoke:agent-session-history-electron-fixture`，GUI 主路径用 `npm run verify:gui-smoke`，公共命令边界用 `npm run test:contracts`。用户要求运行已安装应用时，fixture 成绩单独记录。

长任务把测试版本、入口、复现步骤、可见结果、失败位置和复测结果写入对应 `internal/exec-plans/`。按实际取得的证据汇报安装态交互、真实模型与 Gate B；单凭窗口出现或进程启动只能确认启动。
