'use strict';
const assert=require('assert'),app=require('../apps/id7_cockpit_plus/app.json'),p=require('../apps/id7_cockpit_plus/m_premium_ui');
assert.strictEqual(app.screens[0].name,'M_HOME');assert.strictEqual(app.screens[0].kind,'canvas');
const values={};app.settings.forEach(s=>values[s.key]=s.default);
let cycled=null,called=null;
const actions={};app.screens.forEach(s=>[].concat(s.items||[],Array.isArray(s.settings)?s.settings:[]).forEach(e=>{if(Array.isArray(e)&&e[0]==='button')actions[e[1]]=()=>{};}));
const ui=p.create({spec:app,settings:{get:k=>values[k],display:k=>String(values[k]),cycle:k=>{cycled=k;},set:(k,v)=>{values[k]=v;}},rows:{},actions,action:id=>{called=id;},native:()=>{},close:()=>{}});
// Legacy shortcut migration must not overwrite an explicitly selected skin.
for(const skin of ['carbon','dark','light','performance']){
 const saved={...values,mUiSkin:skin};
 ['CLUSTER','HUD','MEDIA_MENU','WAZE','CLUSTER_EDITOR','HUD_EDITOR'].forEach((v,i)=>saved['homeShortcut'+(i+1)]=v);
 const opts={spec:app,settings:{get:k=>saved[k],set:(k,v)=>{saved[k]=v;}},rows:{},actions,action:()=>{},native:()=>{},close:()=>{}};
 p.create(opts);
 assert.strictEqual(saved.mUiSkin,skin,'Shortcut migration must preserve '+skin);
 assert.strictEqual(saved.homeShortcut1,'DRIVE_PROFILES');
 p.create(opts);
 assert.strictEqual(saved.mUiSkin,skin,'Reopening must preserve '+skin);
}
const cv={own:true,fillRect(){},roundRect(){},text(){}};
ui.open('GENERAL');ui.draw(cv);cv.targets.find(b=>b.key==='system-config').run();ui.draw(cv);assert(cv.targets.some(b=>b.key==='setting-enabled'));cv.targets.find(b=>b.key==='setting-enabled').run();assert.strictEqual(cycled,'enabled');
ui.open('LAYOUT_POS');ui.draw(cv);cv.targets.find(b=>b.key==='setting-posStep').run();ui.draw(cv);assert(cv.targets.some(b=>b.key==='option-0'));cv.targets.find(b=>b.key==='option-0').run();assert.strictEqual(values.posStep,'2');ui.draw(cv);let found=false;for(let i=0;i<5;i++){ui.draw(cv);for(const b of cv.targets){assert(b.x>=0&&b.y>=0&&b.x+b.w<=p.W&&b.y+b.h<=p.H);if(b.key==='action-BTN_SIZE_PLUS'){b.run();found=true;}}const n=cv.targets.find(b=>b.key==='next');if(!n)break;n.run();}assert(found);assert.strictEqual(called,'BTN_SIZE_PLUS');
const hit=k=>{ui.draw(cv);const t=cv.targets.find(b=>b.key===k);assert(t,'Missing '+k+' in '+JSON.stringify(ui.state()));t.run();};
ui.open('MAIN');hit('dashboard-map');assert.strictEqual(ui.page(),'COCKPIT_NAV');
const modes=app.settings.find(s=>s.key==='mapHostMode').options.map(o=>o[0]);
for(const mode of ['center_panel','fullview_dials','native']){hit('setting-mapHostMode');hit('option-'+modes.indexOf(mode));assert.strictEqual(values.mapHostMode,mode);assert.strictEqual(ui.page(),'COCKPIT_NAV');}
hit('back');assert.strictEqual(ui.page(),'MAIN');hit('home-fullview');assert.strictEqual(values.mapHostMode,'fullview_dials');hit('home-fullview');assert.strictEqual(values.mapHostMode,'center_panel');
hit('rail-BMW_FUNCTIONS');hit('bmw-waze');for(const mode of modes){hit('setting-mapHostMode');hit('option-'+modes.indexOf(mode));assert.strictEqual(values.mapHostMode,mode);assert.strictEqual(ui.page(),'WAZE');}
ui.open('MAIN');
values.homeShortcut1='off';ui.draw(cv);assert(!cv.targets.some(b=>b.key==='shortcut-1'));ui.open('HOME_CONFIG');ui.draw(cv);cv.targets.find(b=>b.key==='setting-homeShortcut1').run();ui.draw(cv);cv.targets.find(b=>b.key==='option-1').run();assert.strictEqual(values.homeShortcut1,'CLUSTER');ui.open('MAIN');hit('shortcut-1');assert.strictEqual(ui.page(),'CLUSTER');
ui.open('HUD_EDITOR');ui.draw(cv);assert.strictEqual(values.posTarget,'hud_all');assert(!cv.targets.some(b=>b.key==='setting-posTarget'));ui.open('CLUSTER_EDITOR');ui.draw(cv);assert.strictEqual(values.posTarget,'turn_card');assert(cv.targets.some(b=>b.key==='setting-posTarget'));ui.open('WAZE');ui.draw(cv);assert(cv.targets.some(b=>b.key==='setting-nativeMapZoom'));
cv.own=false;ui.draw(cv);assert.strictEqual(cv.targets.length,0);
console.log('Premium canvas navigation, settings, size action and native fallback passed');

const path=require('path'),os=require('os'),fs=require('fs');
const kit=path.join(__dirname,'../vendor/cauliflowermossgrape-idrive7-apps/kit/runtime');
const fonts=require(path.join(kit,'fonts')), {Recorder}=require(path.join(kit,'record'));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'mc-font-'));
try {
 require('../apps/id7_cockpit_plus/bmw_font').installStockBmwFonts(fonts,{cacheDir:tmp,fontDir:path.join(__dirname,'../apps/id7_cockpit_plus')});
 const atlas=fonts.get('m-cockpit-ui',24,'M_Cockpit Plus');
 assert(atlas&&atlas.atlasW>0&&atlas.atlasH>0&&atlas.glyphs[77]&&atlas.alpha.length>0,'Premium UI must have a complete atlas even after vector font hook');
 const rec=new Recorder(1600,520,{textScale:1.2});rec.own=true;rec.place={immersive:true};
 ui.open('MAIN');ui.draw(rec);
 assert(rec.atlases.size>0,'Real Recorder must emit glyph atlas commands');
 for(const b of rec.targets){assert(b.x>=70&&b.y>=67&&b.x+b.w<=1600&&b.y+b.h<=600,'Immersive targets must stay in the claimed area');}
 const {Display}=require(path.join(kit,'display'));
 const fake={gpu:{ready:true,screen:{w:1920,h:720},place(){}},screen:app.screens[0],layout:()=> 'full',ownable:()=>true,own:()=>true,_grab(){},_hmiBar(){},recorders:new Map(),log:{info(){}},buttons:()=>[],_layoutChanged(){}};
 Display.prototype._place.call(fake);
 assert.deepStrictEqual([fake.place.immersive,fake.place.scale,fake.place.ox,fake.place.oy,fake.place.extra],[true,1.2,0,0,80]);
 console.log('Real glyph atlas and immersive 1920x720 layout passed');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
