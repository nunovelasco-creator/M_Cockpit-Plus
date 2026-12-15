'use strict';
const scales=['compact','standard','large','xlarge'];
const SIZE_TARGETS={
 turn_card:{key:'turnCardScale',label:'Turn card size',values:scales,default:'standard'},
 eta_pill:{key:'etaPillScale',label:'ETA size',values:scales,default:'standard'},
 speed_overlay:{key:'speedScale',label:'Speedometer size',values:scales,default:'standard'},
 map_zoom:{key:'nativeMapZoom',label:'Native map zoom (%)',values:['100','110','120','130','140','150'],default:'140'},
 map_fade:{key:'mapBezelFeatherCustomPx',label:'FullView edge fade (px)',values:[28,36,44,52,60,68,76,84,96,108,120,130,145,160],default:52}
};
function stepSize(cfg,value,delta){
 const vals=cfg.values;
 let ix=vals.findIndex(v=>String(v)===String(value));
 if(ix<0)ix=vals.indexOf(cfg.default);
 const d=delta>0?1:delta<0?-1:0;
 return vals[Math.max(0,Math.min(vals.length-1,ix+d))];
}
module.exports={SIZE_TARGETS,stepSize};
