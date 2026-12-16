'use strict';
// Read-only client of official Maps on Cluster patch daemon.
// Never sends patch, reboot or profile writes.
const net=require('net');
function create(connect=net.connect, now=Date.now){
 let state={state:'unavailable'}, last=0, pending=false;
 function refresh(){
  if(pending||now()-last<3000)return;
  last=now();pending=true;
  let socket, timer, buf='',done=false;
  function finish(value){if(done)return;done=true;pending=false;clearTimeout(timer);state=value;if(socket)socket.destroy();}
  try{
   socket=connect('/dev/shm/waze-on-cluster/patch.sock');
   timer=setTimeout(()=>finish({state:'timeout'}),2000);
   socket.setEncoding('utf8');
   socket.on('connect',()=>socket.write(JSON.stringify({cmd:'status'})+'\n'));
   socket.on('error',()=>finish({state:'unavailable'}));
   socket.on('close',()=>finish({state:'unavailable'}));
   socket.on('data',chunk=>{
    buf+=chunk;if(buf.length>65536)return finish({state:'invalid'});
    let i;while((i=buf.indexOf('\n'))>=0){
     const line=buf.slice(0,i);buf=buf.slice(i+1);
     try{const msg=JSON.parse(line);if(msg.ev==='status')return finish(msg);}catch(e){}
    }
   });
  }catch(e){finish({state:'unavailable'});}
 }
 return {refresh,status:()=>state};
}
module.exports={create};
