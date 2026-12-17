import {pose,sequence,clamp,ease} from './motion.js';
export class Practice {
 constructor(skill,settings,kind='ready'){
   this.skill=skill;this.settings=settings;this.path=sequence(skill);this.kind=kind;
   this.total=this.path.reduce((n,a)=>n+a.seconds,0);
   this.paused=false;this.misses=0;this.assisted=false;this.accepted=[];this.side=0;this.rate=.5;
   this.boost=0;this.select(0);
 }
 select(index){
   this.index=index;this.time=this.age=this.speed=0;this.lastBeat=-10;this.lastSide=0;this.beats=0;
   this.drive=0;this.commit=0;this.held=false;this.gateAge=0;this.turn=0;this.problem='';this.early=0;
 }
 get seg(){return this.path[this.index]}
 get u(){return clamp(this.time/this.seg.seconds)}
 get action(){return this.seg.action}
 get over(){return this.kind==='done'||this.kind==='miss'}
 get watch(){return this.kind==='watch'}
 get active(){return this.kind==='play'&&!this.paused}
 get manual(){return ['load','cast','settle'].includes(this.action)}
 get railBeat(){
   return this.skill.event===1&&['giant','tap'].includes(this.seg.key)&&['press','lift','returnGrip'].includes(this.action)
 }
 get opens(){
   if(this.manual)return 0;
   if(['run','circle','block','wrap'].includes(this.action))return 0;
   if(this.action==='stick'){
     if(this.skill.twist)return this.skill.event===0?.87:.79;
     return this.skill.turns===2||this.seg.flips===2?.65:.62
   }
   if(this.action==='catch')return .935;
   if(this.railBeat)return this.action==='lift'?.91:.84;
   if(this.action==='shift')return .79;
   if(this.action==='release'&&this.skill.event===1)return .82;
   if(this.action==='release'||this.action==='line'||this.action==='hold')return 1;
   if(this.action==='judge'||this.action==='salute'||this.action==='plant'||this.action==='block')return 1;
   return this.settings.mode==='Continuous'?.7:1
 }
 get available(){return this.active&&!!this.action&&this.u>=this.opens-1e-7&&!this.commit&&!this.held}
 get window(){
   if(this.untimedLesson)return Infinity;
   if(this.action==='catch')return this.settings.mode==='Continuous'?1.25:this.settings.mode==='Timed'?this.settings.window:(this.settings.catchSec||2.5);
   if(this.action==='run'||this.action==='judge'||this.settings.mode==='Guided')return Infinity;
   return this.settings.mode==='Timed'?this.settings.window:this.action==='circle'?1.75:this.action==='salute'?2.6:this.action==='stick'?1.35:1.05
 }
 get progress(){return this.path.slice(0,this.index).reduce((a,b)=>a+b.seconds,0)+this.time}
 get remaining(){return Math.max(0,this.window-this.gateAge)}
 seek(seconds){
   let t=Math.max(0,Math.min(this.total,seconds)),i=0;
   while(i<this.path.length-1&&t>=this.path[i].seconds){t-=this.path[i].seconds;i++}
   this.select(i);this.time=t;this.kind='watch'
 }
 resetInput(){
   this.lastBeat=-10;this.lastSide=0;this.speed=0;this.boost=0;
   if(this.manual&&!this.held)this.time=this.drive=0;
   if(this.held){if(this.manual)this.time=this.drive=0;this.assisted=this.beforeAssist;this.held=false;if(this.action==='block'||this.action==='wrap')this.time=0}
 }
 retry(){
   if(!this.over&&!this.active)return;
   if(this.kind==='done')return;
   const i=this.index;this.kind='play';this.boost=0;this.select(i);
   if(this.action==='judge')this.side=0;
   if(this.action==='block')this.time=0;
   if(this.action==='stick'&&this.from===i)this.time=this.seg.seconds*(this.skill.twist?.88:.57);
 }
 beat(side,assist=false){
   if(!this.available||this.action!=='run'||this.age-this.lastBeat<.085)return false;
   if(assist)side=this.lastSide===1?-1:1;
   if(this.age-this.lastBeat>1.25){this.beats=0;this.lastSide=0}
   if(this.lastSide===side)return false;
   this.beats++;this.lastBeat=this.age;this.lastSide=side;this.assisted||=assist;
   return true
 }
 accept(type,assist=false,side=0){
   if(!this.active||this.action!==type||!this.available||!type)return false;
   if(type==='run')return this.beat(side,assist);
   if(type==='judge'&&Math.abs(side)!==1)return false;
   if(type==='judge')this.side=side;
   if(type==='catch')this.grabAt=this.u;
   if(type==='stick')this.setAt=this.age;
   this.beforeAssist=this.assisted;this.assisted||=assist;
   this.boost=type==='stick'?.72:.32;
   if(type==='stick'||type==='circle'||type==='catch'||this.u<1){this.held=true;return true}
   this.finishGate();return true
 }
 finishGate(){
   const a=this.action;
   this.accepted.push({index:this.index,action:a,age:this.gateAge});
   if(a==='judge'||a==='salute'){this.commit=.001;return}
   this.advance()
 }
 advance(){
   if(this.index===this.path.length-1){this.kind='done';this.commit=0;return}
   this.select(this.index+1)
 }
 tick(dt){
   if(this.paused||this.kind==='ready'||this.over)return;
   if(this.watch){
     const end=this.progress+dt*this.rate;
     this.seek(end);if(end>=this.total-.0001)this.paused=true;
     return
   }
   this.age+=dt;
   if(this.commit){
     this.commit+=dt;
     if(this.commit>=.55)this.advance();
     return
   }
   const a=this.action,seg=this.seg,m=this.settings.mode,pace=m==='Guided'?.43:m==='Timed'?.59:.94;
   if(a==='run'){
      const live=this.age-this.lastBeat<.62&&this.beats>=2;
      this.speed+=Math.max(-dt*2.9,Math.min(dt*2.1,(live?1:0)-this.speed));
      this.time=Math.min(seg.seconds,this.time+dt*this.speed*(this.skill.event===2?.64:.86));
      if(this.u===1&&live)this.finishGate();
      return
   }
   if(this.available)this.gateAge+=dt;
   if(this.remaining<=0&&!this.held){
     this.lastMissed=this.index;this.misses++;this.kind='miss';this.problem=({wrap:'Wrap missed. The twist did not start.',plant:'Both hands were needed for support.',catch:'Tap when the high bar returns between the rings.',block:'The push was late.',release:'The release window closed.',shift:'The grip shift was late.',lift:this.railBeat?'You missed the tap at the bottom.':'You missed the lift.',stick:'The landing window closed.'})[a]||'Time ran out at '+seg.name.toLowerCase()+'.';return
   }
   let rate=pace;
   this.boost=Math.max(0,this.boost-dt);
   if(this.manual&&!this.held){
     // Preview the cast directly under the fingers. Never reach the end by waiting.
     const target=seg.seconds*this.drive*.9;
     this.time+=Math.max(-2*dt,Math.min(2*dt,target-this.time));
     return
   }
   if(a==='catch'&&!this.held&&this.u>=this.opens){
     this.time=seg.seconds*(this.opens+(.982-this.opens)*clamp(Number.isFinite(this.window)?this.gateAge/this.window:0));return
   }
   if(a==='catch'&&!this.held&&this.u>.77)rate*=.68;
   if((this.railBeat||a==='shift'||a==='release')&&this.available)rate*=m==='Continuous'?.83:.48;
   if(a==='circle')rate=seg.seconds/(m==='Continuous'?1.55:2.8);
   if(a==='block'&&!this.held)rate=0;
   if(a==='wrap'&&!this.held&&seg.key!=='leave')rate=0;
   if(a==='stick'&&this.u>=.58)rate*=m==='Continuous'?.72:.48;
   const complex=this.skill.twist||this.skill.turns===2||seg.flips===2;
   if(a==='stick'&&complex&&m!=='Continuous')rate*=.66;
   // A confirmed action gives immediate visual follow-through. Resume slow
   // recognition before the next cue and never accelerate through a twist.
   if(this.held&&a==='stick'){
     const inverted=complex||this.skill.tuck||this.skill.event===2&&seg.key!=='bounce'||seg.key==='dismount';
     const target=inverted?Math.max(.85,Math.min(1.05,seg.seconds*(1-this.opens)/.31)):Math.max(1.18,seg.seconds*(1-this.opens)/.21);
     rate+=Math.max(0,target-rate)*ease((this.age-this.setAt)/.115)
   }
   else if(seg.key==='land')rate=1.18;
   else if(this.held&&a==='circle')rate=Math.max(rate,seg.seconds/.60);
   else if((this.held||this.boost>0)&&rate>0&&!(a==='stick'&&complex)&&!['fly','dismount'].includes(seg.key))rate=Math.max(rate,.92);
   if(this.held&&a==='catch')rate=.38;
   if(this.held&&this.manual)rate=1.02;
   const end=a==='stick'&&!this.held?.96:1;
   const stopAtRail=a==='catch'&&!this.held&&this.u<this.opens;
   this.time=Math.min(seg.seconds*(stopAtRail?this.opens:end),this.time+dt*rate);
   if(this.u>=1&&(this.held||!a)){
     if(this.held)this.finishGate();else this.advance()
   }
 }
 frame(hit=[],shape=0){
    let seg=this.seg,u=this.u;
    let show=this.watch||this.kind==='done',end=this.kind==='done';
    let side=this.side,turn=this.skill.turn&&this.skill.twist!==180?-1:1;
    let judge=seg.key==='finish'?side*turn*90:this.action==='judge'?side*turn*90*ease(this.commit/.55):0;
    if(this.watch&&this.action==='judge')judge=side*turn*90*ease((u-.45)/.55);
    let salute=(seg.key==='finish'||seg.key==='salute')?(end?1:show?ease((u-.62)/.38):ease(this.commit/.45)):0;
    const v=pose(this.skill,seg,u,{...this.settings,shape,judge,salute,hit,reach:this.action==='plant'&&!show?.035:0});
    if(this.action==='catch'&&!this.watch&&!this.commit&&u>.72){
       const away=this.held?1-ease((u-this.grabAt)/Math.max(.001,1-this.grabAt)):1;
       for(const h of v.hands){
          h.closed=away<.18;
          h.p=h.p.map((val,i)=>val+.11*away*(v.eye[i]-val))
       }
    }
    return v
 }
}
