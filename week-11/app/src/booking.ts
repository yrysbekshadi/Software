export type BookingInterval = { start: number; end: number };

export type CanBookInput = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: BookingInterval[];
};

export type AvailabilityReason =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

const DAY_MINUTES = 1440;
const MAX_DURATION_MINUTES = 120;

function isValidInterval(interval: BookingInterval): boolean {
  return Number.isFinite(interval.start)
    && Number.isFinite(interval.end)
    && 0 <= interval.start
    && interval.start < interval.end
    && interval.end <= DAY_MINUTES;
}

function overlaps(candidate: BookingInterval, existing: BookingInterval): boolean {
  // Endpoint-touching intervals are allowed: [start, end) semantics.
  return candidate.start < existing.end && candidate.end > existing.start;
}

/**
 * Returns the deterministic reason for a booking decision.
 * The checks use the same order and conditions as the Week 10 canBook function.
 */
export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: CanBookInput): AvailabilityReason {
  const candidate = { start, end };

  if (!Number.isFinite(now) || !isValidInterval(candidate)) return 'invalid_time';
  if (start <= now) return 'past_time';
  if (end - start > MAX_DURATION_MINUTES) return 'too_long';
  if (blocked) return 'room_blocked';
  // Fail closed for malformed booking data, preserving the existing canBook behaviour.
  if (!Array.isArray(bookings) || !bookings.every(isValidInterval)) return 'overlap';
  if (bookings.some((booking) => overlaps(candidate, booking))) return 'overlap';

  return 'available';
}

// The deterministic reason is the single source of truth for both the UI and explanation.
export function canBook(input: CanBookInput): boolean {
  return availabilityReason(input) === 'available';
}
