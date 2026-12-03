## Lime v1.180.1

Simplified Chinese release notes are the primary version.

### Fixes

- Open the matching conversation when the first message from Home is accepted. A late receipt respects navigation and newer drafts.

### Interface

- Make the Home and conversation composers easier to see. The Home composer places project, plugin, and execution mode controls below the input card.
- Align typography, row spacing, and indentation for projects and conversations in the sidebar.
- Consolidate personalization, media, and execution policy in Settings. Manage MCP servers under Plugins and find notifications and extensions in their parent settings sections.

### Testing and documentation

- Update the desktop E2E guides for Computer Use on installed builds and automated Electron regression tests.
- Report DeepSWE scored trials and batch coverage. Separate Go verifier infrastructure failures from candidate failures, and score eligible candidates once budget cancellation is confirmed.
- Add regression coverage for first-message navigation, drafts, and the sidebar. Update TUI assertions to match current runtime behavior.

[Full changelog](https://github.com/limecloud/lime/compare/v1.180.0...v1.180.1)
