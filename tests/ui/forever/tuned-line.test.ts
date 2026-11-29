import { describe, expect, it } from 'vitest';
import type { TunePlan } from '../../../src/forever/tune';
import { tunedRotationText } from '../../../src/ui/forever/buildFacts';

const tune = (planAvgKph: number, gainPct: number) => ({ planAvgKph, gainPct }) as TunePlan;

describe('the sentence about the rotation per level', () => {
  it('says its average is not weighted when the levels of the path are weighted by XP', () => {
    expect(tunedRotationText(tune(124.04, 0.3), 'xp', 'jednej rotacji na całej drodze')).toBe('Z rotacją po levelach: 124.0 kills/h, średnia bez wagi levelów (+0.3% względem jednej rotacji na całej drodze, nowe ziarna).');
  });
  it('is the plain sentence for equal weights or no weighting, and signs a loss', () => {
    expect(tunedRotationText(tune(124.04, 0.3), 'equal', 'rotacji buildu')).toBe('Z rotacją po levelach: 124.0 kills/h (+0.3% względem rotacji buildu, nowe ziarna).');
    expect(tunedRotationText(tune(120, -1.5), undefined, 'rotacji buildu')).toBe('Z rotacją po levelach: 120.0 kills/h (-1.5% względem rotacji buildu, nowe ziarna).');
  });
});
