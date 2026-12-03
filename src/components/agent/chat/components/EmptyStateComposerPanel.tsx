import {
  isRuntimeSubmissionAccepted,
  type RuntimeSubmissionResult,
} from "../hooks/agentSendResult";
import type { ComposerDraftSnapshot } from "@/components/input-kit";
import { ComposerController } from "@/components/input-kit";
import type { ComposerEditorHandle } from "@/components/input-kit";
import React, { useRef, useState } from "react";
import styled from "styled-components";
import { Puzzle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { InputbarAccessModeSelect } from "./Inputbar/components/InputbarAccessModeSelect";
import { InputbarCore } from "./Inputbar/components/InputbarCore";
import { InputbarModeStatusChip } from "./Inputbar/components/InputbarModeStatusChip";
import { ComposerUtilityBar } from "./Inputbar/components/ComposerUtilityBar";
import type { ComposerProject } from "./Inputbar/components/composerUtilityBarTypes";
import { InputbarModelExtra } from "./Inputbar/components/InputbarModelExtra";

import type { MessageImage, MessagePathReference } from "../types";

import { type SkillSelectionProps } from "../skill-selection/skillSelectionBindings";
import type { HomeSurfaceComposerCopy } from "../home/homeSurfaceCopy";
import type { AgentAccessMode } from "../hooks/agentChatStorage";
import type { SelectInputCapabilityHandler } from "../skill-selection/inputCapabilitySelection";

import { type InputbarPluginCapability } from "./Inputbar/pluginInputCapability";
import type { InputbarCoreCopy } from "./Inputbar/components/inputbarCoreCopy";
import type { ModelReasoningEffortLevel } from "@/lib/types/modelRegistry";
import type { BaseComposerSendMetadata } from "@/components/input-kit";
const ConnectedComposerShell = styled.div`
  width: 100%;

  > div:first-child {
    padding: 0;
  }

  [data-testid="inputbar-core-container"] {
    position: relative;
    z-index: 1;
  }

  [data-testid="composer-editor"] {
    min-height: 44px;
    padding-top: 0;
    font-size: 14px;
    line-height: 1.5;
  }

  [data-testid="inputbar-context-bar-slot"] {
    margin: -12px 14px 0;
    padding: 14px 6px 4px;
    min-height: 52px;
    border-radius: 0 0 17px 17px;
    background: var(--lime-composer-context-surface);
  }
`;

interface EmptyStateComposerPanelProps {
  input: string;
  setInput: (value: string) => void;
  controller?: ComposerController;
  onHistoryRecall?: (draft: ComposerDraftSnapshot) => void;
  placeholder: string;
  onSend: (
    inputOverride?: string,
    modeState?: {
      goalEnabled?: boolean;
      planEnabled?: boolean;
      subagentEnabled?: boolean;
    },
    triggerMetadata?: BaseComposerSendMetadata,
  ) => Promise<RuntimeSubmissionResult>;
  onStop?: () => void;
  sendOnPointerDown?: boolean;
  allowEmptySend?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  activeTheme: string;
  providerType: string;
  setProviderType: (type: string) => void;
  model: string;
  setModel: (model: string) => void;
  reasoningEffort?: ModelReasoningEffortLevel | "";
  setReasoningEffort?: (value: ModelReasoningEffortLevel | "") => void;
  accessMode?: AgentAccessMode;
  setAccessMode?: (mode: AgentAccessMode) => void;
  onManageProviders?: () => void;
  skillSelection: SkillSelectionProps;
  onSelectInputCapability?: SelectInputCapabilityHandler;
  projectId?: string | null;
  openedProjects?: ComposerProject[];
  onProjectContextChange?: (projectId: string | null) => void;
  onOpenPluginDirectory?: () => void;
  projectOpen?: boolean;
  onProjectOpenChange?: (open: boolean) => void;
  projectContextModeLabel?: string;
  projectContextBranchLabel?: string;
  sessionId?: string | null;
  copy: HomeSurfaceComposerCopy;
  inputbarCopy: InputbarCoreCopy;
  pluginSuggestions?: readonly InputbarPluginCapability[];
  pluginSuggestionsError?: string | null;
  pluginSuggestionsLoading?: boolean;
  onPluginSuggestionsNeeded?: () => void;
  taskEnabled?: boolean;
  onTaskEnabledChange?: (enabled: boolean) => void;
  objectiveEnabled?: boolean;
  onObjectiveEnabledChange?: (enabled: boolean) => void;
  subagentEnabled: boolean;
  onSubagentEnabledChange?: (enabled: boolean) => void;
  pendingImages: MessageImage[];
  onAddFiles: () => Promise<boolean>;
  onPaste?: (event: ClipboardEvent) => void;
  onDragOver?: (event: React.DragEvent) => void;
  onDrop?: (event: React.DragEvent) => void;
  onRemoveImage?: (index: number) => void;
  pathReferences?: MessagePathReference[];
  onRemovePathReference?: (id: string) => void;
}

export function EmptyStateComposerPanel({
  input,
  setInput,
  controller,
  placeholder,
  onSend,
  onHistoryRecall,
  onStop,
  sendOnPointerDown = false,
  allowEmptySend = false,
  isLoading = false,
  disabled = false,
  activeTheme,
  providerType,
  setProviderType,
  model,
  setModel,
  reasoningEffort,
  setReasoningEffort,
  accessMode,
  setAccessMode,
  onManageProviders,
  skillSelection,
  onSelectInputCapability,
  projectId = null,
  openedProjects = [],
  onProjectContextChange,
  onOpenPluginDirectory,
  projectOpen,
  onProjectOpenChange,
  projectContextModeLabel,
  projectContextBranchLabel,
  sessionId = null,
  copy,
  inputbarCopy,
  pluginSuggestions = [],
  pluginSuggestionsError = null,
  pluginSuggestionsLoading = false,
  onPluginSuggestionsNeeded,
  taskEnabled = false,
  onTaskEnabledChange,
  objectiveEnabled: objectiveEnabledProp,
  onObjectiveEnabledChange,
  subagentEnabled,
  onSubagentEnabledChange,
  pendingImages,
  onAddFiles,
  onPaste,
  onDragOver,
  onDrop,
  onRemoveImage,
  pathReferences = [],
  onRemovePathReference,
}: EmptyStateComposerPanelProps) {
  const { t } = useTranslation("navigation");
  const [fallbackController] = useState(
    () => controller ?? new ComposerController({ text: input }),
  );
  const resolvedController = controller ?? fallbackController;
  const editorRef = useRef<ComposerEditorHandle>(null);
  const [localObjectiveEnabled, setLocalObjectiveEnabled] = useState(false);
  const objectiveEnabled = objectiveEnabledProp ?? localObjectiveEnabled;
  const handleSendDraft = (triggerMetadata?: BaseComposerSendMetadata) => {
    const submittedInput = resolvedController.getDocument().text;
    const result = onSend(
      submittedInput,
      {
        goalEnabled: objectiveEnabled,
        planEnabled: taskEnabled,
        subagentEnabled,
      },
      triggerMetadata,
    );
    if (controller) return;
    void result.then((accepted) => {
      if (isRuntimeSubmissionAccepted(accepted)) setInput("");
    });
  };

  const handleToggleSubagentMode = () => {
    onSubagentEnabledChange?.(!subagentEnabled);
  };

  const handleToggleTaskMode = () => {
    if (!taskEnabled && objectiveEnabled) {
      if (onObjectiveEnabledChange) onObjectiveEnabledChange(false);
      else setLocalObjectiveEnabled(false);
    }
    onTaskEnabledChange?.(!taskEnabled);
  };

  const handleToggleObjectiveMode = () => {
    const nextObjectiveEnabled = !objectiveEnabled;
    if (nextObjectiveEnabled && taskEnabled) onTaskEnabledChange?.(false);
    if (onObjectiveEnabledChange) {
      onObjectiveEnabledChange(nextObjectiveEnabled);
      return;
    }
    setLocalObjectiveEnabled(nextObjectiveEnabled);
  };

  const handleToolAction = (tool: string) => {
    switch (tool) {
      case "attach": {
        const editor = editorRef.current;
        void onAddFiles().then((added) => {
          if (
            added &&
            editorRef.current === editor &&
            editor?.getElement()?.isConnected
          )
            editor.focus();
        });
        return;
      }
      case "task_mode":
        handleToggleTaskMode();
        return;
      case "objective_mode":
        handleToggleObjectiveMode();
        return;
      case "subagent_mode":
        handleToggleSubagentMode();
        return;
      default:
        return;
    }
  };

  const contextCommands = copy.contextCommands;
  const planModeStatusLabel = contextCommands.planMode
    .replace(/模式$/, "")
    .replace(/ mode$/i, "");
  const objectiveStatusLabel = contextCommands.goal;

  const contextualSuggestions = {
    onAddFiles: () => handleToolAction("attach"),
    commands: [
      {
        id: "goal" as const,
        label: contextCommands.goal,
        onSelect: () => {
          if (!objectiveEnabled) handleToolAction("objective_mode");
        },
      },
      {
        id: "plan-mode" as const,
        label: contextCommands.planMode,
        onSelect: () => handleToolAction("task_mode"),
      },
    ],
    projectId,
    skills: skillSelection.skills,
    skillsLoading: skillSelection.isSkillsLoading,
    onSkillSuggestionsNeeded: skillSelection.onSkillSuggestionsNeeded,
    onSelectInputCapability,
    plugins: pluginSuggestions,
    pluginsLoading: pluginSuggestionsLoading,
    pluginsError: pluginSuggestionsError,
    onPluginSuggestionsNeeded,
    onChange: setInput,
  };
  const leftExtra = (
    <>
      <InputbarAccessModeSelect
        accessMode={accessMode}
        setAccessMode={setAccessMode}
      />

      {taskEnabled ? (
        <InputbarModeStatusChip
          label={planModeStatusLabel}
          testId="empty-state-task-mode-status"
          onRemove={() => handleToolAction("task_mode")}
        />
      ) : null}

      {objectiveEnabled ? (
        <InputbarModeStatusChip
          label={objectiveStatusLabel}
          testId="empty-state-objective-status"
          onRemove={() => handleToolAction("objective_mode")}
        />
      ) : null}
    </>
  );
  const trailingMeta = (
    <InputbarModelExtra
      providerType={providerType}
      setProviderType={setProviderType}
      model={model}
      setModel={setModel}
      reasoningEffort={reasoningEffort}
      setReasoningEffort={setReasoningEffort}
      activeTheme={activeTheme}
      onManageProviders={onManageProviders}
    />
  );
  const projectContextBar = (
    <div
      data-testid="inputbar-context-bar-slot"
      className="flex min-w-0 items-center"
    >
      <ComposerUtilityBar
        projectId={projectId}
        openedProjects={openedProjects}
        onProjectChange={onProjectContextChange}
        projectOpen={projectOpen}
        onProjectOpenChange={onProjectOpenChange}
        modeLabel={projectContextModeLabel}
        branchLabel={projectContextBranchLabel}
        compactModeTrigger
        className="w-full"
        projectMenuSide="top"
        projectAccessory={
          onOpenPluginDirectory ? (
            <button
              type="button"
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs hover:bg-[color:var(--lime-surface-hover)]"
              onClick={onOpenPluginDirectory}
            >
              <Puzzle aria-hidden="true" className="h-3.5 w-3.5" />
              {t("navigation.sidebar.items.plugins")}
            </button>
          ) : undefined
        }
        copy={inputbarCopy.projectContext}
      />
    </div>
  );
  return (
    <>
      <ConnectedComposerShell data-testid="inputbar-connected-composer">
        <InputbarCore
          uiCopy={inputbarCopy}
          controller={resolvedController}
          sessionId={sessionId}
          commandPriority="fallback"
          editorRef={editorRef}
          text={input}
          setText={setInput}
          onSend={handleSendDraft}
          onHistoryRecall={onHistoryRecall}
          onStop={onStop}
          isLoading={isLoading}
          disabled={disabled}
          onToolClick={handleToolAction}
          pendingImages={pendingImages}
          onRemoveImage={onRemoveImage}
          onPaste={onPaste}
          onDragOver={onDragOver}
          onDrop={onDrop}
          placeholder={placeholder}
          showDragHandle={false}
          visualVariant="default"
          deferSendOnEnter
          sendOnPointerDown={sendOnPointerDown}
          allowEmptySend={allowEmptySend}
          leftExtra={leftExtra}
          trailingMeta={trailingMeta}
          pathReferences={pathReferences}
          onRemovePathReference={onRemovePathReference}
          showEditorExpandButton={false}
          contextualSuggestions={contextualSuggestions}
        />
        {projectContextBar}
      </ConnectedComposerShell>
    </>
  );
}
