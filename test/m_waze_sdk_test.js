'use strict';
const assert=require('assert');
const {sessionReader,IFACE,INSTANCE,FIELD}=require('../apps/id7_cockpit_plus/profile_sync');
(async()=>{
 let id='driver-one',event;
 const proxy={init:async()=>{},waitUntilAvailable:async()=>{},[FIELD]:{getValue:async()=>id},currentUserOnChange:{subscribe:async cb=>{event=cb;return 1;}}};
 const reader=sessionReader({buildTypedProxy:async(i,j)=>{assert.strictEqual(i,IFACE);assert.strictEqual(j,INSTANCE);return proxy;}},{info(){},warn(){}});
 let changed;reader.watch(v=>{changed=v;});
 assert.strictEqual(await reader(),'driver-one');
 await new Promise(resolve=>setImmediate(resolve));
 assert.strictEqual(typeof event,'function');
 id='driver-two';event({[FIELD]:id});assert.strictEqual(changed,id);assert.strictEqual(await reader(),id);
 id='invalid profile';await assert.rejects(reader());
 console.log('PASS official SessionManager typed SDK contract, profile changes and invalid profile rejection');
})().catch(e=>{console.error(e);process.exitCode=1;});
