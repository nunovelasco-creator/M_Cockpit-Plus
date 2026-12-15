'use strict';
// M-style independent RHMI canvas. No rendering, vehicle or signal permissions.
const W=1600,H=520;
const pages=['MAIN','GENERAL','CLUSTER','HUD','DIAG'];
const railNames=['Inicio','Geral','DKOMBI','HUD','Diagnostico'];
const titles={MAIN:'Centro de controlo',GENERAL:'Sistema e configuracao',UNITS:'Unidades e limites',ALERTS:'Teste de avisos',CLUSTER:'DKOMBI - configuracao',COCKPIT_NAV:'Mapa e FullView',NAV_GUIDE:'Navegacao e chegada',SPEED_MENU:'Velocimetro',MEDIA_MENU:'Multimedia e capas',TRIP_MENU:'Computador de bordo',VITALS_MENU:'Instrumentos e dados',LAYOUT_POS:'Posicao e tamanho',HUD:'Head-Up Display',DIAG:'Diagnostico em tempo real'};
const labels={TAB_GENERAL:'Sistema',TAB_CLUSTER:'DKOMBI',TAB_HUD:'HUD',BTN_DIAG:'Diagnostico',BTN_COCKPIT_NAV:'Mapa e FullView',BTN_NAV_GUIDE:'Navegacao e ETA',BTN_SPEED_MENU:'Velocimetro',BTN_MEDIA_MENU:'Multimedia e capas',BTN_TRIP_MENU:'BC e pneus',BTN_VITALS_MENU:'Instrumentos',BTN_LAYOUT_POS:'Posicao e tamanho',BTN_POS_LEFT:'- X',BTN_POS_RIGHT:'+ X',BTN_POS_UP:'- Y',BTN_POS_DOWN:'+ Y',BTN_SIZE_MINUS:'-',BTN_SIZE_PLUS:'+',BTN_SIZE_RESET:'Repor tamanho',BTN_POS_RESET_ONE:'Repor posicao',BTN_POS_RESET_ALL:'Repor todas as posicoes',BTN_MEDIA_REFRESH:'Atualizar capa',BTN_MEDIA_STOCK:'Cartao BMW + mapa nativo',BTN_MEDIA_FULLVIEW:'FullView + cartao M',BTN_SPEED_TO_POS:'Ajustar posicao e tamanho',BTN_NAV_TO_POS:'Ajustar posicao',BTN_HUD_TO_POS:'Ajustar HUD',BTN_MAP_TO_POS:'Ajustar mapa',BTN_UNITS_MENU:'Unidades e limites',BTN_ALERTS_MENU:'Teste de avisos'};
function rounded(cv,x,y,w,h,r,c){if(cv.roundRect)cv.roundRect(x,y,w,h,r,c);else cv.fillRect(x,y,w,h,c);}
function text(cv,s,x,y,n,col){cv.text(String(s||''),x,y,n,col,{literal:true});}
function fit(v,n){const s=String(v==null?'':v);return s.length>n?s.slice(0,n-3)+'...':s;}
function card(cv,b){
 rounded(cv,b.x,b.y+3,b.w,b.h-3,10,'#07090c');
 rounded(cv,b.x,b.y,b.w,b.h-3,10,b.active?'#e52b43':'#4a5058');
 rounded(cv,b.x+2,b.y+2,b.w-4,b.h-7,8,b.active?'#32242b':'#242a32');
 if(cv.card)cv.card(b.x+2,b.y+2,b.w-4,b.h-7,8,[[0,b.active?'#493035':'#343c45'],[.45,'#22272e'],[1,'#0d1117']]);
 cv.fillRect(b.x+12,b.y+4,b.w-24,1,'#d9f3ff60');
 ['#56bceb','#2654a9','#e52b43'].forEach((c,i)=>cv.fillRect(b.x+10+i*8,b.y+8,6,3,c));
 text(cv,fit(b.label,Math.max(3,Math.floor((b.w-28)/12))),b.x+15,b.y+(b.detail?b.h*.44:b.h/2+7),b.detail?23:24,'#edf2f8');
 if(b.detail)text(cv,fit(b.detail,Math.max(3,Math.floor((b.w-28)/10))),b.x+15,b.y+b.h*.76,18,'#a9c5d9');
}
function create(o){
 let page='MAIN',index=0,stack=[];
 const map={};o.spec.screens.forEach(s=>map[s.name]=s);
 const settings={};(o.spec.settings||[]).forEach(s=>settings[s.key]=s);
 function open(next){if(!map[next]||next==='M_HOME')return;if(next!==page)stack.push(page);page=next;index=0;if(o.onPage)o.onPage(page);}
 function back(){if(!stack.length){if(page!=='MAIN'){page='MAIN';index=0;if(o.onPage)o.onPage(page);}else o.close();return;}page=stack.pop();index=0;if(o.onPage)o.onPage(page);}
 function root(next){stack=[];page=next;index=0;if(o.onPage)o.onPage(page);}
 function entries(){const sc=map[page]||map.MAIN;return (sc.items||[]).concat(Array.isArray(sc.settings)?sc.settings:[]).filter(e=>!Array.isArray(e)||e[0]!=='header');}
 function settingValue(k){return typeof o.settings.display==='function'?o.settings.display(k):String(o.settings.get(k));}
 function layout(own){
  const out=[],add=(key,x,y,w,h,label,detail,run,active)=>out.push({key,x,y,w,h,label,detail,run,active,r:10});
  if(!own){add('native',260,150,1060,130,'Modo nativo BMW','Usar o botao Native settings abaixo se o renderizador nao estiver disponivel.',o.native,false);return out;}
  pages.forEach((p,i)=>add('rail-'+p,16,80+i*76,218,66,railNames[i],'',()=>root(p),page===p));
  add('back',1310,8,126,56,'Voltar','',back,false);
  add('native',1444,8,140,56,'BMW','',o.native,false);
  const items=entries(),per=6,max=Math.max(0,Math.ceil(items.length/per)-1);index=Math.max(0,Math.min(index,max));
  items.slice(index*per,index*per+per).forEach((e,i)=>{
   const x=260+(i%2)*662,y=114+Math.floor(i/2)*105,w=644,h=94;
   if(typeof e==='string'){
    const st=settings[e];if(!st)return;
    const value=settingValue(e);
    add('setting-'+e,x,y,w,h,st.label,value,()=>o.settings.cycle(e),st.type==='bool'&&o.settings.get(e)===true);
   }else{
    const id=e[1],row=o.rows[id],action=o.actions[id];
    let detail=row?row[1]:'';
    if(row&&!action){add('row-'+id,x,y,w,h,labels[id]||row[0],detail,null,false);return;}
    add('action-'+id,x,y,w,h,labels[id]||e[2]||id,detail,action?()=>o.action(id):null,false);
   }
  });
  if(index>0)add('prev',260,438,300,65,'< Anterior','',()=>{index--;},false);
  if(index<max)add('next',1266,438,318,65,'Seguinte >','',()=>{index++;},false);
  return out;
 }
 function draw(cv){
  cv.fillRect(0,0,W,H,'#101216');
  for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=64){const z=x+((y/32)%2?32:0);if(z<W){cv.fillRect(z,y,Math.min(32,W-z),Math.min(16,H-y),'#15181d');if(y+16<H)cv.fillRect(z,y+16,Math.min(32,W-z),Math.min(16,H-y-16),'#12151a');}}
  ['#56bceb','#2654a9','#e52b43'].forEach((c,i)=>cv.fillRect(22+i*16,24,13,22,c));
  text(cv,'M_Cockpit Plus',82,45,29,'#f3f6fb');
  text(cv,titles[page]||page,260,94,30,'#f3f6fb');
  text(cv,'V'+o.spec.version,1150,40,22,'#a9c5d9');
  const own=cv.own===true;
  // No fake touch or rotary targets on a software-only HMI path.
  const buttons=layout(own);
  buttons.forEach(b=>card(cv,b));
  const per=6,count=Math.max(1,Math.ceil(entries().length/per));
  if(own)text(cv,'Pagina '+(index+1)+' / '+count,780,479,23,'#a9c5d9');
  cv.targets=own?buttons.filter(b=>typeof b.run==='function').map(b=>({key:b.key,x:b.x,y:b.y,w:b.w,h:b.h,r:b.r,run:b.run})):[];
  return buttons;
 }
 return {open,back,page:()=>page,layout,draw};
}
module.exports={create,W,H};
