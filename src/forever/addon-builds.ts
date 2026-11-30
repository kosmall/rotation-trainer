import { loadVariant } from './builds';

/**
 * The builds the addon can show. It holds one rotation per build, so a build whose rotation changes with the level
 * (level rules) is left out until the addon reads them: it would show the rotation of the first levels at every level.
 */
export function addonBuildIds(ids: readonly string[]): string[] {
  return ids.filter((id) => !loadVariant(id).rules?.length);
}
