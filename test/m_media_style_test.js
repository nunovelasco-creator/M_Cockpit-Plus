'use strict';
const assert=require('assert');
const style=require('../apps/id7_cockpit_plus/m_media_style');
const calls=[];
const cv={w:536,h:520,fillRect(x,y,w,h,c){calls.push({x,y,w,h,c});}};
assert(style.paintMediaFrame(cv,132,98,176));
assert(calls.length>10);
for(const a of calls){
 assert(a.x>=0&&a.y>=0&&a.x+a.w<=cv.w&&a.y+a.h<=cv.h);
 assert(!(a.x<308&&a.x+a.w>132&&a.y<274&&a.y+a.h>98),'must not paint cover pixels');
}
assert.strictEqual(style.paintMediaFrame(cv,0,0,176),false);
assert.strictEqual(style.paintMediaFrame(cv,132,98,200),false);
const app=require('../apps/id7_cockpit_plus/app.json'),repo=require('../mgu-repo.json');
assert.strictEqual(app.id,'id7_cockpit_plus');
assert.strictEqual(app.version,require('../package.json').version);
assert(app.settings.some(s=>s.key==='mediaMStyle'&&s.default===true));
assert.strictEqual(repo.components.find(c=>c.id===app.id).version,app.version);
console.log('M media frame bounds, artwork preservation and manifest checks passed');
