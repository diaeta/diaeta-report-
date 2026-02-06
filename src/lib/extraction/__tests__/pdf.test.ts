import { describe, it, expect } from 'vitest';
import { extractBodyCompositionFromText } from '../pdf';

describe('extractBodyCompositionFromText', () => {
  describe('Standard French format parsing', () => {
    it('should extract age from "27 ans"', () => {
      const text = '3941342 - 27 ans - 163 cm - 73.80 kg - Mesure du 06 fevrier 2026';
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(27);
      expect(result.confidence.age).toBe('high');
    });

    it('should extract height from "163 cm"', () => {
      const text = '3941342 - 27 ans - 163 cm - 73.80 kg - Mesure du 06 fevrier 2026';
      const result = extractBodyCompositionFromText(text);
      expect(result.height).toBe(163);
      expect(result.confidence.height).toBe('high');
    });

    it('should extract weight from "73.80 kg"', () => {
      const text = '3941342 - 27 ans - 163 cm - 73.80 kg - Mesure du 06 fevrier 2026';
      const result = extractBodyCompositionFromText(text);
      expect(result.weight).toBe(73.8);
      expect(result.confidence.weight).toBe('high');
    });

    it('should extract all basic values from standard format', () => {
      const text = '3941342 - 27 ans - 163 cm - 73.80 kg - Mesure du 06 fevrier 2026';
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(27);
      expect(result.height).toBe(163);
      expect(result.weight).toBe(73.8);
    });
  });

  describe('Body fat percentage parsing', () => {
    it('should extract body fat from "32.5%"', () => {
      const text = 'Masse grasse: 32.5%';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(32.5);
      expect(result.confidence.bodyFatPercentage).toBe('high');
    });

    it('should extract body fat from "Masse grasse: 32.5"', () => {
      const text = 'Masse grasse: 32.5';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(32.5);
    });

    it('should extract body fat from "Body fat: 25.0%"', () => {
      const text = 'Body fat: 25.0%';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(25.0);
    });

    it('should extract body fat from "MG: 32.5%"', () => {
      const text = 'MG: 32.5%';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(32.5);
    });
  });

  describe('Muscle mass parsing', () => {
    it('should extract muscle mass from "Masse musculaire: 28.5 kg"', () => {
      const text = 'Masse musculaire: 28.5 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.muscleMass).toBe(28.5);
      expect(result.confidence.muscleMass).toBe('high');
    });

    it('should extract muscle mass from "Muscle mass: 30 kg"', () => {
      const text = 'Muscle mass: 30 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.muscleMass).toBe(30);
    });

    it('should extract muscle mass from "28.5 kg" near muscle keyword', () => {
      const text = 'Masse maigre 28.5 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.muscleMass).toBe(28.5);
    });
  });

  describe('BMR parsing', () => {
    it('should extract BMR from "Metabolisme de base: 1450 kcal"', () => {
      const text = 'Metabolisme de base: 1450 kcal';
      const result = extractBodyCompositionFromText(text);
      expect(result.bmr).toBe(1450);
      expect(result.confidence.bmr).toBe('high');
    });

    it('should extract BMR from "BMR: 1450"', () => {
      const text = 'BMR: 1450';
      const result = extractBodyCompositionFromText(text);
      expect(result.bmr).toBe(1450);
    });

    it('should extract BMR from "1450 kcal" near metabolism keyword', () => {
      const text = 'Métabolisme basal 1450 kcal';
      const result = extractBodyCompositionFromText(text);
      expect(result.bmr).toBe(1450);
    });
  });

  describe('Missing values handling', () => {
    it('should return null for missing BMR', () => {
      const text = '27 ans - 163 cm - 73.80 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.bmr).toBeNull();
      expect(result.confidence.bmr).toBe('low');
    });

    it('should return null for missing body fat', () => {
      const text = '27 ans - 163 cm - 73.80 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBeNull();
      expect(result.confidence.bodyFatPercentage).toBe('low');
    });

    it('should return all nulls for empty text', () => {
      const text = '';
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBeNull();
      expect(result.height).toBeNull();
      expect(result.weight).toBeNull();
      expect(result.bodyFatPercentage).toBeNull();
      expect(result.muscleMass).toBeNull();
      expect(result.bmr).toBeNull();
      expect(result.confidence.age).toBe('low');
      expect(result.confidence.height).toBe('low');
      expect(result.confidence.weight).toBe('low');
      expect(result.confidence.bodyFatPercentage).toBe('low');
      expect(result.confidence.muscleMass).toBe('low');
      expect(result.confidence.bmr).toBe('low');
    });
  });

  describe('Mixed French/English format', () => {
    it('should parse mixed language text', () => {
      const text = 'Body fat: 25.0% Masse musculaire: 30 kg BMR: 1500 kcal';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(25.0);
      expect(result.muscleMass).toBe(30);
      expect(result.bmr).toBe(1500);
    });
  });

  describe('Alternative formats', () => {
    it('should extract age from "Age: 27"', () => {
      const text = 'Age: 27';
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(27);
    });

    it('should extract age from "age 27 ans"', () => {
      const text = 'age 27 ans';
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(27);
    });

    it('should extract height from "Taille: 163"', () => {
      const text = 'Taille: 163';
      const result = extractBodyCompositionFromText(text);
      expect(result.height).toBe(163);
    });

    it('should extract height from "163.0 cm"', () => {
      const text = '163.0 cm';
      const result = extractBodyCompositionFromText(text);
      expect(result.height).toBe(163);
    });

    it('should extract weight from "Poids: 73.8"', () => {
      const text = 'Poids: 73.8';
      const result = extractBodyCompositionFromText(text);
      expect(result.weight).toBe(73.8);
    });
  });

  describe('Real world example', () => {
    it('should extract all values from a typical measurement report', () => {
      const text = `
        RAPPORT DE COMPOSITION CORPORELLE
        Date: 06 fevrier 2026
        ID: 3941342 - 27 ans - 163 cm - 73.80 kg

        Masse grasse: 32.5%
        Masse musculaire: 28.5 kg
        Metabolisme de base: 1450 kcal
      `;
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(27);
      expect(result.height).toBe(163);
      expect(result.weight).toBe(73.8);
      expect(result.bodyFatPercentage).toBe(32.5);
      expect(result.muscleMass).toBe(28.5);
      expect(result.bmr).toBe(1450);
      expect(result.confidence.age).toBe('high');
      expect(result.confidence.height).toBe('high');
      expect(result.confidence.weight).toBe('high');
      expect(result.confidence.bodyFatPercentage).toBe('high');
      expect(result.confidence.muscleMass).toBe('high');
      expect(result.confidence.bmr).toBe('high');
    });
  });

  describe('Real Diaeta PDF format', () => {
    it('should extract BMR with comma thousands separator', () => {
      const text = 'MÉTABOLISME DE BASE\nValeur Calculée 1,421 kcal';
      const result = extractBodyCompositionFromText(text);
      expect(result.bmr).toBe(1421);
      expect(result.confidence.bmr).toBe('high');
    });

    it('should extract body fat with "brute" variant', () => {
      const text = 'Masse grasse brute 30.28 %';
      const result = extractBodyCompositionFromText(text);
      expect(result.bodyFatPercentage).toBe(30.28);
      expect(result.confidence.bodyFatPercentage).toBe('high');
    });

    it('should extract muscle mass from multiline format', () => {
      const text = 'MASSE MUSCULAIRE\nSQUELETTIQUE\nValeur Calculée 22.22 kg';
      const result = extractBodyCompositionFromText(text);
      expect(result.muscleMass).toBe(22.22);
      expect(result.confidence.muscleMass).toBe('high');
    });

    it('should extract weight from Diaeta header format', () => {
      const text = '3937434 - 29 ans - 167 cm - 63.40 kg - Mesure du 02 février 2026';
      const result = extractBodyCompositionFromText(text);
      expect(result.weight).toBe(63.4);
      expect(result.age).toBe(29);
      expect(result.height).toBe(167);
    });

    it('should extract all values from full Diaeta report', () => {
      const text = [
        '3937434 - 29 ans - 167 cm - 63.40 kg - Mesure du 02 février 2026 - 17:56',
        '',
        'MASSE MUSCULAIRE',
        'SQUELETTIQUE',
        'Valeur Calculée 22.22 kg',
        '',
        'Masse grasse brute 30.28 %',
        '',
        'MÉTABOLISME DE BASE',
        'Valeur Calculée 1,421 kcal',
      ].join('\n');
      const result = extractBodyCompositionFromText(text);
      expect(result.age).toBe(29);
      expect(result.height).toBe(167);
      expect(result.weight).toBe(63.4);
      expect(result.bodyFatPercentage).toBe(30.28);
      expect(result.muscleMass).toBe(22.22);
      expect(result.bmr).toBe(1421);
    });
  });
});
