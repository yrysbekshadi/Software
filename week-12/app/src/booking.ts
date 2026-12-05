import type {Booking} from './availability';
export const ROOM_NAME='Room A-101';
export const BOOKINGS:readonly Booking[]=Object.freeze([
 Object.freeze({id:'B1' as const,start:600,end:660}),
 Object.freeze({id:'B2' as const,start:840,end:900}),
]);
