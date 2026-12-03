---
name: lime-playwright-e2e
description: Validate Lime renderer and Electron fixtures with Playwright or CDP. Use Computer Use for manual testing in the installed desktop window.
---

# Lime GUI 验证

从 [GUI 验证手册](../../../internal/aiprompts/playwright-e2e.md) 确定用户入口，按[质量事实源](../../../internal/aiprompts/quality-workflow.md)选择定向门禁。

- **已安装应用**。用 Computer Use 复用指定 Lime 窗口与当前会话。以可访问树或截图确认控件和每一步的界面变化。记录版本以及已观察到的用户状态。
- **浏览器 renderer**。需要 DOM、布局、控制台或网页投影时用 Playwright，优先复用已有测试页。普通浏览器走 Gate A。
- **可重复的 Electron 回归**。优先运行仓库已有的 Electron fixture。需要复用已开启调试端口的开发窗口时可用 CDP。使用实际调试端点和目标 URL。

GUI 回归要断言用户操作和可见状态，例如发送后进入同一 Thread、回复显示、停止后能继续以及切走后从侧栏重新打开。完整 Gate B 还需 Electron preload/IPC、`app_server_handle_json_lines`、App Server JSON-RPC 和同一 Thread/Turn 的运行时或 read model 证据。当前会话路径用 `thread/start`、`turn/start`、`thread/read`、`turn/interrupt`。细节见 [命令边界](../../../internal/aiprompts/commands.md)。

只记录必要的版本、方法、状态、脱敏标识与复现步骤。模型指令和 live Provider 单独取证。
