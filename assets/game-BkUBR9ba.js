import{B as ge,a as ht,S as Js,V as Ht,b as Ts,C as Dt,c as Ta,d as Ea,e as $t,U as Pa,f as Ca,g as Es,I as Ae,D as Et,h as ft,i as Ui,R as Hi,L as Wi,j as Xi,P as La,k as Gs,F as Wt,M as Ct,l as Fa,m as Ki,Q as Na,O as Ra,n as Ba,o as Ia,G as Ye,p as Ps,q as Yi,r as Qi,s as Ga,W as Oa,t as Da,u as ja,v as qa,T as $a,w as _a,x as Va,y as Ua}from"./three-core-D-QqIC0O.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=e(a);fetch(a.href,o)}})();const Zi="retro5_2026_v1";function pe(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function cs(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":pe(),"aero-pop":pe(),"pogo-relic":pe(),"turbo-ridge":pe(),"crypt-digger":pe()},ghosts:{},customLevels:{}}}function lt(){try{const s=localStorage.getItem(Zi);if(!s)return cs();const t=JSON.parse(s),e=cs();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const i of Object.keys(e.games))t.games[i]&&(e.games[i]={...pe(),...t.games[i]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return cs()}}function re(s){try{localStorage.setItem(Zi,JSON.stringify(s))}catch{}}const U={load(){return lt()},getSettings(){return lt().settings},updateSettings(s){const t=lt();return t.settings={...t.settings,...s,autoAction:s.autoAction?{...t.settings.autoAction,...s.autoAction}:t.settings.autoAction},re(t),t.settings},setAutoAction(s,t){const e=lt();e.settings.autoAction[s]=t,re(e)},getProgress(s){return lt().games[s]},recordStageClear(s,t,e,i=3,a){const o=lt(),n=o.games[s];n.lastPlayedAt=Date.now(),e>n.highScore&&(n.highScore=e),t+1>n.unlockedStage&&(n.unlockedStage=t+1);const r=n.starsByStage[t]??0;if(i>r&&(n.starsByStage[t]=Math.min(3,Math.max(1,i))),a!==void 0&&a>0){const l=n.bestTimesMs[t];(!l||a<l)&&(n.bestTimesMs[t]=Math.round(a))}return re(o),n},updateHighScore(s,t){const e=lt(),i=e.games[s];i.lastPlayedAt=Date.now(),t>i.highScore&&(i.highScore=t,re(e))},saveGhost(s,t){const e=lt();e.ghosts[s]=t,re(e)},loadGhost(s){return lt().ghosts[s]??null},saveCustomLevels(s,t){const e=lt();e.customLevels[s]=t,e.games[s].customCount=t.length,re(e)},loadCustomLevels(s){return lt().customLevels[s]??[]},getTotalStars(){const s=lt();let t=0;for(const e of Object.keys(s.games))for(const i of Object.values(s.games[e].starsByStage))t+=i;return t},getTotalCleared(){const s=lt();let t=0;for(const e of Object.keys(s.games))t+=Object.keys(s.games[e].starsByStage).length;return t}},Ha={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function ti(s){return 440*Math.pow(2,(s-69)/12)}class Wa{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=U.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,U.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const i=performance.now(),a=this.lastSfxTime[t]??0;return i-a<e?!1:(this.lastSfxTime[t]=i,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=Ha[t],i=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const a=this.ctx.currentTime,o=e.bass[this.bgmStep%e.bass.length],n=e.lead[this.bgmStep%e.lead.length];if(o>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(ti(o),a),l.gain.setValueAtTime(.45,a),l.gain.exponentialRampToValueAtTime(.001,a+i/1e3*.92),r.connect(l).connect(this.bgmGain),r.start(a),r.stop(a+i/1e3)}if(n>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=e.wave,r.frequency.setValueAtTime(ti(n),a);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,a),l.gain.setValueAtTime(.22,a),l.gain.exponentialRampToValueAtTime(.001,a+i/1e3*.85),r.connect(c).connect(l).connect(this.bgmGain),r.start(a),r.stop(a+i/1e3)}this.bgmStep+=1},i)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,i,a="sine",o=.5,n){if(n&&!this.throttle(n,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const r=this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=a,l.frequency.setValueAtTime(Math.max(40,t),r),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e),r+i),c.gain.setValueAtTime(o,r),c.gain.exponentialRampToValueAtTime(.001,r+i),l.connect(c).connect(this.sfxGain),l.start(r),l.stop(r+i+.02)}noise(t,e=1200,i=.35,a){if(a&&!this.throttle(a,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const o=this.ctx.currentTime,n=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),l=r.getChannelData(0);for(let p=0;p<n;p++)l[p]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=r;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(e,o);const d=this.ctx.createGain();d.gain.setValueAtTime(i,o),d.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(d).connect(this.sfxGain),c.start(o)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,i)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),i*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,i)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),i*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,i,a){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(n).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const o=55+e*105+(i?42:0)+a*24;this.engineOsc.frequency.setTargetAtTime(o,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(i?.22:.12,this.ctx.currentTime,.05)}}const W=new Wa;function Xa(s){return s==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const le=.115,ei=200;class Ka{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const i=t.target;(!i||i.tagName!=="INPUT"&&i.tagName!=="TEXTAREA"&&i.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=le),t==="actionA"&&(this.state.actionABufferTimer=le),t==="actionB"&&(this.state.actionBBufferTimer=le)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const i=performance.now(),a=N=>N.some(L=>this.taps.has(L)&&(this.keys.has(L)||i-this.taps.get(L)<ei)),o=N=>N.some(L=>this.keys.has(L))||a(N),n=N=>this.touchFlags[N]||r(N),r=N=>i-(this.taps.get(`touch:${N}`)??-1/0)<ei;let l=0,c=0,h=!1,d=!1,p=!1,u=!1;const f=navigator.getGamepads?.()??[];for(const N of f){if(!N||!N.connected)continue;const L=N.axes[0]??0,_=N.axes[1]??0;Math.abs(L)>.22&&(l=L),Math.abs(_)>.22&&(c=-_),N.buttons[14]?.pressed&&(l=-1),N.buttons[15]?.pressed&&(l=1),N.buttons[12]?.pressed&&(c=1),N.buttons[13]?.pressed&&(c=-1),N.buttons[0]?.pressed&&(h=!0),(N.buttons[2]?.pressed||N.buttons[1]?.pressed)&&(d=!0),(N.buttons[3]?.pressed||N.buttons[5]?.pressed)&&(p=!0),N.buttons[9]?.pressed&&(u=!0);break}const m=o(["ArrowLeft","KeyA"]),g=o(["ArrowRight","KeyD"]),y=o(["ArrowUp","KeyW"]),x=o(["ArrowDown","KeyS"]);e.left=m||n("left")||this.touchStickX<-.24||l<-.3,e.right=g||n("right")||this.touchStickX>.24||l>.3,e.up=y||n("up")||this.touchStickY>.32||c>.32,e.down=x||n("down")||this.touchStickY<-.32||c<-.32;let v=(g?1:0)-(m?1:0);Math.abs(this.touchStickX)>.15?v=this.touchStickX:n("right")?v=1:n("left")?v=-1:Math.abs(l)>.2&&(v=l),e.moveX=Math.max(-1,Math.min(1,v));let M=(y?1:0)-(x?1:0);Math.abs(this.touchStickY)>.15?M=this.touchStickY:n("up")?M=1:n("down")?M=-1:Math.abs(c)>.2&&(M=c),e.moveY=Math.max(-1,Math.min(1,M));const A=Xa(this.keymapMode),T=o(A.jump)||n("jump")||h,w=a(A.jump)||r("jump")||h&&!this.prevPad.jump,z=o(A.actionA)||n("actionA")||d,S=a(A.actionA)||r("actionA")||d&&!this.prevPad.a,F=o(A.actionB)||n("actionB")||p,C=a(A.actionB)||r("actionB")||p&&!this.prevPad.b;return e.jumpHeld=T,e.jumpPressed=w,e.actionAHeld=z,e.actionAPressed=S,e.actionBHeld=F,e.actionBPressed=C,e.pausePressed=a(["Escape","KeyP"])||u&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=a(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,w?e.jumpBufferTimer=le:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),S?e.actionABufferTimer=le:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),C?e.actionBBufferTimer=le:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:h,a:d,b:p,start:u},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const i=document.createElement("div");i.className="r5-touch-deck",i.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const a=document.createElement("div");a.className="r5-touch-cluster r5-touch-dpad";const o=(r,l,c,h)=>{const d=document.createElement("button");d.type="button",d.className=`r5-tbtn ${l}`,d.textContent=r,d.setAttribute("aria-label",h);const p=()=>{this.touchFlags[c]=!1,d.classList.remove("is-active")};return d.addEventListener("pointerdown",u=>{u.preventDefault(),d.setPointerCapture?.(u.pointerId),this.touchFlags[c]=!0,this.taps.set(`touch:${c}`,performance.now()),d.classList.add("is-active")}),d.addEventListener("pointerup",p),d.addEventListener("pointercancel",p),d.addEventListener("lostpointercapture",p),d};if(e.layout==="race")a.classList.add("r5-dpad-race"),a.append(o("▲","r5-tbtn-sm","up","Lane Up"),o("▼","r5-tbtn-sm","down","Lane Down"),o("↺","r5-tbtn-sm","left","Pitch Back"),o("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){a.classList.add("r5-dpad-cross");const r=document.createElement("span"),l=document.createElement("span");a.append(r,o("▲","r5-tbtn-sm","up","Up"),l,o("◀","r5-tbtn-sm","left","Left"),o("▼","r5-tbtn-sm","down","Down"),o("▶","r5-tbtn-sm","right","Right"))}else a.classList.add("r5-dpad-lr"),a.append(o("◀","r5-tbtn-lg","left","Left"),o("▶","r5-tbtn-lg","right","Right"));const n=document.createElement("div");return n.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&n.append(o(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),n.append(o(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&n.append(o(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),i.append(a,n),t.appendChild(i),this.touchRoot=i,i}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}const xe=1/60,si=4;class Ya{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let i=(e-this.lastTime)/1e3;if(this.lastTime=e,i<0&&(i=0),i>.1&&(i=.1),this.frameMs=this.frameMs*.9+i*1e3*.1,this.fpsAccum+=i,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,i);return}if(this.hitStopTimer>0){this.hitStopTimer-=i,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/xe,i);return}this.accumulator+=i;let a=0;for(;this.accumulator>=xe&&a<si;)this.callbacks.fixedUpdate(xe),this.accumulator-=xe,a+=1;a>=si&&(this.accumulator=0);const o=Math.max(0,Math.min(1,this.accumulator/xe));this.callbacks.render(o,i)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let ii=!1;function Qa(){if(ii)return;ii=!0;const s=document.createElement("style");s.textContent=`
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
  `,document.head.appendChild(s)}class Za{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){Qa(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const i=document.createElement("div");i.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",i.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const a=document.createElement("div");if(a.className="r5-bar-group",t.autoActionLabel){const l=U.getSettings().autoAction[t.gameId],c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${l?"is-on":""}`,c.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,c.onclick=()=>{W.unlock();const h=!U.getSettings().autoAction[t.gameId];U.setAutoAction(t.gameId,h),c.classList.toggle("is-on",h),c.textContent=`${t.autoActionLabel}: ${h?"ON":"OFF"}`,t.onAutoActionToggle?.(h)},this.autoBtn=c,a.append(c)}if(t.extraTopButton){const r=document.createElement("button");r.type="button",r.className="r5-icon-btn",r.textContent=t.extraTopButton.label,r.onclick=()=>{W.unlock(),t.extraTopButton?.onClick()},a.append(r)}if(t.onVisualTierToggle){const r=U.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${r==="ultra"?"is-on":""}`,l.textContent=r==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{W.unlock();const c=(U.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";U.updateSettings({visualTier:c}),l.classList.toggle("is-on",c==="ultra"),l.textContent=c==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(c)},this.tierBtn=l,a.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=W.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{W.unlock();const r=W.toggleMute();this.muteBtn.textContent=r?"🔇":"🔊"};const o=document.createElement("button");o.type="button",o.className="r5-icon-btn",o.textContent="⏸",o.setAttribute("aria-label","Pause"),o.onclick=()=>{W.unlock(),t.onPauseToggle(!0)},a.append(this.muteBtn,o),e.append(i,a),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const n=document.createElement("div");n.className="r5-controls-hint",n.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,n,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const i=document.createElement("div");return i.className="r5-chip",i.innerHTML=`<span>${t}</span> <b>${e}</b>`,i}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=U.getProgress(this.cfg.gameId),i=new Set(this.cfg.bossStages??[]);let a="";for(let n=0;n<this.cfg.stageCount;n++){const r=this.cfg.stageLabels?.[n]??`${n+1}`,l=e.starsByStage[n]??0,c=l>0?"★".repeat(l)+"☆".repeat(3-l):i.has(n)?"BOSS":"PLAY";a+=`<button type="button" class="r5-stage-pill ${i.has(n)?"is-boss":""}" data-stage="${n}"><span>${r}</span><small>${c}</small></button>`}this.modalEl.innerHTML=`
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
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{W.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(n=>{n.addEventListener("click",()=>{W.unlock();const r=Number(n.dataset.stage);this.hideModal(),this.cfg.onStartStage(r)})});const o=this.modalEl.querySelector("#r5-title-actions");if(o&&t)for(const n of t){const r=document.createElement("button");r.type="button",r.className="r5-btn r5-btn-ghost",r.textContent=n.label,r.onclick=()=>{W.unlock(),this.hideModal(),n.onClick()},o.appendChild(r)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const i=this.modalEl.querySelector("#r5-resume-btn");!i||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),i.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),i=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([a,o])=>`<div class="r5-stat-box"><b>${o}</b><span>${a}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${i}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{W.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{W.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${U.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{W.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{W.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}const ai=new URLSearchParams(globalThis.location?.search??""),oi=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,ni=(s,t)=>ai.has(s)?ai.get(s)!=="0":t,Ja=[-.45,1,.75],pt={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},to=1511695,wt={touch:oi,lite:ni("lite",oi),shadows:ni("shadow",!0)},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},so={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},io={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function ao(s){const t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,e))),a=20+e+8,o=r=>{const l=i.accessors[r],c=i.bufferViews[l.bufferView],h=eo[l.componentType],d=c.byteStride?c.byteStride/h.BYTES_PER_ELEMENT:so[l.type];return{array:new h(s,a+(c.byteOffset??0)+(l.byteOffset??0),l.count*d),size:d,normalized:!!l.normalized}},n={};for(const r of i.nodes){const l=i.meshes[r.mesh],{attributes:c,indices:h}=l.primitives[0],d=new ge,p=o(c.POSITION),u=r.scale?.[0]??1,f=new Float32Array(p.array.length/p.size*3);for(let m=0,g=0;m<p.array.length;m+=p.size,g+=3)f[g]=p.array[m]*u,f[g+1]=p.array[m+1]*u,f[g+2]=p.array[m+2]*u;d.setAttribute("position",new ht(f,3));for(const[m,g]of Object.entries(io)){const y=o(c[m]);d.setAttribute(g,new ht(y.array,y.size,y.normalized))}d.setIndex(new ht(o(h).array,1)),d.userData=l.extras??{},d.computeBoundingSphere(),n[l.name]=d}return n}const oo=()=>location.pathname.includes("/games/")?"../models/":"./models/";class no extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}async function ro(s,t){const e=new no;return await Promise.all(t.map(async i=>{const a=async n=>{const r=await fetch(`${oo()}${s}/${i}${n}.glb`),l=r.headers.get("content-type")??"";return r.ok&&!l.includes("text/html")?r.arrayBuffer():null},o=wt.lite&&await a(".lite")||await a("");if(!o)throw new Error(`models/${s}/${i}.glb is missing: run node art/build.mjs ${s} ${i}`);for(const[n,r]of Object.entries(ao(o))){if(e.has(n))throw new Error(`two models are called ${n}`);e.set(n,r)}})),e}Js.tonemapping_pars_fragment=Js.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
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
  }`);const se=wt.touch?4:8,ce=s=>new Dt(s),ot={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Ht(...Ja).normalize()},uSunColor:{value:ce(pt.sun).multiplyScalar(pt.sunPower)},uSky:{value:ce(pt.sky).multiplyScalar(pt.skyPower)},uBounce:{value:ce(pt.bounce).multiplyScalar(pt.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:ce(3818070)},uMirrorMid:{value:ce(15986922)},uMirrorHigh:{value:ce(6262736)},uPoolPos:{value:Array.from({length:se},()=>new Ts(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:se},()=>new Ht)}};function lo({sun:s=pt.sun,sunPower:t=pt.sunPower,sky:e=pt.sky,skyPower:i=pt.skyPower,bounce:a=pt.bounce,bouncePower:o=pt.bouncePower,dir:n,mirror:r}={}){n&&ot.uSunDir.value.set(...n).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,c)=>ot[l].value.set(r[c])),ot.uSunColor.value.set(s).multiplyScalar(t),ot.uSky.value.set(e).multiplyScalar(i),ot.uBounce.value.set(a).multiplyScalar(o)}function co(s,t){ot.uInkWidth.value=s*t}function ho(s){s.toneMapping=Ta,s.toneMappingExposure=1,s.shadowMap.enabled=wt.shadows,s.shadowMap.type=Ea,s.info.autoReset=!1}const Ot=`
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
  uniform vec4 uPoolPos[${se}];
  uniform vec3 uPoolCol[${se}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${se}; i++) {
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
`,Os=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,Ds=`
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
      ${wt.touch?`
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
`;function fe({uniforms:s={},...t}){return new $t({lights:!0,uniforms:{...Pa.clone(Ca.lights),...ot,...s},...t})}class po{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,e,i,a,{power:o=2,radius:n=4,life:r=.25,delay:l=0,rise:c=.02,flicker:h=0}={}){this.flashes.push({x:t,y:e,z:i,color:a,power:o,radius:n,life:r,born:this.now+l,rise:c,flicker:h}),this.flashes.length>64&&this.flashes.shift()}hold(t,e,i,a,o,n){this.held.push({x:t,y:e,z:i,color:a,level:o,radius:n})}frame(t,e){this.now=t,this.flashes=this.flashes.filter(o=>t-o.born<o.life);const i=this.held;for(const o of this.flashes){const n=t-o.born;if(n<0)continue;const r=n/o.life,l=o.flicker?1-o.flicker*(.5+.5*Math.sin(n*71+o.x)):1;i.push({x:o.x,y:o.y,z:o.z,color:o.color,radius:o.radius,level:o.power*Math.min(1,n/o.rise+.35)*(1-r)*(1-r)*l})}const a=o=>o.level*o.radius/(this.nearby+Math.hypot(o.x-e.x,o.z-e.z));i.length>se&&i.sort((o,n)=>a(n)-a(o));for(let o=0;o<se;o++){const n=i[o],r=ot.uPoolPos.value[o],l=ot.uPoolCol.value[o];n?(r.set(n.x,n.y,n.z,1/(n.radius*n.radius)),l.set(n.color[0]*n.level,n.color[1]*n.level,n.color[2]*n.level)):l.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const uo=6.5,js=`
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
`,fo=`
  ${Os}
  ${Ot}
  ${js}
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
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${uo.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,mo=`
  ${Ds}
  ${Ot}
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
  }`;function Ji(s={}){return fe({vertexShader:fo,fragmentShader:mo,...s})}function go({color:s=to,width:t=1,...e}={}){return new $t({...e,side:Es,shadowSide:Es,uniforms:{...ot,uInk:{value:new Dt(s)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${js}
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
      }`})}let ri=null;function xo(){return ri??=new $t({side:Es,uniforms:{uTime:ot.uTime},vertexShader:`
      uniform float uTime;
      ${js}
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
      }`}),ri}function ta(s,t=0,e=1/0){const i=new ge;for(const[a,o]of Object.entries(s.attributes))i.setAttribute(a,o);return i.setIndex(s.index),i.boundingSphere=s.boundingSphere,i.userData=s.userData,i.setDrawRange(t,e),i}const bo=s=>ta(s,s.userData.skip??0),vo=s=>ta(s,0,s.userData.inkCount??1/0),li=Object.freeze({});class Cs{constructor(t,e,i,{cap:a=48,outline:o=null,shadow:n=!0,order:r=0}={}){const l=bo(e);this.cap=a,this.count=0;const c=d=>new ft(new Float32Array(a*d),d).setUsage(Et);this.anim=c(4),this.more=c(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new Ae(l,i,a),this.mesh.instanceMatrix.setUsage(Et),this.mesh.instanceColor=c(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let h=this.mesh;o&&(h=new Ae(vo(l),o,a),h.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(h)),h.customDepthMaterial=xo(),h.castShadow=n;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=r,t.add(d)}begin(){this.count=0}add(t,e,i,a,o=li){if(this.count>=this.cap)return;const{tilt:n=0,roll:r=0}=o,l=o.scale??1,c=o.sx??l,h=o.sy??l,d=this.mesh.instanceMatrix.array,p=this.count*16,u=Math.cos(a),f=Math.sin(a),m=Math.cos(n),g=Math.sin(n),y=Math.cos(r),x=Math.sin(r),v=-u*g,M=-f*g;d[p]=u*m*c,d[p+1]=g*c,d[p+2]=f*m*c,d[p+3]=0,d[p+4]=(v*y-f*x)*h,d[p+5]=m*y*h,d[p+6]=(M*y+u*x)*h,d[p+7]=0,d[p+8]=(-f*y-v*x)*l,d[p+9]=-m*x*l,d[p+10]=(u*y-M*x)*l,d[p+11]=0,d[p+12]=t,d[p+13]=e,d[p+14]=i,d[p+15]=1,this.fill(o)}addTurned(t,e,i,a,o=li){if(this.count>=this.cap)return;const{scale:n=1}=o,r=this.mesh.instanceMatrix.array,l=this.count*16,{x:c,y:h,z:d,w:p}=a;r[l]=(1-2*(h*h+d*d))*n,r[l+1]=2*(c*h+d*p)*n,r[l+2]=2*(c*d-h*p)*n,r[l+3]=0,r[l+4]=2*(c*h-d*p)*n,r[l+5]=(1-2*(c*c+d*d))*n,r[l+6]=2*(h*d+c*p)*n,r[l+7]=0,r[l+8]=2*(c*d+h*p)*n,r[l+9]=2*(h*d-c*p)*n,r[l+10]=(1-2*(c*c+h*h))*n,r[l+11]=0,r[l+12]=t,r[l+13]=e,r[l+14]=i,r[l+15]=1,this.fill(o)}fill({phase:t=0,stride:e=0,recoil:i=0,flash:a=0,spin:o=0,steer:n=0,char:r=0,open:l=0,tint:c=null}){const h=this.count++,d=this.anim.array;d[h*4]=t,d[h*4+1]=e,d[h*4+2]=i,d[h*4+3]=a;const p=this.more.array;p[h*4]=o,p[h*4+1]=n,p[h*4+2]=r,p[h*4+3]=l;const u=this.mesh.instanceColor.array;u[h*3]=c?c[0]:1,u[h*3+1]=c?c[1]:1,u[h*3+2]=c?c[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(Ne(this.mesh.instanceMatrix,t),Ne(this.mesh.instanceColor,t),Ne(this.anim,t),Ne(this.more,t))}}function Ne(s,t){const e=s.live??={start:0,count:0};e.count=t*s.itemSize,s.clearUpdateRanges(),s.updateRanges.push(e),s.needsUpdate=!0}function Ls(s,t,e){let i=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Re(s,t,e,i,a){const o=s/t,n=new Float32Array(t*t),r=new Float32Array(t*t);for(let l=0;l<n.length;l++){const c=Ls(l%t,Math.floor(l/t),e)*Math.PI*2;n[l]=Math.cos(c),r[l]=Math.sin(c)}for(let l=0;l<s;l++){const c=l/o,h=Math.floor(c),d=c-h,p=d*d*d*(d*(d*6-15)+10),u=h%t*t,f=(h+1)%t*t;for(let m=0;m<s;m++){const g=m/o,y=Math.floor(g),x=g-y,v=x*x*x*(x*(x*6-15)+10),M=y%t,A=(y+1)%t,T=n[u+M]*x+r[u+M]*d,w=n[u+A]*(x-1)+r[u+A]*d,z=n[f+M]*x+r[f+M]*(d-1),S=n[f+A]*(x-1)+r[f+A]*(d-1);i[l*s+m]+=a*(T+(w-T)*v+(z+(S-z)*v-T-(w-T)*v)*p)}}}function ci(s,t,e,i,a){const o=s/t;for(let n=0;n<s;n++){const r=n/o,l=Math.floor(r);for(let c=0;c<s;c++){const h=c/o,d=Math.floor(h);let p=9,u=9;for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){const g=(d+m+t)%t,y=(l+f+t)%t,x=d+m+Ls(g,y,e)-h,v=l+f+Ls(g,y,e+1)-r,M=x*x+v*v;M<p?(u=p,p=M):M<u&&(u=M)}i[n*s+c]=a?Math.sqrt(u)-Math.sqrt(p):-Math.sqrt(p)}}}function Be(s,t,e){let i=1/0,a=-1/0;for(const o of s)o<i&&(i=o),o>a&&(a=o);for(let o=0;o<s.length;o++)t[o*4+e]=Math.round((s[o]-i)/(a-i)*255)}function yo(s=256,t=7){const e=new Uint8Array(s*s*4),i=()=>new Float32Array(s*s),a=i();[4,8,16,32,64].forEach((c,h)=>Re(s,c,t+h,a,.55**h)),Be(a,e,0);const o=i();Re(s,32,t+11,o,.7),Re(s,64,t+12,o,.8),Re(s,128,t+13,o,1),Be(o,e,1);const n=i();ci(s,8,t+21,n,!1),Be(n,e,2);const r=i();ci(s,7,t+31,r,!0),Be(r,e,3);const l=new Ui(e,s,s);return l.wrapS=l.wrapT=Hi,l.magFilter=Wi,l.minFilter=Xi,l.generateMipmaps=!0,l.needsUpdate=!0,l}const O=1/60,B=4,K=2,I=.735,Mt=s=>(s-(B-1)/2)*K,St=15,hs=3,ds=12,hi=6,wo=9,It=[[0,0,0],[1,0,0]],xt={A:{label:"Small bump",length:10,lanes:St,kind:"hill",knots:[[0,0,0],[.5,1.2,0],[1,0,0]]},B:{label:"Hill",length:14,lanes:St,kind:"hill",knots:[[0,0,0],[.5,2.2,0],[1,0,0]]},C:{label:"Big hill",length:18,lanes:St,kind:"hill",knots:[[0,0,0],[.5,3.4,0],[1,0,0]]},D:{label:"Long rise",length:18,lanes:St,kind:"hill",knots:[[0,0,0],[.5,1.4,0],[1,0,0]]},E:{label:"Kicker",length:10,lanes:St,kind:"jump",knots:[[0,0,0],[.66,2.4,.72,-.9],[1,0,0]]},F:{label:"Double",length:22,lanes:St,kind:"jump",knots:[[0,0,0],[.27,2.3,.62,-.9],[.42,.5,0],[.62,2.1,0],[1,0,0]]},G:{label:"Whoops",length:15,lanes:St,kind:"hill",knots:[[0,0,0],[1/6,.75,0],[2/6,.05,0],[3/6,.75,0],[4/6,.05,0],[5/6,.75,0],[1,0,0]]},H:{label:"Super jump",length:36,lanes:St,kind:"jump",knots:[[0,0,0],[.29,4.3,.8,-1],[.42,1.2,0],[.62,3.6,0],[1,0,0]]},I:{label:"Bar, far",length:8,lanes:hs,kind:"bar",knots:It},J:{label:"Bar, near",length:8,lanes:ds,kind:"bar",knots:It},K:{label:"Mud, middle",length:12,lanes:hi,kind:"mud",knots:It},L:{label:"Mud, sides",length:12,lanes:wo,kind:"mud",knots:It},M:{label:"Cooler, far",length:8,lanes:hs,kind:"cool",knots:It},N:{label:"Cooler, near",length:8,lanes:ds,kind:"cool",knots:It},O:{label:"Rough, far",length:10,lanes:hs,kind:"rough",knots:It},P:{label:"Rough, near",length:10,lanes:ds,kind:"rough",knots:It},Q:{label:"Gap",length:15,lanes:St,kind:"gap",knots:[[0,0,0],[.2,.9,.42,-1.56],[.3,-.8,0],[.72,-.8,0],[.84,.25,0],[1,0,0]]},R:{label:"Tabletop",length:24,lanes:St,kind:"jump",knots:[[0,0,0],[.25,2.6,.55,0],[.7,2.6,0],[1,0,0]]},S:{label:"Bridge",length:30,lanes:hi,kind:"bridge",knots:[[0,0,0],[.24,3,0],[.76,3,0],[1,0,0]]}},ko=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S"],Mo=16,So=14,zo={y:0,slope:0,ground:"dirt",bar:!1};function Ao(s){const t=[];let e=Mo;for(let a=0;a<s.pieces.length;a++){const o=s.pieces[a],n=xt[o].length;t.push({code:o,start:e,end:e+n}),e+=n}const i=e+So;return{def:s,lap:i,total:i*s.laps,segments:t}}function Ie(s){return s.y=0,s.slope=0,s.ground="dirt",s.bar=!1,s}function To(s,t,e,i){const a=s.length-1;if(e<=s[0][0]){i.y=s[0][1],i.slope=s[0][3]!==void 0?s[0][3]:s[0][2];return}if(e>=s[a][0]){i.y=s[a][1],i.slope=s[a][2];return}let o=0;for(let S=0;S<a;S++)if(e<s[S+1][0]){o=S;break}const n=s[o],r=s[o+1],l=r[0]-n[0],c=l*t,h=(e-n[0])/l,d=h*h,p=d*h,u=n[1],f=r[1],m=(n[3]!==void 0?n[3]:n[2])*c,g=r[2]*c,y=2*p-3*d+1,x=p-2*d+h,v=-2*p+3*d,M=p-d;i.y=y*u+x*m+v*f+M*g;const A=6*d-6*h,T=3*d-4*h+1,w=-6*d+6*h,z=3*d-2*h;i.slope=(A*u+T*m+w*f+z*g)/c}function et(s,t,e,i){const a=s.segments,o=a.length;if(o===0)return Ie(i);const n=s.lap;let r=t%n;if(r<0&&(r+=n),r>=n&&(r=0),r<a[0].start||r>=a[o-1].end)return Ie(i);let l=0,c=o-1,h;for(;l<=c;){const g=l+c>>>1,y=a[g];if(r<y.start)c=g-1;else if(r>=y.end)l=g+1;else{h=y;break}}if(!h)return Ie(i);const d=e<0?0:e>=B?B-1:e|0,p=xt[h.code];if((p.lanes&1<<d)===0)return Ie(i);const u=(r-h.start)/p.length;p.knots===It?(i.y=0,i.slope=0):To(p.knots,p.length,u,i);let f="dirt",m=!1;switch(p.kind){case"bar":m=u>=.42&&u<=.58;break;case"mud":u>=.08&&u<=.92&&(f="mud");break;case"cool":u>=.1&&u<=.9&&(f="cool");break;case"rough":u>=.08&&u<=.92&&(f="rough");break;case"gap":u>=.27&&u<=.75&&(f="rough");break}return i.ground=f,i.bar=m,i}function D(s,t,e){return et(s,t,e,zo).y}function is(s,t){let e=2166136261;for(let a=0;a<s.length;a++)e^=s[a].charCodeAt(0),e=Math.imul(e,16777619);e^=58,e=Math.imul(e,16777619);let i=t|0;for(let a=0;a<4;a++)e^=i&255,e=Math.imul(e,16777619),i>>>=8;return(e>>>0).toString(16).padStart(8,"0")}const qs={125:{label:"125 Light",top:.975,pull:1.18,heat:.84,spin:1.2},250:{label:"250 Balanced",top:1,pull:1,heat:1,spin:1},450:{label:"450 Power",top:1.03,pull:.97,heat:1.2,spin:.86}},di=Math.PI/180,b={gravity:26,gasTop:15.5,turboTop:19,cookedTop:7.5,kGas:1.5,kTurbo:1.9,maxAccel:14,kOverSpeed:.9,kRoughDrag:3.2,slopeAccelFactor:.32,downhillExcess:1.18,mudTopMul:.73,roughTopMul:.8,wheelieTopMul:.93,airDrag:.02,heatTurboGround:30,heatTurboAir:6,heatGasTarget:38,heatGasRate:8,heatIdleCool:22,heatCookedCool:34,heatCookedEnd:30,heatCoolStrip:42,heatCoolCooldown:.6,heatPerfectDrop:8,steerBuffer:.1,steerFirstRepeat:.3,steerNextRepeat:.22,laneMaxStep:.7,laneOmega:16,groundPitchOmega:26,takeoffGap:.02,takeoffSep:.9,cliffDrop:.1,takeoffPitchVMax:1.2,preloadVyBonus:.06,airSpinAccel:15,airSpinDamp:3.4,airPitchVMax:4.2,airAutoAlign:5,airAutoSlopeMul:.8,pitchMin:-1.5,pitchMax:1.7,perfectAngle:11*di,goodAngle:34*di,minAirForGrade:.28,minGapForGrade:.25,perfectVxMul:1.03,perfectVxAdd:1.3,perfectVxMax:21.5,boostTime:.7,boostTopAdd:1.8,goodMinVxMul:.78,roughSafeVxMul:.6,uphillLossSoften:.35,wheelieTargetAdd:.5,wheelieThreshold:.28,barClearGap:.55,barSlowMul:.88,fallVxMul:.55,fallVxDecay:1.6,fallMinVx:5,fallHopVy:4,fallDuration:.95,recoverMinVx:8,recoverSafe:1.4,suspRest:.3,suspOmega:24,suspZeta:.48,suspImpactRef:14,touchSettleSpeed:6};function Eo(){return{prevSteer:0,steerTimer:0,queuedSteer:0,steerLeft:0,coolCooldown:0,prevGround:"dirt",onBar:!1,frontV:0,rearV:0,prevSlope:0,maxGap:0,touchOffset:0}}function Po(){return{jumped:!1,landed:"",impact:0,fell:!1,back:!1,cooked:!1,cooled:!1,cool:!1,mud:!1,laneChanged:!1}}function Co(s,t,e,i){const a=e<0?0:e>=B?B-1:e|0;return{id:s,bike:t,x:i,y:0,vx:0,vy:0,lane:a,z:Mt(a),vz:0,pitch:0,pitchV:0,grounded:!0,wheelie:!1,air:0,gap:0,front:b.suspRest,rear:b.suspRest,heat:0,cooked:!1,gas:!1,turbo:!1,ground:"dirt",mode:"ride",fall:0,safe:0,boost:0,falls:0,perfects:0,finished:!1,time:0}}const jt={y:0,slope:0,ground:"dirt",bar:!1},qt={y:0,slope:0,ground:"dirt",bar:!1},ie={y:0,slope:0,ground:"dirt",bar:!1},pi={y:0,slope:0,ground:"dirt",bar:!1},Ge={y:0,slope:0,ground:"dirt",bar:!1},Nt={y:0,slope:0,ground:"dirt",bar:!1},Rt={y:0,slope:0,ground:"dirt",bar:!1},Lo={x:0,slope:0,time:0};let as=0,os=0;function mt(s,t,e){return s<t?t:s>e?e:s}function Fo(s){const t=Math.round(s/K+(B-1)*.5);return t<0?0:t>=B?B-1:t}function No(s){s.jumped=!1,s.landed="",s.impact=0,s.fell=!1,s.back=!1,s.cooked=!1,s.cooled=!1,s.cool=!1,s.mud=!1,s.laneChanged=!1}function $s(s,t,e,i,a){const o=s-e,n=Math.exp(-i*a),r=t+i*o;as=e+(o+r*a)*n,os=(t-i*r*a)*n}function Qe(s,t,e){et(s,t,e,jt),et(s,t+I,e,qt),et(s,t-I,e,ie)}function _s(){const s=.5*(qt.y+ie.y);return jt.y>=s?jt.y:s}function Ze(){const s=.5*(qt.y+ie.y);return jt.y>=s?jt.slope:.5*(qt.slope+ie.slope)}function Vs(){return Math.atan2(qt.y-ie.y,2*I)}function ae(s,t,e,i,a){let o=s.grounded?b.suspRest:0,n=s.grounded?b.suspRest:0;s.grounded&&s.mode==="ride"&&((s.wheelie||e.lean<0)&&(o=.06,n=.55),o=mt(o+i,0,1),n=mt(n+i,0,1));const r=2*b.suspZeta*b.suspOmega,l=a*.5;let c=s.front,h=t.frontV,d=s.rear,p=t.rearV;for(let u=0;u<2;u++)h+=(-576*(c-o)-r*h)*l,c+=h*l,c<0?(c=0,h<0&&(h=0)):c>1&&(c=1,h>0&&(h=0)),p+=(-576*(d-n)-r*p)*l,d+=p*l,d<0?(d=0,p<0&&(p=0)):d>1&&(d=1,p>0&&(p=0));s.front=c,t.frontV=h,s.rear=d,t.rearV=p}function Ro(s,t,e,i){const a=mt(e/b.suspImpactRef,0,1.25),o=a*mt(1-i*.45,.7,1.3),n=a*mt(1+i*.45,.7,1.3);s.front=mt(s.front+.48*o,0,1),s.rear=mt(s.rear+.48*n,0,1),t.frontV+=18*o,t.rearV+=18*n}function Fs(s,t,e){s.mode="fall",s.fall=0,s.falls+=1,s.wheelie=!1,s.boost=0,s.vx=Math.max(b.fallMinVx,s.vx*b.fallVxMul),s.vy=b.fallHopVy,s.grounded=!1,s.air=0,t.touchOffset=0,e.fell=!0}function oe(s,t,e,i,a,o,n,r){if(s.cooked)s.heat=Math.max(0,s.heat-b.heatCookedCool*n);else if(i&&s.mode==="ride")s.heat+=(s.grounded?b.heatTurboGround*a:b.heatTurboAir)*n;else if(e&&s.mode==="ride"){const l=b.heatGasRate*n;s.heat<b.heatGasTarget?s.heat=Math.min(b.heatGasTarget,s.heat+l):s.heat>b.heatGasTarget&&(s.heat=Math.max(b.heatGasTarget,s.heat-l))}else s.heat=Math.max(0,s.heat-b.heatIdleCool*n);s.grounded&&o==="cool"&&t.coolCooldown<=0&&(s.heat=Math.max(0,s.heat-b.heatCoolStrip),t.coolCooldown=b.heatCoolCooldown,r.cool=!0),!s.cooked&&s.heat>=100?(s.heat=100,s.cooked=!0,r.cooked=!0):s.cooked&&s.heat<=b.heatCookedEnd&&(s.cooked=!1,r.cooled=!0)}function Bo(s,t,e,i,a,o){const n=e.steer<-.5?-1:e.steer>.5?1:0;let r=!1;if(n===0?(t.prevSteer=0,t.steerTimer=0):n!==t.prevSteer?(t.prevSteer=n,t.steerTimer=b.steerFirstRepeat,r=!0):(t.steerTimer-=a,t.steerTimer<=0&&(t.steerTimer+=b.steerNextRepeat,r=!0)),t.steerLeft=Math.max(0,t.steerLeft-a),s.mode!=="ride"?t.queuedSteer=0:!s.grounded&&r?(t.queuedSteer=n,t.steerLeft=b.steerBuffer):t.steerLeft<1e-6&&(t.queuedSteer=0),s.grounded&&s.mode==="ride"&&(r||t.queuedSteer)){const l=s.lane+(n||t.queuedSteer);n&&t.queuedSteer&&(t.steerTimer=b.steerFirstRepeat),t.queuedSteer=0,l>=0&&l<B&&(et(i,s.x,l,pi),pi.y<=s.y+b.laneMaxStep&&(s.lane=l,o.laneChanged=!0))}$s(s.z,s.vz,Mt(s.lane),b.laneOmega,a),s.z=as,s.vz=os}function Io(s,t,e,i,a,o){No(a);const n=qs[s.bike];s.boost=Math.max(0,s.boost-i),s.safe=Math.max(0,s.safe-i),o.coolCooldown=Math.max(0,o.coolCooldown-i);const r=t.turbo,l=t.gas||t.turbo;s.gas=l&&s.mode==="ride",s.turbo=r&&!s.cooked&&s.mode==="ride",Bo(s,o,t,e,i,a);const c=Fo(s.z);s.mode==="fall"?Go(s,o,t,e,c,n.heat,i,a):s.grounded?Oo(s,o,t,e,c,n,l,r,i,a):Do(s,o,t,e,c,n,l,r,i,a)}function Go(s,t,e,i,a,o,n,r){s.fall+=n,s.vx=Math.max(b.fallMinVx,s.vx-b.fallVxDecay*n),s.x+=s.vx*n,Qe(i,s.x,a);const l=_s(),c=Ze(),h=Vs();if(s.ground=jt.ground,!s.grounded)s.vy-=b.gravity*n,s.y+=s.vy*n,s.y<=l&&(s.y=l,s.vy=c*s.vx,s.grounded=!0);else{const d=s.y+s.vy*n-.5*b.gravity*n*n;d>l+b.cliffDrop?(s.vy-=b.gravity*n,s.y=d,s.grounded=!1):(s.y=l,s.vy=c*s.vx)}s.gap=s.grounded?0:Math.max(0,s.y-l),$s(s.pitch,s.pitchV,h,12,n),s.pitch=as,s.pitchV=os,oe(s,t,!1,!1,o,s.ground,n,r),ae(s,t,e,0,n),t.prevGround=s.grounded?s.ground:"dirt",t.prevSlope=c,t.onBar=qt.bar,s.fall>=b.fallDuration&&(s.mode="ride",s.fall=0,s.pitch=h,s.pitchV=0,s.vx=Math.max(s.vx,b.recoverMinVx),s.safe=b.recoverSafe,s.air=0,s.y<=l+.05&&(s.y=l,s.vy=c*s.vx,s.grounded=!0,s.gap=0),r.back=!0)}function Oo(s,t,e,i,a,o,n,r,l,c){Qe(i,s.x,a);const h=Ze(),d=jt.ground;s.ground=d;const p=s.vx;if(n||r){let T=s.cooked?b.cookedTop:(r?b.turboTop:b.gasTop)*o.top;s.boost>0&&!s.cooked&&(T+=b.boostTopAdd),s.wheelie&&(T*=b.wheelieTopMul),d==="mud"?T*=b.mudTopMul:d==="rough"&&(T*=b.roughTopMul);let w=r&&!s.cooked?b.kTurbo:b.kGas;s.boost>0&&!s.cooked&&(w*=2);let z=p<=T?Math.min(b.maxAccel,o.pull*w*(T-p)):(d==="mud"||d==="rough"?b.kRoughDrag:b.kOverSpeed)*(T-p);z+=-26*h*b.slopeAccelFactor;let S=p+z*l;const F=T*b.downhillExcess;S>F&&(p<=F?S=F:S>p&&(S=p)),s.vx=S<0?0:S}else s.vx=Math.max(0,p+(-7-b.gravity*h*b.slopeAccelFactor)*l);s.x+=s.vx*l,Qe(i,s.x,a);const u=_s(),f=Ze(),m=Vs();s.ground=jt.ground,s.ground==="mud"&&t.prevGround!=="mud"&&s.vx>1&&(c.mud=!0);const g=s.vy-b.gravity*l,y=s.y+s.vy*l-.5*b.gravity*l*l,x=g-f*s.vx,v=u+t.touchOffset;if(y>v+b.takeoffGap&&x>b.takeoffSep||y>v+b.cliffDrop){s.grounded=!1,s.wheelie=!1,s.air=l,s.y=y,s.vy=g,e.lean<0&&s.vy>0&&(s.vy*=1+b.preloadVyBonus*Math.min(1,-e.lean)),s.pitchV=mt(s.pitchV,-1.2,b.takeoffPitchVMax),s.gap=Math.max(0,s.y-u),t.maxGap=s.gap,t.touchOffset=0,c.jumped=!0,oe(s,t,n,r,o.heat,s.ground,l,c),ae(s,t,e,0,l),t.prevGround="dirt",t.prevSlope=f,Je(s,t,c);return}t.touchOffset>0&&(t.touchOffset=Math.max(0,t.touchOffset-b.touchSettleSpeed*l)),s.y=u+t.touchOffset,s.vy=f*s.vx,s.air=0,s.gap=0,t.maxGap=0;const M=e.lean<0?m+b.wheelieTargetAdd:m;$s(s.pitch,s.pitchV,M,b.groundPitchOmega,l),s.pitch=as,s.pitchV=os,s.wheelie=s.pitch>m+b.wheelieThreshold;const A=mt(s.vx*(f-t.prevSlope)/l/35,-.3,.45);oe(s,t,n,r,o.heat,s.ground,l,c),ae(s,t,e,A,l),t.prevGround=s.ground,t.prevSlope=f,Je(s,t,c)}function Do(s,t,e,i,a,o,n,r,l,c){s.wheelie=!1,s.vx=Math.max(0,s.vx-b.airDrag*s.vx*l),s.vy-=b.gravity*l,s.x+=s.vx*l,s.y+=s.vy*l,s.air+=l;const h=e.lean!==0?-e.lean*b.airSpinAccel*o.spin:b.airAutoAlign*(Math.atan2(s.vy,Math.max(1,s.vx))*b.airAutoSlopeMul-s.pitch);s.pitchV=mt(s.pitchV+(h-b.airSpinDamp*s.pitchV)*l,-4.2,b.airPitchVMax),s.pitch+=s.pitchV*l;const d=s.pitch;s.pitch<b.pitchMin?(s.pitch=b.pitchMin,s.pitchV<0&&(s.pitchV=0)):s.pitch>b.pitchMax&&(s.pitch=b.pitchMax,s.pitchV>0&&(s.pitchV=0)),Qe(i,s.x,a);const p=_s(),u=Ze(),f=Vs();s.ground=jt.ground;const m=Math.sin(s.pitch),g=s.y-p,y=s.y+m*I-qt.y,x=s.y-m*I-ie.y;s.gap=Math.max(0,g),s.gap>t.maxGap&&(t.maxGap=s.gap);const v=(qt.y-ie.y)/(2*I),M=Math.max(0,(v*s.vx-s.vy)/Math.hypot(1,v)),A=s.vy<=u*s.vx+.05;if(g<=0||A&&(y<=0||x<=0)){jo(s,t,e,p,u,v,f,M,d,o.heat,l,c);return}oe(s,t,n,r,o.heat,s.ground,l,c),ae(s,t,e,0,l),t.prevGround="dirt",t.prevSlope=u,Je(s,t,c)}function jo(s,t,e,i,a,o,n,r,l,c,h,d){if(d.impact=r,o>0&&s.vx>0){const m=Math.max(0,(s.vx+o*s.vy)/(1+o*o));s.vx*=1-b.uphillLossSoften*mt(1-m/s.vx,0,1)}const p=Math.abs(l-n),u=Math.abs(l)>Math.PI*.5||p>Math.PI*.5,f=s.air<b.minAirForGrade||t.maxGap<b.minGapForGrade;if(Ro(s,t,r,s.pitch-n),u){s.safe>0?(s.vx*=b.roughSafeVxMul,d.landed="rough",Oe(s,t,e,i,a,c,h,d)):(Fs(s,t,d),oe(s,t,!1,!1,c,s.ground,h,d),ae(s,t,e,0,h));return}if(!f&&p<=b.perfectAngle){s.vx=Math.min(s.vx*b.perfectVxMul+b.perfectVxAdd,b.perfectVxMax),s.boost=b.boostTime,s.heat=Math.max(0,s.heat-b.heatPerfectDrop),s.cooked&&s.heat<=b.heatCookedEnd&&(s.cooked=!1,d.cooled=!0),s.perfects+=1,d.landed="perfect",Oe(s,t,e,i,a,c,h,d);return}if(p<=b.goodAngle||f){if(p>b.perfectAngle){const m=mt((p-b.perfectAngle)/(b.goodAngle-b.perfectAngle),0,1);s.vx*=Math.max(b.goodMinVxMul,1-(1-b.goodMinVxMul)*m)}d.landed="good",Oe(s,t,e,i,a,c,h,d);return}if(s.safe>0){s.vx*=b.roughSafeVxMul,d.landed="rough",Oe(s,t,e,i,a,c,h,d);return}Fs(s,t,d),oe(s,t,!1,!1,c,s.ground,h,d),ae(s,t,e,0,h)}function Oe(s,t,e,i,a,o,n,r){t.touchOffset=s.y>i?s.y-i:0,s.y=i+t.touchOffset,s.vy=a*s.vx,s.grounded=!0,s.air=0,s.gap=0,t.maxGap=0,s.ground==="mud"&&t.prevGround!=="mud"&&s.vx>1&&(r.mud=!0),oe(s,t,e.gas||e.turbo,e.turbo,o,s.ground,n,r),ae(s,t,e,0,n),t.prevGround=s.ground,t.prevSlope=a,Je(s,t,r)}function Je(s,t,e){if(!qt.bar){t.onBar=!1;return}if(!t.onBar&&(t.onBar=!0,!(!s.grounded&&s.gap>b.barClearGap))){if(s.grounded&&s.wheelie||s.safe>0){s.vx*=b.barSlowMul;return}Fs(s,t,e)}}function ea(s,t,e=Lo){const i=t.lane;if(t.grounded)return et(s,t.x+I,i,Nt),et(s,t.x-I,i,Rt),e.x=t.x,e.slope=(Nt.y-Rt.y)/(2*I),e.time=0,e;let a=t.x,o=t.y,n=t.vx,r=t.vy,l=0;et(s,a,i,Ge),et(s,a+I,i,Nt),et(s,a-I,i,Rt);let c=o-Math.max(Ge.y,.5*(Nt.y+Rt.y));for(let h=0;h<300;h++){const d=a,p=l;n=Math.max(0,n-b.airDrag*n*O),r-=b.gravity*O,a+=n*O,o+=r*O,l+=O,et(s,a,i,Ge),et(s,a+I,i,Nt),et(s,a-I,i,Rt);const u=o-Math.max(Ge.y,.5*(Nt.y+Rt.y));if(u<=0){const f=c>0&&c-u>1e-6?c/(c-u):1,m=d+(a-d)*f;return et(s,m+I,i,Nt),et(s,m-I,i,Rt),e.x=m,e.slope=(Nt.y-Rt.y)/(2*I),e.time=p+O*f,e}c=u}return e.x=a,e.slope=(Nt.y-Rt.y)/(2*I),e.time=l,e}const be=6,ui=144,qo=96,$o=48,sa=.25,fi=.15,_o=5,mi=.8,gi=.75,xi=1,bi=1.75,Vo=1.2,Uo=.35,Ho=1.5,Wo=.5,Xo=12,ve=[4,4,4,4,1.6,1.6],Ko=[2,1,0,3,1,2];function _t(s,t,e){return s<t?t:s>e?e:s}function Yo(s){let t=s>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,(t^t>>>16)>>>0}function Qo(s){let t=Yo(s);return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}class Ce{track;riders;phase;time=0;countdown;hasGrid;gridTicks;lightStage=0;memories;drivers;holeshotChances;sinceLaneChange;riderLap;bumpCooldown;prevX;justFinished;stepRes=Po();botCtrl={gas:!1,turbo:!1,lean:0,steer:0};coastCtrl={gas:!1,turbo:!1,lean:0,steer:0};pending=[];drained=[];prevPlayerGas=!1;holeshotArmed=!1;holeshotDone=!1;rng;constructor(t){this.track=Ao(t.def),this.hasGrid=t.grid!==!1;const e=t.rivals!==!1,i=t.seed!==void 0?(t.seed|0)>>>0:parseInt(is(t.def.pieces,t.def.laps),16)>>>0;this.rng=Qo(i);const a=e?be:1;this.riders=new Array(a),this.memories=new Array(a),this.drivers=new Array(a),this.holeshotChances=new Float64Array(a),this.sinceLaneChange=new Float64Array(a),this.riderLap=new Int32Array(a),this.bumpCooldown=new Float64Array(be*be),this.prevX=new Float64Array(a),this.justFinished=new Uint8Array(a);for(let o=0;o<a;o++){const n=o===0?t.bike:"250",r=Co(o,n,Ko[o],ve[o]);if(r.y=D(this.track,r.x,r.lane),this.riders[o]=r,this.memories[o]=Eo(),this.sinceLaneChange[o]=10,this.riderLap[o]=1,o===0)this.drivers[o]=null;else{const l=sn(t.def,o-1,this.rng),c=this.rng()*4294967295>>>0;this.drivers[o]=new Le(l,c),this.holeshotChances[o]=an(l)}}this.hasGrid?(this.phase="grid",this.gridTicks=ui,this.countdown=ui*O):(this.phase="race",this.gridTicks=0,this.countdown=0,this.holeshotDone=!0)}step(t){const e=t.gas||t.turbo,i=e&&!this.prevPlayerGas;if(this.phase==="grid"){this.stepGrid(t,e,i),this.prevPlayerGas=e;return}this.stepRace(t,i),this.prevPlayerGas=e}drain(){if(this.pending.length===0)return this.drained.length!==0&&(this.drained.length=0),this.drained;this.drained.length=0;for(let t=0;t<this.pending.length;t++)this.drained.push(this.pending[t]);return this.pending.length=0,this.drained}place(t){const e=this.riders,i=e.length;let a=null;for(let n=0;n<i;n++)if(e[n].id===t){a=e[n];break}if(!a)return i;let o=0;for(let n=0;n<i;n++){const r=e[n];r.id!==a.id&&(a.finished?r.finished&&(r.time<a.time||r.time===a.time&&r.id<a.id)&&(o+=1):(r.finished||r.x>a.x||r.x===a.x&&r.id<a.id)&&(o+=1))}return 1+o}get remaining(){if(this.riders[0].finished||this.riders.length<2)return 1/0;let t=0;for(let e=1;e<this.riders.length;e++){if(!this.riders[e].finished)return 1/0;t=Math.max(t,this.riders[e].time)}return Math.max(0,20-(this.time-t))}result(){const t=this.riders[0];if(!t||!t.finished)return null;const e=this.place(0),[i,a,o]=this.track.def.medals,n=t.time;let r="";n<=i?r="gold":n<=a?r="silver":n<=o&&(r="bronze");let l=0;return e===1&&n<=i?l=3:e<=3&&n<=a?l=2:(n<=o||e<=3)&&(l=1),{time:n,place:e,stars:l,medal:r,falls:t.falls,perfects:t.perfects}}stepGrid(t,e,i){const a=this.riders[0];if(a.gas=e,a.turbo=!1,this.lightStage===0&&(this.pushEvent("light",-1,ve[0],0,0,0,void 0,1),this.lightStage=1),!this.holeshotDone&&i&&this.countdown<=sa+1e-6&&(this.holeshotArmed=!0),this.gridTicks-=1,this.countdown=this.gridTicks>0?this.gridTicks*O:0,this.lightStage===1&&this.gridTicks<=qo?(this.pushEvent("light",-1,ve[0],0,0,0,void 0,2),this.lightStage=2):this.lightStage===2&&this.gridTicks<=$o&&(this.pushEvent("light",-1,ve[0],0,0,0,void 0,3),this.lightStage=3),this.gridTicks<=0){this.countdown=0,this.phase="race",this.pushEvent("go",-1,ve[0],0,0,1),this.holeshotArmed&&!this.holeshotDone&&(this.applyHoleshot(a),this.holeshotDone=!0);for(let o=1;o<this.riders.length;o++)this.rng()<this.holeshotChances[o]&&this.applyHoleshot(this.riders[o])}}stepRace(t,e){const i=this.time,a=i+O;this.time=a;const o=this.riders,n=o.length;this.hasGrid&&!this.holeshotDone&&(e&&i<=fi+1e-6?(this.applyHoleshot(o[0]),this.holeshotDone=!0):i>fi&&(this.holeshotDone=!0));const r=this.bumpCooldown;for(let p=0;p<n;p++)for(let u=p+1;u<n;u++){const f=p*be+u;r[f]>0&&(r[f]=r[f]>O?r[f]-O:0)}const l=this.track.total,c=this.track.lap,h=this.track.def.laps;let d=!1;for(let p=0;p<n;p++){const u=o[p];this.prevX[p]=u.x,this.justFinished[p]=0,this.sinceLaneChange[p]+=O;let f;if(p===0?u.finished?(this.coastCtrl.gas=u.vx<Xo,this.coastCtrl.turbo=!1,this.coastCtrl.lean=0,this.coastCtrl.steer=0,f=this.coastCtrl):f=t:(this.drivers[p].drive(u,this,this.botCtrl),f=this.botCtrl),Io(u,f,this.track,O,this.stepRes,this.memories[p]),this.stepRes.laneChanged&&(this.sinceLaneChange[p]=0),this.emitStepEvents(u,this.stepRes),!u.finished)if(u.x>=l){const m=u.x-this.prevX[p],g=m>1e-9?_t((l-this.prevX[p])/m,0,1):1;u.finished=!0,u.time=i+O*g,this.justFinished[p]=1,d=!0,p===0&&(this.phase="done")}else{const m=Math.floor(u.x/c)+1;m>this.riderLap[p]&&m<=h&&(this.riderLap[p]=m,this.pushEvent("lap",u.id,u.x,u.y,u.z,0,void 0,m))}}if(n>1&&this.resolveContacts(),d){for(let p=0;p<n;p++)if(this.justFinished[p]){const u=o[p];this.pushEvent("finish",u.id,u.x,u.y,u.z,1,void 0,this.place(u.id))}}}resolveContacts(){const t=this.riders,e=t.length;for(let i=0;i<e;i++){const a=t[i];if(!(a.finished||a.mode!=="ride"||a.safe>0))for(let o=i+1;o<e;o++){const n=t[o];if(a.mode!=="ride")break;if(n.finished||n.mode!=="ride"||n.safe>0)continue;const r=a.z-n.z;if(r>=gi||r<=-gi)continue;const l=a.y-n.y;if(l>=xi||l<=-xi)continue;let c,h;if(a.x>n.x)c=a,h=n;else if(n.x>a.x)c=n,h=a;else continue;const d=c.x-h.x;if(d<=0||d>=bi)continue;const p=h.vx-c.vx;if(this.sinceLaneChange[c.id]<Uo&&Math.abs(c.vz)>Vo&&((h.z-c.z)*c.vz>0||c.lane===h.lane)&&p>Ho){this.knockDown(h,p);continue}const f=c.vx*.98,m=bi-d;if(h.vx>f){const x=_t(.28+m*.55,.28,.9);h.vx+=(f-h.vx)*x}const g=m*.3;h.x-=g,c.x-h.x<.85&&(h.x=c.x-.85,h.vx>f&&(h.vx=f));const y=i*be+o;if(this.bumpCooldown[y]<=0){this.bumpCooldown[y]=Wo;const x=_t(Math.max(0,p)/14,.05,1);this.pushEvent("bump",h.id,.5*(c.x+h.x),.5*(c.y+h.y),.5*(c.z+h.z),x)}}}}knockDown(t,e){t.mode="fall",t.fall=0,t.falls+=1,t.wheelie=!1,t.boost=0,t.vx=Math.max(b.fallMinVx,t.vx*b.fallVxMul),t.vy=b.fallHopVy,t.grounded=!1,t.air=0,this.memories[t.id].touchOffset=0,this.pushEvent("fall",t.id,t.x,t.y,t.z,_t(e/14,.1,1))}applyHoleshot(t){t.vx+=_o,t.boost<mi&&(t.boost=mi),this.pushEvent("holeshot",t.id,t.x,t.y,t.z,1)}emitStepEvents(t,e){if(e.jumped){const i=t.vy>0?t.vy*t.vy/(2*b.gravity):0,a=t.gap+i;this.pushEvent("jump",t.id,t.x,t.y,t.z,_t(a/5,0,1))}if(e.landed!==""&&this.pushEvent("land",t.id,t.x,t.y,t.z,_t(e.impact/14,0,1),e.landed),e.fell){const i=e.impact>0?e.impact/14:t.vx/14;this.pushEvent("fall",t.id,t.x,t.y,t.z,_t(i,0,1))}e.back&&this.pushEvent("back",t.id,t.x,t.y,t.z,0),e.cooked&&this.pushEvent("cooked",t.id,t.x,t.y,t.z,1),e.cooled&&this.pushEvent("cooled",t.id,t.x,t.y,t.z,0),e.cool&&this.pushEvent("cool",t.id,t.x,t.y,t.z,1),e.mud&&this.pushEvent("mud",t.id,t.x,t.y,t.z,_t(t.vx/20,0,1)),e.laneChanged&&this.pushEvent("lane",t.id,t.x,t.y,t.z,0)}pushEvent(t,e,i,a,o,n,r,l){const c={kind:t,id:e,x:i,y:a,z:o,power:n};r!==void 0&&(c.landing=r),l!==void 0&&(c.n=l),this.pending.push(c)}}const Xt={gas:{turboUntil:0,turboAgain:0,pitchError:0,react:1,lanes:!1,lookAhead:0,wheelie:!1,pace:0},average:{turboUntil:82,turboAgain:40,pitchError:.22,react:.25,lanes:!0,lookAhead:18,wheelie:!1,pace:.44},good:{turboUntil:93,turboAgain:46,pitchError:.04,react:.05,lanes:!0,lookAhead:40,wheelie:!0,pace:1}},vi=.4,Zo=2.6,ia=180,Jo=Math.round(ia/O),ps={y:0,slope:0,ground:"dirt",bar:!1};function ts(s,t,e){return s<t?t:s>e?e:s}function De(s){return Math.round(s*10)/10}function tn(s){let t=s>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}class Le{skill;gasOnly;laneScores=new Float64Array(B);pred={x:0,slope:0,time:0};turboOn=!0;steerCooldown=0;airSteps=0;errPhase;errFreq;errPhase2;paceTimer;pacePeriod;turboReactTimer=0;wantTurboRaw=!0;constructor(t,e){this.skill=t,this.gasOnly=t.pace<=0&&!t.lanes&&!t.wheelie&&t.turboUntil<=0;const i=tn(e);this.errPhase=i()*Math.PI*2,this.errPhase2=i()*Math.PI*2,this.errFreq=.55+i()*.55,this.pacePeriod=2.2+i()*1.2,this.paceTimer=i()*this.pacePeriod}drive(t,e,i){if(this.gasOnly){i.gas=!0,i.turbo=!1,i.lean=0,i.steer=0;return}const a=this.skill;if(this.steerCooldown=this.steerCooldown>O?this.steerCooldown-O:0,this.errPhase+=O*this.errFreq,this.errPhase2+=O*this.errFreq*1.73,this.paceTimer+=O,this.paceTimer>=this.pacePeriod&&(this.paceTimer-=this.pacePeriod),i.gas=!0,i.steer=0,i.lean=0,t.mode!=="ride"){i.turbo=!1,this.airSteps=0;return}const o=a.lanes&&this.hasCoolSoon(t,e),n=o&&a.turboUntil>=88?Math.min(96,a.turboUntil+2.5):a.turboUntil,r=o?Math.min(n-4,a.turboAgain+22):a.turboAgain;this.wantTurboRaw?(t.heat>=n||t.cooked)&&(this.wantTurboRaw=!1,this.turboReactTimer=a.react):!t.cooked&&t.heat<=r&&(this.wantTurboRaw=!0,this.turboReactTimer=a.react*.5),this.turboReactTimer>0?this.turboReactTimer-=O:this.turboOn=this.wantTurboRaw;const l=a.pace>=.999||this.paceTimer<this.pacePeriod*a.pace,c=!t.grounded&&a.react<.15;if(i.turbo=this.turboOn&&l&&!t.cooked&&!c&&t.heat<98,!t.grounded){this.driveAir(t,e,i);return}this.airSteps=0,a.lanes&&this.driveGround(t,e,i)}driveAir(t,e,i){const a=this.skill;if(this.airSteps%3===0&&ea(e.track,t,this.pred),this.airSteps+=1,t.air<a.react){i.lean=0;return}const o=(.7*Math.sin(this.errPhase)+.3*Math.cos(this.errPhase2))*a.pitchError,n=Math.atan(this.pred.slope)+o,r=b.airSpinAccel*qs[t.bike].spin,l=t.pitchV,c=r+b.airSpinDamp*Math.abs(l)*.5,h=l*Math.abs(l)/(2*c)+l*.025,d=t.pitch+h,p=n-d;Math.abs(n-t.pitch)<.025&&Math.abs(l)<.35?i.lean=0:p>.03?i.lean=-1:p<-.03?i.lean=1:i.lean=0}driveGround(t,e,i){const a=this.skill,o=e.track,n=a.lookAhead;if(a.wheelie&&this.barImminent(t,o)&&(i.lean=-1),this.steerCooldown>0)return;const r=this.laneScores;for(let v=0;v<B;v++)r[v]=v===t.lane?4:-Math.abs(v-t.lane)*2.2;const l=o.lap,c=Math.floor(t.x/l)*l,h=t.x+n,d=o.segments,p=d.length;for(let v=0;v<2;v++){const M=c+v*l;if(M>=h)break;for(let A=0;A<p;A++){const T=d[A],w=M+T.start,z=M+T.end;if(z<=t.x-I)continue;if(w>=h)break;const S=xt[T.code],F=S.lanes;if(F===15)continue;let C=w,N=z;if(S.kind==="bar"?(C=w+S.length*.42,N=w+S.length*.58):S.kind==="mud"||S.kind==="rough"?(C=w+S.length*.08,N=w+S.length*.92):S.kind==="cool"&&(C=w+S.length*.1,N=w+S.length*.9),N<=t.x-I)continue;const _=1/(1+(C>t.x?C-t.x:0)*.08);for(let j=0;j<B;j++)if((F&1<<j)!==0)switch(S.kind){case"bar":r[j]-=130*_;break;case"mud":r[j]-=72*_;break;case"rough":r[j]-=38*_;break;case"cool":if(t.heat>25){const Q=.2+ts((.25-a.react)/.2,0,1)*.95;r[j]+=(t.heat-20)*Q*_}break;case"bridge":r[j]+=3*_;break}}}const u=e.riders;for(let v=0;v<u.length;v++){const M=u[v];if(M.id===t.id||M.mode!=="ride")continue;const A=M.x-t.x;if(A>0&&A<n*.8&&M.vx<t.vx+2.5){const T=65/(1+A*.15);r[M.lane]-=T}}let f=t.lane,m=r[t.lane];for(let v=0;v<B;v++)r[v]>m&&(m=r[v],f=v);if(f===t.lane)return;const g=f>t.lane?1:-1,y=t.lane+g;if(y<0||y>=B||(et(o,t.x,y,ps),ps.y>t.y+b.laneMaxStep)||t.y-ps.y>.7&&r[t.lane]>-80)return;const x=Mt(y);for(let v=0;v<u.length;v++){const M=u[v];if(!(M.id===t.id||M.mode!=="ride")&&(M.lane===y||Math.abs(M.z-x)<1.05)){const A=t.x-M.x;if(A>-1.8&&A<Zo)return}}i.steer=g,this.steerCooldown=Math.max(vi,vi+a.react*.6)}barImminent(t,e){const i=e.lap,a=Math.floor(t.x/i)*i,o=t.x+8,n=e.segments,r=1<<t.lane;for(let l=0;l<2;l++){const c=a+l*i;if(c>=o)break;for(let h=0;h<n.length;h++){const d=n[h],p=c+d.start;if(p>=o)break;const u=xt[d.code];if(u.kind!=="bar"||(u.lanes&r)===0)continue;const f=p+u.length*.42;if(p+u.length*.58>t.x+I-.3&&f-(t.x+I)<=6.5)return!0}}return!1}hasCoolSoon(t,e){const i=e.track,a=i.lap,o=Math.floor(t.x/a)*a,n=t.x+14,r=i.segments,l=1<<t.lane;for(let c=0;c<2;c++){const h=o+c*a;if(h>=n)break;for(let d=0;d<r.length;d++){const p=r[d],u=h+p.start;if(u>=n)break;const f=xt[p.code];if(f.kind!=="cool"||(f.lanes&l)===0)continue;if(u+f.length*.9>t.x)return!0}}return!1}}function en(s){switch(s.id){case"redrock":return 0;case"pine":return .25;case"lagoon":return .5;case"frost":return .75;case"floodlight":return 1;default:switch(s.place){case"canyon":return 0;case"forest":return .25;case"beach":return .5;case"snow":return .75;case"stadium":return 1}}}function sn(s,t,e){const i=en(s),a=(t-2)*.015,o=(e()-.5)*.07,n=ts(.03+i*.08+a+o,.01,.2),r=Xt.average,l=Xt.good,c=(h,d,p)=>h+(d-h)*p;return{turboUntil:c(r.turboUntil,l.turboUntil,n),turboAgain:c(r.turboAgain,l.turboAgain,n),pitchError:c(r.pitchError,l.pitchError,n),react:c(r.react,l.react,n),lanes:!0,lookAhead:c(19,30,n),wheelie:!0,pace:ts(c(r.pace,.72,n)+(e()-.5)*.03,r.pace,l.pace)}}function an(s){return .05+ts((s.pace-.44)/.35,0,1)*.15}function us(s,t,e){const i=new Ce({def:s,bike:t,seed:1,grid:!1,rivals:!1}),a=new Le(e,1),o={gas:!1,turbo:!1,lean:0,steer:0},n=i.riders[0];for(let r=0;r<Jo;r++)if(a.drive(n,i,o),i.step(o),n.finished)return n.time;return ia}function on(s,t="250"){const e=us(s,t,Xt.gas),i=us(s,t,Xt.average),a=us(s,t,Xt.good),o=a*1.05,n=e*1.03;let r=.5*(o+n);const l=i*1.02;l>r&&l<=e*.99&&(r=l),r>=e&&(r=Math.max(o,e*.99));const c=De(o);let h=De(r);const d=De(n);return h>=e&&(h=De(Math.max(c,e-.1))),{gas:e,average:i,good:a,medals:[c,h,d]}}const Kt=24,Us=3,nn=50,aa="TR1",rn=new Set(["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S"]),ln=new Set(["canyon","forest","beach","snow","stadium"]),cn=new Set(["E","F","H"]),hn=new Set(["I","J","O","P","Q"]),dn=new Set(["K","L","M","N","O","P","Q"]);function Hs(s){return typeof s=="string"&&rn.has(s)}function oa(s){return typeof s=="string"&&ln.has(s)}function pn(s){return s===1||s===2||s===3}function yi(s){const t=[];for(let e=0;e<s.length&&t.length<Kt;e++){const i=s[e];Hs(i)&&t.push(i)}return t}function na(s,t,e){let i=30;for(let l=0;l<e.length;l++)i+=xt[e[l]].length;const a=i*t,o=Math.max(5,Math.round(a/19)),n=Math.max(o+3,Math.round(a/15.5)),r=Math.max(n+4,Math.round(a/12));return{id:`custom-${is(e,t)}`,name:"Custom Track",place:s,laps:t,pieces:e.slice(),medals:[o,n,r]}}class un{pieces=[];laps=2;place="canyon";undoStack=[];redoStack=[];get canPlay(){return this.pieces.length>=Us&&this.pieces.length<=Kt}load(){const t=U.loadCustomLevels("turbo-ridge");if(this.undoStack.length=0,this.redoStack.length=0,!Array.isArray(t)||t.length===0){this.pieces=[],this.laps=2,this.place="canyon";return}const e=t[0];if(e!==null&&typeof e=="object"&&!Array.isArray(e)){const a=e;this.pieces=Array.isArray(a.pieces)?yi(a.pieces):[],this.laps=pn(a.laps)?a.laps:2,this.place=oa(a.place)?a.place:"canyon";return}const i=Array.isArray(e)?e:t;this.pieces=yi(i),this.laps=2,this.place="canyon"}save(){const t={v:1,pieces:this.pieces.slice(0,Kt),laps:this.laps,place:this.place};U.saveCustomLevels("turbo-ridge",[t])}insert(t,e){return!Hs(e)||this.pieces.length>=Kt||!Number.isInteger(t)||t<0||t>this.pieces.length?!1:(this.pushUndo(),this.pieces.splice(t,0,e),!0)}move(t,e){const i=this.pieces.length;if(!Number.isInteger(t)||!Number.isInteger(e)||t<0||t>=i||e<0||e>=i||t===e)return!1;this.pushUndo();const[a]=this.pieces.splice(t,1);return this.pieces.splice(e,0,a),!0}remove(t){return!Number.isInteger(t)||t<0||t>=this.pieces.length?!1:(this.pushUndo(),this.pieces.splice(t,1),!0)}undo(){return this.undoStack.length===0?!1:(this.redoStack.push(this.pieces.slice()),this.pieces=this.undoStack.pop(),!0)}redo(){return this.redoStack.length===0?!1:(this.undoStack.push(this.pieces.slice()),this.pieces=this.redoStack.pop(),!0)}clear(){this.pieces.length!==0&&(this.pushUndo(),this.pieces=[])}toDef(){return na(this.place,this.laps,this.pieces)}pushUndo(){this.undoStack.push(this.pieces.slice()),this.undoStack.length>nn&&this.undoStack.shift(),this.redoStack.length=0}}function fn(s){const t=[];let e=!1,i=!1,a=!1,o=!1,n=0,r=0;for(let l=0;l<s.length;l++){const c=s[l];if(c==="M"||c==="N"?n=0:(n+=1,n>=6&&(a=!0)),dn.has(c)?(r+=1,r>3&&(o=!0)):r=0,l>0){const h=s[l-1];(h==="I"&&c==="J"||h==="J"&&c==="I")&&(e=!0),cn.has(h)&&hn.has(c)&&(i=!0)}}return e&&t.push("Avoid placing I and J bars back to back; together they block all lanes."),i&&t.push("Leave landing room after jumps (E, F, H) instead of a bar or gap."),a&&t.push("Add a cooling strip (M or N) within every 6 pieces."),o&&t.length<3&&t.push("Break up stretches of more than 3 flat pieces with hills or jumps."),t}function mn(s){return`${aa}-${s.place}-${s.laps}-${s.pieces.join("")}`}function gn(s){if(typeof s!="string")return null;const t=s.trim().split("-");if(t.length!==4)return null;const[e,i,a,o]=t;if(e!==aa||!oa(i)||a!=="1"&&a!=="2"&&a!=="3"||o.length<Us||o.length>Kt)return null;const n=[];for(let l=0;l<o.length;l++){const c=o[l];if(!Hs(c))return null;n.push(c)}const r=Number(a);return na(i,r,n)}const Ws=2,Ke=20,wi=24,ra="tr2_index",tt=1/Ke,Jt=50,fs=1/Jt,Ns=100,xn=1/Ns,Gt=5,te=1,es=2,ye=1e-4;function la(s,t){return`tr2_${s}_${t}`}function Xs(s){return s==="125"||s==="250"||s==="450"}function bn(s,t,e){if(s===null||typeof s!="object"||Array.isArray(s))return!1;const i=s;if(i.v!==Ws||typeof i.hash!="string"||i.hash.length===0||i.hash!==t||!Xs(i.bike)||i.bike!==e||typeof i.time!="number"||!Number.isFinite(i.time)||i.time<=0||!Array.isArray(i.frames)||i.frames.length<Gt||i.frames.length%Gt!==0)return!1;const a=i.frames,o=a.length/Gt;if(o>=2&&i.time+.001<(o-2)*tt)return!1;for(let n=0;n<a.length;n++){const r=a[n];if(typeof r!="number"||!Number.isInteger(r)||n%Gt===4&&(r<0||r>3))return!1}return!0}function vn(){const s=U.loadGhost(ra);if(!Array.isArray(s))return[];const t=new Set,e=[];for(let i=0;i<s.length;i++){const a=s[i];typeof a=="string"&&a.length>0&&!t.has(a)&&(t.add(a),e.push(a))}return e}function ca(s){const t=vn(),e=t.indexOf(s);if(!(e===t.length-1&&e>=0&&t.length<=wi)){for(e>=0&&t.splice(e,1),t.push(s);t.length>wi;){const i=t.shift();U.saveGhost(i,null)}U.saveGhost(ra,t)}}function Ks(s,t){if(typeof s!="string"||s.length===0||!Xs(t))return null;const e=la(s,t),i=U.loadGhost(e);return bn(i,s,t)?(ca(e),i):null}class yn{frames=[];sampleCount=0;lastQX=0;lastQY=0;lastQZ=0;lastQP=0;hasPrev=!1;prevTime=0;prevX=0;prevY=0;prevZ=0;prevPitch=0;prevFlags=0;reset(){this.frames.length=0,this.sampleCount=0,this.lastQX=0,this.lastQY=0,this.lastQZ=0,this.lastQP=0,this.hasPrev=!1,this.prevTime=0,this.prevX=0,this.prevY=0,this.prevZ=0,this.prevPitch=0,this.prevFlags=0}record(t,e){if(!Number.isFinite(e)||e<0||this.hasPrev&&e<this.prevTime)return;const i=(t.mode==="fall"?te:0)|(t.turbo?es:0);this.sampleCount===0?this.pushSample(t.x,t.y,t.z,t.pitch,i):this.emitTicksUpTo(t,e,i,!0),this.hasPrev=!0,this.prevTime=e,this.prevX=t.x,this.prevY=t.y,this.prevZ=t.z,this.prevPitch=t.pitch,this.prevFlags=i}finish(t,e){if(!Number.isFinite(e)||e<0)return;const i=(t.mode==="fall"?te:0)|(t.turbo?es:0);if(this.sampleCount===0)this.pushSample(t.x,t.y,t.z,t.pitch,i);else{this.emitTicksUpTo(t,e,i,!1);const a=(this.sampleCount-1)*tt;e>a+ye?this.pushSample(t.x,t.y,t.z,t.pitch,i):this.replaceLastSample(t.x,t.y,t.z,t.pitch,i)}this.hasPrev=!0,this.prevTime=e,this.prevX=t.x,this.prevY=t.y,this.prevZ=t.z,this.prevPitch=t.pitch,this.prevFlags=i}toData(t,e,i){return{v:Ws,hash:t,bike:e,time:i,frames:this.frames.slice()}}saveIfBest(t,e,i){if(typeof t!="string"||t.length===0||!Xs(e)||!Number.isFinite(i)||i<=0||this.sampleCount===0||this.sampleCount>=2&&i+.001<(this.sampleCount-2)*tt)return!1;const a=Ks(t,e);if(a!==null&&i>=a.time)return!1;const o=la(t,e),n=this.toData(t,e,i);return U.saveGhost(o,n),ca(o),!0}emitTicksUpTo(t,e,i,a){const o=a?e+ye:e-ye,n=e-this.prevTime;for(;this.sampleCount*tt<=o;){const r=this.sampleCount*tt;if(this.hasPrev&&n>ye&&r<e-ye){const l=Math.max(0,Math.min(1,(r-this.prevTime)/n)),c=this.prevX+(t.x-this.prevX)*l,h=this.prevY+(t.y-this.prevY)*l,d=this.prevZ+(t.z-this.prevZ)*l,p=this.prevPitch+(t.pitch-this.prevPitch)*l,u=l<.5?this.prevFlags:i;this.pushSample(c,h,d,p,u)}else this.pushSample(t.x,t.y,t.z,t.pitch,i)}}pushSample(t,e,i,a,o){const n=Math.round(t*Jt),r=Math.round(e*Jt),l=Math.round(i*Jt),c=Math.round(a*Ns);this.sampleCount===0?this.frames.push(n,r,l,c,o):this.frames.push(n-this.lastQX,r-this.lastQY,l-this.lastQZ,c-this.lastQP,o),this.lastQX=n,this.lastQY=r,this.lastQZ=l,this.lastQP=c,this.sampleCount+=1}replaceLastSample(t,e,i,a,o){const n=this.frames.length-Gt,r=this.lastQX-this.frames[n],l=this.lastQY-this.frames[n+1],c=this.lastQZ-this.frames[n+2],h=this.lastQP-this.frames[n+3],d=Math.round(t*Jt),p=Math.round(e*Jt),u=Math.round(i*Jt),f=Math.round(a*Ns);this.frames[n]=d-r,this.frames[n+1]=p-l,this.frames[n+2]=u-c,this.frames[n+3]=f-h,this.frames[n+4]=o,this.lastQX=d,this.lastQY=p,this.lastQZ=u,this.lastQP=f}}class ha{valid;duration;count;xs;ys;zs;pitches;flags;monoX;timeCursor=0;xCursor=0;constructor(t){if(!t||t.v!==Ws||!Array.isArray(t.frames)||t.frames.length<Gt||t.frames.length%Gt!==0||!Number.isFinite(t.time)||t.time<0){this.valid=!1,this.duration=0,this.count=0,this.xs=new Float64Array(0),this.ys=new Float64Array(0),this.zs=new Float64Array(0),this.pitches=new Float64Array(0),this.flags=new Uint8Array(0),this.monoX=new Float64Array(0);return}const e=t.frames.length/Gt;this.count=e,this.xs=new Float64Array(e),this.ys=new Float64Array(e),this.zs=new Float64Array(e),this.pitches=new Float64Array(e),this.flags=new Uint8Array(e),this.monoX=new Float64Array(e);let i=0,a=0,o=0,n=0,r=-1/0;for(let c=0;c<e;c++){const h=c*Gt,d=t.frames[h],p=t.frames[h+1],u=t.frames[h+2],f=t.frames[h+3],m=t.frames[h+4];if(!Number.isFinite(d)||!Number.isFinite(p)||!Number.isFinite(u)||!Number.isFinite(f)||!Number.isFinite(m)){this.valid=!1,this.duration=0;return}i+=d,a+=p,o+=u,n+=f;const g=i*fs;this.xs[c]=g,this.ys[c]=a*fs,this.zs[c]=o*fs,this.pitches[c]=n*xn,this.flags[c]=m&3,g>r&&(r=g),this.monoX[c]=r}const l=e>=2?(e-2)*tt:0;this.duration=t.time>=l?t.time:l,this.valid=!0}at(t,e){if(!this.valid||!Number.isFinite(t))return!1;const i=this.count;if(i===1||t<=0)return this.timeCursor=0,this.writeSample(0,e),!0;if(t>=this.duration)return this.timeCursor=i-2,this.writeSample(i-1,e),!0;let a=this.timeCursor,o=a*tt,n=a===i-2?this.duration:(a+1)*tt;if(t<o||t>n){if(a+1<i-1){const f=a+1===i-2?this.duration:(a+2)*tt;t>=n&&t<=f?(a+=1,o=n,n=f):(a=Math.floor(t*Ke),a<0?a=0:a>i-2&&(a=i-2),o=a*tt,n=a===i-2?this.duration:(a+1)*tt)}else a=Math.floor(t*Ke),a<0?a=0:a>i-2&&(a=i-2),o=a*tt,n=a===i-2?this.duration:(a+1)*tt;this.timeCursor=a}const r=n-o,l=r>0?(t-o)/r:0,c=a+1;e.x=this.xs[a]+(this.xs[c]-this.xs[a])*l,e.y=this.ys[a]+(this.ys[c]-this.ys[a])*l,e.z=this.zs[a]+(this.zs[c]-this.zs[a])*l,e.pitch=this.pitches[a]+(this.pitches[c]-this.pitches[a])*l;const h=r>0?1/r:0;e.vx=(this.xs[c]-this.xs[a])*h,e.vy=(this.ys[c]-this.ys[a])*h,e.vz=(this.zs[c]-this.zs[a])*h;const d=l<.5?a:c,p=this.flags[d];let u=d;if(p&te)for(;u>0&&d-u<Ke&&this.flags[u-1]&te;)u--;return e.fall=p&te?Math.max(0,t-(u-.5)*tt):0,e.falling=(p&te)!==0,e.turbo=(p&es)!==0,!0}timeAt(t){if(!this.valid||!Number.isFinite(t))return 0;const e=this.count,i=this.monoX;if(e===1||t<=i[0])return this.xCursor=0,0;if(t>=i[e-1])return this.xCursor=e-2,this.duration;let a=this.xCursor;if((a<0||a>e-2)&&(a=0),!(t>i[a]&&t<=i[a+1]))if(a+1<=e-2&&t>i[a+1]&&t<=i[a+2])a+=1,this.xCursor=a;else{let c=1,h=e-1;for(;c<h;){const d=c+h>>>1;i[d]<t?c=d+1:h=d}a=c-1,this.xCursor=a}const o=a+1,n=i[o]-i[a],r=a*tt,l=o===e-1?this.duration:o*tt;return n<=0?r:r+(t-i[a])/n*(l-r)}writeSample(t,e){e.vx=e.vy=e.vz=e.fall=0,e.x=this.xs[t],e.y=this.ys[t],e.z=this.zs[t],e.pitch=this.pitches[t];const i=this.flags[t];e.falling=(i&te)!==0,e.turbo=(i&es)!==0}}const wn=24e3;class kn{constructor(t,e){this.ctx=t;const i=t.createBuffer(1,e.length,wn);i.getChannelData(0).set(e);const a=t.createBufferSource();a.buffer=i,a.loop=!0,this.out=t.createGain(),this.out.gain.value=0,a.connect(this.out).connect(t.destination),a.start()}out;level=0;volume(t){t!==this.level&&(this.level=t,this.out.gain.setTargetAtTime(t,this.ctx.currentTime,t?.04:.008))}}const je=[6,10,14,18,24];class Mn{wind=0;tyres=0;spool=0;release=0;pitch=0;reset(){this.wind=this.tyres=this.spool=this.release=this.pitch=0}step(t,e){const i=Math.min(1,t.vx/21),a=t.grounded?0:Math.min(1,t.gap/1.6),o=i*i*(.04+.16*a+Math.max(0,-t.vy)*a*.007);this.wind+=(o-this.wind)*(1-Math.exp(-e*14));const n=t.ground==="rough"?.26:t.ground==="mud"?.17:.082;this.tyres=t.grounded?i*n:0,this.pitch=t.ground==="mud"?340:780+i*1050;const r=t.turbo&&!t.cooked&&t.mode==="ride"&&!t.finished,l=this.spool;this.spool+=((r?1:0)-l)*(1-Math.exp(-e*(r?10:19))),this.release=Math.max(0,this.release*Math.exp(-e*10)+(l-this.spool)*.36)}}class Sn{gear=0;cut=0;rpm=0;load=0;hz=0;phase=0;reset(){this.gear=this.cut=this.rpm=this.load=this.phase=0}step(t,e){const i=t.gas&&!t.cooked&&t.mode!=="fall";if(this.phase+=e,this.cut=Math.max(0,this.cut-e),t.grounded){for(;this.gear<je.length-1&&t.vx>je[this.gear];)this.gear++,this.cut=.085;for(;this.gear>0&&t.vx<je[this.gear-1]-1.4;)this.gear--}const a=Math.sin(this.phase*12)+.6*Math.sin(this.phase*19),o=t.vx/je[this.gear];let n=i?.21+o*.79:o*.78;t.grounded||(n=i?1.04+.065*Math.sin(t.air*43)+.035*a:.13),t.vx<1&&i&&(n=.64+.18*a),(t.cooked||t.mode==="fall")&&(n=.12+a*.05),this.cut>0&&(n*=.64),this.rpm+=(Math.max(.08,n)-this.rpm)*(1-Math.exp(-e*(i?20:9)));const r=i?t.grounded?t.turbo?1:.8:.46:.08;this.load+=((this.cut?0:r)-this.load)*(1-Math.exp(-e*32));const l=t.bike==="125"?1.34:t.bike==="450"?.76:1;this.hz=(36+97*this.rpm+a*(2.2-this.load*1.9))*l}}function ms(s,t){const e=new Float32Array(33),i=new Float32Array(33),a=t==="125"?.12:t==="450"?.31:.21;for(let o=1;o<e.length;o++){const n=Math.exp(-o*a)*(o%2?.73:1);e[o]=n*Math.cos(.07*o*o),i[o]=n*Math.sin(.07*o*o)}return s.createPeriodicWave(e,i)}function zn(s,t,e){return Math.max(0,1-Math.hypot(s,t,e*.62)/13)**2}function An(s){return .86*Math.tanh(s/3.6)}class Tn{oscillator;gain;stereo;active=!1;constructor(t,e,i){this.oscillator=t.createOscillator(),this.oscillator.setPeriodicWave(i),this.gain=t.createGain(),this.gain.gain.value=0,this.stereo=t.createStereoPanner(),this.oscillator.connect(this.gain).connect(this.stereo).connect(e),this.oscillator.start()}update(t,e,i){const a=e?e.x-t.x:0,o=e&&e.mode==="ride"?zn(a,e.y-t.y,e.z-t.z):0;if(!o||!e){this.active&&this.gain.gain.setTargetAtTime(0,i,.024),this.active=!1;return}this.active=!0;const n=(t.vx-e.vx)*Math.tanh(a/1.8),r=(45+e.vx*3.7+e.id*4)*(1+n*.009);this.oscillator.frequency.setTargetAtTime(r,i,.026),this.stereo.pan.setTargetAtTime(An(a),i,.024),this.gain.gain.setTargetAtTime(o*(e.turbo?.128:e.gas?.092:.034),i,.025)}}class En{ctx=null;out;music;hiss;low;high;tone;engine;crowd;flame;wind;tyres;whistle;tread;road=new Mn;intake;alert;motor=new Sn;rivals=[];waves;bike;volume=0;backing=0;hot=!1;warning=0;active=!1;readVolumes(){const t=U.getSettings();this.volume=Math.max(0,Math.min(1,t.sfxVolume)),this.backing=Math.max(0,Math.min(1,t.musicVolume))}unlock(){if(this.readVolumes(),this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}if(!window.AudioContext)return;const t=this.ctx=new AudioContext;t.state==="suspended"&&t.resume(),this.out=t.createGain(),this.out.gain.value=0;const e=t.createWaveShaper(),i=new Float32Array(2049);for(let l=0;l<i.length;l++)i[l]=.55*Math.tanh((l/1024-1)/.55);e.curve=i,this.out.connect(e).connect(t.destination),this.hiss=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const a=this.hiss.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;this.waves={125:ms(t,"125"),250:ms(t,"250"),450:ms(t,"450")},this.engine=t.createGain(),this.engine.gain.value=0,this.tone=t.createBiquadFilter(),this.tone.frequency.value=450,this.tone.Q.value=.4,this.low=t.createOscillator(),this.high=t.createOscillator(),this.high.type="triangle";const o=t.createGain();o.gain.value=.29,this.low.connect(this.tone),this.high.connect(o).connect(this.tone),this.tone.connect(this.engine).connect(this.out),this.low.start(),this.high.start();for(let l=0;l<5;l++)this.rivals.push(new Tn(t,this.out,this.waves[l%2?"125":"450"]));this.crowd=this.loop(1060,2.1),this.whistle=t.createBiquadFilter(),this.tread=t.createBiquadFilter(),this.flame=this.loop(1e3,2.8,this.whistle),this.wind=this.loop(970,.54),this.tyres=this.loop(1100,.8,this.tread),this.intake=this.loop(470,1.3),this.alert=t.createGain(),this.alert.gain.value=0;const n=t.createOscillator();n.frequency.value=1140,n.connect(this.alert).connect(this.out),n.start();const r=new Worker(new URL(""+new URL("score.worker-BxfHrWNL.js",import.meta.url).href,import.meta.url),{type:"module"});r.onmessage=({data:l})=>{r.terminate(),this.readVolumes(),this.music=new kn(t,l)},r.onerror=()=>r.terminate()}loop(t,e,i){const a=this.ctx,o=a.createBufferSource();o.buffer=this.hiss,o.loop=!0;const n=i??a.createBiquadFilter();n.type="bandpass",n.frequency.value=t,n.Q.value=e;const r=a.createGain();return r.gain.value=0,o.connect(n).connect(r).connect(this.out),o.start(0,Math.random()),r}silence(){this.ctx&&(this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.007),this.music?.volume(0))}reset(){this.motor.reset(),this.road.reset(),this.warning=0,this.hot=!1,this.music?.volume(0)}frame(t,e,i,a,o){const n=this.ctx;if(!n)return;const r=n.currentTime,l=a||document.hidden||W.isMuted();this.out.gain.setTargetAtTime(l?0:this.volume*.81,r,.007),this.music?.volume(l||i?0:this.backing);const c=t[0];if(i||l){if(this.active){this.engine.gain.setTargetAtTime(0,r,.025),this.intake.gain.setTargetAtTime(0,r,.025),this.flame.gain.setTargetAtTime(0,r,.025),this.wind.gain.setTargetAtTime(0,r,.025),this.tyres.gain.setTargetAtTime(0,r,.025),this.alert.gain.setTargetAtTime(0,r,.008),this.crowd.gain.setTargetAtTime(0,r,.15);for(let u=0;u<this.rivals.length;u++)this.rivals[u].update(c,void 0,r);this.active=!1}return}this.active=!0,this.bike!==c.bike&&(this.bike=c.bike,this.low.setPeriodicWave(this.waves[c.bike]));const h=this.motor;h.step(c,o);const d=this.road;d.step(c,o),this.low.frequency.setTargetAtTime(h.hz,r,.012),this.high.frequency.setTargetAtTime(h.hz*.501,r,.014),this.tone.frequency.setTargetAtTime(270+h.rpm*490+h.load*830,r,.024),this.engine.gain.setTargetAtTime(c.mode==="fall"?.018:.085+.155*h.load,r,.018),this.intake.gain.setTargetAtTime(.025+h.load*.14,r,.03),this.tread.frequency.setTargetAtTime(d.pitch,r,.035),this.tyres.gain.setTargetAtTime(d.tyres,r,.018),this.wind.gain.setTargetAtTime(d.wind,r,.025),this.whistle.frequency.setTargetAtTime(920+1430*d.spool+1200*d.release,r,.021),this.flame.gain.setTargetAtTime(.158*d.spool+d.release,r,.018),this.crowd.gain.setTargetAtTime(.015+e*(.29+.055*Math.sin(r*13)),r,.12),(c.heat<72||c.cooked)&&(this.hot=!1),c.heat>82&&!c.cooked&&!this.hot&&(this.warning=.32,this.hot=!0),this.warning=c.cooked?0:Math.max(0,this.warning-o);const p=this.warning>.23||this.warning>.05&&this.warning<.14;this.alert.gain.setTargetAtTime(p?.11:0,r,.006);for(let u=0;u<this.rivals.length;u++)this.rivals[u].update(c,t[u+1],r)}beep(t,e,i,a,o="triangle",n=0){const r=this.ctx;if(!r)return;const l=r.currentTime+n,c=r.createOscillator(),h=r.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(a,l+.006),h.gain.exponentialRampToValueAtTime(8e-4,l+i),h.gain.linearRampToValueAtTime(0,l+i+.012),c.connect(h).connect(this.out),c.start(l),c.stop(l+i+.02)}puff(t,e,i,a=.8,o=t){const n=this.ctx;if(!n)return;const r=n.currentTime,l=n.createBufferSource();l.buffer=this.hiss;const c=n.createBiquadFilter();c.type="bandpass",c.Q.value=a,c.frequency.setValueAtTime(t,r),c.frequency.exponentialRampToValueAtTime(o,r+e);const h=n.createGain();h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(i,r+.004),h.gain.exponentialRampToValueAtTime(8e-4,r+e),h.gain.linearRampToValueAtTime(0,r+e+.012),l.connect(c).connect(h).connect(this.out),l.start(r,Math.random(),e+.05)}click(){this.unlock(),this.ctx&&!W.isMuted()&&!document.hidden&&(this.out.gain.setTargetAtTime(this.volume*.81,this.ctx.currentTime,.004),this.beep(520,760,.085,.25))}result(t){this.beep(t?523:294,t?659:220,.28,.22),this.beep(t?1047:196,t?1047:147,.52,.22,"triangle",.14)}on(t){if(t.kind==="light"){this.beep(392,390,.24,.31,"triangle");return}if(t.kind==="go"){this.beep(784,780,.55,.34,"square"),this.puff(700,.9,.25);return}if(t.id===0)switch(t.kind){case"jump":this.puff(990,.4,.35+t.power*.61,.52,3200),this.beep(180,570,.26,.09+t.power*.21,"sine");break;case"land":this.beep(130,42,.18,.35+t.power*.5,"sine"),this.puff(260,.2,.25+t.power*.35),t.landing==="rough"&&(this.puff(1800,.32,.53,.72,330),this.beep(135,56,.2,.37,"triangle",.085)),t.landing==="perfect"&&([659,880,1319].forEach((e,i)=>this.beep(e,e*1.01,.28,.22,"triangle",i*.055)),navigator.userActivation?.hasBeenActive&&W.vibrate(14));break;case"fall":this.beep(190,38,.4,.7,"sawtooth"),this.puff(1500,.5,.6,.6,180),this.beep(900,240,.16,.14,"square",.12),navigator.userActivation?.hasBeenActive&&W.vibrate([30,30,50]);break;case"back":this.beep(240,420,.13,.2);break;case"cool":this.puff(3600,.45,.4,.9,1800),this.beep(700,1500,.22,.16,"sine");break;case"cooked":this.beep(420,120,.5,.32,"sawtooth"),this.puff(2600,1.1,.4,.7,900);break;case"cooled":this.beep(440,880,.18,.22);break;case"mud":this.puff(640,.42,.62,.64,135),this.beep(95,225,.11,.26,"sine",.04),this.beep(130,280,.09,.14,"sine",.13);break;case"bump":this.beep(210,90,.1,.3+t.power*.3,"square");break;case"lane":this.puff(2450,.17,.32,.73,720);break;case"holeshot":[523,784,1047].forEach((e,i)=>this.beep(e,e,.2,.24,"square",i*.05));break;case"lap":[660,880].forEach((e,i)=>this.beep(e,e,.22,.24,"triangle",i*.1));break;case"finish":[523,659,784,1047,1319].forEach((e,i)=>this.beep(e,e,.34,.26,"triangle",i*.09));break}}}const q=[{id:"redrock",name:"Redrock Kickoff",place:"canyon",laps:2,pieces:["A","D","M","B","A","K","N","R","A","I","M","F","D","L","N","H","A"],medals:[31,33.5,36]},{id:"pine",name:"Pine Rhythm",place:"forest",laps:2,pieces:["B","G","M","R","A","J","F","N","C","K","R","E","M","D","G","B","N","H","A"],medals:[34,39.5,44.5]},{id:"lagoon",name:"Lagoon Mudway",place:"beach",laps:2,pieces:["A","K","M","L","I","B","N","O","F","K","J","M","C","P","L","N","Q","D","G","H","A"],medals:[35.5,40.5,46]},{id:"frost",name:"Frost Mine Bridges",place:"snow",laps:2,pieces:["F","M","S","R","N","O","H","D","M","S","Q","L","C","N","P","R","E","M","S","B","A"],medals:[43,48,53]},{id:"floodlight",name:"Floodlight Finale",place:"stadium",laps:2,pieces:["G","M","H","Q","R","N","I","S","F","M","K","C","J","G","N","L","H","A","M","R","Q","F","B"],medals:[45.5,50.5,55.5]}],Pn=`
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

/* HUD */
.tr-hud { position:absolute; inset:0; z-index:15; pointer-events:none; font-variant-numeric:tabular-nums; }
.tr-place { position:absolute; left:18px; top:56px; font-size:64px; line-height:1; }
.tr-place small { font-size:.42em; margin-left:.06em; }
.tr-place.is-up { animation:trPop .4s; }
.tr-lap { position:absolute; left:20px; top:122px; font-size:19px; }
.tr-clock { position:absolute; right:18px; top:58px; font-size:34px; line-height:1; text-align:right; }
.tr-gap { position:absolute; right:18px; top:98px; font-size:19px; text-align:right; }
.tr-gap.is-ahead { color:#8dff9a; } .tr-gap.is-behind { color:#ffb09c; }
.tr-map { position:absolute; left:50%; top:12px; width:min(46vw,520px); height:44px; transform:translateX(-50%); }
.tr-map canvas { width:100%; height:100%; display:block; }
.tr-dot { position:absolute; left:0; top:0; width:12px; height:12px; margin:-6px; border-radius:50%; border:2.5px solid var(--ink); will-change:transform; }
.tr-dot.is-me { width:18px; height:18px; margin:-9px; background:var(--hot); border-color:#fff; box-shadow:0 0 0 3px var(--ink); z-index:2; }
.tr-dot.is-ghost { background:rgba(255,255,255,.65); border-color:rgba(43,29,46,.6); }
.tr-heat { position:absolute; left:50%; bottom:20px; width:min(400px,58vw); height:30px; transform:translateX(-50%) skewX(-14deg); background:var(--paper); border:4px solid var(--ink); border-radius:10px; box-shadow:0 5px 0 rgba(43,29,46,.85); overflow:hidden; }
.tr-heat i { position:absolute; inset:3px; transform-origin:0 50%; border-radius:4px; background:linear-gradient(90deg,#1fc3c4 0,#7ed957 34%,#ffc52e 62%,#ff6a1a 80%,#e8224e 100%); clip-path:inset(0 100% 0 0); }
.tr-heat b { position:absolute; inset:0; background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 3px),rgba(43,29,46,.75) calc(10% - 3px) 10%); }
.tr-heat.is-hot { animation:trShake .12s infinite; border-color:#a80f2f; }
.tr-heat.is-cooked i { background:repeating-linear-gradient(115deg,#8f8794 0 12px,#6d6473 12px 24px); }
.tr-tilt { position:absolute; left:0; top:0; background:var(--sun); color:var(--ink); font:bold clamp(20px,3.4vh,28px)/1.25 system-ui; width:1.5em; text-align:center; border:3px solid var(--ink); border-radius:50%; box-shadow:0 2px 0 var(--ink); }
.tr-tilt.is-aligned { background:#8dff9a; }
.tr-guide { position:absolute; top:162px; left:18px; width:138px; height:46px; background:var(--paper); border:3px solid var(--ink); border-radius:10px; box-shadow:0 3px 0 var(--ink); transform-origin:top left; }
.tr-guide canvas { position:absolute; left:0; top:0; max-width:none; }
.tr-guide i { position:absolute; top:-2px; left:6px; width:14px; height:14px; background:var(--hot); border-radius:50%; border:2px solid white; box-shadow:0 0 0 2px var(--ink); }
.tr-guide b { position:absolute; top:46px; left:2px; font-size:16px; white-space:nowrap; }
.tr-guide { overflow:visible; } .tr-guide div { position:absolute; inset:0; overflow:hidden; border-radius:7px; }
.tr-launch, .tr-deadline { position:absolute; left:50%; top:38%; transform:translateX(-50%); font-size:clamp(17px,2vw,24px); white-space:nowrap; }
.tr-launch.is-ready { color:#8dff9a; }
.tr-deadline { top:18%; color:#ffd34d; }
.tr-heat-label { position:absolute; left:50%; bottom:56px; transform:translateX(-50%); font-size:17px; }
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
.tr-scale { position:relative; height:26px; margin:34px 4px 26px; border:3px solid var(--ink); border-radius:9px; background:linear-gradient(90deg,#ffc52e 0 25%,#cfd6e0 25% 50%,#d98a4a 50% 75%,#8f8794 75%); }
.tr-scale span { position:absolute; top:26px; font-size:12px; font-weight:900; transform:translateX(-50%); }
.tr-scale b { position:absolute; bottom:100%; transform:translateX(-50%); font-size:16px; font-weight:900; white-space:nowrap; } .tr-scale b::after { content:''; display:block; width:4px; height:20px; margin:0 auto -20px; background:var(--ink); }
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
  .tr-heat { bottom:14px; width:min(34vw,300px); height:24px; } .tr-heat-label { bottom:42px; font-size:14px; }
  .tr-place { font-size:46px; top:52px; left:14px; } .tr-lap { top:100px; left:16px; font-size:15px; }
  .tr-clock { font-size:25px; top:54px; right:14px; } .tr-gap { top:84px; right:14px; font-size:15px; }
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
  .tr-map { top:58px; width:calc(100% - 28px); height:34px; } .tr-place { top:102px; } .tr-lap { top:150px; } .tr-clock { top:104px; } .tr-gap { top:134px; }
  .r5-touch-deck { bottom:22px; } .tr-heat { bottom:172px; width:72vw; } .tr-heat-label { bottom:202px; }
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
`;function Cn(){const s=document.createElement("style");s.textContent=Pn,document.head.append(s)}function P(s,t="",e=""){const i=document.createElement(s);return t&&(i.className=t),e&&(i.innerHTML=e),i}function kt(s){const t=Math.round(s*100),e=Math.floor(t/6e3),i=t%6e3/100;return`${e}:${i<10?"0":""}${i.toFixed(2)}`}const ki=["canyon","forest","beach","snow","stadium"],Ln={mud:"#6e4327",cool:"#39c5dd",rough:"#b98b56",bar:"#e8335a"};function Mi(s){const t=xt[s],e=[];for(let o=0;o<=24;o++){const n=o/24;let r=0;for(;r<t.knots.length-2&&n>t.knots[r+1][0];)r+=1;const[l,c,h,d]=t.knots[r],[p,u,f]=t.knots[r+1],m=(p-l)*t.length,g=(n-l)/(p-l),y=d??h,x=c*(1+2*g)*(1-g)**2+y*m*g*(1-g)**2+u*g*g*(3-2*g)+f*m*g*g*(g-1);e.push(`${(4+n*60).toFixed(1)},${(41-x*5.4).toFixed(1)}`)}const i=Ln[t.kind];let a="";if(i)for(let o=0;o<4;o++)t.lanes&1<<o&&(a+=`<rect x="22" y="${15+o*6}" width="24" height="5" rx="2" fill="${i}"/>`);return`<svg viewBox="0 0 68 58"><polyline points="${e.join(" ")}" fill="none" stroke="#2b1d2e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${a}</svg><b>${s}</b><small>${t.label}</small>`}class Fn{constructor(t,e,i){this.track=e,this.calls=i;const a=P("div","tr-tools"),o=(n,r,l,c="")=>{const h=P("button",`tr-btn ${c}`,r);h.type="button",h.id=`tr-ed-${n}`,h.onclick=l,this.buttons[n]=h,a.append(h)};o("back","Menu",()=>this.calls.close()),o("undo","Undo",()=>{e.undo()&&this.after(-1)}),o("redo","Redo",()=>{e.redo()&&this.after(-1)}),o("delete","Remove",()=>{e.remove(this.selected)&&this.after(Math.min(this.selected,e.pieces.length-1))}),o("place","",()=>{e.place=ki[(ki.indexOf(e.place)+1)%5],this.after(this.selected)}),o("laps","",()=>{e.laps=e.laps%3+1,this.after(this.selected)}),o("share","Code",()=>this.share()),a.append(this.note),o("ride","Ride it!",()=>this.calls.ride(),"is-main");for(const n of ko)this.shelf.append(this.piece(n,-1));this.root.append(a,this.strip,this.shelf),t.append(this.root),window.addEventListener("pointermove",n=>this.drag(n)),window.addEventListener("pointerup",n=>this.drop(n,!1)),window.addEventListener("pointercancel",n=>this.drop(n,!0))}root=P("div","tr-build tr-hidden");strip=P("div","tr-strip");shelf=P("div","tr-shelf");note=P("output");slot=P("div","tr-slot");buttons={};held=null;selected=-1;show(t){this.root.classList.toggle("tr-hidden",!t),t&&(this.selected=-1,this.draw())}after(t){this.selected=t,this.track.save(),this.draw(),this.calls.changed(t)}share(){const t=mn({place:this.track.place,laps:this.track.laps,pieces:this.track.pieces}),e=window.prompt("Track code. Copy it to share, or paste another one here:",t);if(e===null||e.trim()===t)return;const i=gn(e);if(!i){this.note.textContent="That is not a valid track code.";return}this.track.clear(),this.track.pieces=i.pieces,this.track.laps=i.laps,this.track.place=i.place,this.after(-1)}piece(t,e){const i=P("button","tr-piece",Mi(t));return i.type="button",i.title=xt[t].label,i.dataset.piece=t,e>=0&&(i.dataset.index=String(e)),i.addEventListener("pointerdown",a=>{if(this.held||a.button>0)return;a.preventDefault();const o=P("div","tr-piece is-held tr-hidden",Mi(t));document.body.append(o),i.setPointerCapture(a.pointerId);const n=e<0?this.shelf:this.strip;this.held={code:t,from:e,ghost:o,x0:a.clientX,y0:a.clientY,moved:!1,scroll:null,left:n.scrollLeft,id:a.pointerId}}),i.addEventListener("click",a=>{a.detail===0&&this.tap(t,e)}),i}tap(t,e){if(e>=0){this.selected=this.selected===e?-1:e,this.draw(),this.selected>=0&&this.calls.changed(e);return}const i=this.selected>=0?this.selected+1:this.track.pieces.length;this.track.insert(i,t)?this.after(i):this.note.textContent=`A lap holds ${Kt} pieces at most.`}drag(t){const e=this.held;if(!e||t.pointerId!==e.id||!e.moved&&Math.hypot(t.clientX-e.x0,t.clientY-e.y0)<8)return;if(!e.moved&&t.pointerType==="touch"&&Math.abs(t.clientX-e.x0)>Math.abs(t.clientY-e.y0)*1.5){const o=e.from<0?this.shelf:this.strip;o.scrollWidth>o.clientWidth&&(e.scroll=o)}if(e.moved=!0,e.scroll){e.scroll.scrollLeft=e.left+e.x0-t.clientX;return}e.ghost.classList.remove("tr-hidden"),e.ghost.style.left=`${t.clientX-34}px`,e.ghost.style.top=`${t.clientY-40}px`;const i=this.target(t);if(i<0)this.slot.remove();else{const o=this.strip.querySelector(`[data-index="${i}"]`);o?o.before(this.slot):this.strip.append(this.slot)}const a=this.strip.getBoundingClientRect();t.clientX>a.right-40&&(this.strip.scrollLeft+=12),t.clientX<a.left+40&&(this.strip.scrollLeft-=12)}target(t){const e=this.strip.getBoundingClientRect();if(t.clientY<e.top-24||t.clientY>e.bottom+8)return-1;let i=0;return this.strip.querySelectorAll("[data-index]").forEach(a=>{const o=a.getBoundingClientRect();t.clientX>o.left+o.width/2&&(i=Number(a.dataset.index)+1)}),i}drop(t,e){const i=this.held;if(!i||t.pointerId!==i.id||(this.held=null,i.ghost.remove(),this.slot.remove(),e||i.scroll))return;if(!i.moved){this.tap(i.code,i.from);return}const a=this.target(t);if(i.from>=0){if(a<0){this.track.remove(i.from)&&this.after(-1);return}const o=a>i.from?a-1:a;this.track.move(i.from,o)&&this.after(o)}else a>=0&&(this.track.insert(a,i.code)?this.after(a):this.note.textContent=`A lap holds ${Kt} pieces at most.`)}draw(){const t=this.track,e=this.strip.scrollLeft;this.strip.replaceChildren(...t.pieces.map((a,o)=>{const n=this.piece(a,o);return n.classList.toggle("is-on",o===this.selected),n})),this.strip.scrollLeft=this.selected===t.pieces.length-1?9999:e,this.buttons.place.textContent=t.place,this.buttons.laps.textContent=`${t.laps} lap${t.laps>1?"s":""}`,this.buttons.delete.disabled=this.selected<0,this.buttons.ride.disabled=!t.canPlay;const i=Us-t.pieces.length;this.note.textContent=i>0?`Drag pieces onto the strip: ${i} more to go.`:fn(t.pieces)[0]??`${t.pieces.length} of ${Kt} pieces. Looks good!`}}const Nn={mud:"MUD",rough:"GRAVEL",bar:"BAR",cool:"COOL"},Rn={mud:"#874121",rough:"#bc8644",bar:"#ef3854",cool:"#029fcd"},Si=30,qe=4;function Bn(s){const t=[];for(let e=0;e<s.def.laps;++e)for(const i of s.segments){const{kind:a,lanes:o,length:n}=xt[i.code];if(a!=="bar"&&a!=="mud"&&a!=="rough"&&a!=="cool")continue;const r=n*(a==="bar"?.42:a==="cool"?.1:.08),l=e*s.lap-(a==="bar"?I:0);t.push({kind:a,lanes:o,start:i.start+r+l,end:i.end-r+l})}return t}class In{root=P("div","tr-guide");map=P("canvas");marker=P("i");label=P("b","tr-out");patches=[];index=0;constructor(){const t=P("div");t.append(this.map),this.root.append(t,this.marker,this.label)}start(t){this.index=0,this.root.hidden=!0,this.patches=Bn(t),this.map.width=Math.ceil((t.total+Si)*qe),this.map.height=40;const e=this.map.getContext("2d");e.fillStyle="#fff1d7",e.fillRect(0,0,this.map.width,40),e.fillStyle="#b69c86";for(let i=1;i<=3;++i)e.fillRect(0,i*10,this.map.width,1);for(const i of this.patches)for(let a=0;a<4;++a){if(!(i.lanes&1<<a))continue;const o=Math.round(i.start*qe),n=Math.round((i.end-i.start)*qe),r=a*10+1;if(e.fillStyle=Rn[i.kind],e.fillRect(o,r,n,9),e.fillStyle="#ffffff",i.kind==="bar"&&e.fillRect(o,r+3,n,3),i.kind==="cool")for(let l=o+3;l<o+n-4;l+=8)for(let c=0;c<7;++c)e.fillRect(l+3-Math.abs(c-3),r+1+c,3,1)}}frame(t,e){for(;this.index<this.patches.length&&this.patches[this.index].end<t.x;)this.index++;const i=this.patches[this.index];if(!e||!i||i.start-t.x>Si){this.root.hidden||(this.root.hidden=!0);return}this.root.hidden&&(this.root.hidden=!1),this.map.style.transform=`translateX(${(13-t.x*qe).toFixed(1)}px)`,this.marker.style.transform=`translateY(${((t.z-Mt(0))*10/K).toFixed(1)}px)`;const a=i.kind==="bar"&&i.lanes&1<<t.lane&&!t.wheelie&&t.grounded,o=a?"BAR · ↺":Nn[i.kind];o!==this.label.textContent&&(this.label.textContent=o,this.label.style.color=a?"#ff9985":i.kind==="cool"?"#8ff0ff":"#fff")}}const yt=()=>({x:0,y:0,z:0}),Rs=()=>({x:0,y:0,z:0,w:1}),gs=s=>({o:yt(),q:Rs(),s});function Zt(s,t,e){const{x:i,y:a,z:o,w:n}=s,r=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*r+i*h+a*c-o*l,e.y=n*l-i*c+a*h+o*r,e.z=n*c+i*l-a*r+o*h,e.w=n*h-i*r-a*l-o*c,e}function Tt(s,t,e,i,a){const o=2*(s.y*i-s.z*e),n=2*(s.z*t-s.x*i),r=2*(s.x*e-s.y*t);return a.x=t+s.w*o+s.y*r-s.z*n,a.y=e+s.w*n+s.z*o-s.x*r,a.z=i+s.w*r+s.x*n-s.y*o,a}function J(s,t,e,i,a){return Tt(s.q,t*s.s,e*s.s,i*s.s,a),a.x+=s.o.x,a.y+=s.o.y,a.z+=s.o.z,a}function xs(s,t,e,i){const a=Math.cos(s/2),o=-Math.sin(s/2),n=Math.cos(t/2),r=Math.sin(t/2),l=Math.cos(e/2),c=Math.sin(e/2),h=o*r,d=o*n,p=a*r,u=a*n;return i.x=u*c+h*l,i.y=d*l+p*c,i.z=p*l-d*c,i.w=u*l-h*c,i}function he(s,t){return t.x=0,t.y=0,t.z=Math.sin(s/2),t.w=Math.cos(s/2),t}function $e(s,t,e,i,a,o,n){let r=1/Math.hypot(s,t,e);const l=-s*r,c=-t*r,h=-e*r,d=i*l+a*c+o*h;let p=i-l*d,u=a-c*d,f=o-h*d;r=1/Math.max(1e-6,Math.hypot(p,u,f)),p*=r,u*=r,f*=r;const m=u*h-f*c,g=f*l-p*h,y=p*c-u*l,x=p+c+y;if(x>0){const v=Math.sqrt(x+1)*2;n.w=v/4,n.x=(h-g)/v,n.y=(m-f)/v,n.z=(u-l)/v}else if(p>c&&p>y){const v=Math.sqrt(1+p-c-y)*2;n.w=(h-g)/v,n.x=v/4,n.y=(l+u)/v,n.z=(m+f)/v}else if(c>y){const v=Math.sqrt(1+c-p-y)*2;n.w=(m-f)/v,n.x=(l+u)/v,n.y=v/4,n.z=(g+h)/v}else{const v=Math.sqrt(1+y-p-c)*2;n.w=(u-l)/v,n.x=(m+f)/v,n.y=(g+h)/v,n.z=v/4}return n}function zi(s,t,e,i,a,o,n,r){let l=t.x-s.x,c=t.y-s.y,h=t.z-s.z;const d=Math.max(1e-4,Math.hypot(l,c,h));l/=d,c/=d,h/=d;const p=Math.min(d,(e+i)*.998),u=(e*e-i*i+p*p)/(2*p),f=Math.sqrt(Math.max(0,e*e-u*u)),m=a*l+o*c+n*h;a-=l*m,o-=c*m,n-=h*m;const g=Math.max(1e-5,Math.hypot(a,o,n));return r.x=s.x+l*u+a/g*f,r.y=s.y+c*u+o/g*f,r.z=s.z+h*u+n/g*f,r}class ee{constructor(t,e){this.omega=t,this.damping=e}value=0;speed=0;step(t,e){const i=Math.ceil(e*90);for(let a=0;a<i;a++){const o=e/i;this.speed+=((t-this.value)*this.omega*this.omega-this.speed*2*this.damping*this.omega)*o,this.value+=this.speed*o}return this.value}set(t){this.value=t,this.speed=0}}function dt(s){const t=Math.max(0,Math.min(1,s));return t*t*(3-2*t)}function Gn(s,t,e,i){const a=dt(t/.44);s.pitch+=(i-s.pitch)*a,s.y+=(e-s.y)*a,s.front+=(b.suspRest-s.front)*a,s.rear+=(b.suspRest-s.rear)*a,s.gap*=1-a,s.vx*=1-a,s.vz*=1-a,s.vy*=1-a,s.pitchV*=1-a,s.wheelie=s.gas=s.turbo=!1,s.falling&&(s.fall+=t,s.falling=s.fall<b.fallDuration),a===1&&!s.falling&&(s.grounded=!0)}class On{bob=new ee(19,.51);nod=new ee(15,.7);rise=new ee(14,.75);heat=new ee(12,.85);tuck=new ee(21,.82);lastVy=0;clock=0;x=-5;y=29;fold=0;aim=0;glance=0;pump=0;rock=0;reset(){this.clock=this.lastVy=0,this.bob.set(0),this.nod.set(0),this.rise.set(0),this.heat.set(0),this.tuck.set(0)}land(t,e){this.bob.speed-=(t==="rough"?62:t==="good"?32:16)*(.5+e)}step(t,e,i,a,o){this.clock+=e;const n=this.clock+i*1.73,r=dt(1-t.vx/4),l=r*Math.sin(n*4.4),c=o>0?dt(1-o/.65):0,h=r*(t.gas?1:.28)*Math.sin(n*36),d=t.grounded||t.falling?0:dt(t.gap/1.1),p=!t.gas&&t.grounded&&t.vx>3;e>0&&(this.bob.speed-=Math.max(-5,Math.min(9,t.vy-this.lastVy))*3,this.lastVy=t.vy);const u=Math.max(-4,Math.min(2,this.bob.step(0,e))),f=this.rise.step(t.falling?0:Math.max(d,t.wheelie?.27:0,t.turbo?.35:0),e),m=this.nod.step(t.wheelie?-1:Math.max(-1,Math.min(1,-t.pitchV*.36)),e),g=this.tuck.step(t.cooked?-.6:t.turbo?1:t.gas?.36:p?-.35:c,e);this.rock=h*.45+c*1.1,this.pump=a*(.86+.14*Math.sin(9*n)),this.x=-5+m*2.25+g*.8+a*1.9;const y=29.6+3.6*f+.54*u+.44*l-.44*c+this.pump*2.4,x=this.x+1;this.y=Math.min(Math.max(28.7,y),12+Math.sqrt(20.85**2-x*x-2.6**2));const v=.46+g*.31+f*.13+m*.24-u*.055+l*.065+h*.04-this.pump*.59;this.fold=Math.max(.02,Math.min(.94,v));const M=36.5-this.y-10*Math.cos(this.fold),A=Math.sqrt(13.9**2-3**2-M*M);this.x=Math.max(this.x,8-10*Math.sin(this.fold)-A),this.aim=Math.max(-.55,Math.min(.55,-t.pitch*.55))-.11-m*.1+u*.045+l*.075+.1*this.pump-this.heat.step(t.cooked?.22:0,e),this.glance=r*(.1+.46*dt(Math.sin(3.4*n)))*(1-c)+t.vz*.028+this.pump*.35}}const it=.042,Dn=30,we=9.5,_e=17.5,Ai=6,ss=.3,Ti=7,jn=9,qn=12,da=[[1,1,1],[.42,.16,.78],[.22,.66,.12],[1,.62,.05],[.86,.07,.06],[.16,.56,.95]];function bs(s,t){return t.x=s.x,t.y=s.y,t.z=s.z,t.vx=s.vx,t.vy=s.vy,t.vz=s.vz,t.pitch=s.pitch,t.pitchV=s.pitchV,t.front=s.front,t.rear=s.rear,t.cooked=s.cooked,t.fall=s.fall,t.falling=s.mode==="fall",t.grounded=s.grounded,t.wheelie=s.wheelie,t.turbo=s.turbo&&!s.cooked,t.gas=s.gas,t.safe=s.safe,t.gap=s.gap,t}const vs=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,pitch:0,pitchV:0,front:ss,rear:ss,cooked:!1,fall:0,falling:!1,grounded:!0,wheelie:!1,turbo:!1,gas:!1,safe:0,gap:0,up:0});function $n(s,t,e,i){return i.x=G(s.x,t.x,e),i.y=G(s.y,t.y,e),i.z=G(s.z,t.z,e),i.vx=G(s.vx,t.vx,e),i.vy=G(s.vy,t.vy,e),i.vz=G(s.vz,t.vz,e),i.pitch=G(s.pitch,t.pitch,e),i.pitchV=G(s.pitchV,t.pitchV,e),i.front=G(s.front,t.front,e),i.rear=G(s.rear,t.rear,e),i.cooked=t.cooked,i.fall=t.falling&&s.falling?G(s.fall,t.fall,e):t.fall,i.falling=t.falling,i.grounded=t.grounded,i.wheelie=t.wheelie,i.turbo=t.turbo,i.gas=t.gas,i.safe=t.safe,i.gap=G(s.gap,t.gap,e),i}class _n{posture=new On;sway=new ee(13,.6);whip=new ee(6.5,.85);side=1;high=!1;style(t,e){const i=t.grounded||t.falling?0:Math.max(0,Math.min(1,(t.gap-1.2)/1.7));return i>0&&!this.high&&(this.side=-this.side),this.high=i>0,this.whip.step(i*this.side,e)}spin=0;flash=0;pipe=yt();bite=yt();helmet=yt();reset(){this.posture.reset(),this.sway.set(0),this.whip.set(0),this.high=!1,this.side=1,this.spin=0,this.flash=0}}class Vn{bodies=Array.from({length:7},()=>new _n);batches=[];heroBodies;ghostBodies;sets=[];ghost;pose={scale:it,open:0,flash:0,tint:null};bike=gs(it);chassis=gs(it);man=gs(it);qa=Rs();qb=Rs();v=yt();hip=yt();a=yt();b=yt();j=yt();front=yt();dir=yt();constructor(t,e,i,a,o){const n=(p,u,f=!0)=>{const m=new Cs(t,e.get(p),i,{cap:u,outline:a,shadow:f,order:2});return this.batches.push(m),m},r=n("bikes.wheel",14),l=n("bikes.swing",7,!1),c=n("bikes.fork",7,!1);this.heroBodies={125:n("bikes.body125",1),250:n("bikes.body250",1),450:n("bikes.body450",1)},this.sets.push({body:this.heroBodies[250],torso:n("hero.torso",1),head:n("hero.head",1),arm:n("hero.arm",2,!1),hand:n("hero.hand",2,!1),thigh:n("hero.thigh",2,!1),shin:n("hero.shin",2),wheel:r,swing:l,fork:c,tint:null});const h={torso:n("rivals.torso",5),arm:n("rivals.arm",10,!1),hand:n("rivals.hand",10,!1),thigh:n("rivals.thigh",10,!1),shin:n("rivals.shin",10)};for(let p=1;p<=5;p++)this.sets.push({body:n(`rivals.body${p}`,1),head:n(`rivals.head${p}`,1),...h,wheel:r,swing:l,fork:c,tint:da[p]});const d=(p,u)=>{const f=new Cs(t,e.get(p),o,{cap:u,shadow:!1,order:3});return this.batches.push(f),f};this.ghostBodies={125:d("bikes.body125",1),250:d("bikes.body250",1),450:d("bikes.body450",1)},this.ghost={body:this.ghostBodies[250],torso:d("hero.torso",1),head:d("hero.head",1),arm:d("hero.arm",2),hand:d("hero.hand",2),thigh:d("hero.thigh",2),shin:d("hero.shin",2),wheel:d("bikes.wheel",2),swing:d("bikes.swing",1),fork:d("bikes.fork",1),tint:null}}setBike(t){this.sets[0].body=this.heroBodies[t],this.ghost.body=this.ghostBodies[t]}reset(){for(const t of this.bodies)t.reset()}begin(){for(const t of this.batches)t.begin()}end(){for(const t of this.batches)t.end()}put(t,e,i){Tt(i,0,Dn*it,0,this.v),t.addTurned(e.x-this.v.x,e.y-this.v.y,e.z-this.v.z,i,this.pose)}draw(t,e,i,a=0,o=0,n=!1){const r=t===6?this.ghost:this.sets[t],l=this.bodies[t],c=this.pose;l.flash=Math.max(0,l.flash-i*7),c.flash=l.flash,c.recoil=t===0?1:-1,c.tint=null;const h=l.posture;h.step(e,i,t,a,o);const d=e.falling?Math.min(1,e.fall/b.fallDuration):0,p=d>0?dt(d/.8):0,u=d>0?Math.max(0,Math.sin(Math.min(1,d/.8)*Math.PI)):0,f=l.style(e,i),m=Math.atan2(e.vz,Math.max(6,e.vx))*.9+f*.55,g=l.sway.step(e.vz*.045,i)+u*.5+f*.42;if(xs(m,e.pitch+p*Math.PI*2,g,this.bike.q),this.bike.o.x=e.x,this.bike.o.y=e.y+e.up,this.bike.o.z=e.z,d>0){Tt(this.bike.q,0,15*it,0,this.v);const $=dt(d/.14)*(1-dt((d-.8)/.2));this.bike.o.x-=this.v.x*$,this.bike.o.y+=(15*it-this.v.y)*$+u*.94,this.bike.o.z-=this.v.z*$}const y=(e.front-ss)*Ai,x=(e.rear-ss)*Ai,v=(y-x)/(2*_e);Zt(this.bike.q,he(-v,this.qa),this.chassis.q),J(this.bike,0,-(y+x)/2-h.rock,0,this.chassis.o),i>0&&!n&&(l.spin-=(e.grounded||!e.gas?e.vx:Math.max(e.vx,24))*i/(we*it)),l.spin<-628.3185307&&(l.spin+=628.3185307);const M=J(this.bike,-_e,we,0,this.a);Zt(this.bike.q,he(l.spin,this.qa),this.qb),this.put(r.wheel,M,this.qb),Tt(this.bike.q,0,-we*it,0,this.v),l.bite.x=M.x+this.v.x,l.bite.y=M.y+this.v.y,l.bite.z=M.z+this.v.z;const A=J(this.bike,_e,we,0,this.b);Zt(this.bike.q,he(l.spin+1.3,this.qa),this.qb),this.put(r.wheel,A,this.qb),J(this.chassis,10,34,0,this.j),Tt(this.bike.q,1,0,0,this.front);const T=this.j.x-A.x,w=this.j.y-A.y,z=this.j.z-A.z,S=Math.asin((T*this.front.x+w*this.front.y+z*this.front.z)/Math.hypot(T,w,z));Zt(this.bike.q,he(-S,this.qa),this.qb),this.put(r.fork,A,this.qb);const F=-(y+x)/2-h.rock,C=-2+13*v,N=13+F+2*v;J(this.bike,C,N,0,this.j),Zt(this.bike.q,he(Math.atan2(N-we,C+_e),this.qa),this.qb),this.put(r.swing,this.j,this.qb),this.put(r.body,J(this.chassis,0,0,0,this.j),this.chassis.q),J(this.chassis,-23,24,5,l.pipe);const L=dt(d/.14)*(1-dt((d-.65)/.35)),_=G(h.x,-4,L),j=G(h.y,30,L),vt=G(h.fold,.83,L);if(this.man.q.x=this.chassis.q.x,this.man.q.y=this.chassis.q.y,this.man.q.z=this.chassis.q.z,this.man.q.w=this.chassis.q.w,this.man.o.x=this.chassis.o.x,this.man.o.y=this.chassis.o.y,this.man.o.z=this.chassis.o.z,L>0){const $=dt(d/.66)*-Math.PI*2;xs(m,e.pitch*(1-L)+$,g*(1-.6*L),this.man.q);const Z=Math.sin(Math.min(1,d/.86)*Math.PI)*1.78,ls=Math.sin(Math.min(1,d/.74)*Math.PI);J(this.chassis,_,j,0,this.hip),Tt(this.man.q,_*it,j*it,0,this.v),this.man.o.x=G(this.hip.x,e.x+Z,L)-this.v.x,this.man.o.y=G(this.hip.y,e.y+.84+ls*1.55,L)-this.v.y,this.man.o.z=G(this.hip.z,e.z+.68,L)-this.v.z}c.tint=r.tint;const Q=this.man;J(Q,_,j,0,this.hip),Zt(Q.q,he(-vt,this.qa),this.qb),this.put(r.torso,this.hip,this.qb);const Ft=_+Math.sin(vt)*10,ne=j+Math.cos(vt)*10,Qt=J(Q,_+Math.sin(vt)*12.5,j+Math.cos(vt)*12.5,0,this.a);c.tint=null,Zt(Q.q,xs(h.glance*(1-L),h.aim*(1-L),0,this.qa),this.qb),this.put(r.head,Qt,this.qb),l.helmet.x=Qt.x,l.helmet.y=Qt.y+.89,l.helmet.z=Qt.z,c.tint=r.tint,Tt(Q.q,1,0,0,this.front);for(let $=-1;$<=1;$+=2){const Z=$>0?dt(a):0,ls=h.pump*16-7;J(Q,Ft,ne,$*6,this.a);const za=G(G(8,Ft+7*$,L),Ft-9,Z),Aa=G(G(36.5,ne+8,L),ne+ls,Z);L>0||Z>0?J(Q,za,Aa,$*(G(9,11,Math.max(L,Z))+3*Z*(1-Z)),this.b):J(this.chassis,8,36.5,$*9,this.b),Tt(Q.q,-.5,.25-Z,$*.9,this.dir),zi(this.a,this.b,Ti*it,Ti*it,this.dir.x,this.dir.y,this.dir.z,this.j),this.put(r.arm,this.a,$e(this.j.x-this.a.x,this.j.y-this.a.y,this.j.z-this.a.z,this.front.x,this.front.y,this.front.z,this.qa)),Tt(Q.q,.2,1,0,this.dir),this.put(r.hand,this.j,$e(this.b.x-this.j.x,this.b.y-this.j.y,this.b.z-this.j.z,this.dir.x,this.dir.y,this.dir.z,this.qa)),J(Q,_,j-1,$*3.4,this.a),L>0?J(Q,G(-1,_+4-4*$,L),G(11,j-17,L),$*G(6,8,L),this.b):J(this.chassis,-1,11,$*6,this.b),Tt(Q.q,1,.35,$*.62,this.dir),zi(this.a,this.b,jn*it,qn*it,this.dir.x,this.dir.y,this.dir.z,this.j),this.put(r.thigh,this.a,$e(this.j.x-this.a.x,this.j.y-this.a.y,this.j.z-this.a.z,this.front.x,this.front.y,this.front.z,this.qa)),this.put(r.shin,this.j,$e(this.b.x-this.j.x,this.b.y-this.j.y,this.b.z-this.j.z,this.front.x,this.front.y,this.front.z,this.qa))}}}const G=(s,t,e)=>s+(t-s)*e;function Un(){return Ji({transparent:!0,depthWrite:!0,fragmentShader:`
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
      }`})}function Hn(s,t,e,i){const a=s+t*Math.min(i,.1)-Math.atan(e);return Math.abs(a)<=b.perfectAngle?"✓":a>0?"↻":"↺"}class Wn{aim={x:0,slope:0,time:0};cue="";x=0;z=0;alpha=0;update(t,e,i,a){if(this.alpha=0,!a||e.grounded||e.mode==="fall"||e.finished){this.cue="";return}if(!this.cue&&i.gap<=.75)return;const o=ea(t,e,this.aim);if(e.air+o.time<=.48||o.x>=t.total){this.cue="";return}this.cue=Hn(i.pitch,i.pitchV,o.slope,o.time),this.x=o.x,this.z=Mt(e.lane),this.alpha=Math.max(0,Math.min(1,(o.time-.09)*9,(i.gap-.3)*2))}}const Xn=["","st","nd","rd","th","th","th"],Ei=5;class Kn{root=P("div","tr-hud tr-hidden");placeEl=P("div","tr-place tr-out");lapEl=P("div","tr-lap tr-out");clockEl=P("div","tr-clock tr-out");gapEl=P("div","tr-gap tr-out");map=P("div","tr-map");line=P("canvas");dots=[];heat=P("div","tr-heat","<i></i><b></b>");fill=this.heat.querySelector("i");heatLabel=P("div","tr-heat-label tr-out");tilt=P("div","tr-tilt");guide=new In;launch=P("div","tr-launch tr-out");deadline=P("div","tr-deadline tr-out");big=P("div","tr-big tr-out");lapTime=P("small","tr-out");hint=P("div","tr-hint");arrow=P("div","tr-arrow");crowded=0;pops=[];nextPop=0;spot={x:0,y:0};track=null;place=0;shownLap=0;shownClock="";shownGap="";shownHeat=-1;mapWide=0;profile=new Float32Array(0);tick=0;constructor(t){this.map.append(this.line),this.root.append(this.guide.root);for(let e=5;e>=-1;e--){const i=P("div",`tr-dot${e===0?" is-me":e<0?" is-ghost":""}`);e>0&&(i.style.background=`rgb(${da[e].map(a=>Math.round(255*Math.min(1,Math.pow(a,1/2.2)))).join(",")})`),this.dots[e<0?6:e]=i,this.map.append(i)}this.root.append(this.map,this.placeEl,this.lapEl,this.clockEl,this.gapEl,this.heat,this.heatLabel,this.hint,this.arrow,this.launch,this.deadline,this.tilt);for(let e=0;e<Ei;e++){const i=P("div","tr-pop tr-out");this.pops.push({el:i,x:0,y:0,z:0,age:9,life:1}),this.root.append(i)}this.root.append(this.big),t.append(this.root),new ResizeObserver(()=>this.draw()).observe(this.map)}show(t){this.root.classList.toggle("tr-hidden",!t)}start(t,e){this.track=t,this.tilt.hidden=!0,this.guide.start(t),this.crowded=0,this.place=this.shownLap=0,this.shownClock=this.shownGap="",this.shownHeat=-1,this.gapEl.textContent="",this.hint.textContent=e,this.hint.style.opacity=e?"1":"0",this.big.classList.remove("is-on");for(const i of this.pops)i.age=9,i.el.style.opacity="0";this.draw()}draw(){const t=this.track,e=this.map.clientWidth,i=this.map.clientHeight;if(!t||!e)return;this.mapWide=e;const a=this.line,o=Math.min(2,devicePixelRatio);a.width=e*o,a.height=i*o,this.profile=new Float32Array(Math.ceil(e)+1);const n=a.getContext("2d");n.scale(o,o),n.beginPath();for(let r=0;r<this.profile.length;r++){const l=r/e*t.lap,c=Math.max(D(t,l,1),D(t,l,3));this.profile[r]=i-9-c*(i-18)*.21,n.lineTo(r,this.profile[r])}n.lineJoin=n.lineCap="round",n.strokeStyle="#2b1d2e",n.lineWidth=10,n.stroke(),n.strokeStyle="#fff4df",n.lineWidth=4.5,n.stroke()}dot(t,e,i){const a=this.dots[t];if(!i){a.style.opacity!=="0"&&(a.style.opacity="0");return}const o=this.track.lap,n=e>=this.track.total?this.mapWide:(e%o+o)%o/o*this.mapWide;a.style.opacity="1",a.style.transform=`translate(${n.toFixed(1)}px,${(this.profile[Math.round(n)]??0).toFixed(1)}px)`}frame(t,e,i,a,o){const n=t.riders[0];this.guide.frame(n,t.phase==="race");const r=t.place(0),l=t.phase==="grid"&&t.countdown<=sa,c=t.phase!=="grid"?"":l?"GAS!":"Gas on green for a boost";this.launch.textContent!==c&&(this.launch.textContent=c,this.launch.classList.toggle("is-ready",l));const h=Math.ceil(t.remaining),d=h<=20?`FINISH IN ${h}s`:"";if(this.deadline.textContent!==d&&(this.deadline.textContent=d),r!==this.place){const x=r<this.place;this.place=r,this.placeEl.innerHTML=`${r}<small>${Xn[r]}</small>`,this.placeEl.style.color=r===1?"#ffd34d":"#fff",this.placeEl.classList.remove("is-up"),x&&(this.placeEl.offsetWidth,this.placeEl.classList.add("is-up"))}const p=t.track.def.laps,u=Math.max(1,Math.min(p,Math.floor(n.x/t.track.lap)+1));if(u!==this.shownLap&&(this.shownLap=u,this.lapEl.textContent=`LAP ${u}/${p}`),this.tick+=1,this.tick%3===0||t.phase==="done"){const x=kt(n.finished?n.time:t.time);x!==this.shownClock&&(this.shownClock=x,this.clockEl.textContent=x);const v=Number.isNaN(o)?"":`${o<=0?"−":"+"}${Math.abs(o).toFixed(2)}`;v!==this.shownGap&&(this.shownGap=v,this.gapEl.textContent=v&&`GHOST ${v}`,this.gapEl.classList.toggle("is-ahead",o<=0),this.gapEl.classList.toggle("is-behind",o>0))}const f=Math.round(n.heat*4)/4;if(f!==this.shownHeat){this.shownHeat=f,this.fill.style.clipPath=`inset(0 ${100-f}% 0 0)`,this.heat.classList.toggle("is-hot",n.cooked||f>82),this.heat.classList.toggle("is-cooked",n.cooked);const x=n.cooked?"COOLING DOWN":f>82?"EASE OFF TURBO":"HEAT";this.heatLabel.textContent!==x&&(this.heatLabel.textContent=x)}for(let x=0;x<t.riders.length;x++)this.dot(x,t.riders[x].x,!0);this.dot(6,a,!Number.isNaN(a)),t.phase!=="grid"&&t.time>4&&this.hint.style.opacity!=="0"&&(this.hint.style.opacity="0");let m=t.phase==="grid"||t.time<2.5;for(let x=1;x<t.riders.length;x++)Math.abs(t.riders[x].x-n.x)<2.2&&Math.abs(t.riders[x].y-n.y)<3&&(m=!0);this.crowded=Math.max(0,Math.min(1,this.crowded+(m?6:-2.5)*i)),this.arrow.style.opacity=this.crowded.toFixed(2),this.crowded>0&&(e.playerMarker(this.spot),this.arrow.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px)`);const g=e.hero,y=e.landing.cue;this.tilt.hidden===!!y&&(this.tilt.hidden=!y),y&&(this.tilt.textContent!==y&&(this.tilt.textContent=y,this.tilt.classList.toggle("is-aligned",y==="✓")),e.screen(g.x+2.1,g.y+1.45,g.z,this.spot),this.tilt.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px) translate(-50%,-50%)`);for(const x of this.pops){if(x.age>=x.life)continue;x.age+=i;const v=Math.min(1,x.age/x.life);e.screen(x.x+(g.x-x.x)*.82,Math.max(x.y,g.y+g.up)+3.7+v*1.6,x.z,this.spot);const M=v<.14?.5+v*5:1.2-Math.min(.2,(v-.14)*1.4);x.el.style.transform=`translate(${this.spot.x.toFixed(1)}px,${this.spot.y.toFixed(1)}px) translate(-50%,-50%) scale(${M.toFixed(3)}) rotate(-5deg)`,x.el.style.opacity=v>.7?((1-v)/.3).toFixed(2):"1"}}pop(t,e,i,a,o,n=.95){const r=this.pops[this.nextPop++%Ei];r.el.textContent=t,r.el.style.color=e,r.x=i,r.y=a,r.z=o,r.age=0,r.life=n}split(t,e,i){this.shout(i?"LAST LAP!":`LAP ${t+1}`),this.lapTime.textContent=`LAP ${t}  ·  ${kt(e)}`,this.big.append(this.lapTime)}shout(t,e="#fff"){this.big.textContent=t,this.big.style.color=e,this.big.classList.remove("is-on"),this.big.offsetWidth,this.big.classList.add("is-on")}}function pa(s,t){const[e,i,a]=s.medals;return t===0?`★ Top 3 or ${kt(a)}`:t===1?`★★ Top 3 in ${kt(i)}`:`★★★ Win in ${kt(e)}`}function Pi(s){return Math.abs(s)<.005?"Even":`${s<0?"−":"+"}${Math.abs(s).toFixed(2)}`}class Yn{laps=new Float64Array(3);delta=new Float64Array(3);count=0;last=0;reference=0;reset(){this.count=this.last=this.reference=0}cross(t,e,i,a,o,n){const r=n?a:a-O*Math.max(0,Math.min(1,(i-t)/Math.max(1e-8,i-e))),l=n?o.duration:o.timeAt(t);this.laps[this.count]=r-this.last,this.delta[this.count]=o.valid?this.laps[this.count]-(l-this.reference):NaN,this.last=r,this.reference=l,this.count++}}const Qn={125:"Light · quick to turn",250:"All-rounder",450:"Fast · heats up"},Ci=["","1st","2nd","3rd","4th","5th","6th"];class Zn{root=P("div","tr-menu tr-hidden");cards=[];bikes=new Map;goal=P("div","tr-goal tr-out");constructor(t,e){const i=P("h1","tr-logo tr-out","<span>Turbo</span><span>Ridge</span>"),a=P("div"),o=P("div","tr-tracks");q.forEach((c,h)=>{const d=P("button","tr-track");d.type="button",d.dataset.track=String(h),d.style.backgroundImage=`url(../art/turbo-ridge/card-${c.place}.jpg)`,d.onclick=()=>e.look(h),d.ondblclick=()=>e.race(),this.cards.push(d),o.append(d)});const n=P("div","tr-row");for(const c of Object.keys(qs)){const h=P("button","tr-bike",`<b>${c}</b><small>${Qn[c]}</small>`);h.type="button",h.dataset.bike=c,h.onclick=()=>e.bike(c),this.bikes.set(c,h),n.append(h)}const r=P("button","tr-btn","Build a track");r.type="button",r.id="tr-build",r.onclick=()=>e.build();const l=P("button","tr-btn is-main","Race!");l.type="button",l.id="tr-race",l.onclick=()=>e.race(),n.append(r,l),a.append(this.goal,o,n),this.root.append(i,a),t.append(this.root)}show(t){this.root.classList.toggle("tr-hidden",!t)}update(t,e){const i=U.getProgress("turbo-ridge");let a=0;this.cards.forEach((r,l)=>{const c=i.starsByStage[l]??0;a+=c;const h=i.bestTimesMs[l];r.innerHTML=`<em class="tr-out" style="color:#ffd34d">${"★".repeat(c)}</em><u class="tr-out">${h?kt(h/1e3):""}</u><b class="tr-out">${q[l].name}</b>`,r.classList.toggle("is-on",l===t)});const o=i.starsByStage[t]??0,n=o===3?"Race for a new best":pa(q[t],o);this.goal.innerHTML=`<span>★ ${a}/${q.length*3}</span> ${n}`;for(const[r,l]of this.bikes)l.classList.toggle("is-on",r===e)}}class Jn{constructor(t,e){this.calls=e,t.append(this.root)}root=P("div","tr-end tr-hidden");get open(){return!this.root.classList.contains("tr-hidden")}hide(){this.root.classList.add("tr-hidden")}show(t){const[e,i,a]=t.def.medals,o=t.stars===0,n=t.late?"Out of time":o?"Not this time":t.place===1?"Winner!":`${Ci[t.place]} place`,r=t.late?97:t.time<=e?25-Math.min(20,(e-t.time)*6):t.time<=i?25+(t.time-e)/(i-e)*25:t.time<=a?50+(t.time-i)/(a-i)*25:Math.min(95,75+(t.time-a)*2),l=t.stars<3?pa(t.def,t.stars):t.record?"Race your new ghost!":"Beat your ghost!";let c="";for(let f=0;f<t.splits.count;++f){const m=t.splits.delta[f],g=Number.isNaN(m)?"":`<em class="${m<=0?"ahead":""}">${Pi(m)}</em>`;c+=`<div>Lap ${f+1} <b>${kt(t.splits.laps[f])}</b> ${g}</div>`}const h=P("div","tr-card",`
      <div class="tr-event">${t.def.name} · ${t.bike}</div>
      <h2>${n}</h2>
      <div class="tr-stars">${[0,1,2].map(f=>`<i class="${f<t.stars?"is-on":""}" style="animation-delay:${.25+f*.22}s">★</i>`).join("")}</div>
      <div class="tr-scale"><b style="left:${r.toFixed(1)}%">${t.late?"—":kt(t.time)}</b>
        <span style="left:25%">${kt(e)}</span><span style="left:50%">${kt(i)}</span><span style="left:75%">${kt(a)}</span></div>
      <div class="tr-facts">
        <div><b>${Ci[t.place]}</b>place</div><div><b>${t.perfects}</b>perfect landings</div><div><b>${t.falls}</b>crashes</div>
        <div><b>${Number.isNaN(t.delta)?t.record?"NEW":"—":Pi(t.delta)}</b>${t.record?"bike best":"vs ghost"}</div>
      </div>
      <div class="tr-splits">${c}</div>
      <p>${l}</p>
      <div class="tr-ends"></div>`),d=h.querySelector(".tr-ends"),p=(f,m,g,y)=>{const x=P("button",`tr-btn${g?" is-main":""}`,m);x.type="button",x.id=f,x.onclick=()=>{this.hide(),y()},d.append(x),g&&setTimeout(()=>x.focus({preventScroll:!0}),500)},u=t.next&&!o;u&&p("tr-next","Next track",!0,()=>this.calls.next()),p("tr-retry",o?"Try again":"Race again",!u,()=>this.calls.retry()),p("tr-menu","Menu",!1,()=>this.calls.menu()),this.root.replaceChildren(h),this.root.classList.remove("tr-hidden")}}const tr=.36,er=.2,ua=30,sr=Math.tan(ua*Math.PI/360);function ke(s,t,e,i){return t+(s-t)*Math.exp(-e*i)}class ir{camera=new La(ua,1,4,160);tall=18;wide=32;x=0;y=0;horizon=0;raise=0;preview=!1;close=0;portraitResult=!1;aspect=16/9;lead=5;ground=0;lift=0;zoom=1;shake=0;clock=0;probe=new Ht;resize(t,e){this.aspect=t/Math.max(1,e),this.portraitResult=t<=900&&e>=680&&t<e,this.camera.aspect=this.aspect}bump(t){this.shake=Math.min(1,Math.max(this.shake,t))}snap(t,e){this.lead=5,this.ground=e,this.lift=0,this.zoom=1,this.shake=0,this.close=0,this.update(t,e,0,0,0,0)}update(t,e,i,a,o,n,r=0,l=!1){const c=Math.max(0,i-e),h=Math.min(1,this.aspect/1.6),d=this.aspect>1.15,p=d?14.35:15.2/this.aspect;this.zoom=ke(this.zoom,1+.12*a+.028*Math.min(7,c)-n*.19,c>1?3.4:2,o),this.close=this.preview?1:ke(this.close,l?1:0,2.3,o);const u=this.close,f=this.preview?d?8.6:7.6/this.aspect:d?9:10/this.aspect;this.tall=p*this.zoom*(1-u)+f*u,this.wide=this.tall*this.aspect;const m=(4.2+4.6*a)*h*(1-n*.7);this.lead=Math.min(this.wide*.23,ke(this.lead,m,1.8,o)),this.ground=ke(this.ground,e,3.2,o),this.lift=ke(this.lift,c*.42,6,o),this.shake=Math.max(0,this.shake-o*3.4),this.clock+=o;const g=this.shake*this.shake;this.x=t+this.lead+Math.sin(this.clock*71)*.16*g,this.y=this.ground*.62+this.lift+Math.sin(this.clock*83+1)*.22*g;const y=this.preview?d?-.12:.04:d?.23:.06;this.x+=(t+y*this.wide-this.x)*u;const x=i*.87+this.ground*.13+1.05;this.y+=(x-this.y)*u;const v=tr-.17*u,M=er-.47*u,A=this.tall/2/sr,T=this.preview?.11:this.portraitResult?.29:0,w=this.tall*(((d?.17:.06)-this.raise)*(1-u)-T*u),z=this.camera,S=this.x-Math.sin(M)*Math.cos(v)*A,F=this.y+w+Math.sin(v)*A,C=Math.cos(M)*Math.cos(v)*A+r*u;z.position.set(S,F,C),z.rotation.set(0,0,0),z.lookAt(this.x,this.y+w,r*u),z.near=Math.max(2,A-26),z.far=A+90,z.updateProjectionMatrix(),z.updateMatrixWorld(),this.horizon=this.probe.set(this.x,0,-22).project(z).y}toScreen(t,e,i,a,o,n){this.probe.set(t,e,i).project(this.camera),n.x=(this.probe.x*.5+.5)*a,n.y=(.5-this.probe.y*.5)*o}}const Li=0,ar=1,ys=2,Ve=3,or=4,ws=5,Fi=6,nr=[1,.24,.012],at=420,Vt=130,Me=520;let ks=7;function k(){return ks=Math.imul(ks,1664525)+1013904223>>>0,ks/4294967296}const de=s=>(k()*2-1)*s,Ue=new Dt;function Pt(s,t=1){return Ue.set(s),[Ue.r*t,Ue.g*t,Ue.b*t]}class rr{constructor(t,e){this.few=e;const i=new Gs;i.setAttribute("position",new Wt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),i.setIndex([0,1,2,2,1,3]),i.setAttribute("iPos",this.aPos),i.setAttribute("iCol",this.aCol),i.setAttribute("iDir",this.aDir),this.mesh=new Ct(i,fe({transparent:!0,depthWrite:!1,blending:Ia,blendSrc:Ba,blendDst:Ra,vertexShader:`
        ${Ot}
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
          if (iDir.z == ${ys.toFixed(1)}) {
            at = viewMatrix * vec4(iPos.xyz + vec3(position.x, 0.0, -position.y) * iPos.w, 1.0);
          } else if (iDir.z == ${Ve.toFixed(1)}) {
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
        ${Ot}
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
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.lumpColor={value:new Dt},this.lumps=new Ae(new Fa(1,0),fe({uniforms:{uClod:this.lumpColor},vertexShader:`
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          mat4 m = modelMatrix * instanceMatrix;
          vN = mat3(m) * normal;
          vec4 w = m * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        ${Ot}
        uniform vec3 uClod;
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          vec3 n = normalize(vN);
          gl_FragColor = vec4(uClod * (uSunColor * max(0.0, dot(n, uSunDir)) + ambient(n) + poolLight(vW, n)), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),Vt),this.lumps.frustumCulled=!1,this.lumps.instanceMatrix.setUsage(Et),this.la.fill(-1),t.add(this.lumps);const a=new ge;a.setAttribute("position",this.markPos),a.setAttribute("aInfo",this.markInfo);const o=new Uint16Array(Me*6);for(let n=0;n<Me;n++)o.set([n*4,n*4+1,n*4+2,n*4+2,n*4+1,n*4+3],n*6);a.setIndex(new ht(o,1)),this.markMaterial=new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uRut:{value:new Dt},uNow:{value:0}},vertexShader:"attribute vec2 aInfo; varying vec3 vI; uniform float uNow; void main() { vI = vec3(position.x, aInfo.x, clamp(1.0 - (uNow - aInfo.y) / 9.0, 0.0, 1.0)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform vec3 uRut;
        varying vec3 vI;
        void main() {
          float knob = step(0.36, fract(vI.x * 3.4 + (vI.y > 0.5 ? 0.5 : 0.0)));
          float edge = smoothstep(0.0, 0.16, vI.y) * smoothstep(1.0, 0.84, vI.y);
          gl_FragColor = vec4(uRut * 0.72, edge * (0.30 + 0.34 * knob) * vI.z);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.marks=new Ct(a,this.markMaterial),this.marks.frustumCulled=!1,this.marks.renderOrder=2,t.add(this.marks)}mesh;lumps;lumpColor;marks;markMaterial;aPos=new ft(new Float32Array(at*4),4).setUsage(Et);aCol=new ft(new Float32Array(at*4),4).setUsage(Et);aDir=new ft(new Float32Array(at*4),4).setUsage(Et);p=new Float32Array(at*3);v=new Float32Array(at*3);age=new Float32Array(at);life=new Float32Array(at);size=new Float32Array(at*2);col=new Float32Array(at*4);kind=new Uint8Array(at);drag=new Float32Array(at);lift=new Float32Array(at);rot=new Float32Array(at);next=0;jetIndex=-1;lp=new Float32Array(Vt*3);lv=new Float32Array(Vt*3);la=new Float32Array(Vt);ls=new Float32Array(Vt);lf=new Float32Array(Vt);lumpNext=0;m=new Ki;q=new Na;axis=new Ht(.6,.5,.62).normalize();at=new Ht;big=new Ht;markPos=new ht(new Float32Array(Me*4*3),3).setUsage(Et);markInfo=new ht(new Float32Array(Me*4*2),2).setUsage(Et);markNext=0;trail=Array.from({length:6},()=>({x:0,y:0,z:0,on:!1}));flakes=[];theme=null;air=[1,1,1];clock=0;setTheme(t){this.theme=t,this.lumpColor.value.set(t.clod),this.markMaterial.uniforms.uRut.value.set(t.rut),this.air=Pt(t.air.color),this.flakes.length=0;const e=this.few?Math.round(t.air.count*.4):t.air.count;for(let i=0;i<e;i++)this.flakes.push({x:k(),y:k(),z:k(),s:.6+k()*.8});this.clear()}clear(){this.jetIndex=-1,this.age.fill(1),this.life.fill(0),this.la.fill(-1),this.markInfo.array.fill(-100),this.markInfo.needsUpdate=!0;for(const t of this.trail)t.on=!1}spawn(t,e,i,a,o,n,r,l,c,h,d,p,u,f){const m=this.next;this.next=(m+1)%(at-80),this.p[m*3]=e,this.p[m*3+1]=i,this.p[m*3+2]=a,this.v[m*3]=o,this.v[m*3+1]=n,this.v[m*3+2]=r,this.age[m]=0,this.life[m]=l,this.size[m*2]=c,this.size[m*2+1]=h,this.col[m*4]=d[0],this.col[m*4+1]=d[1],this.col[m*4+2]=d[2],this.col[m*4+3]=p,this.kind[m]=t,this.drag[m]=u,this.lift[m]=f,this.rot[m]=k()*6.28}dust(t,e,i,a,o,n,r,l=.7,c=.8){this.spawn(Li,t+de(.1),e,i+de(.18),a+de(.8),o+k()*.8,de(.7),l*(.7+k()*.6),r*.45,r*(1+k()*.5),n,c,2.6,.7)}glow(t,e,i,a,o,n,r,l){this.spawn(ar,t,e,i,a,o,0,l,r,r*.35,n,1,1,0)}jet(t,e,i,a,o){const n=.36+Math.min(1,o/20)*.44+k()*.12;this.jetIndex>=0&&this.kind[this.jetIndex]===ws&&(this.life[this.jetIndex]=0),this.jetIndex=this.next,this.spawn(ws,t,e,i,0,0,0,.11,n,n,nr,1,0,0),this.rot[this.jetIndex]=a-.05}paper(t,e,i,a){this.spawn(Fi,t,e,i,de(4),2+k()*6,de(2),2.3,.12,.075,a,1,.6,-7)}spark(t,e,i,a,o,n,r,l,c){this.spawn(Ve,t,e,i,a,o,n,c,l,l*.6,r,1,1.4,-14)}wind(t,e,i,a,o){this.spawn(Ve,t,e,i,-a,0,0,.28,.8,.9,o,1,0,0)}ring(t,e,i,a,o,n=.42){this.spawn(ys,t,e+.06,i,0,0,0,n,o*.2,o,a,.9,0,0)}lump(t,e,i,a,o,n,r,l){const c=this.lumpNext;this.lumpNext=(c+1)%Vt,this.lp[c*3]=t,this.lp[c*3+1]=e,this.lp[c*3+2]=i,this.lv[c*3]=a,this.lv[c*3+1]=o,this.lv[c*3+2]=n,this.la[c]=0,this.ls[c]=r,this.lf[c]=l}mark(t,e,i,a,o){const n=this.trail[t];if(!o){n.on=!1;return}if(!n.on||Math.abs(e-n.x)>3){n.x=e,n.y=i,n.z=a,n.on=!0;return}if(e-n.x<.45)return;const r=this.markNext;this.markNext=(r+1)%Me;const l=.12;this.markPos.setXYZ(r*4,n.x,n.y+.025,n.z-l),this.markPos.setXYZ(r*4+1,n.x,n.y+.025,n.z+l),this.markPos.setXYZ(r*4+2,e,i+.025,a-l),this.markPos.setXYZ(r*4+3,e,i+.025,a+l);for(let c=0;c<4;c++)this.markInfo.setXY(r*4+c,c%2,this.clock);this.markPos.needsUpdate=!0,this.markInfo.needsUpdate=!0,n.x=e,n.y=i,n.z=a}frame(t,e){this.clock+=t,this.markMaterial.uniforms.uNow.value=this.clock;const i=this.aPos.array,a=this.aCol.array,o=this.aDir.array;let n=0;for(let c=0;c<at-80;c++){if(this.age[c]>=this.life[c])continue;this.age[c]+=t;const h=this.age[c]/this.life[c];if(h>=1)continue;const d=Math.exp(-this.drag[c]*t),p=c*3;this.v[p]*=d,this.v[p+1]=this.v[p+1]*d+this.lift[c]*t,this.v[p+2]*=d,this.p[p]+=this.v[p]*t,this.p[p+1]+=this.v[p+1]*t,this.p[p+2]+=this.v[p+2]*t;const u=n*4,f=this.kind[c],m=f===ys?1-(1-h)*(1-h)*(1-h):1-(1-h)*(1-h),g=f===Li?Math.min(1,h*9)*(1-h*h*.4):1-h;i[u]=this.p[p],i[u+1]=this.p[p+1],i[u+2]=this.p[p+2],i[u+3]=this.size[c*2]+(this.size[c*2+1]-this.size[c*2])*m,a[u]=this.col[He(c)],a[u+1]=this.col[He(c)+1],a[u+2]=this.col[He(c)+2],a[u+3]=this.col[He(c)+3]*g,f===Ve?(o[u]=this.v[p]*.09,o[u+1]=this.v[p+1]*.09):(o[u]=this.rot[c]+h*.8,o[u+1]=0),o[u+2]=f,o[u+3]=h,f===ws&&(o[u]=this.rot[c],a[u+3]=Math.min(1,2*(1-h))),f===Fi&&(o[u]+=h*14,a[u+3]=Math.min(1,4*(1-h))),n++}const r=this.theme?.air;if(r){const c=e.wide*1.15,h=e.tall*.9;for(const d of this.flakes){d.y-=r.fall*d.s*t/h;const p=d.x*c+Math.sin(this.clock*d.s+d.z*9)*.4-this.clock*r.drift*d.s,u=e.x-c/2+((p-e.x+c/2)%c+c)%c,f=e.y-h*.32+(d.y%1+1)%1*h,m=n*4;i[m]=u,i[m+1]=f,i[m+2]=4-d.z*13,i[m+3]=r.size*d.s,a[m]=this.air[0],a[m+1]=this.air[1],a[m+2]=this.air[2],a[m+3]=.55+.45*Math.sin(this.clock*2*d.s+d.x*20)*r.glow,o[m]=0,o[m+1]=0,o[m+2]=or,o[m+3]=0,n++}}this.mesh.geometry.instanceCount=n,this.mesh.visible=n>0,this.aPos.needsUpdate=this.aCol.needsUpdate=this.aDir.needsUpdate=!0;let l=0;for(let c=0;c<Vt;c++){if(this.la[c]<0)continue;this.la[c]+=t;const h=c*3;this.lv[h+1]-=24*t,this.lp[h]+=this.lv[h]*t,this.lp[h+1]+=this.lv[h+1]*t,this.lp[h+2]+=this.lv[h+2]*t,this.lp[h+1]<this.lf[c]&&this.lv[h+1]<0&&(this.lp[h+1]=this.lf[c],this.lv[h+1]*=-.3,this.lv[h]*=.5,this.lv[h+2]*=.5);const d=1-this.la[c]/1.1;if(d<=0){this.la[c]=-1;continue}this.q.setFromAxisAngle(this.axis,c+this.la[c]*9);const p=this.ls[c]*Math.min(1,d*4);this.m.compose(this.at.set(this.lp[h],this.lp[h+1],this.lp[h+2]),this.q,this.big.set(p*1.2,p*.85,p)),this.lumps.setMatrixAt(l++,this.m)}this.lumps.count=l,this.lumps.visible=l>0,l&&(this.lumps.instanceMatrix.needsUpdate=!0)}}const He=s=>s*4;function fa(s){s.vertexShader=s.vertexShader.replace("float w = max(0.0, q.y)",`
      if (iMore.y > 0.5) {
        float flap = time * 8.4 - q.x * 0.17 + place.x * 0.64;
        p.z += q.x * 0.23 * sin(flap);
        p.y += q.x * 0.10 * cos(flap * 0.79);
        return;
      }
      float w = max(0.0, q.y)`);const t=s.vertexShader.lastIndexOf("}"),e=`varying vec2 vRace;
`;return s.vertexShader=e+s.vertexShader.slice(0,t)+`
    vRace = vec2(smoothstep(4.5, 24.0, -world.z), max(0.0, iAnim.z));
    // Preserve lane order while keeping the pack visible through the foreground arch.
    if (abs(iAnim.z) > 0.5) gl_Position.z = 0.18 * gl_Position.z - 0.82 * gl_Position.w;
  }`,s.uniforms.uMist={value:new Dt},s.fragmentShader=e+`uniform vec3 uMist;
`+s.fragmentShader.replace("#include <tonemapping_fragment>",`
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, vRace.x * 0.48);
      #include <tonemapping_fragment>`),s}function lr(){const s=fa(Ji());return s.fragmentShader=s.fragmentShader.replace("gl_FragColor = vec4(lit, 1.0);",`
    float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.0);
    float edgeLight = rim * max(0.0, dot(n, vec3(0.73, 0.68, 0.0)));
    lit += vRace.y * (albedo * 0.24 + vec3(0.95, 0.62, 0.28) * edgeLight);
    gl_FragColor = vec4(lit, 1.0);`),s.fragmentShader=s.fragmentShader.replace("#include <colorspace_fragment>",`
    if (vRace.y > 0.5 && vColor.r > 0.38 && vColor.g < 0.26 && vColor.b < 0.04) {
      float shine = smoothstep(0.025, 0.37, gl_FragColor.b);
      gl_FragColor.gb = gl_FragColor.r * mix(vColor.gb / vColor.r, vec2(0.32, 0.06), shine);
    }
    #include <colorspace_fragment>`),s}function cr(){const s=fa(go());return s.vertexShader=s.vertexShader.replace("world.xyz += push;","world.xyz += push * (1.0 + 0.38 * max(0.0, iAnim.z));"),s}class hr{constructor(t){this.steps=t}built="";done="";turn=0;compiling=Promise.resolve();shows(t){return this.done===this.steps.key(t)}cancel(){this.turn++}async open(t){const e=++this.turn,i=this.steps.key(t),a=await this.steps.load(t);if(e!==this.turn||(await this.compiling,e!==this.turn))return!1;if(this.built!==i){this.built=this.done="",this.steps.build(t,a),this.built=i;const o=this.steps.compile().then(()=>{this.done=i});this.compiling=o.catch(()=>{this.built=""}),await o}return e===this.turn}}function E(s,t){let e=Math.imul(s|0,374761393)^Math.imul((t|0)+77,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}class dr{xyz=[];rgb=[];indices=[];point(t,e,i,a,o=1){return this.xyz.push(t,e,i),this.rgb.push((a>>16)*o,(a>>8&255)*o,(a&255)*o),this.xyz.length/3-1}quad(t,e,i,a){this.indices.push(t,e,i,t,i,a)}geometry(){const t=new ge;return t.setAttribute("position",new Wt(this.xyz,3)),t.setAttribute("pigment",new ht(new Uint8ClampedArray(this.rgb),3,!0)),t.setIndex(this.indices),t}}const ma={canyon:[[10,143,748,231],[846,11,612,363],[10,570,748,188],[831,454,642,304]],forest:[[10,76,748,298],[794,68,715,306],[10,548,748,210],[822,425,660,333]],beach:[[29,18,710,356],[783,115,738,259],[21,435,725,323],[791,534,722,224]],snow:[[15,39,737,335],[786,197,732,177],[21,441,726,317],[778,420,748,338]],stadium:[[27,10,714,364],[778,114,748,260],[10,405,748,353],[896,394,512,364]]};function pr(s){const{lap:t,def:{place:e}}=s,i=e==="stadium",a=4*Math.max(1,Math.round(t/(i?101:118))),o=t/a,n=t*37+e.charCodeAt(0),r=[0,1,2,3];for(let l=3;l>0;l--){const c=Math.floor(E(n,l)*(l+1));[r[l],r[c]]=[r[c],r[l]]}return[!0,!1].map(l=>{const c=[];for(let h=0;h<a;h++){const d=n+h*2+ +l,p=(h+(l?.68:.27)+(E(d,11)-.5)*.62)*o,u=h-h%2,f=E(n+u,l?21:22)<.5,m=(h+(l?2:0))%4,g=r[f?m^1:m],[,,y,x]=ma[e][g],v=e==="beach"?(l?10:12.1)+E(d,12)*2.6:(l?12.4:14)+E(d,12)*(l?3.4:5.2),A=(i||e==="forest"||e==="beach"||l&&(e==="canyon"||g===1))&&E(d,13)<.47;c.push({x:p,cell:g,width:v,height:v*x/y*(.89+.14*E(d,14)),flip:A})}return c})}function ga(s){return s>1.15?1.05:.82}const ur=`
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
  }`,fr=`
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
  }`;class mr{shapes=new ft(new Float32Array(32),4);cards=new ft(new Float32Array(32),4);layers=new ft(new Float32Array(16),2);material=new $t({uniforms:{atlas:{value:null},haze:{value:new Dt},beach:{value:0}},vertexShader:ur,fragmentShader:fr,transparent:!0,depthWrite:!1,toneMapped:!1});mesh=new Ct(new Gs,this.material);anchor=new Ht;rows=[];lap=1;place="canyon";horizon=0;constructor(t){const e=this.mesh.geometry;e.setAttribute("position",new Wt([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("rect",this.shapes),e.setAttribute("card",this.cards.setUsage(Et)),e.setAttribute("layer",this.layers.setUsage(Et)),e.instanceCount=8,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-7,t.add(this.mesh)}build(t,e,i){if(this.material.uniforms.atlas.value=i,this.mesh.visible=!!i,!!i){this.lap=t.lap,this.place=t.def.place,this.horizon=e.horizon,this.rows=pr(t),this.material.uniforms.haze.value.setHex(e.haze),this.material.uniforms.beach.value=+(this.place==="beach");for(let a=0;a<8;a++){const[o,n,r,l]=ma[this.place][a%4];this.shapes.setXYZW(a,(o-3)/1536,1-(n+l+3)/768,(r+6)/1536,(l+6)/768)}this.shapes.needsUpdate=!0}}frame(t){if(!this.mesh.visible)return;const e=t.wide/t.tall,i=this.place==="beach",a=this.place==="stadium",o=t.horizon*.5-.006,n=t.camera;for(let r=0;r<2;r++){const l=r===0,c=this.rows[r],h=this.anchor.set(t.x,0,l?-48:-22).applyMatrix4(n.matrixWorldInverse),d=n.projectionMatrix.elements[5]/(-2*h.z),p=t.x-h.x/n.matrixWorldInverse.elements[0],u=o+(i?((l?.454:.424)-this.horizon)*ga(e):l?-.005:-.043),f=Math.max(.075,.5-u-(e>1.15?.115:.16));for(let m=0;m<4;m++){let g=1/0,y=1/0,x=c[0];for(let z=0;z<c.length;z++){const S=c[z];if(S.cell!==m)continue;const F=S.x-p,C=F-this.lap*Math.round(F/this.lap);Math.abs(C)<Math.abs(g)?(y=Math.abs(g),g=C,x=S):y=Math.min(y,Math.abs(C))}y=Math.min(y,this.lap-Math.abs(g));const v=Math.min(1,(y-Math.abs(g))/6),M=x.width*d,A=(l?.156:.244)*(a?.83:1),T=Math.min(x.height*d,f,A),w=r*4+m;this.cards.setXYZW(w,g*d/e,u,(x.flip?-M:M)/e,T),this.layers.setXY(w,+l,v)}}this.cards.needsUpdate=this.layers.needsUpdate=!0}}const st=B/2*K,Ni=28,Ri=-30,Bs=(s,t)=>D(s,t,B-1)*.3-1.15,zt=s=>new Dt(s),Bi=`
  ${Os}
  ${Ot}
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
  }`,xa=`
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
  }`,Ii=`
  ${Ds}
  ${Ot}
  ${xa}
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
      float lane = fract((p.y + ${st.toFixed(1)}) / ${K.toFixed(1)});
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
  }`,gr=`
  ${Os}
  ${Ot}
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
  }`,xr=`
  ${Ds}
  ${Ot}
  ${xa}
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
    float edge = min(min(along, len - along), min(vPatch.z, 1.0 - vPatch.z) * ${K.toFixed(1)});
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
  }`;function br(s){return{uAim:{value:new Ts},uBikes:{value:Array.from({length:6},()=>new Ts)},uSoil:{value:zt(s.soil)},uLoose:{value:zt(s.loose)},uRut:{value:zt(s.rut)},uLand:{value:zt(s.land)},uPatch:{value:zt(s.patch)},uStrata:{value:s.strata.map(zt)},uHaze:{value:zt(s.haze)},uField:{value:0},uPlayer:{value:new Yi},uMud:{value:zt(s.mud)},uStone:{value:zt(s.patch).lerp(zt(12103848),.5)}}}function vr(s){const t=new Set;for(let i=0;i<=Math.ceil(s.lap/.4);i++)t.add(Math.min(s.lap,i*.4));for(const i of s.segments)for(const a of xt[i.code].knots){const o=i.start+a[0]*(i.end-i.start);t.add(o),a.length>3&&t.add(o+.03)}const e=[...t].sort((i,a)=>i-a);return e.filter((i,a)=>a===0||i-e[a-1]>.012)}const Gi=6;function ba(s,t,e){e.length=0;const i=[];for(let r=0;r<B;r++)i.push(D(s,t,r));const a=i[0],o=Math.max(0,a);e.push(-st-1.7-o*.95,0,1,0,1,0),e.push(-st-1-o*.42,a*.52,.72,0,.9,0),e.push(-st-.55,a+.02,.45,0,1,0),e.push(-st-.2,a+.13,.12,0,1,0);for(let r=0;r<B;r++){const l=Mt(r),c=i[r]<-.05?.78:1;if(r>0){const h=Math.min(i[r],i[r-1]),d=Math.abs(i[r]-i[r-1]),p=d>.3?0:.085;e.push(l-K/2,(d>.3?i[r]:h+d*.5)+p,0,0,d>.3?.72:1,d>.3?i[r-1]-i[r]:0)}e.push(l-K/2+.24,i[r],0,0,.92*c,0),e.push(l,i[r]-.025,0,0,c,0),e.push(l+K/2-.24,i[r],0,0,.92*c,0),r<B-1&&Math.abs(i[r]-i[r+1])>.3?e.push(l+K/2-.05,i[r],0,0,.9,0):r<B-1&&e.push(l+K/2-.12,i[r]+.05,0,0,1,0)}const n=i[B-1];e.push(st+.2,n+.12,.1,0,1,0),e.push(st+.6,n+.02,.5,0,1,0),e.push(st+.95,n-.14,.75,0,1,0)}function yr(s,t,e){e.length=0;const a=D(s,t,B-1)-.14,o=Bs(s,t);e.push(st+.95,a,0,1,1,0),e.push(st+1.12,a-.35,0,1,.95,.35),e.push(st+1.3,o+.12,0,1,.6,a-o),e.push(st+1.4,o,.8,0,.7,0),e.push(st+2.6,o-.12,.8,0,1,0),e.push(st+2.75,o-.3,0,1,1,.1),e.push(st+2.95,o-2.2,0,1,.95,2),e.push(st+3.2,Ri,0,1,.8,o-Ri)}function Oi(s,t,e){const i=[];e(s,t[0],i);const a=i.length/Gi,o=new Float32Array(t.length*a*3),n=new Float32Array(t.length*a*4),r=new Float32Array(t.length*a);t.forEach((d,p)=>{e(s,d,i);for(let u=0;u<a;u++){const f=p*a+u,m=u*Gi;o.set([d,i[m+1],i[m]],f*3),n.set([i[m+2],i[m+3],i[m+4],i[m+5]],f*4)}});const l=new Uint32Array((t.length-1)*a*6);let c=0;for(let d=0;d+1<t.length;d++){for(let p=0;p+1<a;p++){const u=d*a+p,f=u+a;l.set([u,u+1,f,f,u+1,f+1],c),c+=6}if(e===ba){const p=d*a+6,u=p+a;(o[(p+4)*3+1]-o[p*3+1]>.05||o[(u+4)*3+1]-o[u*3+1]>.05)&&(r.fill(1,p,u+13),l.set([p,p+12,u,u,p+12,u+12],c),c+=6)}}const h=new ge;return h.setAttribute("position",new ht(o,3)),h.setAttribute("aKind",new ht(n,4)),h.setAttribute("aBridge",new ht(r,1)),h.setIndex(new ht(l.subarray(0,c),1)),h.computeVertexNormals(),h.computeBoundingSphere(),h}class wr{group=new Ye;chunks=[];field;sky;skyUniforms;track=null;ground=null;fieldMaterial=null;patches=null;constructor(t){t.add(this.group);const e=new Ps(130,20.3,1,1).rotateX(-Math.PI/2).translate(0,-.03,-15.85),i=new Float32Array(16);for(let a=0;a<4;a++)i.set([1,0,1,0],a*4);e.setAttribute("aKind",new ht(i,4)),e.setAttribute("aBridge",new ht(new Float32Array(4),1)),this.field=new Ct(e),this.field.frustumCulled=!1,this.field.receiveShadow=!0,this.field.renderOrder=-5,t.add(this.field),this.skyUniforms={uMap:{value:null},uHorizon:{value:0},uPainted:{value:.35},uScroll:{value:0},uFit:{value:new Yi(1,1)},uPeriod:{value:.88}},this.sky=new Ct(new Ps(2,2),new $t({uniforms:this.skyUniforms,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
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
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky)}build(t,e,i){this.dispose(),this.track=t;const a=br(e);this.ground=fe({vertexShader:Bi,fragmentShader:Ii,uniforms:a}),this.fieldMaterial=fe({vertexShader:Bi,fragmentShader:Ii,uniforms:{...a,uField:{value:1}},transparent:!0,depthWrite:!1}),this.patches=fe({vertexShader:gr,fragmentShader:xr,uniforms:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.field.material=this.fieldMaterial,this.skyUniforms.uMap.value=i,this.skyUniforms.uPainted.value=e.horizon;const o=vr(t),n=Math.max(2,Math.round(t.lap/Ni));let r=0;for(let l=0;l<n;l++){const c=(l+1)*t.lap/n;let h=l===n-1?o.length-1:o.findIndex(f=>f>=c);h<0&&(h=o.length-1);const d=o.slice(r,h+1),p=[Oi(t,d,ba),Oi(t,d,yr)],u=this.patchGeometry(t,d[0],d[d.length-1]);for(let f=0;f<2;f++){const m=p.map(g=>new Ct(g,this.ground));if(u){const g=new Ct(u,this.patches);g.renderOrder=1,m.push(g)}for(const g of m)g.receiveShadow=!0,g.frustumCulled=!1,this.group.add(g);this.chunks.push({x:(d[0]+d[d.length-1])/2+f*t.lap,meshes:m})}r=h}}patchGeometry(t,e,i){const a=[],o=[],n=[],r=(c,h,d,p,u)=>{const f=u?Math.ceil((d-h)/.4):1,m=Mt(p);for(let g=0;g<=f;g++){const y=h+(d-h)*g/f,x=D(t,y,p)+.02,v=a.length/3;a.push(y,x,m-K/2+.04,y,x,m+K/2-.04),o.push(c,y-h,0,d-h,c,y-h,1,d-h),g&&n.push(v-2,v-1,v,v,v-1,v+1)}};for(const c of t.segments){const h=(c.start+c.end)/2;if(h<e||h>=i)continue;const d=xt[c.code],p=c.end-c.start;for(let u=0;u<B;u++)d.lanes&1<<u&&(d.kind==="mud"?r(0,c.start+p*.08,c.start+p*.92,u,!1):d.kind==="cool"?r(1,c.start+p*.1,c.start+p*.9,u,!1):d.kind==="rough"?r(2,c.start+p*.08,c.start+p*.92,u,!1):d.kind==="gap"&&r(2,c.start+p*.26,c.start+p*.76,u,!0))}if(!n.length)return null;const l=new ge;return l.setAttribute("position",new Wt(a,3)),l.setAttribute("aPatch",new Wt(o,4)),l.setIndex(n),l}frame(t,e,i,a){if(!this.track)return;const o=this.ground.uniforms;o.uAim.value.set(a.x,a.z,a.cue==="✓"?1:0,a.alpha),o.uPlayer.value.set(e[0].x,e[0].z);for(let u=0;u<6;++u){const f=e[u];o.uBikes.value[u].set(f.x,f.y+f.up,u<i?f.z:100,Math.sin(f.pitch))}const n=this.track.lap,r=t.wide*.62+Ni*.75;for(const u of this.chunks){const f=Math.round((t.x-u.x)/(2*n)),m=u.x+f*2*n,g=Math.abs(m-t.x)<r,y=m-u.x%n;for(const x of u.meshes)x.visible=g,g&&x.position.x!==y&&(x.position.x=y,x.updateMatrixWorld())}this.field.position.x=t.x,this.field.updateMatrixWorld();const l=t.wide/t.tall,c=ga(l),h=this.skyUniforms;h.uHorizon.value=t.horizon-.012;const d=this.track.def.place==="snow",p=d?.76:.88;h.uFit.value.set(l*p/(3.39*c),.5/c),h.uPeriod.value=p,h.uScroll.value=(d?.32:.42)+p*t.x/n}materials(){return[this.ground,this.fieldMaterial,this.patches].filter(t=>!!t)}dispose(){const t=new Set;for(const e of this.chunks)for(const i of e.meshes)t.add(i.geometry),this.group.remove(i);for(const e of t)e.dispose();this.chunks.length=0;for(const e of this.materials())e.dispose()}}const We=[16736034,3307993,16757529,237454,10045129,16774877,14890827,7978038,2708389],Di=[16759936,13007184,16767134,10048823,16362099],ji=[4796468,8928803,15766835,5255466];function kr(){return new $t({uniforms:{clock:{value:0},cheer:{value:0}},side:Qi,vertexShader:`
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
      }`})}function Mr(s,t,e){const i=new Gs,a=[],o=[],n=[],r=[];function l(w,z,S,F,C){const N=o.length;for(let L=0;L<C.length;L++){const[_,j,vt,Q]=C[L];for(let Ft=0;Ft<=F;Ft++){const ne=(Ft/F-.5)*(F===1?2.65:4.34),Qt=Math.sin(ne),$=Math.cos(ne);if(a.push(z+j*Qt,_,S+vt*$),o.push(w),n.push(Q*(.86+.17*$-.19*Qt)),!Ft||!L)continue;const Z=N+L*(F+1)+Ft;j>0&&r.push(Z-1,Z,Z-F-1),r.push(Z-1,Z-F-1,Z-F-2)}}}const c=e?3:8;l(0,0,0,e?1:3,[[0,.17,.12,.65],[.32,.2,.19,.94]]),l(1,0,0,e?2:c,[[.19,.19,.16,.69],[.54,.237,.18,1],[.7,.14,.12,.88]]),l(2,0,.016,c,[[.641,.102,.113,.76],[.802,.254,.232,.97],[.969,.254,.237,1.08]]),l(3,0,.016,c,[[.952,.272,.255,.83],[1.074,.244,.218,1.02],[1.145,0,0,1.2]]),l(4,0,.112,e?2:c,[[.942,.269,.237,.78],[.989,.268,.251,1.13]]);for(const w of[-1,1])l(5*w,w*.173,.05,e?1:5,[[.284,.081,.074,.76],[.617,.114,.1,1.01]]),l(6*w,w*.173,.066,e?1:4,[[.178,.05,.04,.8],[.26,.096,.105,1],[.32,.071,.075,.85]]);if(!e){const w=o.length;a.push(.158,.25,.08,.189,.25,.08,.189,-.48,.08,.158,-.48,.08,.16,-.48,.08,.16,-.18,.08,-.24,-.4,.08),o.push(7,7,7,7,7,7,7),n.push(.36,.36,.36,.36,1,1.26,1.14),r.push(w,w+1,w+2,w,w+2,w+3,w+4,w+5,w+6)}i.setIndex(r),i.setAttribute("position",new Wt(a,3)),i.setAttribute("part",new Wt(o,1)),i.setAttribute("shade",new Wt(n,1));const h=[],d=[],p=[],u=[],f=[];function m(w,z){w.push(z>>16,z>>8&255,z&255)}const{id:g,width:y,rows:x,front:v,base:M,rise:A,aisle:T}=s;for(let w=0;w<x;w++){const z=s.seats-(w+g)%2-(e?1:0),S=(y-Math.abs(T)-.48)/z;for(let F=0;F<z;F++){const C=g*353+w*40+F;if(E(C,3)<(e?.08:.044))continue;const N=T*.5+(F+.5-z/2+(E(C,4)-.5)*.29)*S,L=.89+E(C,5)*.32+(A?0:.13);h.push(N,M+w*A,v-w*.834+E(C,6)*.16,L);const _=t==="snow"?.88:E(C,7),j=E(C,8)<.049||w===x-1&&F===2;d.push(E(C,9),j?1:E(C,10)*.88,g+w*.37,_);const vt=j?16764441:We[Math.floor(E(C,11)*We.length)];m(p,vt),m(u,Di[Math.floor(E(C,12)*Di.length)]),m(f,_<.38?ji[Math.floor(E(C,13)*ji.length)]:j?15283507:E(C,14)<.47?vt:We[Math.floor(E(C,15)*We.length)])}}return i.instanceCount=h.length/4,i.setAttribute("seat",new ft(new Float32Array(h),4)),i.setAttribute("character",new ft(new Float32Array(d),4)),i.setAttribute("shirt",new ft(new Uint8Array(p),3,!0)),i.setAttribute("face",new ft(new Uint8Array(u),3,!0)),i.setAttribute("hat",new ft(new Uint8Array(f),3,!0)),i}function Sr(s){const t=[],e=Math.max(1,Math.round(s.lap/43));for(let i=0;i<e;i++){const a=s.lap*5+i,o=i===e-1&&i>0&&i%3===0?1:i%3,n=o===0?"covered":o===1?"rail":"open",r=(o===0?12:o===1?6.7:9)+E(a,1)*2,l=o===0?5:o===1?2:3+ +(E(a,2)>.6),c=i===0?7:7+(i+(E(a,3)-.5)*.52)*s.lap/e,h=(l-1)*.417,d=o===1?.35:.56,p=o===1?.11:.67;let u=0;for(let g=-r/2-2.5;g<=r/2+2.5;g+=.4)u=Math.max(u,D(s,c+g,0));const f=-7.88-h-u*.98,m=o===1?0:E(a,4)>.5?.91:-.91;t.push({kind:n,id:a,x:c,z:f,width:r,front:h,rows:l,rise:d,base:p,aisle:m,roof:n==="covered"?5.34+E(a,5)*.3:0,seats:Math.floor((r-Math.abs(m))/.64)})}return t}const zr={canyon:[15229731,16757803,4353986,13582891],beach:[1285545,16774092,16740673,16768869],forest:[2131312,16759863,16740929,4826523],snow:[3635905,16208696,16756014,5088206],stadium:[12081366,16740434,4573672,5785516]};class Ar extends dr{box(t,e,i,a,o,n,r,l=0,c=0){for(let h=0;h<5;h++){const d=this.xyz.length/3;for(let p=0;p<4;p++){const u=p===1||p===2,f=p>1,m=h===1?-1:h===2||u?1:-1,g=h===3?1:h===4?-1:f?1:-1,y=h===0?1:h<3?u?1:-1:f?1:-1,x=h===0?.95:h===1?.84:h===2?.65:h===3?1.18:.54;this.point(t+(m*a+g*l)*.5,e+(g*o+y*c)*.5,i+y*n*.5,r,x)}this.quad(d,d+1,d+2,d+3)}}}function Tr(s,t){const e=new Ar,{width:i,rows:a,base:o,rise:n,front:r,roof:l,aisle:c,id:h}=s,d=s.kind==="rail",p=t==="stadium",u=zr[t],f=p?4798817:7814955,m=p?8741281:12216632,g=p?16758889:16035421,y=i/2,x=r+.5,v=Math.sign(c)*(Math.abs(c)-i)*.5,M=i-Math.abs(c);for(let T=d?1:0;T<a;T++){const w=o+n*T,z=r-T*.834;if(e.box(c*.5,w/2,z,M,w,.84,f),e.box(c*.5,w-.063,z,M,.126,.88,m),!d){e.box(c*.5,w+.012,z-.18,M,.024,.46,f),e.box(c*.5,w-.05,z+.45,M,.08,.04,g);for(let S=0;S<2;S++){const F=w-(1-S)*n*.5;e.box(v,F*.5,z+.207-S*.418,.92,F,.42,m),e.box(v,F-.04,z+.207-S*.418,.94,.08,.42,g)}}}const A=Math.round(i/1.79);for(let T=0;T<=A;T++){const w=(T/A-.5)*i,z=d?.81:1.18;if(e.box(w,z/2,x,.102,z,.12,f),T===A)break;const S=i/A,F=u[(h+T)%4];if(e.box(w+S*.5,z-.44,x+.088,S-.024,.67,.062,F),e.box(w+S*.5,z-.167,x+.13,S-.032,.037,.03,16770750),e.box(w+S*.5,z-.75,x+.13,S-.032,.047,.03,f),(h+T)%3===0)for(const C of[-1,1])e.box(w+S*.5+C*.16,z-.43,x+.15,.12,.54,.024,16772298,.31)}e.box(0,d?.8:1.15,x,i+.2,.104,.16,g);for(const T of[-1,1]){const w=T*(y-.09),z=l||(d?1.94:3.28);if(e.box(w,z*.5,-x,.16,z,.18,f),!d){const S=n*(a-1);e.box(w,o+.51+S*.5,0,.14,.14,x*2.1,g,0,-S),e.box(w,o+.26+S*.5,0,.082,.082,x*2.1,m,0,-S)}l&&(e.box(w,l*.5,x,.178,l,.18,f),e.box(w-.52*T,l-.72,x,.205,1.28,.15,m,-1.07*T),e.box(w-.53*T,l-.19,x,1.25,.16,.22,f),e.box(w,l*.49,x+.1,.056,l*.97,.035,m),e.box(w,.22,x,.32,.44,.3,m),e.box(w,l-.2,0,.19,.21,x*2,f,0,.39))}if(l){const T=t==="beach",w=t==="snow",z=i+.86;e.box(0,l-.27,0,z,.22,x*2+.54,f,0,.48);const S=T?15:7,F=z/S;for(let C=0;C<S;C++){const N=(C+.5)*F-z*.5,L=w?15595263:T?C%2?16773837:16740407:p?u[C%2?3:0]:t==="forest"?3179638:12143653;e.box(N,l-.108,0,F+.005,w?.27:.136,x*2+.66,L,0,.49),(T||w)&&e.box(N,l-.06,x+.36,F,.26+E(h,C)*.15,.14,L)}e.box(0,l-.095,x+.34,z,.095,.12,p?16764391:g),e.box(0,l-.39,-x,i,.24,.19,f)}return e.geometry()}class Er{constructor(t,e){this.scene=t,this.lite=e}paint=new $t({side:Qi,vertexShader:`attribute vec3 pigment; varying vec3 v;
      void main() {
        v = mix(pigment,vec3(.89,.64,.57),.125);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:"varying vec3 v; void main(){gl_FragColor = vec4(v,1.);}"});people=kr();groups=[];plan=[];build(t){for(const e of this.groups){this.scene.remove(e);for(const i of e.children)i instanceof Ct&&i.geometry.dispose()}this.groups.length=0,this.plan=Sr(t);for(const e of this.plan){const i=new Ye,a=new Ct(Mr(e,t.def.place,this.lite),this.people);a.geometry.boundingSphere=new Ga(new Ht(0,2,0),e.width*.5+1.3),i.add(new Ct(Tr(e,t.def.place),this.paint),a),this.groups.push(i),this.scene.add(i)}}occupied(t,e,i,a=1){for(const o of this.plan){const n=t-o.x-i*Math.round((t-o.x)/i);if(Math.abs(n)<o.width/2+a+.45&&Math.abs(e-o.z)<o.front+a+.88)return!0}return!1}frame(t,e,i,a){this.people.uniforms.clock.value=i,this.people.uniforms.cheer.value=a;for(let o=0;o<this.groups.length;o++){const n=this.plan[o];this.groups[o].position.set(n.x+e*Math.round((t-n.x)/e),0,n.z)}}}const Xe=6,Bt=.05,Ms=[[1,.28,.06],[1,.72,.08],[.08,.32,.85],[.86,.1,.1],[.08,.55,.3]];function Pr(s){const t=s.getAttribute("aColor");if(!t)return[1,1,1];const e=[0,0,0];for(let i=0;i<t.count;i++)e[0]+=t.getX(i),e[1]+=t.getY(i),e[2]+=t.getZ(i);return[Math.max(.05,e[0]/t.count),Math.max(.05,e[1]/t.count),Math.max(.05,e[2]/t.count)]}class Cr{constructor(t,e,i,a){this.scene=t,this.lit=e,this.ink=i,this.few=a,this.ranges=new mr(t),this.grandstands=new Er(t,a),this.shade.frustumCulled=!1,this.shade.renderOrder=-4,t.add(this.shade)}ranges;track;theme;fixed=new Map;grandstands;lumps=null;earth=[1,1,1];lamps=null;gates=null;soilTint=[0,0,0];from=NaN;to=NaN;pose={};group=new Ye;shade=new Ae(new Ps(2,2).rotateX(-Math.PI/2),new $t({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vLocal;
        void main() {
          vLocal = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying vec2 vLocal;
        void main() {
          float weight = 1.0 - smoothstep(0.0, 1.0, dot(vLocal, vLocal));
          gl_FragColor = vec4(0.15, 0.08, 0.18, 0.38 * weight * weight);
        }`}),96);footprint=new Ki;cheer=0;contact(t,e,i,a){const o=this.shade;o.count>=o.instanceMatrix.count||(this.footprint.makeScale(i,1,a).setPosition(t,-.01,e),o.setMatrixAt(o.count++,this.footprint))}build(t,e,i,a){this.scene.remove(this.group),this.group.traverse(c=>{c instanceof Ae&&(c.geometry.dispose(),c.dispose())}),this.group=new Ye,this.scene.add(this.group),this.fixed.clear(),this.cheer=0,this.track=e,this.ranges.build(e,i,a),this.grandstands.build(e),this.theme=i,this.from=this.to=NaN;const o=(c,h,d=!0,p=!0)=>new Cs(this.group,t.get(c),this.lit,{cap:h,outline:p?this.ink:null,shadow:d}),n=(c,h,d=!0,p=!0)=>{this.fixed.has(c)||this.fixed.set(c,o(c,h,d,p))};n("track.fence",18,!1),n("track.banner",18,!1),n("track.flag",30,!1),n("track.bale",14),n("track.bar",5),n("track.mister",5),n("track.arch",2),n("track.finish",2),n("track.tent",2,!1),n("track.barrel",10);for(const c of i.props){const h=c.near>=-12;n(c.model,Math.min(40,Math.ceil(90/c.every)+7),c.shadow!==!1&&h,h)}for(const[c]of i.front)n(c,14);this.lumps=o(i.lump,this.few?70:170,!1,!1);const r=new Dt(i.loose),l=Pr(t.get(i.lump));this.earth=[r.r/l[0],r.g/l[1],r.b/l[2]],this.lamps=o("track.lights",1),this.gates=o("track.gate",1)}add(t,e,i,a,o,n,r=null){const l=this.pose;l.scale=n,l.tint=r,l.open=0,l.phase=0,l.stride=0,l.tilt=0,l.steer=t==="track.flag"?1:0,this.fixed.get(t).add(e,i,a,o,l)}refill(t,e){const{track:i,theme:a}=this;for(const l of this.fixed.values())l.begin();this.shade.count=0;const o=i.lap;for(let l=Math.floor(t/o)-1;l<=Math.floor(e/o)+1;l++){for(const c of this.grandstands.plan)this.stand(c,l*o+c.x,t,e);for(const c of i.segments){const h=l*o+(c.start+c.end)/2;if(h<t-6||h>e+6)continue;const d=xt[c.code],p=!!(d.lanes&1);d.kind==="bar"&&this.add("track.bar",h,0,(p?Mt(0)+Mt(1):Mt(2)+Mt(3))/2,0,(K*2-.25)/88),d.kind==="cool"&&p&&this.add("track.mister",h,0,-4.7,0,Bt)}}t<12&&e>-4&&this.add("track.arch",10.5,0,0,0,.047);for(let l=1;l<=i.def.laps;l++){const c=l*o;c<t-8||c>e+8||this.add(l===i.def.laps?"track.finish":"track.arch",c,0,0,0,.047)}const n=Math.ceil(o/4.75),r=o/n;for(let l=Math.floor(t/r);l<=Math.ceil(e/r);l++){const c=(l%n+n)%n,h=l*r,d=Math.max(0,D(i,h,0)),p=-5.9-d*.98,u=this.grandstands.occupied(h,p,o,4);u||E(c,3)<.22?this.add("track.banner",h,0,p,0,Bt,Ms[Math.abs(c)%5]):this.add("track.fence",h,0,p,0,Bt),c%2===0&&!u&&this.add("track.flag",h+2.3,0,p-.4,0,Bt*(.9+E(c,5)*.25),Ms[Math.floor(E(c,4)*5)]),E(c,8)<.2&&d<.3&&this.add("track.bale",h+1,0,p+.75,E(c,9)*.6-.3,Bt),E(c,12)<.09&&!u&&!this.grandstands.occupied(h+2,p-1.1,o)&&this.add("track.barrel",h+2,0,p-1.1,0,Bt),E(c,14)<.05&&!this.grandstands.occupied(h,-9.6,o,3.8)&&this.add("track.tent",h,0,-9.6,0,Bt)}for(let l=Math.floor(t/19);l<=Math.ceil(e/19);l++){const c=(l+.2+E(l,31)*.5)*19,h=E(l,32)<.5?-1:1;for(let d=0;d<a.front.length;d++){const[p,u]=a.front[d],f=c+h*(d*1.25+E(l,33+d)*.5);this.add(p,f,Bs(i,f)-.12,6.05+E(l,37+d)*.35,E(l,41+d)*6.28,u*(.85+E(l,45+d)*.3))}}this.crumble(t,e);for(let l=0;l<a.props.length;l++)this.scatter(a.props[l],l,t,e);this.shade.instanceMatrix.needsUpdate=!0;for(const l of this.fixed.values())l.end()}crumble(t,e){const i=this.lumps,a=this.pose;a.open=0,a.phase=0,a.stride=0,a.tilt=0,i.begin();const o=this.few?.9:.42;for(let n=Math.floor(t/o);n<=Math.ceil(e/o);n++){const r=(n+E(n,51))*o,l=E(n,52)<.72,c=D(this.track,r,l?3:0),h=Math.abs(D(this.track,r+.5,l?3:0)-c);if(E(n,53)>.55+h)continue;const d=.75+E(n,54)*.5;for(let p=0;p<3;p++)this.soilTint[p]=this.earth[p]*d;a.tint=this.soilTint,a.scale=.006+E(n,55)**3*.014,i.add(r,c+.02,l?4.02+E(n,56)*.75:-4.1-E(n,56)*.5,E(n,57)*6.28,a)}i.end(),a.tint=null}scatter(t,e,i,a){e=t.seedIndex??e;const o=t.near<-12?1.5:1,n=(i+a)/2,r=n+(i-n)*o,l=n+(a-n)*o,c=this.track.lap,h=Math.max(1,Math.round(c/t.every)),d=t.near>0?t.every:c/h;for(let p=Math.floor(r/d);p<=Math.ceil(l/d);p++){const u=t.near>0?p:(p%h+h)%h,f=(p+.15+E(u,e*7+21)*.7)*d;let m=t.near+(t.far-t.near)*E(u,e*7+22),g=0;if(t.near>0)g=Bs(this.track,f)-.06;else if(m-=Math.max(0,D(this.track,f,0))*.95,this.grandstands.occupied(f,m,c,t.size*(t.every>30?66:33)))continue;const y=t.size*(1+(E(u,e*7+23)*2-1)*(t.vary??0));if(m<-6){const x=y*Math.min(55,12+t.every*2);this.contact(f,m,x,x*.74)}this.add(t.model,f,g-(t.sink??0),m,t.front?0:E(u,e*7+24)*6.28,y)}}stand(t,e,i,a){if(e<i-11||e>a+11)return;const o=t.width/2;for(let r=-1;r<=1;r++)this.contact(e+o*.72*r,t.z+.3,o*.81,t.front+2.6);const n=t.roof?5:2;for(let r=0;r<n;r++){const l=(r/(n-1)*2-1)*(o-.16),c=t.roof?t.roof-.43:t.kind==="rail"?1.74:3.14;this.add("track.flag",e+l,c,t.z-t.front-.5,0,Bt*(.5+E(t.id,r)*.25),Ms[(r+t.id)%5])}}frame(t,e,i,a,o){this.ranges.frame(e);const n=e.wide*.62+5,r=Math.floor((e.x-n)/Xe)*Xe,l=Math.ceil((e.x+n)/Xe)*Xe;(r!==this.from||l!==this.to)&&(this.from=r,this.to=l,this.refill(r,l)),this.cheer+=(o-this.cheer)*(1-Math.exp(-a*(o>this.cheer?9:1.1)));const c=this.pose;c.tilt=0,c.stride=0,c.open=0,c.steer=0,this.grandstands.frame(e.x,this.track.lap,i,this.cheer);const h=this.lamps,d=this.gates;if(h.begin(),d.begin(),r<14){c.scale=Bt,c.tint=null,c.stride=0,c.tilt=0,c.phase=0;const p=t.countdown>1.6?.33:t.countdown>.8?.66:.78;c.open=t.phase==="grid"?p:t.time<3?1:0,h.add(9.4,0,-4.9,0,c);const u=Math.min(1,t.time*7);c.open=t.phase==="grid"?0:u*u,d.add(6.1,0,0,0,c)}h.end(),d.end()}}const Lr=[1,.45,.12],At={fire:Pt(16747050,2.2),core:Pt(16773288,2),ice:Pt(10479871,1.3),gold:Pt(16765527,1.7),air:Pt(16777215,.16),smoke:Pt(15329006)},Fr=[16742938,2078146,16765527,15750796,16512230].map(s=>Pt(s,1.1));class Nr{constructor(t,e,i,a){this.fx=t,this.lights=e,this.eye=i,this.lite=a}excite=0;dust=Pt(16777215);owed=new Float32Array(18);gusts=0;setTheme(t){this.fx.setTheme(t),this.dust=Pt(t.dust)}clear(){this.fx.clear(),this.lights.clear(),this.excite=0,this.owed.fill(0)}calm(t,e,i){const a=Math.max(0,Math.min(1,(t-1.6)/2.6));this.excite=Math.max(a,this.excite-i*.7,e?.8:0)}clods(t,e,i,a,o,n,r){for(let l=0;l<t;l++)this.fx.lump(e+(k()-.5),i+.12,a+(k()-.5)*.5,(k()-o)*n,2+k()*r,(k()-.5)*4,.045+k()*.07,i)}on(t,e){const i=t.id===0,a=.5+t.power*.5;switch(t.kind){case"land":this.land(t,e,i,a);break;case"jump":{if(t.power<.035)break;const o=i?(this.lite?9:16)+Math.round(9*t.power):4;for(let n=0;n<o;++n){const r=k();this.fx.lump(t.x-.8,t.y+.04,t.z,r*13-2,2+r*4+k()*3+t.power*3,k()*3-1.5,.025+k()**2*.085,t.y-6)}for(let n=0;n<(i?5:2);n++)this.fx.dust(t.x-.8-k()*.8,t.y+.1,t.z,-1-k()*3,.8+k(),this.dust,.5+k()*.4,.7);break}case"fall":for(let o=0;o<12;o++)this.fx.dust(t.x+(k()-.4)*1.6,t.y+.2,t.z,(k()-.3)*6,1.6*k(),this.dust,.6+k()*.5,.95);this.clods(16,t.x,t.y,t.z,.25,11,6),e.flash=1,i&&this.eye.bump(1);break;case"cool":for(let o=0;o<(i?14:5);o++)this.fx.dust(t.x-k()*1.4,t.y+.2,t.z,(k()-.6)*4,1.4*k(),At.ice,.5+k()*.35,.6,.7);i&&this.lights.flash(t.x,t.y+.8,t.z+.5,[.25,.75,1],{power:1.3,radius:4.5,life:.4});break;case"cooked":for(let o=0;o<9;o++)this.fx.dust(t.x-.3,t.y+.9,t.z,(k()-.5)*2,1.2+k()*1.4,At.smoke,.7+k()*.4,1,.75);i&&this.eye.bump(.55);break;case"mud":this.clods(i?14:6,t.x+.4,t.y,t.z,.6,5,4);break;case"bump":for(let o=0;o<6;o++)this.fx.spark(t.x,t.y+.6,t.z+.3,(k()-.5)*8,1+k()*4,k()*3,At.core,.12,.25);break;case"holeshot":i&&this.fx.ring(t.x,t.y,t.z,At.gold,2.2);for(let o=0;o<8;o++)this.fx.dust(t.x-.7,t.y+.15,t.z,-4-k()*4,1,this.dust,.7,.8);break;case"finish":if(this.excite=1,i)for(let o=0;o<70;o++)this.fx.paper(t.x+k()*36,t.y+2+k()*4,(k()-.5)*8,Fr[o%5]);break}}land(t,e,i,a){e.posture.land(t.landing??"good",t.power);const o=Math.round((i?7:4)*a)+2;for(let n=0;n<o;n++){const r=n%2?1:-1;this.fx.dust(t.x+r*I*k(),t.y+.12,t.z,r*(1.2+k()*2.6)*a+1.5,.8*a,this.dust,.42+.34*a,.65)}if(this.clods(o,t.x,t.y,t.z,.2,6,5*a),t.landing==="perfect"&&(this.fx.ring(t.x,t.y,t.z,At.gold,i?2.6:1.6),i)){for(let n=0;n<14;n++)this.fx.spark(t.x-.4,t.y+.3,t.z,-3-k()*9,2+k()*6,(k()-.5)*5,At.gold,.16+k()*.12,.35+k()*.3);this.lights.flash(t.x,t.y+.8,t.z+.6,[1,.72,.25],{power:1.6,radius:5,life:.35}),e.flash=.45}i&&t.power>.45&&this.eye.bump(.35+t.power*.3)}emit(t,e,i,a,o){const n=this.fx,r=this.owed,l=(t===0?1:.45)*(this.lite?.55:1);if(n.mark(t,a.bite.x,a.bite.y,a.bite.z,e.grounded&&!e.falling),e.grounded&&e.vx>3){const h=i.ground==="mud";for(r[t*3]+=o*l*(e.falling?34:e.turbo?26:e.gas?15:7)*(e.gas&&e.vx<8?1.5:1)*Math.min(1,e.vx/12);r[t*3]>=1;)r[t*3]-=1,h||n.dust(a.bite.x-.15,a.bite.y+.12,a.bite.z,e.vx*.28-(e.turbo?3:1.5),.7,this.dust,e.turbo?.6:.42,.7,.72),e.gas&&k()<(h?1:.55)&&n.lump(a.bite.x-.1,a.bite.y+.1,a.bite.z+(k()-.5)*.2,e.vx*.45-3-k()*5,2.5+k()*(e.turbo?5:3),(k()-.5)*1.6,.035+k()*.05,a.bite.y)}if(e.turbo&&!e.falling){for(t===0&&n.jet(a.pipe.x,a.pipe.y,a.pipe.z,e.pitch,e.vx),r[t*3+1]+=o*l*64;r[t*3+1]>=1;){r[t*3+1]-=1;const h=k(),d=h<.45;n.glow(a.pipe.x-.05-h*.12,a.pipe.y+(k()-.5)*.04,a.pipe.z,e.vx-5-k()*4,e.vy+(k()-.35)*1.4,d?At.core:At.fire,d?.2:.35,.11+k()*.09)}t===0&&this.lights.hold(a.pipe.x-.4,a.pipe.y,a.pipe.z+.5,Lr,.55+k()*.25,2.6)}const c=i.cooked?1:Math.max(0,(i.heat-68)/32);if(c>0&&!e.falling)for(r[t*3+2]+=o*l*(i.cooked?24:9*c);r[t*3+2]>=1;)r[t*3+2]-=1,n.dust(e.x+.1,e.y+.75,e.z,e.vx*.7,1.5,At.smoke,.3+.35*c,.6,.35+.3*c)}wind(t,e){if(t<=.55)return;const i=this.eye;for(this.gusts+=e*26*(t-.55);this.gusts>1;)this.gusts-=1,this.fx.wind(i.x+i.wide*(.15+k()*.45),i.y+(k()-.2)*i.tall*.6,k()*6-1,34,At.air)}}const qi={canyon:{backdrop:"canyon.jpg",horizon:.383,sun:16769716,sunPower:1.22,sky:12898546,skyPower:.46,bounce:13666918,bouncePower:.42,dir:[-.55,.92,.7],cloud:.12,soil:12147751,loose:15832658,rut:6762264,land:14585166,patch:13136454,strata:[10240545,14190666,7943457,11883825],haze:15906963,dust:15247480,clod:10111528,mud:5911332,air:{color:16767400,count:16,size:.05,fall:.1,drift:1.2,glow:.3},lump:"scenery1.rock2",front:[["scenery1.rock1",.046],["scenery1.bush",.062],["scenery1.rock2",.05],["scenery1.bush",.046]],props:[{model:"scenery1.rock1",near:-8,far:-16,every:11,size:.05,vary:.4},{model:"scenery1.bush",near:-6.4,far:-15,every:3.2,size:.042,vary:.35},{model:"scenery1.cactus",near:-7.5,far:-14,every:13,size:.05,vary:.25},{model:"scenery1.rock2",seedIndex:5,near:5.7,far:6.3,every:9,size:.03,vary:.4},{model:"scenery1.bush",seedIndex:6,near:5.6,far:6.3,every:7,size:.026,vary:.4}]},forest:{backdrop:"forest.jpg",horizon:.32,sun:16773324,sunPower:1.16,sky:12573942,skyPower:.52,bounce:9412714,bouncePower:.42,dir:[-.6,.95,.65],cloud:.16,soil:10119746,loose:12554336,rut:6570282,land:8826190,patch:7116610,strata:[9067578,11108954,7161647,9857087],haze:12835268,dust:13610630,clod:7227950,mud:4862756,air:{color:16187344,count:22,size:.045,fall:.05,drift:.7,glow:.7},lump:"scenery1.rock2",front:[["scenery1.rock2",.062],["scenery2.fern",.066],["scenery2.fern",.05],["scenery1.rock2",.04]],props:[{model:"scenery2.pine1",near:-9,far:-21,every:7.9,size:.049,vary:.35},{model:"scenery2.pine2",near:-8,far:-22,every:11.2,size:.051,vary:.35},{model:"scenery2.logs",near:-7,far:-9,every:38,size:.05,front:!0},{model:"scenery2.cabin",near:-13,far:-15,every:74,size:.06,front:!0},{model:"scenery2.fern",near:-6.4,far:-12,every:3,size:.045,vary:.4},{model:"scenery2.fern",near:5.6,far:6.3,every:5,size:.028,vary:.4},{model:"scenery1.rock2",near:-6.6,far:-13,every:12,size:.045,vary:.4}]},beach:{backdrop:"beach.jpg",horizon:.368,sun:16774876,sunPower:1.2,sky:12576511,skyPower:.56,bounce:14864288,bouncePower:.42,dir:[-.4,1.05,.7],cloud:.1,soil:14200434,loose:15782554,rut:11041868,land:15982510,patch:15125394,strata:[15255950,13212258,15785134,11567696],haze:14280399,dust:16048308,clod:12159572,mud:7164470,air:{color:16777215,count:12,size:.045,fall:-.05,drift:1.6,glow:.4},lump:"scenery1.rock2",front:[["scenery1.grass",.07],["scenery1.rock2",.056],["scenery1.grass",.052],["scenery1.shell",.05]],props:[{model:"scenery1.palm",near:-8,far:-16,every:10.6,size:.056,vary:.25},{model:"scenery1.hut",near:-11,far:-13,every:58,size:.062,front:!0},{model:"scenery1.parasol",near:-7.4,far:-12,every:13,size:.055,vary:.15},{model:"scenery1.boards",near:-7.2,far:-9,every:31,size:.055,front:!0},{model:"scenery1.boat",near:-16,far:-18,every:63,size:.06,front:!0},{model:"scenery1.grass",near:-6.4,far:-14,every:3.6,size:.045,vary:.4},{model:"scenery1.grass",near:5.6,far:6.3,every:5.5,size:.028,vary:.4},{model:"scenery1.shell",near:5.6,far:6.2,every:12,size:.03,vary:.3}]},snow:{backdrop:"snow.jpg",horizon:.345,sun:16773858,sunPower:1.06,sky:12374271,skyPower:.6,bounce:12109034,bouncePower:.46,dir:[-.6,.85,.7],cloud:.08,soil:10256246,loose:14080234,rut:6574158,land:15660031,patch:13885174,strata:[10126720,13225958,7234162,10984102],haze:13161204,dust:15922943,clod:14674171,mud:5588554,air:{color:16777215,count:70,size:.06,fall:1.3,drift:1.4,glow:.2},lump:"scenery2.snowrock",front:[["scenery2.snowrock",.056],["scenery2.crystal",.046],["scenery2.snowrock",.036],["scenery2.crystal",.032]],props:[{model:"scenery2.snowpine",near:-9,far:-21,every:8.5,size:.049,vary:.35},{model:"scenery2.minehead",near:-15,far:-17,every:66,size:.07,front:!0},{model:"scenery2.cart",near:-7.4,far:-8.4,every:29,size:.05,front:!0},{model:"scenery2.crystal",near:-6.8,far:-13,every:15,size:.05,vary:.4},{model:"scenery2.snowrock",near:-6.6,far:-15,every:7,size:.05,vary:.4},{model:"scenery2.snowrock",near:5.7,far:6.3,every:8,size:.028,vary:.4},{model:"scenery2.crystal",near:5.7,far:6.2,every:19,size:.024,vary:.3}]},stadium:{backdrop:"stadium.jpg",horizon:.29,sun:16774112,sunPower:1.12,sky:11118335,skyPower:.6,bounce:12614352,bouncePower:.44,dir:[-.35,1.1,.75],cloud:0,soil:11036222,loose:13602904,rut:7027498,land:12024402,patch:10709055,strata:[5982854,8019886,4602480,9137344],haze:11831988,dust:14726286,clod:8407340,mud:4992810,air:{color:16765172,count:26,size:.05,fall:.25,drift:.5,glow:.9},lump:"scenery2.snowrock",front:[["track.tyres",.05],["track.barrel",.05],["track.tyres",.04],["track.bale",.045]],props:[{model:"scenery2.floodlight",near:-14,far:-15,every:30,size:.085,front:!0,shadow:!1},{model:"scenery2.screen",near:-16,far:-17,every:61,size:.085,front:!0,shadow:!1},{model:"scenery2.pyro",near:-6.6,far:-7,every:17,size:.05,front:!0},{model:"track.speaker",near:-8.4,far:-9,every:26,size:.055,front:!0},{model:"track.tyres",near:-6.5,far:-7.5,every:11,size:.042},{model:"track.tyres",near:5.8,far:6.2,every:14,size:.03}]}},Rr={canyon:["scenery1"],forest:["scenery1","scenery2"],beach:["scenery1"],snow:["scenery2"],stadium:["scenery2"]},Ss=6,$i=6,va=()=>location.pathname.includes("/games/")?"../art/turbo-ridge/":"./art/turbo-ridge/";async function Br(){try{const s=await(await fetch(va()+"soil.rgba")).arrayBuffer();if(s.byteLength===256*256*4){const t=new Ui(new Uint8Array(s),256,256);return t.wrapS=t.wrapT=Hi,t.magFilter=Wi,t.minFilter=Xi,t.generateMipmaps=t.needsUpdate=!0,t}}catch{}return yo()}class Ir{constructor(t){this.mount=t,this.renderer=new Oa({antialias:!0,powerPreference:"high-performance"}),ho(this.renderer),this.renderer.setPixelRatio(Math.min(wt.lite?1.5:2,devicePixelRatio)),this.renderer.domElement.style.cssText="display:block;width:100%;height:100%",t.append(this.renderer.domElement);const e=this.sun;e.castShadow=!0,e.shadow.mapSize.setScalar(wt.lite?1024:2048),e.shadow.bias=-.0011,e.shadow.normalBias=.03,this.scene.add(e,e.target),this.terrain=new wr(this.scene),this.scenery=new Cr(this.scene,this.lit,this.ink,wt.lite),this.fx=new rr(this.scene,wt.lite),this.show=new Nr(this.fx,this.lights,this.eye,wt.lite),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}grain=Br();landing=new Wn;eye=new ir;renderer;scene=new Da;sun=new ja(16777215,1);lights=new po(14);lit=lr();ink=cr();terrain;scenery;fx;show;riders=null;families=new Map;pictures=new Map;race=null;last=Array.from({length:Ss},vs);now=Array.from({length:Ss},vs);shown=Array.from({length:Ss+1},vs);mid={x:0,z:0};opener=new hr({key:({track:{def:t}})=>`${t.place} ${t.laps} ${t.pieces.join("")}`,load:t=>this.load(t),build:(t,e)=>this.build(t,e),compile:()=>this.renderer.compileAsync(this.scene,this.eye.camera)});clock=0;parkedFor=0;w=1;h=1;resize(){this.w=Math.max(1,this.mount.clientWidth),this.h=Math.max(1,this.mount.clientHeight),this.renderer.setSize(this.w,this.h,!1),this.eye.resize(this.w,this.h)}family(t){let e=this.families.get(t);return e||this.families.set(t,e=ro("turbo-ridge",[t])),e.catch(()=>this.families.delete(t)),e}async loadPicture(t){const e=va()+t;let i;if(typeof createImageBitmap=="function"){const o=await new qa().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none"}).loadAsync(e);i=new $a(o),i.addEventListener("dispose",()=>o.close()),i.needsUpdate=!0}else i=await new _a().loadAsync(e);return i.colorSpace=Va,t.endsWith("-mid.webp")||(i.wrapS=Ua),i.anisotropy=4,this.renderer.initTexture(i),i}picture(t){let e=this.pictures.get(t);return e||(e=this.loadPicture(t),this.pictures.set(t,e),e.catch(()=>this.pictures.delete(t))),e}shows(t){return this.opener.shows(t)}async open(t,e){return await this.opener.open(t)?(this.place(t,e),this.frame(1,0,null),!0):!1}async load(t){const e=t.track.def.place,i=["bikes","hero","rivals","track",...Rr[e]],[a,o,n,...r]=await Promise.all([this.grain,this.picture(qi[e].backdrop),this.picture(e+"-mid.webp").catch(()=>null),...i.map(h=>this.family(h))]);ot.uNoise.value=a;const l=new Map;for(const h of r)for(const[d,p]of h)l.set(d,p);return{picture:o,atlas:n,models:{get(h){const d=l.get(h);if(!d)throw new Error(`no model named ${h}`);return d}}}}build(t,{picture:e,atlas:i,models:a}){const o=qi[t.track.def.place];lo({sun:o.sun,sunPower:o.sunPower,sky:o.sky,skyPower:o.skyPower,bounce:o.bounce,bouncePower:o.bouncePower,dir:o.dir}),ot.uCloud.value=o.cloud,this.lit.uniforms.uMist.value.set(o.haze),this.ink.uniforms.uMist.value.set(o.haze),this.riders??=new Vn(this.scene,a,this.lit,this.ink,Un()),this.terrain.build(t.track,o,e),this.scenery.build(a,t.track,o,i),this.show.setTheme(o),this.place(t,null),this.frame(1,0,null)}restart(t,e){this.opener.cancel(),this.place(t,e)}place(t,e){this.race=t,this.parkedFor=0,e&&this.riders?.setBike(e),this.riders?.reset(),this.show.clear(),t.riders.forEach((a,o)=>{bs(a,this.now[o]),bs(a,this.last[o])});const i=t.riders[0];this.eye.snap(i.x,D(t.track,i.x,i.lane))}stepped(){const t=this.race.riders;for(let e=0;e<t.length;e++){const i=this.last[e];this.last[e]=this.now[e],this.now[e]=bs(t[e],i)}}on(t){this.riders&&Math.abs(t.x-this.eye.x)<this.eye.wide*.75&&this.show.on(t,this.riders.bodies[Math.max(0,t.id)])}frame(t,e,i,a=!1){const o=this.race,n=this.riders;if(!o||!n)return;this.clock+=e,ot.uTime.value=this.clock;const r=o.riders;this.parkedFor=a?this.parkedFor+e:0;for(let p=0;p<r.length;p++){const u=$n(this.last[p],this.now[p],t,this.shown[p]);if(a){const f=Math.max(0,Math.min(B-1,Math.round(u.z/K+(B-1)/2))),m=D(o.track,u.x+I,f)-D(o.track,u.x-I,f);Gn(u,this.parkedFor,D(o.track,u.x,f),Math.atan2(m,2*I))}}const l=this.shown[0],c=this.eye,h=D(o.track,l.x,r[0].lane),d=Math.max(0,Math.min(1,(l.vx-12)/14));c.update(l.x,h,l.y,d,e,o.phase==="grid"?1:o.phase==="done"?.5:0,l.z,a||r[0].finished),co(wt.lite?1.1:1.35,c.tall/this.h),this.aimSun();for(let p=0;p<r.length;p++)this.rest(this.shown[p]);n.begin();for(let p=0;p<r.length;p++){const u=this.shown[p];if(Math.abs(u.x-c.x)>=c.wide*.75)continue;const f=r[p],m=f.finished&&!u.falling&&o.place(p)<=3?Math.min(1,Math.max(0,(o.time-f.time)*2)):0;n.draw(p,u,e,m,o.countdown,a)}if(i&&Math.abs(i.x-c.x)<c.wide*.7){const p=this.shown[$i];p.x=i.x,p.y=i.y,p.z=i.z,p.pitch=i.pitch,p.turbo=i.turbo,p.vx=i.vx??0,p.vz=i.vz??0,p.vy=i.vy??0,p.falling=i.falling,p.fall=i.fall??0;const u=Math.max(0,Math.min(B-1,Math.round(p.z/K+(B-1)/2)));p.gap=Math.max(0,p.y-D(o.track,p.x,u)),p.grounded=p.gap<.1,this.rest(p),n.draw($i,p,e)}if(n.end(),e>0&&!a){for(let p=0;p<r.length;p++)Math.abs(this.shown[p].x-c.x)<c.wide*.7&&this.show.emit(p,this.shown[p],r[p],n.bodies[p],e);o.phase==="race"&&this.show.wind(d,e)}this.show.calm(l.y-h,o.phase==="done",e),this.scenery.frame(o,c,this.clock,e,this.show.excite),this.landing.update(o.track,r[0],l,!c.preview&&o.phase==="race"),this.terrain.frame(c,this.shown,r.length,this.landing),this.fx.frame(e,c),this.mid.x=c.x,this.lights.frame(this.clock,this.mid),this.renderer.info.reset(),this.renderer.render(this.scene,c.camera)}rest(t){if(t.up=0,!t.grounded||t.falling)return;const e=this.race.track,i=Math.max(0,Math.min(B-1,Math.round(t.z/K+(B-1)/2))),a=Math.sin(t.pitch)*I,o=Math.cos(t.pitch)*I;t.up=Math.max(0,D(e,t.x-o,i)+a-t.y,D(e,t.x+o,i)-a-t.y)}aimSun(){const t=this.eye,e=this.sun,i=e.shadow.camera,a=t.wide*.56+3;Math.abs(i.right-a)>.6&&(i.left=-a,i.right=a,i.top=15,i.bottom=-13,i.near=20,i.far=100,i.updateProjectionMatrix());const o=i.right*2/e.shadow.mapSize.x;e.target.position.set(Math.round(t.x/o)*o,0,-2),e.position.copy(ot.uSunDir.value).multiplyScalar(60).add(e.target.position)}get cheer(){return this.scenery.cheer}screen(t,e,i,a){this.eye.toScreen(t,e,i,this.w,this.h,a)}playerMarker(t){const e=this.riders.bodies[0].helmet;this.screen(e.x,e.y,e.z,t)}get hero(){return this.shown[0]}}const Gr=new URLSearchParams(location.search),Or=matchMedia("(pointer: coarse)").matches,Dr=Or?"":"SPACE gas   ·   SHIFT turbo   ·   ↑ ↓ lanes   ·   ← → tilt the bike";let X="menu",V=0,nt="250",R=new Ce({def:q[0],bike:nt,grid:!1}),ya=new Le(Xt.good,5),rt=q[0],Ut=new ha(null),zs=0,Te=!1,ut=!1,Se=1,Is=0;const Lt={gas:!1,turbo:!1,lean:0,steer:0},As={x:0,y:0,z:0,pitch:0,falling:!1,turbo:!1},ns=new yn,ze=new Yn,me=new un;me.load();me.pieces.length||(me.pieces=["B","M","R","K","E","N","G","F","A"]);const Y=new Za({gameId:"turbo-ridge",title:"Turbo Ridge",eyebrow:"Motocross",subtitle:"",accentColor:"#ff6a1a",stageCount:q.length,controlsHint:"",onStartStage:s=>{V=s,Yt(q[s])},onRetry:()=>Yt(rt),onNext:()=>ka(),onPauseToggle:s=>{X==="race"&&!ut&&bt.setPaused(s)}});Cn();const Ys=document.createElement("link");Ys.rel="icon";Ys.href="../art/turbo-ridge/card-canyon.jpg";document.head.append(Ys);Y.hideModal();Y.showTitleScreen=()=>{Y.hideModal(),rs()};const Fe=new Ka;Fe.mountTouchControls(Y.appEl,{layout:"race",actionALabel:"TURBO",jumpLabel:"GAS",accentColor:"#ff6a1a"});const H=new En,_i=Y.appEl.querySelector('[aria-label="Toggle audio"]');_i.onclick=()=>{H.unlock(),_i.textContent=W.toggleMute()?"🔇":"🔊"};Y.appEl.querySelector('[aria-label="Pause"]').onclick=()=>{X==="race"&&!ut&&bt.setPaused(!0)};const gt=new Ir(Y.canvasMount),ct=new Kn(Y.stageWrap),Ee=new Zn(Y.stageWrap,{look:s=>{H.click(),!(s===V&&rt===q[s])&&(V=s,Pe(q[s]),Ee.update(V,nt))},race:()=>{H.click(),Yt(q[V])},build:()=>{H.click(),_r()},bike:s=>{H.click(),nt=s,Ee.update(V,nt),Pe(q[V])}}),jr=new Fn(Y.stageWrap,me,{changed:s=>{H.click(),Ma(s)},ride:()=>{H.click(),Yt($r())},close:()=>{H.click(),rs()}}),wa=new Jn(Y.stageWrap,{retry:()=>Yt(rt),next:()=>ka(),menu:()=>rs()}),ue=P("div","tr-loading");Y.stageWrap.append(ue);function Qs(s){X=s,Ee.show(s==="menu"),jr.show(s==="edit"),ct.show(s==="race"),wa.hide(),Y.hideModal(),Y.appEl.classList.toggle("tr-idle",s!=="race"),gt.eye.raise=s==="edit"?.33:0,gt.eye.preview=s==="menu"}const qr='<div class="tr-out">Turbo Ridge</div>';async function Zs(s){const t=++zs;if(R=s,gt.shows(s))gt.restart(s,nt);else{Te=!1,ue.innerHTML=qr,ue.classList.remove("is-off","is-bad");try{if(!await gt.open(s,nt)||t!==zs)return!1}catch(e){return t!==zs||(console.error(e),ue.innerHTML='<div class="tr-out">Could not load the track. Please try again.</div>',ue.classList.add("is-bad")),!1}}return ue.classList.add("is-off"),Te=!0,!0}function rs(){H.reset(),Qs("menu"),bt.setPaused(!1),Ee.update(V,nt),Pe(q[V])}function Pe(s){rt=s,ya=new Le(Xt.good,5);const t=new Ce({def:s,bike:nt,grid:!1,rivals:!1});t.riders[0].vx=15,t.riders[0].x=12,Zs(t)}function Yt(s){Qs("race"),rt=s,ut=!1,Se=1,H.reset(),Fe.clear(),Lt.gas=Lt.turbo=!1,Lt.lean=Lt.steer=0,ns.reset(),ze.reset();const t=new Ce({def:s,bike:nt});Ut=new ha(Ks(is(s.pieces,s.laps),nt)),ct.start(t.track,Dr),bt.setPaused(!1),Zs(t)}function ka(){V=(V+1)%q.length,Yt(q[V])}function $r(){const s=me.toDef();return s.medals=on(s).medals,s}function _r(){H.reset(),Qs("edit"),Ma(0)}function Ma(s){const t=me.toDef();t.pieces.length||(t.pieces=["A"]);const e=new Ce({def:t,bike:nt,grid:!1,rivals:!1}),i=e.track.segments[Math.max(0,Math.min(s,t.pieces.length-1))],a=e.riders[0];Is=i.start-1,a.x=Is-5,a.lane=2,a.y=D(e.track,a.x,2),rt=t,Zs(e)}function Sa(s,t=R.riders[0].x){if(gt.on(s),X==="race"&&(H.on(s),s.kind==="light"&&ct.shout(String(4-(s.n??1)),"#ffb347"),s.kind==="go"&&ct.shout("GO!","#8dff9a"),s.id===0)){if(s.kind==="land"&&s.landing==="perfect")bt.hitStop(45),ct.pop("PERFECT!","#ffd34d",s.x,s.y,s.z);else if(s.kind==="fall")bt.hitStop(70),ct.pop("CRASH!","#ff8a7a",s.x,s.y,s.z);else if(s.kind==="holeshot")ct.shout("HOLESHOT!","#ffd34d");else if(s.kind==="cool")ct.pop("COOL!","#8ff0ff",s.x,s.y,s.z,.7);else if(s.kind==="cooked")ct.pop("OVERHEATED!","#ff8a7a",s.x,s.y,s.z,1.3);else if(s.kind==="lap"){const e=(s.n??2)-1;ze.cross(R.track.lap*e,t,s.x,R.time,Ut,!1),ct.split(e,ze.laps[e-1],e+1===rt.laps)}else if(s.kind==="finish"){const e=R.riders[0];ze.cross(R.track.total,t,s.x,e.time,Ut,!0),ns.finish(e,e.time),ct.shout("FINISH!","#ffd34d")}}}function Vi(s){ut=!0,H.reset(),Fe.clear(),ct.show(!1),Y.appEl.classList.add("tr-idle");const t=R.result(),e=R.riders[0],i=t?.time??R.time,a=s||!t?0:t.stars,o=is(rt.pieces,rt.laps),n=Ks(o,nt)?.time??NaN;let r=!1;if(t&&!s&&(r=ns.saveIfBest(o,nt,i),q[V]===rt&&a>0)){const l=Math.max(0,Math.round((rt.medals[2]*1.4-i)*200))+(7-t.place)*500+t.perfects*100;U.recordStageClear("turbo-ridge",V,l,a,i*1e3)}navigator.userActivation?.hasBeenActive&&H.result(a>0),wa.show({def:rt,bike:nt,splits:ze,time:i,place:t?.place??R.place(0),stars:a,perfects:e.perfects,falls:e.falls,delta:s?NaN:i-n,record:r,late:s,next:q[V]===rt})}function Vr(){const s=Fe.sample(O);s.pausePressed&&!ut&&bt.setPaused(!0),Lt.gas=s.jumpHeld,Lt.turbo=s.actionAHeld,Lt.lean=Math.abs(s.moveX)>.3?s.moveX:0,Lt.steer=s.up?-1:s.down?1:0}const bt=new Ya({fixedUpdate(){if(!Te||X==="race"&&ut)return;if(X==="edit"){const e=R.riders[0];e.vx=Math.max(0,(Is-e.x)*3),e.x+=e.vx*O,e.y=D(R.track,e.x,e.lane),e.pitch=Math.atan2(D(R.track,e.x+.7,e.lane)-D(R.track,e.x-.7,e.lane),1.4),gt.stepped();return}if(X==="race"){if(Vr(),bt.isPaused())return}else ya.drive(R.riders[0],R,Lt);const s=R.riders[0].x;R.step(Lt),gt.stepped();for(const e of R.drain())Sa(e,s);const t=R.riders[0];if(X==="menu"){t.finished&&R.time>t.time+3&&Pe(rt);return}R.phase==="race"&&!t.finished&&ns.record(t,R.time),t.finished&&R.time-t.time>=1.7?Vi(!1):R.remaining<=0&&Vi(!0)},render(s,t){if(!Te)return;const e=bt.isPaused(),i=X==="race"&&ut;i?Se=1:e||(Se=s);const a=R.time+(Se-1)*O,o=!i&&X==="race"&&R.phase==="race"&&Ut.valid&&a<Ut.duration&&Ut.at(a,As);gt.frame(Se,e?0:t,o?As:null,i);const n=R.riders[0];if(X==="race"&&!ut){const r=Ut.valid&&R.phase==="race"?Ut.timeAt(n.x):NaN;ct.frame(R,gt,e?0:t,o?As.x:NaN,R.time-r)}H.frame(R.riders,gt.cheer,X!=="race"||ut,e,t)},onPauseChange(s){if(s&&H.silence(),X==="race"&&!ut){if(Fe.clear(),s){Y.showPauseModal();const t=Y.appEl.querySelector(".r5-modal p");t&&(t.textContent="Lean back over bars. Match the landing slope for a boost. Blue strips cool the engine.")}}else s&&(X!=="race"||ut)&&document.addEventListener("visibilitychange",()=>bt.setPaused(!1),{once:!0})}});window.addEventListener("keydown",s=>{X==="race"&&!s.repeat&&H.unlock();const t=s.target instanceof HTMLButtonElement?s.target:null,e=!!t&&t.matches(".tr-track.is-on, .tr-bike.is-on");if(X==="menu"&&!s.repeat){if((s.code==="Enter"||s.code==="Space")&&(!t||e)){s.preventDefault(),H.click(),Yt(q[V]);return}const i=s.code==="ArrowRight"?1:s.code==="ArrowLeft"?-1:0;i&&(H.click(),t?.blur(),V=(V+i+q.length)%q.length,Ee.update(V,nt),Pe(q[V]))}});window.addEventListener("pointerdown",()=>H.unlock());bt.start();rs();Gr.has("probe")&&Object.assign(window,{probe:{view:gt,loop:bt,OPTIONS:wt,TRACKS:q,Driver:Le,SKILLS:Xt,race:()=>R,mode:()=>X,ready:()=>Te,ended:()=>ut,start:s=>{V=s,Yt(q[s])},event:Sa}});
