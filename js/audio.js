/* ---------- sons (Web Audio, générés) ---------- */
let AC=null,muted=false;try{muted=localStorage.getItem('cendres-mute')==='1'}catch(e){}
function ac(){if(muted)return null;if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(f1,f2,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.1,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}
function noise(dur,freq,vol,delay,q){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const src=a.createBufferSource();src.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=q||1;const g=a.createGain();g.gain.value=vol||.3;src.connect(f).connect(g).connect(a.destination);src.start(t)}
const SND={
 hit:()=>{noise(.16,500,.55);tone(140,50,.16,'sine',.28)},
 slash:()=>noise(.2,3200,.3,0,.8),
 crit:()=>{noise(.3,260,.7);tone(110,35,.35,'square',.08);noise(.15,4000,.2,.02)},
 magic:()=>{tone(260,980,.3,'triangle',.09);tone(390,1300,.3,'sine',.05,.03)},
 boom:()=>{noise(.5,180,.6);tone(80,30,.5,'sine',.25)},
 heal:()=>[523,659,784,1046].forEach((f,i)=>tone(f,f,.45,'sine',.06,i*.07)),
 shield:()=>{tone(220,440,.35,'sine',.1);tone(330,660,.35,'triangle',.05,.05)},
 debuff:()=>tone(420,140,.35,'sawtooth',.04),
 death:()=>{tone(220,45,.8,'sawtooth',.06);noise(.6,300,.25,.05)},
 skill:()=>{tone(147,147,.5,'triangle',.07);tone(220,220,.5,'triangle',.05,.06)},
 win:()=>[[220,0],[277,.16],[330,.32],[440,.52],[554,.52]].forEach(([f,d])=>tone(f,f,1.1,'triangle',.09,d)),
 lose:()=>[[196,0],[185,.45],[139,.9]].forEach(([f,d])=>tone(f,f*.97,1.1,'sawtooth',.045,d)),
 summon:()=>{tone(110,880,1.2,'sine',.08);noise(1.2,900,.12,0,.5)},
 reveal:r=>[392,494,587,784].slice(0,1+RAR[r].i).forEach((f,i)=>tone(f,f,.6,'triangle',.08,i*.1)),
 w:w=>{if(['epee','dague','lance'].includes(w)){noise(.18,3400,.32,0,.9);tone(2100,1400,.14,'triangle',.035,.02)}
  else if(['hache','masse','pelle','faux'].includes(w)){noise(.28,320,.6,0,.7);tone(95,38,.3,'sine',.25);noise(.08,2200,.12,.03)}
  else if(w==='griffes'){[0,.06,.12].forEach(d=>noise(.09,2600,.28,d,1.2))}
  else if(w==='chaine'){[0,.04,.09,.15,.2].forEach(d=>noise(.05,5200,.18,d,3));tone(900,700,.2,'square',.02)}
  else if(w==='arbalete'){tone(620,180,.14,'square',.05);noise(.12,1800,.25,.08)}
  else{tone(300,900,.22,'triangle',.07);noise(.2,1200,.12,.05,2)}}};
/* ---------- musique d'ambiance (générée) ---------- */
let musicOn=true;try{musicOn=localStorage.getItem('cendres-music')!=='0'}catch(e){}
const MOOD={tower:{r:46.2,sc:[0,1,5,7,8,12,13],bell:4,pulse:0},camp:{r:55,sc:[0,3,5,7,10,12,15],bell:5,pulse:0},heros:{r:61.7,sc:[0,2,3,7,9,12,14],bell:6,pulse:0},codex:{r:61.7,sc:[0,2,3,7,9,12,14],bell:7,pulse:0},invent:{r:49,sc:[0,3,5,7,8,12,15],bell:7,pulse:0},inv:{r:41.2,sc:[0,1,5,7,8,12,13],bell:2.5,pulse:0},daily:{r:65.4,sc:[0,3,5,7,10,12,15],bell:5,pulse:0},combat:{r:41.2,sc:[0,1,3,7,8,12,13],bell:4,pulse:1}};
let MU=null;
function musicStart(){if(!musicOn||MU)return;let a;try{a=AC||(AC=new(window.AudioContext||window.webkitAudioContext)())}catch(e){return}if(a.state==='suspended')a.resume().catch(()=>{});
 const out=a.createGain();out.gain.value=0;out.connect(a.destination);out.gain.setTargetAtTime(.5,a.currentTime,1.5);
 const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.Q.value=4;lp.connect(out);
 const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=.07;lg.gain.value=180;lfo.connect(lg).connect(lp.frequency);lfo.start();
 const dr=[0,7,12.06].map((st,k)=>{const o=a.createOscillator(),g=a.createGain();o.type=k===2?'triangle':'sawtooth';o.detune.value=(k-1)*7;g.gain.value=k===2?.05:.07;o.connect(g).connect(lp);o.start();return {o,st}});
 const rv=a.createDelay(1.2);rv.delayTime.value=.45;const fb=a.createGain();fb.gain.value=.42;const wet=a.createGain();wet.gain.value=.35;rv.connect(fb).connect(rv);rv.connect(wet).connect(out);
 MU={a,out,lp,dr,rv,mood:null,next:0,beat:0};musicMood(view);MU.tick=setInterval(musicTick,200)}
function musicStop(){if(!MU)return;const m=MU;MU=null;clearInterval(m.tick);m.out.gain.setTargetAtTime(0,m.a.currentTime,.4);setTimeout(()=>{try{m.out.disconnect()}catch(e){}},1500)}
function musicMood(v){if(!MU)return;const md=MOOD[v]||MOOD.camp;MU.mood=md;const t=MU.a.currentTime;MU.dr.forEach(d=>d.o.frequency.setTargetAtTime(md.r*Math.pow(2,d.st/12),t,1.2));MU.lp.frequency.setTargetAtTime(md.pulse?560:420,t,1)}
function bell(f,t,v){const a=MU.a,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.76;const g2=a.createGain();g2.gain.value=.25;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+3.5);o.connect(g);o2.connect(g2).connect(g);g.connect(MU.out);g.connect(MU.rv);o.start(t);o2.start(t);o.stop(t+3.6);o2.stop(t+3.6)}
function musicTick(){if(!MU)return;const a=MU.a,t=a.currentTime,md=MU.mood||MOOD.camp;
 if(t>=MU.next){const n=md.sc[Math.floor(Math.random()*md.sc.length)],oct=Math.random()<.5?8:16;bell(md.r*oct*Math.pow(2,n/12),t+.05,.035+Math.random()*.02);if(Math.random()<.3)bell(md.r*oct*Math.pow(2,md.sc[Math.floor(Math.random()*md.sc.length)]/12),t+.4,.02);MU.next=t+md.bell*(.6+Math.random()*.8)}
 if(md.pulse&&B&&!B.dead){if(t>=MU.beat){const b=t+.05,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(70,b);o.frequency.exponentialRampToValueAtTime(32,b+.25);g.gain.setValueAtTime(.0001,b);g.gain.exponentialRampToValueAtTime(.22,b+.01);g.gain.exponentialRampToValueAtTime(.0001,b+.3);o.connect(g).connect(MU.out);o.start(b);o.stop(b+.32);MU.beat=(MU.beat>t-1?MU.beat:t)+(MU.beatN=(MU.beatN||0)+1,MU.beatN%4===3?.35:.7)}}}
document.addEventListener('pointerdown',()=>{if(musicOn&&!MU)musicStart()},{passive:true});
const play=(k,x)=>{try{SND[k]&&SND[k](x)}catch(e){}};
