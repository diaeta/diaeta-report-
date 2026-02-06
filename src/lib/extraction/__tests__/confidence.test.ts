import { describe, it, expect } from 'vitest';
import { confidenceConfig } from '../confidence';

describe('Confidence Configuration', () => {
  it('should have entries for all three confidence levels', () => {
    expect(confidenceConfig).toHaveProperty('high');
    expect(confidenceConfig).toHaveProperty('medium');
    expect(confidenceConfig).toHaveProperty('low');
  });

  it('should have color, label, and variant for high confidence', () => {
    expect(confidenceConfig.high).toHaveProperty('color');
    expect(confidenceConfig.high).toHaveProperty('label');
    expect(confidenceConfig.high).toHaveProperty('variant');
    expect(typeof confidenceConfig.high.color).toBe('string');
    expect(typeof confidenceConfig.high.label).toBe('string');
    expect(typeof confidenceConfig.high.variant).toBe('string');
  });

  it('should have color, label, and variant for medium confidence', () => {
    expect(confidenceConfig.medium).toHaveProperty('color');
    expect(confidenceConfig.medium).toHaveProperty('label');
    expect(confidenceConfig.medium).toHaveProperty('variant');
    expect(typeof confidenceConfig.medium.color).toBe('string');
    expect(typeof confidenceConfig.medium.label).toBe('string');
    expect(typeof confidenceConfig.medium.variant).toBe('string');
  });

  it('should have color, label, and variant for low confidence', () => {
    expect(confidenceConfig.low).toHaveProperty('color');
    expect(confidenceConfig.low).toHaveProperty('label');
    expect(confidenceConfig.low).toHaveProperty('variant');
    expect(typeof confidenceConfig.low.color).toBe('string');
    expect(typeof confidenceConfig.low.label).toBe('string');
    expect(typeof confidenceConfig.low.variant).toBe('string');
  });

  it('should use correct variant values', () => {
    expect(confidenceConfig.high.variant).toBe('default');
    expect(confidenceConfig.medium.variant).toBe('secondary');
    expect(confidenceConfig.low.variant).toBe('destructive');
  });
});
