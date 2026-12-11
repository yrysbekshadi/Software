import {validateRequest} from './validation';
import type {ValidationResult} from './validation';
export type Booking={id:'B1'|'B2';start:number;end:number};
export type ReasonCode='invalid_time'|'past_time'|'too_long'|'room_blocked'|'overlap'|'available';
export type AvailabilityInput={start:unknown;durationMinutes:unknown;roomBlocked:boolean;now:unknown;bookings:readonly Booking[]};
export type AvailabilityResult={isAvailable:boolean;reasonCode:ReasonCode;message:string};
const formatTime=(minutes:number)=>minutes===1440?'24:00':`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;
function validationFailure(result:Extract<ValidationResult,{ok:false}>):AvailabilityResult {
 return {isAvailable:false,reasonCode:result.reasonCode,message:result.message};
}
/** Deterministic decision function; it never mutates bookings. */
export function checkAvailability(input:AvailabilityInput):AvailabilityResult {
 const validated=validateRequest(input.start,input.durationMinutes,input.now);
 if(!validated.ok) return validationFailure(validated);
 if(input.roomBlocked) return {isAvailable:false,reasonCode:'room_blocked',message:'Room A-101 is blocked.'};
 const {startMinutes,endMinutes}=validated.value;
 const overlap=input.bookings.find(booking=>startMinutes<booking.end&&endMinutes>booking.start);
 if(overlap) return {isAvailable:false,reasonCode:'overlap',message:`This request overlaps ${overlap.id} (${formatTime(overlap.start)}–${formatTime(overlap.end)}).`};
 return {isAvailable:true,reasonCode:'available',message:`Room A-101 is available ${formatTime(startMinutes)}–${formatTime(endMinutes)}.`};
}
