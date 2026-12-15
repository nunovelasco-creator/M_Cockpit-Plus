'use strict';
const assert=require('assert'),{SIZE_TARGETS:S,stepSize}=require('../apps/id7_cockpit_plus/m_size_controls');
const app=require('../apps/id7_cockpit_plus/app.json');
for(const id of Object.keys(S)){
 const c=S[id], spec=app.settings.find(s=>s.key===c.key);
 assert(spec);assert.strictEqual(c.default,spec.default);
 const values=spec.options?spec.options.map(e=>e[0]):spec.steps;
 assert.deepStrictEqual(c.values,values);
 assert.strictEqual(stepSize(c,c.values[0],-1),c.values[0]);
 assert.strictEqual(stepSize(c,c.values[c.values.length-1],1),c.values[c.values.length-1]);
}
assert.strictEqual(stepSize(S.speed_overlay,'standard',1),'large');
assert.strictEqual(stepSize(S.map_fade,52,-1),44);
const ui=app.screens.find(s=>s.name==='LAYOUT_POS');
for(const id of ['BTN_SIZE_MINUS','BTN_SIZE_PLUS','BTN_POS_LEFT','BTN_POS_RIGHT','BTN_POS_UP','BTN_POS_DOWN'])assert(ui.settings.some(e=>Array.isArray(e)&&e[1]===id));
console.log('Size controls and original bounds passed');
