import test from "node:test";
import assert from "node:assert/strict";
import { decideRequest } from "./logic.js";

const run = (overrides = {}) => decideRequest({ requestId: "EVT-001", seats: 2, capacity: 10, alreadyReserved: 3, existingIds: [], ...overrides });

test("T1 normal request is accepted", () => assert.equal(run().code, "ACCEPTED"));
test("T2 lower seat boundary (1) is accepted", () => assert.equal(run({ seats: 1, capacity: 1, alreadyReserved: 0 }).code, "ACCEPTED"));
test("T3 upper seat boundary (4) is accepted when exactly available", () => assert.equal(run({ seats: 4, capacity: 10, alreadyReserved: 6 }).code, "ACCEPTED"));
test("T4 request beyond remaining capacity is rejected", () => assert.equal(run({ seats: 1, capacity: 10, alreadyReserved: 10 }).code, "EVENT_FULL"));
test("T5 fractional seats are rejected", () => assert.equal(run({ seats: 2.5 }).code, "INVALID_SEATS"));
test("T6 zero seats are rejected", () => assert.equal(run({ seats: 0 }).code, "INVALID_SEATS"));
test("T7 duplicate ID is rejected without regard to letter case", () => assert.equal(run({ requestId: "evt-001", existingIds: ["EVT-001"] }).code, "DUPLICATE_REQUEST"));
test("T8 missing capacity produces a controlled failure", () => assert.equal(run({ capacity: null }).code, "CAPACITY_DATA_ERROR"));
