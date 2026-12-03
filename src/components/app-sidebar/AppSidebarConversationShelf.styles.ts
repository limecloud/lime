import styled from "styled-components";

export const ConversationShelf = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 4px 0 12px;
`;

export const ConversationSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 0;
  max-height: none;
  padding: 0;
  overflow: visible;
`;

export const ConversationSectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 25px;
  padding: 0 8px;
  color: var(--sidebar-muted);
`;

export const ConversationSectionActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
  opacity: 0;
  pointer-events: auto;

  ${ConversationSectionHeader}:hover &,
  ${ConversationSectionHeader}:focus-within & {
    opacity: 1;
    pointer-events: auto;
  }
`;

export const ConversationSectionToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  min-height: 25px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  svg {
    order: 1;
    width: 12px;
    height: 12px;
    transform: rotate(-90deg);
  }

  &[aria-expanded="true"] svg {
    opacity: 0;
    transform: none;
  }

  ${ConversationSectionHeader}:hover & svg,
  &:focus-visible svg {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid var(--sidebar-active-foreground);
    outline-offset: 2px;
    border-radius: 4px;
  }
`;

export const ConversationSectionTitle = styled.h2`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  color: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  white-space: nowrap;
`;

export const ConversationActionButton = styled.button`
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--sidebar-muted);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;

  &:hover {
    background: var(--sidebar-hover);
    color: var(--sidebar-foreground);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ConversationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
  min-height: 0;
  overflow: visible;
  padding-right: 0;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--sidebar-border);
    border-radius: 9999px;
  }
`;

export const ConversationListMoreButton = styled.button`
  width: 100%;
  min-height: 30px;
  border: none;
  border-radius: 7px;
  padding: 0 8px;
  background: transparent;
  color: var(--sidebar-muted);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: var(--sidebar-hover);
    color: var(--sidebar-foreground);
  }
`;
