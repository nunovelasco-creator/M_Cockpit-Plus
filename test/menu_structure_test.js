'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const app=require('../apps/id7_cockpit_plus/app.json');
const names=new Set(app.screens.map(s=>s.name));assert.strictEqual(names.size,app.screens.length);
const seen=new Set(),keys=new Set(app.settings.map(s=>s.key));
for(const sc of app.screens)for(const e of sc.settings||[])if(typeof e==='string'){assert(keys.has(e),e);assert(!seen.has(e),e);seen.add(e);}
const expected={
 COCKPIT_NAV:['mapHostMode','nativeMapZoom','mapBezelFeather','mapBezelFeatherCustomPx'],
 NAV_GUIDE:['clusterTurnCard','turnCardScale','clusterEtaPill','etaPillScale'],
 SPEED_MENU:['clusterSpeedOverlay','speedFontStyle','speedScale'],
 MEDIA_MENU:['widgetMedia','mediaMStyle','mediaBackdrop','mediaShowAlbum'],
 TRIP_MENU:['widgetTrip','widgetTpms'],
 VITALS_MENU:['gearDisplay','cabinTempDisplay','brakeIndicator','hvSocGauge']
};
for(const name of Object.keys(expected)){const sc=app.screens.find(s=>s.name===name);assert(sc,name);for(const k of expected[name])assert(sc.settings.includes(k),name+': '+k);}
const main=fs.readFileSync(path.join(__dirname,'../apps/id7_cockpit_plus/main.js'),'utf8');
for(const pair of [['BTN_NAV_GUIDE','NAV_GUIDE'],['BTN_SPEED_MENU','SPEED_MENU'],['BTN_MEDIA_MENU','MEDIA_MENU'],['BTN_TRIP_MENU','TRIP_MENU'],['BTN_VITALS_MENU','VITALS_MENU']]){
 assert(app.screens.find(s=>s.name==='CLUSTER').settings.some(e=>Array.isArray(e)&&e[1]===pair[0]));assert(main.includes("['"+pair[0]+"', '"+pair[1]+"']"));
}
console.log('Categorized menu structure and setting uniqueness passed');
