'use strict';
const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path');
const app=require('../apps/id7_cockpit_plus/app.json'),p=require('../apps/id7_cockpit_plus/m_premium_ui');
const kit=path.join(__dirname,'../vendor/cauliflowermossgrape-idrive7-apps/kit/runtime');
const runtime=fs.readFileSync(path.join(kit,'mgu.js'),'utf8'),match=runtime.match(/class Settings[\s\S]*?\n}\n/);
assert(match,'real Settings class');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mc-menu-'));
const Settings=new Function('fs','path','DATA_DIR','log',match[0]+'\nreturn Settings;')(fs,path,dir,{warn:m=>{throw Error(m);},error:m=>{throw Error(m);}});
const settings=new Settings(app.settings);
const actions={},seen=new Set(),clicked=new Set();
for(const sc of app.screens)for(const e of [].concat(sc.items||[],Array.isArray(sc.settings)?sc.settings:[]))if(Array.isArray(e)&&['button','tworow','checkbox'].includes(e[0]))actions[e[1]]=()=>{};
let foreground=true;
const ui=p.create({spec:app,settings,rows:{},actions,action:id=>clicked.add(id),native:()=>{},close:()=>{},canSelect:()=>foreground});
const cv={own:true,fillRect(){},roundRect(){},text(){}};
const draw=()=>{ui.draw(cv);for(const q of cv.targets){assert(q.x>=0&&q.y>=0&&q.x+q.w<=1600&&q.y+q.h<=520,q.key+' bounds');}assert.strictEqual(new Set(cv.targets.map(q=>q.key)).size,cv.targets.length);return cv.targets;};
const hit=k=>{const q=draw().find(q=>q.key===k);assert(q,'Missing '+k+' in '+JSON.stringify(ui.state()));q.run();};
const allKeys=new Map(app.settings.map(s=>[s.key,s]));
try{
 for(const page of ui.pages()){
   ui.open(page);
   for(let round=0;round<20;round++){
     const targets=draw().slice(),state=ui.state();
     for(const q of targets){
       if(!q.key.startsWith('setting-'))continue;
       const key=q.key.slice(8),st=allKeys.get(key);assert(st,key);seen.add(key);
       if(st.type==='bool'){const before=settings.get(key);hit(q.key);assert.strictEqual(settings.get(key),!before);hit(q.key);assert.strictEqual(settings.get(key),before);continue;}
       let list=st.options?st.options.map(x=>x[0]):st.steps;
       if(key==='posTarget'&&page==='CLUSTER_EDITOR')list=list.filter(v=>!['hud_all','map_zoom','map_fade'].includes(v));
       if(!list||!list.length)continue;
       const before=settings.get(key);
       for(let n=0;n<list.length;n++){
         hit(q.key);for(let i=0;i<Math.floor(n/6);i++)hit('next');hit('option-'+(n%6));assert.strictEqual(settings.get(key),list[n],key+' choice '+n);assert.strictEqual(ui.state().page,state.page);assert.strictEqual(ui.state().index,state.index);
       }
       settings.set(key,before);
     }
     if(page==='GENERAL'&&round===0){hit('system-config');continue;}
     if(!draw().some(q=>q.key==='next'))break;
     hit('next');
   }
 }
 const hidden=new Set(['hudNudgeX','hudNudgeY','clusterNudgeX','clusterNudgeY','turnCardNudgeX','turnCardNudgeY','etaPillNudgeX','etaPillNudgeY','speedOverlayNudgeX','speedOverlayNudgeY','gearNudgeX','gearNudgeY']);
 for(const st of app.settings)assert(seen.has(st.key)||hidden.has(st.key),'Unreachable setting '+st.key);
 ui.open('CLUSTER');hit('action-BTN_SPEED_MENU');assert.strictEqual(ui.state().page,'CLUSTER'); // mock actions do not navigate; real bindings tested by head-unit suite
 ui.open('MAIN');const stale=draw().find(q=>q.key==='shortcut-1');hit('rail-HUD');if(stale){stale.run();assert.strictEqual(ui.page(),'HUD');}
 ui.open('MAIN');foreground=false;const mode=settings.get('mapHostMode');hit('home-fullview');assert.strictEqual(settings.get('mapHostMode'),mode);hit('dashboard-map');assert.strictEqual(ui.page(),'MAIN');foreground=true;
 hit('dashboard-map');assert.strictEqual(ui.page(),'COCKPIT_NAV');hit('setting-mapHostMode');
 const nativeIndex=allKeys.get('mapHostMode').options.findIndex(o=>o[0]==='native');assert(nativeIndex>=0);
 foreground=false;hit('option-'+nativeIndex);assert.strictEqual(settings.get('mapHostMode'),mode);assert.strictEqual(ui.state().choice,'mapHostMode');foreground=true;
 hit('option-'+nativeIndex);assert.strictEqual(settings.get('mapHostMode'),'native');
 ui.open('APPEARANCE');hit('setting-mUiSkin');hit('option-2');assert.strictEqual(settings.get('mUiSkin'),'light');
 hit('setting-mUiTexture');hit('option-4');assert.strictEqual(settings.get('mUiTexture'),'hexa');
 const persisted=new Settings(app.settings);assert.strictEqual(persisted.get('mUiSkin'),'light');assert.strictEqual(persisted.get('mUiTexture'),'hexa');assert.strictEqual(persisted.get('mapHostMode'),'native');
 console.log('Menu coverage: '+seen.size+' direct settings, '+hidden.size+' position parameters controlled by editor; all listed choices and real Settings persistence passed');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
