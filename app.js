const guests = [
 ['Maya','Editor','#777970','#342922','#c48766','#434c55','tote','Last Train Home|Soft electric keys and brushed drums settle into the rhythm of a nearly empty train.|One Stop Early|A lilting piano phrase and a dry rim click follow the last block home.'],
 ['Eli','Barista','#977f60','#38271f','#b57751','#484a44','apron','Closing Shift|A round bass line and clipped guitar keep time as the chairs go up.|Counter Groove|Syncopated bass and bright chord stabs bounce across an empty counter.'],
 ['Nora','Architecture assistant','#665e59','#291f20','#d4a079','#514948','plans','Desk Lamp|A spare drum machine and soft synth chords glow beside a stack of drawings.|Office Lights Out|A hollow pulse and rising arpeggio follow the elevator down.'],
 ['Theo','Bookseller','#746044','#544032','#ddac86','#4b4a3c','book','Back Shelf|Upright-style bass and a small piano figure turn between quiet shelves.|Sunday Pages|A swung piano melody moves slowly through a sunlit front window.'],
 ['June','Photographer','#47647a','#2e2a28','#ae7557','#6d514d','camera','Corner Light|Clean electric chords and light drums catch the light crossing an intersection.|Half a Roll|A jangly melody and offbeat snare mark the frames left in the camera.'],
 ['Sam','Cook','#545251','#241f23','#8f533d','#3e4541','bag','Staff Meal|A loose hip-hop beat and short keyboard hook fill the quiet after service.|Back Door Beat|A deep kick and chopped keys follow footsteps into the alley.'],
 ['Iris','Cyclist','#6e7650','#52352a','#e0ac87','#404b4a','helmet','Side Street|Soft electronic drums and echoing chords roll down an almost empty street.|Green Lights Home|A brighter synth pattern and light percussion carry the ride through a run of green lights.']
].map(([name, job, coat, hair, skin, pants, prop, music])=>({name,job,coat,hair,skin,pants,prop,music:music.split('|')}));
const $ = selector => document.querySelector(selector);
const stage=$('.stage'), people=$('#people'), deck=$('#deck'), records=$('#records');
let active=-1, track=-1, dragging=false, playing=false;
function artist(canvas){
 const ctx=canvas.getContext('2d');
 const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 const poly=(color,points)=>{ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 return {rect,poly,ctx};
}
const platter={x:67,y:78,rx:46,ry:19};
function drawDeck(ms){
 const {ctx,rect:r,poly:p}=artist(deck);
 ctx.clearRect(0,0,160,124);
 p('#55402d24',[[9,111],[151,111],[159,121],[2,121]]);
 p('#fffdf05a',[[16,8],[143,8],[152,17],[142,56],[17,56],[8,17]]);
 p('#eae0cb60',[[16,8],[143,8],[152,17],[8,17]]);
 ctx.strokeStyle='#8b7559';ctx.lineWidth=1;
 ctx.strokeRect(16.5,8.5,126,1);
 ctx.beginPath();ctx.moveTo(16,9);ctx.lineTo(8,17);ctx.lineTo(17,56);ctx.lineTo(142,56);ctx.lineTo(152,17);ctx.lineTo(143,9);ctx.moveTo(8,17);ctx.lineTo(152,17);ctx.stroke();
 p('#ffffff67',[[14,19],[20,19],[28,49],[23,49]]);
 r('#fff7e882',25,22,55,1);
 r('#9b876e',20,51,8,7);r('#9b876e',130,51,8,7);
 p('#805d42',[[18,54],[142,54],[155,100],[5,100]]);
 for(let i=0;i<20;i++){const y=56+i*2;r(i%3===0?'#a27a56':'#735039',18+i%5,y,110+i%6,1)}
 r('#b08a63',6,99,148,2);r('#232326',5,101,150,16);
 ctx.save();ctx.beginPath();ctx.rect(6,102,148,14);ctx.clip();ctx.strokeStyle='#8d8074';
 for(let x=-12;x<160;x+=5){ctx.beginPath();ctx.moveTo(x,102);ctx.lineTo(x+7,109);ctx.lineTo(x,116);ctx.stroke()}
 ctx.restore();
 r('#d6b388',72,107,16,3);r('#34271f',6,117,148,2);
 const {x,y,rx,ry}=platter;
 for(let dy=-ry;dy<=ry+3;dy++){
   const width=Math.round(rx*Math.sqrt(1-(Math.min(ry,Math.abs(dy>0?dy-3:dy))/ry)**2));
   r(dy>0?'#ffedc8':'#ae8053',x-width,y+dy,width*2+1,1);
 }
 if(track>=0&&landed)paintVinyl(ctx,x,y,rx,ry,active*2+track,ms/210);
 else{
   for(let band=0;band<7;band++){
     ctx.beginPath();ctx.ellipse(x,y,rx-band*5,ry-band*2,0,0,Math.PI*2);
     ctx.fillStyle=['#deb782','#efca98','#e7bf90'][band%3];ctx.fill();ctx.strokeStyle='#ffdfac';ctx.stroke();
   }
 }
 r('#7a583b',x-1,y-4,3,5);r('#ffedbd',x-1,y-4,1,3);
 if(deck.classList.contains('ready')){
   ctx.beginPath();ctx.ellipse(x,y,rx+2,ry+2,0,0,Math.PI*2);ctx.strokeStyle='#ffe0a1';ctx.lineWidth=2;ctx.stroke();
 }
 r('#b7aa99',129,80,14,15);r('#606264',133,83,7,4);r('#ddd8ce',134,82,5,2);
 r('#6c655b',134,90,6,3);r(playing?'#ffdc87':'#845c38',146,93,3,2);
 const px=124,py=58,tipX=128-27*arm,tipY=89-2*arm-9*arm*(1-needle);
 p('#514640',[[119,55],[127,54],[130,58],[128,64],[120,64]]);
 ctx.lineCap='square';
 ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(tipX,tipY);
 ctx.strokeStyle='#2c2c30';ctx.lineWidth=4;ctx.stroke();
 ctx.strokeStyle='#c9c3b7';ctx.lineWidth=1;ctx.stroke();
 r('#252528',Math.round(tipX)-4,Math.round(tipY)-2,8,5);
 r('#d4cbba',Math.round(tipX)-3,Math.round(tipY)+2,6,2);
 r(needle===1?'#ffe3a4':'#dedbd1',Math.round(tipX)-1,Math.round(tipY)+4,2,2);
}
function platterCenter(){
 const b=deck.getBoundingClientRect();
 return {x:b.left+b.width*platter.x/160,y:b.top+b.height*platter.y/124,width:b.width,height:b.height};
}
function copyDisc(disc){
 const ghost=disc.cloneNode(true);
 ghost.querySelector('canvas').getContext('2d').drawImage(disc.firstElementChild,0,0);
 ghost.classList.add('ghost');document.body.append(ghost);return ghost;
}
guests.forEach((g,i)=>{
 const button=document.createElement('button'), canvas=document.createElement('canvas'), label=document.createElement('span');
 const credit=interviewFor(i,0)?.credit;
 button.className='person';button.setAttribute('aria-label',credit??(g.name+', '+g.job));

 canvas.width=80;canvas.height=110;drawPerson(canvas,i);sprites[i].addEventListener('load',()=>drawPerson(canvas,i),{once:true});label.textContent=credit??g.name;button.append(canvas,label);people.append(button);
 button.addEventListener('click',e=>{if(track>=0)return;if(['touch','pen'].includes(e.pointerType)&&active===i){clearSelection();return}select(i,e.detail===0)});
});
function select(i,keyboard=false){
 if(dragging)return;
 if(track>=0)leave(false);
 if(active===i){
   pendingFocus||=keyboard;
   if(!records.hidden&&keyboard)records.firstElementChild?.focus({preventScroll:true});
   return;
 }
 active=i;
 pendingFocus=keyboard;
 const front=-i*slot;
 destination=front+Math.round((angle-front)/(Math.PI*2))*Math.PI*2;
 arrivedAt=0;
 records.hidden=true;
 stage.style.setProperty('--guest-tint',roomTints[i]);
 stage.classList.add('selecting');
 [...people.children].forEach((el,index)=>{el.classList.toggle('active',index===i);el.setAttribute('aria-pressed',String(index===i))});
 const g=guests[i];
 $('#status').textContent=interviewFor(i,0)?.credit??(g.name+' / '+g.job);
 $('#hint').textContent=matchMedia('(pointer: coarse)').matches?'Tap a record to listen.':'Click a record to play, or drag it onto the turntable.';
 records.replaceChildren();
 for(let j=0;j<2;j++){
   const button=document.createElement('button'),disc=document.createElement('span'),label=document.createElement('small');
   button.className='record';disc.className='disc';disc.append(makeDisc(i*2+j));label.textContent=interviewFor(i,j)?.title??g.music[j*2];
   button.append(disc,label);records.append(button);
   button.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button===0)drag(event,button,disc,j)});
   button.addEventListener('click',event=>{if(event.detail===0||event.pointerType!=='mouse')cueRecord(j,disc)});
 }
}
function drag(event,button,disc,j){
 event.preventDefault();dragging=true;button.setPointerCapture(event.pointerId);
 const box=disc.getBoundingClientRect();
 const offsetX=event.clientX-box.left-box.width/2,offsetY=event.clientY-box.top-box.height/2;
 let ghost;
 function hit(e){
   const p=platterCenter();
   return Math.hypot((e.clientX-p.x)/(p.width*platter.rx/160),(e.clientY-p.y)/(p.height*platter.ry/124))<=1;
 }
 function move(e){
   if(!ghost&&Math.hypot(e.clientX-event.clientX,e.clientY-event.clientY)<6)return;
   ghost??=copyDisc(disc);
   ghost.style.left=(e.clientX-offsetX)+'px';ghost.style.top=(e.clientY-offsetY)+'px';
   deck.classList.toggle('ready',hit(e));
 }
 function end(e){
   dragging=false;deck.classList.remove('ready');
   button.removeEventListener('pointermove',move);button.removeEventListener('pointerup',end);button.removeEventListener('pointercancel',end);
   const click=Math.hypot(e.clientX-event.clientX,e.clientY-event.clientY)<6;
   if(e.type==='pointerup'&&(click||hit(e)))cueRecord(j,disc,ghost);
   else{ghost?.remove();mouse=e;consider(e)}
 }
 button.addEventListener('pointermove',move);button.addEventListener('pointerup',end);button.addEventListener('pointercancel',end);
}
let flight, flightAnimation, needleStart=null, landed=false, needle=0;
function cueRecord(j,disc,ghost){
 if(track>=0){ghost?.remove();return}
 unlockAudio();
 const box=disc.getBoundingClientRect(), p=platterCenter();
 flight=ghost??copyDisc(disc);
 const x=ghost?parseFloat(ghost.style.left):box.left+box.width/2;
 const y=ghost?parseFloat(ghost.style.top):box.top+box.height/2;
 flight.style.left=x+'px';flight.style.top=y+'px';
 track=j; landed=false; arm=needle=0;
 records.hidden=true;
 $('#status').textContent='唱片正在落盘';
 $('#hint').textContent=interviewFor(active,j)?.title??guests[active].music[j*2];
 [...people.children].forEach(el=>el.tabIndex=-1);
 const scale=p.width*platter.rx/80/box.width;
 flightAnimation=flight.animate([
   {transform:'translate(-50%,-50%)'},
   {transform:'translate(-50%,-50%) translate('+(p.x-x)+'px,'+(p.y-y-22)+'px) scale('+scale+')',offset:.78},
   {transform:'translate(-50%,-50%) translate('+(p.x-x)+'px,'+(p.y-y)+'px) scale('+scale+','+scale*.42+')'}
 ],{duration:reduced?0:460,easing:'ease-in-out',fill:'forwards'});
 flightAnimation.onfinish=()=>{
   flight.remove();flight=null;flightAnimation=null;
   landed=true;needleStart=performance.now();
   $('#status').textContent='唱针正在落下';
 };
}
function beginPlayback(){
 playing=true;const g=guests[active],j=track,clip=interviewFor(active,j);
 $('#artist').textContent=clip?.credit??(g.name+' / '+g.job);
 $('#track').textContent=clip?.title??g.music[j*2];
 $('#description').classList.toggle('caption',Boolean(clip));
 $('#description').lang=clip?'zh-CN':'en';
 $('#description').textContent=clip?'':g.music[j*2+1];
 $('#transport').dataset.finished='false';$('#transport').textContent=clip?'暂停':'Pause';$('#back').textContent=clip?'返回选片':'Back to Records';$('#status').textContent=clip?'正在聆听':'Now playing';$('#hint').textContent=clip?.title??g.music[j*2];
 stage.classList.add('playing');$('#detail').hidden=false;
 const onEnd=()=>{playing=false;$('#transport').dataset.finished='true';$('#transport').textContent=clip?'重播':'Replay';$('#status').textContent=clip?'片段播放完毕':'Record finished'};
 if(clip)startInterview(active,j,clip,onEnd);
 else listen(active,j,onEnd);
}
function leave(restore=true){
 const el=people.children[active], before=el?.getBoundingClientRect();
 flightAnimation?.cancel();flightAnimation=null;flight?.remove();flight=null;needleStart=null;landed=false;
 stopInterview();fadeAudio();track=-1;playing=false;stage.classList.remove('playing');$('#detail').hidden=true;records.hidden=true; const previous=active; active=-1;origin=null;arrivedAt=0;stage.classList.remove('selecting'); syncSelection();
 [...people.children].forEach(el=>el.tabIndex=0);
 resetStatus(); if(restore)people.children[previous]?.focus({preventScroll:true});
 if(before&&!reduced){const after=el.getBoundingClientRect();const dx=before.left+before.width/2-after.left-after.width/2,dy=before.bottom-after.bottom;el.animate([{translate:dx+'px '+dy+'px',scale:String(before.width/after.width)},{translate:'0px 0px',scale:'1'}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'});}
}
$('#transport').onclick=()=>{
 if($('#transport').dataset.finished==='true'){beginPlayback();return}
 playing=!playing;
 if(interviewFor(active,track)){
   pauseInterview(!playing);
   $('#transport').textContent=playing?'暂停':'继续播放';
   $('#status').textContent=playing?'正在聆听':'已暂停';
 }else{
   pauseAudio(!playing);
   $('#transport').textContent=playing?'Pause':'Play';
   $('#status').textContent=playing?'Now playing':'Paused';
 }
};
$('#back').onclick=()=>leave();
function step(n){if(dragging||swipe)return;if(track>=0)leave(false);clearSelection(); destination-=n*slot;stage.classList.add('turning');}
$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}if(e.key==='Escape'&&track>=0)leave()});
let spin=0,last=0,deckState,arm=0,speed=0;
function frame(now){
 const dt=Math.min(now-last,40);
 const ease=reduced?1:1-Math.exp(-dt/75);
 speed+=((playing?1:0)-speed)*ease;
 if(needleStart!==null){
   const elapsed=now-needleStart;
   arm=reduced?1:Math.max(0,Math.min(1,elapsed/370));
   needle=reduced?1:Math.max(0,Math.min(1,(elapsed-440)/270));
   if(needle===1){needleStart=null;beginPlayback()}
 }else if(track<0){
   arm+=(0-arm)*ease;needle+=(0-needle)*ease;
 }
 spin+=dt*speed;
 layout(now,dt);last=now;
 const key=[track,dragging,deck.classList.contains('ready'),landed,Math.round(arm*100),Math.round(needle*100)].join(':');
 if(speed>.008||deckState!==key){drawDeck(spin);deckState=key}
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const slot=Math.PI*2/7;
const roomTints=['#a06bbc','#bc754b','#bd5a62','#56839f','#bb6ca1','#c39350','#77864d'];
const selectionPeriod=[640,580,710,740,560,625,675];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let angle=0,destination=0,swipe=null,returnTimer,mouse=null,enteredAt=0,arrivedAt=0,pendingFocus=false;
const visuals=guests.map(()=>null);
const position=(i,a=angle)=>{
 const phase=i*slot+a+Math.PI/2;
 const depth=(Math.sin(phase)+1)/2;
 return {x:50+33*Math.cos(phase),y:69+18*Math.sin(phase),scale:.71+depth*.35,depth};
};
function layout(now,dt){
 const ease=reduced?1:1-Math.exp(-dt/67);
 angle+= (destination-angle)*(swipe||reduced?1:ease);
 if(Math.abs(angle-destination)<.003){angle=destination;if(!swipe)stage.classList.remove('turning');}
 [...people.children].forEach((el,i)=>{
   const ring=position(i);
   const focus=active===i;
   const atFront=Math.abs(angle-destination)<.035;
   const target=focus&&track<0&&atFront?{...ring,x:50,y:81,scale:1.42}:ring;
   const v=visuals[i]??={...ring};
   if(track<0){
     for(const key of ['x','y','scale'])v[key]+=(target[key]-v[key])*ease;
   }
   el.style.setProperty('--x',v.x+'%');
   el.style.setProperty('--y',v.y+'%');
   el.style.setProperty('--s',v.scale);
   el.style.setProperty('--layer',String(focus?30:5+Math.round(ring.depth*15)));
   const distance=Math.hypot(target.x-v.x,target.y-v.y);
   if(focus&&track<0&&atFront&&distance<1.6){
     if(!arrivedAt){
       arrivedAt=now;
     }
     if(records.hidden){
       records.hidden=false;
       if(pendingFocus){records.firstElementChild?.focus({preventScroll:true});pendingFocus=false;}
     }
   }
   const beat=!reduced&&focus&&playing?playbackBeat():null;
   const bouncing=!reduced&&focus&&track<0&&arrivedAt>0;
   const walking=!reduced&&focus&&track<0&&(!atFront||distance>1.6);
   const mode=beat!==null?'dance':bouncing?'selected':walking?'walk':'idle';
   const phase=beat??(bouncing?(now-arrivedAt)/selectionPeriod[i]:now/340);
   if(focus){
     const pulse=bouncing||beat!==null?Math.max(0,Math.sin(phase*Math.PI*2)):0;
     stage.style.setProperty('--room-pulse',pulse.toFixed(3));
   }
   const pose=mode+':'+(mode==='idle'?0:Math.floor(phase*16));
   if(el.pose!==pose){el.pose=pose;drawPerson(el.firstElementChild,i,phase,mode)}

 });
}
function syncSelection(){
 [...people.children].forEach((el,i)=>{el.classList.toggle('active',i===active);el.setAttribute('aria-pressed',String(i===active))});
}
function resetStatus(){
 $('#status').textContent='Explore the room';
 $('#hint').textContent=matchMedia('(pointer: coarse)').matches?'Swipe to turn the room. Tap a guest to see their records.':'Hover over a guest. Drag the floor to rotate the room.';
}
function clearSelection(){
 clearTimeout(returnTimer);returnTimer=undefined;
 if(active<0||track>=0)return;
 active=-1;origin=null;arrivedAt=0;pendingFocus=false;records.hidden=true;stage.classList.remove('selecting');syncSelection();resetStatus();
}
function nearPerson(el,x,y){
 const b=el.getBoundingClientRect();
 return x>b.left+b.width*.20&&x<b.right-b.width*.18&&y>b.top+b.height*.07&&y<b.bottom-b.height*.04;
}
function inSelection(x,y){
 if(active<0)return false;
 const el=people.children[active];
 if(nearPerson(el,x,y))return true;
 const b=records.getBoundingClientRect(),p=el.getBoundingClientRect();
 const corridor=x>=Math.min(p.left+p.width*.28,b.left)-5&&x<=Math.max(p.right-p.width*.18,b.right)+5&&y>=Math.min(p.top+p.height*.6,b.top)-12&&y<=b.bottom+5;
 if(!records.hidden&&corridor)return true;
 if(!origin)return false;
 if(performance.now()-enteredAt>800)return x>=origin.left&&x<=origin.right&&y>=origin.top&&y<=origin.bottom;
 return x>=Math.min(origin.left,p.left)&&x<=Math.max(origin.right,p.right)&&y>=Math.min(origin.top,p.top)&&y<=Math.max(origin.bottom,p.bottom);
}
let origin;
function consider(e){
 if(e.pointerType!=='mouse'||dragging||swipe||track>=0)return;
 const x=e.clientX,y=e.clientY;
 const hit=e.target?.closest?.('.person');
 if(angle===destination&&!inSelection(x,y)&&hit&&hit!==people.children[active]&&nearPerson(hit,x,y)){
   clearTimeout(returnTimer);returnTimer=undefined;origin=hit.getBoundingClientRect();enteredAt=performance.now();
   select([...people.children].indexOf(hit));return;
 }
 if(inSelection(x,y)){clearTimeout(returnTimer);returnTimer=undefined;return}
 if(active>=0&&returnTimer===undefined)returnTimer=setTimeout(()=>{returnTimer=undefined;if(mouse&&!inSelection(mouse.clientX,mouse.clientY))clearSelection()},145);
}
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mouse=e;consider(e)}});
stage.addEventListener('pointerleave',e=>{
 if(e.pointerType==='mouse'&&!dragging&&!swipe&&track<0){mouse=e;consider(e)}
});
stage.addEventListener('pointerdown',e=>{
 if(dragging||swipe||track>=0||e.button!==0||e.target.closest('button,article,#records'))return;
 clearSelection();stage.classList.add('turning');swipe={id:e.pointerId,x:e.clientX,start:angle};
 stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 if(swipe?.id===e.pointerId)destination=swipe.start+(e.clientX-swipe.x)*.009;
});
function finishSwipe(e){
 if(swipe?.id!==e.pointerId)return;
 destination=Math.round(destination/slot)*slot;swipe=null;
}
stage.addEventListener('pointerup',finishSwipe);
stage.addEventListener('pointercancel',finishSwipe);
stage.addEventListener('lostpointercapture',finishSwipe);
resetStatus();


