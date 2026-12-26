import{B as Me,a as gt,S as fi,V as Xt,b as Gs,C as $t,c as Wa,d as Xa,e as Ft,U as Ka,f as Ya,g as js,I as be,D as Ct,h as vt,i as Ks,R as aa,L as oa,j as na,k as Qa,F as Ja,P as Za,l as ps,m as Kt,M as St,n as to,o as ra,Q as eo,O as so,p as io,q as ao,G as as,r as qs,s as la,t as ca,u as oo,W as no,v as ro,w as lo,x as co,T as ho,y as po,z as uo,A as fo}from"./three-core-Dtol5IwB.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=e(a);fetch(a.href,o)}})();const ha="retro5_2026_v1";function me(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function ys(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":me(),"aero-pop":me(),"pogo-relic":me(),"turbo-ridge":me(),"crypt-digger":me()},ghosts:{},customLevels:{}}}function ft(){try{const i=localStorage.getItem(ha);if(!i)return ys();const t=JSON.parse(i),e=ys();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const s of Object.keys(e.games))t.games[s]&&(e.games[s]={...me(),...t.games[s]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return ys()}}function ce(i){try{localStorage.setItem(ha,JSON.stringify(i))}catch{}}const K={load(){return ft()},getSettings(){return ft().settings},updateSettings(i){const t=ft();return t.settings={...t.settings,...i,autoAction:i.autoAction?{...t.settings.autoAction,...i.autoAction}:t.settings.autoAction},ce(t),t.settings},setAutoAction(i,t){const e=ft();e.settings.autoAction[i]=t,ce(e)},getProgress(i){return ft().games[i]},recordStageClear(i,t,e,s=3,a){const o=ft(),n=o.games[i];n.lastPlayedAt=Date.now(),e>n.highScore&&(n.highScore=e),t+1>n.unlockedStage&&(n.unlockedStage=t+1);const r=n.starsByStage[t]??0;if(s>r&&(n.starsByStage[t]=Math.min(3,Math.max(1,s))),a!==void 0&&a>0){const l=n.bestTimesMs[t];(!l||a<l)&&(n.bestTimesMs[t]=Math.round(a))}return ce(o),n},updateHighScore(i,t){const e=ft(),s=e.games[i];s.lastPlayedAt=Date.now(),t>s.highScore&&(s.highScore=t,ce(e))},saveGhost(i,t){const e=ft();e.ghosts[i]=t,ce(e)},loadGhost(i){return ft().ghosts[i]??null},saveCustomLevels(i,t){const e=ft();e.customLevels[i]=t,e.games[i].customCount=t.length,ce(e)},loadCustomLevels(i){return ft().customLevels[i]??[]},getTotalStars(){const i=ft();let t=0;for(const e of Object.keys(i.games))for(const s of Object.values(i.games[e].starsByStage))t+=s;return t},getTotalCleared(){const i=ft();let t=0;for(const e of Object.keys(i.games))t+=Object.keys(i.games[e].starsByStage).length;return t}},mo={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function mi(i){return 440*Math.pow(2,(i-69)/12)}class go{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=K.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,K.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const s=performance.now(),a=this.lastSfxTime[t]??0;return s-a<e?!1:(this.lastSfxTime[t]=s,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=mo[t],s=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const a=this.ctx.currentTime,o=e.bass[this.bgmStep%e.bass.length],n=e.lead[this.bgmStep%e.lead.length];if(o>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(mi(o),a),l.gain.setValueAtTime(.45,a),l.gain.exponentialRampToValueAtTime(.001,a+s/1e3*.92),r.connect(l).connect(this.bgmGain),r.start(a),r.stop(a+s/1e3)}if(n>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=e.wave,r.frequency.setValueAtTime(mi(n),a);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,a),l.gain.setValueAtTime(.22,a),l.gain.exponentialRampToValueAtTime(.001,a+s/1e3*.85),r.connect(c).connect(l).connect(this.bgmGain),r.start(a),r.stop(a+s/1e3)}this.bgmStep+=1},s)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,s,a="sine",o=.5,n){if(n&&!this.throttle(n,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const r=this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=a,l.frequency.setValueAtTime(Math.max(40,t),r),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e),r+s),c.gain.setValueAtTime(o,r),c.gain.exponentialRampToValueAtTime(.001,r+s),l.connect(c).connect(this.sfxGain),l.start(r),l.stop(r+s+.02)}noise(t,e=1200,s=.35,a){if(a&&!this.throttle(a,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const o=this.ctx.currentTime,n=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),l=r.getChannelData(0);for(let d=0;d<n;d++)l[d]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=r;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(e,o);const p=this.ctx.createGain();p.gain.setValueAtTime(s,o),p.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(p).connect(this.sfxGain),c.start(o)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,s)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),s*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,s)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),s*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,s,a){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(n).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const o=55+e*105+(s?42:0)+a*24;this.engineOsc.frequency.setTargetAtTime(o,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(s?.22:.12,this.ctx.currentTime,.05)}}const X=new go;function xo(i){return i==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const he=.115,gi=200;class bo{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const s=t.target;(!s||s.tagName!=="INPUT"&&s.tagName!=="TEXTAREA"&&s.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};jumpHold;upJumps;jumpHoldLeft=0;prevUp=!1;upJumping=!1;constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),this.jumpHold=t?.jumpHold??0,this.upJumps=t?.upJumps??!1,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.jumpHoldLeft=0,this.prevUp=this.upJumping=!1,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=he),t==="actionA"&&(this.state.actionABufferTimer=he),t==="actionB"&&(this.state.actionBBufferTimer=he)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const s=performance.now(),a=N=>N.some(F=>this.taps.has(F)&&(this.keys.has(F)||s-this.taps.get(F)<gi)),o=N=>N.some(F=>this.keys.has(F))||a(N),n=N=>this.touchFlags[N]||r(N),r=N=>s-(this.taps.get(`touch:${N}`)??-1/0)<gi;let l=0,c=0,h=!1,p=!1,d=!1,u=!1;const f=navigator.getGamepads?.()??[];for(const N of f){if(!N||!N.connected)continue;const F=N.axes[0]??0,Q=N.axes[1]??0;Math.abs(F)>.22&&(l=F),Math.abs(Q)>.22&&(c=-Q),N.buttons[14]?.pressed&&(l=-1),N.buttons[15]?.pressed&&(l=1),N.buttons[12]?.pressed&&(c=1),N.buttons[13]?.pressed&&(c=-1),N.buttons[0]?.pressed&&(h=!0),(N.buttons[2]?.pressed||N.buttons[1]?.pressed)&&(p=!0),(N.buttons[3]?.pressed||N.buttons[5]?.pressed)&&(d=!0),N.buttons[9]?.pressed&&(u=!0);break}const m=o(["ArrowLeft","KeyA"]),g=o(["ArrowRight","KeyD"]),y=o(["ArrowUp","KeyW"]),b=o(["ArrowDown","KeyS"]);e.left=m||n("left")||this.touchStickX<-.24||l<-.3,e.right=g||n("right")||this.touchStickX>.24||l>.3,e.up=y||n("up")||this.touchStickY>.32||c>.32,e.down=b||n("down")||this.touchStickY<-.32||c<-.32;let v=(g?1:0)-(m?1:0);Math.abs(this.touchStickX)>.15?v=this.touchStickX:n("right")?v=1:n("left")?v=-1:Math.abs(l)>.2&&(v=l),e.moveX=Math.max(-1,Math.min(1,v));let w=(y?1:0)-(b?1:0);Math.abs(this.touchStickY)>.15?w=this.touchStickY:n("up")?w=1:n("down")?w=-1:Math.abs(c)>.2&&(w=c),e.moveY=Math.max(-1,Math.min(1,w));const M=xo(this.keymapMode);let A=o(M.jump)||n("jump")||h,k=a(M.jump)||r("jump")||h&&!this.prevPad.jump;this.upJumps&&(e.up?!this.prevUp&&(this.upJumps===!0||this.upJumps())&&(this.upJumping=k=!0):this.upJumping=!1,this.prevUp=e.up,A||=this.upJumping),this.jumpHoldLeft=k&&!e.down?this.jumpHold:Math.max(0,this.jumpHoldLeft-t),A||=this.jumpHoldLeft>0;const z=o(M.actionA)||n("actionA")||p,E=a(M.actionA)||r("actionA")||p&&!this.prevPad.a,L=o(M.actionB)||n("actionB")||d,C=a(M.actionB)||r("actionB")||d&&!this.prevPad.b;return e.jumpHeld=A,e.jumpPressed=k,e.actionAHeld=z,e.actionAPressed=E,e.actionBHeld=L,e.actionBPressed=C,e.pausePressed=a(["Escape","KeyP"])||u&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=a(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,k?e.jumpBufferTimer=he:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),E?e.actionABufferTimer=he:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),C?e.actionBBufferTimer=he:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:h,a:p,b:d,start:u},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const s=document.createElement("div");s.className="r5-touch-deck",s.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const a=document.createElement("div");a.className="r5-touch-cluster r5-touch-dpad";const o=(r,l,c,h)=>{const p=document.createElement("button");p.type="button",p.className=`r5-tbtn ${l}`,p.textContent=r,p.setAttribute("aria-label",h);const d=()=>{this.touchFlags[c]=!1,p.classList.remove("is-active")};return p.addEventListener("pointerdown",u=>{u.preventDefault(),this.touchFlags[c]=!0,this.taps.set(`touch:${c}`,performance.now());try{p.setPointerCapture?.(u.pointerId)}catch{}p.classList.add("is-active")}),p.addEventListener("pointerup",d),p.addEventListener("pointercancel",d),p.addEventListener("lostpointercapture",d),p};if(e.layout==="race")a.classList.add("r5-dpad-race"),a.append(o("▲","r5-tbtn-sm","up","Lane Up"),o("▼","r5-tbtn-sm","down","Lane Down"),o("↺","r5-tbtn-sm","left","Pitch Back"),o("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){a.classList.add("r5-dpad-cross");const r=document.createElement("span"),l=document.createElement("span");a.append(r,o("▲","r5-tbtn-sm","up","Up"),l,o("◀","r5-tbtn-sm","left","Left"),o("▼","r5-tbtn-sm","down","Down"),o("▶","r5-tbtn-sm","right","Right"))}else a.classList.add("r5-dpad-lr"),a.append(o("◀","r5-tbtn-lg","left","Left"),o("▶","r5-tbtn-lg","right","Right"));const n=document.createElement("div");return n.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&n.append(o(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),n.append(o(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&n.append(o(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),s.append(a,n),t.appendChild(s),this.touchRoot=s,s}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}const Se=1/60,vo=4;class yo{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;pace=1;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let s=(e-this.lastTime)/1e3;if(this.lastTime=e,s<0&&(s=0),s>.1&&(s=.1),this.frameMs=this.frameMs*.9+s*1e3*.1,this.fpsAccum+=s,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,s);return}if(this.hitStopTimer>0){this.hitStopTimer-=s,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/Se,s);return}this.accumulator+=s*this.pace;const a=Math.ceil(vo*this.pace);let o=0;for(;this.accumulator>=Se&&o<a;)this.callbacks.fixedUpdate(Se),this.accumulator-=Se,o+=1;o>=a&&(this.accumulator=0);const n=Math.max(0,Math.min(1,this.accumulator/Se));this.callbacks.render(n,s)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let xi=!1;function wo(){if(xi)return;xi=!0;const i=document.createElement("style");i.textContent=`
    :root {
      --r5-bg: #0b1020;
      --r5-panel: rgba(15, 23, 42, 0.72);
      --r5-border: rgba(148, 163, 184, 0.25);
      --r5-text: #f1f5f9;
      --r5-muted: #94a3b8;
      --r5-accent: #38bdf8;
      --r5-gold: #fbbf24;
      --r5-ok: #34d399;
      --r5-bad: #fb7185;
      font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    html, body {
      margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden;
      background: var(--r5-bg); color: var(--r5-text);
      touch-action: none;
    }
    .r5-app {
      position: fixed; inset: 0; display: flex; flex-direction: column; overflow: hidden;
    }
    .r5-topbar {
      flex: 0 0 auto; z-index: 20;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 12px;
      padding-top: max(8px, env(safe-area-inset-top));
      background: linear-gradient(180deg, rgba(10,15,30,0.88), rgba(10,15,30,0.42));
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--r5-border);
    }
    .r5-bar-group { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: nowrap; }
    .r5-chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px; border-radius: 999px;
      background: rgba(30, 41, 59, 0.78);
      border: 1px solid var(--r5-border);
      font-size: 12px; font-weight: 700; letter-spacing: 0.02em;
      white-space: nowrap; color: var(--r5-text); text-decoration: none;
    }
    .r5-chip b { color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-icon-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      height: 34px; min-width: 34px; padding: 0 10px; border-radius: 10px;
      background: rgba(30, 41, 59, 0.85); color: var(--r5-text);
      border: 1px solid var(--r5-border); cursor: pointer;
      font-size: 12px; font-weight: 700; text-decoration: none;
      white-space: nowrap; flex-shrink: 0;
      transition: transform 0.1s ease, background 0.15s ease, border-color 0.15s ease;
    }
    .r5-icon-btn:hover { background: rgba(51, 65, 85, 0.92); border-color: var(--r5-accent); }
    .r5-icon-btn:active { transform: scale(0.94); }
    .r5-icon-btn.is-on {
      background: linear-gradient(135deg, rgba(14,165,233,0.38), rgba(52,211,153,0.34));
      border-color: var(--r5-ok); color: #d1fae5;
    }
    .r5-stage-wrap {
      position: relative; flex: 1 1 auto; min-height: 0; width: 100%; overflow: hidden;
    }
    .r5-canvas-mount { position: absolute; inset: 0; width: 100%; height: 100%; }
    .r5-screen-flash {
      position: absolute; inset: 0; z-index: 11; pointer-events: none;
      opacity: 0; transition: opacity 0.28s ease-out;
    }
    .r5-float-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 12; }
    .r5-float-text {
      position: absolute; transform: translate(-50%, -50%);
      font-weight: 900; letter-spacing: 0.03em;
      text-shadow: 0 2px 0 rgba(2,6,23,0.98), 0 -1px 0 rgba(2,6,23,0.9), 2px 0 0 rgba(2,6,23,0.9), -2px 0 0 rgba(2,6,23,0.9), 0 0 16px rgba(251,191,36,0.65);
      animation: r5FloatUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      white-space: nowrap;
    }
    @keyframes r5FloatUp {
      0% { opacity: 0; transform: translate(-50%, -30%) scale(0.55); }
      18% { opacity: 1; transform: translate(-50%, -75%) scale(1.22); }
      100% { opacity: 0; transform: translate(-50%, -185%) scale(0.96); }
    }
    .r5-banner-toast {
      position: absolute; top: 14px; left: 50%; transform: translateX(-50%);
      z-index: 18; padding: 8px 18px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.88); border: 1px solid var(--r5-accent);
      font-size: 13px; font-weight: 700; color: #e0f2fe; pointer-events: none;
      box-shadow: 0 10px 28px rgba(0,0,0,0.45);
      transition: opacity 0.25s ease, transform 0.25s ease;
      max-width: calc(100% - 24px); text-align: center;
    }
    .r5-banner-toast.is-hidden { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    .r5-extra-hud {
      position: absolute; top: 10px; left: 10px; right: 10px; z-index: 15;
      display: flex; justify-content: space-between; align-items: flex-start; pointer-events: none; gap: 8px;
    }
    .r5-extra-hud > * { pointer-events: auto; }
    .r5-controls-hint {
      position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
      z-index: 14; padding: 5px 12px; border-radius: 999px;
      background: rgba(15,23,42,0.62); border: 1px solid rgba(148,163,184,0.2);
      font-size: 11px; color: #cbd5e1; white-space: nowrap; pointer-events: none;
      backdrop-filter: blur(6px);
    }
    /* Ergonomic dedicated lower touch deck on mobile portrait — NEVER covers bottom floor! */
    .r5-touch-deck {
      flex: 0 0 auto; z-index: 22;
      display: none; align-items: center; justify-content: space-between;
      gap: 10px; padding: 10px 14px;
      padding-bottom: max(12px, env(safe-area-inset-bottom));
      background: linear-gradient(180deg, rgba(11,16,32,0.92), rgba(7,10,20,0.98));
      border-top: 1px solid var(--r5-border);
    }
    @media (max-width: 900px), (pointer: coarse) {
      .r5-touch-deck { display: flex; }
      .r5-controls-hint { display: none; }
    }
    .r5-touch-cluster { display: flex; align-items: center; gap: 8px; }
    .r5-dpad-cross { display: grid; grid-template-columns: repeat(3, 46px); grid-template-rows: repeat(2, 46px); gap: 5px; }
    .r5-dpad-race { display: grid; grid-template-columns: repeat(2, 52px); grid-template-rows: repeat(2, 48px); gap: 6px; }
    .r5-tbtn {
      display: inline-flex; align-items: center; justify-content: center;
      border-radius: 14px; border: 2px solid rgba(255,255,255,0.22);
      background: rgba(30, 41, 59, 0.92); color: #f8fafc;
      font-weight: 900; font-size: 15px; cursor: pointer;
      box-shadow: 0 4px 0 rgba(2,6,23,0.85);
      touch-action: none;
    }
    .r5-tbtn.is-active {
      transform: translateY(3px); box-shadow: 0 1px 0 rgba(2,6,23,0.9);
      background: var(--r5-accent); color: #082f49; border-color: #ffffff;
    }
    .r5-tbtn-lg { width: 58px; height: 58px; font-size: 20px; }
    .r5-tbtn-sm { width: 46px; height: 46px; font-size: 16px; }
    .r5-dpad-race .r5-tbtn-sm { width: 52px; height: 48px; }
    .r5-tbtn-act { min-width: 62px; height: 58px; padding: 0 12px; font-size: 12px; letter-spacing: 0.04em; border-radius: 18px; }
    .r5-tbtn-a { background: linear-gradient(180deg, rgba(14,165,233,0.72), rgba(2,132,199,0.86)); }
    .r5-tbtn-j { background: linear-gradient(180deg, rgba(52,211,153,0.78), rgba(5,150,105,0.9)); }
    .r5-tbtn-b { background: linear-gradient(180deg, rgba(245,158,11,0.78), rgba(217,119,6,0.9)); }

    /* Glassmorphic Overlay Modals */
    .r5-modal-backdrop {
      position: absolute; inset: 0; z-index: 30;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      background: rgba(5, 8, 20, 0.58);
      backdrop-filter: blur(8px);
      transition: opacity 0.2s ease;
    }
    .r5-modal-backdrop.is-hidden { display: none; }
    .r5-modal {
      width: min(560px, 100%); max-height: calc(100% - 20px); overflow-y: auto;
      padding: 22px 22px 20px; border-radius: 22px;
      background: linear-gradient(160deg, rgba(22, 33, 58, 0.96), rgba(11, 18, 36, 0.96));
      border: 1px solid rgba(148, 163, 184, 0.34);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.12);
      text-align: center;
    }
    .r5-modal h1, .r5-modal h2 {
      margin: 4px 0 6px; font-weight: 900; letter-spacing: -0.025em;
      font-size: clamp(22px, 4.5vw, 32px);
    }
    .r5-eyebrow {
      display: inline-block; padding: 4px 11px; border-radius: 999px;
      background: rgba(56, 189, 248, 0.16); color: #7dd3fc;
      font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      border: 1px solid rgba(56, 189, 248, 0.35);
    }
    .r5-modal p { margin: 8px 0 14px; font-size: 13.5px; color: #cbd5e1; line-height: 1.5; }
    .r5-btn-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 14px; }
    .r5-btn {
      padding: 11px 22px; border-radius: 13px; border: 0; cursor: pointer;
      font-weight: 800; font-size: 14px; letter-spacing: 0.02em;
      transition: transform 0.1s ease, filter 0.15s ease;
    }
    .r5-btn:hover { filter: brightness(1.08); }
    .r5-btn:active { transform: scale(0.96); }
    .r5-btn-primary {
      background: linear-gradient(135deg, var(--r5-accent), #2563eb); color: #ffffff;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.45);
    }
    .r5-btn-ok {
      background: linear-gradient(135deg, #34d399, #059669); color: #022c22;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.38);
    }
    .r5-btn-ghost {
      background: rgba(51, 65, 85, 0.85); color: #f1f5f9;
      border: 1px solid rgba(148,163,184,0.3);
    }
    .r5-stage-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
      gap: 8px; margin: 12px 0 4px;
    }
    .r5-stage-pill {
      padding: 9px 6px; border-radius: 12px; cursor: pointer;
      background: rgba(30, 41, 59, 0.82); border: 1px solid rgba(148,163,184,0.28);
      color: #f8fafc; font-weight: 800; font-size: 13px;
      display: flex; flex-direction: column; align-items: center; gap: 2px;
    }
    .r5-stage-pill.is-boss { border-color: #fb7185; background: rgba(136,19,55,0.42); }
    .r5-stage-pill:hover { border-color: var(--r5-accent); transform: translateY(-1px); }
    .r5-stage-pill small { font-size: 10px; color: #fbbf24; font-weight: 700; }
    .r5-stat-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0;
    }
    .r5-stat-box {
      padding: 10px 8px; border-radius: 12px; background: rgba(30,41,59,0.7);
      border: 1px solid rgba(148,163,184,0.22);
    }
    .r5-stat-box b { display: block; font-size: 20px; color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-stat-box span { font-size: 11px; color: var(--r5-muted); }

    /* Editor Toolbar */
    .r5-editor-bar {
      position: absolute; bottom: 8px; left: 8px; right: 8px; z-index: 25;
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px; justify-content: center;
      padding: 8px 10px; border-radius: 14px;
      background: rgba(11, 18, 36, 0.92); border: 1px solid rgba(148,163,184,0.34);
      backdrop-filter: blur(10px);
    }
    .r5-editor-bar.is-hidden { display: none; }
    .r5-ed-btn {
      padding: 6px 10px; border-radius: 9px; border: 1px solid rgba(148,163,184,0.3);
      background: rgba(30,41,59,0.9); color: #f8fafc; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .r5-ed-btn.is-active { background: var(--r5-accent); color: #082f49; border-color: #fff; }
    @media (max-width: 680px) {
      .r5-topbar { flex-wrap: wrap; padding: 6px 8px; gap: 5px; }
      .r5-bar-group { flex-wrap: wrap; gap: 4px; }
      .r5-chip { padding: 4px 7px; font-size: 11px; flex-shrink: 0; }
      .r5-icon-btn { height: 29px; min-width: 29px; padding: 0 8px; font-size: 11px; }
      .r5-banner-toast { top: 46px; font-size: 12px; padding: 6px 12px; }
    }
  `,document.head.appendChild(i)}class ko{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){wo(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const s=document.createElement("div");s.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",s.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const a=document.createElement("div");if(a.className="r5-bar-group",t.autoActionLabel){const l=K.getSettings().autoAction[t.gameId],c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${l?"is-on":""}`,c.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,c.onclick=()=>{X.unlock();const h=!K.getSettings().autoAction[t.gameId];K.setAutoAction(t.gameId,h),c.classList.toggle("is-on",h),c.textContent=`${t.autoActionLabel}: ${h?"ON":"OFF"}`,t.onAutoActionToggle?.(h)},this.autoBtn=c,a.append(c)}if(t.extraTopButton){const r=document.createElement("button");r.type="button",r.className="r5-icon-btn",r.textContent=t.extraTopButton.label,r.onclick=()=>{X.unlock(),t.extraTopButton?.onClick()},a.append(r)}if(t.onVisualTierToggle){const r=K.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${r==="ultra"?"is-on":""}`,l.textContent=r==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{X.unlock();const c=(K.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";K.updateSettings({visualTier:c}),l.classList.toggle("is-on",c==="ultra"),l.textContent=c==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(c)},this.tierBtn=l,a.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=X.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{X.unlock();const r=X.toggleMute();this.muteBtn.textContent=r?"🔇":"🔊"};const o=document.createElement("button");o.type="button",o.className="r5-icon-btn",o.textContent="⏸",o.setAttribute("aria-label","Pause"),o.onclick=()=>{X.unlock(),t.onPauseToggle(!0)},a.append(this.muteBtn,o),e.append(s,a),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const n=document.createElement("div");n.className="r5-controls-hint",n.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,n,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const s=document.createElement("div");return s.className="r5-chip",s.innerHTML=`<span>${t}</span> <b>${e}</b>`,s}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=K.getProgress(this.cfg.gameId),s=new Set(this.cfg.bossStages??[]);let a="";for(let n=0;n<this.cfg.stageCount;n++){const r=this.cfg.stageLabels?.[n]??`${n+1}`,l=e.starsByStage[n]??0,c=l>0?"★".repeat(l)+"☆".repeat(3-l):s.has(n)?"BOSS":"PLAY";a+=`<button type="button" class="r5-stage-pill ${s.has(n)?"is-boss":""}" data-stage="${n}"><span>${r}</span><small>${c}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${e.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(e.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(e.starsByStage).reduce((n,r)=>n+r,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${a}</div>
      <div class="r5-btn-row" id="r5-title-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-play-btn">▶ PLAY STAGE 1</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{X.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(n=>{n.addEventListener("click",()=>{X.unlock();const r=Number(n.dataset.stage);this.hideModal(),this.cfg.onStartStage(r)})});const o=this.modalEl.querySelector("#r5-title-actions");if(o&&t)for(const n of t){const r=document.createElement("button");r.type="button",r.className="r5-btn r5-btn-ghost",r.textContent=n.label,r.onclick=()=>{X.unlock(),this.hideModal(),n.onClick()},o.appendChild(r)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const s=this.modalEl.querySelector("#r5-resume-btn");!s||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),s.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),s=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([a,o])=>`<div class="r5-stat-box"><b>${o}</b><span>${a}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${s}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{X.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{X.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${K.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{X.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{X.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}const bi=new URLSearchParams(globalThis.location?.search??""),vi=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,yi=(i,t)=>bi.has(i)?bi.get(i)!=="0":t,Mo=[-.45,1,.75],bt={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},So=1511695,O={touch:vi,lite:yi("lite",vi),shadows:yi("shadow",!0)},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},To={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function pa(i){const t=new DataView(i);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),a=20+e+8,o=r=>{const l=s.accessors[r],c=s.bufferViews[l.bufferView],h=zo[l.componentType],p=c.byteStride?c.byteStride/h.BYTES_PER_ELEMENT:Ao[l.type];return{array:new h(i,a+(c.byteOffset??0)+(l.byteOffset??0),l.count*p),size:p,normalized:!!l.normalized}},n={};for(const r of s.nodes){const l=s.meshes[r.mesh],{attributes:c,indices:h}=l.primitives[0],p=new Me,d=o(c.POSITION),u=r.scale?.[0]??1,f=new Float32Array(d.array.length/d.size*3);for(let m=0,g=0;m<d.array.length;m+=d.size,g+=3)f[g]=d.array[m]*u,f[g+1]=d.array[m+1]*u,f[g+2]=d.array[m+2]*u;p.setAttribute("position",new gt(f,3));for(const[m,g]of Object.entries(To)){const y=o(c[m]);p.setAttribute(g,new gt(y.array,y.size,y.normalized))}p.setIndex(new gt(o(h).array,1)),p.userData=l.extras??{},p.computeBoundingSphere(),n[l.name]=p}return n}const Eo=()=>location.pathname.includes("/games/")?"../models/":"./models/";class Ys extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}async function Po(i,t){const e=new Ys;return await Promise.all(t.map(async s=>{const a=async n=>{const r=await fetch(`${Eo()}${i}/${s}${n}.glb`),l=r.headers.get("content-type")??"";return r.ok&&!l.includes("text/html")?r.arrayBuffer():null},o=O.lite&&await a(".lite")||await a("");if(!o)throw new Error(`models/${i}/${s}.glb is missing: run node art/build.mjs ${i} ${s}`);for(const[n,r]of Object.entries(pa(o))){if(e.has(n))throw new Error(`two models are called ${n}`);e.set(n,r)}})),e}fi.tonemapping_pars_fragment=fi.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = max(vec3(0.0), mix(vec3(l), color, 0.98));
    color *= mix(vec3(1.0, 0.98, 1.03), vec3(1.0), smoothstep(0.02, 0.45, l));
    float p = max(color.r, max(color.g, color.b));
    if (p > 0.7) {
      float n = 0.7 + 0.3 * (1.0 - exp(-(p - 0.7) / 0.3));
      color *= n / p;
      color = mix(color, vec3(n), 1.0 - 1.0 / (0.25 * (p - n) + 1.0));
    }
    return color;
  }`);const ae=O.touch?4:8,pe=i=>new $t(i),dt={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Xt(...Mo).normalize()},uSunColor:{value:pe(bt.sun).multiplyScalar(bt.sunPower)},uSky:{value:pe(bt.sky).multiplyScalar(bt.skyPower)},uBounce:{value:pe(bt.bounce).multiplyScalar(bt.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:pe(3818070)},uMirrorMid:{value:pe(15986922)},uMirrorHigh:{value:pe(6262736)},uPoolPos:{value:Array.from({length:ae},()=>new Gs(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:ae},()=>new Xt)}};function Co({sun:i=bt.sun,sunPower:t=bt.sunPower,sky:e=bt.sky,skyPower:s=bt.skyPower,bounce:a=bt.bounce,bouncePower:o=bt.bouncePower,dir:n,mirror:r}={}){n&&dt.uSunDir.value.set(...n).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,c)=>dt[l].value.set(r[c])),dt.uSunColor.value.set(i).multiplyScalar(t),dt.uSky.value.set(e).multiplyScalar(s),dt.uBounce.value.set(a).multiplyScalar(o)}function Lo(i,t){dt.uInkWidth.value=i*t}function Fo(i){i.toneMapping=Wa,i.toneMappingExposure=1,i.shadowMap.enabled=O.shadows,i.shadowMap.type=Xa,i.info.autoReset=!1}const qt=`
  uniform float uTime;
  uniform sampler2D uNoise;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSky;
  uniform vec3 uBounce;
  uniform float uCloud;
  uniform vec3 uMirrorLow;
  uniform vec3 uMirrorMid;
  uniform vec3 uMirrorHigh;
  uniform vec4 uPoolPos[${ae}];
  uniform vec3 uPoolCol[${ae}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${ae}; i++) {
      vec3 d = uPoolPos[i].xyz - p;
      float q = dot(d, d);
      float fall = max(0.0, 1.0 - q * uPoolPos[i].w);
      sum += uPoolCol[i] * fall * fall * (0.3 + 0.7 * max(0.0, dot(n, d) * inversesqrt(q + 1.0)));
    }
    return sum;
  }

  float cloudShade(vec2 xz) {
    float c = texture2D(uNoise, xz / 2600.0 + vec2(uTime * 0.006, uTime * 0.004)).r;
    return 1.0 - uCloud * smoothstep(0.50, 0.70, c);
  }

  vec3 ambient(vec3 n) {
    return mix(uBounce, uSky, n.y * 0.5 + 0.5);
  }

  /** What polished metal sees: floor, bright horizon, sky (setLight mirror). */
  vec3 skyMirror(vec3 r) {
    vec3 c = mix(uMirrorLow, uMirrorMid, smoothstep(-0.30, 0.10, r.y));
    return mix(c, uMirrorHigh, smoothstep(0.10, 0.80, r.y));
  }
`,Qs=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,Js=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  /** 1 in the sun, 0 in shadow. Bilinear 2x2 compare, 4 reads; desktop adds a second ring. */
  float sunShadow() {
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      c.z += directionalLightShadows[0].shadowBias;
      vec2 size = directionalLightShadows[0].shadowMapSize;
      vec2 t = c.xy * size - 0.5;
      vec2 f = fract(t);
      vec2 o = (floor(t) + 0.5) / size;
      vec2 e = 1.0 / size;
      #define S(x, y) step(c.z, unpackRGBAToDepth(texture2D(directionalShadowMap[0], o + e * vec2(x, y))))
      ${O.touch?`
      return mix(mix(S(0.0, 0.0), S(1.0, 0.0), f.x), mix(S(0.0, 1.0), S(1.0, 1.0), f.x), f.y);`:`
      vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x);
      vec4 wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
      float sum = 0.0;
      sum += wy.x * dot(wx, vec4(S(-1.0, -1.0), S(0.0, -1.0), S(1.0, -1.0), S(2.0, -1.0)));
      sum += wy.y * dot(wx, vec4(S(-1.0, 0.0), S(0.0, 0.0), S(1.0, 0.0), S(2.0, 0.0)));
      sum += wy.z * dot(wx, vec4(S(-1.0, 1.0), S(0.0, 1.0), S(1.0, 1.0), S(2.0, 1.0)));
      sum += wy.w * dot(wx, vec4(S(-1.0, 2.0), S(0.0, 2.0), S(1.0, 2.0), S(2.0, 2.0)));
      return sum / 9.0;`}
      #undef S
    #else
      return 1.0;
    #endif
  }
`;function xe({uniforms:i={},...t}){return new Ft({lights:!0,uniforms:{...Ka.clone(Ya.lights),...dt,...i},...t})}class No{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,e,s,a,{power:o=2,radius:n=4,life:r=.25,delay:l=0,rise:c=.02,flicker:h=0}={}){this.flashes.push({x:t,y:e,z:s,color:a,power:o,radius:n,life:r,born:this.now+l,rise:c,flicker:h}),this.flashes.length>64&&this.flashes.shift()}hold(t,e,s,a,o,n){this.held.push({x:t,y:e,z:s,color:a,level:o,radius:n})}frame(t,e){this.now=t,this.flashes=this.flashes.filter(o=>t-o.born<o.life);const s=this.held;for(const o of this.flashes){const n=t-o.born;if(n<0)continue;const r=n/o.life,l=o.flicker?1-o.flicker*(.5+.5*Math.sin(n*71+o.x)):1;s.push({x:o.x,y:o.y,z:o.z,color:o.color,radius:o.radius,level:o.power*Math.min(1,n/o.rise+.35)*(1-r)*(1-r)*l})}const a=o=>o.level*o.radius/(this.nearby+Math.hypot(o.x-e.x,o.z-e.z));s.length>ae&&s.sort((o,n)=>a(n)-a(o));for(let o=0;o<ae;o++){const n=s[o],r=dt.uPoolPos.value[o],l=dt.uPoolCol.value[o];n?(r.set(n.x,n.y,n.z,1/(n.radius*n.radius)),l.set(n.color[0]*n.level,n.color[1]*n.level,n.color[2]*n.level)):l.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const Ro=6.5,Zs=`
  attribute vec4 aMat;
  attribute vec4 aPivot;
  #ifdef USE_INSTANCING
    attribute vec4 iAnim; // phase, stride 0..1, recoil -1..1, flash 0..1 (heat of the cracks when char > 0)
    attribute vec4 iMore; // spin, steer, char 0..1, open 0..1
    #define PLACE m[3].xz
  #else
    #define PLACE position.xz
    const vec4 iAnim = vec4(0.0);
    const vec4 iMore = vec4(0.0);
  #endif

  vec2 turn(vec2 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }

  void animatePart(inout vec3 p, inout vec3 n, float time, vec2 place) {
    if (iMore.z > 0.0) { // plates buckled by the blast, differently for every wreck
      vec3 w = sin(p.yzx * vec3(0.27, 0.19, 0.23) + place.xyx * 0.37) + 0.5 * sin(p.zxy * vec3(0.51, 0.63, 0.47) + place.yxy * 0.21);
      p += w * 1.5 * iMore.z * smoothstep(1.0, 9.0, p.y);
      n = normalize(n + w.zxy * 0.28 * iMore.z);
    }
    float part = floor(aMat.x * 255.0 + 0.5);
    vec3 o = aPivot.xyz / 64.0;
    float rate = aPivot.w / 256.0;
    vec3 q = p - o;
    float stride = iAnim.y;
    if (part < 0.5) {
      // torso: see below
    } else if (part < 4.5) {
      float side = part == 1.0 || part == 4.0 ? 0.0 : 3.14159;
      float a = sin(iAnim.x + side) * 0.9 * stride * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
      if (part < 2.5) {
        p.y += max(0.0, cos(iAnim.x + side)) * 3.2 * stride;
        return;
      }
    } else if (part < 5.5) {
      p.x -= max(0.0, iAnim.z * sign(rate)) * abs(rate);
    } else if (part < 6.5) {
      float w = max(0.0, q.y) * 0.05 * rate;
      p.x += sin(time * 1.7 + place.y * 0.021 + place.x * 0.013 + q.y * 0.03) * w;
      p.z += cos(time * 1.3 + place.x * 0.017) * w * 0.6;
      return;
    } else if (part < 7.5 || part == 12.0) {
      float a = -iAnim.x * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      if (part == 12.0) {
        q.xz = turn(q.xz, iMore.y);
        n.xz = turn(n.xz, iMore.y);
      }
      p = o + q;
    } else if (part == 9.0) {
      float a = time * rate + iMore.x;
      q.xz = turn(q.xz, a);
      n.xz = turn(n.xz, a);
      p = o + q;
    } else if (part == 10.0) {
      float a = iMore.x * rate;
      q.yz = turn(q.yz, a);
      n.yz = turn(n.yz, a);
      p = o + q;
      p.x -= abs(iAnim.z) * 3.0;
    } else if (part == 13.0) {
      float a = iMore.w * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
    }
    if (stride > 0.0) { // running: bob, lean into it, twist the shoulders
      float twist = sin(iAnim.x) * 0.13 * stride;
      p.xz = turn(p.xz, twist);
      n.xz = turn(n.xz, twist);
      p.x += (p.y - 12.0) * 0.12 * stride;
      p.y += abs(cos(iAnim.x)) * 1.7 * stride;
    }
  }
`,Io=`
  ${Qs}
  ${qt}
  ${Zs}
  attribute vec4 aColor;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;  // ao, gloss, metal, glow
  varying vec4 vFx;   // flash, char, tread coordinate, cloud shade
  varying vec3 vPool;
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec3 p = position;
    vec3 n = normal;
    animatePart(p, n, uTime, PLACE);
    vec4 world = m * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormalW = mat3(m) * n / length(m[0].xyz);
    vObj = position;
    vColor = aColor.rgb;
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor;
    #endif
    float part = floor(aMat.x * 255.0 + 0.5);
    float glow = aMat.w;
    if (part == 11.0) glow *= step(0.45, fract(uTime * aPivot.w / 256.0 + m[3].x * 0.013));
    if (part == 14.0) {
      float at = aPivot.w / 256.0;
      glow *= 1.6 * (at < 0.97 ? smoothstep(at, at + 0.05, iMore.w) : iMore.w * iMore.w);
    }
    vMat = vec4(aColor.a, aMat.y, aMat.z, glow);
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${Ro.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Bo=`
  ${Js}
  ${qt}
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;
  varying vec4 vFx;
  varying vec3 vPool;
  void main() {
    // Bevel corners carry the normals of the flat faces they join, so the interpolated normal is
    // shorter than 1 exactly on rounded edges. That is where paint wears off.
    float len2 = dot(vNormalW, vNormalW);
    vec3 n = vNormalW * inversesqrt(len2);
    float edge = smoothstep(0.08, 0.40, 1.0 - len2);
    vec3 v = normalize(cameraPosition - vWorld);
    float gloss = vMat.y;
    float metal = vMat.z;

    vec4 noise = texture2D(uNoise, vObj.xz * 0.017 + vObj.y * vec2(0.011, 0.007));
    vec3 albedo = vColor * (0.80 + 0.40 * noise.r) * (0.92 + 0.16 * noise.g);
    albedo = mix(albedo, albedo * 1.7 + 0.035, edge * (0.35 + 0.65 * noise.g) * (0.35 + gloss));

    if (vFx.z > -9000.0) { // track links
      float t = fract(vFx.z);
      float w = fwidth(vFx.z) * 0.8 + 0.06;
      float link = smoothstep(0.0, w, t) * smoothstep(0.72, 0.72 - w, t);
      albedo *= mix(0.28, 1.0, link) * (1.0 + 0.9 * smoothstep(0.3 + w, 0.02, t) * link);
      gloss *= link;
    }

    // Burnt things use the flash channel as heat: glowing cracks that cool down.
    float burnt = vFx.y;
    float hot = 0.0;
    if (burnt > 0.0) {
      vec4 fine = texture2D(uNoise, vObj.xz * 0.031 + vObj.y * vec2(0.023, 0.041));
      float soot = smoothstep(0.0, 0.35, burnt * 1.5 - noise.b * 0.6);
      albedo = mix(albedo, vec3(0.030, 0.024, 0.021) * (0.5 + fine.g), soot * 0.92);
      gloss *= 1.0 - soot * 0.8;
      metal *= 1.0 - soot;
      hot = smoothstep(0.11, 0.0, fine.a) * smoothstep(0.66, 0.92, noise.b * 0.6 + noise.r * 0.5 + vFx.x * 0.12) * vFx.x;
    }

    float ndl = dot(n, uSunDir);
    float sun = clamp(ndl * 1.06 + 0.04, 0.0, 1.0) * vFx.w;
    if (sun > 0.0) sun *= sunShadow();
    float ao = vMat.x * mix(0.62, 1.0, smoothstep(0.0, 16.0, vObj.y));
    vec3 fill = ambient(n) * ao + vPool * (0.4 + 0.6 * ao);
    vec3 lit = albedo * (1.0 - metal * 0.55) * (uSunColor * sun + fill);

    vec3 h = normalize(uSunDir + v);
    float power = mix(10.0, 110.0, gloss * gloss);
    float spec = pow(max(dot(n, h), 0.0), power) * (0.25 + gloss * gloss * 3.2) * sun * gloss;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 tint = mix(vec3(0.05), albedo * 1.5 + 0.02, metal);
    vec3 mirror = skyMirror(reflect(-v, n)) * (tint + fresnel * 0.35 * gloss) * gloss * (0.35 + 0.65 * ao);
    lit += mirror * (0.45 + 0.55 * sun) * 0.72 + uSunColor * spec * mix(vec3(0.55), tint * 1.4 + 0.12, metal);
    lit += albedo * fresnel * uSky * 0.7 * ao;

    lit += vColor * vMat.w * 1.9 * (1.0 - burnt);
    lit += vec3(1.7, 0.36, 0.03) * hot;
    if (burnt == 0.0) lit += (lit * 0.9 + vec3(0.34, 0.30, 0.22)) * vFx.x; // struck: brighter, but the shapes stay readable
    gl_FragColor = vec4(lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function da(i={}){return xe({vertexShader:Io,fragmentShader:Bo,...i})}function Do({color:i=So,width:t=1,...e}={}){return new Ft({...e,side:js,shadowSide:js,uniforms:{...dt,uInk:{value:new $t(i)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${Zs}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = aSmooth.xyz;
        animatePart(p, n, uTime, PLACE);
        vTone = aColor.rgb;
        vec4 world = m * vec4(p, 1.0);
        vec3 push = normalize(mat3(m) * n) * uWidth * uInkWidth * aSmooth.w;
        push.y = max(push.y, -0.4 * max(0.0, p.y) * length(m[1].xyz)); // never below the feet, where it would flicker
        world.xyz += push;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 uInk;
      varying vec3 vTone;
      void main() {
        gl_FragColor = vec4(uInk + vTone * 0.05, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}let wi=null;function Oo(){return wi??=new Ft({side:js,uniforms:{uTime:dt.uTime},vertexShader:`
      uniform float uTime;
      ${Zs}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = vec3(0.0, 1.0, 0.0);
        animatePart(p, n, uTime, PLACE);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
      }`,fragmentShader:`
      #include <packing>
      void main() {
        gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
      }`}),wi}function ua(i,t=0,e=1/0){const s=new Me;for(const[a,o]of Object.entries(i.attributes))s.setAttribute(a,o);return s.setIndex(i.index),s.boundingSphere=i.boundingSphere,s.userData=i.userData,s.setDrawRange(t,e),s}const Go=i=>ua(i,i.userData.skip??0),jo=i=>ua(i,0,i.userData.inkCount??1/0),ki=Object.freeze({});class os{constructor(t,e,s,{cap:a=48,outline:o=null,shadow:n=!0,order:r=0}={}){const l=Go(e);this.cap=a,this.count=0;const c=p=>new vt(new Float32Array(a*p),p).setUsage(Ct);this.anim=c(4),this.more=c(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new be(l,s,a),this.mesh.instanceMatrix.setUsage(Ct),this.mesh.instanceColor=c(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let h=this.mesh;o&&(h=new be(jo(l),o,a),h.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(h)),h.customDepthMaterial=Oo(),h.castShadow=n;for(const p of this.meshes)p.frustumCulled=!1,p.visible=!1,p.matrixAutoUpdate=!1,p.renderOrder=r,t.add(p)}begin(){this.count=0}add(t,e,s,a,o=ki){if(this.count>=this.cap)return;const{tilt:n=0,roll:r=0}=o,l=o.scale??1,c=o.sx??l,h=o.sy??l,p=this.mesh.instanceMatrix.array,d=this.count*16,u=Math.cos(a),f=Math.sin(a),m=Math.cos(n),g=Math.sin(n),y=Math.cos(r),b=Math.sin(r),v=-u*g,w=-f*g;p[d]=u*m*c,p[d+1]=g*c,p[d+2]=f*m*c,p[d+3]=0,p[d+4]=(v*y-f*b)*h,p[d+5]=m*y*h,p[d+6]=(w*y+u*b)*h,p[d+7]=0,p[d+8]=(-f*y-v*b)*l,p[d+9]=-m*b*l,p[d+10]=(u*y-w*b)*l,p[d+11]=0,p[d+12]=t,p[d+13]=e,p[d+14]=s,p[d+15]=1,this.fill(o)}addTurned(t,e,s,a,o=ki){if(this.count>=this.cap)return;const{scale:n=1}=o,r=this.mesh.instanceMatrix.array,l=this.count*16,{x:c,y:h,z:p,w:d}=a;r[l]=(1-2*(h*h+p*p))*n,r[l+1]=2*(c*h+p*d)*n,r[l+2]=2*(c*p-h*d)*n,r[l+3]=0,r[l+4]=2*(c*h-p*d)*n,r[l+5]=(1-2*(c*c+p*p))*n,r[l+6]=2*(h*p+c*d)*n,r[l+7]=0,r[l+8]=2*(c*p+h*d)*n,r[l+9]=2*(h*p-c*d)*n,r[l+10]=(1-2*(c*c+h*h))*n,r[l+11]=0,r[l+12]=t,r[l+13]=e,r[l+14]=s,r[l+15]=1,this.fill(o)}fill({phase:t=0,stride:e=0,recoil:s=0,flash:a=0,spin:o=0,steer:n=0,char:r=0,open:l=0,tint:c=null}){const h=this.count++,p=this.anim.array;p[h*4]=t,p[h*4+1]=e,p[h*4+2]=s,p[h*4+3]=a;const d=this.more.array;d[h*4]=o,d[h*4+1]=n,d[h*4+2]=r,d[h*4+3]=l;const u=this.mesh.instanceColor.array;u[h*3]=c?c[0]:1,u[h*3+1]=c?c[1]:1,u[h*3+2]=c?c[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(Oe(this.mesh.instanceMatrix,t),Oe(this.mesh.instanceColor,t),Oe(this.anim,t),Oe(this.more,t))}}function Oe(i,t){const e=i.live??={start:0,count:0};e.count=t*i.itemSize,i.clearUpdateRanges(),i.updateRanges.push(e),i.needsUpdate=!0}function $s(i,t,e){let s=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function Ge(i,t,e,s,a){const o=i/t,n=new Float32Array(t*t),r=new Float32Array(t*t);for(let l=0;l<n.length;l++){const c=$s(l%t,Math.floor(l/t),e)*Math.PI*2;n[l]=Math.cos(c),r[l]=Math.sin(c)}for(let l=0;l<i;l++){const c=l/o,h=Math.floor(c),p=c-h,d=p*p*p*(p*(p*6-15)+10),u=h%t*t,f=(h+1)%t*t;for(let m=0;m<i;m++){const g=m/o,y=Math.floor(g),b=g-y,v=b*b*b*(b*(b*6-15)+10),w=y%t,M=(y+1)%t,A=n[u+w]*b+r[u+w]*p,k=n[u+M]*(b-1)+r[u+M]*p,z=n[f+w]*b+r[f+w]*(p-1),E=n[f+M]*(b-1)+r[f+M]*(p-1);s[l*i+m]+=a*(A+(k-A)*v+(z+(E-z)*v-A-(k-A)*v)*d)}}}function Mi(i,t,e,s,a){const o=i/t;for(let n=0;n<i;n++){const r=n/o,l=Math.floor(r);for(let c=0;c<i;c++){const h=c/o,p=Math.floor(h);let d=9,u=9;for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){const g=(p+m+t)%t,y=(l+f+t)%t,b=p+m+$s(g,y,e)-h,v=l+f+$s(g,y,e+1)-r,w=b*b+v*v;w<d?(u=d,d=w):w<u&&(u=w)}s[n*i+c]=a?Math.sqrt(u)-Math.sqrt(d):-Math.sqrt(d)}}}function je(i,t,e){let s=1/0,a=-1/0;for(const o of i)o<s&&(s=o),o>a&&(a=o);for(let o=0;o<i.length;o++)t[o*4+e]=Math.round((i[o]-s)/(a-s)*255)}function qo(i=256,t=7){const e=new Uint8Array(i*i*4),s=()=>new Float32Array(i*i),a=s();[4,8,16,32,64].forEach((c,h)=>Ge(i,c,t+h,a,.55**h)),je(a,e,0);const o=s();Ge(i,32,t+11,o,.7),Ge(i,64,t+12,o,.8),Ge(i,128,t+13,o,1),je(o,e,1);const n=s();Mi(i,8,t+21,n,!1),je(n,e,2);const r=s();Mi(i,7,t+31,r,!0),je(r,e,3);const l=new Ks(e,i,i);return l.wrapS=l.wrapT=aa,l.magFilter=oa,l.minFilter=na,l.generateMipmaps=!0,l.needsUpdate=!0,l}const ve=1.4,D=1/60,I=4,Z=2,B=.735,zt=i=>(i-(I-1)/2)*Z,Tt=15,ws=3,ks=12,Si=6,$o=9,Dt=[[0,0,0],[1,0,0]],wt={A:{label:"Small bump",length:10,lanes:Tt,kind:"hill",knots:[[0,0,0],[.5,1.2,0],[1,0,0]]},B:{label:"Hill",length:14,lanes:Tt,kind:"hill",knots:[[0,0,0],[.5,2.2,0],[1,0,0]]},C:{label:"Big hill",length:18,lanes:Tt,kind:"hill",knots:[[0,0,0],[.5,3.4,0],[1,0,0]]},D:{label:"Long rise",length:18,lanes:Tt,kind:"hill",knots:[[0,0,0],[.5,1.4,0],[1,0,0]]},E:{label:"Kicker",length:10,lanes:Tt,kind:"jump",knots:[[0,0,0],[.66,2.4,.72,-.9],[1,0,0]]},F:{label:"Double",length:22,lanes:Tt,kind:"jump",knots:[[0,0,0],[.27,2.3,.62,-.9],[.42,.5,0],[.62,2.1,0],[1,0,0]]},G:{label:"Whoops",length:15,lanes:Tt,kind:"hill",knots:[[0,0,0],[1/6,.75,0],[2/6,.05,0],[3/6,.75,0],[4/6,.05,0],[5/6,.75,0],[1,0,0]]},H:{label:"Super jump",length:36,lanes:Tt,kind:"jump",knots:[[0,0,0],[.29,4.3,.8,-1],[.42,1.2,0],[.62,3.6,0],[1,0,0]]},I:{label:"Bar, far",length:8,lanes:ws,kind:"bar",knots:Dt},J:{label:"Bar, near",length:8,lanes:ks,kind:"bar",knots:Dt},K:{label:"Mud, middle",length:12,lanes:Si,kind:"mud",knots:Dt},L:{label:"Mud, sides",length:12,lanes:$o,kind:"mud",knots:Dt},M:{label:"Nitro strip, far",length:8,lanes:ws,kind:"cool",knots:Dt},N:{label:"Nitro strip, near",length:8,lanes:ks,kind:"cool",knots:Dt},O:{label:"Rough, far",length:10,lanes:ws,kind:"rough",knots:Dt},P:{label:"Rough, near",length:10,lanes:ks,kind:"rough",knots:Dt},Q:{label:"Gap",length:15,lanes:Tt,kind:"gap",knots:[[0,0,0],[.2,.9,.42,-1.56],[.3,-.8,0],[.72,-.8,0],[.84,.25,0],[1,0,0]]},R:{label:"Tabletop",length:24,lanes:Tt,kind:"jump",knots:[[0,0,0],[.25,2.6,.55,0],[.7,2.6,0],[1,0,0]]},S:{label:"Bridge",length:30,lanes:Si,kind:"bridge",knots:[[0,0,0],[.24,3,0],[.76,3,0],[1,0,0]]}},_o=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S"],Vo=16,Uo=14,Ho={y:0,slope:0,ground:"dirt",bar:!1};function Wo(i){const t=[];let e=Vo;for(let a=0;a<i.pieces.length;a++){const o=i.pieces[a],n=wt[o].length;t.push({code:o,start:e,end:e+n}),e+=n}const s=e+Uo;return{def:i,lap:s,total:s*i.laps,segments:t}}function qe(i){return i.y=0,i.slope=0,i.ground="dirt",i.bar=!1,i}function Xo(i,t,e,s){const a=i.length-1;if(e<=i[0][0]){s.y=i[0][1],s.slope=i[0][3]!==void 0?i[0][3]:i[0][2];return}if(e>=i[a][0]){s.y=i[a][1],s.slope=i[a][2];return}let o=0;for(let E=0;E<a;E++)if(e<i[E+1][0]){o=E;break}const n=i[o],r=i[o+1],l=r[0]-n[0],c=l*t,h=(e-n[0])/l,p=h*h,d=p*h,u=n[1],f=r[1],m=(n[3]!==void 0?n[3]:n[2])*c,g=r[2]*c,y=2*d-3*p+1,b=d-2*p+h,v=-2*d+3*p,w=d-p;s.y=y*u+b*m+v*f+w*g;const M=6*p-6*h,A=3*p-4*h+1,k=-6*p+6*h,z=3*p-2*h;s.slope=(M*u+A*m+k*f+z*g)/c}function nt(i,t,e,s){const a=i.segments,o=a.length;if(o===0)return qe(s);const n=i.lap;let r=t%n;if(r<0&&(r+=n),r>=n&&(r=0),r<a[0].start||r>=a[o-1].end)return qe(s);let l=0,c=o-1,h;for(;l<=c;){const g=l+c>>>1,y=a[g];if(r<y.start)c=g-1;else if(r>=y.end)l=g+1;else{h=y;break}}if(!h)return qe(s);const p=e<0?0:e>=I?I-1:e|0,d=wt[h.code];if((d.lanes&1<<p)===0)return qe(s);const u=(r-h.start)/d.length;d.knots===Dt?(s.y=0,s.slope=0):Xo(d.knots,d.length,u,s);let f="dirt",m=!1;switch(d.kind){case"bar":m=u>=.42&&u<=.58;break;case"mud":u>=.08&&u<=.92&&(f="mud");break;case"cool":u>=.1&&u<=.9&&(f="cool");break;case"rough":u>=.08&&u<=.92&&(f="rough");break;case"gap":u>=.27&&u<=.75&&(f="rough");break}return s.ground=f,s.bar=m,s}function j(i,t,e){return nt(i,t,e,Ho).y}function ds(i,t){let e=2166136261;for(let a=0;a<i.length;a++)e^=i[a].charCodeAt(0),e=Math.imul(e,16777619);e^=58,e=Math.imul(e,16777619);let s=t|0;for(let a=0;a<4;a++)e^=s&255,e=Math.imul(e,16777619),s>>>=8;return(e>>>0).toString(16).padStart(8,"0")}const At=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),ti={125:{label:"125 Light",top:.975,pull:1.18,burn:.86,spin:1.2},250:{label:"250 Balanced",top:1,pull:1,burn:1,spin:1},450:{label:"450 Power",top:1.03,pull:.97,burn:1.15,spin:.86}},zi=Math.PI/180,x={gravity:26,gasTop:15.5,turboTop:20.5,kGas:1.5,kTurbo:2.6,maxAccel:14,kOverSpeed:.9,kRoughDrag:3.2,slopeAccelFactor:.32,downhillExcess:1.18,mudTopMul:.73,roughTopMul:.8,wheelieTopMul:.93,airDrag:.02,nitroStart:35,nitroMin:8,nitroBurn:30,nitroIdle:2.5,nitroStrip:30,nitroPerfect:10,nitroFlip:34,nitroDraft:16,nitroTakedown:40,nitroRecover:12,stripCooldown:.6,steerBuffer:.1,steerFirstRepeat:.3,steerNextRepeat:.22,laneMaxStep:.7,laneOmega:16,groundPitchOmega:26,takeoffGap:.02,takeoffSep:.9,cliffDrop:.1,takeoffPitchVMax:1.2,preloadVyBonus:.06,airSpinAccel:15,airSpinDamp:3.4,airPitchVMax:4.2,airAutoAlign:6,airAutoSlopeMul:.8,spinAfter:.22,flipAir:.7,flipAccel:40,flipVMax:9.5,spinBrake:8,perfectAngle:12*zi,goodAngle:46*zi,minAirForGrade:.28,minGapForGrade:.25,perfectVxMul:1.03,perfectVxAdd:1.3,perfectVxMax:21.5,boostTime:.7,boostTopAdd:1.8,goodMinVxMul:.78,roughSafeVxMul:.6,uphillLossSoften:.35,wheelieTargetAdd:.5,wheelieThreshold:.28,barClearGap:.55,barSlowMul:.88,fallVxMul:.55,fallVxDecay:1.6,fallMinVx:5,fallHopVy:4,fallDuration:.78,recoverMinVx:10,recoverSafe:1.4,suspRest:.3,suspOmega:24,suspZeta:.48,suspImpactRef:14,touchSettleSpeed:6};function Ko(){return{prevSteer:0,steerTimer:0,queuedSteer:0,steerLeft:0,stripCooldown:0,prevGround:"dirt",turned:0,held:0,heldDir:0,big:!1,onBar:!1,frontV:0,rearV:0,prevSlope:0,maxGap:0,touchOffset:0}}function Yo(){return{jumped:!1,landed:"",impact:0,fell:!1,back:!1,cool:!1,flips:0,mud:!1,laneChanged:!1}}function Qo(i,t,e,s){const a=e<0?0:e>=I?I-1:e|0;return{id:i,bike:t,x:s,y:0,vx:0,vy:0,lane:a,z:zt(a),vz:0,pitch:0,pitchV:0,grounded:!0,wheelie:!1,air:0,gap:0,front:x.suspRest,rear:x.suspRest,nitro:x.nitroStart,engine:1,draft:!1,gas:!1,turbo:!1,ground:"dirt",mode:"ride",fall:0,safe:0,boost:0,falls:0,perfects:0,finished:!1,time:0}}const _t={y:0,slope:0,ground:"dirt",bar:!1},Vt={y:0,slope:0,ground:"dirt",bar:!1},oe={y:0,slope:0,ground:"dirt",bar:!1},Ai={y:0,slope:0,ground:"dirt",bar:!1},$e={y:0,slope:0,ground:"dirt",bar:!1},Rt={y:0,slope:0,ground:"dirt",bar:!1},It={y:0,slope:0,ground:"dirt",bar:!1},fa={x:0,slope:0,time:0};let us=0,fs=0;function yt(i,t,e){return i<t?t:i>e?e:i}function Jo(i){const t=Math.round(i/Z+(I-1)*.5);return t<0?0:t>=I?I-1:t}function Zo(i){i.jumped=!1,i.landed="",i.impact=0,i.fell=!1,i.back=!1,i.flips=0,i.cool=!1,i.mud=!1,i.laneChanged=!1}function ei(i,t,e,s,a){const o=i-e,n=Math.exp(-s*a),r=t+s*o;us=e+(o+r*a)*n,fs=(t-s*r*a)*n}function ns(i,t,e){nt(i,t,e,_t),nt(i,t+B,e,Vt),nt(i,t-B,e,oe)}function si(){const i=.5*(Vt.y+oe.y);return _t.y>=i?_t.y:i}function rs(){const i=.5*(Vt.y+oe.y);return _t.y>=i?_t.slope:.5*(Vt.slope+oe.slope)}function ii(){return Math.atan2(Vt.y-oe.y,2*B)}function ne(i,t,e,s,a){let o=i.grounded?x.suspRest:0,n=i.grounded?x.suspRest:0;i.grounded&&i.mode==="ride"&&((i.wheelie||e.lean<0)&&(o=.06,n=.55),o=yt(o+s,0,1),n=yt(n+s,0,1));const r=2*x.suspZeta*x.suspOmega,l=a*.5;let c=i.front,h=t.frontV,p=i.rear,d=t.rearV;for(let u=0;u<2;u++)h+=(-576*(c-o)-r*h)*l,c+=h*l,c<0?(c=0,h<0&&(h=0)):c>1&&(c=1,h>0&&(h=0)),d+=(-576*(p-n)-r*d)*l,p+=d*l,p<0?(p=0,d<0&&(d=0)):p>1&&(p=1,d>0&&(d=0));i.front=c,t.frontV=h,i.rear=p,t.rearV=d}function tn(i,t,e,s){const a=yt(e/x.suspImpactRef,0,1.25),o=a*yt(1-s*.45,.7,1.3),n=a*yt(1+s*.45,.7,1.3);i.front=yt(i.front+.48*o,0,1),i.rear=yt(i.rear+.48*n,0,1),t.frontV+=18*o,t.rearV+=18*n}function _s(i,t,e){i.mode="fall",i.fall=0,i.falls+=1,i.wheelie=!1,i.boost=0,i.pitch=At(i.pitch),i.vx=Math.max(x.fallMinVx,i.vx*x.fallVxMul),i.vy=x.fallHopVy,i.grounded=!1,i.air=0,t.touchOffset=0,e.fell=!0}function re(i,t,e,s,a,o){i.turbo&&i.grounded?i.nitro=Math.max(0,i.nitro-x.nitroBurn*e*a):i.mode==="ride"&&(i.nitro=Math.min(100,i.nitro+x.nitroIdle*a)),i.grounded&&s==="cool"&&t.stripCooldown<=0&&(i.nitro=Math.min(100,i.nitro+x.nitroStrip),t.stripCooldown=x.stripCooldown,o.cool=!0)}function en(i,t,e,s,a,o){const n=e.steer<-.5?-1:e.steer>.5?1:0;let r=!1;if(n===0?(t.prevSteer=0,t.steerTimer=0):n!==t.prevSteer?(t.prevSteer=n,t.steerTimer=x.steerFirstRepeat,r=!0):(t.steerTimer-=a,t.steerTimer<=0&&(t.steerTimer+=x.steerNextRepeat,r=!0)),t.steerLeft=Math.max(0,t.steerLeft-a),i.mode!=="ride"?t.queuedSteer=0:!i.grounded&&r?(t.queuedSteer=n,t.steerLeft=x.steerBuffer):t.steerLeft<1e-6&&(t.queuedSteer=0),i.grounded&&i.mode==="ride"&&(r||t.queuedSteer)){const l=i.lane+(n||t.queuedSteer);n&&t.queuedSteer&&(t.steerTimer=x.steerFirstRepeat),t.queuedSteer=0,l>=0&&l<I&&(nt(s,i.x,l,Ai),Ai.y<=i.y+x.laneMaxStep&&(i.lane=l,o.laneChanged=!0))}ei(i.z,i.vz,zt(i.lane),x.laneOmega,a),i.z=us,i.vz=fs}function sn(i,t,e,s,a,o){Zo(a);const n=ti[i.bike];i.boost=Math.max(0,i.boost-s),i.safe=Math.max(0,i.safe-s),o.stripCooldown=Math.max(0,o.stripCooldown-s);const r=t.gas||t.turbo;i.gas=r&&i.mode==="ride",i.turbo=t.turbo&&i.mode==="ride"&&i.nitro>(i.turbo?0:x.nitroMin),en(i,o,t,e,s,a);const l=Jo(i.z);i.mode==="fall"?an(i,o,t,e,l,n.burn,s,a):i.grounded?on(i,o,t,e,l,n,r,s,a):nn(i,o,t,e,l,n,s,a)}function an(i,t,e,s,a,o,n,r){i.fall+=n,i.vx=Math.max(x.fallMinVx,i.vx-x.fallVxDecay*n),i.x+=i.vx*n,ns(s,i.x,a);const l=si(),c=rs(),h=ii();if(i.ground=_t.ground,!i.grounded)i.vy-=x.gravity*n,i.y+=i.vy*n,i.y<=l&&(i.y=l,i.vy=c*i.vx,i.grounded=!0);else{const p=i.y+i.vy*n-.5*x.gravity*n*n;p>l+x.cliffDrop?(i.vy-=x.gravity*n,i.y=p,i.grounded=!1):(i.y=l,i.vy=c*i.vx)}i.gap=i.grounded?0:Math.max(0,i.y-l),ei(i.pitch,i.pitchV,h,12,n),i.pitch=us,i.pitchV=fs,re(i,t,o,i.ground,n,r),ne(i,t,e,0,n),t.prevGround=i.grounded?i.ground:"dirt",t.prevSlope=c,t.onBar=Vt.bar,i.fall>=x.fallDuration&&(i.mode="ride",i.fall=0,i.pitch=h,i.pitchV=0,i.vx=Math.max(i.vx,x.recoverMinVx),i.safe=x.recoverSafe,i.air=0,i.nitro=Math.min(100,i.nitro+x.nitroRecover),i.y<=l+.05&&(i.y=l,i.vy=c*i.vx,i.grounded=!0,i.gap=0),r.back=!0)}function on(i,t,e,s,a,o,n,r,l){ns(s,i.x,a);const c=rs(),h=_t.ground;i.ground=h;const p=i.vx;if(n){let M=(i.turbo?x.turboTop:x.gasTop)*o.top*i.engine;i.boost>0&&(M+=x.boostTopAdd),i.wheelie&&(M*=x.wheelieTopMul),h==="mud"?M*=x.mudTopMul:h==="rough"&&(M*=x.roughTopMul);let A=i.turbo?x.kTurbo:x.kGas;i.boost>0&&(A*=2);let k=p<=M?Math.min(x.maxAccel,o.pull*A*(M-p)):(h==="mud"||h==="rough"?x.kRoughDrag:x.kOverSpeed)*(M-p);k+=-26*c*x.slopeAccelFactor;let z=p+k*r;const E=M*x.downhillExcess;z>E&&(p<=E?z=E:z>p&&(z=p)),i.vx=z<0?0:z}else i.vx=Math.max(0,p+(-7-x.gravity*c*x.slopeAccelFactor)*r);i.x+=i.vx*r,ns(s,i.x,a);const d=si(),u=rs(),f=ii();i.ground=_t.ground,i.ground==="mud"&&t.prevGround!=="mud"&&i.vx>1&&(l.mud=!0);const m=i.vy-x.gravity*r,g=i.y+i.vy*r-.5*x.gravity*r*r,y=m-u*i.vx,b=d+t.touchOffset;if(g>b+x.takeoffGap&&y>x.takeoffSep||g>b+x.cliffDrop){i.grounded=!1,i.wheelie=!1,i.air=r,i.y=g,i.vy=m,e.lean<0&&i.vy>0&&(i.vy*=1+x.preloadVyBonus*Math.min(1,-e.lean)),i.pitchV=yt(i.pitchV,-1.2,x.takeoffPitchVMax),i.gap=Math.max(0,i.y-d),t.maxGap=i.gap,t.touchOffset=0,t.turned=0,t.held=0,t.heldDir=0,t.big=ai(s,i,fa).time>x.flipAir,l.jumped=!0,re(i,t,o.burn,i.ground,r,l),ne(i,t,e,0,r),t.prevGround="dirt",t.prevSlope=u,ls(i,t,l);return}t.touchOffset>0&&(t.touchOffset=Math.max(0,t.touchOffset-x.touchSettleSpeed*r)),i.y=d+t.touchOffset,i.vy=u*i.vx,i.air=0,i.gap=0,t.maxGap=0;const v=e.lean<0?f+x.wheelieTargetAdd:f;ei(i.pitch,i.pitchV,v,x.groundPitchOmega,r),i.pitch=us,i.pitchV=fs,i.wheelie=i.pitch>f+x.wheelieThreshold;const w=yt(i.vx*(u-t.prevSlope)/r/35,-.3,.45);re(i,t,o.burn,i.ground,r,l),ne(i,t,e,w,r),t.prevGround=i.ground,t.prevSlope=u,ls(i,t,l)}function nn(i,t,e,s,a,o,n,r){i.wheelie=!1,i.vx=Math.max(0,i.vx-x.airDrag*i.vx*n),i.vy-=x.gravity*n,i.x+=i.vx*n,i.y+=i.vy*n,i.air+=n;const l=e.lean<-.5?-1:e.lean>.5?1:0;l!==0&&l===t.heldDir?t.held+=n:(t.held=0,t.heldDir=l);const c=t.big&&t.held>x.spinAfter;let h,p=x.airSpinDamp;e.lean!==0?(h=-e.lean*(c?x.flipAccel:x.airSpinAccel)*o.spin,c&&(p*=.35)):(h=x.airAutoAlign*At(Math.atan2(i.vy,Math.max(1,i.vx))*x.airAutoSlopeMul-i.pitch),Math.abs(i.pitchV)>x.airPitchVMax*.75&&(p=x.spinBrake));const d=c||Math.abs(i.pitchV)>x.airPitchVMax?x.flipVMax:x.airPitchVMax;i.pitchV=yt(i.pitchV+(h-p*i.pitchV)*n,-d,d),i.pitch+=i.pitchV*n,t.turned+=i.pitchV*n,ns(s,i.x,a);const u=si(),f=rs(),m=ii();i.ground=_t.ground;const g=Math.sin(i.pitch),y=i.y-u,b=i.y+g*B-Vt.y,v=i.y-g*B-oe.y;i.gap=Math.max(0,y),i.gap>t.maxGap&&(t.maxGap=i.gap);const w=(Vt.y-oe.y)/(2*B),M=Math.max(0,(w*i.vx-i.vy)/Math.hypot(1,w)),A=i.vy<=f*i.vx+.05;if(y<=0||A&&(b<=0||v<=0)){rn(i,t,e,u,f,w,m,M,o.burn,n,r);return}re(i,t,o.burn,i.ground,n,r),ne(i,t,e,0,n),t.prevGround="dirt",t.prevSlope=f,ls(i,t,r)}function rn(i,t,e,s,a,o,n,r,l,c,h){if(h.impact=r,o>0&&i.vx>0){const m=Math.max(0,(i.vx+o*i.vy)/(1+o*o));i.vx*=1-x.uphillLossSoften*yt(1-m/i.vx,0,1)}i.pitch=At(i.pitch);const p=Math.abs(At(i.pitch-n)),d=Math.abs(i.pitch)>Math.PI*.5||p>Math.PI*.5,u=Math.floor((Math.abs(t.turned)+1.3)/(Math.PI*2));t.turned=0;const f=i.air<x.minAirForGrade||t.maxGap<x.minGapForGrade;if(tn(i,t,r,i.pitch-n),d){i.safe>0?(i.vx*=x.roughSafeVxMul,h.landed="rough",_e(i,t,e,s,a,l,c,h)):(_s(i,t,h),re(i,t,l,i.ground,c,h),ne(i,t,e,0,c));return}if(u>0&&!f&&p<=x.goodAngle&&(i.nitro=Math.min(100,i.nitro+x.nitroFlip*u),i.boost=x.boostTime,h.flips=u),!f&&p<=x.perfectAngle){i.vx=Math.min(i.vx*x.perfectVxMul+x.perfectVxAdd,x.perfectVxMax),i.boost=x.boostTime,i.nitro=Math.min(100,i.nitro+x.nitroPerfect),i.perfects+=1,h.landed="perfect",_e(i,t,e,s,a,l,c,h);return}if(p<=x.goodAngle||f){if(p>x.perfectAngle){const m=yt((p-x.perfectAngle)/(x.goodAngle-x.perfectAngle),0,1);i.vx*=Math.max(x.goodMinVxMul,1-(1-x.goodMinVxMul)*m)}h.landed="good",_e(i,t,e,s,a,l,c,h);return}if(i.safe>0){i.vx*=x.roughSafeVxMul,h.landed="rough",_e(i,t,e,s,a,l,c,h);return}_s(i,t,h),re(i,t,l,i.ground,c,h),ne(i,t,e,0,c)}function _e(i,t,e,s,a,o,n,r){t.touchOffset=i.y>s?i.y-s:0,i.y=s+t.touchOffset,i.vy=a*i.vx,i.grounded=!0,i.air=0,i.gap=0,t.maxGap=0,i.ground==="mud"&&t.prevGround!=="mud"&&i.vx>1&&(r.mud=!0),re(i,t,o,i.ground,n,r),ne(i,t,e,0,n),t.prevGround=i.ground,t.prevSlope=a,ls(i,t,r)}function ls(i,t,e){if(!Vt.bar){t.onBar=!1;return}if(!t.onBar&&(t.onBar=!0,!(!i.grounded&&i.gap>x.barClearGap))){if(i.grounded&&i.wheelie||i.safe>0){i.vx*=x.barSlowMul;return}_s(i,t,e)}}function ai(i,t,e=fa){const s=t.lane;if(t.grounded)return nt(i,t.x+B,s,Rt),nt(i,t.x-B,s,It),e.x=t.x,e.slope=(Rt.y-It.y)/(2*B),e.time=0,e;let a=t.x,o=t.y,n=t.vx,r=t.vy,l=0;nt(i,a,s,$e),nt(i,a+B,s,Rt),nt(i,a-B,s,It);let c=o-Math.max($e.y,.5*(Rt.y+It.y));for(let h=0;h<300;h++){const p=a,d=l;n=Math.max(0,n-x.airDrag*n*D),r-=x.gravity*D,a+=n*D,o+=r*D,l+=D,nt(i,a,s,$e),nt(i,a+B,s,Rt),nt(i,a-B,s,It);const u=o-Math.max($e.y,.5*(Rt.y+It.y));if(u<=0){const f=c>0&&c-u>1e-6?c/(c-u):1,m=p+(a-p)*f;return nt(i,m+B,s,Rt),nt(i,m-B,s,It),e.x=m,e.slope=(Rt.y-It.y)/(2*B),e.time=d+D*f,e}c=u}return e.x=a,e.slope=(Rt.y-It.y)/(2*B),e.time=l,e}const Ms=.8,ln=1,Ti=1.75,cn=1.2,hn=.35,pn=1.5,dn=1.2,un=.4,fn=.5,mn=8,gn=6,Ei=7,xn=1.2,bn=8.5,vn=2;class yn{constructor(t,e,s){this.count=t,this.aggressive=e,this.sink=s,this.sinceLane=new Float64Array(t).fill(10),this.cooldown=new Float64Array(t*t)}sinceLane;cooldown;mercy=Ei;calm=Ei/2;may(t,e){return e.mode!=="ride"||e.finished||e.safe>0?!1:t.id===0?!0:this.aggressive[t.id]&&this.calm<=0&&(e.id!==0||this.mercy<=0)}down(t,e,s,a){this.sink.knock(t,a),e.nitro=Math.min(100,e.nitro+x.nitroTakedown),e.boost=Math.max(e.boost,.5),this.sink.takedown(t,e,s),t.id===0&&(this.mercy=mn),e.id!==0&&(this.calm=gn)}step(t){this.mercy=Math.max(0,this.mercy-D),this.calm=Math.max(0,this.calm-D);for(let e=0;e<this.count;e++)this.sinceLane[e]+=D;for(let e=0;e<this.count;e++)for(let s=e+1;s<this.count;s++){const a=t[e],o=t[s],n=e*this.count+s;if(this.cooldown[n]>0&&(this.cooldown[n]=Math.max(0,this.cooldown[n]-D)),a.finished||o.finished||a.mode!=="ride"||o.mode!=="ride"||a.safe>0||o.safe>0)continue;const r=a.z-o.z;if(r>=Ms||r<=-Ms)continue;const l=Math.abs(a.x-o.x);if(l>=Ti)continue;const c=a.y>o.y?a:o,h=c===a?o:a,p=c.y-h.y;if(!c.grounded&&c.vy<-2&&p>.3&&p<1.9&&l<1.5&&this.may(c,h)){c.vy=7,this.down(h,c,!0,10);continue}if(p>=ln||a.x===o.x)continue;const d=a.x>o.x?a:o,u=d===a?o:a,f=u.vx-d.vx;if(this.sinceLane[d.id]<hn&&Math.abs(d.vz)>cn&&((u.z-d.z)*d.vz>0||d.lane===u.lane)&&f>pn&&this.may(d,u)){this.down(u,d,!1,f);continue}if(u.turbo&&f>(u.id===0?un:dn)&&this.may(u,d)){u.vx*=.95,this.down(d,u,!1,f+4);continue}const g=d.vx*.98,y=Ti-l;u.vx>g&&(u.vx+=(g-u.vx)*Math.min(.9,.28+y*.55)),u.x-=y*.3,d.x-u.x<.85&&(u.x=d.x-.85,u.vx>g&&(u.vx=g)),this.cooldown[n]<=0&&(this.cooldown[n]=fn,this.sink.bump(u,d,Math.max(.05,Math.min(1,Math.max(0,f)/14))))}this.draft(t)}draft(t){for(let e=0;e<this.count;e++){const s=t[e];let a=!1;if(s.mode==="ride"&&!s.finished&&s.grounded)for(let o=0;o<this.count&&!a;o++){const n=t[o],r=n.x-s.x;a=o!==e&&n.mode==="ride"&&!n.finished&&r>xn&&r<bn&&Math.abs(n.z-s.z)<Ms&&Math.abs(n.y-s.y)<2}s.draft=a,a&&(s.nitro=Math.min(100,s.nitro+x.nitroDraft*D),s.vx<x.turboTop&&(s.vx+=vn*D))}}}const wn=6,Pi=144,kn=96,Mn=48,ma=.25,Ci=.15,Sn=5,Li=.8,zn=12,ze=[4,4,4,4,1.6,1.6],An=[2,1,0,3,1,2];function de(i,t,e){return i<t?t:i>e?e:i}function Tn(i){let t=i>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,(t^t>>>16)>>>0}function En(i){let t=Tn(i);return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}class Be{track;riders;phase;time=0;countdown;hasGrid;gridTicks;lightStage=0;memories;drivers;holeshotChances;riderLap;contacts;leash;mercy;prevX;justFinished;stepRes=Yo();botCtrl={gas:!1,turbo:!1,lean:0,steer:0};coastCtrl={gas:!1,turbo:!1,lean:0,steer:0};pending=[];drained=[];prevPlayerGas=!1;holeshotArmed=!1;holeshotDone=!1;rng;constructor(t){this.track=Wo(t.def),this.hasGrid=t.grid!==!1;const e=t.rivals!==!1,s=t.seed!==void 0?(t.seed|0)>>>0:parseInt(ds(t.def.pieces,t.def.laps),16)>>>0;this.rng=En(s);const a=e?wn:1;this.riders=new Array(a),this.memories=new Array(a),this.drivers=new Array(a),this.holeshotChances=new Float64Array(a),this.riderLap=new Int32Array(a),this.leash=new Float64Array(a),this.mercy=Rn(t.def),this.prevX=new Float64Array(a),this.justFinished=new Uint8Array(a);for(let o=0;o<a;o++){const n=o===0?t.bike:"250",r=Qo(o,n,An[o],ze[o]);if(r.y=j(this.track,r.x,r.lane),this.riders[o]=r,this.memories[o]=Ko(),this.riderLap[o]=1,o===0)this.drivers[o]=null;else{const l=Fn(t.def,o-1,this.rng),c=this.rng()*4294967295>>>0;this.drivers[o]=new De(l,c,ss[o-1],t.def),this.leash[o]=In(t.def,o-1),this.holeshotChances[o]=Bn(l)}}this.contacts=new yn(a,[!1,...ss.map(o=>o.aggressive)],{knock:(o,n)=>this.knockDown(o,n),takedown:(o,n,r)=>this.pushEvent("takedown",o.id,o.x,o.y,o.z,1,void 0,r?1:0,n.id),bump:(o,n,r)=>this.pushEvent("bump",o.id,.5*(n.x+o.x),.5*(n.y+o.y),.5*(n.z+o.z),r)}),this.hasGrid?(this.phase="grid",this.gridTicks=Pi,this.countdown=Pi*D):(this.phase="race",this.gridTicks=0,this.countdown=0,this.holeshotDone=!0)}step(t){const e=t.gas||t.turbo,s=e&&!this.prevPlayerGas;if(this.phase==="grid"){this.stepGrid(t,e,s),this.prevPlayerGas=e;return}this.stepRace(t,s),this.prevPlayerGas=e}drain(){if(this.pending.length===0)return this.drained.length!==0&&(this.drained.length=0),this.drained;this.drained.length=0;for(let t=0;t<this.pending.length;t++)this.drained.push(this.pending[t]);return this.pending.length=0,this.drained}place(t){const e=this.riders,s=e.length;let a=null;for(let n=0;n<s;n++)if(e[n].id===t){a=e[n];break}if(!a)return s;let o=0;for(let n=0;n<s;n++){const r=e[n];r.id!==a.id&&(a.finished?r.finished&&(r.time<a.time||r.time===a.time&&r.id<a.id)&&(o+=1):(r.finished||r.x>a.x||r.x===a.x&&r.id<a.id)&&(o+=1))}return 1+o}get remaining(){if(this.riders[0].finished||this.riders.length<2)return 1/0;let t=0;for(let e=1;e<this.riders.length;e++){if(!this.riders[e].finished)return 1/0;t=Math.max(t,this.riders[e].time)}return Math.max(0,20-(this.time-t))}result(){const t=this.riders[0];if(!t||!t.finished)return null;const e=this.place(0),[s,a,o]=this.track.def.medals,n=t.time;let r="";n<=s?r="gold":n<=a?r="silver":n<=o&&(r="bronze");let l=0;return e===1&&n<=s?l=3:e<=3&&n<=a?l=2:(n<=o||e<=3)&&(l=1),{time:n,place:e,stars:l,medal:r,falls:t.falls,perfects:t.perfects}}stepGrid(t,e,s){const a=this.riders[0];if(a.gas=e,a.turbo=!1,this.lightStage===0&&(this.pushEvent("light",-1,ze[0],0,0,0,void 0,1),this.lightStage=1),!this.holeshotDone&&s&&this.countdown<=ma+1e-6&&(this.holeshotArmed=!0),this.gridTicks-=1,this.countdown=this.gridTicks>0?this.gridTicks*D:0,this.lightStage===1&&this.gridTicks<=kn?(this.pushEvent("light",-1,ze[0],0,0,0,void 0,2),this.lightStage=2):this.lightStage===2&&this.gridTicks<=Mn&&(this.pushEvent("light",-1,ze[0],0,0,0,void 0,3),this.lightStage=3),this.gridTicks<=0){this.countdown=0,this.phase="race",this.pushEvent("go",-1,ze[0],0,0,1),this.holeshotArmed&&!this.holeshotDone&&(this.applyHoleshot(a),this.holeshotDone=!0);for(let o=1;o<this.riders.length;o++)this.rng()<this.holeshotChances[o]&&this.applyHoleshot(this.riders[o])}}stepRace(t,e){const s=this.time,a=s+D;this.time=a;const o=this.riders,n=o.length;this.hasGrid&&!this.holeshotDone&&(e&&s<=Ci+1e-6?(this.applyHoleshot(o[0]),this.holeshotDone=!0):s>Ci&&(this.holeshotDone=!0));const r=this.track.total,l=this.track.lap,c=this.track.def.laps;let h=!1;for(let p=0;p<n;p++){const d=o[p];this.prevX[p]=d.x,this.justFinished[p]=0;let u;if(p===0)d.finished?(this.coastCtrl.gas=d.vx<zn,this.coastCtrl.turbo=!1,this.coastCtrl.lean=0,this.coastCtrl.steer=0,u=this.coastCtrl):u=t;else{const f=d.x>r-l;d.engine=Nn(d.x-o[0].x,this.leash[p],this.mercy,f&&ss[p-1].charger),this.drivers[p].drive(d,this,this.botCtrl),u=this.botCtrl}if(sn(d,u,this.track,D,this.stepRes,this.memories[p]),this.stepRes.laneChanged&&(this.contacts.sinceLane[p]=0),this.emitStepEvents(d,this.stepRes),!d.finished)if(d.x>=r){const f=d.x-this.prevX[p],m=f>1e-9?de((r-this.prevX[p])/f,0,1):1;d.finished=!0,d.time=s+D*m,this.justFinished[p]=1,h=!0,p===0&&(this.phase="done")}else{const f=Math.floor(d.x/l)+1;f>this.riderLap[p]&&f<=c&&(this.riderLap[p]=f,this.pushEvent("lap",d.id,d.x,d.y,d.z,0,void 0,f))}}if(n>1&&this.contacts.step(o),h){for(let p=0;p<n;p++)if(this.justFinished[p]){const d=o[p];this.pushEvent("finish",d.id,d.x,d.y,d.z,1,void 0,this.place(d.id))}}}knockDown(t,e){t.mode="fall",t.fall=0,t.falls+=1,t.wheelie=!1,t.boost=0,t.pitch=At(t.pitch),t.vx=Math.max(x.fallMinVx,t.vx*x.fallVxMul),t.vy=x.fallHopVy,t.grounded=!1,t.air=0,this.memories[t.id].touchOffset=0,this.pushEvent("fall",t.id,t.x,t.y,t.z,de(e/14,.1,1))}applyHoleshot(t){t.vx+=Sn,t.boost<Li&&(t.boost=Li),this.pushEvent("holeshot",t.id,t.x,t.y,t.z,1)}emitStepEvents(t,e){if(e.jumped){const s=t.vy>0?t.vy*t.vy/(2*x.gravity):0,a=t.gap+s;this.pushEvent("jump",t.id,t.x,t.y,t.z,de(a/5,0,1))}if(e.landed!==""&&this.pushEvent("land",t.id,t.x,t.y,t.z,de(e.impact/14,0,1),e.landed),e.fell){const s=e.impact>0?e.impact/14:t.vx/14;this.pushEvent("fall",t.id,t.x,t.y,t.z,de(s,0,1))}e.back&&this.pushEvent("back",t.id,t.x,t.y,t.z,0),e.flips>0&&this.pushEvent("flip",t.id,t.x,t.y,t.z,1,void 0,e.flips),e.cool&&this.pushEvent("cool",t.id,t.x,t.y,t.z,1),e.mud&&this.pushEvent("mud",t.id,t.x,t.y,t.z,de(t.vx/20,0,1)),e.laneChanged&&this.pushEvent("lane",t.id,t.x,t.y,t.z,0)}pushEvent(t,e,s,a,o,n,r,l,c){const h={kind:t,id:e,x:s,y:a,z:o,power:n};r!==void 0&&(h.landing=r),l!==void 0&&(h.n=l),c!==void 0&&(h.by=c),this.pending.push(h)}}const Yt={gas:{burnFrom:101,burnTo:0,pitchError:0,react:1,lanes:!1,lookAhead:0,wheelie:!1,pace:0},average:{burnFrom:60,burnTo:20,pitchError:.22,react:.25,lanes:!0,lookAhead:18,wheelie:!1,pace:.44},good:{burnFrom:12,burnTo:1,pitchError:.04,react:.05,lanes:!0,lookAhead:40,wheelie:!0,pace:1}},ss=[{name:"REX",clumsy:.07,trick:.15,aggressive:!0,charger:!1},{name:"KIKO",clumsy:.11,trick:.7,aggressive:!1,charger:!1},{name:"MOA",clumsy:.04,trick:.1,aggressive:!1,charger:!1},{name:"JAX",clumsy:.17,trick:.35,aggressive:!0,charger:!1},{name:"TINA",clumsy:.04,trick:.25,aggressive:!1,charger:!0}],Fi=.4,Pn=2.6,ga=180,Cn=Math.round(ga/D),Ss={y:0,slope:0,ground:"dirt",bar:!1};function ye(i,t,e){return i<t?t:i>e?e:i}function Ve(i){return Math.round(i*10)/10}function Ln(i){let t=i>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}class De{constructor(t,e,s,a){this.persona=s,this.skill=t,this.gasOnly=t.pace<=0&&!t.lanes&&!t.wheelie;const o=Ln(e);this.rng=o,this.errPhase=o()*Math.PI*2,this.errPhase2=o()*Math.PI*2,this.errFreq=.55+o()*.55,this.clumsy=(s?.clumsy??0)*(a?1.25-.5*ms(a):1)}skill;gasOnly;laneScores=new Float64Array(I);pred={x:0,slope:0,time:0};burning=!1;steerCooldown=0;airSteps=0;errPhase;errFreq;errPhase2;rng;clumsy;slip=0;flipping=!1;turned=0;hold=0;barRoll=0;drive(t,e,s){if(s.gas=!0,s.turbo=!1,s.steer=0,s.lean=0,this.gasOnly)return;const a=this.skill;if(this.steerCooldown=this.steerCooldown>D?this.steerCooldown-D:0,this.errPhase+=D*this.errFreq,this.errPhase2+=D*this.errFreq*1.73,t.mode!=="ride"){this.airSteps=0;return}if(this.burning?this.burning=t.nitro>a.burnTo:this.burning=t.nitro>=a.burnFrom,this.persona?.aggressive&&t.nitro>15&&this.prey(t,e)!==null&&(this.burning=!0),s.turbo=this.burning&&t.grounded,!t.grounded){this.driveAir(t,e,s);return}this.airSteps=0,this.hold=0,a.lanes&&this.driveGround(t,e,s)}prey(t,e){for(const s of e.riders){const a=s.x-t.x;if(s.id!==t.id&&s.mode==="ride"&&!s.finished&&s.safe<=0&&s.lane===t.lane&&a>1.2&&a<8)return s}return null}driveAir(t,e,s){const a=this.skill;if(this.airSteps%3===0&&ai(e.track,t,this.pred),this.airSteps===0){const d=this.pred.time;this.turned=0,this.slip=d>.45&&this.rng()<this.clumsy?(this.rng()<.5?-1:1)*(.75+this.rng()*.65):0,this.flipping=!this.slip&&d>.95&&!!this.persona&&this.rng()<this.persona.trick}if(this.airSteps+=1,this.turned+=t.pitchV*D,this.flipping){if(Math.abs(this.turned)<Math.PI*2-1.2){s.lean=-1;return}this.flipping=!1}if(t.air<a.react)return;const o=(.7*Math.sin(this.errPhase)+.3*Math.cos(this.errPhase2))*a.pitchError,n=Math.atan(this.pred.slope)+o+this.slip,r=x.airSpinAccel*ti[t.bike].spin,l=t.pitchV,c=r+x.airSpinDamp*Math.abs(l)*.5,h=l*Math.abs(l)/(2*c)+l*.025,p=At(n-t.pitch-h);(Math.abs(At(n-t.pitch))>=.025||Math.abs(l)>=.35)&&(p>.03?s.lean=-1:p<-.03&&(s.lean=1)),this.hold=s.lean?this.hold+D:0,this.hold>x.spinAfter*.8&&(s.lean=0,this.hold=0)}driveGround(t,e,s){const a=this.skill,o=e.track,n=a.lookAhead;if(a.wheelie&&this.barImminent(t,o)?(this.barRoll||(this.barRoll=this.rng()<this.clumsy?-1:1),this.barRoll>0&&(s.lean=-1)):this.barRoll=0,this.steerCooldown>0)return;const r=this.laneScores;for(let w=0;w<I;w++)r[w]=w===t.lane?4:-Math.abs(w-t.lane)*2.2;const l=o.lap,c=Math.floor(t.x/l)*l,h=t.x+n,p=o.segments,d=p.length;for(let w=0;w<2;w++){const M=c+w*l;if(M>=h)break;for(let A=0;A<d;A++){const k=p[A],z=M+k.start,E=M+k.end;if(E<=t.x-B)continue;if(z>=h)break;const L=wt[k.code],C=L.lanes;if(C===15)continue;let N=z,F=E;if(L.kind==="bar"?(N=z+L.length*.42,F=z+L.length*.58):L.kind==="mud"||L.kind==="rough"?(N=z+L.length*.08,F=z+L.length*.92):L.kind==="cool"&&(N=z+L.length*.1,F=z+L.length*.9),F<=t.x-B)continue;const W=1/(1+(N>t.x?N-t.x:0)*.08);for(let Y=0;Y<I;Y++)if((C&1<<Y)!==0)switch(L.kind){case"bar":r[Y]-=130*W;break;case"mud":r[Y]-=72*W;break;case"rough":r[Y]-=38*W;break;case"cool":{const st=.2+ye((.25-a.react)/.2,0,1)*.95;r[Y]+=Math.max(0,90-t.nitro)*st*W;break}case"bridge":r[Y]+=3*W;break}}}const u=e.riders,f=!!this.persona?.aggressive&&t.nitro>25;if(f)for(let w=0;w<u.length;w++){const M=u[w],A=M.x-t.x;M.id!==t.id&&M.mode==="ride"&&M.safe<=0&&A>2.5&&A<11&&(r[M.lane]+=(M.id===0?75:40)/(1+A*.1))}for(let w=0;w<u.length;w++){const M=u[w];if(M.id===t.id||M.mode!=="ride")continue;const A=M.x-t.x;if(!f&&A>0&&A<n*.8&&M.vx<t.vx+2.5){const k=65/(1+A*.15);r[M.lane]-=k}}let m=t.lane,g=r[t.lane];for(let w=0;w<I;w++)r[w]>g&&(g=r[w],m=w);if(m===t.lane)return;const y=m>t.lane?1:-1,b=t.lane+y;if(b<0||b>=I||(nt(o,t.x,b,Ss),Ss.y>t.y+x.laneMaxStep)||t.y-Ss.y>.7&&r[t.lane]>-80)return;const v=zt(b);for(let w=0;w<u.length;w++){const M=u[w];if(!(M.id===t.id||M.mode!=="ride")&&(M.lane===b||Math.abs(M.z-v)<1.05)){const A=t.x-M.x;if(A>-1.8&&A<Pn)return}}s.steer=y,this.steerCooldown=Math.max(Fi,Fi+a.react*.6)}barImminent(t,e){const s=e.lap,a=Math.floor(t.x/s)*s,o=t.x+8,n=e.segments,r=1<<t.lane;for(let l=0;l<2;l++){const c=a+l*s;if(c>=o)break;for(let h=0;h<n.length;h++){const p=n[h],d=c+p.start;if(d>=o)break;const u=wt[p.code];if(u.kind!=="bar"||(u.lanes&r)===0)continue;const f=d+u.length*.42;if(d+u.length*.58>t.x+B-.3&&f-(t.x+B)<=6.5)return!0}}return!1}}function ms(i){switch(i.id){case"redrock":return 0;case"pine":return .25;case"lagoon":return .5;case"frost":return .75;case"floodlight":return 1;default:switch(i.place){case"canyon":return 0;case"forest":return .25;case"beach":return .5;case"snow":return .75;case"stadium":return 1}}}function Fn(i,t,e){const s=ms(i),a=(t-2)*.015,o=(e()-.5)*.07,n=ye(.03+s*.08+a+o,.01,.2),r=Yt.average,l=Yt.good,c=(h,p,d)=>h+(p-h)*d;return{burnFrom:c(r.burnFrom,l.burnFrom,.3+n),burnTo:c(r.burnTo,l.burnTo,.3+n),pitchError:c(r.pitchError,l.pitchError,n),react:c(r.react,l.react,n),lanes:!0,lookAhead:c(19,30,n),wheelie:!0,pace:ye(c(r.pace,.72,n)+(e()-.5)*.03,r.pace,l.pace)}}function Nn(i,t,e,s){let a=.969+.016*(1-e);return i>t?a-=.17*e*ye((i-t)/22,0,1):i<-8&&(a+=.13*ye((-i-8)/30,0,1)),s?a+.04:a}function Rn(i){return 1-.55*ms(i)}function In(i,t){return t*2%5*6-20+8*ms(i)}function Bn(i){return .05+ye((i.pace-.44)/.35,0,1)*.15}function zs(i,t,e){const s=new Be({def:i,bike:t,seed:1,grid:!1,rivals:!1}),a=new De(e,1),o={gas:!1,turbo:!1,lean:0,steer:0},n=s.riders[0];for(let r=0;r<Cn;r++)if(a.drive(n,s,o),s.step(o),n.finished)return n.time;return ga}function Dn(i,t="250"){const e=zs(i,t,Yt.gas),s=zs(i,t,Yt.average),a=zs(i,t,Yt.good),o=a*1.05,n=e*1.03;let r=.5*(o+n);const l=s*1.02;l>r&&l<=e*.99&&(r=l),r>=e&&(r=Math.max(o,e*.99));const c=Ve(o);let h=Ve(r);const p=Ve(n);return h>=e&&(h=Ve(Math.max(c,e-.1))),{gas:e,average:s,good:a,medals:[c,h,p]}}const Qt=24,oi=3,On=50,xa="TR1",Gn=new Set(["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S"]),jn=new Set(["canyon","forest","beach","snow","stadium"]),qn=new Set(["E","F","H"]),$n=new Set(["I","J","O","P","Q"]),_n=new Set(["K","L","M","N","O","P","Q"]);function ni(i){return typeof i=="string"&&Gn.has(i)}function ba(i){return typeof i=="string"&&jn.has(i)}function Vn(i){return i===1||i===2||i===3}function Ni(i){const t=[];for(let e=0;e<i.length&&t.length<Qt;e++){const s=i[e];ni(s)&&t.push(s)}return t}function va(i,t,e){let s=30;for(let l=0;l<e.length;l++)s+=wt[e[l]].length;const a=s*t,o=Math.max(5,Math.round(a/19)),n=Math.max(o+3,Math.round(a/15.5)),r=Math.max(n+4,Math.round(a/12));return{id:`custom-${ds(e,t)}`,name:"Custom Track",place:i,laps:t,pieces:e.slice(),medals:[o,n,r]}}class Un{pieces=[];laps=2;place="canyon";undoStack=[];redoStack=[];get canPlay(){return this.pieces.length>=oi&&this.pieces.length<=Qt}load(){const t=K.loadCustomLevels("turbo-ridge");if(this.undoStack.length=0,this.redoStack.length=0,!Array.isArray(t)||t.length===0){this.pieces=[],this.laps=2,this.place="canyon";return}const e=t[0];if(e!==null&&typeof e=="object"&&!Array.isArray(e)){const a=e;this.pieces=Array.isArray(a.pieces)?Ni(a.pieces):[],this.laps=Vn(a.laps)?a.laps:2,this.place=ba(a.place)?a.place:"canyon";return}const s=Array.isArray(e)?e:t;this.pieces=Ni(s),this.laps=2,this.place="canyon"}save(){const t={v:1,pieces:this.pieces.slice(0,Qt),laps:this.laps,place:this.place};K.saveCustomLevels("turbo-ridge",[t])}insert(t,e){return!ni(e)||this.pieces.length>=Qt||!Number.isInteger(t)||t<0||t>this.pieces.length?!1:(this.pushUndo(),this.pieces.splice(t,0,e),!0)}move(t,e){const s=this.pieces.length;if(!Number.isInteger(t)||!Number.isInteger(e)||t<0||t>=s||e<0||e>=s||t===e)return!1;this.pushUndo();const[a]=this.pieces.splice(t,1);return this.pieces.splice(e,0,a),!0}remove(t){return!Number.isInteger(t)||t<0||t>=this.pieces.length?!1:(this.pushUndo(),this.pieces.splice(t,1),!0)}undo(){return this.undoStack.length===0?!1:(this.redoStack.push(this.pieces.slice()),this.pieces=this.undoStack.pop(),!0)}redo(){return this.redoStack.length===0?!1:(this.undoStack.push(this.pieces.slice()),this.pieces=this.redoStack.pop(),!0)}clear(){this.pieces.length!==0&&(this.pushUndo(),this.pieces=[])}toDef(){return va(this.place,this.laps,this.pieces)}pushUndo(){this.undoStack.push(this.pieces.slice()),this.undoStack.length>On&&this.undoStack.shift(),this.redoStack.length=0}}function Hn(i){const t=[];let e=!1,s=!1,a=!1,o=!1,n=0,r=0;for(let l=0;l<i.length;l++){const c=i[l];if(c==="M"||c==="N"?n=0:(n+=1,n>=6&&(a=!0)),_n.has(c)?(r+=1,r>3&&(o=!0)):r=0,l>0){const h=i[l-1];(h==="I"&&c==="J"||h==="J"&&c==="I")&&(e=!0),qn.has(h)&&$n.has(c)&&(s=!0)}}return e&&t.push("Avoid placing I and J bars back to back; together they block all lanes."),s&&t.push("Leave landing room after jumps (E, F, H) instead of a bar or gap."),a&&t.push("Add a cooling strip (M or N) within every 6 pieces."),o&&t.length<3&&t.push("Break up stretches of more than 3 flat pieces with hills or jumps."),t}function Wn(i){return`${xa}-${i.place}-${i.laps}-${i.pieces.join("")}`}function Xn(i){if(typeof i!="string")return null;const t=i.trim().split("-");if(t.length!==4)return null;const[e,s,a,o]=t;if(e!==xa||!ba(s)||a!=="1"&&a!=="2"&&a!=="3"||o.length<oi||o.length>Qt)return null;const n=[];for(let l=0;l<o.length;l++){const c=o[l];if(!ni(c))return null;n.push(c)}const r=Number(a);return va(s,r,n)}const ri=2,is=20,Ri=24,ya="tr2_index",ot=1/is,se=50,As=1/se,Vs=100,Kn=1/Vs,jt=5,ie=1,cs=2,Ae=1e-4;function wa(i,t){return`tr2_${i}_${t}`}function li(i){return i==="125"||i==="250"||i==="450"}function Yn(i,t,e){if(i===null||typeof i!="object"||Array.isArray(i))return!1;const s=i;if(s.v!==ri||typeof s.hash!="string"||s.hash.length===0||s.hash!==t||!li(s.bike)||s.bike!==e||typeof s.time!="number"||!Number.isFinite(s.time)||s.time<=0||!Array.isArray(s.frames)||s.frames.length<jt||s.frames.length%jt!==0)return!1;const a=s.frames,o=a.length/jt;if(o>=2&&s.time+.001<(o-2)*ot)return!1;for(let n=0;n<a.length;n++){const r=a[n];if(typeof r!="number"||!Number.isInteger(r)||n%jt===4&&(r<0||r>3))return!1}return!0}function Qn(){const i=K.loadGhost(ya);if(!Array.isArray(i))return[];const t=new Set,e=[];for(let s=0;s<i.length;s++){const a=i[s];typeof a=="string"&&a.length>0&&!t.has(a)&&(t.add(a),e.push(a))}return e}function ka(i){const t=Qn(),e=t.indexOf(i);if(!(e===t.length-1&&e>=0&&t.length<=Ri)){for(e>=0&&t.splice(e,1),t.push(i);t.length>Ri;){const s=t.shift();K.saveGhost(s,null)}K.saveGhost(ya,t)}}function ci(i,t){if(typeof i!="string"||i.length===0||!li(t))return null;const e=wa(i,t),s=K.loadGhost(e);return Yn(s,i,t)?(ka(e),s):null}class Jn{frames=[];sampleCount=0;lastQX=0;lastQY=0;lastQZ=0;lastQP=0;hasPrev=!1;prevTime=0;prevX=0;prevY=0;prevZ=0;prevPitch=0;prevFlags=0;reset(){this.frames.length=0,this.sampleCount=0,this.lastQX=0,this.lastQY=0,this.lastQZ=0,this.lastQP=0,this.hasPrev=!1,this.prevTime=0,this.prevX=0,this.prevY=0,this.prevZ=0,this.prevPitch=0,this.prevFlags=0}record(t,e){if(!Number.isFinite(e)||e<0||this.hasPrev&&e<this.prevTime)return;const s=(t.mode==="fall"?ie:0)|(t.turbo?cs:0);this.sampleCount===0?this.pushSample(t.x,t.y,t.z,t.pitch,s):this.emitTicksUpTo(t,e,s,!0),this.hasPrev=!0,this.prevTime=e,this.prevX=t.x,this.prevY=t.y,this.prevZ=t.z,this.prevPitch=t.pitch,this.prevFlags=s}finish(t,e){if(!Number.isFinite(e)||e<0)return;const s=(t.mode==="fall"?ie:0)|(t.turbo?cs:0);if(this.sampleCount===0)this.pushSample(t.x,t.y,t.z,t.pitch,s);else{this.emitTicksUpTo(t,e,s,!1);const a=(this.sampleCount-1)*ot;e>a+Ae?this.pushSample(t.x,t.y,t.z,t.pitch,s):this.replaceLastSample(t.x,t.y,t.z,t.pitch,s)}this.hasPrev=!0,this.prevTime=e,this.prevX=t.x,this.prevY=t.y,this.prevZ=t.z,this.prevPitch=t.pitch,this.prevFlags=s}toData(t,e,s){return{v:ri,hash:t,bike:e,time:s,frames:this.frames.slice()}}saveIfBest(t,e,s){if(typeof t!="string"||t.length===0||!li(e)||!Number.isFinite(s)||s<=0||this.sampleCount===0||this.sampleCount>=2&&s+.001<(this.sampleCount-2)*ot)return!1;const a=ci(t,e);if(a!==null&&s>=a.time)return!1;const o=wa(t,e),n=this.toData(t,e,s);return K.saveGhost(o,n),ka(o),!0}emitTicksUpTo(t,e,s,a){const o=a?e+Ae:e-Ae,n=e-this.prevTime;for(;this.sampleCount*ot<=o;){const r=this.sampleCount*ot;if(this.hasPrev&&n>Ae&&r<e-Ae){const l=Math.max(0,Math.min(1,(r-this.prevTime)/n)),c=this.prevX+(t.x-this.prevX)*l,h=this.prevY+(t.y-this.prevY)*l,p=this.prevZ+(t.z-this.prevZ)*l,d=this.prevPitch+At(t.pitch-this.prevPitch)*l,u=l<.5?this.prevFlags:s;this.pushSample(c,h,p,d,u)}else this.pushSample(t.x,t.y,t.z,t.pitch,s)}}pushSample(t,e,s,a,o){const n=Math.round(t*se),r=Math.round(e*se),l=Math.round(s*se),c=Math.round(a*Vs);this.sampleCount===0?this.frames.push(n,r,l,c,o):this.frames.push(n-this.lastQX,r-this.lastQY,l-this.lastQZ,c-this.lastQP,o),this.lastQX=n,this.lastQY=r,this.lastQZ=l,this.lastQP=c,this.sampleCount+=1}replaceLastSample(t,e,s,a,o){const n=this.frames.length-jt,r=this.lastQX-this.frames[n],l=this.lastQY-this.frames[n+1],c=this.lastQZ-this.frames[n+2],h=this.lastQP-this.frames[n+3],p=Math.round(t*se),d=Math.round(e*se),u=Math.round(s*se),f=Math.round(a*Vs);this.frames[n]=p-r,this.frames[n+1]=d-l,this.frames[n+2]=u-c,this.frames[n+3]=f-h,this.frames[n+4]=o,this.lastQX=p,this.lastQY=d,this.lastQZ=u,this.lastQP=f}}class Ma{valid;duration;count;xs;ys;zs;pitches;flags;monoX;timeCursor=0;xCursor=0;constructor(t){if(!t||t.v!==ri||!Array.isArray(t.frames)||t.frames.length<jt||t.frames.length%jt!==0||!Number.isFinite(t.time)||t.time<0){this.valid=!1,this.duration=0,this.count=0,this.xs=new Float64Array(0),this.ys=new Float64Array(0),this.zs=new Float64Array(0),this.pitches=new Float64Array(0),this.flags=new Uint8Array(0),this.monoX=new Float64Array(0);return}const e=t.frames.length/jt;this.count=e,this.xs=new Float64Array(e),this.ys=new Float64Array(e),this.zs=new Float64Array(e),this.pitches=new Float64Array(e),this.flags=new Uint8Array(e),this.monoX=new Float64Array(e);let s=0,a=0,o=0,n=0,r=-1/0;for(let c=0;c<e;c++){const h=c*jt,p=t.frames[h],d=t.frames[h+1],u=t.frames[h+2],f=t.frames[h+3],m=t.frames[h+4];if(!Number.isFinite(p)||!Number.isFinite(d)||!Number.isFinite(u)||!Number.isFinite(f)||!Number.isFinite(m)){this.valid=!1,this.duration=0;return}s+=p,a+=d,o+=u,n+=f;const g=s*As;this.xs[c]=g,this.ys[c]=a*As,this.zs[c]=o*As,this.pitches[c]=n*Kn,this.flags[c]=m&3,g>r&&(r=g),this.monoX[c]=r}const l=e>=2?(e-2)*ot:0;this.duration=t.time>=l?t.time:l,this.valid=!0}at(t,e){if(!this.valid||!Number.isFinite(t))return!1;const s=this.count;if(s===1||t<=0)return this.timeCursor=0,this.writeSample(0,e),!0;if(t>=this.duration)return this.timeCursor=s-2,this.writeSample(s-1,e),!0;let a=this.timeCursor,o=a*ot,n=a===s-2?this.duration:(a+1)*ot;if(t<o||t>n){if(a+1<s-1){const f=a+1===s-2?this.duration:(a+2)*ot;t>=n&&t<=f?(a+=1,o=n,n=f):(a=Math.floor(t*is),a<0?a=0:a>s-2&&(a=s-2),o=a*ot,n=a===s-2?this.duration:(a+1)*ot)}else a=Math.floor(t*is),a<0?a=0:a>s-2&&(a=s-2),o=a*ot,n=a===s-2?this.duration:(a+1)*ot;this.timeCursor=a}const r=n-o,l=r>0?(t-o)/r:0,c=a+1;e.x=this.xs[a]+(this.xs[c]-this.xs[a])*l,e.y=this.ys[a]+(this.ys[c]-this.ys[a])*l,e.z=this.zs[a]+(this.zs[c]-this.zs[a])*l,e.pitch=this.pitches[a]+At(this.pitches[c]-this.pitches[a])*l;const h=r>0?1/r:0;e.vx=(this.xs[c]-this.xs[a])*h,e.vy=(this.ys[c]-this.ys[a])*h,e.vz=(this.zs[c]-this.zs[a])*h;const p=l<.5?a:c,d=this.flags[p];let u=p;if(d&ie)for(;u>0&&p-u<is&&this.flags[u-1]&ie;)u--;return e.fall=d&ie?Math.max(0,t-(u-.5)*ot):0,e.falling=(d&ie)!==0,e.turbo=(d&cs)!==0,!0}timeAt(t){if(!this.valid||!Number.isFinite(t))return 0;const e=this.count,s=this.monoX;if(e===1||t<=s[0])return this.xCursor=0,0;if(t>=s[e-1])return this.xCursor=e-2,this.duration;let a=this.xCursor;if((a<0||a>e-2)&&(a=0),!(t>s[a]&&t<=s[a+1]))if(a+1<=e-2&&t>s[a+1]&&t<=s[a+2])a+=1,this.xCursor=a;else{let c=1,h=e-1;for(;c<h;){const p=c+h>>>1;s[p]<t?c=p+1:h=p}a=c-1,this.xCursor=a}const o=a+1,n=s[o]-s[a],r=a*ot,l=o===e-1?this.duration:o*ot;return n<=0?r:r+(t-s[a])/n*(l-r)}writeSample(t,e){e.vx=e.vy=e.vz=e.fall=0,e.x=this.xs[t],e.y=this.ys[t],e.z=this.zs[t],e.pitch=this.pitches[t];const s=this.flags[t];e.falling=(s&ie)!==0,e.turbo=(s&cs)!==0}}const Zn=24e3;class tr{constructor(t,e){this.ctx=t;const s=t.createBuffer(1,e.length,Zn);s.getChannelData(0).set(e);const a=t.createBufferSource();a.buffer=s,a.loop=!0,this.out=t.createGain(),this.out.gain.value=0,a.connect(this.out).connect(t.destination),a.start()}out;level=0;volume(t){t!==this.level&&(this.level=t,this.out.gain.setTargetAtTime(t,this.ctx.currentTime,t?.04:.008))}}const Ue=[6,10,14,18,24];class er{wind=0;tyres=0;spool=0;release=0;pitch=0;reset(){this.wind=this.tyres=this.spool=this.release=this.pitch=0}step(t,e){const s=Math.min(1,t.vx/21),a=t.grounded?0:Math.min(1,t.gap/1.6),o=s*s*(.04+.16*a+Math.max(0,-t.vy)*a*.007);this.wind+=(o-this.wind)*(1-Math.exp(-e*14));const n=t.ground==="rough"?.26:t.ground==="mud"?.17:.082;this.tyres=t.grounded?s*n:0,this.pitch=t.ground==="mud"?340:780+s*1050;const r=t.turbo&&t.mode==="ride"&&!t.finished,l=this.spool;this.spool+=((r?1:0)-l)*(1-Math.exp(-e*(r?10:19))),this.release=Math.max(0,this.release*Math.exp(-e*10)+(l-this.spool)*.36)}}class sr{gear=0;cut=0;rpm=0;load=0;hz=0;phase=0;reset(){this.gear=this.cut=this.rpm=this.load=this.phase=0}step(t,e){const s=t.gas&&t.mode!=="fall";if(this.phase+=e,this.cut=Math.max(0,this.cut-e),t.grounded){for(;this.gear<Ue.length-1&&t.vx>Ue[this.gear];)this.gear++,this.cut=.085;for(;this.gear>0&&t.vx<Ue[this.gear-1]-1.4;)this.gear--}const a=Math.sin(this.phase*12)+.6*Math.sin(this.phase*19),o=t.vx/Ue[this.gear];let n=s?.21+o*.79:o*.78;t.grounded||(n=s?1.04+.065*Math.sin(t.air*43)+.035*a:.13),t.vx<1&&s&&(n=.64+.18*a),t.mode==="fall"&&(n=.12+a*.05),this.cut>0&&(n*=.64),this.rpm+=(Math.max(.08,n)-this.rpm)*(1-Math.exp(-e*(s?20:9)));const r=s?t.grounded?t.turbo?1:.8:.46:.08;this.load+=((this.cut?0:r)-this.load)*(1-Math.exp(-e*32));const l=t.bike==="125"?1.34:t.bike==="450"?.76:1;this.hz=(36+97*this.rpm+a*(2.2-this.load*1.9))*l}}function Ts(i,t){const e=new Float32Array(33),s=new Float32Array(33),a=t==="125"?.12:t==="450"?.31:.21;for(let o=1;o<e.length;o++){const n=Math.exp(-o*a)*(o%2?.73:1);e[o]=n*Math.cos(.07*o*o),s[o]=n*Math.sin(.07*o*o)}return i.createPeriodicWave(e,s)}function ir(i,t,e){return Math.max(0,1-Math.hypot(i,t,e*.62)/13)**2}function ar(i){return .86*Math.tanh(i/3.6)}class or{oscillator;gain;stereo;active=!1;constructor(t,e,s){this.oscillator=t.createOscillator(),this.oscillator.setPeriodicWave(s),this.gain=t.createGain(),this.gain.gain.value=0,this.stereo=t.createStereoPanner(),this.oscillator.connect(this.gain).connect(this.stereo).connect(e),this.oscillator.start()}update(t,e,s){const a=e?e.x-t.x:0,o=e&&e.mode==="ride"?ir(a,e.y-t.y,e.z-t.z):0;if(!o||!e){this.active&&this.gain.gain.setTargetAtTime(0,s,.024),this.active=!1;return}this.active=!0;const n=(t.vx-e.vx)*Math.tanh(a/1.8),r=(45+e.vx*3.7+e.id*4)*(1+n*.009);this.oscillator.frequency.setTargetAtTime(r,s,.026),this.stereo.pan.setTargetAtTime(ar(a),s,.024),this.gain.gain.setTargetAtTime(o*(e.turbo?.128:e.gas?.092:.034),s,.025)}}class nr{ctx=null;out;music;hiss;low;high;tone;engine;crowd;flame;wind;tyres;whistle;tread;road=new er;intake;motor=new sr;rivals=[];waves;bike;volume=0;backing=0;full=!1;active=!1;readVolumes(){const t=K.getSettings();this.volume=Math.max(0,Math.min(1,t.sfxVolume)),this.backing=Math.max(0,Math.min(1,t.musicVolume))}resume(){const t=this.ctx;t&&t.state!=="running"&&t.state!=="closed"&&t.resume().catch(()=>{})}unlock(){if(this.readVolumes(),this.ctx){this.resume();return}if(!window.AudioContext)return;const t=this.ctx=new AudioContext;this.resume(),this.out=t.createGain(),this.out.gain.value=0;const e=t.createWaveShaper(),s=new Float32Array(2049);for(let r=0;r<s.length;r++)s[r]=.55*Math.tanh((r/1024-1)/.55);e.curve=s,this.out.connect(e).connect(t.destination),this.hiss=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const a=this.hiss.getChannelData(0);for(let r=0;r<a.length;r++)a[r]=Math.random()*2-1;this.waves={125:Ts(t,"125"),250:Ts(t,"250"),450:Ts(t,"450")},this.engine=t.createGain(),this.engine.gain.value=0,this.tone=t.createBiquadFilter(),this.tone.frequency.value=450,this.tone.Q.value=.4,this.low=t.createOscillator(),this.high=t.createOscillator(),this.high.type="triangle";const o=t.createGain();o.gain.value=.29,this.low.connect(this.tone),this.high.connect(o).connect(this.tone),this.tone.connect(this.engine).connect(this.out),this.low.start(),this.high.start();for(let r=0;r<5;r++)this.rivals.push(new or(t,this.out,this.waves[r%2?"125":"450"]));this.crowd=this.loop(1060,2.1),this.whistle=t.createBiquadFilter(),this.tread=t.createBiquadFilter(),this.flame=this.loop(1e3,2.8,this.whistle),this.wind=this.loop(970,.54),this.tyres=this.loop(1100,.8,this.tread),this.intake=this.loop(470,1.3);const n=new Worker(new URL(""+new URL("score.worker-BxfHrWNL.js",import.meta.url).href,import.meta.url),{type:"module"});n.onmessage=({data:r})=>{n.terminate(),this.readVolumes(),this.music=new tr(t,r)},n.onerror=()=>n.terminate()}loop(t,e,s){const a=this.ctx,o=a.createBufferSource();o.buffer=this.hiss,o.loop=!0;const n=s??a.createBiquadFilter();n.type="bandpass",n.frequency.value=t,n.Q.value=e;const r=a.createGain();return r.gain.value=0,o.connect(n).connect(r).connect(this.out),o.start(0,Math.random()),r}silence(){this.ctx&&(this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.007),this.music?.volume(0))}reset(){this.motor.reset(),this.road.reset(),this.full=!1,this.music?.volume(0)}frame(t,e,s,a,o){const n=this.ctx;if(!n)return;const r=n.currentTime,l=a||document.hidden||X.isMuted();this.out.gain.setTargetAtTime(l?0:this.volume*.81,r,.007),this.music?.volume(l||s?0:this.backing);const c=t[0];if(s||l){if(this.active){this.engine.gain.setTargetAtTime(0,r,.025),this.intake.gain.setTargetAtTime(0,r,.025),this.flame.gain.setTargetAtTime(0,r,.025),this.wind.gain.setTargetAtTime(0,r,.025),this.tyres.gain.setTargetAtTime(0,r,.025),this.crowd.gain.setTargetAtTime(0,r,.15);for(let d=0;d<this.rivals.length;d++)this.rivals[d].update(c,void 0,r);this.active=!1}return}this.active=!0,this.bike!==c.bike&&(this.bike=c.bike,this.low.setPeriodicWave(this.waves[c.bike]));const h=this.motor;h.step(c,o);const p=this.road;p.step(c,o),this.low.frequency.setTargetAtTime(h.hz,r,.012),this.high.frequency.setTargetAtTime(h.hz*.501,r,.014),this.tone.frequency.setTargetAtTime(270+h.rpm*490+h.load*830,r,.024),this.engine.gain.setTargetAtTime(c.mode==="fall"?.018:.085+.155*h.load,r,.018),this.intake.gain.setTargetAtTime(.025+h.load*.14,r,.03),this.tread.frequency.setTargetAtTime(p.pitch,r,.035),this.tyres.gain.setTargetAtTime(p.tyres,r,.018),this.wind.gain.setTargetAtTime(p.wind+(c.draft?.12:0),r,.025),this.whistle.frequency.setTargetAtTime(920+1430*p.spool+1200*p.release,r,.021),this.flame.gain.setTargetAtTime(.158*p.spool+p.release,r,.018),this.crowd.gain.setTargetAtTime(.015+e*(.29+.055*Math.sin(r*13)),r,.12),c.nitro<80?this.full=!1:c.nitro>=99.5&&!this.full&&(this.full=!0,this.beep(880,880,.09,.2,"square"),this.beep(1320,1320,.14,.2,"square",.09));for(let d=0;d<this.rivals.length;d++)this.rivals[d].update(c,t[d+1],r)}beep(t,e,s,a,o="triangle",n=0){const r=this.ctx;if(!r)return;const l=r.currentTime+n,c=r.createOscillator(),h=r.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+s),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(a,l+.006),h.gain.exponentialRampToValueAtTime(8e-4,l+s),h.gain.linearRampToValueAtTime(0,l+s+.012),c.connect(h).connect(this.out),c.start(l),c.stop(l+s+.02)}puff(t,e,s,a=.8,o=t){const n=this.ctx;if(!n)return;const r=n.currentTime,l=n.createBufferSource();l.buffer=this.hiss;const c=n.createBiquadFilter();c.type="bandpass",c.Q.value=a,c.frequency.setValueAtTime(t,r),c.frequency.exponentialRampToValueAtTime(o,r+e);const h=n.createGain();h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(s,r+.004),h.gain.exponentialRampToValueAtTime(8e-4,r+e),h.gain.linearRampToValueAtTime(0,r+e+.012),l.connect(c).connect(h).connect(this.out),l.start(r,Math.random(),e+.05)}click(){this.unlock(),this.ctx&&!X.isMuted()&&!document.hidden&&(this.out.gain.setTargetAtTime(this.volume*.81,this.ctx.currentTime,.004),this.beep(520,760,.085,.25))}result(t){this.beep(t?523:294,t?659:220,.28,.22),this.beep(t?1047:196,t?1047:147,.52,.22,"triangle",.14)}on(t){if(t.kind==="light"){this.beep(392,390,.24,.31,"triangle");return}if(t.kind==="go"){this.beep(784,780,.55,.34,"square"),this.puff(700,.9,.25);return}if(t.kind==="takedown"&&(t.by===0||t.id===0)){this.beep(110,40,.32,.6,"square"),this.puff(900,.35,.6,.7,160),t.by===0&&[523,659,988].forEach((e,s)=>this.beep(e,e*1.01,.2,.24,"square",.1+s*.07)),navigator.userActivation?.hasBeenActive&&X.vibrate(30);return}if(t.id===0)switch(t.kind){case"flip":[587,740,880,1175,1480].forEach((e,s)=>this.beep(e,e*1.01,.3,.2,"triangle",s*.05)),this.puff(2200,.5,.4,.8,5200);break;case"jump":this.puff(990,.4,.35+t.power*.61,.52,3200),this.beep(180,570,.26,.09+t.power*.21,"sine");break;case"land":this.beep(130,42,.18,.35+t.power*.5,"sine"),this.puff(260,.2,.25+t.power*.35),t.landing==="rough"&&(this.puff(1800,.32,.53,.72,330),this.beep(135,56,.2,.37,"triangle",.085)),t.landing==="perfect"&&([659,880,1319].forEach((e,s)=>this.beep(e,e*1.01,.28,.22,"triangle",s*.055)),navigator.userActivation?.hasBeenActive&&X.vibrate(14));break;case"fall":this.beep(190,38,.4,.7,"sawtooth"),this.puff(1500,.5,.6,.6,180),this.beep(900,240,.16,.14,"square",.12),navigator.userActivation?.hasBeenActive&&X.vibrate([30,30,50]);break;case"back":this.beep(240,420,.13,.2);break;case"cool":this.puff(3600,.45,.4,.9,1800),this.beep(700,1500,.22,.16,"sine");break;case"mud":this.puff(640,.42,.62,.64,135),this.beep(95,225,.11,.26,"sine",.04),this.beep(130,280,.09,.14,"sine",.13);break;case"bump":this.beep(210,90,.1,.3+t.power*.3,"square");break;case"lane":this.puff(2450,.17,.32,.73,720);break;case"holeshot":[523,784,1047].forEach((e,s)=>this.beep(e,e,.2,.24,"square",s*.05));break;case"lap":[660,880].forEach((e,s)=>this.beep(e,e,.22,.24,"triangle",s*.1));break;case"finish":[523,659,784,1047,1319].forEach((e,s)=>this.beep(e,e,.34,.26,"triangle",s*.09));break}}}const $=[{id:"redrock",name:"Redrock Kickoff",place:"canyon",laps:2,pieces:["A","D","M","B","A","K","N","R","A","I","M","F","D","L","N","H","A"],medals:[29.8,33,36.2]},{id:"pine",name:"Pine Rhythm",place:"forest",laps:2,pieces:["B","G","M","R","A","J","F","N","C","K","R","E","M","D","G","B","N","H","A"],medals:[33.9,38.9,43.9]},{id:"lagoon",name:"Lagoon Mudway",place:"beach",laps:2,pieces:["A","K","M","L","I","B","N","O","F","K","J","M","C","P","L","N","Q","D","G","H","A"],medals:[33.6,39,44.5]},{id:"frost",name:"Frost Mine Bridges",place:"snow",laps:2,pieces:["F","M","S","R","N","O","H","D","M","S","Q","L","C","N","P","R","E","M","S","B","A"],medals:[42,47,51.9]},{id:"floodlight",name:"Floodlight Finale",place:"stadium",laps:2,pieces:["G","M","H","Q","R","N","I","S","F","M","K","C","J","G","N","L","H","A","M","R","Q","F","B"],medals:[43.3,49.3,55.2]}],rr="html,body,.r5-app{overscroll-behavior:none;-webkit-touch-callout:none;-webkit-user-select:none}.r5-app{--l: calc(env(safe-area-inset-left) + 10px) ;--r: calc(env(safe-area-inset-right) + 10px) ;--t: calc(env(safe-area-inset-top) + 6px) ;--b: calc(env(safe-area-inset-bottom) + 12px) }@media(pointer:coarse),(max-width:900px){.r5-topbar{padding:var(--t) var(--r) 0 var(--l)}.r5-bar-group{gap:8px}.r5-topbar .r5-icon-btn,.r5-app button{min-width:44px;min-height:44px}.r5-topbar .r5-icon-btn{padding:0 9px}.r5-touch-deck{bottom:0;padding:0 var(--r) var(--b) var(--l);gap:8px}.tr-place,.tr-lap{left:calc(var(--l) + 2px)}.tr-clock,.tr-gap,.tr-speed{right:calc(var(--r) + 2px)}.tr-guide b{font-size:18px}.tr-nitro-label{white-space:nowrap}.tr-big small{font-size:15px}.tr-pop{font-size:21px}.tr-gap{white-space:nowrap}.tr-place{transform-origin:left center}.tr-menu{padding-inline:calc(var(--l) + 4px) calc(var(--r) + 4px);padding-bottom:var(--b)}.tr-track{width:100%}.tr-build{padding:calc(var(--t) + 56px) var(--r) var(--b) var(--l)}.tr-tools,.tr-strip,.tr-shelf{gap:8px}.tr-tools .tr-btn{font-size:13px;padding:4px 8px}.tr-strip,.tr-shelf{flex:none;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:4px;min-height:0}.tr-strip{touch-action:pan-x}.tr-tools output{padding:4px 7px}.tr-piece{height:54px}.tr-piece small{font-size:10px}.tr-end,.r5-modal-backdrop{padding:var(--t) var(--r) var(--b) var(--l)}.tr-card{width:min(100%,450px)}.tr-ends{gap:8px}.tr-ends .tr-btn{font-size:13px;padding:6px 8px}.tr-scale b{left:clamp(34px,var(--at),100% - 34px)}.r5-btn-row .r5-btn{padding:8px 12px}.r5-eyebrow{font-size:13px}.r5-app:has(.tr-end:not(.tr-hidden,.tr-sample *)) .r5-topbar,.r5-app:has(.r5-modal-backdrop:not(.is-hidden,.tr-sample *)) :is(.r5-topbar,.r5-touch-deck){visibility:hidden}}@media(orientation:portrait)and (max-width:900px){.tr-menu{padding-top:calc(var(--t) + 68px)}.tr-map{top:calc(var(--t) + 53px);width:calc(100% - var(--l) - var(--r) - 12px)}.tr-place{top:calc(var(--t) + 91px);font-size:39px}.tr-lap{top:calc(var(--t) + 132px);font-size:14px}.tr-clock{top:calc(var(--t) + 94px);font-size:22px}.tr-gap{top:calc(var(--t) + 122px);font-size:13px}.tr-speed{top:calc(var(--t) + 142px);font-size:20px}.tr-guide{top:calc(var(--t) + 94px);left:46%;transform:translate(-50%) scale(.76)}.tr-big{top:max(calc(var(--t) + 119px),26%);font-size:40px}.tr-launch{top:max(calc(var(--t) + 152px),36%)}.tr-hud:has(.tr-launch:empty) .tr-big,.tr-deadline{top:calc(var(--t) + 172px)}.tr-nitro{bottom:calc(var(--b) + 136px)}.tr-nitro-label{bottom:calc(var(--b) + 164px)}.tr-tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.tr-tools .tr-btn{font-size:12px;padding:2px;letter-spacing:0}.tr-tools output{grid-area:3 / 1 / 4 / -1}.tr-end{place-items:end center}.tr-card{padding:12px 10px}.tr-card h2{font-size:32px}.tr-facts{gap:8px}.tr-card p{margin:8px 0}.tr-stars{font-size:44px}.tr-ends .tr-btn{flex:auto;font-size:13px;padding:4px}.tr-track b{left:5px;right:3px;bottom:5px;font-size:13px}.tr-track u{top:3px}.tr-track em:not(:empty)+u{top:auto;bottom:3px}.tr-track:has(em:not(:empty)) b{bottom:16px}}@media(orientation:portrait)and (max-height:670px){.tr-logo{font-size:42px}.tr-bike{padding:5px}.tr-place{font-size:34px}.tr-lap{top:calc(var(--t) + 127px)}.tr-clock{font-size:19px}.tr-gap{top:calc(var(--t) + 117px)}.tr-speed{top:calc(var(--t) + 136px)}.tr-big{font-size:35px}.tr-launch{font-size:15px}.r5-dpad-race{grid-template-columns:repeat(2,52px);grid-template-rows:repeat(2,46px)}.r5-dpad-race .r5-tbtn-sm{width:52px;height:46px}.tr-nitro{bottom:calc(var(--b) + 116px);height:20px}.tr-nitro-label{bottom:calc(var(--b) + 138px)}.tr-card{padding:8px}.tr-card h2{font-size:26px}.tr-stars{font-size:34px;margin:3px 0}.tr-facts{margin-bottom:8px}.tr-facts b{font-size:18px}.tr-end .tr-btn{letter-spacing:0}.tr-splits div{padding:3px 1px}}@media(orientation:landscape)and (max-height:560px){.tr-place{top:calc(var(--t) + 52px);font-size:36px}.tr-lap{top:calc(var(--t) + 91px);font-size:14px}.tr-clock{top:calc(var(--t) + 54px);font-size:22px}.tr-gap{top:calc(var(--t) + 81px);font-size:14px}.tr-speed{top:calc(var(--t) + 101px);font-size:20px}.tr-map{top:calc(var(--t) + 4px)}.tr-guide{left:var(--l);top:calc(var(--t) + 114px);transform:scale(.76)}.tr-big{top:calc(var(--t) + 69px);font-size:36px}.tr-launch{top:calc(var(--t) + 96px)}.tr-deadline{top:calc(var(--t) + 54px)}.tr-nitro{bottom:var(--b);width:30vw;height:21px}.tr-nitro-label{bottom:calc(var(--b) + 23px)}.tr-build{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:44px 1fr 44px auto auto;padding-top:var(--t)}.tr-tools{display:contents}.tr-tools>*{pointer-events:auto}#tr-ed-back{grid-column:2}#tr-ed-place{grid-area:3 / 1}#tr-ed-laps{grid-area:3 / 2}#tr-ed-share{grid-area:3 / 3}.tr-tools output{grid-area:3 / 4 / 4 / 6;align-self:center;line-height:1.1}#tr-ed-ride{grid-area:3 / 6}.tr-strip{grid-area:4 / 1 / 5 / -1}.tr-shelf{grid-area:5 / 1 / 6 / -1}.tr-menu{padding-top:calc(var(--t) + 8px)}.tr-logo{margin:0 0 0 88px;font-size:42px}.tr-tracks{gap:9px}.tr-track{aspect-ratio:2;min-height:60px}.tr-track b{left:4px;bottom:5px;right:3px;font-size:12px}.tr-track em{left:3px;top:2px;font-size:10px}.tr-track u{top:3px;right:3px;font-size:10px}.tr-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin-top:10px}.tr-row .tr-btn,.tr-row .tr-bike{min-width:0;padding:4px}.tr-row .tr-btn.is-main{margin:0;font-size:21px}.tr-bike b{font-size:16px}.tr-bike small{font-size:10px}.tr-card{padding:8px 14px}.tr-end{place-items:center end}.tr-end .tr-card{width:min(55vw,450px)}.tr-event,.tr-splits,.tr-scale span{font-size:13px}.tr-card h2{line-height:1.05}.tr-facts{gap:12px}.tr-card p{margin:4px 0 7px}.r5-modal{padding:12px}}@media(orientation:landscape)and (max-width:720px){.r5-dpad-race{grid-template-columns:repeat(2,44px);grid-template-rows:repeat(2,44px)}.r5-dpad-race .r5-tbtn-sm{width:44px;height:44px}.r5-tbtn-act{width:64px;height:64px;font-size:13px}.tr-nitro{width:25vw;left:47%}.tr-nitro-label{left:47%;font-size:14px}.tr-tools .tr-btn{padding:2px;font-size:12px}.tr-ends .tr-btn{padding:4px;letter-spacing:0}.tr-facts{gap:8px}}@media(orientation:landscape)and (max-height:350px){.tr-strip,.tr-shelf{padding-block:1px}.tr-piece{height:44px}.tr-build{grid-template-rows:44px 1fr 44px 54px 54px}.tr-strip,.tr-shelf{border-radius:13px}.tr-splits{font-size:13px;line-height:1.1}.tr-facts{line-height:1.1}.tr-facts b{line-height:1.2}.tr-card p{font-size:13px}.tr-track em:not(:empty)+u{top:auto;bottom:2px}.tr-track:has(em:not(:empty)) b{bottom:14px}.tr-piece svg{top:-3px}.tr-piece small{font-size:9px;bottom:0}.tr-tools output{font-size:12px}.tr-guide{top:calc(var(--t) + 108px)}.tr-menu .tr-logo{font-size:36px}.tr-card{padding:5px 12px}.tr-card h2{font-size:21px}.tr-stars{font-size:27px}.tr-scale{height:14px;margin:22px 8px 21px}.tr-scale span{top:12px}.tr-scale b{font-size:14px}.tr-facts{margin-bottom:4px}.tr-facts b{font-size:15px}.tr-row .tr-btn{font-size:12px}}",lr=`
:root { --ink:#2b1d2e; --paper:#fff4df; --hot:#ff6a1a; --sea:#12a5a8; --sun:#ffc52e; --rose:#e8335a; }
.r5-app { font-family:'Trebuchet MS','Segoe UI',system-ui,sans-serif; }
.r5-topbar { position:absolute; left:0; right:0; top:0; background:none; border:0; backdrop-filter:none; pointer-events:none; z-index:28; padding:10px 12px; padding-top:max(10px,env(safe-area-inset-top)); flex-wrap:nowrap; }
.r5-topbar .r5-chip, .r5-controls-hint, .r5-banner-toast { display:none; }
.r5-topbar .r5-icon-btn { pointer-events:auto; height:36px; min-width:36px; padding:0 11px; font-size:13px; font-weight:900; border-radius:12px; background:var(--paper); color:var(--ink); border:3px solid var(--ink); box-shadow:0 3px 0 var(--ink); }
.r5-topbar .r5-icon-btn:hover { background:#fff; border-color:var(--ink); }
.r5-topbar .r5-icon-btn:active { transform:translateY(2px); box-shadow:0 1px 0 var(--ink); }
.r5-modal-backdrop { background:rgba(43,29,46,.34); backdrop-filter:blur(3px); z-index:32; }
.r5-modal, .tr-card { background:var(--paper); color:var(--ink); border:4px solid var(--ink); border-radius:26px; box-shadow:0 8px 0 var(--ink); }
.r5-modal h2 { font-style:italic; text-transform:uppercase; }
.r5-modal p { color:#6b5563; font-weight:700; }
.r5-eyebrow { background:var(--sun); color:var(--ink); border:3px solid var(--ink); }
.r5-btn, .tr-btn { border:3px solid var(--ink); border-radius:14px; color:var(--ink); background:#fff; box-shadow:0 4px 0 var(--ink); font:900 15px/1 inherit; font-family:inherit; font-weight:900; padding:12px 20px; cursor:pointer; text-transform:uppercase; letter-spacing:.02em; }
.r5-btn:active, .tr-btn:active { transform:translateY(3px); box-shadow:0 1px 0 var(--ink); }
.tr-btn:focus-visible, .tr-track:focus-visible, .tr-bike:focus-visible { outline:4px solid var(--sea); outline-offset:2px; }
.r5-btn-primary, .r5-btn-ok, .tr-btn.is-main { background:linear-gradient(#ff8a2f,var(--hot)); color:#fff; box-shadow:0 4px 0 var(--ink); text-shadow:0 2px 0 rgba(43,29,46,.55); }
.tr-btn:disabled { opacity:.4; cursor:default; }
.tr-out { color:#fff; -webkit-text-stroke:.24em var(--ink); paint-order:stroke fill; font-weight:900; font-style:italic; letter-spacing:.01em; }
.tr-hidden { display:none !important; }
.tr-loading:not(.is-off) { transition:none; }
.tr-sample { position:absolute; inset:0; font-size:16px; pointer-events:none; }
/* Leave one level of colour visible so the browser rasterizes the layers. */
.tr-sample::after { content:''; position:absolute; inset:0; z-index:35; background:rgba(255,207,135,.996); }
.tr-loading > .tr-out { position:relative; z-index:36; }

/* HUD */
.tr-hud { position:absolute; inset:0; z-index:15; pointer-events:none; font-variant-numeric:tabular-nums; }
.tr-place { position:absolute; left:18px; top:56px; font-size:64px; line-height:1; }
.tr-place small { font-size:.42em; margin-left:.06em; }
.tr-place.is-up { animation:trPop .4s; }
.tr-lap { position:absolute; left:20px; top:122px; font-size:19px; }
.tr-clock,.tr-gap,.tr-speed { will-change:transform; }
.tr-clock { position:absolute; right:18px; top:58px; font-size:34px; line-height:1; text-align:right; }
.tr-gap { position:absolute; right:18px; top:98px; font-size:19px; text-align:right; }
.tr-gap.is-ahead { color:#8dff9a; } .tr-gap.is-behind { color:#ffb09c; }
.tr-speed { position:absolute; right:18px; top:122px; font-size:30px; line-height:1; } .tr-speed small { font-size:.5em; margin-left:.25em; } .tr-speed.is-fast { color:var(--sun); }
.tr-map { position:absolute; left:50%; top:12px; width:min(46vw,520px); height:44px; transform:translateX(-50%); }
.tr-map canvas { width:100%; height:100%; display:block; }
.tr-dot { position:absolute; left:0; top:0; width:12px; height:12px; margin:-6px; border-radius:50%; border:2.5px solid var(--ink); will-change:transform; }
.tr-dot.is-me { width:18px; height:18px; margin:-9px; background:var(--hot); border-color:#fff; box-shadow:0 0 0 3px var(--ink); z-index:2; }
.tr-dot.is-ghost { background:rgba(255,255,255,.65); border-color:rgba(43,29,46,.6); }
.tr-nitro { position:absolute; left:50%; bottom:20px; width:min(400px,58vw); height:30px; transform:translateX(-50%) skewX(-14deg); background:var(--paper); border:4px solid var(--ink); border-radius:10px; box-shadow:0 5px 0 rgba(43,29,46,.85); overflow:hidden; }
.tr-nitro i { position:absolute; inset:3px; border-radius:4px; background:linear-gradient(90deg,#1583b8 0,#16b7d9 45%,#5fe8e0 78%,#fff3a8 100%); }
/* Slide paper off a static ramp instead of rasterizing a clipped gradient each frame. */
.tr-nitro em { position:absolute; inset:2px 3px; background:var(--paper); will-change:transform; }
.tr-nitro b { position:absolute; inset:0; display:flex; }
.tr-nitro b span { flex:1; border-right:3px solid rgba(43,29,46,.75); }
.tr-nitro.is-full { border-color:#ff6a1a; box-shadow:0 0 0 3px #ffd34d,0 5px 0 rgba(43,29,46,.85); }
.tr-nitro.is-draft { border-color:#0b7ea3; }
.tr-tilt { position:absolute; left:0; top:0; background:var(--sun); color:var(--ink); font:bold clamp(20px,3.4vh,28px)/1.25 system-ui; width:1.5em; text-align:center; border:3px solid var(--ink); border-radius:50%; box-shadow:0 2px 0 var(--ink); }
.tr-tilt.is-aligned { background:#8dff9a; }
.tr-guide { position:absolute; top:162px; left:18px; width:138px; height:46px; background:var(--paper); border:3px solid var(--ink); border-radius:10px; box-shadow:0 3px 0 var(--ink); transform-origin:top left; }
.tr-guide canvas { position:absolute; left:0; top:0; max-width:none; }
.tr-guide i { position:absolute; top:-2px; left:6px; width:14px; height:14px; background:var(--hot); border-radius:50%; border:2px solid white; box-shadow:0 0 0 2px var(--ink); }
.tr-guide b { position:absolute; top:46px; left:2px; font-size:16px; white-space:nowrap; }
.tr-guide { overflow:visible; } .tr-guide div { position:absolute; inset:0; overflow:hidden; border-radius:7px; }
.tr-launch, .tr-deadline { position:absolute; left:50%; top:38%; transform:translateX(-50%); font-size:clamp(17px,2vw,24px); white-space:nowrap; }
.tr-launch.is-ready { color:#8dff9a; }
.tr-launch { text-align:center; } .tr-launch small { display:block; font-size:.74em; color:#8ff0ff; }
.tr-deadline { top:18%; color:#ffd34d; }
.tr-nitro-label { position:absolute; left:50%; bottom:56px; transform:translateX(-50%); font-size:17px; white-space:nowrap; }
.tr-nitro-label.is-draft { color:#8ff0ff; }
.tr-pop { position:absolute; left:0; top:0; font-size:34px; white-space:nowrap; opacity:0; will-change:transform,opacity; }
.tr-big { position:absolute; left:50%; top:26%; font-size:clamp(44px,7vw,86px); transform:translate(-50%,-50%); opacity:0; white-space:nowrap; }
.tr-big.is-on { animation:trBig 1.1s cubic-bezier(.2,1.4,.4,1) forwards; }
.tr-big small { display:block; font-size:.36em; text-align:center; color:var(--sun); }
.tr-big:has(small) { font-size:clamp(34px,5vw,66px); }
.tr-arrow { position:absolute; left:-15px; top:-22px; width:30px; height:20px; background:var(--ink); clip-path:polygon(0 0,100% 0,50% 100%); will-change:transform; } .tr-arrow::after { content:''; position:absolute; inset:4px 7px 7px; background:var(--hot); clip-path:polygon(0 0,100% 0,50% 100%); }
.tr-hint { position:absolute; left:50%; bottom:92px; transform:translateX(-50%); padding:9px 18px; border-radius:14px; background:var(--paper); border:3px solid var(--ink); color:var(--ink); font-weight:900; font-size:15px; white-space:nowrap; transition:opacity .25s; }
@keyframes trPop { 0%{transform:scale(1.7) rotate(-7deg)} 100%{transform:none} }
@keyframes trShake { 0%{margin-left:-2px} 50%{margin-left:2px} 100%{margin-left:-2px} }
@keyframes trBig { 0%{opacity:0;transform:translate(-50%,-50%) scale(2.2) rotate(-6deg)} 22%{opacity:1;transform:translate(-50%,-50%) scale(1)} 74%{opacity:1;transform:translate(-50%,-50%) scale(1.03)} 100%{opacity:0;transform:translate(-90%,-50%) scale(1) skewX(-20deg)} }
@keyframes trStar { 0%{transform:scale(0) rotate(-120deg)} 70%{transform:scale(1.35) rotate(12deg)} 100%{transform:none} }
@keyframes trIn { 0%{opacity:0;transform:translateY(26px)} 100%{opacity:1;transform:none} }

/* Front page */
.tr-menu { position:absolute; inset:0; z-index:26; display:flex; flex-direction:column; justify-content:space-between; padding:80px clamp(14px,3vw,40px) clamp(14px,2.6vh,28px); overflow:auto; background:linear-gradient(180deg,rgba(255,238,205,.5) 0,rgba(255,238,205,0) 38%,rgba(43,29,46,0) 52%,rgba(43,29,46,.5) 100%); }
.tr-logo { font-size:clamp(50px,8.4vw,112px); line-height:.82; transform:rotate(-4deg); transform-origin:0 50%; margin:0; letter-spacing:-.03em; text-transform:uppercase; }
.tr-logo span { display:block; color:var(--sun); } .tr-logo span+span { color:#fff; margin-left:.42em; }
.tr-goal { font-size:clamp(15px,1.6vw,23px); margin:0 0 22px 4px; }
.tr-goal span { color:var(--sun); margin-right:12px; }
.tr-tracks { display:grid; grid-template-columns:repeat(5,1fr); gap:12px; }
.tr-track { position:relative; padding:0; aspect-ratio:1.55; border:4px solid var(--ink); border-radius:18px; overflow:hidden; cursor:pointer; background:#caa center/cover; box-shadow:0 5px 0 var(--ink); color:#fff; font-family:inherit; text-align:left; transition:transform .16s; }
.tr-track.is-on { border-color:var(--hot); outline:4px solid #fff; transform:translateY(-8px); }
.tr-track b { position:absolute; left:10px; right:8px; bottom:7px; font-size:clamp(12px,1.35vw,18px); line-height:1.05; }
.tr-track em { position:absolute; left:10px; top:7px; font-size:15px; } .tr-track u { position:absolute; right:9px; top:8px; font-size:13px; text-decoration:none; }
.tr-row { display:flex; gap:12px; align-items:stretch; margin-top:16px; flex-wrap:wrap; }
.tr-bike { flex:0 1 178px; padding:9px 13px; text-align:left; border:4px solid var(--ink); border-radius:16px; background:var(--paper); color:var(--ink); font-family:inherit; cursor:pointer; box-shadow:0 5px 0 var(--ink); }
.tr-bike.is-on { background:var(--sun); } .tr-bike b { font-size:19px; font-style:italic; } .tr-bike small { display:block; font-weight:700; font-size:12px; opacity:.8; }
.tr-row .tr-btn { min-width:120px; } .tr-row .is-main { margin-left:auto; min-width:210px; font-size:28px; font-style:italic; border-width:4px; border-radius:18px; }
.tr-loading { position:absolute; inset:0; z-index:25; pointer-events:none; /* over the race, under the menu and the builder, whose buttons work while a track loads */ display:grid; place-items:center; background:#ffcf87; transition:opacity .35s; font-size:36px; }
.tr-loading.is-off { opacity:0; } .tr-idle .tr-loading:not(.is-bad) .tr-out { display:none; }

/* Results */
.tr-end { position:absolute; inset:0; z-index:31; display:grid; place-items:center; padding:54px 14px 14px; background:linear-gradient(90deg,rgba(43,29,46,.45),rgba(43,29,46,.12)); overflow:auto; }
.tr-card { width:min(520px,100%); padding:20px 24px 22px; text-align:center; animation:trIn .35s; }
.tr-card h2 { margin:0; font-size:40px; font-style:italic; text-transform:uppercase; letter-spacing:-.02em; }
.tr-event { font-weight:900; font-size:15px; color:#705260; }
.tr-splits { display:flex; justify-content:center; gap:6px; font-size:14px; font-weight:700; font-variant-numeric:tabular-nums; }
.tr-splits div { flex:1; background:#f8dfb9; padding:6px 2px; border-radius:9px; }
.tr-splits em { font-style:normal; color:#a32146; }
.tr-splits .ahead { color:#006958; }
.tr-card p { font-weight:900; margin:12px 0 16px; }
.tr-stars { font-size:58px; line-height:1; margin:6px 0; } .tr-stars i { display:inline-block; font-style:normal; color:#dccdb8; -webkit-text-stroke:.12em var(--ink); paint-order:stroke fill; margin:0 5px; }
.tr-stars i.is-on { color:var(--sun); animation:trStar .5s backwards; }
.tr-scale { position:relative; height:26px; margin:34px 4px 26px; border:3px solid var(--ink); border-radius:9px; }
.tr-scale i { position:absolute; inset:0; display:flex; border-radius:6px; overflow:hidden; background:#8f8794; }
.tr-scale i::before,.tr-scale i::after,.tr-scale u { content:''; width:25%; background:#ffc52e; }
.tr-scale u { background:#cfd6e0; }
.tr-scale i::after { background:#d98a4a; }
.tr-scale span { position:absolute; top:26px; font-size:12px; font-weight:900; transform:translateX(-50%); }
.tr-scale b { position:absolute; left:var(--at); bottom:100%; transform:translateX(-50%); font-size:16px; font-weight:900; white-space:nowrap; } .tr-scale b::after { content:''; display:block; width:4px; height:20px; margin:0 auto -20px; background:var(--ink); }
.tr-facts { display:flex; justify-content:center; gap:20px; margin-bottom:16px; font-weight:800; } .tr-facts b { display:block; font-size:21px; }
.tr-ends { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }

@media (min-width:1000px) { .tr-end { place-items:center end; padding-right:max(5vw,30px); background:linear-gradient(270deg,rgba(43,29,46,.5),rgba(43,29,46,0) 65%); } }

/* Track builder */
.tr-build { position:absolute; inset:0; z-index:26; pointer-events:none; display:flex; flex-direction:column; justify-content:flex-end; gap:8px; padding:56px 10px 10px; }
.tr-build>* { pointer-events:auto; }
.tr-tools { display:flex; flex-wrap:wrap; gap:7px; align-items:center; } .tr-tools .tr-btn { padding:9px 13px; font-size:13px; border-radius:11px; }
.tr-tools output { flex:1 1 160px; font-weight:800; font-size:13px; padding:7px 11px; border-radius:10px; background:rgba(255,244,223,.92); border:2px solid var(--ink); color:var(--ink); }
.tr-strip, .tr-shelf { background:rgba(255,244,223,.95); border:4px solid var(--ink); border-radius:18px; padding:8px; display:flex; gap:6px; }
.tr-strip { min-height:84px; overflow-x:auto; align-items:center; touch-action:pan-x; } .tr-shelf { flex-wrap:wrap; justify-content:center; }
.tr-piece { position:relative; flex:0 0 auto; width:68px; height:58px; border:3px solid var(--ink); border-radius:12px; background:#ffe0ab; touch-action:none; cursor:grab; padding:0; font-family:inherit; color:var(--ink); }
.tr-piece svg { position:absolute; inset:0; width:100%; height:100%; } .tr-piece b { position:absolute; left:5px; top:2px; font-size:12px; } .tr-piece small { position:absolute; left:2px; right:2px; bottom:2px; font-size:9px; font-weight:800; white-space:nowrap; overflow:hidden; }
.tr-piece.is-on { background:var(--sun); } .tr-piece.is-held { position:fixed; z-index:60; pointer-events:none; transform:scale(1.15) rotate(-4deg); box-shadow:0 10px 0 rgba(43,29,46,.35); }
.tr-slot { flex:0 0 auto; width:6px; height:58px; border-radius:4px; background:var(--hot); }

/* Phones */
.r5-touch-deck { background:none; border:0; z-index:22; user-select:none; }
.r5-tbtn { background:var(--paper); color:var(--ink); border:4px solid var(--ink); box-shadow:0 5px 0 var(--ink); }
.r5-tbtn.is-active { background:var(--sun); color:var(--ink); border-color:var(--ink); }
.r5-tbtn-a { background:linear-gradient(#ff8a2f,var(--hot)); color:#fff; } .r5-tbtn-j { background:linear-gradient(#45d3c9,var(--sea)); color:#fff; }
.tr-idle .r5-touch-deck, .tr-idle [aria-label="Pause"] { display:none; }
@media (pointer:coarse) { .tr-strip,.tr-shelf { scrollbar-width:none; } }
@media (max-width:900px),(pointer:coarse) {
  .tr-guide { left:14px; top:128px; transform:scale(.8); }
  .tr-hint { display:none; }
  .tr-tilt { font-size:18px; border-width:2px; }
  .r5-touch-deck { position:absolute; left:0; right:0; bottom:0; pointer-events:none; padding:10px max(14px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left)); }
  .r5-touch-deck button { pointer-events:auto; }
  .r5-dpad-race { grid-template-columns:repeat(2,58px); grid-template-rows:repeat(2,54px); gap:8px; } .r5-dpad-race .r5-tbtn-sm { width:58px; height:54px; font-size:20px; }
  .r5-tbtn-act { width:84px; height:84px; border-radius:50%; font-size:15px; padding:0; }
  .tr-nitro { bottom:14px; width:min(34vw,300px); height:24px; } .tr-nitro-label { bottom:42px; font-size:14px; }
  .tr-place { font-size:46px; top:52px; left:14px; } .tr-lap { top:100px; left:16px; font-size:15px; }
  .tr-clock { font-size:25px; top:54px; right:14px; } .tr-gap { top:84px; right:14px; font-size:15px; } .tr-speed { top:106px; right:14px; font-size:22px; }
  .tr-map { width:34vw; height:34px; top:12px; } .tr-pop { font-size:25px; }
}
@media (max-width:900px) and (orientation:portrait) {
  .tr-goal { text-align:center; margin-bottom:18px; }
  .tr-card { padding:16px 12px; }
  .tr-facts { font-size:13px; gap:12px; }
  .tr-splits b,.tr-splits em { display:block; }
  .tr-ends .tr-btn { font-size:12px; padding:12px 8px; }
  .tr-track em { font-size:11px; left:3px; top:3px; }
  .tr-track u { right:3px; top:4px; font-size:10px; }
  .tr-map { top:58px; width:calc(100% - 28px); height:34px; } .tr-place { top:102px; } .tr-lap { top:150px; } .tr-clock { top:104px; } .tr-gap { top:134px; } .tr-speed { top:156px; }
  .r5-touch-deck { bottom:22px; } .tr-nitro { bottom:172px; width:72vw; } .tr-nitro-label { bottom:202px; }
  .tr-tracks { grid-template-columns:repeat(6,1fr); gap:9px; } .tr-track { grid-column:span 2; } .tr-track:nth-child(n+4) { grid-column:span 3; aspect-ratio:2.3; } .tr-track b { font-size:14px; left:8px; }
  .tr-bike { flex:1 1 28%; padding:8px; } .tr-bike b { font-size:16px; } .tr-bike small { font-size:10px; }
  .tr-row { gap:8px; } .tr-row .is-main { flex:1 1 48%; min-width:0; } .tr-logo { font-size:min(19vw,9vh); }
  .tr-row .tr-btn:not(.is-main) { padding-inline:8px; font-size:12px; }
  .tr-guide { left:48%; top:108px; transform:translateX(-50%) scale(.78); transform-origin:top center; }
  .tr-guide b { left:50%; transform:translateX(-50%); }
}
@media (max-width:900px) and (orientation:portrait) and (min-height:680px) {
  .tr-end { place-items:end center; padding-bottom:max(4vh,env(safe-area-inset-bottom)); }
}
@media (max-width:360px) and (orientation:portrait) {
  .r5-touch-deck .r5-tbtn-act { width:76px; height:76px; font-size:14px; }
  .tr-guide { transform:translateX(-50%) scale(.62); }
  .tr-ends .tr-btn { font-size:11px; padding:10px 6px; }
}
@media (max-height:480px) {
  .tr-goal { font-size:14px; margin:0 0 14px 4px; }
  .tr-card p { margin:5px 0 9px; font-size:14px; }
  .tr-event { font-size:12px; }
  .tr-splits div { padding:3px; }
  .tr-splits { font-size:12px; }
  .tr-ends .tr-btn { padding:9px 12px; }
  .tr-facts { font-size:13px; }
  .tr-facts b { font-size:17px; }
  .tr-logo { margin-top:6px; }
  .tr-big { font-size:12vh; }
  .tr-launch { top:37%; font-size:16px; }
  .tr-menu { padding-top:12px; } .tr-logo { font-size:50px; margin-left:110px; } .tr-track { aspect-ratio:2.5; } .tr-row { margin-top:10px; flex-wrap:nowrap; } .tr-bike { padding:5px 10px; } .tr-row .tr-btn { min-width:0; padding:8px 14px; } .tr-row .is-main { min-width:130px; font-size:22px; }
  .tr-card { padding:10px 18px 12px; } .tr-card h2 { font-size:26px; } .tr-stars { font-size:36px; margin:0; } .tr-scale { margin:26px 4px 20px; height:20px; } .tr-scale b::after { height:14px; margin-bottom:-14px; } .tr-scale span { top:19px; } .tr-facts { margin-bottom:8px; }
  .tr-end { padding-top:8px; } .tr-shelf { flex-wrap:nowrap; overflow-x:auto; justify-content:flex-start; } .tr-strip { min-height:70px; padding:4px; } .tr-shelf { padding:4px; }
}
@media (orientation:landscape) and (min-width:740px) and (max-height:480px) {
  .tr-end { place-items:center end; }
  .tr-card { width:52vw; }
}
`;function cr(){const i=document.createElement("style");i.textContent=lr+rr,document.head.append(i)}function P(i,t="",e=""){const s=document.createElement(i);return t&&(s.className=t),e&&(s.innerHTML=e),s}const Mt=i=>hr(i/ve);function hr(i){const t=Math.round(i*100),e=Math.floor(t/6e3),s=t%6e3/100;return`${e}:${s<10?"0":""}${s.toFixed(2)}`}const Ii=["canyon","forest","beach","snow","stadium"],pr={mud:"#6e4327",cool:"#39c5dd",rough:"#b98b56",bar:"#e8335a"};function Bi(i){const t=wt[i],e=[];for(let o=0;o<=24;o++){const n=o/24;let r=0;for(;r<t.knots.length-2&&n>t.knots[r+1][0];)r+=1;const[l,c,h,p]=t.knots[r],[d,u,f]=t.knots[r+1],m=(d-l)*t.length,g=(n-l)/(d-l),y=p??h,b=c*(1+2*g)*(1-g)**2+y*m*g*(1-g)**2+u*g*g*(3-2*g)+f*m*g*g*(g-1);e.push(`${(4+n*60).toFixed(1)},${(41-b*5.4).toFixed(1)}`)}const s=pr[t.kind];let a="";if(s)for(let o=0;o<4;o++)t.lanes&1<<o&&(a+=`<rect x="22" y="${15+o*6}" width="24" height="5" rx="2" fill="${s}"/>`);return`<svg viewBox="0 0 68 58"><polyline points="${e.join(" ")}" fill="none" stroke="#2b1d2e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${a}</svg><b>${i}</b><small>${t.label}</small>`}class dr{constructor(t,e,s){this.track=e,this.calls=s;const a=P("div","tr-tools"),o=(n,r,l,c="")=>{const h=P("button",`tr-btn ${c}`,r);h.type="button",h.id=`tr-ed-${n}`,h.onclick=l,this.buttons[n]=h,a.append(h)};o("back","Menu",()=>this.calls.close()),o("undo","Undo",()=>{e.undo()&&this.after(-1)}),o("redo","Redo",()=>{e.redo()&&this.after(-1)}),o("delete","Remove",()=>{e.remove(this.selected)&&this.after(Math.min(this.selected,e.pieces.length-1))}),o("place","",()=>{e.place=Ii[(Ii.indexOf(e.place)+1)%5],this.after(this.selected)}),o("laps","",()=>{e.laps=e.laps%3+1,this.after(this.selected)}),o("share","Code",()=>this.share()),a.append(this.note),o("ride","Ride it!",()=>this.calls.ride(),"is-main");for(const n of _o)this.shelf.append(this.piece(n,-1));this.root.append(a,this.strip,this.shelf),t.append(this.root),window.addEventListener("pointermove",n=>this.drag(n)),window.addEventListener("pointerup",n=>this.drop(n,!1)),window.addEventListener("pointercancel",n=>this.drop(n,!0)),window.addEventListener("lostpointercapture",n=>this.drop(n,!0))}root=P("div","tr-build tr-hidden");strip=P("div","tr-strip");shelf=P("div","tr-shelf");note=P("output");slot=P("div","tr-slot");buttons={};held=null;selected=-1;show(t){this.cancel(),this.root.classList.toggle("tr-hidden",!t),t&&(this.selected=-1,this.draw())}cancel(){this.held?.ghost.remove(),this.held=null,this.slot.remove()}after(t){this.selected=t,this.track.save(),this.draw(),this.calls.changed(t)}share(){const t=Wn({place:this.track.place,laps:this.track.laps,pieces:this.track.pieces}),e=window.prompt("Track code. Copy it to share, or paste another one here:",t);if(e===null||e.trim()===t)return;const s=Xn(e);if(!s){this.note.textContent="That is not a valid track code.";return}this.track.clear(),this.track.pieces=s.pieces,this.track.laps=s.laps,this.track.place=s.place,this.after(-1)}piece(t,e){const s=P("button","tr-piece",Bi(t));return s.type="button",s.title=wt[t].label,s.dataset.piece=t,e>=0&&(s.dataset.index=String(e)),s.addEventListener("pointerdown",a=>{if(this.held||a.button>0)return;a.preventDefault();const o=P("div","tr-piece is-held tr-hidden",Bi(t));document.body.append(o),s.setPointerCapture(a.pointerId);const n=e<0?this.shelf:this.strip;this.held={code:t,from:e,ghost:o,x0:a.clientX,y0:a.clientY,moved:!1,scroll:null,left:n.scrollLeft,id:a.pointerId}}),s.addEventListener("click",a=>{a.detail===0&&this.tap(t,e)}),s}tap(t,e){if(e>=0){this.selected=this.selected===e?-1:e,this.draw(),this.selected>=0&&this.calls.changed(e);return}const s=this.selected>=0?this.selected+1:this.track.pieces.length;this.track.insert(s,t)?this.after(s):this.note.textContent=`A lap holds ${Qt} pieces at most.`}drag(t){const e=this.held;if(!e||t.pointerId!==e.id||!e.moved&&Math.hypot(t.clientX-e.x0,t.clientY-e.y0)<8)return;if(!e.moved&&t.pointerType==="touch"&&Math.abs(t.clientX-e.x0)>Math.abs(t.clientY-e.y0)*1.5){const o=e.from<0?this.shelf:this.strip;o.scrollWidth>o.clientWidth&&(e.scroll=o)}if(e.moved=!0,e.scroll){e.scroll.scrollLeft=e.left+e.x0-t.clientX;return}e.ghost.classList.remove("tr-hidden"),e.ghost.style.left=`${t.clientX-34}px`,e.ghost.style.top=`${t.clientY-40}px`;const s=this.target(t);if(s<0)this.slot.remove();else{const o=this.strip.querySelector(`[data-index="${s}"]`);o?o.before(this.slot):this.strip.append(this.slot)}const a=this.strip.getBoundingClientRect();t.clientX>a.right-40&&(this.strip.scrollLeft+=12),t.clientX<a.left+40&&(this.strip.scrollLeft-=12)}target(t){const e=this.strip.getBoundingClientRect();if(t.clientY<e.top-24||t.clientY>e.bottom+8)return-1;let s=0;return this.strip.querySelectorAll("[data-index]").forEach(a=>{const o=a.getBoundingClientRect();t.clientX>o.left+o.width/2&&(s=Number(a.dataset.index)+1)}),s}drop(t,e){const s=this.held;if(!s||t.pointerId!==s.id||(this.held=null,s.ghost.remove(),this.slot.remove(),e||s.scroll))return;if(!s.moved){this.tap(s.code,s.from);return}const a=this.target(t);if(s.from>=0){if(a<0){this.track.remove(s.from)&&this.after(-1);return}const o=a>s.from?a-1:a;this.track.move(s.from,o)&&this.after(o)}else a>=0&&(this.track.insert(a,s.code)?this.after(a):this.note.textContent=`A lap holds ${Qt} pieces at most.`)}draw(){const t=this.track,e=this.strip.scrollLeft;this.strip.replaceChildren(...t.pieces.map((a,o)=>{const n=this.piece(a,o);return n.classList.toggle("is-on",o===this.selected),n})),this.strip.scrollLeft=this.selected===t.pieces.length-1?9999:e,this.buttons.place.textContent=t.place,this.buttons.laps.textContent=`${t.laps} lap${t.laps>1?"s":""}`,this.buttons.delete.disabled=this.selected<0,this.buttons.ride.disabled=!t.canPlay;const s=oi-t.pieces.length;this.note.textContent=s>0?`Drag pieces onto the strip: ${s} more to go.`:Hn(t.pieces)[0]??`${t.pieces.length} of ${Qt} pieces. Looks good!`}}const ur={mud:"MUD",rough:"GRAVEL",bar:"BAR",cool:"NITRO"},fr={mud:"#874121",rough:"#bc8644",bar:"#ef3854",cool:"#029fcd"},Di=30,He=4;function mr(i){const t=[];for(let e=0;e<i.def.laps;++e)for(const s of i.segments){const{kind:a,lanes:o,length:n}=wt[s.code];if(a!=="bar"&&a!=="mud"&&a!=="rough"&&a!=="cool")continue;const r=n*(a==="bar"?.42:a==="cool"?.1:.08),l=e*i.lap-(a==="bar"?B:0);t.push({kind:a,lanes:o,start:s.start+r+l,end:s.end-r+l})}return t}class gr{root=P("div","tr-guide");map=P("canvas");marker=P("i");label=P("b","tr-out");patches=[];index=0;constructor(){const t=P("div");t.append(this.map),this.root.append(t,this.marker,this.label)}start(t){this.index=0,this.root.hidden=!0,this.patches=mr(t),this.map.width=Math.ceil((t.total+Di)*He),this.map.height=40;const e=this.map.getContext("2d");e.fillStyle="#fff1d7",e.fillRect(0,0,this.map.width,40),e.fillStyle="#b69c86";for(let s=1;s<=3;++s)e.fillRect(0,s*10,this.map.width,1);for(const s of this.patches)for(let a=0;a<4;++a){if(!(s.lanes&1<<a))continue;const o=Math.round(s.start*He),n=Math.round((s.end-s.start)*He),r=a*10+1;if(e.fillStyle=fr[s.kind],e.fillRect(o,r,n,9),e.fillStyle="#ffffff",s.kind==="bar"&&e.fillRect(o,r+3,n,3),s.kind==="cool")for(let l=o+3;l<o+n-4;l+=8)for(let c=0;c<7;++c)e.fillRect(l+3-Math.abs(c-3),r+1+c,3,1)}}frame(t,e){for(;this.index<this.patches.length&&this.patches[this.index].end<t.x;)this.index++;const s=this.patches[this.index];if(!e||!s||s.start-t.x>Di){this.root.hidden||(this.root.hidden=!0);return}this.root.hidden&&(this.root.hidden=!1),this.map.style.transform=`translateX(${(13-t.x*He).toFixed(1)}px)`,this.marker.style.transform=`translateY(${((t.z-zt(0))*10/Z).toFixed(1)}px)`;const a=s.kind==="bar"&&s.lanes&1<<t.lane&&!t.wheelie&&t.grounded,o=a?"BAR · ↺":ur[s.kind];o!==this.label.textContent&&(this.label.textContent=o,this.label.style.color=a?"#ff9985":s.kind==="cool"?"#8ff0ff":"#fff")}}const kt=()=>({x:0,y:0,z:0}),Us=()=>({x:0,y:0,z:0,w:1}),Es=i=>({o:kt(),q:Us(),s:i});function ee(i,t,e){const{x:s,y:a,z:o,w:n}=i,r=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*r+s*h+a*c-o*l,e.y=n*l-s*c+a*h+o*r,e.z=n*c+s*l-a*r+o*h,e.w=n*h-s*r-a*l-o*c,e}function Pt(i,t,e,s,a){const o=2*(i.y*s-i.z*e),n=2*(i.z*t-i.x*s),r=2*(i.x*e-i.y*t);return a.x=t+i.w*o+i.y*r-i.z*n,a.y=e+i.w*n+i.z*o-i.x*r,a.z=s+i.w*r+i.x*n-i.y*o,a}function at(i,t,e,s,a){return Pt(i.q,t*i.s,e*i.s,s*i.s,a),a.x+=i.o.x,a.y+=i.o.y,a.z+=i.o.z,a}function Ps(i,t,e,s){const a=Math.cos(i/2),o=-Math.sin(i/2),n=Math.cos(t/2),r=Math.sin(t/2),l=Math.cos(e/2),c=Math.sin(e/2),h=o*r,p=o*n,d=a*r,u=a*n;return s.x=u*c+h*l,s.y=p*l+d*c,s.z=d*l-p*c,s.w=u*l-h*c,s}function ue(i,t){return t.x=0,t.y=0,t.z=Math.sin(i/2),t.w=Math.cos(i/2),t}function We(i,t,e,s,a,o,n){let r=1/Math.hypot(i,t,e);const l=-i*r,c=-t*r,h=-e*r,p=s*l+a*c+o*h;let d=s-l*p,u=a-c*p,f=o-h*p;r=1/Math.max(1e-6,Math.hypot(d,u,f)),d*=r,u*=r,f*=r;const m=u*h-f*c,g=f*l-d*h,y=d*c-u*l,b=d+c+y;if(b>0){const v=Math.sqrt(b+1)*2;n.w=v/4,n.x=(h-g)/v,n.y=(m-f)/v,n.z=(u-l)/v}else if(d>c&&d>y){const v=Math.sqrt(1+d-c-y)*2;n.w=(h-g)/v,n.x=v/4,n.y=(l+u)/v,n.z=(m+f)/v}else if(c>y){const v=Math.sqrt(1+c-d-y)*2;n.w=(m-f)/v,n.x=(l+u)/v,n.y=v/4,n.z=(g+h)/v}else{const v=Math.sqrt(1+y-d-c)*2;n.w=(u-l)/v,n.x=(m+f)/v,n.y=(g+h)/v,n.z=v/4}return n}function Oi(i,t,e,s,a,o,n,r){let l=t.x-i.x,c=t.y-i.y,h=t.z-i.z;const p=Math.max(1e-4,Math.hypot(l,c,h));l/=p,c/=p,h/=p;const d=Math.min(p,(e+s)*.998),u=(e*e-s*s+d*d)/(2*d),f=Math.sqrt(Math.max(0,e*e-u*u)),m=a*l+o*c+n*h;a-=l*m,o-=c*m,n-=h*m;const g=Math.max(1e-5,Math.hypot(a,o,n));return r.x=i.x+l*u+a/g*f,r.y=i.y+c*u+o/g*f,r.z=i.z+h*u+n/g*f,r}class ge{constructor(t,e){this.omega=t,this.damping=e}value=0;speed=0;step(t,e){const s=Math.ceil(e*90);for(let a=0;a<s;a++){const o=e/s;this.speed+=((t-this.value)*this.omega*this.omega-this.speed*2*this.damping*this.omega)*o,this.value+=this.speed*o}return this.value}set(t){this.value=t,this.speed=0}}function xt(i){const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)}function xr(i,t,e,s){const a=xt(t/.44);i.pitch+=(s-i.pitch)*a,i.y+=(e-i.y)*a,i.front+=(x.suspRest-i.front)*a,i.rear+=(x.suspRest-i.rear)*a,i.gap*=1-a,i.vx*=1-a,i.vz*=1-a,i.vy*=1-a,i.pitchV*=1-a,i.wheelie=i.gas=i.turbo=!1,i.falling&&(i.fall+=t,i.falling=i.fall<x.fallDuration),a===1&&!i.falling&&(i.grounded=!0)}class br{bob=new ge(19,.51);nod=new ge(15,.7);rise=new ge(14,.75);tuck=new ge(21,.82);lastVy=0;clock=0;x=-5;y=29;fold=0;aim=0;glance=0;pump=0;rock=0;reset(){this.clock=this.lastVy=0,this.bob.set(0),this.nod.set(0),this.rise.set(0),this.tuck.set(0)}land(t,e){this.bob.speed-=(t==="rough"?62:t==="good"?32:16)*(.5+e)}step(t,e,s,a,o){this.clock+=e;const n=this.clock+s*1.73,r=xt(1-t.vx/4),l=r*Math.sin(n*4.4),c=o>0?xt(1-o/.65):0,h=r*(t.gas?1:.28)*Math.sin(n*36),p=t.grounded||t.falling?0:xt(t.gap/1.1),d=!t.gas&&t.grounded&&t.vx>3;e>0&&(this.bob.speed-=Math.max(-5,Math.min(9,t.vy-this.lastVy))*3,this.lastVy=t.vy);const u=Math.max(-4,Math.min(2,this.bob.step(0,e))),f=this.rise.step(t.falling?0:Math.max(p,t.wheelie?.27:0,t.turbo?.35:0),e),m=this.nod.step(t.wheelie?-1:Math.max(-1,Math.min(1,-t.pitchV*.36)),e),g=this.tuck.step(t.turbo?1:t.gas?.36:d?-.35:c,e);this.rock=h*.45+c*1.1,this.pump=a*(.86+.14*Math.sin(9*n)),this.x=-5+m*2.25+g*.8+a*1.9;const y=29.6+3.6*f+.54*u+.44*l-.44*c+this.pump*2.4,b=this.x+1;this.y=Math.min(Math.max(28.7,y),12+Math.sqrt(20.85**2-b*b-2.6**2));const v=.46+g*.31+f*.13+m*.24-u*.055+l*.065+h*.04-this.pump*.59;this.fold=Math.max(.02,Math.min(.94,v));const w=36.5-this.y-10*Math.cos(this.fold),M=Math.sqrt(13.9**2-3**2-w*w);this.x=Math.max(this.x,8-10*Math.sin(this.fold)-M),this.aim=Math.max(-.55,Math.min(.55,-t.pitch*.55))-.11-m*.1+u*.045+l*.075+.1*this.pump,this.glance=r*(.1+.46*xt(Math.sin(3.4*n)))*(1-c)+t.vz*.028+this.pump*.35}}function vr(i){const t=i("rivals.body1").attributes.position.count,e=new Float32Array(t*4*10);for(let s=0;s<5;s++){const{aColor:a,aMat:o}=i("rivals.body"+(s+1)).attributes;for(let n=0;n<t;n++)for(let r=0;r<4;r++)e[(s*2*t+n)*4+r]=a.getComponent(n,r),e[((s*2+1)*t+n)*4+r]=o.getComponent(n,r)}return{data:e,width:t}}function yr(i,t,e,s){const a=t.get("rivals.body1"),{data:o,width:n}=vr(c=>t.get(c)),r=new Ks(o,n,10,Qa,Ja);r.needsUpdate=!0;const l=c=>{const h=new Ft({lights:c.lights,side:c.side,uniforms:{...c.uniforms,teamPaint:{value:r}},fragmentShader:c.fragmentShader,vertexShader:`uniform highp sampler2D teamPaint;
`+c.vertexShader.replace("void main() {",`
        void main() {
          // The hinged parts never use the spin channel.
          ivec2 cell = ivec2(gl_VertexID, int(iMore.x) * 2);
          vec4 teamColor = texelFetch(teamPaint, cell, 0);
          vec4 teamMat = texelFetch(teamPaint, cell + ivec2(0,1), 0);
          #define aColor teamColor
          #define aMat teamMat
      `)});return h.shadowSide=c.shadowSide,h};return new os(i,a,l(e),{cap:5,outline:l(s),order:2})}const ct=.042,wr=30,Te=9.5,Xe=17.5,Gi=6,hs=.3,ji=7,kr=9,Mr=12,Sa=[[1,1,1],[.42,.16,.78],[.22,.66,.12],[1,.62,.05],[.86,.07,.06],[.16,.56,.95]];function Cs(i,t){return t.x=i.x,t.y=i.y,t.z=i.z,t.vx=i.vx,t.vy=i.vy,t.vz=i.vz,t.pitch=i.pitch,t.pitchV=i.pitchV,t.front=i.front,t.rear=i.rear,t.fall=i.fall,t.falling=i.mode==="fall",t.grounded=i.grounded,t.wheelie=i.wheelie,t.turbo=i.turbo,t.gas=i.gas,t.safe=i.safe,t.gap=i.gap,t}const Ls=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,pitch:0,pitchV:0,front:hs,rear:hs,fall:0,falling:!1,grounded:!0,wheelie:!1,turbo:!1,gas:!1,safe:0,gap:0,up:0});function Sr(i,t,e,s){return s.x=G(i.x,t.x,e),s.y=G(i.y,t.y,e),s.z=G(i.z,t.z,e),s.vx=G(i.vx,t.vx,e),s.vy=G(i.vy,t.vy,e),s.vz=G(i.vz,t.vz,e),s.pitch=i.pitch+At(t.pitch-i.pitch)*e,s.pitchV=G(i.pitchV,t.pitchV,e),s.front=G(i.front,t.front,e),s.rear=G(i.rear,t.rear,e),s.fall=t.falling&&i.falling?G(i.fall,t.fall,e):t.fall,s.falling=t.falling,s.grounded=t.grounded,s.wheelie=t.wheelie,s.turbo=t.turbo,s.gas=t.gas,s.safe=t.safe,s.gap=G(i.gap,t.gap,e),s}class zr{posture=new br;sway=new ge(13,.6);whip=new ge(6.5,.85);side=1;high=!1;style(t,e){const s=t.grounded||t.falling?0:Math.max(0,Math.min(1,(t.gap-1.2)/1.7));return s>0&&!this.high&&(this.side=-this.side),this.high=s>0,this.whip.step(s*this.side,e)}spin=0;flash=0;pipe=kt();bite=kt();helmet=kt();reset(){this.posture.reset(),this.sway.set(0),this.whip.set(0),this.high=!1,this.side=1,this.spin=0,this.flash=0}}class Ar{bodies=Array.from({length:7},()=>new zr);batches=[];heroBodies;ghostBodies;sets=[];ghost;pose={scale:ct,open:0,flash:0,tint:null};bike=Es(ct);chassis=Es(ct);man=Es(ct);qa=Us();qb=Us();v=kt();hip=kt();a=kt();b=kt();j=kt();front=kt();dir=kt();constructor(t,e,s,a,o){const n=(u,f,m=!0)=>{const g=new os(t,e.get(u),s,{cap:f,outline:a,shadow:m,order:2});return this.batches.push(g),g},r=n("bikes.wheel",14),l=n("bikes.swing",7,!1),c=n("bikes.fork",7,!1);this.heroBodies={125:n("bikes.body125",1),250:n("bikes.body250",1),450:n("bikes.body450",1)},this.sets.push({body:this.heroBodies[250],torso:n("hero.torso",1),head:n("hero.head",1),arm:n("hero.arm",2,!1),hand:n("hero.hand",2,!1),thigh:n("hero.thigh",2,!1),shin:n("hero.shin",2),wheel:r,swing:l,fork:c,tint:null});const h={torso:n("rivals.torso",5),arm:n("rivals.arm",10,!1),hand:n("rivals.hand",10,!1),thigh:n("rivals.thigh",10,!1),shin:n("rivals.shin",10)},p=O.lite?yr(t,e,s,a):null;p&&this.batches.push(p);for(let u=1;u<=5;u++)this.sets.push({body:p??n(`rivals.body${u}`,1),head:n(`rivals.head${u}`,1),...h,wheel:r,swing:l,fork:c,tint:Sa[u]});const d=(u,f)=>{const m=new os(t,e.get(u),o,{cap:f,shadow:!1,order:3});return this.batches.push(m),m};this.ghostBodies={125:d("bikes.body125",1),250:d("bikes.body250",1),450:d("bikes.body450",1)},this.ghost={body:this.ghostBodies[250],torso:d("hero.torso",1),head:d("hero.head",1),arm:d("hero.arm",2),hand:d("hero.hand",2),thigh:d("hero.thigh",2),shin:d("hero.shin",2),wheel:d("bikes.wheel",2),swing:d("bikes.swing",1),fork:d("bikes.fork",1),tint:null}}setBike(t){this.sets[0].body=this.heroBodies[t],this.ghost.body=this.ghostBodies[t]}reset(){for(const t of this.bodies)t.reset()}begin(){for(const t of this.batches)t.begin()}end(){for(const t of this.batches)t.end()}put(t,e,s){Pt(s,0,wr*ct,0,this.v),t.addTurned(e.x-this.v.x,e.y-this.v.y,e.z-this.v.z,s,this.pose)}draw(t,e,s,a=0,o=0,n=!1){const r=t===6?this.ghost:this.sets[t],l=this.bodies[t],c=this.pose;l.flash=Math.max(0,l.flash-s*7),c.flash=l.flash,c.recoil=t===0?1:-1,c.tint=null;const h=l.posture;h.step(e,s,t,a,o);const p=e.falling?Math.min(1,e.fall/x.fallDuration):0,d=p>0?xt(p/.8):0,u=p>0?Math.max(0,Math.sin(Math.min(1,p/.8)*Math.PI)):0,f=l.style(e,s),m=Math.atan2(e.vz,Math.max(6,e.vx))*.9+f*.55,g=l.sway.step(e.vz*.045,s)+u*.5+f*.42;if(Ps(m,e.pitch+d*Math.PI*2,g,this.bike.q),this.bike.o.x=e.x,this.bike.o.y=e.y+e.up,this.bike.o.z=e.z,p>0){Pt(this.bike.q,0,15*ct,0,this.v);const _=xt(p/.14)*(1-xt((p-.8)/.2));this.bike.o.x-=this.v.x*_,this.bike.o.y+=(15*ct-this.v.y)*_+u*.94,this.bike.o.z-=this.v.z*_}const y=(e.front-hs)*Gi,b=(e.rear-hs)*Gi,v=(y-b)/(2*Xe);ee(this.bike.q,ue(-v,this.qa),this.chassis.q),at(this.bike,0,-(y+b)/2-h.rock,0,this.chassis.o),s>0&&!n&&(l.spin-=(e.grounded||!e.gas?e.vx:Math.max(e.vx,24))*s/(Te*ct)),l.spin<-628.3185307&&(l.spin+=628.3185307);const w=at(this.bike,-Xe,Te,0,this.a);ee(this.bike.q,ue(l.spin,this.qa),this.qb),this.put(r.wheel,w,this.qb),Pt(this.bike.q,0,-Te*ct,0,this.v),l.bite.x=w.x+this.v.x,l.bite.y=w.y+this.v.y,l.bite.z=w.z+this.v.z;const M=at(this.bike,Xe,Te,0,this.b);ee(this.bike.q,ue(l.spin+1.3,this.qa),this.qb),this.put(r.wheel,M,this.qb),at(this.chassis,10,34,0,this.j),Pt(this.bike.q,1,0,0,this.front);const A=this.j.x-M.x,k=this.j.y-M.y,z=this.j.z-M.z,E=Math.asin((A*this.front.x+k*this.front.y+z*this.front.z)/Math.hypot(A,k,z));ee(this.bike.q,ue(-E,this.qa),this.qb),this.put(r.fork,M,this.qb);const L=-(y+b)/2-h.rock,C=-2+13*v,N=13+L+2*v;at(this.bike,C,N,0,this.j),ee(this.bike.q,ue(Math.atan2(N-Te,C+Xe),this.qa),this.qb),this.put(r.swing,this.j,this.qb),c.spin=t-1,this.put(r.body,at(this.chassis,0,0,0,this.j),this.chassis.q),c.spin=0,at(this.chassis,-23,24,5,l.pipe);const F=xt(p/.14)*(1-xt((p-.65)/.35)),Q=G(h.x,-4,F),W=G(h.y,30,F),Y=G(h.fold,.83,F);if(this.man.q.x=this.chassis.q.x,this.man.q.y=this.chassis.q.y,this.man.q.z=this.chassis.q.z,this.man.q.w=this.chassis.q.w,this.man.o.x=this.chassis.o.x,this.man.o.y=this.chassis.o.y,this.man.o.z=this.chassis.o.z,F>0){const _=xt(p/.66)*-Math.PI*2;Ps(m,e.pitch*(1-F)+_,g*(1-.6*F),this.man.q);const it=Math.sin(Math.min(1,p/.86)*Math.PI)*1.78,vs=Math.sin(Math.min(1,p/.74)*Math.PI);at(this.chassis,Q,W,0,this.hip),Pt(this.man.q,Q*ct,W*ct,0,this.v),this.man.o.x=G(this.hip.x,e.x+it,F)-this.v.x,this.man.o.y=G(this.hip.y,e.y+.84+vs*1.55,F)-this.v.y,this.man.o.z=G(this.hip.z,e.z+.68,F)-this.v.z}c.tint=r.tint;const st=this.man;at(st,Q,W,0,this.hip),ee(st.q,ue(-Y,this.qa),this.qb),this.put(r.torso,this.hip,this.qb);const Nt=Q+Math.sin(Y)*10,le=W+Math.cos(Y)*10,te=at(st,Q+Math.sin(Y)*12.5,W+Math.cos(Y)*12.5,0,this.a);c.tint=null,ee(st.q,Ps(h.glance*(1-F),h.aim*(1-F),0,this.qa),this.qb),this.put(r.head,te,this.qb),l.helmet.x=te.x,l.helmet.y=te.y+.89,l.helmet.z=te.z,c.tint=r.tint,Pt(st.q,1,0,0,this.front);for(let _=-1;_<=1;_+=2){const it=_>0?xt(a):0,vs=h.pump*16-7;at(st,Nt,le,_*6,this.a);const Ua=G(G(8,Nt+7*_,F),Nt-9,it),Ha=G(G(36.5,le+8,F),le+vs,it);F>0||it>0?at(st,Ua,Ha,_*(G(9,11,Math.max(F,it))+3*it*(1-it)),this.b):at(this.chassis,8,36.5,_*9,this.b),Pt(st.q,-.5,.25-it,_*.9,this.dir),Oi(this.a,this.b,ji*ct,ji*ct,this.dir.x,this.dir.y,this.dir.z,this.j),this.put(r.arm,this.a,We(this.j.x-this.a.x,this.j.y-this.a.y,this.j.z-this.a.z,this.front.x,this.front.y,this.front.z,this.qa)),Pt(st.q,.2,1,0,this.dir),this.put(r.hand,this.j,We(this.b.x-this.j.x,this.b.y-this.j.y,this.b.z-this.j.z,this.dir.x,this.dir.y,this.dir.z,this.qa)),at(st,Q,W-1,_*3.4,this.a),F>0?at(st,G(-1,Q+4-4*_,F),G(11,W-17,F),_*G(6,8,F),this.b):at(this.chassis,-1,11,_*6,this.b),Pt(st.q,1,.35,_*.62,this.dir),Oi(this.a,this.b,kr*ct,Mr*ct,this.dir.x,this.dir.y,this.dir.z,this.j),this.put(r.thigh,this.a,We(this.j.x-this.a.x,this.j.y-this.a.y,this.j.z-this.a.z,this.front.x,this.front.y,this.front.z,this.qa)),this.put(r.shin,this.j,We(this.b.x-this.j.x,this.b.y-this.j.y,this.b.z-this.j.z,this.front.x,this.front.y,this.front.z,this.qa))}}}const G=(i,t,e)=>i+(t-i)*e;function Tr(){return da({transparent:!0,depthWrite:!0,fragmentShader:`
      varying vec3 vNormalW;
      varying vec3 vWorld;
      varying vec3 vColor;
      void main() {
        vec3 v = normalize(cameraPosition - vWorld);
        float rim = 1.0 - max(0.0, dot(normalize(vNormalW), v));
        vec3 c = mix(vec3(0.55, 0.85, 1.0), vColor + 0.25, 0.25);
        gl_FragColor = vec4(c * (0.75 + rim * 0.6), 0.20 + 0.42 * rim * rim);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Er(i,t,e,s){const a=At(i+t*Math.min(s,.1)-Math.atan(e));return Math.abs(a)<=x.perfectAngle?"✓":a>0?"↻":"↺"}class Pr{aim={x:0,slope:0,time:0};cue="";x=0;z=0;alpha=0;update(t,e,s,a){if(this.alpha=0,!a||e.grounded||e.mode==="fall"||e.finished){this.cue="";return}if(!this.cue&&s.gap<=.75)return;const o=ai(t,e,this.aim);if(e.air+o.time<=.48||o.x>=t.total){this.cue="";return}this.cue=Er(s.pitch,s.pitchV,o.slope,o.time),this.x=o.x,this.z=zt(e.lane),this.alpha=Math.max(0,Math.min(1,(o.time-.09)*9,(s.gap-.3)*2))}}const za="Gas on green for a boost<small>NITRO into a back wheel · flip on big jumps</small>",Cr=["","st","nd","rd","th","th","th"],qi=5;class Lr{root=P("div","tr-hud tr-hidden");placeEl=P("div","tr-place tr-out");lapEl=P("div","tr-lap tr-out");clockEl=P("div","tr-clock tr-out");gapEl=P("div","tr-gap tr-out");speedEl=P("div","tr-speed tr-out","<b></b><small>KM/H</small>");speed=this.speedEl.querySelector("b");map=P("div","tr-map");line=P("canvas");dots=[];nitro=P("div","tr-nitro","<i></i><em></em><b>"+"<span></span>".repeat(10)+"</b>");cover=this.nitro.querySelector("em");nitroLabel=P("div","tr-nitro-label tr-out");tilt=P("div","tr-tilt");guide=new gr;launch=P("div","tr-launch tr-out");deadline=P("div","tr-deadline tr-out");big=P("div","tr-big tr-out");lapTime=P("small","tr-out");hint=P("div","tr-hint");arrow=P("div","tr-arrow");crowded=0;pops=[];nextPop=0;spot={x:0,y:0};track=null;place=0;shownLap=0;shownTip="";shownClock="";shownGap="";shownNitro=-1;shownSpeed=-1;mapWide=0;width=0;height=0;profile=new Float32Array(0);tick=0;constructor(t){this.map.append(this.line),this.root.append(this.guide.root);for(let e=5;e>=-1;e--){const s=P("div",`tr-dot${e===0?" is-me":e<0?" is-ghost":""}`);e>0&&(s.style.background=`rgb(${Sa[e].map(a=>Math.round(255*Math.min(1,Math.pow(a,1/2.2)))).join(",")})`),this.dots[e<0?6:e]=s,this.map.append(s)}this.root.append(this.map,this.placeEl,this.lapEl,this.clockEl,this.gapEl,this.speedEl,this.nitro,this.nitroLabel,this.hint,this.arrow,this.launch,this.deadline,this.tilt);for(let e=0;e<qi;e++){const s=P("div","tr-pop tr-out");this.pops.push({el:s,x:0,y:0,z:0,age:9,life:1,lift:0}),this.root.append(s)}this.root.append(this.big),t.append(this.root),new ResizeObserver(()=>this.draw()).observe(this.map)}show(t){this.root.classList.toggle("tr-hidden",!t)}start(t,e){this.track=t,this.tilt.hidden=!0,this.guide.start(t),this.crowded=0,this.place=this.shownLap=0,this.shownClock=this.shownGap="",this.shownNitro=-1,this.shownTip="",this.launch.textContent="",this.gapEl.textContent="",this.hint.textContent=e,this.hint.style.opacity=e?"1":"0",this.big.classList.remove("is-on");for(const s of this.pops)s.age=9,s.el.style.opacity="0";this.draw()}draw(){const t=this.track,e=this.map.clientWidth,s=this.map.clientHeight;if(!t||!e)return;this.mapWide=e,this.width=this.root.clientWidth,this.height=this.root.clientHeight;const a=this.line,o=Math.min(2,devicePixelRatio);a.width=e*o,a.height=s*o,this.profile=new Float32Array(Math.ceil(e)+1);const n=a.getContext("2d");n.scale(o,o),n.beginPath();for(let r=0;r<this.profile.length;r++){const l=r/e*t.lap,c=Math.max(j(t,l,1),j(t,l,3));this.profile[r]=s-9-c*(s-18)*.21,n.lineTo(r,this.profile[r])}n.lineJoin=n.lineCap="round",n.strokeStyle="#2b1d2e",n.lineWidth=10,n.stroke(),n.strokeStyle="#fff4df",n.lineWidth=4.5,n.stroke()}dot(t,e,s){const a=this.dots[t];if(!s){a.style.opacity!=="0"&&(a.style.opacity="0");return}const o=this.track.lap,n=e>=this.track.total?this.mapWide:(e%o+o)%o/o*this.mapWide;a.style.opacity="1",a.style.transform=`translate(${n.toFixed(1)}px,${(this.profile[Math.round(n)]??0).toFixed(1)}px)`}frame(t,e,s,a,o){const n=t.riders[0];this.guide.frame(n,t.phase==="race");const r=t.place(0),l=t.phase==="grid"&&t.countdown<=ma,c=t.phase!=="grid"?"":l?"GAS!":za;c!==this.shownTip&&(this.shownTip=c,this.launch.innerHTML=c,this.launch.classList.toggle("is-ready",l));const h=Math.ceil(t.remaining/ve),p=h<=20?`FINISH IN ${h}s`:"";if(this.deadline.textContent!==p&&(this.deadline.textContent=p),r!==this.place){const v=r<this.place;this.place=r,this.placeEl.innerHTML=`${r}<small>${Cr[r]}</small>`,this.placeEl.style.color=r===1?"#ffd34d":"#fff",this.placeEl.classList.remove("is-up"),v&&(this.placeEl.offsetWidth,this.placeEl.classList.add("is-up"))}const d=t.track.def.laps,u=Math.max(1,Math.min(d,Math.floor(n.x/t.track.lap)+1));if(u!==this.shownLap&&(this.shownLap=u,this.lapEl.textContent=`LAP ${u}/${d}`),this.tick+=1,this.tick%3===0||t.phase==="done"){const v=Mt(n.finished?n.time:t.time);v!==this.shownClock&&(this.shownClock=v,this.clockEl.textContent=v);const w=Math.round(n.vx*7);w!==this.shownSpeed&&(this.shownSpeed=w,this.speed.textContent=String(w),this.speedEl.classList.toggle("is-fast",w>=120));const M=Number.isNaN(o)?"":`${o<=0?"−":"+"}${Math.abs(o/ve).toFixed(2)}`;M!==this.shownGap&&(this.shownGap=M,this.gapEl.textContent=M&&`GHOST ${M}`,this.gapEl.classList.toggle("is-ahead",o<=0),this.gapEl.classList.toggle("is-behind",o>0))}const f=Math.round(n.nitro*2)/2;f!==this.shownNitro&&(this.shownNitro=f,this.cover.style.transform=`translateX(${f}%)`,this.nitro.classList.toggle("is-full",f>=99.5));const m=n.draft?"SLIPSTREAM!":f>=99.5?"NITRO FULL!":"NITRO";this.nitroLabel.textContent!==m&&(this.nitroLabel.textContent=m,this.nitro.classList.toggle("is-draft",n.draft),this.nitroLabel.classList.toggle("is-draft",n.draft));for(let v=0;v<t.riders.length;v++)this.dot(v,t.riders[v].x,!0);this.dot(6,a,!Number.isNaN(a)),t.phase!=="grid"&&t.time>4&&this.hint.style.opacity!=="0"&&(this.hint.style.opacity="0");let g=t.phase==="grid"||t.time<2.5;for(let v=1;v<t.riders.length;v++)Math.abs(t.riders[v].x-n.x)<2.2&&Math.abs(t.riders[v].y-n.y)<3&&(g=!0);this.crowded=Math.max(0,Math.min(1,this.crowded+(g?6:-2.5)*s)),this.arrow.style.opacity=this.crowded.toFixed(2),this.crowded>0&&(e.playerMarker(this.spot),this.arrow.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px)`);const y=e.hero,b=e.landing.cue;this.tilt.hidden===!!b&&(this.tilt.hidden=!b),b&&(this.tilt.textContent!==b&&(this.tilt.textContent=b,this.tilt.classList.toggle("is-aligned",b==="✓")),e.screen(y.x+2.1,y.y+1.45,y.z,this.spot),this.tilt.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px) translate(-50%,-50%)`);for(const v of this.pops){if(v.age>=v.life)continue;v.age+=s;const w=Math.min(1,v.age/v.life);e.screen(v.x+(y.x-v.x)*.82,Math.max(v.y,y.y+y.up)+3.7+v.lift*1.25+w*1.6,v.z,this.spot),this.height<=480&&this.width>this.height?(this.spot.x=Math.max(this.width*.51,this.spot.x),this.spot.y=Math.max(82,this.spot.y)):this.width<=900&&this.width<this.height&&(this.spot.x=Math.max(this.width*.42,this.spot.x),this.spot.y=Math.max(220,this.spot.y));const M=w<.14?.5+w*5:1.2-Math.min(.2,(w-.14)*1.4);v.el.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px) translate(-50%,-50%) scale(${M.toFixed(3)}) rotate(-5deg)`,v.el.style.opacity=w>.7?((1-w)/.3).toFixed(2):"1"}}pop(t,e,s,a,o,n=.95){const r=this.pops[this.nextPop++%qi];r.lift=0;for(const l of this.pops)l!==r&&l.age<.45&&l.age<l.life&&(r.lift=Math.max(r.lift,l.lift+1));r.el.textContent=t,r.el.style.color=e,r.x=s,r.y=a,r.z=o,r.age=0,r.life=n}split(t,e,s){this.shout(s?"LAST LAP!":`LAP ${t+1}`),this.lapTime.textContent=`LAP ${t}  ·  ${Mt(e)}`,this.big.append(this.lapTime)}shout(t,e="#fff"){this.big.textContent=t,this.big.style.color=e,this.big.classList.remove("is-on"),this.big.offsetWidth,this.big.classList.add("is-on")}}function Aa(i,t){const[e,s,a]=i.medals;return t===0?`★ Top 3 or ${Mt(a)}`:t===1?`★★ Top 3 in ${Mt(s)}`:`★★★ Win in ${Mt(e)}`}function $i(i){return Math.abs(i)<.005?"Even":`${i<0?"−":"+"}${Math.abs(i).toFixed(2)}`}class Ta{laps=new Float64Array(3);delta=new Float64Array(3);count=0;last=0;reference=0;reset(){this.count=this.last=this.reference=0}cross(t,e,s,a,o,n){const r=n?a:a-D*Math.max(0,Math.min(1,(s-t)/Math.max(1e-8,s-e))),l=n?o.duration:o.timeAt(t);this.laps[this.count]=r-this.last,this.delta[this.count]=o.valid?this.laps[this.count]-(l-this.reference):NaN,this.last=r,this.reference=l,this.count++}}const Fr={125:"Light · quick to turn",250:"All-rounder",450:"Fast · burns nitro"},_i=["","1st","2nd","3rd","4th","5th","6th"];class Nr{root=P("div","tr-menu tr-hidden");cards=[];bikes=new Map;goal=P("div","tr-goal tr-out");constructor(t,e){const s=P("h1","tr-logo tr-out","<span>Turbo</span><span>Ridge</span>"),a=P("div"),o=P("div","tr-tracks");$.forEach((c,h)=>{const p=P("button","tr-track");p.type="button",p.dataset.track=String(h),p.style.backgroundImage=`url(../art/turbo-ridge/card-${c.place}${O.lite?"-lite.webp":".jpg"})`,p.onclick=()=>e.look(h),p.ondblclick=()=>e.race(),this.cards.push(p),o.append(p)});const n=P("div","tr-row");for(const c of Object.keys(ti)){const h=P("button","tr-bike",`<b>${c}</b><small>${Fr[c]}</small>`);h.type="button",h.dataset.bike=c,h.onclick=()=>e.bike(c),this.bikes.set(c,h),n.append(h)}const r=P("button","tr-btn","Build a track");r.type="button",r.id="tr-build",r.onclick=()=>e.build();const l=P("button","tr-btn is-main","Race!");l.type="button",l.id="tr-race",l.onclick=()=>e.race(),n.append(r,l),a.append(this.goal,o,n),this.root.append(s,a),t.append(this.root)}show(t){this.root.classList.toggle("tr-hidden",!t)}update(t,e){const s=K.getProgress("turbo-ridge");let a=0;this.cards.forEach((r,l)=>{const c=s.starsByStage[l]??0;a+=c;const h=s.bestTimesMs[l];r.innerHTML=`<em class="tr-out" style="color:#ffd34d">${"★".repeat(c)}</em><u class="tr-out">${h?Mt(h/1e3):""}</u><b class="tr-out">${$[l].name}</b>`,r.classList.toggle("is-on",l===t)});const o=s.starsByStage[t]??0,n=o===3?"Race for a new best":Aa($[t],o);this.goal.innerHTML=`<span>★ ${a}/${$.length*3}</span> ${n}`;for(const[r,l]of this.bikes)l.classList.toggle("is-on",r===e)}}class Ea{constructor(t,e){this.calls=e,t.append(this.root)}root=P("div","tr-end tr-hidden");get open(){return!this.root.classList.contains("tr-hidden")}hide(){this.root.classList.add("tr-hidden")}show(t){const[e,s,a]=t.def.medals,o=t.stars===0,n=t.late?"Out of time":o?"Not this time":t.place===1?"Winner!":`${_i[t.place]} place`,r=t.late?97:t.time<=e?25-Math.min(20,(e-t.time)*6):t.time<=s?25+(t.time-e)/(s-e)*25:t.time<=a?50+(t.time-s)/(a-s)*25:Math.min(95,75+(t.time-a)*2),l=t.stars<3?Aa(t.def,t.stars):t.record?"Race your new ghost!":"Beat your ghost!";let c="";for(let f=0;f<t.splits.count;++f){const m=t.splits.delta[f],g=Number.isNaN(m)?"":`<em class="${m<=0?"ahead":""}">${$i(m/ve)}</em>`;c+=`<div>Lap ${f+1} <b>${Mt(t.splits.laps[f])}</b> ${g}</div>`}const h=P("div","tr-card",`
      <div class="tr-event">${t.def.name} · ${t.bike}</div>
      <h2>${n}</h2>
      <div class="tr-stars">${[0,1,2].map(f=>`<i class="${f<t.stars?"is-on":""}" style="animation-delay:${.25+f*.22}s">★</i>`).join("")}</div>
      <div class="tr-scale"><i><u></u></i><b style="--at:${r.toFixed(1)}%">${t.late?"—":Mt(t.time)}</b>
        <span style="left:25%">${Mt(e)}</span><span style="left:50%">${Mt(s)}</span><span style="left:75%">${Mt(a)}</span></div>
      <div class="tr-facts">
        <div><b>${_i[t.place]}</b>place</div><div><b>${t.takedowns}</b>takedowns</div><div><b>${t.flips}</b>flips</div><div><b>${t.falls}</b>crashes</div>
        <div><b>${Number.isNaN(t.delta)?t.record?"NEW":"—":$i(t.delta/ve)}</b>${t.record?"bike best":"vs ghost"}</div>
      </div>
      <div class="tr-splits">${c}</div>
      <p>${l}</p>
      <div class="tr-ends"></div>`),p=h.querySelector(".tr-ends"),d=(f,m,g,y)=>{const b=P("button",`tr-btn${g?" is-main":""}`,m);b.type="button",this.root.closest("[inert]")||(b.id=f),b.onclick=()=>{this.hide(),y()},p.append(b),g&&b.id&&setTimeout(()=>b.focus({preventScroll:!0}),500)},u=t.next&&!o;u&&d("tr-next","Next track",!0,()=>this.calls.next()),d("tr-retry",o?"Try again":"Race again",!u,()=>this.calls.retry()),d("tr-menu","Menu",!1,()=>this.calls.menu()),this.root.replaceChildren(h),this.root.classList.remove("tr-hidden")}}const Ut=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function Rr(i,t,e){const s=P("div","tr-sample");s.inert=!0,i.prepend(s);try{const a=t.root.cloneNode(!0),o=u=>a.querySelector(".tr-"+u);s.append(a);const n=t.root.querySelectorAll("canvas");a.querySelectorAll("canvas").forEach((u,f)=>u.getContext("2d").drawImage(n[f],0,0));const r=o("nitro"),l=o("nitro em");l.style.transform="translateX(3%)",o("place").innerHTML="1<small>st</small>",o("lap").textContent="LAP 1/2",o("clock").textContent="0:00.00",o("gap").textContent="GHOST +0.00",o("speed b").textContent="0",o("launch").innerHTML=za,o("nitro-label").textContent="NITRO",o("big").textContent="3",o("big").classList.add("is-on"),await Ut(),await Ut(),r.classList.add("is-full"),o("nitro-label").textContent="SLIPSTREAM!",o("nitro-label").classList.add("is-draft"),l.style.transform="translateX(95%)",o("place").classList.add("is-up"),o("speed b").textContent="123",o("speed").classList.add("is-fast"),o("deadline").textContent="FINISH IN 20s",o("tilt").hidden=o("guide").hidden=!1,o("tilt").textContent="✓",o("tilt").style.transform="translate(35vw,40vh)",o("guide b").textContent="MUD",o("pop").textContent="COOL!",o("pop").style.cssText="opacity:1;transform:translate(30vw,50vh) scale(1.2) rotate(-5deg)",await Ut(),r.classList.add("is-draft"),o("big").innerHTML='LAST LAP!<small class="tr-out">LAP 1</small>',await Ut();const c=P("div","r5-modal-backdrop",`<div class="r5-modal">
      <span class="r5-eyebrow">PAUSED</span><h2>Turbo Ridge</h2>
      <div class="r5-btn-row"><button class="r5-btn r5-btn-primary">▶ Resume</button></div></div>`);s.append(c),await Ut(),c.remove(),a.remove();const h=()=>{},p=new Ta;p.count=2,new Ea(s,{retry:h,next:h,menu:h}).show({def:e,bike:"250",stars:3,time:30,falls:0,perfects:2,takedowns:1,flips:1,place:1,delta:0,record:!1,late:!1,next:!0,splits:p});for(const u of s.getAnimations({subtree:!0}))u.currentTime=u instanceof CSSAnimation&&u.animationName==="trStar"?450:180;await Ut(),await Ut(),await Ut()}finally{s.remove()}}const Ir=.36,Br=.2,Pa=30,Dr=Math.tan(Pa*Math.PI/360);function Ee(i,t,e,s){return t+(i-t)*Math.exp(-e*s)}class Or{camera=new Za(Pa,1,4,160);tall=18;wide=32;x=0;y=0;horizon=0;raise=0;preview=!1;close=0;portraitResult=!1;compact=!1;shortPortrait=!1;aspect=16/9;lead=5;ground=0;lift=0;zoom=1;shake=0;clock=0;probe=new Xt;resize(t,e){this.aspect=t/Math.max(1,e),this.portraitResult=t<=900&&e>=680&&t<e,this.shortPortrait=t<e&&e<680,this.compact=t>e&&t<=720,this.camera.aspect=this.aspect}bump(t){this.shake=Math.min(1,Math.max(this.shake,t))}snap(t,e){this.lead=5,this.ground=e,this.lift=0,this.zoom=1,this.shake=0,this.close=0,this.update(t,e,0,0,0,0)}update(t,e,s,a,o,n,r=0,l=!1,c=0){const h=Math.max(0,s-e),p=Math.min(1,this.aspect/1.6),d=this.aspect>1.15,u=this.raise>0&&this.compact,f=u?17:d?14.35:15.2/this.aspect;this.zoom=Ee(this.zoom,1+.03*a+.028*Math.min(7,h)-n*.19,h>1?3.4:2,o),this.close=this.preview?1:Ee(this.close,l?1:0,2.3,o);const m=this.close,g=this.preview?d?8.6:7.6/this.aspect:d?9:10/this.aspect;this.tall=f*this.zoom*(1-m)+g*m,this.wide=this.tall*this.aspect;const y=(4.2+4.6*a)*p*(1-n*.7);this.lead=Math.min(this.wide*.28,Ee(this.lead,y,2.6,o)),this.compact&&(this.lead=Math.min(this.lead,this.wide*(.125-.075*n))),this.ground=Ee(this.ground,e,3.2,o),this.lift=Ee(this.lift,h*.42,6,o),this.shake=Math.max(n||l?0:.34*Math.max(0,a-.7)/.3,this.shake-o*3.4),this.clock+=o;const b=this.shake*this.shake;this.x=t+this.lead+Math.sin(this.clock*71)*.16*b,this.y=this.ground*.62+this.lift+Math.sin(this.clock*83+1)*.22*b;const v=this.preview?d?-.12:this.shortPortrait?-.21:.04:this.compact?.16+.19*Math.min(1,c/.35):d?.23:.06;this.x+=(t+v*this.wide-this.x)*m;const w=s*.87+this.ground*.13+1.05;this.y+=(w-this.y)*m;const M=Ir-.17*m,A=Br-.47*m,k=this.tall/2/Dr,z=this.preview?this.shortPortrait?.22:.11:this.portraitResult?.29:this.shortPortrait?.3:0,E=this.compact?.125:d?.17:this.shortPortrait?.035:.06,L=this.tall*((E-this.raise)*(1-m)-z*m);u&&(this.y=s+.55);const C=this.camera,N=this.x-Math.sin(A)*Math.cos(M)*k,F=this.y+L+Math.sin(M)*k,Q=Math.cos(A)*Math.cos(M)*k+r*m;C.position.set(N,F,Q),C.rotation.set(0,0,0),C.lookAt(this.x,this.y+L,r*m),C.near=Math.max(2,k-26),C.far=k+90,C.updateProjectionMatrix(),C.updateMatrixWorld(),this.horizon=this.probe.set(this.x,0,-22).project(C).y}toScreen(t,e,s,a,o,n){this.probe.set(t,e,s).project(this.camera),n.x=(this.probe.x*.5+.5)*a,n.y=(.5-this.probe.y*.5)*o}}const Vi=0,Gr=1,Fs=2,Ke=3,jr=4,Ns=5,Ui=6,qr=[1,.24,.012],ht=420,Ht=130,Pe=520;let Rs=7;function S(){return Rs=Math.imul(Rs,1664525)+1013904223>>>0,Rs/4294967296}const fe=i=>(S()*2-1)*i,Ye=new $t;function Gt(i,t=1){return Ye.set(i),[Ye.r*t,Ye.g*t,Ye.b*t]}class $r{constructor(t,e){this.few=e;const s=new ps;s.setAttribute("position",new Kt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,2,1,3]),s.setAttribute("iPos",this.aPos),s.setAttribute("iCol",this.aCol),s.setAttribute("iDir",this.aDir),this.mesh=new St(s,xe({transparent:!0,depthWrite:!1,blending:ao,blendSrc:io,blendDst:so,vertexShader:`
        ${qt}
        attribute vec4 iPos;
        attribute vec4 iCol;
        attribute vec4 iDir;
        varying vec2 vUv;
        varying vec4 vCol;
        varying vec3 vInfo;
        varying vec3 vPool;
        void main() {
          vUv = position.xy;
          vCol = iCol;
          vInfo = vec3(iDir.z, iDir.w, iPos.x * 3.7 + iPos.z);
          vPool = poolLight(iPos.xyz, vec3(0.0, 1.0, 0.0));
          vec4 at = viewMatrix * vec4(iPos.xyz, 1.0);
          if (iDir.z == ${Fs.toFixed(1)}) {
            at = viewMatrix * vec4(iPos.xyz + vec3(position.x, 0.0, -position.y) * iPos.w, 1.0);
          } else if (iDir.z == ${Ke.toFixed(1)}) {
            vec2 d = normalize(iDir.xy + 1e-5);
            at.xy += d * position.x * iPos.w * (1.0 + length(iDir.xy)) + vec2(-d.y, d.x) * position.y * iPos.w * 0.13;
          } else if (iDir.z == 5.0) {
            vec2 d = vec2(cos(iDir.x), sin(iDir.x));
            at.xy += (d * (position.x - 0.95) + vec2(-d.y, d.x) * position.y * 0.28) * iPos.w;
          } else {
            float c = cos(iDir.x);
            float s = sin(iDir.x);
            at.xy += vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iPos.w;
          }
          gl_Position = projectionMatrix * at;
        }`,fragmentShader:`
        ${qt}
        varying vec2 vUv;
        varying vec4 vCol;
        varying vec3 vInfo;
        varying vec3 vPool;
        void main() {
          float r = length(vUv);
          if (r > 1.0 && vInfo.x < 4.5) discard;
          vec3 c = vCol.rgb;
          float a = vCol.a;
          float cover = 1.0;
          if (vInfo.x < 0.5) { // puff: lumpy ball with a lit top, eaten away from the edge as it ages
            float n = texture2D(uNoise, vUv * 0.16 + vInfo.z).b;
            float body = 1.0 - r + (n - 0.5) * 0.62;
            float bite = mix(0.04, 0.62, vInfo.y);
            a *= smoothstep(bite, bite + 0.13, body);
            float light = clamp(0.62 + vUv.y * 0.34 - vUv.x * 0.18 + (n - 0.5) * 0.5, 0.0, 1.0);
            c *= mix(ambient(vec3(0.0, 0.2, 0.0)) * 1.25, uSunColor * 0.92 + uSky * 0.5, smoothstep(0.30, 0.62, light)) + vPool;
          } else if (vInfo.x < 1.5) { // glow
            float g = 1.0 - r;
            c *= g * g * (1.0 + 2.0 * smoothstep(0.45, 1.0, g));
            cover = 0.0;
          } else if (vInfo.x < 2.5) { // ring on the ground
            float w = mix(0.20, 0.05, vInfo.y);
            a *= smoothstep(w, 0.0, abs(r - (1.0 - w))) ;
            cover = 0.15;
          } else if (vInfo.x < 3.5) { // streak
            c *= (1.0 - abs(vUv.x)) * smoothstep(1.0, 0.2, abs(vUv.y));
            cover = 0.0;
          } else if (vInfo.x < 4.5) {
            a *= smoothstep(1.0, 0.35, r);
          } else if (vInfo.x < 5.5) {
            float q = vUv.x;
            float y = abs(vUv.y + 0.08 * sin(11.0 * q + 45.0 * uTime));
            float trail = (q + 1.0) * 0.45;
            a *= 1.0 - smoothstep(trail - 0.14, trail, y);
            c = mix(c, vec3(1.8, 1.5, 0.75), smoothstep(0.1, 0.4, trail - y * 1.8));
          } else {
            float turn = sin(vInfo.z + 12.0 * uTime);
            if (abs(vUv.y) > 0.13 + 0.43 * abs(turn)) discard;
            c *= 0.8 + 0.4 * turn;
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * cover);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.lumpColor={value:new $t},this.lumps=new be(new to(1,0),xe({uniforms:{uClod:this.lumpColor},vertexShader:`
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          mat4 m = modelMatrix * instanceMatrix;
          vN = mat3(m) * normal;
          vec4 w = m * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        ${qt}
        uniform vec3 uClod;
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          vec3 n = normalize(vN);
          gl_FragColor = vec4(uClod * (uSunColor * max(0.0, dot(n, uSunDir)) + ambient(n) + poolLight(vW, n)), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),Ht),this.lumps.frustumCulled=!1,this.lumps.instanceMatrix.setUsage(Ct),this.la.fill(-1),t.add(this.lumps);const a=new Me;a.setAttribute("position",this.markPos),a.setAttribute("aInfo",this.markInfo);const o=new Uint16Array(Pe*6);for(let n=0;n<Pe;n++)o.set([n*4,n*4+1,n*4+2,n*4+2,n*4+1,n*4+3],n*6);a.setIndex(new gt(o,1)),this.markMaterial=new Ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uRut:{value:new $t},uNow:{value:0}},vertexShader:"attribute vec2 aInfo; varying vec3 vI; uniform float uNow; void main() { vI = vec3(position.x, aInfo.x, clamp(1.0 - (uNow - aInfo.y) / 9.0, 0.0, 1.0)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform vec3 uRut;
        varying vec3 vI;
        void main() {
          float knob = step(0.36, fract(vI.x * 3.4 + (vI.y > 0.5 ? 0.5 : 0.0)));
          float edge = smoothstep(0.0, 0.16, vI.y) * smoothstep(1.0, 0.84, vI.y);
          gl_FragColor = vec4(uRut * 0.72, edge * (0.30 + 0.34 * knob) * vI.z);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.marks=new St(a,this.markMaterial),this.marks.frustumCulled=!1,this.marks.renderOrder=2,t.add(this.marks)}mesh;lumps;lumpColor;marks;markMaterial;aPos=new vt(new Float32Array(ht*4),4).setUsage(Ct);aCol=new vt(new Float32Array(ht*4),4).setUsage(Ct);aDir=new vt(new Float32Array(ht*4),4).setUsage(Ct);p=new Float32Array(ht*3);v=new Float32Array(ht*3);age=new Float32Array(ht);life=new Float32Array(ht);size=new Float32Array(ht*2);col=new Float32Array(ht*4);kind=new Uint8Array(ht);drag=new Float32Array(ht);lift=new Float32Array(ht);rot=new Float32Array(ht);next=0;jetIndex=-1;lp=new Float32Array(Ht*3);lv=new Float32Array(Ht*3);la=new Float32Array(Ht);ls=new Float32Array(Ht);lf=new Float32Array(Ht);lumpNext=0;m=new ra;q=new eo;axis=new Xt(.6,.5,.62).normalize();at=new Xt;big=new Xt;markPos=new gt(new Float32Array(Pe*4*3),3).setUsage(Ct);markInfo=new gt(new Float32Array(Pe*4*2),2).setUsage(Ct);markNext=0;trail=Array.from({length:6},()=>({x:0,y:0,z:0,on:!1}));flakes=[];theme=null;air=[1,1,1];clock=0;setTheme(t){this.theme=t,this.lumpColor.value.set(t.clod),this.markMaterial.uniforms.uRut.value.set(t.rut),this.air=Gt(t.air.color),this.flakes.length=0;const e=this.few?Math.round(t.air.count*.4):t.air.count;for(let s=0;s<e;s++)this.flakes.push({x:S(),y:S(),z:S(),s:.6+S()*.8});this.clear()}clear(){this.markNext=0,this.marks.geometry.setDrawRange(0,0),this.jetIndex=-1,this.age.fill(1),this.life.fill(0),this.la.fill(-1),this.markInfo.array.fill(-100),this.markInfo.needsUpdate=!0;for(const t of this.trail)t.on=!1}spawn(t,e,s,a,o,n,r,l,c,h,p,d,u,f){const m=this.next;this.next=(m+1)%(ht-80),this.p[m*3]=e,this.p[m*3+1]=s,this.p[m*3+2]=a,this.v[m*3]=o,this.v[m*3+1]=n,this.v[m*3+2]=r,this.age[m]=0,this.life[m]=l,this.size[m*2]=c,this.size[m*2+1]=h,this.col[m*4]=p[0],this.col[m*4+1]=p[1],this.col[m*4+2]=p[2],this.col[m*4+3]=d,this.kind[m]=t,this.drag[m]=u,this.lift[m]=f,this.rot[m]=S()*6.28}dust(t,e,s,a,o,n,r,l=.7,c=.8){this.spawn(Vi,t+fe(.1),e,s+fe(.18),a+fe(.8),o+S()*.8,fe(.7),l*(.7+S()*.6),r*.45,r*(1+S()*.5),n,c,2.6,.7)}glow(t,e,s,a,o,n,r,l){this.spawn(Gr,t,e,s,a,o,0,l,r,r*.35,n,1,1,0)}jet(t,e,s,a,o){const n=.36+Math.min(1,o/20)*.44+S()*.12;this.jetIndex>=0&&this.kind[this.jetIndex]===Ns&&(this.life[this.jetIndex]=0),this.jetIndex=this.next,this.spawn(Ns,t,e,s,0,0,0,.11,n,n,qr,1,0,0),this.rot[this.jetIndex]=a-.05}paper(t,e,s,a){this.spawn(Ui,t,e,s,fe(4),2+S()*6,fe(2),2.3,.12,.075,a,1,.6,-7)}spark(t,e,s,a,o,n,r,l,c){this.spawn(Ke,t,e,s,a,o,n,c,l,l*.6,r,1,1.4,-14)}wind(t,e,s,a,o){this.spawn(Ke,t,e,s,-a,0,0,.28,.8,.9,o,1,0,0)}ring(t,e,s,a,o,n=.42){this.spawn(Fs,t,e+.06,s,0,0,0,n,o*.2,o,a,.9,0,0)}lump(t,e,s,a,o,n,r,l){const c=this.lumpNext;this.lumpNext=(c+1)%Ht,this.lp[c*3]=t,this.lp[c*3+1]=e,this.lp[c*3+2]=s,this.lv[c*3]=a,this.lv[c*3+1]=o,this.lv[c*3+2]=n,this.la[c]=0,this.ls[c]=r,this.lf[c]=l}mark(t,e,s,a,o){const n=this.trail[t];if(!o){n.on=!1;return}if(!n.on||Math.abs(e-n.x)>3){n.x=e,n.y=s,n.z=a,n.on=!0;return}if(e-n.x<.45)return;const r=this.markNext;this.markNext=(r+1)%Pe,this.marks.geometry.drawRange.count=Math.max(this.marks.geometry.drawRange.count,(r+1)*6);const l=.12;this.markPos.setXYZ(r*4,n.x,n.y+.025,n.z-l),this.markPos.setXYZ(r*4+1,n.x,n.y+.025,n.z+l),this.markPos.setXYZ(r*4+2,e,s+.025,a-l),this.markPos.setXYZ(r*4+3,e,s+.025,a+l);for(let c=0;c<4;c++)this.markInfo.setXY(r*4+c,c%2,this.clock);this.markPos.needsUpdate=!0,this.markInfo.needsUpdate=!0,n.x=e,n.y=s,n.z=a}frame(t,e){this.clock+=t,this.markMaterial.uniforms.uNow.value=this.clock;const s=this.aPos.array,a=this.aCol.array,o=this.aDir.array;let n=0;for(let c=0;c<ht-80;c++){if(this.age[c]>=this.life[c])continue;this.age[c]+=t;const h=this.age[c]/this.life[c];if(h>=1)continue;const p=Math.exp(-this.drag[c]*t),d=c*3;this.v[d]*=p,this.v[d+1]=this.v[d+1]*p+this.lift[c]*t,this.v[d+2]*=p,this.p[d]+=this.v[d]*t,this.p[d+1]+=this.v[d+1]*t,this.p[d+2]+=this.v[d+2]*t;const u=n*4,f=this.kind[c],m=f===Fs?1-(1-h)*(1-h)*(1-h):1-(1-h)*(1-h),g=f===Vi?Math.min(1,h*9)*(1-h*h*.4):1-h;s[u]=this.p[d],s[u+1]=this.p[d+1],s[u+2]=this.p[d+2],s[u+3]=this.size[c*2]+(this.size[c*2+1]-this.size[c*2])*m,a[u]=this.col[Qe(c)],a[u+1]=this.col[Qe(c)+1],a[u+2]=this.col[Qe(c)+2],a[u+3]=this.col[Qe(c)+3]*g,f===Ke?(o[u]=this.v[d]*.09,o[u+1]=this.v[d+1]*.09):(o[u]=this.rot[c]+h*.8,o[u+1]=0),o[u+2]=f,o[u+3]=h,f===Ns&&(o[u]=this.rot[c],a[u+3]=Math.min(1,2*(1-h))),f===Ui&&(o[u]+=h*14,a[u+3]=Math.min(1,4*(1-h))),n++}const r=this.theme?.air;if(r){const c=e.wide*1.15,h=e.tall*.9;for(const p of this.flakes){p.y-=r.fall*p.s*t/h;const d=p.x*c+Math.sin(this.clock*p.s+p.z*9)*.4-this.clock*r.drift*p.s,u=e.x-c/2+((d-e.x+c/2)%c+c)%c,f=e.y-h*.32+(p.y%1+1)%1*h,m=n*4;s[m]=u,s[m+1]=f,s[m+2]=4-p.z*13,s[m+3]=r.size*p.s,a[m]=this.air[0],a[m+1]=this.air[1],a[m+2]=this.air[2],a[m+3]=.55+.45*Math.sin(this.clock*2*p.s+p.x*20)*r.glow,o[m]=0,o[m+1]=0,o[m+2]=jr,o[m+3]=0,n++}}this.mesh.geometry.instanceCount=n,this.mesh.visible=n>0,Je(this.aPos,n),Je(this.aCol,n),Je(this.aDir,n);let l=0;for(let c=0;c<Ht;c++){if(this.la[c]<0)continue;this.la[c]+=t;const h=c*3;this.lv[h+1]-=24*t,this.lp[h]+=this.lv[h]*t,this.lp[h+1]+=this.lv[h+1]*t,this.lp[h+2]+=this.lv[h+2]*t,this.lp[h+1]<this.lf[c]&&this.lv[h+1]<0&&(this.lp[h+1]=this.lf[c],this.lv[h+1]*=-.3,this.lv[h]*=.5,this.lv[h+2]*=.5);const p=1-this.la[c]/1.1;if(p<=0){this.la[c]=-1;continue}this.q.setFromAxisAngle(this.axis,c+this.la[c]*9);const d=this.ls[c]*Math.min(1,p*4);this.m.compose(this.at.set(this.lp[h],this.lp[h+1],this.lp[h+2]),this.q,this.big.set(d*1.2,d*.85,d)),this.lumps.setMatrixAt(l++,this.m)}this.lumps.count=l,this.lumps.visible=l>0,l&&Je(this.lumps.instanceMatrix,l)}}const Qe=i=>i*4;function Je(i,t){const e=i.live??={start:0,count:0};e.count=t*i.itemSize,i.clearUpdateRanges(),i.updateRanges.push(e),i.needsUpdate=!0}function Ca(i){i.vertexShader=i.vertexShader.replace("float w = max(0.0, q.y)",`
      if (iMore.y > 0.5) {
        float flap = time * 8.4 - q.x * 0.17 + place.x * 0.64;
        p.z += q.x * 0.23 * sin(flap);
        p.y += q.x * 0.10 * cos(flap * 0.79);
        return;
      }
      float w = max(0.0, q.y)`);const t=i.vertexShader.lastIndexOf("}"),e=`varying vec2 vRace;
`;return i.vertexShader=e+i.vertexShader.slice(0,t)+`
    vRace = vec2(smoothstep(4.5, 24.0, -world.z), max(0.0, iAnim.z));
    // Preserve lane order while keeping the pack visible through the foreground arch.
    if (abs(iAnim.z) > 0.5) gl_Position.z = 0.18 * gl_Position.z - 0.82 * gl_Position.w;
  }`,i.uniforms.uMist={value:new $t},i.fragmentShader=e+`uniform vec3 uMist;
`+i.fragmentShader.replace("#include <tonemapping_fragment>",`
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, vRace.x * 0.48);
      #include <tonemapping_fragment>`),i}function _r(){const i=Ca(da());return i.fragmentShader=i.fragmentShader.replace("gl_FragColor = vec4(lit, 1.0);",`
    float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.0);
    float edgeLight = rim * max(0.0, dot(n, vec3(0.73, 0.68, 0.0)));
    lit += vRace.y * (albedo * 0.24 + vec3(0.95, 0.62, 0.28) * edgeLight);
    gl_FragColor = vec4(lit, 1.0);`),i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>",`
    if (vRace.y > 0.5 && vColor.r > 0.38 && vColor.g < 0.26 && vColor.b < 0.04) {
      float shine = smoothstep(0.025, 0.37, gl_FragColor.b);
      gl_FragColor.gb = gl_FragColor.r * mix(vColor.gb / vColor.r, vec2(0.32, 0.06), shine);
    }
    #include <colorspace_fragment>`),i}function Vr(){const i=Ca(Do());return i.vertexShader=i.vertexShader.replace("world.xyz += push;","world.xyz += push * (1.0 + 0.38 * max(0.0, iAnim.z));"),i}class Ur{constructor(t){this.steps=t}built="";done="";turn=0;generation=0;compiling=Promise.resolve();shows(t){return this.done===this.steps.key(t)}cancel(){this.turn++}invalidate(){this.cancel(),this.generation++,this.built=this.done=""}async open(t){const e=++this.turn,s=this.steps.key(t),a=await this.steps.load(t);if(e!==this.turn||(await this.compiling,e!==this.turn))return!1;if(this.built!==s){this.built=this.done="",this.steps.build(t,a),this.built=s;const o=this.generation,n=this.steps.compile().then(()=>{o===this.generation&&(this.done=s)});this.compiling=n.catch(()=>{this.built=""}),await n}return e===this.turn}}async function Hr(i){if(O.lite&&typeof DecompressionStream=="function"){const t=location.pathname.includes("/games/")?"../models/":"./models/";try{const e=await fetch(t+"turbo-ridge/"+i+".lite.bin");if(e.ok&&e.body){const s=e.body.pipeThrough(new DecompressionStream("gzip")),a=await new Response(s).arrayBuffer(),o=pa(a);return new Ys(Object.entries(o))}}catch{}}return Po("turbo-ridge",[i])}const Hi=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function Wr(i,t,e){const s=[],a=[],o=new Set;t.traverse(n=>{if(!(n instanceof St))return;const r=n.geometry,l=n.visible,c=n.frustumCulled;if(a.push(()=>{n.visible=l,n.frustumCulled=c}),n.visible=n.frustumCulled=!1,o.has(r))return;if(o.add(r),n instanceof be){const p=n.count;a.push(()=>{n.count=p}),n.count=1}if(r instanceof ps){const p=r.instanceCount;a.push(()=>{r.instanceCount=p}),r.instanceCount=1}const h=r.drawRange.count;a.push(()=>{r.drawRange.count=h}),r.drawRange.count=Math.min(h||3,6),s.push(n)});try{i.compile(t,e);for(let n=0;n<s.length;n+=60){if(await Hi(),i.getContext().isContextLost())return;const r=Math.min(n+60,s.length);for(let l=n;l<r;l++)s[l].visible=!0;i.shadowMap.needsUpdate=!0,i.render(t,e);for(let l=n;l<r;l++)s[l].visible=!1}await Hi()}finally{for(const n of a)n();i.shadowMap.needsUpdate=!0}}class Xr{constructor(t){this.ceiling=t,this.ratio=t}ratio;elapsed=0;slow=0;healthy=0;cooldown=0;pending=!1;retry=20;reset(){this.elapsed=this.slow=this.healthy=0,this.pending=!1,this.cooldown=Math.max(this.cooldown,.6)}sample(t,e,s){if(!(t>0&&t<=.1))return this.reset(),!1;if(this.cooldown>0)return this.cooldown-=t,!1;if(this.elapsed+=t,t>.022&&(this.slow+=t),this.elapsed>=1.5&&(this.slow>this.elapsed*.26?this.pending=!0:this.slow<this.elapsed*.04&&(this.pending=!1),this.elapsed=this.slow=0),this.healthy=t<.024?this.healthy+t:0,!e)return!1;if(this.pending&&this.ratio>1)this.ratio=Math.max(1,this.ratio-.125);else if(s&&this.healthy>this.retry&&this.ratio<this.ceiling)this.ratio=Math.min(this.ceiling,this.ratio+.125),this.retry*=2;else return!1;return this.reset(),this.cooldown=4,!0}}function T(i,t){let e=Math.imul(i|0,374761393)^Math.imul((t|0)+77,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}class Kr{xyz=[];rgb=[];indices=[];point(t,e,s,a,o=1){return this.xyz.push(t,e,s),this.rgb.push((a>>16)*o,(a>>8&255)*o,(a&255)*o),this.xyz.length/3-1}quad(t,e,s,a){this.indices.push(t,e,s,t,s,a)}geometry(){const t=new Me;return t.setAttribute("position",new Kt(this.xyz,3)),t.setAttribute("pigment",new gt(new Uint8ClampedArray(this.rgb),3,!0)),t.setIndex(this.indices),t}}const La={canyon:[[10,143,748,231],[846,11,612,363],[10,570,748,188],[831,454,642,304]],forest:[[10,76,748,298],[794,68,715,306],[10,548,748,210],[822,425,660,333]],beach:[[29,18,710,356],[783,115,738,259],[21,435,725,323],[791,534,722,224]],snow:[[15,39,737,335],[786,197,732,177],[21,441,726,317],[778,420,748,338]],stadium:[[27,10,714,364],[778,114,748,260],[10,405,748,353],[896,394,512,364]]};function Yr(i){const{lap:t,def:{place:e}}=i,s=e==="stadium",a=4*Math.max(1,Math.round(t/(s?101:118))),o=t/a,n=t*37+e.charCodeAt(0),r=[0,1,2,3];for(let l=3;l>0;l--){const c=Math.floor(T(n,l)*(l+1));[r[l],r[c]]=[r[c],r[l]]}return[!0,!1].map(l=>{const c=[];for(let h=0;h<a;h++){const p=n+h*2+ +l,d=(h+(l?.68:.27)+(T(p,11)-.5)*.62)*o,u=h-h%2,f=T(n+u,l?21:22)<.5,m=(h+(l?2:0))%4,g=r[f?m^1:m],[,,y,b]=La[e][g],v=e==="beach"?(l?10:12.1)+T(p,12)*2.6:(l?12.4:14)+T(p,12)*(l?3.4:5.2),M=(s||e==="forest"||e==="beach"||l&&(e==="canyon"||g===1))&&T(p,13)<.47;c.push({x:d,cell:g,width:v,height:v*b/y*(.89+.14*T(p,14)),flip:M})}return c})}function Fa(i){return i>1.15?1.05:.82}const Qr=`
  attribute vec4 rect;
  attribute vec4 card;
  attribute vec2 layer;
  varying vec2 vUv;
  varying vec3 vFade;
  void main() {
    vec2 uv = position.xy;
    if (card.z < 0.) uv.x = 1. - uv.x;
    vUv = rect.xy + uv * rect.zw;
    vFade = vec3(position.y, layer);
    vec2 p = card.xy + vec2(position.x - .5, position.y) * vec2(abs(card.z), card.w);
    gl_Position = vec4(2. * p, .9999, 1.);
  }`,Jr=`
  uniform sampler2D atlas;
  uniform vec3 haze;
  uniform float beach;
  varying vec2 vUv;
  varying vec3 vFade;
  void main() {
    vec4 paint = texture2D(atlas, vUv);
    float low = 1. - smoothstep(0., .32, vFade.x);
    float far = vFade.y;
    vec3 air = mix(haze, vec3(.55, .72, .97), .13 + .39 * far);
    float mist = .067 + .35 * far + low * mix(.34, .045, beach);
    paint.rgb = mix(paint.rgb, air, mist);
    paint.a *= smoothstep(0., mix(.21, .029, beach), vFade.x) * vFade.z;
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }`;class Zr{shapes=new vt(new Float32Array(32),4);cards=new vt(new Float32Array(32),4);layers=new vt(new Float32Array(16),2);material=new Ft({uniforms:{atlas:{value:null},haze:{value:new $t},beach:{value:0}},vertexShader:Qr,fragmentShader:Jr,transparent:!0,depthWrite:!1,toneMapped:!1});mesh=new St(new ps,this.material);anchor=new Xt;rows=[];lap=1;place="canyon";horizon=0;constructor(t){const e=this.mesh.geometry;e.setAttribute("position",new Kt([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("rect",this.shapes),e.setAttribute("card",this.cards.setUsage(Ct)),e.setAttribute("layer",this.layers.setUsage(Ct)),e.instanceCount=8,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-7,t.add(this.mesh)}build(t,e,s){if(this.material.uniforms.atlas.value=s,this.mesh.visible=!!s,!!s){this.lap=t.lap,this.place=t.def.place,this.horizon=e.horizon,this.rows=Yr(t),this.material.uniforms.haze.value.setHex(e.haze),this.material.uniforms.beach.value=+(this.place==="beach");for(let a=0;a<8;a++){const[o,n,r,l]=La[this.place][a%4];this.shapes.setXYZW(a,(o-3)/1536,1-(n+l+3)/768,(r+6)/1536,(l+6)/768)}this.shapes.needsUpdate=!0}}frame(t){if(!this.mesh.visible)return;const e=t.wide/t.tall,s=this.place==="beach",a=this.place==="stadium",o=t.horizon*.5-.006,n=t.camera;for(let r=0;r<2;r++){const l=r===0,c=this.rows[r],h=this.anchor.set(t.x,0,l?-48:-22).applyMatrix4(n.matrixWorldInverse),p=n.projectionMatrix.elements[5]/(-2*h.z),d=t.x-h.x/n.matrixWorldInverse.elements[0],u=o+(s?((l?.454:.424)-this.horizon)*Fa(e):l?-.005:-.043),f=Math.max(.075,.5-u-(e>1.15?.115:.16));for(let m=0;m<4;m++){let g=1/0,y=1/0,b=c[0];for(let z=0;z<c.length;z++){const E=c[z];if(E.cell!==m)continue;const L=E.x-d,C=L-this.lap*Math.round(L/this.lap);Math.abs(C)<Math.abs(g)?(y=Math.abs(g),g=C,b=E):y=Math.min(y,Math.abs(C))}y=Math.min(y,this.lap-Math.abs(g));const v=Math.min(1,(y-Math.abs(g))/6),w=b.width*p,M=(l?.156:.244)*(a?.83:1),A=Math.min(b.height*p,f,M),k=r*4+m;this.cards.setXYZW(k,g*p/e,u,(b.flip?-w:w)/e,A),this.layers.setXY(k,+l,v)}}this.cards.needsUpdate=this.layers.needsUpdate=!0}}const rt=I/2*Z,Wi=28,Xi=-30,Hs=(i,t)=>j(i,t,I-1)*.3-1.15,Et=i=>new $t(i),Ki=`
  ${Qs}
  ${qt}
  attribute float aBridge;
  varying float vBridge;
  attribute vec4 aKind; // land, cut face, ambient occlusion, height of the top edge above the cut
  varying vec3 vWorld;
  varying vec3 vN;
  varying vec4 vKind;
  varying vec3 vPool;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vN = normal;
    vBridge = aBridge;
    vKind = aKind;
    vPool = poolLight(world.xyz, normal);
    projectShadow(world, normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Na=`
  uniform vec4 uBikes[6];
  uniform vec4 uAim;
  vec3 landing(vec3 c, vec2 p) {
    vec2 d = abs(p - uAim.xy);
    if (uAim.w <= 0.0 || d.y > 0.8 || d.x > 1.65) return c;
    // Two inward chevrons painted onto the actual slope, beneath traffic.
    float edge = max(abs(d.x - 0.87 - d.y * 0.65) - 0.14, d.y - 0.59);
    vec3 paint = mix(vec3(1.6, 0.85, 0.06), vec3(0.16, 1.6, 0.42), uAim.z);
    paint = mix(paint, vec3(0.048, 0.023, 0.04), smoothstep(-0.055, 0.02, edge));
    return mix(c, paint, (1.0 - smoothstep(0.04, 0.12, edge)) * uAim.w);
  }
  float contactShade(vec3 w) {
    float shade = 0.0;
    for (int i = 0; i < 6; ++i) {
      vec3 d = w - uBikes[i].xyz;
      float h = d.y - d.x * uBikes[i].w;
      float x = abs(d.x);
      float z = d.z * d.z;
      float tyres = (x - 0.72) * (x - 0.72) * 6.0 + z * 9.0 + h * h * 5.0;
      float body = x * x * 0.58 + z * 2.4 + h * h * 0.8;
      shade = max(shade, 0.32 * max(0., 1.0 - body) + 0.53 * max(0., 1.0 - tyres));
    }
    return 1.0 - shade;
  }`,Yi=`
  ${Js}
  ${qt}
  ${Na}
  uniform vec3 uSoil;
  uniform vec3 uLoose;
  uniform vec3 uRut;
  uniform vec3 uLand;
  uniform vec3 uPatch;
  uniform vec3 uStrata[4];
  uniform vec3 uHaze;
  uniform float uField;
  uniform vec2 uPlayer;
  varying float vBridge;
  varying vec3 vWorld;
  varying vec3 vN;
  varying vec4 vKind;
  varying vec3 vPool;

  float clods(vec2 p) { return texture2D(uNoise, p * 0.16).b * 0.62 + texture2D(uNoise, p * 0.41).b * 0.38; }

  void main() {
    vec3 n = normalize(vN);
    vec2 p = vWorld.xz;
    float land = vKind.x;
    float cut = vKind.y;
    // Reveal the low lane through the middle span, leaving a light screen of timber.
    if (vBridge > 0.5 && uPlayer.y < -2.0 && abs(p.y) < 2.08 && vWorld.y > 0.10 && cut < 0.5) {
      float reach = abs(p.x - uPlayer.x + 0.24 * (p.y - uPlayer.y));
      float mask = (1.0 - smoothstep(2.5, 6.0, reach)) * smoothstep(2.0, 2.85, -uPlayer.y);
      float dots = fract(dot(floor(gl_FragCoord.xy), vec2(0.75488, 0.56984)));
      if (dots < 0.87 * mask) discard;
    }
    float wide = texture2D(uNoise, p * 0.021).r;
    float cell = clods(p);
    vec3 albedo;
    float bumpy;
    vec3 facet = normalize(cross(dFdx(vWorld), dFdy(vWorld)));

    if (cut < 0.5 && abs(facet.z) > 0.8) {
      // The side of a bridge: painted upright boards between a top beam and a foot beam.
      float down = vKind.w;
      float board = vWorld.x / 0.62;
      float id = fract(sin(floor(board) * 12.99) * 437.5);
      float gap = smoothstep(0.0, 0.07, fract(board)) * smoothstep(1.0, 0.93, fract(board));
      float grain = texture2D(uNoise, vec2(vWorld.x * 0.55 + id, vWorld.y * 0.05)).g;
      albedo = mix(vec3(0.36, 0.17, 0.075), vec3(0.58, 0.31, 0.13), id * 0.6 + grain * 0.4);
      albedo *= mix(0.32, 1.0, gap);
      float nail = smoothstep(0.075, 0.045, length(vec2((fract(board) - 0.5) * 0.62, abs(down - 0.5) - 0.0)));
      albedo = mix(albedo, vec3(0.10, 0.07, 0.07), nail);
      float beam = smoothstep(0.27, 0.25, down);
      albedo = mix(albedo, vec3(0.70, 0.42, 0.19) * (0.86 + 0.28 * texture2D(uNoise, vec2(vWorld.x * 0.05, down * 0.6)).g), beam);
      albedo *= 1.0 - 0.6 * smoothstep(0.25, 0.27, down) * smoothstep(0.36, 0.27, down);
      bumpy = 0.0;
      n = normalize(vec3((fract(board) - 0.5) * 0.35 * (1.0 - beam), 0.15, 1.0));
    } else if (cut < 0.5) {
      // Packed soil: long brushed streaks, two dark ruts per lane, crumbs of loose soil at the lane edges.
      float streak = texture2D(uNoise, vec2(p.x * 0.013, p.y * 0.33 + 0.02 * wide)).r;
      float fine = texture2D(uNoise, vec2(p.x * 0.028, p.y * 0.16 + 0.01 * cell)).g;
      float lane = fract((p.y + ${rt.toFixed(1)}) / ${Z.toFixed(1)});
      float side = abs(lane - 0.5) * 2.0;
      float wobble = (texture2D(uNoise, vec2(p.x * 0.02, floor((p.y + 4.0) / 2.0) * 0.31)).r - 0.5) * 0.24;
      float crumbs = smoothstep(0.62, 0.98, side + (cell - 0.5) * 0.7);
      float rut = smoothstep(0.13, 0.02, abs(abs(lane - 0.5 + wobble) - 0.12)) * smoothstep(0.25, 0.6, streak + 0.12);
      float tread = 0.54 + 0.46 * smoothstep(0.25, 0.6, fract(p.x * 3.6 + abs(lane - 0.5 + wobble) * 4.0 + cell * 0.3));
      vec3 track = mix(uSoil, uLoose, clamp((streak - 0.42) * 1.5, 0.0, 0.55));
      track = mix(track, uRut, rut * (0.41 + 0.54 * wide) * tread);
      track = mix(track, uLoose * (0.78 + 0.44 * cell), crumbs * 0.8);
      // Churned berms catch light on one side and shade the wheel path just inside.
      float lip = smoothstep(0.7, 0.99, side + (cell - 0.5) * 0.36);
      vec4 grit = texture2D(uNoise, p * vec2(0.16, 0.25));
      float ridge = lip * (lane < 0.5 ? -0.39 : 0.28);
      float gravel = smoothstep(0.58, 0.88, grit.b + 0.25 * (cell - 0.5));
      float grain = texture2D(uNoise, p * vec2(0.11, 0.08)).g;
      track *= (0.30 + 0.61 * fine + 0.35 * grit.g + 0.40 * grain) * (1.0 + ridge);
      track *= 0.62 + 0.44 * wide + 0.22 * cell + gravel * crumbs * 0.44;

      float tuft = texture2D(uNoise, p * 0.085).b;
      vec3 grass = mix(uLand, uPatch, smoothstep(0.42, 0.62, wide * 0.7 + tuft * 0.32));
      grass *= 0.90 + 0.2 * texture2D(uNoise, p * 0.13).g;
      float border = smoothstep(0.35, 0.65, land + (cell - 0.5) * 0.55 * step(0.02, land) * step(land, 0.98));
      albedo = mix(track, grass, border);
      bumpy = mix(0.48 + crumbs * 1.25, 0.35, border);
    } else {
      // Cut face: soil layers with a hand-drawn wobble, broken into blocks by cracks.
      float down = vKind.w;
      float wave = (texture2D(uNoise, vec2(p.x * 0.017, 0.3)).r - 0.5) * 1.6 + (texture2D(uNoise, vec2(p.x * 0.09, vWorld.y * 0.05)).r - 0.5) * 0.7;
      float t = (down + wave + 0.14 * (cell - 0.5)) / 1.35;
      float band = floor(t);
      float into = fract(t);
      int i = int(mod(band, 4.0));
      vec3 c = i == 0 ? uStrata[0] : i == 1 ? uStrata[1] : i == 2 ? uStrata[2] : uStrata[3];
      // Packed earth with stones in it: fine clods everywhere, flat stones only here and there.
      vec2 q = vec2(p.x * 0.17 + band * 0.37, vWorld.y * 0.26 + band * 0.21);
      float stone = smoothstep(0.60, 0.74, texture2D(uNoise, q * 0.31 + 0.4).r + (texture2D(uNoise, q).b - 0.5) * 0.5);
      float crack = mix(1.0, smoothstep(0.03, 0.16, texture2D(uNoise, q).a), stone);
      float block = mix(texture2D(uNoise, vec2(p.x * 0.33, vWorld.y * 0.42)).b, texture2D(uNoise, q).b, stone);
      vec4 grit = texture2D(uNoise, vec2(p.x, vWorld.y) * vec2(0.18, 0.23));
      float pebbles = smoothstep(0.69, 0.91, grit.b + (grit.r - 0.5) * 0.28);
      c *= 0.27 + 0.62 * block + 0.65 * grit.g;
      c *= 0.86 + 0.25 * stone + 0.56 * pebbles;
      c *= mix(0.72, 1.0, crack);
      c *= mix(0.74, 1.0, smoothstep(0.0, 0.10, into)) * mix(1.0, 1.10, smoothstep(0.80, 1.0, into));
      albedo = mix(c, mix(uLand, uLoose, 0.35), smoothstep(0.50, 0.30, down + (cell - 0.5) * 0.75));
      albedo *= mix(1.0, 0.54, smoothstep(0.0, 2.8, down)) * (0.77 + 0.4 * grit.g);
      bumpy = 0.8;
      n = normalize(n + vec3((block - 0.5) * 0.8, 0.32 * (crack - 0.6) + (grit.b - 0.5) * 1.6, 0.0));
    }
    // Painted relief from the same cells, lit by the real sun.
    float e = 0.055;
    float gx = clods(p + vec2(e, 0.0)) - cell;
    float gz = clods(p + vec2(0.0, e)) - cell;
    if (cut < 0.5) n = normalize(n - vec3(gx, 0.0, gz) * bumpy * 2.6);

    float sun = clamp(dot(n, uSunDir) * 1.06 + 0.04, 0.0, 1.0) * cloudShade(p * 26.0);
    if (sun > 0.0) sun *= sunShadow();
    float ao = vKind.z;
    vec3 lit = albedo * (uSunColor * sun + ambient(n) * ao + vPool);
    if (abs(p.y) < 4.1) lit = landing(lit, p) * contactShade(vWorld);
    lit = mix(lit, uHaze, smoothstep(-9.0, -26.0, p.y) * 0.75);
    float alpha = uField > 0.5 ? smoothstep(-22.0, -15.5, p.y + (cell - 0.5) * 2.0) : 1.0;
    gl_FragColor = vec4(lit, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,tl=`
  ${Qs}
  ${qt}
  attribute vec4 aPatch;
  varying vec3 vWorld;
  varying vec4 vPatch;
  varying vec3 vPool;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vPatch = aPatch;
    vPool = poolLight(world.xyz, vec3(0.0, 1.0, 0.0));
    projectShadow(world, vec3(0.0, 1.0, 0.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,el=`
  ${Js}
  ${qt}
  ${Na}
  uniform vec3 uMud;
  uniform vec3 uRut;
  uniform vec3 uStone;
  varying vec3 vWorld;
  varying vec4 vPatch;
  varying vec3 vPool;
  void main() {
    vec2 p = vWorld.xz;
    float along = vPatch.y;
    float len = vPatch.w;
    float edge = min(min(along, len - along), min(vPatch.z, 1.0 - vPatch.z) * ${Z.toFixed(1)});
    float cell = texture2D(uNoise, p * 0.12).b;
    float soft = texture2D(uNoise, p * 0.05).r;
    vec3 n = vec3(0.0, 1.0, 0.0);
    vec3 c;
    vec3 glow = vec3(0.0);
    float alpha;
    float shine = 0.0;
    if (vPatch.x < 0.5) { // mud: dark wet pools with a bright sky glint and a thick rim
      float shape = edge + (cell - 0.5) * 0.85 + (soft - 0.5) * 0.5;
      alpha = smoothstep(0.05, 0.12, shape);
      float wet = smoothstep(0.30, 0.55, shape + (soft - 0.5) * 0.6);
      c = mix(uRut * 0.95, uMud, wet);
      vec2 drift = p * 0.07 + vec2(uTime * 0.01, 0.0);
      float ripple = texture2D(uNoise, drift).r;
      n = normalize(vec3((ripple - 0.5) * 1.2, 1.0, (texture2D(uNoise, drift + 0.3).r - 0.5) * 1.2));
      shine = wet * smoothstep(0.50, 0.60, ripple + (cell - 0.5) * 0.3);
      glow = skyMirror(vec3(0.0, 0.5, -0.6)) * shine * 0.34;
    } else if (vPatch.x < 1.5) { // cooling mat: wet blue rubber with white arrows that run forward
      alpha = smoothstep(0.02, 0.06, edge);
      float v = abs(vPatch.z - 0.5) * 2.0;
      float a = fract((along + v * 0.75) / 1.5 - uTime * 0.55);
      float arrow = smoothstep(0.0, 0.05, a - 0.52) * smoothstep(0.0, 0.05, 0.9 - a) * smoothstep(0.86, 0.80, v);
      float rib = 0.92 + 0.08 * step(0.5, fract(along * 5.0));
      c = mix(vec3(0.02, 0.30, 0.52) * rib, vec3(0.62, 0.93, 1.0), arrow);
      c = mix(vec3(0.75, 0.90, 0.95), c, smoothstep(0.08, 0.13, edge));
      glow = vec3(0.10, 0.42, 0.62) * arrow * 0.5;
      shine = smoothstep(0.62, 0.72, texture2D(uNoise, p * 0.06 + vec2(uTime * 0.02, 0.0)).r) * 0.4;
      glow += vec3(0.5, 0.7, 0.8) * shine * 0.4;
    } else { // rough: gravel and stones
      alpha = smoothstep(0.06, 0.16, edge + (cell - 0.5) * 0.7);
      float stone = texture2D(uNoise, p * 0.20).b;
      float gap = texture2D(uNoise, p * 0.20).a;
      c = mix(uRut * 0.8, uStone * (0.75 + 0.5 * stone), smoothstep(0.05, 0.14, gap));
      float e = 0.05;
      n = normalize(vec3(stone - texture2D(uNoise, (p + vec2(e, 0.0)) * 0.20).b, 0.16, stone - texture2D(uNoise, (p + vec2(0.0, e)) * 0.20).b));
    }
    float sun = clamp(dot(n, uSunDir) + 0.04, 0.0, 1.0);
    if (sun > 0.0) sun *= sunShadow();
    gl_FragColor = vec4(c * (uSunColor * sun + ambient(n) + vPool) + glow * (0.4 + 0.6 * sun), alpha);
    gl_FragColor.rgb = landing(gl_FragColor.rgb, p) * contactShade(vWorld);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function sl(i){return{uAim:{value:new Gs},uBikes:{value:Array.from({length:6},()=>new Gs)},uSoil:{value:Et(i.soil)},uLoose:{value:Et(i.loose)},uRut:{value:Et(i.rut)},uLand:{value:Et(i.land)},uPatch:{value:Et(i.patch)},uStrata:{value:i.strata.map(Et)},uHaze:{value:Et(i.haze)},uField:{value:0},uPlayer:{value:new la},uMud:{value:Et(i.mud)},uStone:{value:Et(i.patch).lerp(Et(12103848),.5)}}}function il(i){const t=new Set([0,i.lap]);if(O.lite){for(let s=2;s<(i.segments[0]?.start??i.lap);s+=2)t.add(s);for(let s=i.lap-2;s>(i.segments.at(-1)?.end??0);s-=2)t.add(s)}if(!O.lite)for(let s=0;s<=Math.ceil(i.lap/.4);s++)t.add(Math.min(i.lap,s*.4));for(const s of i.segments){if(O.lite){const a=wt[s.code].knots.every(n=>n[1]===0&&n[2]===0&&!n[3]),o=Math.ceil((s.end-s.start)/(a?2:.5));for(let n=1;n<o;n++)t.add(s.start+(s.end-s.start)*n/o)}for(const a of wt[s.code].knots){const o=s.start+a[0]*(s.end-s.start);t.add(o),a.length>3&&t.add(o+.03)}}const e=[...t].sort((s,a)=>s-a);return e.filter((s,a)=>a===0||s-e[a-1]>.012)}const Qi=6;function Ra(i,t,e){e.length=0;const s=[];for(let r=0;r<I;r++)s.push(j(i,t,r));const a=s[0],o=Math.max(0,a);e.push(-rt-1.7-o*.95,0,1,0,1,0),e.push(-rt-1-o*.42,a*.52,.72,0,.9,0),e.push(-rt-.55,a+.02,.45,0,1,0),e.push(-rt-.2,a+.13,.12,0,1,0);for(let r=0;r<I;r++){const l=zt(r),c=s[r]<-.05?.78:1;if(r>0){const h=Math.min(s[r],s[r-1]),p=Math.abs(s[r]-s[r-1]),d=p>.3?0:.085;e.push(l-Z/2,(p>.3?s[r]:h+p*.5)+d,0,0,p>.3?.72:1,p>.3?s[r-1]-s[r]:0)}e.push(l-Z/2+.24,s[r],0,0,.92*c,0),e.push(l,s[r]-.025,0,0,c,0),e.push(l+Z/2-.24,s[r],0,0,.92*c,0),r<I-1&&Math.abs(s[r]-s[r+1])>.3?e.push(l+Z/2-.05,s[r],0,0,.9,0):r<I-1&&e.push(l+Z/2-.12,s[r]+.05,0,0,1,0)}const n=s[I-1];e.push(rt+.2,n+.12,.1,0,1,0),e.push(rt+.6,n+.02,.5,0,1,0),e.push(rt+.95,n-.14,.75,0,1,0)}function al(i,t,e){e.length=0;const a=j(i,t,I-1)-.14,o=Hs(i,t);e.push(rt+.95,a,0,1,1,0),e.push(rt+1.12,a-.35,0,1,.95,.35),e.push(rt+1.3,o+.12,0,1,.6,a-o),e.push(rt+1.4,o,.8,0,.7,0),e.push(rt+2.6,o-.12,.8,0,1,0),e.push(rt+2.75,o-.3,0,1,1,.1),e.push(rt+2.95,o-2.2,0,1,.95,2),e.push(rt+3.2,Xi,0,1,.8,o-Xi)}function Ji(i,t,e){const s=[];e(i,t[0],s);const a=s.length/Qi,o=new Float32Array(t.length*a*3),n=new Float32Array(t.length*a*4),r=new Float32Array(t.length*a);t.forEach((p,d)=>{e(i,p,s);for(let u=0;u<a;u++){const f=d*a+u,m=u*Qi;o.set([p,s[m+1],s[m]],f*3),n.set([s[m+2],s[m+3],s[m+4],s[m+5]],f*4)}});const l=new Uint16Array((t.length-1)*a*6);let c=0;for(let p=0;p+1<t.length;p++){for(let d=0;d+1<a;d++){const u=p*a+d,f=u+a;l.set([u,u+1,f,f,u+1,f+1],c),c+=6}if(e===Ra){const d=p*a+6,u=d+a;(o[(d+4)*3+1]-o[d*3+1]>.05||o[(u+4)*3+1]-o[u*3+1]>.05)&&(r.fill(1,d,u+13),l.set([d,d+12,u,u,d+12,u+12],c),c+=6)}}const h=new Me;return h.setAttribute("position",new gt(o,3)),h.setAttribute("aKind",new gt(n,4)),h.setAttribute("aBridge",new gt(r,1)),h.setIndex(new gt(l.subarray(0,c),1)),h.computeVertexNormals(),h.computeBoundingSphere(),h}class ol{group=new as;chunks=[];field;sky;skyUniforms;track=null;ground=null;fieldMaterial=null;patches=null;constructor(t){t.add(this.group);const e=new qs(130,20.3,1,1).rotateX(-Math.PI/2).translate(0,-.03,-15.85),s=new Float32Array(16);for(let a=0;a<4;a++)s.set([1,0,1,0],a*4);e.setAttribute("aKind",new gt(s,4)),e.setAttribute("aBridge",new gt(new Float32Array(4),1)),this.field=new St(e),this.field.frustumCulled=!1,this.field.receiveShadow=!0,this.field.renderOrder=-5,t.add(this.field),this.skyUniforms={uMap:{value:null},uHorizon:{value:0},uPainted:{value:.35},uScroll:{value:0},uFit:{value:new la(1,1)},uPeriod:{value:.88}},this.sky=new St(new qs(2,2),new Ft({uniforms:this.skyUniforms,depthTest:O.lite,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
        uniform sampler2D uMap;
        uniform float uHorizon;
        uniform float uPainted;
        uniform float uScroll;
        uniform float uPeriod;
        uniform vec2 uFit;
        varying vec2 vP;
        void main() {
          vec2 uv = vec2(vP.x * uFit.x + uScroll, uPainted + (vP.y - uHorizon) * uFit.y);
          uv.y = min(uv.y, 0.998);
          // Feather the painted floor into the field, leaving the skyline intact.
          float floorMix = 1.0 - smoothstep(0.0, 0.032, abs(uv.y - uPainted));
          // Overlap the ends of the panorama instead of reflecting a landmark twice.
          float bias = exp2(floorMix * 2.7);
          vec2 dx = dFdx(uv)*bias, dy = dFdy(uv)*bias;
          uv.x = mod(uv.x, uPeriod);
          float seam = uPeriod < .8 ? .09 : .12;
          gl_FragColor = textureGrad(uMap, uv, dx, dy);
          if (uv.x < seam) {
            vec4 end = textureGrad(uMap, uv + vec2(uPeriod,0.), dx, dy);
            gl_FragColor = mix(end, gl_FragColor, smoothstep(0.,seam,uv.x));
          }
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=O.lite?10:-10,t.add(this.sky)}build(t,e,s){this.dispose(),this.track=t;const a=sl(e);this.ground=xe({vertexShader:Ki,fragmentShader:Yi,uniforms:a}),this.fieldMaterial=xe({vertexShader:Ki,fragmentShader:Yi,uniforms:{...a,uField:{value:1}},transparent:!0,depthWrite:!1}),this.patches=xe({vertexShader:tl,fragmentShader:el,uniforms:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.field.material=this.fieldMaterial,this.skyUniforms.uMap.value=s,this.skyUniforms.uPainted.value=e.horizon;const o=il(t),n=Math.max(2,Math.round(t.lap/Wi));let r=0;for(let l=0;l<n;l++){const c=(l+1)*t.lap/n;let h=l===n-1?o.length-1:o.findIndex(f=>f>=c);h<0&&(h=o.length-1);const p=o.slice(r,h+1),d=[Ji(t,p,Ra),Ji(t,p,al)],u=this.patchGeometry(t,p[0],p[p.length-1]);for(let f=0;f<2;f++){const m=d.map(g=>new St(g,this.ground));if(u){const g=new St(u,this.patches);g.renderOrder=1,m.push(g)}for(const g of m)g.receiveShadow=!0,g.frustumCulled=O.lite,this.group.add(g);this.chunks.push({x:(p[0]+p[p.length-1])/2+f*t.lap,meshes:m})}r=h}}patchGeometry(t,e,s){const a=[],o=[],n=[],r=(c,h,p,d,u)=>{const f=u?Math.ceil((p-h)/.4):1,m=zt(d);for(let g=0;g<=f;g++){const y=h+(p-h)*g/f,b=j(t,y,d)+.02,v=a.length/3;a.push(y,b,m-Z/2+.04,y,b,m+Z/2-.04),o.push(c,y-h,0,p-h,c,y-h,1,p-h),g&&n.push(v-2,v-1,v,v,v-1,v+1)}};for(const c of t.segments){const h=(c.start+c.end)/2;if(h<e||h>=s)continue;const p=wt[c.code],d=c.end-c.start;for(let u=0;u<I;u++)p.lanes&1<<u&&(p.kind==="mud"?r(0,c.start+d*.08,c.start+d*.92,u,!1):p.kind==="cool"?r(1,c.start+d*.1,c.start+d*.9,u,!1):p.kind==="rough"?r(2,c.start+d*.08,c.start+d*.92,u,!1):p.kind==="gap"&&r(2,c.start+d*.26,c.start+d*.76,u,!0))}if(!n.length)return null;const l=new Me;return l.setAttribute("position",new Kt(a,3)),l.setAttribute("aPatch",new Kt(o,4)),l.setIndex(n),l}frame(t,e,s,a){if(!this.track)return;const o=this.ground.uniforms;o.uAim.value.set(a.x,a.z,a.cue==="✓"?1:0,a.alpha),o.uPlayer.value.set(e[0].x,e[0].z);for(let u=0;u<6;++u){const f=e[u];o.uBikes.value[u].set(f.x,f.y+f.up,u<s?f.z:100,Math.sin(f.pitch))}const n=this.track.lap,r=t.wide*.62+Wi*.75;for(const u of this.chunks){const f=Math.round((t.x-u.x)/(2*n)),m=u.x+f*2*n,g=Math.abs(m-t.x)<r,y=m-u.x%n;for(const b of u.meshes)b.visible=g,g&&b.position.x!==y&&(b.position.x=y,b.updateMatrixWorld())}this.field.position.x=t.x,this.field.updateMatrixWorld();const l=t.wide/t.tall,c=Fa(l),h=this.skyUniforms;h.uHorizon.value=t.horizon-.012;const p=this.track.def.place==="snow",d=p?.76:.88;h.uFit.value.set(l*d/(3.39*c),.5/c),h.uPeriod.value=d,h.uScroll.value=(p?.32:.42)+d*t.x/n}materials(){return[this.ground,this.fieldMaterial,this.patches].filter(t=>!!t)}dispose(){const t=new Set;for(const e of this.chunks)for(const s of e.meshes)t.add(s.geometry),this.group.remove(s);for(const e of t)e.dispose();this.chunks.length=0;for(const e of this.materials())e.dispose()}}const Ze=[16736034,3307993,16757529,237454,10045129,16774877,14890827,7978038,2708389],Zi=[16759936,13007184,16767134,10048823,16362099],ta=[4796468,8928803,15766835,5255466];function nl(){return new Ft({uniforms:{clock:{value:0},cheer:{value:0}},side:ca,vertexShader:`
      uniform float clock, cheer;
      attribute vec4 seat;
      attribute vec4 character;
      attribute vec3 shirt, face, hat;
      attribute float part;
      attribute float shade;
      varying vec3 tint;
      varying vec3 local;
      void main() {
        float seed = character.x;
        float phase = 6.28*seed;
        float mood = character.y;
        float beat = clock*(4.6+2.8*mood) + phase;
        float crest = max(0.,sin(clock*3.5 - seat.x*.64 + phase*.29 + character.z));
        float wave = crest*crest*crest * smoothstep(.08,.46,mood);
        float energy = (.07 + .93*cheer) * (.31 + mood*.65);
        vec3 p = position;
        vec3 dye = shirt;
        local = vec3(position.xy,0.);
        if (part < .5) {
          dye = vec3(.26,.20,.26);
          if (seat.y > .45) p.z += (.32-p.y)*.61;
        }
        else if (part == 2.) {
          dye = face;
          local.z = 1.;
        } else if (part == 3. || part == 4.) {
          dye = hat;
          if (part == 4. && character.w < .38) p = vec3(0.,.99,0.);
          if (part == 4. && character.w >= .38 && character.w < .78) p.z *= 1.26;
          if (character.w > .78) {
            p.y += .038;
            if (part == 4.) p.z *= .74;
          }
        } else if (abs(part) >= 5.) {
          float side = sign(part);
          if (abs(part) == 6.) dye = face;
          if (part == 7.) {
            dye = hat;
            if (mood < .98) p = vec3(.173,.58,0.);
          }
          vec3 shoulder = vec3(side*.173,.58,0.);
          float reach = smoothstep(.42,.57,mood + seed*.14*side);
          float a = side*(.35 + reach*(2.03+.36*sin(beat*1.4+side)) +
                     (1.-reach)*energy*(1.1+wave*1.85));
          if (mood > .98 && side > 0.) a = 2.8+.14*sin(beat);
          p -= shoulder;
          p.y *= 1.+reach*.21;
          p.xy = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
          p += shoulder;
        }
        float turn = (seed-.5)*.79 + .12*sin(beat*.45);
        p.x *= .79 + .39*fract(seed*13.);
        p.xz = mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
        p.x += p.y*(.028+.063*energy)*sin(beat*.62);
        p.y += max(0.,p.y-.16)*(.025*sin(beat)+energy*(.24*wave+.14*max(0.,sin(beat))));
        p *= seat.w;
        float cover = smoothstep(.65,3.15,seat.y);
        tint = dye*shade*(1.-.28*cover) + cover*vec3(.035,.035,.072);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p + seat.xyz,1.);
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec3 local;
      void main() {
        vec3 c = tint;
        if (local.z > .5) {
          float eye = length(vec2(abs(local.x)-.092,(local.y-.868)*.72));
          c = mix(vec3(.14,.09,.13),c,smoothstep(.014,.038,eye));
        }
        gl_FragColor = vec4(mix(c,vec3(.91,.67,.57),.166),1.);
      }`})}function rl(i,t,e){const s=new ps,a=[],o=[],n=[],r=[];function l(k,z,E,L,C){const N=o.length;for(let F=0;F<C.length;F++){const[Q,W,Y,st]=C[F];for(let Nt=0;Nt<=L;Nt++){const le=(Nt/L-.5)*(L===1?2.65:4.34),te=Math.sin(le),_=Math.cos(le);if(a.push(z+W*te,Q,E+Y*_),o.push(k),n.push(st*(.86+.17*_-.19*te)),!Nt||!F)continue;const it=N+F*(L+1)+Nt;W>0&&r.push(it-1,it,it-L-1),r.push(it-1,it-L-1,it-L-2)}}}const c=e?3:8;l(0,0,0,e?1:3,[[0,.17,.12,.65],[.32,.2,.19,.94]]),l(1,0,0,e?2:c,[[.19,.19,.16,.69],[.54,.237,.18,1],[.7,.14,.12,.88]]),l(2,0,.016,c,[[.641,.102,.113,.76],[.802,.254,.232,.97],[.969,.254,.237,1.08]]),l(3,0,.016,c,[[.952,.272,.255,.83],[1.074,.244,.218,1.02],[1.145,0,0,1.2]]),l(4,0,.112,e?2:c,[[.942,.269,.237,.78],[.989,.268,.251,1.13]]);for(const k of[-1,1])l(5*k,k*.173,.05,e?1:5,[[.284,.081,.074,.76],[.617,.114,.1,1.01]]),l(6*k,k*.173,.066,e?1:4,[[.178,.05,.04,.8],[.26,.096,.105,1],[.32,.071,.075,.85]]);if(!e){const k=o.length;a.push(.158,.25,.08,.189,.25,.08,.189,-.48,.08,.158,-.48,.08,.16,-.48,.08,.16,-.18,.08,-.24,-.4,.08),o.push(7,7,7,7,7,7,7),n.push(.36,.36,.36,.36,1,1.26,1.14),r.push(k,k+1,k+2,k,k+2,k+3,k+4,k+5,k+6)}s.setIndex(r),s.setAttribute("position",new Kt(a,3)),s.setAttribute("part",new Kt(o,1)),s.setAttribute("shade",new Kt(n,1));const h=[],p=[],d=[],u=[],f=[];function m(k,z){k.push(z>>16,z>>8&255,z&255)}const{id:g,width:y,rows:b,front:v,base:w,rise:M,aisle:A}=i;for(let k=0;k<b;k++){const z=i.seats-(k+g)%2-(e?1:0),E=(y-Math.abs(A)-.48)/z;for(let L=0;L<z;L++){const C=g*353+k*40+L;if(T(C,3)<(e?.08:.044))continue;const N=A*.5+(L+.5-z/2+(T(C,4)-.5)*.29)*E,F=.89+T(C,5)*.32+(M?0:.13);h.push(N,w+k*M,v-k*.834+T(C,6)*.16,F);const Q=t==="snow"?.88:T(C,7),W=T(C,8)<.049||k===b-1&&L===2;p.push(T(C,9),W?1:T(C,10)*.88,g+k*.37,Q);const Y=W?16764441:Ze[Math.floor(T(C,11)*Ze.length)];m(d,Y),m(u,Zi[Math.floor(T(C,12)*Zi.length)]),m(f,Q<.38?ta[Math.floor(T(C,13)*ta.length)]:W?15283507:T(C,14)<.47?Y:Ze[Math.floor(T(C,15)*Ze.length)])}}return s.instanceCount=h.length/4,s.setAttribute("seat",new vt(new Float32Array(h),4)),s.setAttribute("character",new vt(new Float32Array(p),4)),s.setAttribute("shirt",new vt(new Uint8Array(d),3,!0)),s.setAttribute("face",new vt(new Uint8Array(u),3,!0)),s.setAttribute("hat",new vt(new Uint8Array(f),3,!0)),s}function ll(i){const t=[],e=Math.max(1,Math.round(i.lap/43));for(let s=0;s<e;s++){const a=i.lap*5+s,o=s===e-1&&s>0&&s%3===0?1:s%3,n=o===0?"covered":o===1?"rail":"open",r=(o===0?12:o===1?6.7:9)+T(a,1)*2,l=o===0?5:o===1?2:3+ +(T(a,2)>.6),c=s===0?7:7+(s+(T(a,3)-.5)*.52)*i.lap/e,h=(l-1)*.417,p=o===1?.35:.56,d=o===1?.11:.67;let u=0;for(let g=-r/2-2.5;g<=r/2+2.5;g+=.4)u=Math.max(u,j(i,c+g,0));const f=-7.88-h-u*.98,m=o===1?0:T(a,4)>.5?.91:-.91;t.push({kind:n,id:a,x:c,z:f,width:r,front:h,rows:l,rise:p,base:d,aisle:m,roof:n==="covered"?5.34+T(a,5)*.3:0,seats:Math.floor((r-Math.abs(m))/.64)})}return t}const cl={canyon:[15229731,16757803,4353986,13582891],beach:[1285545,16774092,16740673,16768869],forest:[2131312,16759863,16740929,4826523],snow:[3635905,16208696,16756014,5088206],stadium:[12081366,16740434,4573672,5785516]};class hl extends Kr{box(t,e,s,a,o,n,r,l=0,c=0){for(let h=0;h<5;h++){const p=this.xyz.length/3;for(let d=0;d<4;d++){const u=d===1||d===2,f=d>1,m=h===1?-1:h===2||u?1:-1,g=h===3?1:h===4?-1:f?1:-1,y=h===0?1:h<3?u?1:-1:f?1:-1,b=h===0?.95:h===1?.84:h===2?.65:h===3?1.18:.54;this.point(t+(m*a+g*l)*.5,e+(g*o+y*c)*.5,s+y*n*.5,r,b)}this.quad(p,p+1,p+2,p+3)}}}function pl(i,t){const e=new hl,{width:s,rows:a,base:o,rise:n,front:r,roof:l,aisle:c,id:h}=i,p=i.kind==="rail",d=t==="stadium",u=cl[t],f=d?4798817:7814955,m=d?8741281:12216632,g=d?16758889:16035421,y=s/2,b=r+.5,v=Math.sign(c)*(Math.abs(c)-s)*.5,w=s-Math.abs(c);for(let A=p?1:0;A<a;A++){const k=o+n*A,z=r-A*.834;if(e.box(c*.5,k/2,z,w,k,.84,f),e.box(c*.5,k-.063,z,w,.126,.88,m),!p){e.box(c*.5,k+.012,z-.18,w,.024,.46,f),e.box(c*.5,k-.05,z+.45,w,.08,.04,g);for(let E=0;E<2;E++){const L=k-(1-E)*n*.5;e.box(v,L*.5,z+.207-E*.418,.92,L,.42,m),e.box(v,L-.04,z+.207-E*.418,.94,.08,.42,g)}}}const M=Math.round(s/1.79);for(let A=0;A<=M;A++){const k=(A/M-.5)*s,z=p?.81:1.18;if(e.box(k,z/2,b,.102,z,.12,f),A===M)break;const E=s/M,L=u[(h+A)%4];if(e.box(k+E*.5,z-.44,b+.088,E-.024,.67,.062,L),e.box(k+E*.5,z-.167,b+.13,E-.032,.037,.03,16770750),e.box(k+E*.5,z-.75,b+.13,E-.032,.047,.03,f),(h+A)%3===0)for(const C of[-1,1])e.box(k+E*.5+C*.16,z-.43,b+.15,.12,.54,.024,16772298,.31)}e.box(0,p?.8:1.15,b,s+.2,.104,.16,g);for(const A of[-1,1]){const k=A*(y-.09),z=l||(p?1.94:3.28);if(e.box(k,z*.5,-b,.16,z,.18,f),!p){const E=n*(a-1);e.box(k,o+.51+E*.5,0,.14,.14,b*2.1,g,0,-E),e.box(k,o+.26+E*.5,0,.082,.082,b*2.1,m,0,-E)}l&&(e.box(k,l*.5,b,.178,l,.18,f),e.box(k-.52*A,l-.72,b,.205,1.28,.15,m,-1.07*A),e.box(k-.53*A,l-.19,b,1.25,.16,.22,f),e.box(k,l*.49,b+.1,.056,l*.97,.035,m),e.box(k,.22,b,.32,.44,.3,m),e.box(k,l-.2,0,.19,.21,b*2,f,0,.39))}if(l){const A=t==="beach",k=t==="snow",z=s+.86;e.box(0,l-.27,0,z,.22,b*2+.54,f,0,.48);const E=A?15:7,L=z/E;for(let C=0;C<E;C++){const N=(C+.5)*L-z*.5,F=k?15595263:A?C%2?16773837:16740407:d?u[C%2?3:0]:t==="forest"?3179638:12143653;e.box(N,l-.108,0,L+.005,k?.27:.136,b*2+.66,F,0,.49),(A||k)&&e.box(N,l-.06,b+.36,L,.26+T(h,C)*.15,.14,F)}e.box(0,l-.095,b+.34,z,.095,.12,d?16764391:g),e.box(0,l-.39,-b,s,.24,.19,f)}return e.geometry()}class dl{constructor(t,e){this.scene=t,this.lite=e}paint=new Ft({side:ca,vertexShader:`attribute vec3 pigment; varying vec3 v;
      void main() {
        v = mix(pigment,vec3(.89,.64,.57),.125);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:"varying vec3 v; void main(){gl_FragColor = vec4(v,1.);}"});people=nl();groups=[];plan=[];build(t){for(const e of this.groups){this.scene.remove(e);for(const s of e.children)s instanceof St&&s.geometry.dispose()}this.groups.length=0,this.plan=ll(t);for(const e of this.plan){const s=new as,a=new St(rl(e,t.def.place,this.lite),this.people);a.geometry.boundingSphere=new oo(new Xt(0,2,0),e.width*.5+1.3),s.add(new St(pl(e,t.def.place),this.paint),a),this.groups.push(s),this.scene.add(s)}}occupied(t,e,s,a=1){for(const o of this.plan){const n=t-o.x-s*Math.round((t-o.x)/s);if(Math.abs(n)<o.width/2+a+.45&&Math.abs(e-o.z)<o.front+a+.88)return!0}return!1}frame(t,e,s,a){this.people.uniforms.clock.value=s,this.people.uniforms.cheer.value=a;for(let o=0;o<this.groups.length;o++){const n=this.plan[o];this.groups[o].position.set(n.x+e*Math.round((t-n.x)/e),0,n.z)}}}const ts=6,Bt=.05,Is=[[1,.28,.06],[1,.72,.08],[.08,.32,.85],[.86,.1,.1],[.08,.55,.3]];function ul(i){const t=i.getAttribute("aColor");if(!t)return[1,1,1];const e=[0,0,0];for(let s=0;s<t.count;s++)e[0]+=t.getX(s),e[1]+=t.getY(s),e[2]+=t.getZ(s);return[Math.max(.05,e[0]/t.count),Math.max(.05,e[1]/t.count),Math.max(.05,e[2]/t.count)]}class fl{constructor(t,e,s,a){this.scene=t,this.lit=e,this.ink=s,this.few=a,this.ranges=new Zr(t),this.grandstands=new dl(t,a),this.shade.frustumCulled=!1,this.shade.renderOrder=-4,t.add(this.shade)}ranges;track;theme;fixed=new Map;grandstands;lumps=null;earth=[1,1,1];lamps=null;gates=null;soilTint=[0,0,0];from=NaN;to=NaN;pose={};group=new as;shade=new be(new qs(2,2).rotateX(-Math.PI/2),new Ft({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vLocal;
        void main() {
          vLocal = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying vec2 vLocal;
        void main() {
          float weight = 1.0 - smoothstep(0.0, 1.0, dot(vLocal, vLocal));
          gl_FragColor = vec4(0.15, 0.08, 0.18, 0.38 * weight * weight);
        }`}),96);footprint=new ra;cheer=0;contact(t,e,s,a){const o=this.shade;o.count>=o.instanceMatrix.count||(this.footprint.makeScale(s,1,a).setPosition(t,-.01,e),o.setMatrixAt(o.count++,this.footprint))}build(t,e,s,a){this.scene.remove(this.group),this.group.traverse(c=>{c instanceof be&&(c.geometry.dispose(),c.dispose())}),this.group=new as,this.scene.add(this.group),this.fixed.clear(),this.cheer=0,this.track=e,this.ranges.build(e,s,a),this.grandstands.build(e),this.theme=s,this.from=this.to=NaN;const o=(c,h,p=!0,d=!0)=>new os(this.group,t.get(c),this.lit,{cap:h,outline:d?this.ink:null,shadow:p}),n=(c,h,p=!0,d=!0)=>{this.fixed.has(c)||this.fixed.set(c,o(c,h,p,d))};n("track.fence",18,!1),n("track.banner",18,!1),n("track.flag",30,!1),n("track.bale",14),n("track.bar",5),n("track.mister",5),n("track.arch",2),n("track.finish",2),n("track.tent",2,!1),n("track.barrel",10);for(const c of s.props){const h=c.near>=-12;n(c.model,Math.min(40,Math.ceil(90/c.every)+7),c.shadow!==!1&&h,h)}for(const[c]of s.front)n(c,14);this.lumps=o(s.lump,this.few?70:170,!1,!1);const r=new $t(s.loose),l=ul(t.get(s.lump));this.earth=[r.r/l[0],r.g/l[1],r.b/l[2]],this.lamps=o("track.lights",1),this.gates=o("track.gate",1)}add(t,e,s,a,o,n,r=null){const l=this.pose;l.scale=n,l.tint=r,l.open=0,l.phase=0,l.stride=0,l.tilt=0,l.steer=t==="track.flag"?1:0,this.fixed.get(t).add(e,s,a,o,l)}refill(t,e){const{track:s,theme:a}=this;for(const l of this.fixed.values())l.begin();this.shade.count=0;const o=s.lap;for(let l=Math.floor(t/o)-1;l<=Math.floor(e/o)+1;l++){for(const c of this.grandstands.plan)this.stand(c,l*o+c.x,t,e);for(const c of s.segments){const h=l*o+(c.start+c.end)/2;if(h<t-6||h>e+6)continue;const p=wt[c.code],d=!!(p.lanes&1);p.kind==="bar"&&this.add("track.bar",h,0,(d?zt(0)+zt(1):zt(2)+zt(3))/2,0,(Z*2-.25)/88),p.kind==="cool"&&d&&this.add("track.mister",h,0,-4.7,0,Bt)}}t<12&&e>-4&&this.add("track.arch",10.5,0,0,0,.047);for(let l=1;l<=s.def.laps;l++){const c=l*o;c<t-8||c>e+8||this.add(l===s.def.laps?"track.finish":"track.arch",c,0,0,0,.047)}const n=Math.ceil(o/4.75),r=o/n;for(let l=Math.floor(t/r);l<=Math.ceil(e/r);l++){const c=(l%n+n)%n,h=l*r,p=Math.max(0,j(s,h,0)),d=-5.9-p*.98,u=this.grandstands.occupied(h,d,o,4);u||T(c,3)<.22?this.add("track.banner",h,0,d,0,Bt,Is[Math.abs(c)%5]):this.add("track.fence",h,0,d,0,Bt),c%2===0&&!u&&this.add("track.flag",h+2.3,0,d-.4,0,Bt*(.9+T(c,5)*.25),Is[Math.floor(T(c,4)*5)]),T(c,8)<.2&&p<.3&&this.add("track.bale",h+1,0,d+.75,T(c,9)*.6-.3,Bt),T(c,12)<.09&&!u&&!this.grandstands.occupied(h+2,d-1.1,o)&&this.add("track.barrel",h+2,0,d-1.1,0,Bt),T(c,14)<.05&&!this.grandstands.occupied(h,-9.6,o,3.8)&&this.add("track.tent",h,0,-9.6,0,Bt)}for(let l=Math.floor(t/19);l<=Math.ceil(e/19);l++){const c=(l+.2+T(l,31)*.5)*19,h=T(l,32)<.5?-1:1;for(let p=0;p<a.front.length;p++){const[d,u]=a.front[p],f=c+h*(p*1.25+T(l,33+p)*.5);this.add(d,f,Hs(s,f)-.12,6.05+T(l,37+p)*.35,T(l,41+p)*6.28,u*(.85+T(l,45+p)*.3))}}this.crumble(t,e);for(let l=0;l<a.props.length;l++)this.scatter(a.props[l],l,t,e);this.shade.instanceMatrix.needsUpdate=!0;for(const l of this.fixed.values())l.end()}crumble(t,e){const s=this.lumps,a=this.pose;a.open=0,a.phase=0,a.stride=0,a.tilt=0,s.begin();const o=this.few?.9:.42;for(let n=Math.floor(t/o);n<=Math.ceil(e/o);n++){const r=(n+T(n,51))*o,l=T(n,52)<.72,c=j(this.track,r,l?3:0),h=Math.abs(j(this.track,r+.5,l?3:0)-c);if(T(n,53)>.55+h)continue;const p=.75+T(n,54)*.5;for(let d=0;d<3;d++)this.soilTint[d]=this.earth[d]*p;a.tint=this.soilTint,a.scale=.006+T(n,55)**3*.014,s.add(r,c+.02,l?4.02+T(n,56)*.75:-4.1-T(n,56)*.5,T(n,57)*6.28,a)}s.end(),a.tint=null}scatter(t,e,s,a){e=t.seedIndex??e;const o=t.near<-12?1.5:1,n=(s+a)/2,r=n+(s-n)*o,l=n+(a-n)*o,c=this.track.lap,h=Math.max(1,Math.round(c/t.every)),p=t.near>0?t.every:c/h;for(let d=Math.floor(r/p);d<=Math.ceil(l/p);d++){const u=t.near>0?d:(d%h+h)%h,f=(d+.15+T(u,e*7+21)*.7)*p;let m=t.near+(t.far-t.near)*T(u,e*7+22),g=0;if(t.near>0)g=Hs(this.track,f)-.06;else if(m-=Math.max(0,j(this.track,f,0))*.95,this.grandstands.occupied(f,m,c,t.size*(t.every>30?66:33)))continue;const y=t.size*(1+(T(u,e*7+23)*2-1)*(t.vary??0));if(m<-6){const b=y*Math.min(55,12+t.every*2);this.contact(f,m,b,b*.74)}this.add(t.model,f,g-(t.sink??0),m,t.front?0:T(u,e*7+24)*6.28,y)}}stand(t,e,s,a){if(e<s-11||e>a+11)return;const o=t.width/2;for(let r=-1;r<=1;r++)this.contact(e+o*.72*r,t.z+.3,o*.81,t.front+2.6);const n=t.roof?5:2;for(let r=0;r<n;r++){const l=(r/(n-1)*2-1)*(o-.16),c=t.roof?t.roof-.43:t.kind==="rail"?1.74:3.14;this.add("track.flag",e+l,c,t.z-t.front-.5,0,Bt*(.5+T(t.id,r)*.25),Is[(r+t.id)%5])}}frame(t,e,s,a,o){this.ranges.frame(e);const n=e.wide*.62+5,r=Math.floor((e.x-n)/ts)*ts,l=Math.ceil((e.x+n)/ts)*ts;(r!==this.from||l!==this.to)&&(this.from=r,this.to=l,this.refill(r,l)),this.cheer+=(o-this.cheer)*(1-Math.exp(-a*(o>this.cheer?9:1.1)));const c=this.pose;c.tilt=0,c.stride=0,c.open=0,c.steer=0,this.grandstands.frame(e.x,this.track.lap,s,this.cheer);const h=this.lamps,p=this.gates;if(h.begin(),p.begin(),r<14){c.scale=Bt,c.tint=null,c.stride=0,c.tilt=0,c.phase=0;const d=t.countdown>1.6?.33:t.countdown>.8?.66:.78;c.open=t.phase==="grid"?d:t.time<3?1:0,h.add(9.4,0,-4.9,0,c);const u=Math.min(1,t.time*7);c.open=t.phase==="grid"?0:u*u,p.add(6.1,0,0,0,c)}h.end(),p.end()}}const ml=[1,.45,.12],pt={fire:Gt(16747050,2.2),core:Gt(16773288,2),ice:Gt(10479871,1.3),gold:Gt(16765527,1.7),air:Gt(16777215,.16)},gl=[16742938,2078146,16765527,15750796,16512230].map(i=>Gt(i,1.1));class xl{constructor(t,e,s,a){this.fx=t,this.lights=e,this.eye=s,this.lite=a}excite=0;dust=Gt(16777215);owed=new Float32Array(18);gusts=0;setTheme(t){this.fx.setTheme(t),this.dust=Gt(t.dust)}clear(){this.fx.clear(),this.lights.clear(),this.excite=0,this.owed.fill(0)}calm(t,e,s){const a=Math.max(0,Math.min(1,(t-1.6)/2.6));this.excite=Math.max(a,this.excite-s*.7,e?.8:0)}clods(t,e,s,a,o,n,r){for(let l=0;l<t;l++)this.fx.lump(e+(S()-.5),s+.12,a+(S()-.5)*.5,(S()-o)*n,2+S()*r,(S()-.5)*4,.045+S()*.07,s)}on(t,e){const s=t.id===0,a=.5+t.power*.5;switch(t.kind){case"land":this.land(t,e,s,a);break;case"jump":{if(t.power<.035)break;const o=s?(this.lite?9:16)+Math.round(9*t.power):4;for(let n=0;n<o;++n){const r=S();this.fx.lump(t.x-.8,t.y+.04,t.z,r*13-2,2+r*4+S()*3+t.power*3,S()*3-1.5,.025+S()**2*.085,t.y-6)}for(let n=0;n<(s?5:2);n++)this.fx.dust(t.x-.8-S()*.8,t.y+.1,t.z,-1-S()*3,.8+S(),this.dust,.5+S()*.4,.7);break}case"fall":for(let o=0;o<12;o++)this.fx.dust(t.x+(S()-.4)*1.6,t.y+.2,t.z,(S()-.3)*6,1.6*S(),this.dust,.6+S()*.5,.95);this.clods(16,t.x,t.y,t.z,.25,11,6),e.flash=1,s&&this.eye.bump(1);break;case"cool":for(let o=0;o<(s?14:5);o++)this.fx.dust(t.x-S()*1.4,t.y+.2,t.z,(S()-.6)*4,1.4*S(),pt.ice,.5+S()*.35,.6,.7);s&&this.lights.flash(t.x,t.y+.8,t.z+.5,[.25,.75,1],{power:1.3,radius:4.5,life:.4});break;case"flip":this.excite=1,this.fx.ring(t.x,t.y,t.z,pt.gold,s?3:1.8,.55);for(let o=0;o<(s?24:8);o++)this.fx.spark(t.x-.3,t.y+.5,t.z,(S()-.7)*12,3+S()*7,(S()-.5)*6,o%2?pt.gold:pt.ice,.16,.4+S()*.35);s&&this.lights.flash(t.x,t.y+1,t.z+.6,[1,.72,.25],{power:2,radius:6,life:.45});break;case"takedown":{this.excite=1;const o=t.by===0||s;this.fx.ring(t.x,t.y+.6,t.z+.3,pt.core,o?2.8:1.5);for(let n=0;n<(o?22:8);n++)this.fx.spark(t.x,t.y+.7,t.z+.3,(S()-.5)*16,2+S()*8,(S()-.3)*5,n%3?pt.core:pt.fire,.18,.3+S()*.3);o&&(this.eye.bump(1),this.lights.flash(t.x,t.y+.8,t.z+.7,[1,.5,.2],{power:2.2,radius:6,life:.3}));break}case"mud":this.clods(s?14:6,t.x+.4,t.y,t.z,.6,5,4);break;case"bump":for(let o=0;o<6;o++)this.fx.spark(t.x,t.y+.6,t.z+.3,(S()-.5)*8,1+S()*4,S()*3,pt.core,.12,.25);break;case"holeshot":s&&this.fx.ring(t.x,t.y,t.z,pt.gold,2.2);for(let o=0;o<8;o++)this.fx.dust(t.x-.7,t.y+.15,t.z,-4-S()*4,1,this.dust,.7,.8);break;case"finish":if(this.excite=1,s)for(let o=0;o<70;o++)this.fx.paper(t.x+S()*36,t.y+2+S()*4,(S()-.5)*8,gl[o%5]);break}}land(t,e,s,a){e.posture.land(t.landing??"good",t.power);const o=Math.round((s?7:4)*a)+2;for(let n=0;n<o;n++){const r=n%2?1:-1;this.fx.dust(t.x+r*B*S(),t.y+.12,t.z,r*(1.2+S()*2.6)*a+1.5,.8*a,this.dust,.42+.34*a,.65)}if(this.clods(o,t.x,t.y,t.z,.2,6,5*a),t.landing==="perfect"&&(this.fx.ring(t.x,t.y,t.z,pt.gold,s?2.6:1.6),s)){for(let n=0;n<14;n++)this.fx.spark(t.x-.4,t.y+.3,t.z,-3-S()*9,2+S()*6,(S()-.5)*5,pt.gold,.16+S()*.12,.35+S()*.3);this.lights.flash(t.x,t.y+.8,t.z+.6,[1,.72,.25],{power:1.6,radius:5,life:.35}),e.flash=.45}s&&t.power>.45&&this.eye.bump(.35+t.power*.3)}emit(t,e,s,a,o){const n=this.fx,r=this.owed,l=(t===0?1:.45)*(this.lite?.55:1);if(n.mark(t,a.bite.x,a.bite.y,a.bite.z,e.grounded&&!e.falling),e.grounded&&e.vx>3){const c=s.ground==="mud";for(r[t*3]+=o*l*(e.falling?34:e.turbo?26:e.gas?15:7)*(e.gas&&e.vx<8?1.5:1)*Math.min(1,e.vx/12);r[t*3]>=1;)r[t*3]-=1,c||n.dust(a.bite.x-.15,a.bite.y+.12,a.bite.z,e.vx*.28-(e.turbo?3:1.5),.7,this.dust,e.turbo?.6:.42,.7,.72),e.gas&&S()<(c?1:.55)&&n.lump(a.bite.x-.1,a.bite.y+.1,a.bite.z+(S()-.5)*.2,e.vx*.45-3-S()*5,2.5+S()*(e.turbo?5:3),(S()-.5)*1.6,.035+S()*.05,a.bite.y)}if(e.turbo&&!e.falling){for(t===0&&n.jet(a.pipe.x,a.pipe.y,a.pipe.z,e.pitch,e.vx),r[t*3+1]+=o*l*64;r[t*3+1]>=1;){r[t*3+1]-=1;const c=S(),h=c<.45;n.glow(a.pipe.x-.05-c*.12,a.pipe.y+(S()-.5)*.04,a.pipe.z,e.vx-5-S()*4,e.vy+(S()-.35)*1.4,h?pt.core:pt.fire,h?.2:.35,.11+S()*.09)}t===0&&this.lights.hold(a.pipe.x-.4,a.pipe.y,a.pipe.z+.5,ml,.55+S()*.25,2.6)}if(s.draft&&!e.falling)for(r[t*3+2]+=o*l*(t===0?34:14);r[t*3+2]>=1;)r[t*3+2]-=1,n.wind(e.x+1.6+S()*1.6,e.y+.25+S()*1.5,e.z+(S()-.5)*.9,24,pt.ice)}wind(t,e){if(t<=.45)return;const s=this.eye;for(this.gusts+=e*90*(t-.45);this.gusts>1;)this.gusts-=1,this.fx.wind(s.x+s.wide*(.15+S()*.45),s.y+(S()-.2)*s.tall*.6,S()*6-1,34,pt.air)}}const Bs={canyon:{backdrop:"canyon.jpg",horizon:.383,sun:16769716,sunPower:1.22,sky:12898546,skyPower:.46,bounce:13666918,bouncePower:.42,dir:[-.55,.92,.7],cloud:.12,soil:12147751,loose:15832658,rut:6762264,land:14585166,patch:13136454,strata:[10240545,14190666,7943457,11883825],haze:15906963,dust:15247480,clod:10111528,mud:5911332,air:{color:16767400,count:16,size:.05,fall:.1,drift:1.2,glow:.3},lump:"scenery1.rock2",front:[["scenery1.rock1",.046],["scenery1.bush",.062],["scenery1.rock2",.05],["scenery1.bush",.046]],props:[{model:"scenery1.rock1",near:-8,far:-16,every:11,size:.05,vary:.4},{model:"scenery1.bush",near:-6.4,far:-15,every:3.2,size:.042,vary:.35},{model:"scenery1.cactus",near:-7.5,far:-14,every:13,size:.05,vary:.25},{model:"scenery1.rock2",seedIndex:5,near:5.7,far:6.3,every:9,size:.03,vary:.4},{model:"scenery1.bush",seedIndex:6,near:5.6,far:6.3,every:7,size:.026,vary:.4}]},forest:{backdrop:"forest.jpg",horizon:.32,sun:16773324,sunPower:1.16,sky:12573942,skyPower:.52,bounce:9412714,bouncePower:.42,dir:[-.6,.95,.65],cloud:.16,soil:10119746,loose:12554336,rut:6570282,land:8826190,patch:7116610,strata:[9067578,11108954,7161647,9857087],haze:12835268,dust:13610630,clod:7227950,mud:4862756,air:{color:16187344,count:22,size:.045,fall:.05,drift:.7,glow:.7},lump:"scenery1.rock2",front:[["scenery1.rock2",.062],["scenery2.fern",.066],["scenery2.fern",.05],["scenery1.rock2",.04]],props:[{model:"scenery2.pine1",near:-9,far:-21,every:7.9,size:.049,vary:.35},{model:"scenery2.pine2",near:-8,far:-22,every:11.2,size:.051,vary:.35},{model:"scenery2.logs",near:-7,far:-9,every:38,size:.05,front:!0},{model:"scenery2.cabin",near:-13,far:-15,every:74,size:.06,front:!0},{model:"scenery2.fern",near:-6.4,far:-12,every:3,size:.045,vary:.4},{model:"scenery2.fern",near:5.6,far:6.3,every:5,size:.028,vary:.4},{model:"scenery1.rock2",near:-6.6,far:-13,every:12,size:.045,vary:.4}]},beach:{backdrop:"beach.jpg",horizon:.368,sun:16774876,sunPower:1.2,sky:12576511,skyPower:.56,bounce:14864288,bouncePower:.42,dir:[-.4,1.05,.7],cloud:.1,soil:14200434,loose:15782554,rut:11041868,land:15982510,patch:15125394,strata:[15255950,13212258,15785134,11567696],haze:14280399,dust:16048308,clod:12159572,mud:7164470,air:{color:16777215,count:12,size:.045,fall:-.05,drift:1.6,glow:.4},lump:"scenery1.rock2",front:[["scenery1.grass",.07],["scenery1.rock2",.056],["scenery1.grass",.052],["scenery1.shell",.05]],props:[{model:"scenery1.palm",near:-8,far:-16,every:10.6,size:.056,vary:.25},{model:"scenery1.hut",near:-11,far:-13,every:58,size:.062,front:!0},{model:"scenery1.parasol",near:-7.4,far:-12,every:13,size:.055,vary:.15},{model:"scenery1.boards",near:-7.2,far:-9,every:31,size:.055,front:!0},{model:"scenery1.boat",near:-16,far:-18,every:63,size:.06,front:!0},{model:"scenery1.grass",near:-6.4,far:-14,every:3.6,size:.045,vary:.4},{model:"scenery1.grass",near:5.6,far:6.3,every:5.5,size:.028,vary:.4},{model:"scenery1.shell",near:5.6,far:6.2,every:12,size:.03,vary:.3}]},snow:{backdrop:"snow.jpg",horizon:.345,sun:16773858,sunPower:1.06,sky:12374271,skyPower:.6,bounce:12109034,bouncePower:.46,dir:[-.6,.85,.7],cloud:.08,soil:10256246,loose:14080234,rut:6574158,land:15660031,patch:13885174,strata:[10126720,13225958,7234162,10984102],haze:13161204,dust:15922943,clod:14674171,mud:5588554,air:{color:16777215,count:70,size:.06,fall:1.3,drift:1.4,glow:.2},lump:"scenery2.snowrock",front:[["scenery2.snowrock",.056],["scenery2.crystal",.046],["scenery2.snowrock",.036],["scenery2.crystal",.032]],props:[{model:"scenery2.snowpine",near:-9,far:-21,every:8.5,size:.049,vary:.35},{model:"scenery2.minehead",near:-15,far:-17,every:66,size:.07,front:!0},{model:"scenery2.cart",near:-7.4,far:-8.4,every:29,size:.05,front:!0},{model:"scenery2.crystal",near:-6.8,far:-13,every:15,size:.05,vary:.4},{model:"scenery2.snowrock",near:-6.6,far:-15,every:7,size:.05,vary:.4},{model:"scenery2.snowrock",near:5.7,far:6.3,every:8,size:.028,vary:.4},{model:"scenery2.crystal",near:5.7,far:6.2,every:19,size:.024,vary:.3}]},stadium:{backdrop:"stadium.jpg",horizon:.29,sun:16774112,sunPower:1.12,sky:11118335,skyPower:.6,bounce:12614352,bouncePower:.44,dir:[-.35,1.1,.75],cloud:0,soil:11036222,loose:13602904,rut:7027498,land:12024402,patch:10709055,strata:[5982854,8019886,4602480,9137344],haze:11831988,dust:14726286,clod:8407340,mud:4992810,air:{color:16765172,count:26,size:.05,fall:.25,drift:.5,glow:.9},lump:"scenery2.snowrock",front:[["track.tyres",.05],["track.barrel",.05],["track.tyres",.04],["track.bale",.045]],props:[{model:"scenery2.floodlight",near:-14,far:-15,every:30,size:.085,front:!0,shadow:!1},{model:"scenery2.screen",near:-16,far:-17,every:61,size:.085,front:!0,shadow:!1},{model:"scenery2.pyro",near:-6.6,far:-7,every:17,size:.05,front:!0},{model:"track.speaker",near:-8.4,far:-9,every:26,size:.055,front:!0},{model:"track.tyres",near:-6.5,far:-7.5,every:11,size:.042},{model:"track.tyres",near:5.8,far:6.2,every:14,size:.03}]}},bl={canyon:["scenery1"],forest:["scenery1","scenery2"],beach:["scenery1"],snow:["scenery2"],stadium:["scenery2"]},Ds=6,ea=6,Ia=()=>location.pathname.includes("/games/")?"../art/turbo-ridge/":"./art/turbo-ridge/";async function vl(){try{const i=await(await fetch(Ia()+"soil.rgba")).arrayBuffer();if(i.byteLength===256*256*4){const t=new Ks(new Uint8Array(i),256,256);return t.wrapS=t.wrapT=aa,t.magFilter=oa,t.minFilter=na,t.generateMipmaps=t.needsUpdate=!0,t}}catch{}return qo()}class yl{constructor(t){this.mount=t,this.renderer=new no({antialias:!0,powerPreference:"high-performance"}),Fo(this.renderer),this.renderer.setPixelRatio(O.lite?this.resolution.ratio:Math.min(2,devicePixelRatio)),this.renderer.shadowMap.autoUpdate=!O.lite,this.renderer.domElement.style.cssText="display:block;width:100%;height:100%",t.append(this.renderer.domElement);const e=this.sun;e.castShadow=!0,e.shadow.mapSize.setScalar(O.lite?768:2048),e.shadow.bias=-.0011,e.shadow.normalBias=.03,this.scene.add(e,e.target),this.terrain=new ol(this.scene),this.scenery=new fl(this.scene,this.lit,this.ink,O.lite),this.fx=new $r(this.scene,O.lite),this.show=new xl(this.fx,this.lights,this.eye,O.lite),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}grain=vl();landing=new Pr;eye=new Or;renderer;scene=new ro;sun=new lo(16777215,1);lights=new No(14);lit=_r();ink=Vr();terrain;scenery;fx;show;riders=null;families=new Map;pictures=new Map;race=null;last=Array.from({length:Ds},Ls);now=Array.from({length:Ds},Ls);shown=Array.from({length:Ds+1},Ls);mid={x:0,z:0};opener=new Ur({key:({track:{def:t}})=>`${t.place} ${t.laps} ${t.pieces.join("")}`,load:t=>this.load(t),build:(t,e)=>this.build(t,e),compile:()=>Wr(this.renderer,this.scene,this.eye.camera)});opening=0;resolution=new Xr(Math.max(1,Math.min(1.375,devicePixelRatio)));redraw=!0;shadowAge=0;clock=0;parkedFor=0;w=1;h=1;resize(){this.redraw=!0,this.resolution.reset(),this.w=Math.max(1,this.mount.clientWidth),this.h=Math.max(1,this.mount.clientHeight),this.renderer.setSize(this.w,this.h,!1),this.eye.resize(this.w,this.h)}family(t){let e=this.families.get(t);return e||this.families.set(t,e=Hr(t)),e.catch(()=>this.families.delete(t)),e}async loadPicture(t){const e=Ia()+(O.lite?t.replace("-mid.webp","-mid-lite.webp"):t);let s;if(typeof createImageBitmap=="function"){const o=await new co().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none"}).loadAsync(e);s=new ho(o),s.addEventListener("dispose",()=>o.close()),s.needsUpdate=!0}else s=await new po().loadAsync(e);return s.colorSpace=uo,t.endsWith("-mid.webp")||(s.wrapS=fo),s.anisotropy=O.lite?1:4,s}picture(t){let e=this.pictures.get(t);return e||(e=this.loadPicture(t),this.pictures.set(t,e),e.catch(()=>this.pictures.delete(t))),e}shows(t){return this.opener.shows(t)}async open(t,e){this.opening++;try{return await this.opener.open(t)?(this.resize(),this.place(t,e),this.frame(1,0,null),!0):!1}finally{--this.opening===0&&this.releasePictures()}}releasePictures(){const t=this.race?.track.def.place;for(const[e,s]of this.pictures)t&&(e===Bs[t].backdrop||e===t+"-mid.webp")||(this.pictures.delete(e),s.then(a=>a.dispose(),()=>{}))}lost(){this.opener.invalidate(),this.resolution.reset()}requestDraw(){this.redraw=!0}shouldDraw(t){return t?(this.resolution.reset(),this.redraw):!0}adapt(t,e){if(!O.lite)return;const s=this.shown[0],a=s.grounded&&!s.falling&&!s.turbo&&Math.abs(s.pitch)<.15&&Math.abs(s.vz)<.3;this.resolution.sample(t,a,e)&&this.renderer.setPixelRatio(this.resolution.ratio)}async load(t){const e=t.track.def.place,s=["bikes","hero","rivals","track",...bl[e]],[a,o,n,...r]=await Promise.all([this.grain,this.picture(Bs[e].backdrop),this.picture(e+"-mid.webp").catch(()=>null),...s.map(c=>this.family(c))]);dt.uNoise.value=a;const l=new Ys;for(const c of r)for(const[h,p]of c)l.set(h,p);return{picture:o,atlas:n,models:l}}build(t,{picture:e,atlas:s,models:a}){const o=Bs[t.track.def.place];Co({sun:o.sun,sunPower:o.sunPower,sky:o.sky,skyPower:o.skyPower,bounce:o.bounce,bouncePower:o.bouncePower,dir:o.dir}),dt.uCloud.value=o.cloud,this.lit.uniforms.uMist.value.set(o.haze),this.ink.uniforms.uMist.value.set(o.haze),this.riders??=new Ar(this.scene,a,this.lit,this.ink,Tr()),this.terrain.build(t.track,o,e),this.scenery.build(a,t.track,o,s),this.show.setTheme(o),this.place(t,null)}restart(t,e){this.opener.cancel(),this.place(t,e)}place(t,e){this.race=t,this.redraw=!0,this.resolution.reset(),this.parkedFor=0,e&&this.riders?.setBike(e),this.riders?.reset(),this.show.clear(),t.riders.forEach((a,o)=>{Cs(a,this.now[o]),Cs(a,this.last[o])});const s=t.riders[0];this.eye.snap(s.x,j(t.track,s.x,s.lane))}stepped(){const t=this.race.riders;for(let e=0;e<t.length;e++){const s=this.last[e];this.last[e]=this.now[e],this.now[e]=Cs(t[e],s)}}on(t){this.riders&&Math.abs(t.x-this.eye.x)<this.eye.wide*.75&&this.show.on(t,this.riders.bodies[Math.max(0,t.id)])}frame(t,e,s,a=!1){const o=this.race,n=this.riders;if(!o||!n)return;this.clock+=e,dt.uTime.value=this.clock;const r=o.riders;this.parkedFor=a?this.parkedFor+e:0;for(let d=0;d<r.length;d++){const u=Sr(this.last[d],this.now[d],t,this.shown[d]);if(a){const f=Math.max(0,Math.min(I-1,Math.round(u.z/Z+(I-1)/2))),m=j(o.track,u.x+B,f)-j(o.track,u.x-B,f);xr(u,this.parkedFor,j(o.track,u.x,f),Math.atan2(m,2*B))}}const l=this.shown[0],c=this.eye,h=j(o.track,l.x,r[0].lane),p=Math.max(0,Math.min(1,(l.vx-9)/11));c.update(l.x,h,l.y,p,e,o.phase==="grid"?1:o.phase==="done"?.5:0,l.z,a||r[0].finished,this.parkedFor),Lo(O.lite?1.1:1.35,c.tall/this.h),this.shadowAge+=e,(!O.lite||this.redraw||!e||o.phase!=="grid"||this.shadowAge>=.032)&&(this.aimSun(),this.renderer.shadowMap.needsUpdate=!0,this.shadowAge=0),this.redraw=!1;for(let d=0;d<r.length;d++)this.rest(this.shown[d]);n.begin();for(let d=0;d<r.length;d++){const u=this.shown[d];if(Math.abs(u.x-c.x)>=c.wide*.75)continue;const f=r[d],m=f.finished&&!u.falling&&o.place(d)<=3?Math.min(1,Math.max(0,(o.time-f.time)*2)):0;n.draw(d,u,e,m,o.countdown,a)}if(s&&Math.abs(s.x-c.x)<c.wide*.7){const d=this.shown[ea];d.x=s.x,d.y=s.y,d.z=s.z,d.pitch=s.pitch,d.turbo=s.turbo,d.vx=s.vx??0,d.vz=s.vz??0,d.vy=s.vy??0,d.falling=s.falling,d.fall=s.fall??0;const u=Math.max(0,Math.min(I-1,Math.round(d.z/Z+(I-1)/2)));d.gap=Math.max(0,d.y-j(o.track,d.x,u)),d.grounded=d.gap<.1,this.rest(d),n.draw(ea,d,e)}if(n.end(),e>0&&!a){for(let d=0;d<r.length;d++)Math.abs(this.shown[d].x-c.x)<c.wide*.7&&this.show.emit(d,this.shown[d],r[d],n.bodies[d],e);o.phase==="race"&&this.show.wind(p,e)}this.show.calm(l.y-h,o.phase==="done",e),this.scenery.frame(o,c,this.clock,e,this.show.excite),this.landing.update(o.track,r[0],l,!c.preview&&o.phase==="race"),this.terrain.frame(c,this.shown,r.length,this.landing),this.fx.frame(e,c),this.mid.x=c.x,this.lights.frame(this.clock,this.mid),this.renderer.info.reset(),this.renderer.render(this.scene,c.camera)}rest(t){if(t.up=0,!t.grounded||t.falling)return;const e=this.race.track,s=Math.max(0,Math.min(I-1,Math.round(t.z/Z+(I-1)/2))),a=Math.sin(t.pitch)*B,o=Math.cos(t.pitch)*B;t.up=Math.max(0,j(e,t.x-o,s)+a-t.y,j(e,t.x+o,s)-a-t.y)}aimSun(){const t=this.eye,e=this.sun,s=e.shadow.camera,a=t.wide*.56+3;Math.abs(s.right-a)>.6&&(s.left=-a,s.right=a,s.top=15,s.bottom=-13,s.near=20,s.far=100,s.updateProjectionMatrix());const o=s.right*2/e.shadow.mapSize.x;e.target.position.set(Math.round(t.x/o)*o,0,-2),e.position.copy(dt.uSunDir.value).multiplyScalar(60).add(e.target.position)}get cheer(){return this.scenery.cheer}screen(t,e,s,a){this.eye.toScreen(t,e,s,this.w,this.h,a)}playerMarker(t){const e=this.riders.bodies[0].helmet;this.screen(e.x,e.y,e.z,t)}get hero(){return this.shown[0]}}const wl=new URLSearchParams(location.search),kl=matchMedia("(pointer: coarse)").matches,Ml=kl?"":"SPACE gas   ·   SHIFT nitro   ·   ↑ ↓ lanes   ·   hold ← in a big jump to flip";let U="menu",H=0,lt="250",R=new Be({def:$[0],bike:lt,grid:!1}),Ba=new De(Yt.good,5),ut=$[0],Wt=new Ma(null),Ce=0,we=!1,hi=!1,mt=!1,Le=1,Ws=0;const Lt={gas:!1,turbo:!1,lean:0,steer:0},Os={x:0,y:0,z:0,pitch:0,falling:!1,turbo:!1},gs=new Jn,Fe=new Ta,ke=new Un;ke.load();ke.pieces.length||(ke.pieces=["B","M","R","K","E","N","G","F","A"]);const et=new ko({gameId:"turbo-ridge",title:"Turbo Ridge",eyebrow:"Motocross",subtitle:"",accentColor:"#ff6a1a",stageCount:$.length,controlsHint:"",onStartStage:i=>{H=i,Jt($[i])},onRetry:()=>Jt(ut),onNext:()=>qa(),onPauseToggle:i=>{U==="race"&&!mt&&tt.setPaused(i)}});cr();const pi=document.createElement("link");pi.rel="icon";pi.href=O.lite?"../art/turbo-ridge/card-canyon-lite.webp":"../art/turbo-ridge/card-canyon.jpg";document.head.append(pi);et.hideModal();et.showTitleScreen=()=>{et.hideModal(),bs()};const di=new bo,Da=di.mountTouchControls(et.appEl,{layout:"race",actionALabel:"NITRO",jumpLabel:"GAS",accentColor:"#ff6a1a"}),q=new nr,sa=et.appEl.querySelector('[aria-label="Toggle audio"]');sa.onclick=()=>{q.unlock(),sa.textContent=X.toggleMute()?"🔇":"🔊"};et.appEl.querySelector('[aria-label="Pause"]').onclick=()=>{U==="race"&&!mt&&tt.setPaused(!0)};const V=new yl(et.canvasMount),J=new Lr(et.stageWrap),Ne=new Nr(et.stageWrap,{look:i=>{q.click(),!(i===H&&ut===$[i])&&(H=i,Re($[i]),Ne.update(H,lt))},race:()=>{q.click(),Jt($[H])},build:()=>{q.click(),zl()},bike:i=>{q.click(),lt=i,Ne.update(H,lt),Re($[H])}}),Oa=new dr(et.stageWrap,ke,{changed:i=>{q.click(),$a(i)},ride:()=>{q.click(),Jt(Sl())},close:()=>{q.click(),bs()}}),Ga=new Ea(et.stageWrap,{retry:()=>Jt(ut),next:()=>qa(),menu:()=>bs()}),Ot=P("div","tr-loading");et.stageWrap.append(Ot);function ui(i){U=i,Ne.show(i==="menu"),Oa.show(i==="edit"),J.show(i==="race"),Ga.hide(),et.hideModal(),et.appEl.classList.toggle("tr-idle",i!=="race"),V.eye.raise=i==="edit"?.33:0,V.eye.preview=i==="menu"}const ja='<div class="tr-out">Turbo Ridge</div>';let Xs=!1;async function xs(i){const t=++Ce;if(R=i,hi)return!1;const e=U==="race"&&!Xs;if(!e&&V.shows(i))V.restart(i,lt);else{we=!1,Ot.innerHTML=ja,Ot.classList.remove("is-off","is-bad");try{if(e){if(await Rr(Ot,J,i.track.def),t!==Ce)return!1;Xs=!0}if(V.shows(i))V.restart(i,lt);else if(!await V.open(i,lt)||t!==Ce)return!1}catch(s){return t!==Ce||(console.error(s),Ot.innerHTML='<div class="tr-out">Could not load the track. Please try again.</div>',Ot.classList.add("is-bad")),!1}}return Ot.classList.add("is-off"),we=!0,!0}function bs(){q.reset(),ui("menu"),tt.setPaused(!1),Ne.update(H,lt),Re($[H])}function Re(i){ut=i,Ba=new De(Yt.good,5);const t=new Be({def:i,bike:lt,grid:!1,rivals:!1});t.riders[0].vx=15,t.riders[0].x=12,xs(t)}function Jt(i){ui("race"),ut=i,mt=!1,Le=1,q.reset(),Zt(),Lt.gas=Lt.turbo=!1,Lt.lean=Lt.steer=0,gs.reset(),Fe.reset(),Ie.takedowns=Ie.flips=0;const t=new Be({def:i,bike:lt});Wt=new Ma(ci(ds(i.pieces,i.laps),lt)),J.start(t.track,Ml),tt.setPaused(!1),xs(t)}function qa(){H=(H+1)%$.length,Jt($[H])}function Sl(){const i=ke.toDef();return i.medals=Dn(i).medals,i}function zl(){q.reset(),ui("edit"),$a(0)}function $a(i){const t=ke.toDef();t.pieces.length||(t.pieces=["A"]);const e=new Be({def:t,bike:lt,grid:!1,rivals:!1}),s=e.track.segments[Math.max(0,Math.min(i,t.pieces.length-1))],a=e.riders[0];Ws=s.start-1,a.x=Ws-5,a.lane=2,a.y=j(e.track,a.x,2),ut=t,xs(e)}const Ie={takedowns:0,flips:0};function _a(i,t=R.riders[0].x){if(V.on(i),U==="race"){if(q.on(i),i.kind==="light"&&J.shout(String(4-(i.n??1)),"#ffb347"),i.kind==="go"&&J.shout("GO!","#8dff9a"),i.kind==="takedown"){const e=ss[(i.id||i.by)-1]?.name??"";i.by===0?(Ie.takedowns++,tt.hitStop(90),J.shout("TAKEDOWN!","#ffd34d"),J.pop(`${e} IS OUT`,"#fff",i.x,i.y,i.z,1.2)):i.id===0&&(tt.hitStop(60),J.shout(`${e} HIT YOU!`,"#ff8a7a"))}if(i.id===0){if(i.kind==="flip")Ie.flips+=i.n??1,tt.hitStop(70),J.shout((i.n??1)>1?"DOUBLE FLIP!":"BACKFLIP!","#8ff0ff"),J.pop("NITRO +","#8ff0ff",i.x,i.y,i.z,1.1);else if(i.kind==="land"&&i.landing==="perfect")tt.hitStop(45),J.pop("PERFECT!","#ffd34d",i.x,i.y,i.z);else if(i.kind==="fall")tt.hitStop(70),J.pop("CRASH!","#ff8a7a",i.x,i.y,i.z);else if(i.kind==="holeshot")J.shout("HOLESHOT!","#ffd34d");else if(i.kind==="cool")J.pop("NITRO +","#8ff0ff",i.x,i.y,i.z,.7);else if(i.kind==="lap"){const e=(i.n??2)-1;Fe.cross(R.track.lap*e,t,i.x,R.time,Wt,!1),J.split(e,Fe.laps[e-1],e+1===ut.laps)}else if(i.kind==="finish"){const e=R.riders[0];Fe.cross(R.track.total,t,i.x,e.time,Wt,!0),gs.finish(e,e.time),J.shout("FINISH!","#ffd34d")}}}}function ia(i){mt=!0,q.reset(),Zt(),J.show(!1),et.appEl.classList.add("tr-idle");const t=R.result(),e=R.riders[0],s=t?.time??R.time,a=i||!t?0:t.stars,o=ds(ut.pieces,ut.laps),n=ci(o,lt)?.time??NaN;let r=!1;if(t&&!i&&(r=gs.saveIfBest(o,lt,s),$[H]===ut&&a>0)){const l=Math.max(0,Math.round((ut.medals[2]*1.4-s)*200))+(7-t.place)*500+t.perfects*100;K.recordStageClear("turbo-ridge",H,l,a,s*1e3)}navigator.userActivation?.hasBeenActive&&q.result(a>0),Ga.show({def:ut,bike:lt,splits:Fe,time:s,place:t?.place??R.place(0),stars:a,perfects:e.perfects,falls:e.falls,...Ie,delta:i?NaN:s-n,record:r,late:i,next:$[H]===ut})}function Al(){const i=di.sample(D);i.pausePressed&&!mt&&tt.setPaused(!0),Lt.gas=i.jumpHeld,Lt.turbo=i.actionAHeld,Lt.lean=Math.abs(i.moveX)>.3?i.moveX:0,Lt.steer=i.up?-1:i.down?1:0}const tt=new yo({fixedUpdate(){if(!we||U==="race"&&mt)return;if(U==="edit"){const e=R.riders[0];e.vx=Math.max(0,(Ws-e.x)*3),e.x+=e.vx*D,e.y=j(R.track,e.x,e.lane),e.pitch=Math.atan2(j(R.track,e.x+.7,e.lane)-j(R.track,e.x-.7,e.lane),1.4),V.stepped();return}if(U==="race"){if(Al(),tt.isPaused())return}else Ba.drive(R.riders[0],R,Lt);const i=R.riders[0].x;R.step(Lt),V.stepped();for(const e of R.drain())_a(e,i);const t=R.riders[0];if(U==="menu"){t.finished&&R.time>t.time+3&&Re(ut);return}R.phase==="race"&&!t.finished&&gs.record(t,R.time),t.finished&&R.time-t.time>=1.7?ia(!1):R.remaining<=0&&ia(!0)},render(i,t){if(!we)return;const e=tt.isPaused();if(!V.shouldDraw(e))return;const s=U==="race"&&mt;!e&&!s&&!document.hidden&&U!=="edit"&&V.adapt(t,U==="menu"),s?Le=1:e||(Le=i);const a=R.time+(Le-1)*D,o=!s&&U==="race"&&R.phase==="race"&&Wt.valid&&a<Wt.duration&&Wt.at(a,Os);V.frame(Le,e?0:t,o?Os:null,s);const n=R.riders[0];if(U==="race"&&!mt){const r=Wt.valid&&R.phase==="race"?Wt.timeAt(n.x):NaN;J.frame(R,V,e?0:t,o?Os.x:NaN,R.time-r)}q.frame(R.riders,V.cheer,U!=="race"||mt,e,t)},onPauseChange(i){if(V.requestDraw(),i&&q.silence(),U==="race"&&!mt&&(Zt(),i)){et.showPauseModal();const t=et.appEl.querySelector(".r5-modal p");t&&(t.textContent="Nitro into a back wheel to knock a rider off. Ride behind one to fill up. Flip on big jumps.")}}});window.addEventListener("keydown",i=>{U==="race"&&!i.repeat&&q.unlock();const t=i.target instanceof HTMLButtonElement?i.target:null,e=!!t&&t.matches(".tr-track.is-on, .tr-bike.is-on");if(U==="menu"&&!i.repeat){if((i.code==="Enter"||i.code==="Space")&&(!t||e)){i.preventDefault(),q.click(),Jt($[H]);return}const s=i.code==="ArrowRight"?1:i.code==="ArrowLeft"?-1:0;s&&(q.click(),t?.blur(),H=(H+s+$.length)%$.length,Ne.update(H,lt),Re($[H]))}});function Zt(){di.clear(),Oa.cancel();for(const i of Da.querySelectorAll(".is-active"))i.classList.remove("is-active")}const es=32;Da.addEventListener("pointermove",i=>{const t=i.target;if(!(t instanceof HTMLButtonElement)||!t.hasPointerCapture(i.pointerId))return;const e=t.getBoundingClientRect();(i.clientX<e.left-es||i.clientX>e.right+es||i.clientY<e.top-es||i.clientY>e.bottom+es)&&(t.releasePointerCapture(i.pointerId),t.dispatchEvent(new PointerEvent("lostpointercapture",{pointerId:i.pointerId})))});window.addEventListener("pointercancel",Zt);window.addEventListener("blur",Zt);window.addEventListener("resize",()=>{Zt(),V.requestDraw()});window.addEventListener("pageshow",()=>V.requestDraw());window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("pointerdown",()=>q.unlock(),!0);window.addEventListener("touchend",()=>q.resume(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Zt(),document.hidden?q.silence():(V.requestDraw(),(U!=="race"||mt)&&tt.setPaused(!1),q.resume())});const Va=V.renderer.domElement;Va.addEventListener("webglcontextlost",i=>{i.preventDefault(),hi=!0,we=!1,Ce++,Zt(),q.silence(),V.lost(),Xs=!1,Ot.innerHTML=ja,Ot.classList.remove("is-off"),U==="race"&&!mt&&tt.setPaused(!0)});Va.addEventListener("webglcontextrestored",()=>{hi=!1,xs(R)});tt.pace=ve;tt.start();bs();wl.has("probe")&&Object.assign(window,{probe:{view:V,loop:tt,OPTIONS:O,TRACKS:$,Driver:De,SKILLS:Yt,race:()=>R,mode:()=>U,ready:()=>we,ended:()=>mt,start:i=>{H=i,Jt($[i])},event:_a}});
