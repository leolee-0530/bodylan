const interviewTracks = window.bodyDialogueInterviews ?? [];
let narration;
let narrationFrame;

function interviewFor(guest, record){
 return interviewTracks[guest*2+record];
}

function startInterview(guest, record, clip, onEnd){
 stopInterview();
 const audio=new Audio(clip.src);
 narration=audio;
 const subtitle=$('#description');
 const frame=subtitle.parentElement;
 frame.style.setProperty('--listening-progress','0%');
 subtitle.classList.add('caption');
 subtitle.lang='zh-CN';
 subtitle.textContent='';
 const render=()=>{
   if(narration!==audio||audio.paused)return;
   const cue=clip.cues.find(([start,end])=>audio.currentTime>=start&&audio.currentTime<end);
   const next=cue?.[2]??'';
   if(subtitle.textContent!==next)subtitle.textContent=next;
   if(Number.isFinite(audio.duration)&&audio.duration>0)frame.style.setProperty('--listening-progress',Math.min(100,audio.currentTime/audio.duration*100)+'%');
   narrationFrame=requestAnimationFrame(render);
 };
 audio.addEventListener('playing',()=>{
   if(narration!==audio)return;
   if(voice?.source===null)pauseAudio(false);
   else if(!voice)listen(guest,record,()=>{},true);
   cancelAnimationFrame(narrationFrame);
   render();
 });
 audio.addEventListener('pause',()=>{
   if(narration===audio){cancelAnimationFrame(narrationFrame);pauseAudio(true)}
 });
 audio.addEventListener('ended',()=>{
   if(narration!==audio)return;
   frame.style.setProperty('--listening-progress','100%');
   stopInterview();onEnd();
 });
 audio.addEventListener('error',()=>{
   if(narration!==audio)return;
   stopInterview();onEnd();
   subtitle.textContent='采访声音无法载入';
   $('#status').textContent='声音载入失败';
 });
 audio.play().catch(()=>{
   if(narration!==audio)return;
   stopInterview();onEnd();
   subtitle.textContent='声音播放失败，请重试。';
 });
}

function pauseInterview(paused){
 if(!narration)return;
 if(paused)narration.pause();
 else narration.play().catch(()=>{if(narration)$('#status').textContent='声音尚未恢复'});
}

function stopInterview(){
 if(!narration)return;
 const audio=narration;
 narration=null;
 cancelAnimationFrame(narrationFrame);
 audio.pause();
 fadeAudio();
}
