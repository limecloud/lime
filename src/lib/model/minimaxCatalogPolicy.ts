export const miniMaxCatalogModelIds = ["MiniMax-M3.1-Flash", "MiniMax-M4", "MiniMax-M3"];

// Apply only to discovered choices. Saved/custom model IDs remain explicit inputs.
export function filterMiniMaxCatalogModels<T extends { id: string }>(
  providerId: string,
  models: T[],
  configuredModelIds: string[] = [],
): T[] {
  if (!["minimax", "minimax-cn"].includes(providerId)) return models;
  return models
    .filter(
      (model) =>
        !/^(?:MiniMax-M\d|abab.*-chat$|MiniMax-Text-01$)/i.test(model.id) ||
        miniMaxCatalogModelIds.includes(model.id) ||
        configuredModelIds.some(
          (id) => id.toLowerCase() === model.id.toLowerCase(),
        ),
    )
    .sort((a, b) => {
      const rank = (id: string) => {
        const index = miniMaxCatalogModelIds.indexOf(id);
        return index < 0 ? miniMaxCatalogModelIds.length : index;
      };
      return rank(a.id) - rank(b.id);
    });
}
