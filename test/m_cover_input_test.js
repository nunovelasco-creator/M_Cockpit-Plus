'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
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
