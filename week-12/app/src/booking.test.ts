import {describe,expect,test} from 'vitest';
import {BOOKINGS} from './booking';
import {checkAvailability} from './availability';
const base={now:'09:00',roomBlocked:false,bookings:BOOKINGS};
describe('Practice 12 shared contract — T1 to T8',()=>{
 test('T1 valid free interval',()=>expect(checkAvailability({...base,start:'11:30',durationMinutes:60})).toMatchObject({isAvailable:true,reasonCode:'available'}));
 test('T2 overlap B1',()=>expect(checkAvailability({...base,start:'10:30',durationMinutes:60})).toMatchObject({isAvailable:false,reasonCode:'overlap'}));
 test('T3 blocked room',()=>expect(checkAvailability({...base,start:'11:30',durationMinutes:60,roomBlocked:true})).toMatchObject({isAvailable:false,reasonCode:'room_blocked'}));
 test('T4 zero duration invalid',()=>expect(checkAvailability({...base,start:'11:30',durationMinutes:0})).toMatchObject({isAvailable:false,reasonCode:'invalid_time'}));
 test('T5 121 minutes too long',()=>expect(checkAvailability({...base,start:'11:30',durationMinutes:121})).toMatchObject({isAvailable:false,reasonCode:'too_long'}));
 test('T6 past start time',()=>expect(checkAvailability({...base,start:'08:00',durationMinutes:30})).toMatchObject({isAvailable:false,reasonCode:'past_time'}));
 test('T7 endpoint touch B2 is available',()=>expect(checkAvailability({...base,start:'13:00',durationMinutes:60})).toMatchObject({isAvailable:true,reasonCode:'available'}));
 test('T8 original bookings remain unchanged',()=>{
  const before=JSON.stringify(BOOKINGS);
  for(const request of [{start:'11:30',durationMinutes:60},{start:'10:30',durationMinutes:60},{start:'11:30',durationMinutes:60,roomBlocked:true},{start:'11:30',durationMinutes:0},{start:'11:30',durationMinutes:121},{start:'08:00',durationMinutes:30},{start:'13:00',durationMinutes:60}]) checkAvailability({...base,...request});
  expect(JSON.stringify(BOOKINGS)).toBe(before);
  expect(BOOKINGS).toEqual([{id:'B1',start:600,end:660},{id:'B2',start:840,end:900}]);
 });
});
describe('edge validation',()=>{
 test('rejects fractional duration',()=>expect(checkAvailability({...base,start:'11:30',durationMinutes:1.5}).reasonCode).toBe('invalid_time'));
 test('rejects end after 24:00',()=>expect(checkAvailability({...base,start:'23:30',durationMinutes:60}).reasonCode).toBe('invalid_time'));
 test('allows exactly 120 minutes',()=>expect(checkAvailability({...base,start:'11:00',durationMinutes:120}).reasonCode).toBe('available'));
 test('invalid_time has priority over past_time',()=>expect(checkAvailability({...base,start:'08:00',durationMinutes:0}).reasonCode).toBe('invalid_time'));
});
