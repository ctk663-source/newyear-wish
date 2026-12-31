// EDIT THESE TWO VALUES BEFORE SHARING
const SECRET_PASSCODE = "DEW2027";
const PERSONAL_MESSAGE = `Happy New Year 2027, Dew! ✨

I genuinely hope all your dreams come true this year. Wishing you all the best with your work—may you face whatever comes your way with strength and hit every single goal and achievement you’re aiming for. Always keep smiling like you do… that smile really means a lot to me.

No matter how many friends I have, you're still the only one I want to tell everything to—the one person who makes all my tiredness disappear just by talking. I don't think you even realize how much brighter my days get when we talk.

Just like in 2026, I’d love to have you in all my ups and downs and memories in 2027 too. Stick around like you always do. And like I always say, I’ll be right there with you like your shadow for anything you need. Always here for you. 🤍

Wishing you the absolute best New Year! 🎉`;

const song = document.getElementById('song');
let currentScene = 1;
function showScene(n){
  document.querySelectorAll('.scene').forEach(s=>s.classList.remove('active'));
  document.getElementById('s'+n).classList.add('active');
  currentScene=n;
}
document.getElementById('unlock').addEventListener('click',()=>{
  const value=document.getElementById('pass').value;
  if(value===SECRET_PASSCODE){
    document.getElementById('error').textContent='';
    showScene(2);
    let n=5; const display=document.getElementById('count'); display.textContent=n;
    // Browsers require a user gesture for audio. This click is the gesture.
    song.play().catch(()=>{});
    const timer=setInterval(()=>{
      n--; if(n>0){display.textContent=n;}
      else{clearInterval(timer);showScene(3);}
    },1000);
  }else{document.getElementById('error').textContent='That code is not quite right. Try again.';}
});
document.getElementById('pass').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('unlock').click();});
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>showScene(Number(b.dataset.next))));
const gift=document.getElementById('gift');
function openGift(){
  if(gift.classList.contains('open'))return;
  gift.classList.add('open');
  document.getElementById('giftTitle').textContent='A wish for you ♡';
  document.getElementById('giftText').textContent='May 2027 bring you happiness, confidence, good health and countless beautiful memories.';
  document.getElementById('giftNext').classList.remove('hidden');
}
gift.addEventListener('click',openGift);gift.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openGift();}});
const envelope=document.getElementById('envelope');
function openLetter(){
  if(!document.getElementById('letter').classList.contains('hidden'))return;
  envelope.classList.add('open');
  document.getElementById('letterMessage').textContent=PERSONAL_MESSAGE;
  document.getElementById('letter').classList.remove('hidden');
  document.getElementById('letterHeading').textContent='A message from me';
  document.getElementById('letterHint').textContent='Take your time and read it.';
  document.getElementById('letterNext').classList.remove('hidden');
}
envelope.addEventListener('click',openLetter);envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLetter();}});
document.getElementById('restart').addEventListener('click',()=>{song.currentTime=0;showScene(1);document.getElementById('pass').value='';gift.classList.remove('open');document.getElementById('giftNext').classList.add('hidden');document.getElementById('letter').classList.add('hidden');document.getElementById('letterNext').classList.add('hidden');envelope.classList.remove('open');});
