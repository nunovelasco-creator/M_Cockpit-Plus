'use strict';
// A real RHMI state per navigation depth. The BMW HMI owns physical BACK;
// do not intercept FrontCCU button events, MENU, HOME or reopen after exit.
const names=['M_HOME'];for(let i=1;i<=8;i++)names.push('M_NAV_'+i);
function create(o){
 let active=null,observed=0,pending=null,reconciling=false,timer=null;
 function cancel(){if(timer!==null){clearTimeout(timer);timer=null;}pending=null;}
 function restore(d){reconciling=true;try{o.restore(d);}finally{reconciling=false;}}
 function select(n){active=n;o.select(n);}
 function observe(stack){
   if(!Array.isArray(stack))return;
   const top=stack.length?stack[stack.length-1]:null,depth=names.indexOf(top);
   if(depth<0){
     cancel();select(null);
     // A native settings screen or popup may be above our stack. Only reset
     // after all our states are absent; never reopen on MENU/HOME.
     if(!stack.some(n=>names.indexOf(n)>=0)){observed=0;restore(0);}
     return;
   }
   const prior=observed,expected=pending;
   observed=depth;select(top);
   if(expected!==null&&depth===expected){cancel();if(o.depth()!==depth)restore(depth);return;}
   if(expected!==null&&depth===prior)return; // old stack repeated while transition in flight
   cancel();
   // An unsolicited stack pop is the actual BMW BACK. Restore the internal
   // page/choice history, with no second close and no new native state.
   if(o.depth()!==depth)restore(depth);
 }
 function sync(){
   if(reconciling||!active||pending!==null)return;
   const want=o.depth();
   if(want===observed)return;
   if(want<0||want>=names.length||Math.abs(want-observed)!==1){restore(observed);return;}
   pending=want;
   timer=setTimeout(()=>{cancel();restore(observed);},2500);
   try{
     const req=want>observed?o.open(names[want]):o.close(names[observed]);
     Promise.resolve(req).catch(()=>{cancel();restore(observed);});
   }catch(e){cancel();restore(observed);}
 }
 return {observe,sync,ready:()=>active!==null&&pending===null,current:()=>active,dispose:cancel};
}
module.exports={create,names};
