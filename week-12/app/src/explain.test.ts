import { describe, expect, test, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import {
  explainAvailability,
  mockAdapter,
  type ExplanationAdapter,
  type ExplanationInput,
} from './explain';

const baseInput: ExplanationInput = {
  roomLabel: 'Room A-101',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

const makeInput = (overrides: Partial<ExplanationInput> = {}): ExplanationInput => ({
  ...baseInput,
  ...overrides,
});

describe('Explain availability contract', () => {
  test('E1 F2: an available request is explained as available', async () => {
    const bookingInput = {
      start: 660,
      end: 720,
      now: 540,
      blocked: false,
      bookings: [{ start: 600, end: 660 }],
    };
    const reasonCode = availabilityReason(bookingInput);
    const result = await explainAvailability(makeInput({
      isAvailable: canBook(bookingInput),
      reasonCode,
    }), mockAdapter);

    expect(reasonCode).toBe('available');
    expect(result.source).toBe('generated');
    expect(result.explanation.toLowerCase()).toContain('available');
  });

  test('E2 F2: an overlapping request is explained as unavailable', async () => {
    const bookingInput = {
      start: 630,
      end: 690,
      now: 540,
      blocked: false,
      bookings: [{ start: 600, end: 660 }],
    };
    const reasonCode = availabilityReason(bookingInput);
    const result = await explainAvailability(makeInput({
      start: '10:30',
      end: '11:30',
      isAvailable: canBook(bookingInput),
      reasonCode,
    }), mockAdapter);

    expect(reasonCode).toBe('overlap');
    expect(result.source).toBe('generated');
    expect(result.explanation.toLowerCase()).toContain('unavailable');
    expect(result.explanation.toLowerCase()).toContain('overlap');
  });

  test('E3 F2: a blocked room is explained without changing the decision', async () => {
    const bookingInput = {
      start: 660,
      end: 720,
      now: 540,
      blocked: true,
      bookings: [{ start: 600, end: 660 }],
    };
    const reasonCode = availabilityReason(bookingInput);
    const result = await explainAvailability(makeInput({
      isAvailable: canBook(bookingInput),
      reasonCode,
    }), mockAdapter);

    expect(reasonCode).toBe('room_blocked');
    expect(result.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 F3: an invalid time range uses the deterministic invalid_time reason', async () => {
    const bookingInput = {
      start: 750,
      end: 720,
      now: 540,
      blocked: false,
      bookings: [],
    };
    const reasonCode = availabilityReason(bookingInput);
    const result = await explainAvailability(makeInput({
      start: '12:30',
      end: '12:00',
      isAvailable: canBook(bookingInput),
      reasonCode,
    }), mockAdapter);

    expect(reasonCode).toBe('invalid_time');
    expect(result.explanation.toLowerCase()).toContain('invalid');
  });

  test('E5 F3: a past request uses the deterministic past_time reason', async () => {
    const bookingInput = {
      start: 480,
      end: 510,
      now: 540,
      blocked: false,
      bookings: [],
    };
    const reasonCode = availabilityReason(bookingInput);
    const result = await explainAvailability(makeInput({
      start: '08:00',
      end: '08:30',
      isAvailable: canBook(bookingInput),
      reasonCode,
    }), mockAdapter);

    expect(reasonCode).toBe('past_time');
    expect(result.explanation.toLowerCase()).toContain('passed');
  });

  test('E6 F3: an empty room label is rejected before the adapter is called', async () => {
    const adapter = vi.fn<ExplanationAdapter>(mockAdapter);
    await expect(explainAvailability(makeInput({ roomLabel: '   ' }), adapter)).rejects.toThrow(/roomLabel/);
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E7 F3: a 500-character room label is rejected', async () => {
    const adapter = vi.fn<ExplanationAdapter>(mockAdapter);
    await expect(explainAvailability(makeInput({ roomLabel: 'R'.repeat(500) }), adapter)).rejects.toThrow(/roomLabel/);
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const neverAdapter: ExplanationAdapter = () => new Promise<never>(() => undefined);
    const startedAt = Date.now();
    const result = await explainAvailability(baseInput, neverAdapter, 15);

    expect(Date.now() - startedAt).toBeLessThan(250);
    expect(result.source).toBe('fallback');
    expect(result.explanation).toContain('available');
  });

  test('E9 F4: an adapter that throws uses the safe fallback', async () => {
    const failingAdapter: ExplanationAdapter = async () => {
      throw new Error('simulated provider failure');
    };
    const result = await explainAvailability(baseInput, failingAdapter, 100);

    expect(result.source).toBe('fallback');
    expect(result.explanation).toBe('The room is available for the requested time.');
  });

  test('F2: a contradictory adapter answer is discarded in favour of fallback', async () => {
    const contradictoryAdapter: ExplanationAdapter = async () => ({
      explanation: 'The room is unavailable because it is blocked.',
    });
    const result = await explainAvailability(baseInput, contradictoryAdapter);

    expect(result.source).toBe('fallback');
    expect(result.explanation).toContain('available');
  });

  test('F2: an adapter cannot introduce a time that was not requested', async () => {
    const inventedTimeAdapter: ExplanationAdapter = async () => ({
      explanation: 'Room A-101 is available at 14:00.',
    });
    const result = await explainAvailability(baseInput, inventedTimeAdapter);

    expect(result.source).toBe('fallback');
  });

  test('F2: mixed available and unavailable claims are rejected', async () => {
    const contradictoryStatusAdapter: ExplanationAdapter = async () => ({
      explanation: 'The room is available but not available because the request has an overlap.',
    });
    const unavailableInput = makeInput({
      isAvailable: false,
      reasonCode: 'overlap',
      start: '10:30',
      end: '11:30',
    });
    const result = await explainAvailability(unavailableInput, contradictoryStatusAdapter);

    expect(result.source).toBe('fallback');
    expect(result.explanation).toContain('unavailable');
  });

  test('V1 performance: the timeout timer is cleared after a successful adapter response', async () => {
    vi.useFakeTimers();
    try {
      await explainAvailability(baseInput, mockAdapter, 800);
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  test('V2 correctness: availability and reasonCode must agree before adapter invocation', async () => {
    const adapter = vi.fn<ExplanationAdapter>(mockAdapter);
    await expect(explainAvailability(makeInput({
      isAvailable: true,
      reasonCode: 'overlap',
    }), adapter)).rejects.toThrow(/agree with isAvailable/);
    expect(adapter).not.toHaveBeenCalled();
  });
});
