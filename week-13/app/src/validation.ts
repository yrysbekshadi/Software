/** Input validation for the Week 12 Smart Campus contract. */
export type ValidatedRequest = { startMinutes:number; durationMinutes:number; endMinutes:number; nowMinutes:number };
export type ValidationResult =
  | {ok:true; value:ValidatedRequest}
  | {ok:false; reasonCode:'invalid_time'|'past_time'|'too_long'; message:string};

export function parseTime(value:unknown):number|null {
  if(typeof value!=='string'||!/^([01]\\d|2[0-3]):[0-5]\\d$/.test(value)) return null;
  const [hours,minutes]=value.split(':').map(Number);
  return hours*60+minutes;
}

/** Applies the first three rules in the required order. */
export function validateRequest(start:unknown,durationMinutes:unknown,now:unknown):ValidationResult {
  const startMinutes=parseTime(start);
  const nowMinutes=parseTime(now);
  const duration=typeof durationMinutes==='number'?durationMinutes:Number(durationMinutes);
  if(startMinutes===null||nowMinutes===null||!Number.isFinite(duration)||!Number.isInteger(duration)||duration<=0||(startMinutes!==null&&startMinutes+duration>1440)) {
    return {ok:false,reasonCode:'invalid_time',message:'Enter a valid start time and a whole duration that ends by 24:00.'};
  }
  if(startMinutes<=nowMinutes) return {ok:false,reasonCode:'past_time',message:'Choose a start time later than now.'};
  if(duration>120) return {
    ok:false,
    reasonCode:'too_long',
    message:`${duration} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the requested time into bookings of 120 minutes or less.`
  };
  return {ok:true,value:{startMinutes,durationMinutes:duration,endMinutes:startMinutes+duration,nowMinutes}};
}
