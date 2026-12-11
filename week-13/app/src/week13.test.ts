import { expect, test } from 'vitest';
import { BOOKINGS } from './booking';
import { checkAvailability } from './availability';

const base = { now: '09:00', roomBlocked: false, bookings: BOOKINGS };

test('C3: 121 minutes is too_long and explains the limit and next step', () => {
  const result = checkAvailability({ ...base, start: '11:30', durationMinutes: 121 });

  expect(result.isAvailable).toBe(false);
  expect(result.reasonCode).toBe('too_long');
  expect(result.message).toContain('121 minutes');
  expect(result.message).toContain('120 minutes');
  expect(result.message).toContain('Choose 120 minutes or less');
  expect(result.message).toContain('split the requested time into bookings of 120 minutes or less');
});

test('C2: exactly 120 minutes remains available', () => {
  const result = checkAvailability({ ...base, start: '11:30', durationMinutes: 120 });
  expect(result).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});

test('C7: C3 checks do not change the fixed bookings', () => {
  const before = JSON.stringify(BOOKINGS);
  checkAvailability({ ...base, start: '11:30', durationMinutes: 121 });
  expect(JSON.stringify(BOOKINGS)).toBe(before);
  expect(BOOKINGS).toEqual([
    { id: 'B1', start: 600, end: 660 },
    { id: 'B2', start: 840, end: 900 },
  ]);
});
