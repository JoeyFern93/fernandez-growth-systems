// Flight and run-in use separate, pausable simulation clocks.
const unit=x=>Math.min(1,Math.max(0,x));
const ease=x=>unit(x)**2*(3-2*unit(x));
export const mark=15, leadMark=9;
export const flightSeconds=id=>[1.62,1.74,1.92,2.06,1.84,3.24,1.84,3.24][id];
export const boardSeconds=id=>[1.34,1.48,1.51,1.56,1.62,1.62,2.58,2.58][id];
export function flightAt(clock,id,dir){
 const u=unit(clock/flightSeconds(id)),amount=[0,0,180,360,0,0,0,0][id];
 // Postflight is the same physical path at every practice speed.
 const tucked=id===5||id===7;
 const fold=tucked?ease((u-.12)/.22)*(1-ease((u-.61)/.23)):0;
 const turn=u-(tucked?.065:0)*Math.sin(2*Math.PI*u);
 // Illustrative free-flight clock in seconds. The interaction clock is longer.
 const rise=4.905*.82**2*u*(1-u);
 return {u,spin:amount*dir*ease((u-.04)/.87),fold,turn,rise}
}
// Move into the marker from the speed earned by alternating pumps. A cubic
// with zero terminal velocity never rolls onto the board without the gesture.
export function runIn(t,seconds,initial){
 if(!seconds||t>=seconds)return {z:mark,speed:0};
 const u=unit(t/seconds),span=mark-leadMark,k=Math.min(2.35,Math.max(.8,initial*seconds/span));
 return {z:leadMark+span*(ease(u)+k*u*(1-u)**2),
  speed:span/seconds*(1-u)*(6*u+k*(1-3*u))}
}
// A circle can finish anywhere in the approach window. Match both the
// current speed and the speed at the start of the board animation.
export function joinBoard(z,speed,pace,id){
 const exit=1.35*pace/(.37*boardSeconds(id)),gap=Math.max(0,mark-z);
 const duration=2*gap/(speed+exit);
 return {duration,at(t){
   if(t>=duration)return mark;
   return z+speed*t+.5*(exit-speed)*t*t/duration
 }}
}
