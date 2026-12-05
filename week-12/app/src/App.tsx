import { useState } from 'react';
import { availabilityReason, canBook, type AvailabilityReason } from './booking';
import {
  explainAvailability,
  mockAdapter,
  type ExplanationInput,
  type ExplanationResult,
} from './explain';

// One fictional room and fictional bookings, kept from the Week 10 scope.
type Interval = { start: number; end: number };
type Room = { name: string; bookings: Interval[] };
const ROOM: Room = { name: 'Room A-101', bookings: [{ start: 600, end: 660 }] };

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const simulatedFailureAdapter = async (): Promise<never> => {
  throw new Error('Simulated model/API failure.');
};

export default function App() {
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [decision, setDecision] = useState<{
    isAvailable: boolean;
    reasonCode: AvailabilityReason;
    explanationInput: ExplanationInput;
  } | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  function check() {
    setDecision(null);
    setExplanation(null);
    setError('');

    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }

    const startMinutes = toMinutes(start);
    const endMinutes = endOfDay ? 1440 : toMinutes(end);
    const nowMinutes = toMinutes(now);
    const checkerInput = {
      start: startMinutes,
      end: endMinutes,
      now: nowMinutes,
      blocked,
      bookings: ROOM.bookings,
    };

    const reasonCode = availabilityReason(checkerInput);
    const isAvailable = canBook(checkerInput);
    const explanationInput: ExplanationInput = {
      roomLabel: ROOM.name,
      start,
      end: endOfDay ? '24:00' : end,
      isAvailable,
      reasonCode,
    };

    setDecision({ isAvailable, reasonCode, explanationInput });
  }

  async function explain() {
    if (!decision || isExplaining) return;
    setIsExplaining(true);
    setExplanation(null);
    try {
      const adapter = simulateFailure ? simulatedFailureAdapter : mockAdapter;
      const result = await explainAvailability(decision.explanationInput, adapter, 800);
      // Explanations are display-only: this function never updates the checker decision.
      setExplanation(result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The explanation input is invalid.');
    } finally {
      setIsExplaining(false);
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">SMART CAMPUS</p>
        <h1>Room Availability Checker</h1>
        <p className="intro">Check a fictional room against the booking rules. Explanations never make booking decisions.</p>
      </header>

      <section className="panel" aria-labelledby="request-heading">
        <h2 id="request-heading">Booking request</h2>
        <p className="room-name">Room: <strong>{ROOM.name}</strong></p>
        <div className="form-grid">
          <label>
            Current time
            <input type="time" value={now} onChange={event => setNow(event.target.value)} />
          </label>
          <label>
            Start
            <input type="time" value={start} onChange={event => setStart(event.target.value)} />
          </label>
          <label>
            End
            <input type="time" value={end} disabled={endOfDay} onChange={event => setEnd(event.target.value)} />
          </label>
        </div>
        <div className="toggle-row">
          <label className="toggle-label">
            <input type="checkbox" checked={endOfDay} onChange={event => setEndOfDay(event.target.checked)} />
            Ends at 24:00
          </label>
          <label className="toggle-label">
            <input type="checkbox" checked={blocked} onChange={event => setBlocked(event.target.checked)} />
            Room blocked
          </label>
        </div>
        <button className="primary-button" onClick={check}>Check availability</button>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      {decision && (
        <section className="panel result-panel" aria-live="polite">
          <div className={`status ${decision.isAvailable ? 'available' : 'unavailable'}`}>
            <span className="status-dot" aria-hidden="true" />
            <div>
              <p className="status-label">Deterministic booking status</p>
              <p className="status-value">{decision.isAvailable ? 'Available' : 'Unavailable'}</p>
            </div>
          </div>
          <p className="reason-code">Reason code: <code>{decision.reasonCode}</code></p>

          <div className="explain-controls">
            <button className="secondary-button" onClick={explain} disabled={isExplaining}>
              {isExplaining ? 'Explaining…' : 'Explain availability'}
            </button>
            <label className="toggle-label failure-toggle">
              <input type="checkbox" checked={simulateFailure} onChange={event => setSimulateFailure(event.target.checked)} />
              Simulate API failure
            </label>
          </div>

          {explanation && (
            <div className="explanation-box">
              <p className="generated-label">
                Generated explanation ({explanation.source === 'generated' ? 'mock' : 'fallback'}), not a booking decision
              </p>
              <p className="explanation-text">{explanation.explanation}</p>
            </div>
          )}
        </section>
      )}

      <section className="panel bookings-panel">
        <h2>Existing bookings</h2>
        <ul>
          {ROOM.bookings.length
            ? ROOM.bookings.map((booking, index) => <li key={index}>{fmt(booking.start)}–{fmt(booking.end)}</li>)
            : <li>none</li>}
        </ul>
      </section>
      <footer className="page-footer">The rule checker is authoritative. The explanation is optional and may fall back safely.</footer>
    </main>
  );
}
