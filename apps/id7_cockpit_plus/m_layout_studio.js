'use strict';
// Draw actual overlay pixels when available; the native BMW base is illustrative.
const {DEFAULT_LAYOUT}=require('./layout_config');
const groups={turn_card:'guidance_turn_card',turn_card_text:'guidance_turn_card',eta_pill:'eta_pill',speed_overlay:'speed',gear_d:'gear_d',cluster_all:'below_speed',hud_all:'hud_main'};
const offsets={turn_card:['turnCardNudgeX','turnCardNudgeY'],turn_card_text:['turnCardTextOffsetX','turnCardNudgeY'],eta_pill:['etaPillNudgeX','etaPillNudgeY'],speed_overlay:['speedOverlayNudgeX','speedOverlayNudgeY'],gear_d:['gearNudgeX','gearNudgeY'],cluster_all:['clusterNudgeX','clusterNudgeY'],hud_all:['hudNudgeX','hudNudgeY']};
const sample={guidance_turn_card:'350 m  >',eta_pill:'19:45  |  12 km',speed:'88 km/h',gear_d:'D',below_speed:'12.5 kWh',hud_main:'88 km/h',hud_nav:'350 m  >',hud_road:'Av. Principal'};
function draw(cv,x,y,w,h,hud,settings,layers,text,record){
 const W=hud?800:1920,H=hud?480:720,scale=Math.min((w-16)/W,(h-36)/H),sw=W*scale,sh=H*scale,ox=x+(w-sw)/2,oy=y+24;
 cv.roundRect(x,y,w,h,10,'#090d13');text(cv,hud?'HUD | pre-visualizacao':'DKOMBI 1920 x 720 | pre-visualizacao',x+12,y+18,18,'#c7d7e5');
 cv.fillRect(ox,oy,sw,sh,'#15222d');
 if(!hud&&cv.line){cv.line(ox+sw*.24,oy+sh,ox+sw*.46,oy,3,'#334c62');cv.line(ox+sw*.76,oy+sh,ox+sw*.54,oy,3,'#334c62');if(cv.arc){cv.arc(ox+sw*.22,oy+sh*.52,sh*.38,sh*.39,120,300,'#40778f');cv.arc(ox+sw*.78,oy+sh*.52,sh*.38,sh*.39,240,420,'#40778f');}}
 const target=settings.get('posTarget'),selected=groups[target]||(hud?'hud_main':'guidance_turn_card');
 const source=layers||{};let count=0,found=false;
 Object.keys(source).forEach(k=>{const l=source[k];if(!l||!l.rect||!l.visible||(hud?l.target!=='hud':l.target!=='panel'))return;const r=l.rect;const xx=ox+r.x*scale,yy=oy+r.y*scale,ww=r.w*scale,hh=r.h*scale;if(xx<ox||yy<oy||xx+ww>ox+sw+.1||yy+hh>oy+sh+.1)return;let painted=false;
 if(record&&typeof cv.image==='function'&&l.cv&&l.cv.d&&l.cv.d.length===r.w*r.h*4){const id=0x4d430000+Object.keys(source).indexOf(k);const pw=Math.max(1,Math.round(ww)),ph=Math.max(1,Math.round(hh));if(pw*ph<=160000){const pix=Buffer.alloc(pw*ph*4);for(let py=0;py<ph;py++)for(let px=0;px<pw;px++){const si=(Math.min(r.h-1,Math.floor(py*r.h/ph))*r.w+Math.min(r.w-1,Math.floor(px*r.w/pw)))*4;const di=(py*pw+px)*4;pix[di]=l.cv.d[si];pix[di+1]=l.cv.d[si+1];pix[di+2]=l.cv.d[si+2];pix[di+3]=l.cv.d[si+3];}record.setImage(id,pw,ph,pix);cv.image(id,xx,yy,ww,hh);painted=true;}}
 if(!painted){cv.fillRect(xx,yy,ww,hh,k===selected?'#345d79':'#203d4e');if(sample[k]&&ww>=42&&hh>=13)text(cv,sample[k],xx+3,yy+Math.min(hh-2,18),Math.max(11,Math.min(18,hh*.55)),'#fff');}
 if(k===selected){found=true;if(cv.strokeRoundRect)cv.strokeRoundRect(xx,yy,ww,hh,3,2,'#ff5368');}count++;});
 if(!found){const r=hud?{x:136,y:100,w:268,h:100}:DEFAULT_LAYOUT[selected]||DEFAULT_LAYOUT.guidance_turn_card;const keys=offsets[target]||[],dx=Number(settings.get(keys[0]))||0,dy=Number(settings.get(keys[1]))||0;const xx=ox+Math.max(0,Math.min(W-r.w,r.x+dx))*scale,yy=oy+Math.max(0,Math.min(H-r.h,r.y+dy))*scale;cv.fillRect(xx,yy,r.w*scale,r.h*scale,'#345d79');if(sample[selected]&&r.w*scale>42)text(cv,sample[selected],xx+3,yy+Math.min(r.h*scale-2,16),13,'#fff');}
 text(cv,count?'Camadas ativas | base ilustrativa':'Exemplo ilustrativo | sem camada ativa',x+12,y+h-5,15,'#9eb3cc');
}
module.exports={draw};
