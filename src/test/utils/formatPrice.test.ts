import { describe, it, expect } from 'vitest';
import { formatPrice } from '../../utils/formatPrice';

describe('formatPrice', () => {
  it('formats zero', () => {
    expect(formatPrice(0)).toBe('₦0');
  });

  it('formats a small price', () => {
    expect(formatPrice(500)).toBe('₦500');
  });

  it('formats a price with thousands separator', () => {
    expect(formatPrice(5600)).toBe('₦5,600');
  });

  it('formats a large price', () => {
    expect(formatPrice(30000)).toBe('₦30,000');
  });
});
