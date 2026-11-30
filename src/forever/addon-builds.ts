// What the addon needs to know about a build whose rotation changes with the level or the pull size (level rules).
import type { BuildVariant } from './builds';
import type { LevelRule } from './level-rules';
import { buildRotation } from './rotation-genes';
import type { SpecStep } from './rotation-spec';
import type { Params } from './types';

export type AddonRule = Pick<LevelRule, 'fromLevel' | 'toLevel' | 'minMobs' | 'maxMobs'> & { steps: SpecStep[] };

/**
 * The rotation changes of a build as the addon reads them: the bounds of each rule that sets a rotation, with its steps,
 * in the build's order (the first matching rule wins, otherwise the build's own steps), or undefined when there are none.
 * A rule that only picks a demon is not a rotation change.
 */
export function addonRules(v: BuildVariant, p: Params): AddonRule[] | undefined {
  const rules = (v.rules ?? []).flatMap(({ genes, pet: _pet, ...bounds }) => (genes ? [{ ...bounds, steps: buildRotation(genes, p).steps }] : []));
  return rules.length ? rules : undefined;
}
