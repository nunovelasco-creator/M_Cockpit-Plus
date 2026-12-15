'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
// Match the build-time module layout used by the original integration suite.
const Module=require('module');
const vendor=path.join(__dirname,'../vendor/cauliflowermossgrape-idrive7-apps');
const originalLoad=Module._load;
Module._load=function(req,parent,isMain){
 if(req.startsWith('./kit/'))return originalLoad.call(this,path.join(vendor,'kit/runtime',req.slice(6)),parent,isMain);
 if(req==='./redline_hud_nav')return originalLoad.call(this,path.join(vendor,'apps/redline/hud-nav.js'),parent,isMain);
 if(req==='./redline_nav')return originalLoad.call(this,path.join(vendor,'apps/redline/nav.js'),parent,isMain);
 return originalLoad.call(this,req,parent,isMain);
};
const {parseMediaPlayerMetadata,MediaTracker}=require('../apps/id7_cockpit_plus/media_tracker');
const png=fs.readFileSync(path.join(__dirname,'../apps/id7_cockpit_plus/icon.png'));
for(const value of [png,{data:{bytes:Array.from(png)}},'data:image/png;base64,'+png.toString('base64')]){
 const parsed=parseMediaPlayerMetadata({title:'Track',artist:'Artist',coverArt:value});
 assert(parsed.coverBytes&&parsed.coverBytes.equals(png));
}
assert.strictEqual(parseMediaPlayerMetadata({title:'Track',artwork:{uri:'file:///tmp/album.png'}}).coverFile,'file:///tmp/album.png');
const tracker=new MediaTracker();
assert(tracker.feedHmiCoverArt({coverArt:png},true));
assert.strictEqual(tracker.artworkDiag.status,'decoded');
const bad=Buffer.alloc(64);bad[0]=255;bad[1]=216;
assert.strictEqual(tracker.feedHmiCoverArt({coverArt:bad},true),false);
assert.strictEqual(tracker.artworkDiag.status,'decode failed');assert(tracker._coverPending);
tracker.stop();
console.log('Cover input, decode failure and diagnostics passed');

const direct=new MediaTracker();
assert(direct.feedHmiCoverArt(png,true));
assert(direct.feedHmiCoverArt(Array.from(png,b=>b>127?b-256:b),true));
assert(direct.feedHmiCoverArt({byteBufferValue:png},true));
assert.strictEqual(direct.artworkDiag.decoded,3);
assert.strictEqual(direct.feedHmiCoverArt(null,true,true),false);
assert.strictEqual(direct.artworkDiag.empty,1);
direct.stop();
const numeric=parseMediaPlayerMetadata([{key:'3',value:'Track'},{key:'5',value:'Artist'},{key:'18',value:{bytes:Array.from(png)}}]);
assert(numeric.coverBytes.equals(png));assert.strictEqual(numeric.title,'Track');
const retry=new MediaTracker();
retry.feedMediaPlayerState('PLAYING',Date.now(),'CarPlayMedia');
retry.feedMediaPlayerMetadata({title:'Track',artist:'Artist'},Date.now(),'CarPlayMedia');
let gets=0;
retry._mpSubs=[{inst:'CarPlayMedia',sub:{proxy:{getValue:(k)=>{gets++;assert.strictEqual(k,'currentItemMetadata');return Promise.resolve({title:'Track',artist:'Artist',coverArt:png});}}}}];
retry._queryCoverArtNow();
setTimeout(()=>{assert.strictEqual(gets,1);assert(retry.cover);assert.strictEqual(retry.artworkDiag.decoded,1);retry.stop();console.log('Direct payload, signed bytes, numeric metadata and active-source retries passed');},200);
