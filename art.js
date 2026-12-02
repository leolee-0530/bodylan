const sprites=Array.from({length:7},(_,i)=>{
 const image=new Image();
 image.src='sprites/'+i+'.png';
 return image;
});
const danceStyles=[
 [3,5,2],[5,7,4],[2,4,2],[2,4,1],[5,6,5],[6,5,3],[4,6,3]
];
function drawPerson(canvas,i,phase=0,mode='idle'){
 const ctx=canvas.getContext('2d'), image=sprites[i];
 ctx.clearRect(0,0,80,110);
 if(!image.complete||!image.naturalWidth)return;
 ctx.imageSmoothingEnabled=false;
 const [sway,bounce,tilt]=danceStyles[i];
 const dance=mode==='dance', selected=mode==='selected';
 const theta=phase*Math.PI*2;
 const x=dance?Math.round(Math.sin(theta*.5)*sway):selected?Math.round(Math.sin(theta)*2):0;
 const y=dance?Math.round(Math.max(0,Math.sin(theta))*bounce):selected?Math.round(Math.max(0,Math.sin(theta))*bounce*.72):mode==='walk'?Math.round(Math.abs(Math.sin(theta))*3):0;
 const w=Math.round(image.naturalWidth*96/image.naturalHeight),h=96;
 ctx.fillStyle='#4d352b2f';ctx.fillRect(20,101,40,2);
 ctx.fillStyle='#4d352b19';ctx.fillRect(15,103,50,2);
 ctx.save();ctx.translate(40+x,100-y);
 if(dance||selected)ctx.rotate(Math.sin(theta*.5)*(dance?tilt:3)*Math.PI/180);
 const squash=dance?1+Math.min(0,Math.sin(theta))*.035:1;
 ctx.scale(1,squash);
 ctx.drawImage(image,-Math.round(w/2),-h,w,h);
 ctx.restore();
}
const labels=[
 ['#852d45','#ffe0aa'],['#165b6d','#b7efe4'],['#9b541c','#ffe2a2'],['#483879','#e0c6ff'],
 ['#356047','#d8e49c'],['#a13229','#ffd0ab'],['#213e72','#c9eaff'],['#805377','#f6deaf'],
 ['#417879','#e3f3c9'],['#82592c','#f9dca6'],['#8b3b61','#ffd4e6'],['#41503e','#eddcb9'],
 ['#65422a','#f0d2a1'],['#393859','#d5d6fd']
];
const motifs=[
 (x,y,r)=>Math.abs(Math.abs(x)+Math.abs(y)-.68)<.15,
 (x,y)=>Math.abs(y-.21*Math.sin(x*6))<.17,
 (x,y)=>x>0&&y<0||x<0&&y>0,
 (x,y,r)=>Math.abs(r-.64)<.16,
 (x,y)=>Math.abs(x)<.16||Math.abs(y)<.16,
 (x,y,r)=>r<.82&&Math.sin(Math.atan2(y,x)*5)>0,
 (x,y)=>Math.abs(Math.abs(x)-.42)<.12||Math.abs(Math.abs(y)-.42)<.12,
 (x,y)=>Math.min(Math.hypot(x-.36,y+.29),Math.hypot(x+.36,y-.29),Math.hypot(x-.37,y-.35))<.21,
 (x,y)=>Math.abs(x+y-.4)<.14||Math.abs(x+y+.4)<.14,
 (x,y)=>Math.abs(y+Math.abs(x)*.8-.2)<.18,
 (x,y)=>Math.hypot(x+.27,y)<.58&&Math.hypot(x+.02,y+.09)>.48,
 (x,y)=>y>.18&&y<.55&&Math.abs(x)<.75||Math.abs(x)<.14&&y<.2,
 (x,y)=>Math.abs(x)<(y+.54)*.65&&y<.55&&y>-.54,
 (x,y,r)=>Math.cos(Math.atan2(y,x)*4-r*8)>.55
];
function makeDisc(id){
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=96;
 paintVinyl(canvas.getContext('2d'),48,48,45,45,id,0);
 return canvas;
}
function paintVinyl(ctx,cx,cy,rx,ry,id,angle){
 const outer=['#17181b','#27292d','#202125','#202023','#181a1c'];
 function line(color,x,y,w){ctx.fillStyle=color;ctx.fillRect(x,y,w,1)}
 for(let y=-ry;y<=ry;y++){
   const width=Math.floor(rx*Math.sqrt(1-(y/ry)**2));
   line(y>ry*.80?'#131316':outer[Math.min(4,Math.floor((y/ry+1)*2.5))],cx-width,cy+y,width*2+1);
 }
 const pen=(x,y,color)=>line(color,cx+x,cy+y,1);
 for(let band=0;band<13;band++){
   const fraction=1-band*.053;
   const a=rx*fraction,b=ry*fraction;
   for(let t=0;t<Math.PI*2;t+=1/(Math.max(a,b)*1.9)){
     const shine=t>3.45&&t<4.62||t>.43&&t<.97;
     const color=band===0?'#4f4d4c':shine?(band%3===0?'#65625b':'#48484a'):(band%3===0?'#35353a':'#2a2b2e');
     pen(Math.round(a*Math.cos(t)),Math.round(b*Math.sin(t)),color);
   }
 }
 const lr=Math.max(2,Math.round(ry*.27)), lx=Math.round(rx*.27);
 const [base,ink]=labels[id];
 const cos=Math.cos(angle),sin=Math.sin(angle);
 for(let y=-lr;y<=lr;y++){
   const width=Math.floor(lx*Math.sqrt(1-(y/lr)**2));
   for(let x=-width;x<=width;x++){
     const u=x/lx,v=y/lr,r=Math.hypot(u,v);
     const mark=r<.9&&motifs[id](u*cos+v*sin,v*cos-u*sin,r);
     pen(x,y,mark?ink:base);
   }
 }
 line('#e7d6ae',cx-1,cy,3);pen(0,0,'#1d1b1c');
}
