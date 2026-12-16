'use strict';
const assert=require('assert'),EventEmitter=require('events');
const {create}=require('../apps/id7_cockpit_plus/m_waze_advanced');
const calls=[];
const c=new EventEmitter();c.patch=new EventEmitter();
const values={shownOn:'cluster',hudSizeText:'57%',hudSizeStep:5,hudPositionText:'Centre',hudKeepShown:false,turnCard:'bottom',hideGuidance:false,guidanceUnavailable:false,zoomText:'160 dpi',cardText:'shown',mapText:'original',aaStatusText:'original',restartText:'restart'};
for(const k of Object.keys(values))c[k]=()=>values[k];
for(const k of ['canChooseShownOn','canChangeHudSize','canCentreHud','canKeepHud','canSetTurnCard','canShowTurnCardExample','canZoom','canToggleCard','canEnable','canDisable','canEnableAa','canDisableAa','canRestart'])c[k]=()=>true;
for(const k of ['setWriteTarget','open','close','showOn','setHudSizeStep','moveHud','centreHud','toggleHudKeep','nextTurnCard','showTurnCardExample','toggleGuidance','zoom','toggleCard','enableMap','disableMap','enableAa','disableAa','requestRestart'])c[k]=(...a)=>calls.push([k,...a]);
const p={own:false,settled:()=>true,canChooseOwn:()=>true,writeTarget:()=>({}),confirmWrite:()=>Promise.resolve(true),loading:()=>false,start:()=>calls.push(['start']),stop:()=>calls.push(['stop']),load:()=>calls.push(['load']),setOwn:v=>calls.push(['setOwn',v])};
const a=create({control:c,profiles:p});
assert(a.rows().every(r=>!r.enabled));a.visible(true);
const rows=a.rows();assert(rows.length>=20);assert(rows.every(r=>r.enabled));
for(const r of rows){const n=calls.length;a.execute(r.id);if(r.confirm){assert.strictEqual(calls.length,n);a.execute(r.id,true);}assert.strictEqual(calls.length,n+1,r.id);}
assert(calls.some(x=>x[0]==='zoom'&&x[1]===10));assert(calls.some(x=>x[0]==='zoom'&&x[1]===-10));
a.close();assert(a.rows().every(r=>!r.enabled));const n=calls.length;a.execute('cp-apply',true);assert.strictEqual(calls.length,n);
console.log('PASS all advanced Waze action dispatch, confirmation and lifecycle');
