import { describe, it, expect } from 'vitest';
import { calculateBMR } from './bmr';

describe('BMR Calculation (Mifflin-St Jeor)', () => {
  it('calculates BMR for 30yo male, 80kg, 180cm', () => {
    const bmr = calculateBMR({
      weight: 80,
      height: 180,
      age: 30,
      sex: 'male',
    });
    expect(bmr).toBe(1780);
  });

  it('calculates BMR for 25yo female, 60kg, 165cm', () => {
    const bmr = calculateBMR({
      weight: 60,
      height: 165,
      age: 25,
      sex: 'female',
    });
    expect(bmr).toBe(1345.25);
  });

  it('throws on invalid input - negative weight', () => {
    expect(() => {
      calculateBMR({
        weight: -10,
        height: 180,
        age: 30,
        sex: 'male',
      });
    }).toThrow();
  });

  it('throws on invalid input - zero age', () => {
    expect(() => {
      calculateBMR({
        weight: 80,
        height: 180,
        age: 0,
        sex: 'male',
      });
    }).toThrow();
  });

  it('throws on invalid input - negative height', () => {
    expect(() => {
      calculateBMR({
        weight: 80,
        height: -180,
        age: 30,
        sex: 'male',
      });
    }).toThrow();
  });
});
