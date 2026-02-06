import { describe, it, expect } from 'vitest';
import { calculateProteinRequirement, PROTEIN_RATIOS } from './protein';

describe('Protein Requirement Calculation', () => {
  describe('Maintenance goal', () => {
    it('calculates sedentary maintenance (0.8 g/kg): 80kg = 64g', () => {
      const result = calculateProteinRequirement({
        weight: 80,
        goal: 'maintenance',
        activityLevel: 'sedentary',
      });
      expect(result.grams).toBe(64);
      expect(result.ratioUsed).toBe(0.8);
      expect(result.range.min).toBe(57.6); // 64 - 10%
      expect(result.range.max).toBe(70.4); // 64 + 10%
    });

    it('calculates active maintenance (1.2 g/kg): 70kg = 84g', () => {
      const result = calculateProteinRequirement({
        weight: 70,
        goal: 'maintenance',
        activityLevel: 'active',
      });
      expect(result.grams).toBe(84);
      expect(result.ratioUsed).toBe(1.2);
    });

    it('calculates athlete maintenance (1.6 g/kg): 80kg = 128g', () => {
      const result = calculateProteinRequirement({
        weight: 80,
        goal: 'maintenance',
        activityLevel: 'athlete',
      });
      expect(result.grams).toBe(128);
      expect(result.ratioUsed).toBe(1.6);
    });
  });

  describe('Muscle gain goal', () => {
    it('calculates athlete muscle gain (2.2 g/kg): 80kg = 176g', () => {
      const result = calculateProteinRequirement({
        weight: 80,
        goal: 'muscle_gain',
        activityLevel: 'athlete',
      });
      expect(result.grams).toBe(176);
      expect(result.ratioUsed).toBe(2.2);
    });

    it('calculates active muscle gain (1.8 g/kg): 75kg = 135g', () => {
      const result = calculateProteinRequirement({
        weight: 75,
        goal: 'muscle_gain',
        activityLevel: 'active',
      });
      expect(result.grams).toBe(135);
      expect(result.ratioUsed).toBe(1.8);
    });

    it('calculates sedentary muscle gain (1.6 g/kg): 60kg = 96g', () => {
      const result = calculateProteinRequirement({
        weight: 60,
        goal: 'muscle_gain',
        activityLevel: 'sedentary',
      });
      expect(result.grams).toBe(96);
      expect(result.ratioUsed).toBe(1.6);
    });
  });

  describe('Fat loss goal', () => {
    it('calculates athlete fat loss (2.4 g/kg): 80kg = 192g', () => {
      const result = calculateProteinRequirement({
        weight: 80,
        goal: 'fat_loss',
        activityLevel: 'athlete',
      });
      expect(result.grams).toBe(192);
      expect(result.ratioUsed).toBe(2.4);
    });

    it('calculates active fat loss (2.0 g/kg): 70kg = 140g', () => {
      const result = calculateProteinRequirement({
        weight: 70,
        goal: 'fat_loss',
        activityLevel: 'active',
      });
      expect(result.grams).toBe(140);
      expect(result.ratioUsed).toBe(2.0);
    });

    it('calculates sedentary fat loss (1.6 g/kg): 100kg = 160g', () => {
      const result = calculateProteinRequirement({
        weight: 100,
        goal: 'fat_loss',
        activityLevel: 'sedentary',
      });
      expect(result.grams).toBe(160);
      expect(result.ratioUsed).toBe(1.6);
    });
  });

  describe('Range calculation', () => {
    it('provides +-10% range: 100kg * 0.8 = 80g, range 72-88', () => {
      const result = calculateProteinRequirement({
        weight: 100,
        goal: 'maintenance',
        activityLevel: 'sedentary',
      });
      expect(result.grams).toBe(80);
      expect(result.range.min).toBe(72);
      expect(result.range.max).toBe(88);
    });
  });

  describe('Evidence source', () => {
    it('includes Morton et al. evidence source', () => {
      const result = calculateProteinRequirement({
        weight: 80,
        goal: 'maintenance',
        activityLevel: 'sedentary',
      });
      expect(result.evidenceSource).toContain('Morton');
    });
  });

  describe('PROTEIN_RATIOS export', () => {
    it('exports correct ratios from Morton et al. 2018', () => {
      expect(PROTEIN_RATIOS).toEqual({
        maintenance: {
          sedentary: 0.8,
          active: 1.2,
          athlete: 1.6,
        },
        muscle_gain: {
          sedentary: 1.6,
          active: 1.8,
          athlete: 2.2,
        },
        fat_loss: {
          sedentary: 1.6,
          active: 2.0,
          athlete: 2.4,
        },
      });
    });
  });

  it('throws on invalid input - negative weight', () => {
    expect(() => {
      calculateProteinRequirement({
        weight: -10,
        goal: 'maintenance',
        activityLevel: 'sedentary',
      });
    }).toThrow();
  });
});
