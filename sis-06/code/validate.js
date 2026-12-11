// Input validation is deliberately kept separate from booking decisions.
const ID_PATTERN = /^[^\s,]+$/;

export function validateRequest(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, code: "INVALID_INPUT", message: "Enter a valid request." };
  }
  const requestId = typeof input.requestId === "string" ? input.requestId.trim() : "";
  if (!requestId || requestId.length > 20 || !ID_PATTERN.test(requestId)) {
    return { ok: false, code: "INVALID_REQUEST_ID", message: "Use a 1–20 character request ID without spaces or commas." };
  }
  if (!Number.isInteger(input.seats) || input.seats < 1 || input.seats > 4) {
    return { ok: false, code: "INVALID_SEATS", message: "Choose a whole number from 1 to 4 seats." };
  }
  if (!Number.isInteger(input.capacity) || input.capacity < 0 ||
      !Number.isInteger(input.alreadyReserved) || input.alreadyReserved < 0 ||
      input.alreadyReserved > input.capacity) {
    return { ok: false, code: "CAPACITY_DATA_ERROR", message: "Capacity data is unavailable or inconsistent. Try again later." };
  }
  if (!Array.isArray(input.existingIds) || input.existingIds.some(id => typeof id !== "string")) {
    return { ok: false, code: "CAPACITY_DATA_ERROR", message: "Existing request data is unavailable. Try again later." };
  }
  return { ok: true, value: {
    requestId, normalizedId: requestId.toUpperCase(), seats: input.seats,
    capacity: input.capacity, alreadyReserved: input.alreadyReserved,
    existingIds: input.existingIds.map(id => id.trim().toUpperCase())
  } };
}
