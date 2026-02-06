import { describe, it, expect } from 'vitest';
import { analyzeBodyFat, formatBodyFatWithError, BODY_FAT_RANGES } from './bodyComposition';

describe('Body Composition Analysis', () => {
  describe('analyzeBodyFat - Male categories', () => {
    it('categorizes male 15% as fitness', () => {
      const analysis = analyzeBodyFat(15, 'male');
      expect(analysis.category).toBe('fitness');
    });

    it('categorizes male 4% as essential', () => {
      const analysis = analyzeBodyFat(4, 'male');
      expect(analysis.category).toBe('essential');
    });

    it('categorizes male 10% as athlete', () => {
      const analysis = analyzeBodyFat(10, 'male');
      expect(analysis.category).toBe('athlete');
    });

    it('categorizes male 20% as average', () => {
      const analysis = analyzeBodyFat(20, 'male');
      expect(analysis.category).toBe('average');
    });

    it('categorizes male 30% as obese', () => {
      const analysis = analyzeBodyFat(30, 'male');
      expect(analysis.category).toBe('obese');
    });
  });

  describe('analyzeBodyFat - Female categories', () => {
    it('categorizes female 25% as average', () => {
      const analysis = analyzeBodyFat(25, 'female');
      expect(analysis.category).toBe('average');
    });

    it('categorizes female 12% as essential', () => {
      const analysis = analyzeBodyFat(12, 'female');
      expect(analysis.category).toBe('essential');
    });

    it('categorizes female 18% as athlete', () => {
      const analysis = analyzeBodyFat(18, 'female');
      expect(analysis.category).toBe('athlete');
    });

    it('categorizes female 22% as fitness', () => {
      const analysis = analyzeBodyFat(22, 'female');
      expect(analysis.category).toBe('fitness');
    });

    it('categorizes female 35% as obese', () => {
      const analysis = analyzeBodyFat(35, 'female');
      expect(analysis.category).toBe('obese');
    });
  });

  describe('analyzeBodyFat - Healthy ranges', () => {
    it('provides healthy range for male 20%: {min: 18, max: 24}', () => {
      const analysis = analyzeBodyFat(20, 'male');
      expect(analysis.healthyRange.min).toBe(18);
      expect(analysis.healthyRange.max).toBe(24);
    });

    it('provides healthy range for female 27%: {min: 25, max: 31}', () => {
      const analysis = analyzeBodyFat(27, 'female');
      expect(analysis.healthyRange.min).toBe(25);
      expect(analysis.healthyRange.max).toBe(31);
    });
  });

  describe('formatBodyFatWithError', () => {
    it('formats 25% with 3% error as "22.0-28.0%"', () => {
      const formatted = formatBodyFatWithError(25, 3);
      expect(formatted).toBe('22.0-28.0%');
    });

    it('formats 2% with 3% error as "0.0-5.0%" (no negative)', () => {
      const formatted = formatBodyFatWithError(2, 3);
      expect(formatted).toBe('0.0-5.0%');
    });

    it('defaults to 3% error when not specified: 20% = "17.0-23.0%"', () => {
      const formatted = formatBodyFatWithError(20);
      expect(formatted).toBe('17.0-23.0%');
    });

    it('formats 15.5% with 2% error as "13.5-17.5%"', () => {
      const formatted = formatBodyFatWithError(15.5, 2);
      expect(formatted).toBe('13.5-17.5%');
    });

    it('handles high values: 40% with 4% error = "36.0-44.0%"', () => {
      const formatted = formatBodyFatWithError(40, 4);
      expect(formatted).toBe('36.0-44.0%');
    });
  });

  describe('BODY_FAT_RANGES export', () => {
    it('exports correct ranges for male from ACE/InBody', () => {
      expect(BODY_FAT_RANGES.male).toEqual({
        essential: { min: 2, max: 5 },
        athlete: { min: 6, max: 13 },
        fitness: { min: 14, max: 17 },
        average: { min: 18, max: 24 },
        obese: { min: 25, max: 100 },
      });
    });

    it('exports correct ranges for female from ACE/InBody', () => {
      expect(BODY_FAT_RANGES.female).toEqual({
        essential: { min: 10, max: 13 },
        athlete: { min: 14, max: 20 },
        fitness: { min: 21, max: 24 },
        average: { min: 25, max: 31 },
        obese: { min: 32, max: 100 },
      });
    });
  });
});
