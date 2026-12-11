import {useState} from 'react';
import {BOOKINGS,ROOM_NAME} from './booking';
import {checkAvailability,type AvailabilityResult} from './availability';
import './index.css';
export default function App(){
 const [start,setStart]=useState('11:30');
 const [durationMinutes,setDurationMinutes]=useState('60');
 const [roomBlocked,setRoomBlocked]=useState(false);
 const [now,setNow]=useState('09:00');
 const [result,setResult]=useState<AvailabilityResult|null>(null);
 function handleCheck(){setResult(checkAvailability({start,durationMinutes,roomBlocked,now,bookings:BOOKINGS}));}
 return <main className="page">
  <header className="page-header"><p className="eyebrow">SMART CAMPUS</p><h1>Room Availability Checker</h1><p className="intro">Check a fictional room against the fixed booking schedule.</p></header>
  <section className="panel" aria-labelledby="request-heading"><h2 id="request-heading">Booking request</h2><p className="room-name">Room: <strong>{ROOM_NAME}</strong></p>
   <div className="form-grid">
    <label>Start time<input aria-label="Start time" type="time" value={start} onChange={e=>{setStart(e.target.value);setResult(null);}}/></label>
    <label>Duration (minutes)<input aria-label="Duration in minutes" type="number" min="1" step="1" inputMode="numeric" value={durationMinutes} onChange={e=>{setDurationMinutes(e.target.value);setResult(null);}}/></label>
    <label>Current time<input aria-label="Current time" type="time" value={now} onChange={e=>{setNow(e.target.value);setResult(null);}}/></label>
   </div>
   <label className="toggle-label"><input type="checkbox" checked={roomBlocked} onChange={e=>{setRoomBlocked(e.target.checked);setResult(null);}}/> Room blocked</label>
   <button className="primary-button" onClick={handleCheck}>Check availability</button>
  </section>
  {result&&<section className={`panel result-panel ${result.isAvailable?'available':'unavailable'}`} aria-live="polite"><div className="status-value">{result.isAvailable?'Available':'Unavailable'}</div><p className="reason-code">isAvailable: <code>{String(result.isAvailable)}</code></p><p className="reason-code">reasonCode: <code>{result.reasonCode}</code></p><p className="result-message">{result.message}</p></section>}
  <section className="panel bookings-panel"><h2>Existing bookings</h2><ul>{BOOKINGS.map(booking=><li key={booking.id}><strong>{booking.id}</strong> — {booking.id==='B1'?'10:00–11:00':'14:00–15:00'}</li>)}</ul><p className="small-note">A check displays a decision only. Existing bookings are never changed.</p></section>
  <footer className="page-footer">Fictional demonstration · no account, database or booking persistence.</footer>
 </main>;
}
