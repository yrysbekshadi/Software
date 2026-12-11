// Pure business rule: no DOM access and no side effects.
import { validateRequest } from "./validate.js";

export function decideRequest(input) {
  const checked = validateRequest(input);
  if (!checked.ok) return { status: "REJECTED", code: checked.code, message: checked.message };
  const request = checked.value;
  if (request.existingIds.includes(request.normalizedId)) {
    return { status: "REJECTED", code: "DUPLICATE_REQUEST", message: "This request ID has already been used." };
  }
  if (request.alreadyReserved + request.seats > request.capacity) {
    return { status: "REJECTED", code: "EVENT_FULL", message: "Not enough seats remain for this request." };
  }
  return { status: "ACCEPTED", code: "ACCEPTED", message: `Request accepted: ${request.seats} seat(s).`,
    seats: request.seats, remainingAfter: request.capacity - request.alreadyReserved - request.seats };
}
