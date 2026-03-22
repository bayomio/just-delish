import { describe, it, expect } from 'vitest';

// Extract the validation logic so we can test it without React
function validateCheckout(form: {
  fullName: string;
  email: string;
  phoneNumber: string;
  deliveryAddress: string;
}) {
  const errs: Record<string, string> = {};
  if (!form.fullName.trim()) errs.fullName = 'Full name is required';
  if (!form.email.trim()) errs.email = 'Email address is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
  if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
  else if (!/^(\+234|0)\d{10}$/.test(form.phoneNumber.replace(/\s/g, ''))) errs.phoneNumber = 'Enter a valid Nigerian phone number';
  if (!form.deliveryAddress.trim()) errs.deliveryAddress = 'Delivery address is required';
  return errs;
}

describe('checkout validation', () => {
  const validForm = {
    fullName: 'Ade Bayo',
    email: 'ade@example.com',
    phoneNumber: '08012345678',
    deliveryAddress: '50 Diya Street, Gbagada, Lagos',
  };

  it('passes with valid data', () => {
    expect(Object.keys(validateCheckout(validForm))).toHaveLength(0);
  });

  it('requires full name', () => {
    const errs = validateCheckout({ ...validForm, fullName: '' });
    expect(errs.fullName).toBeDefined();
  });

  it('requires email', () => {
    const errs = validateCheckout({ ...validForm, email: '' });
    expect(errs.email).toBeDefined();
  });

  it('rejects invalid email', () => {
    const errs = validateCheckout({ ...validForm, email: 'not-an-email' });
    expect(errs.email).toBe('Invalid email address');
  });

  it('requires phone number', () => {
    const errs = validateCheckout({ ...validForm, phoneNumber: '' });
    expect(errs.phoneNumber).toBeDefined();
  });

  it('accepts +234 prefix', () => {
    const errs = validateCheckout({ ...validForm, phoneNumber: '+2348012345678' });
    expect(errs.phoneNumber).toBeUndefined();
  });

  it('accepts 0 prefix', () => {
    const errs = validateCheckout({ ...validForm, phoneNumber: '08012345678' });
    expect(errs.phoneNumber).toBeUndefined();
  });

  it('accepts newer 01 prefixes', () => {
    const errs = validateCheckout({ ...validForm, phoneNumber: '01023456789' });
    expect(errs.phoneNumber).toBeUndefined();
  });

  it('rejects too-short numbers', () => {
    const errs = validateCheckout({ ...validForm, phoneNumber: '0801234' });
    expect(errs.phoneNumber).toBeDefined();
  });

  it('requires delivery address', () => {
    const errs = validateCheckout({ ...validForm, deliveryAddress: '' });
    expect(errs.deliveryAddress).toBeDefined();
  });
});
