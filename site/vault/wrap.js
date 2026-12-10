// Distances are CSS pixels. The two ends are guides, never extra buttons.
export function wrapGuide(prints,dir,radius,height,easy=false){
 const span=Math.abs(prints[1].x-prints[0].x);
 const middle=(prints[0].x+prints[1].x)*.5;
 const close=Math.min(78,span*.32);
 const bias=easy?close*.17:Math.min(86,span*.155);
 const spacing=easy?span-close:Math.max(26,Math.min(58,span*.27));
 const y=Math.max(22,Math.min(prints[0].y,prints[1].y)-Math.min((easy?1.82:2.65)*radius,.34*height));
 const ends=prints.map(p=>({x:middle+dir*bias+Math.sign(p.x-middle)*spacing/2,y}));
 return {ends,span,middle,dir,radius,easy}
}

// Evaluate a pair together. The outside finger travels farther on a tight wrap.
// Never count a vertical pinch, a drag of one hand, or a parallel diagonal push.
export function wrapCheck(guide,tracks){
 if(tracks.length!==2)return 'pair';
 const [left,right]=tracks.slice().sort((a,b)=>a.sx-b.sx);
 const {dir,radius,span,middle}=guide;
 const start=right.sx-left.sx;
 const dx=right.x-left.x,dy=right.y-left.y;
 if(guide.easy){
   // Measure how much the gap shrank from the actual two start points.
   // A hand can finish higher. No need to touch, align tips or hit the dots.
   if(start<20||dx<-5)return 'cross';
   const rise=Math.max(10,Math.min(16,radius*.30));
   if(tracks.some(t=>t.sy-t.y<rise))return 'up';
   if(start-dx<Math.max(8,Math.min(18,start*.085)))return 'close';
   const drift=dir*((left.x-left.sx)+(right.x-right.sx))*.5;
   if(drift<-Math.max(8,radius*.22))return 'side';
   return 'wrapped'
 }
 if(start<span*.43||dx<0)return 'cross';
 if(tracks.some(t=>t.sy-t.y<radius*.78))return 'up';
 const gap=Math.hypot(dx,dy);
 if(gap>Math.min(start*.60,Math.max(38,Math.min(94,span*.48))))return 'close';
 const finish=(left.x+right.x)/2;
 const shift=dir*(finish-(left.sx+right.sx)/2);
 const need=Math.max(5,Math.min(17,span*.055));
 if(shift<need||dir*(finish-middle)<need*.55)return 'side';
 return 'wrapped'
}

export function drawWrap(ctx,guide,prints,tracks,colors){
 ctx.save();
 ctx.lineCap='round';ctx.lineJoin='round';
 const r=guide.radius;
 for(const [i,p] of prints.entries()){
   const end=guide.ends[i],dx=end.x-p.x,dy=end.y-p.y;
   const distance=Math.hypot(dx,dy),ux=dx/distance,uy=dy/distance;
   const start=Math.min(r*.9,distance*.58);
   const tip=Math.max(start,distance-12);
   ctx.beginPath();ctx.moveTo(p.x+ux*start,p.y+uy*start);
   ctx.lineTo(p.x+ux*tip,p.y+uy*tip);
   ctx.lineWidth=7;ctx.strokeStyle='#092638';ctx.stroke();
   ctx.lineWidth=3;ctx.strokeStyle=colors[i];ctx.stroke();
   ctx.beginPath();ctx.arc(end.x,end.y,9,0,Math.PI*2);
   ctx.fillStyle='#092638';ctx.fill();
   ctx.beginPath();ctx.arc(end.x,end.y,5.5,0,Math.PI*2);
   ctx.fillStyle=colors[i];ctx.fill();
   const t=tracks.find(t=>t.i===i);
   if(t&&Math.hypot(t.x-t.sx,t.y-t.sy)>5){
     ctx.beginPath();ctx.moveTo(t.sx,t.sy);ctx.lineTo(t.x,t.y);
     ctx.globalAlpha=.64;ctx.lineWidth=7;ctx.strokeStyle=colors[i];ctx.stroke();ctx.globalAlpha=1;
     ctx.beginPath();ctx.arc(t.x,t.y,13,0,2*Math.PI);ctx.lineWidth=3;ctx.stroke()
   }
 }
 ctx.restore()
}
