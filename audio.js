let audioContext, voice;
const buffers=new Map();
const scores=[
 [86,[60,64,67,71,69,67,64,62],[48,45,50,43],.17],
 [112,[57,60,64,67,69,67,64,60],[45,48,50,43],.05],
 [98,[62,65,69,72,74,69,65,60],[50,46,53,48],.20],
 [103,[65,69,72,76,74,72,67,69],[53,50,55,48],.24],
 [118,[64,67,71,74,76,74,71,67],[52,48,55,50],.08],
 [82,[63,67,70,72,75,70,67,65],[39,46,43,41],.13],
 [106,[59,62,66,69,71,66,64,62],[47,43,50,45],.02]
];
function arrangement(g,j){
 const key=g*2+j;
 if(buffers.has(key))return buffers.get(key);
 const rate=audioContext.sampleRate, duration=15;
 const buffer=audioContext.createBuffer(1,rate*duration,rate), data=buffer.getChannelData(0);
 const [tempo,melody,roots,swing]=scores[g];
 const beat=60/(tempo+j*9);
 const tau=Math.PI*2;
 let seed=27+key;
 function mix(at,length,fn){
   const start=Math.round(at*rate), end=Math.min(data.length,start+Math.floor(length*rate));
   for(let n=start;n<end;n++)data[n]+=fn((n-start)/rate,length);
 }
 function tone(at,note,length,volume,kind){
   const w=tau*440*2**((note-69)/12);
   mix(at,length,(t,d)=>{
     const phase=w*t;
     const overtone=kind===0?Math.sin(phase*2)*.20:Math.sin(phase*2.004+Math.sin(phase)*.7)*.24+Math.sin(phase*3)*.12;
     const envelope=Math.min(1,t*(kind===2?27:100))*Math.min(1,(d-t)*23)*Math.exp(-t*(kind===2?1.3:3.4));
     return (Math.sin(phase)+overtone)*envelope*volume;
   });
 }
 for(let i=0;i*beat/2<14.4;i++){
   const t=i*beat/2+(i%2?beat*swing:0);
   const bar=Math.floor(i/8), step=i%8, root=roots[(bar+(j?1:0))%4];
   if(step===0||step===(j?5:4)){
     mix(t,.25,s=>Math.sin(tau*(49*s+3*(1-Math.exp(-30*s))))*Math.exp(-18*s)*.27);
     tone(t+.018,root+(step===5?7:0),beat*.84,.18,0);
   }
   mix(t,step%4===2?.18:.065,s=>{
     seed=(Math.imul(1664525,seed)+1013904223)>>>0;
     const snare=step%4===2;
     return (seed/2147483648-1)*Math.exp(-s*(snare?21:90))*(snare?.115:.035);
   });
   if(step===(j?1:0)||step===6){
     const held=[0,2,3,6].includes(g);
     [12,g===1||g===5?15:16,19,23].forEach((n,k)=>tone(t+k*.009,root+n,beat*(held?2.6:.62),.048,held?2:1));
   }
   if((j?[0,3,4,7]:[1,2,5,6]).includes(step)){
     const note=melody[(i*(j?3:1)+bar*2+j)%melody.length];
     tone(t,note,beat*(j?.62:1.05),.125,g===0||g===3?0:1);
     if(g===2||g===6)tone(t+beat*.74,note,beat*.82,.033,1);
   }
 }
 for(let n=0;n<data.length;n++){const t=n/rate;data[n]=Math.tanh(data[n]*1.38)*Math.min(t*20,(duration-t)*1.8,1)}
 buffers.set(key,buffer);
 return buffer;
}
function unlockAudio(){
 audioContext??=new AudioContext();
 audioContext.resume();
}
function listen(g,j,onEnd,background=false){
 unlockAudio();
 const buffer=arrangement(g,j);
 voice={buffer,onEnd,offset:0,background,beat:60/(scores[g][0]+j*9)};
 startVoice();
}
function startVoice(){
 const current=voice, source=audioContext.createBufferSource(), gain=audioContext.createGain();
 const now=audioContext.currentTime;
 current.source=source;current.gain=gain;current.started=now;
 source.buffer=current.buffer;source.loop=current.background;source.connect(gain);gain.connect(audioContext.destination);
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(current.background?.13:.84,now+.025);
 source.onended=()=>{if(voice===current&&current.source===source){voice=null;current.onEnd()}};
 source.start(now,current.offset);
}
function stopVoice(current,seconds){
 if(!current?.source)return;
 const now=audioContext.currentTime;
 current.source.onended=null;
 current.gain.gain.cancelAndHoldAtTime(now);
 current.gain.gain.linearRampToValueAtTime(0,now+seconds);
 current.source.stop(now+seconds);
 current.source=null;
}
function fadeAudio(){stopVoice(voice,.16);voice=null}
function pauseAudio(paused){
 if(!voice)return;
 if(paused){const elapsed=voice.offset+audioContext.currentTime-voice.started;voice.offset=voice.background?elapsed%voice.buffer.duration:Math.min(voice.buffer.duration-.001,elapsed);stopVoice(voice,.04)}
 else{audioContext.resume();startVoice()}
}

function playbackBeat(){
 if(!voice?.source)return null;
 return (voice.offset+audioContext.currentTime-voice.started)/voice.beat;
}
