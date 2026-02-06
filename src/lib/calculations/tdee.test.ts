import { describe, it, expect } from 'vitest';
import { calculateTDEE, ACTIVITY_MULTIPLIERS } from './tdee';

describe('TDEE Calculation', () => {
  it('applies sedentary multiplier (1.2): 1780 * 1.2 = 2136', () => {
    const tdee = calculateTDEE({
      weight: 80,
      height: 180,
      age: 30,
      sex: 'male',
      activityLevel: 'sedentary',
    });
    expect(tdee).toBe(2136);
  });

  it('applies very_active multiplier (1.9): 1780 * 1.9 = 3382', () => {
    const tdee = calculateTDEE({
      weight: 80,
      height: 180,
      age: 30,
      sex: 'male',
      activityLevel: 'very_active',
    });
    expect(tdee).toBe(3382);
  });

  it('applies light multiplier (1.375)', () => {
    const tdee = calculateTDEE({
      weight: 60,
      height: 165,
      age: 25,
      sex: 'female',
      activityLevel: 'light',
    });
    // BMR for this profile is 1345.25, * 1.375 = 1849.71875
    expect(tdee).toBe(1850);
  });

  it('applies moderate multiplier (1.55)', () => {
    const tdee = calculateTDEE({
      weight: 80,
      height: 180,
      age: 30,
      sex: 'male',
      activityLevel: 'moderate',
    });
    // BMR 1780 * 1.55 = 2759
    expect(tdee).toBe(2759);
  });

  it('applies active multiplier (1.725)', () => {
    const tdee = calculateTDEE({
      weight: 80,
      height: 180,
      age: 30,
      sex: 'male',
      activityLevel: 'active',
    });
    // BMR 1780 * 1.725 = 3070.5
    expect(tdee).toBe(3071);
  });

  it('exports ACTIVITY_MULTIPLIERS correctly', () => {
    expect(ACTIVITY_MULTIPLIERS).toEqual({
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    });
  });

  it('throws on invalid activity level', () => {
    expect(() => {
      calculateTDEE({
        weight: 80,
        height: 180,
        age: 30,
        sex: 'male',
        activityLevel: 'invalid' as ActivityLevel,
      });
    }).toThrow();
  });
});
