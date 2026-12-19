'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const app=require('../apps/id7_cockpit_plus/app.json'),premium=require('../apps/id7_cockpit_plus/m_premium_ui'),dash=require('../apps/id7_cockpit_plus/m_dashboard_v2');
const kit=path.join(__dirname,'../vendor/cauliflowermossgrape-idrive7-apps/kit/runtime'),record=require(path.join(kit,'record')),fonts=require(path.join(kit,'fonts')),Canvas=require(path.join(kit,'canvas')).Canvas;
const cache=fs.mkdtempSync(path.join(os.tmpdir(),'mc-v2-reference-'));
const values={};app.settings.forEach(s=>values[s.key]=s.default);
const settings={get:k=>values[k],set:(k,v)=>{values[k]=v;},display:k=>String(values[k]),cycle:k=>{values[k]=!values[k];}};
const actions={};app.screens.forEach(s=>[].concat(s.items||[],Array.isArray(s.settings)?s.settings:[]).forEach(e=>{if(Array.isArray(e)&&e[0]==='button')actions[e[1]]=()=>{};}));
let data={telemetry:{speedKmh:0,stage:'P',soc:78,erangeKm:25},demo:true,now:new Date(2026,11,17,21,24)};
const ui=premium.create({spec:app,settings,rows:{},actions,action:()=>{},native:()=>{},close:()=>{},record,dashboard:()=>data});
assert.deepStrictEqual([dash.metrics({}).speed,dash.metrics({}).gear,dash.metrics({}).socText,dash.metrics({}).rangeText],['--','--','--','--']);
assert.strictEqual(dash.metrics(data).speed,'0');assert.strictEqual(dash.metrics(data).socText,'78%');assert.strictEqual(dash.metrics(data).rangeText,'25 km');assert.strictEqual(dash.metrics({telemetry:{speedKmh:0,soc:0,erangeKm:0,stage:'P'}}).socText,'0%');
assert.strictEqual(dash.metrics({telemetry:{speedKmh:-1,soc:101,erangeKm:NaN,stage:'unknown'}}).speed,'--');
function render(page,file){
 ui.open(page);const r=new record.Recorder(1600,520,{textScale:1.2});r.own=true;r.place={immersive:true};ui.draw(r);
 for(const b of r.targets)assert(b.x>=70&&b.y>=67&&b.x+b.w<=1600.01&&b.y+b.h<=600.01,b.key+' outside owned fullscreen');
 assert.strictEqual(new Set(r.targets.map(t=>t.key)).size,r.targets.length);
 assert(r.atlases.size>0,'Missing glyph atlas');
 if(file&&process.env.M_COCKPIT_PREVIEW_DIR){
  const cv=new Canvas(1600,600);record.play(r.words(),cv);const full=new Canvas(1920,720);full.drawImage(cv.d,1600,600,0,0,1920,720);
  fs.mkdirSync(process.env.M_COCKPIT_PREVIEW_DIR,{recursive:true});fs.writeFileSync(path.join(process.env.M_COCKPIT_PREVIEW_DIR,file),full.png());
 }
 return r;
}
try{
 require('../apps/id7_cockpit_plus/bmw_font').installStockBmwFonts(fonts,{cacheDir:cache,fontDir:path.join(__dirname,'../apps/id7_cockpit_plus')});
 let r=render('MAIN','01-dashboard-DEMO.png');
 for(const id of [dash.ART.hero,dash.ART.gauge,dash.ART.cluster,dash.ART.hud])assert(r.images.has(id),'Approved artwork not rendered: '+id);
 for(const key of ['rail-MAIN','rail-CLUSTER','rail-HUD','rail-MEDIA_MENU','rail-BMW_FUNCTIONS','rail-APPEARANCE','rail-GENERAL','dashboard-map','dashboard-cluster','dashboard-hud','dashboard-media','shortcut-1','shortcut-2','home-fullview','home-theme','custom-home'])assert(r.targets.some(b=>b.key===key),key);
 r.targets.find(b=>b.key==='shortcut-1').run();assert.strictEqual(ui.page(),'DRIVE_PROFILES');
 r=render('MAIN');r.targets.find(b=>b.key==='shortcut-2').run();assert.strictEqual(ui.page(),'AVAS');
 // Native artwork cache must refresh even if the provider reuses its revision.
 const registered=[];
 const fakeRecord={imageById:new Map(),setImage(id,w,h,d){this.imageById.set(id,true);registered.push(Buffer.from(d));}};
 const art=dash.createArt(fakeRecord),cv={image(){}};
 const reused={coverRev:1,cover:{w:1,h:1,d:Buffer.alloc(4,255)}};
 assert(art.cover(cv,reused,0,0,1,1));
 assert(art.cover(cv,reused,0,0,1,1));
 assert.strictEqual(registered.length,1,'Unchanged artwork must not be registered again');
 reused.cover.d.fill(42);
 assert(art.cover(cv,reused,0,0,1,1));
 assert.strictEqual(registered.length,2,'Changed pixels must refresh even with unchanged revision');
 assert.strictEqual(registered[1][0],42);
 // Exercise the real dashboard rendering path with controlled test fixtures.
 const cover={w:2,h:2,d:Buffer.alloc(16,255)};
 data={telemetry:{media:{active:true,playing:true,title:'Test track',artist:'Test artist',cover,coverRev:1}},demo:false};
 r=render('MAIN');assert(r.images.has(dash.ART.cover),'Active native media cover must render');
 data.telemetry.media.playing=false;
 r=render('MAIN');assert(r.images.has(dash.ART.cover),'Paused native media must retain its cover');
 data.telemetry.media.active=false;
 r=render('MAIN');assert(!r.images.has(dash.ART.cover),'Disconnected media must not render stale cover');
 data.telemetry.media={active:true,playing:true,cover:{w:2,h:2,d:Buffer.alloc(3)},coverRev:2};
 r=render('MAIN');assert(!r.images.has(dash.ART.cover),'Malformed cover must not render');
 data={telemetry:{},demo:false};render('MAIN','02-dashboard-no-data.png');
 for(const p of [['CLUSTER_EDITOR','03-editor-dkombi.png'],['HUD_EDITOR','04-editor-hud.png'],['MEDIA_MENU','05-multimedia.png'],['BMW_FUNCTIONS','06-bmw-functions.png'],['APPEARANCE','07-themes.png'],['HOME_CONFIG','08-quick-access.png']])render(p[0],p[1]);
 console.log('Approved V2 artwork, real/missing telemetry, seven navigation entries, five configurable tiles and native Recorder fullscreen previews passed');
}finally{fs.rmSync(cache,{recursive:true,force:true});}
