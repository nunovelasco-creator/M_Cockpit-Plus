'use strict';
// M-style independent RHMI canvas. No rendering, vehicle or signal permissions.
const theme=require('./m-theme');
const W=1600,H=520;
const pages=['MAIN','GENERAL','CLUSTER','HUD','MEDIA_MENU','DIAG'];
const railNames=['Inicio','Geral','DKOMBI','HUD','Multimedia','Diagnostico'];
const titles={MAIN:'Centro de controlo',GENERAL:'Sistema e configuracao',UNITS:'Unidades e limites',ALERTS:'Teste de avisos',CLUSTER:'DKOMBI - configuracao',COCKPIT_NAV:'Mapa e FullView',NAV_GUIDE:'Navegacao e chegada',SPEED_MENU:'Velocimetro',MEDIA_MENU:'Multimedia e capas',TRIP_MENU:'Computador de bordo',VITALS_MENU:'Instrumentos e dados',LAYOUT_POS:'Posicao e tamanho',HUD:'Head-Up Display',DIAG:'Diagnostico em tempo real'};
const labels={TAB_GENERAL:'Sistema',TAB_CLUSTER:'DKOMBI',TAB_HUD:'HUD',BTN_DIAG:'Diagnostico',BTN_COCKPIT_NAV:'Mapa e FullView',BTN_NAV_GUIDE:'Navegacao e ETA',BTN_SPEED_MENU:'Velocimetro',BTN_MEDIA_MENU:'Multimedia e capas',BTN_TRIP_MENU:'BC e pneus',BTN_VITALS_MENU:'Instrumentos',BTN_LAYOUT_POS:'Posicao e tamanho',BTN_POS_LEFT:'- X',BTN_POS_RIGHT:'+ X',BTN_POS_UP:'- Y',BTN_POS_DOWN:'+ Y',BTN_SIZE_MINUS:'-',BTN_SIZE_PLUS:'+',BTN_SIZE_RESET:'Repor tamanho',BTN_POS_RESET_ONE:'Repor posicao',BTN_POS_RESET_ALL:'Repor todas as posicoes',BTN_MEDIA_REFRESH:'Atualizar capa',BTN_MEDIA_STOCK:'Cartao BMW + mapa nativo',BTN_MEDIA_FULLVIEW:'FullView + cartao M',BTN_SPEED_TO_POS:'Ajustar posicao e tamanho',BTN_NAV_TO_POS:'Ajustar posicao',BTN_HUD_TO_POS:'Ajustar HUD',BTN_MAP_TO_POS:'Ajustar mapa',BTN_UNITS_MENU:'Unidades e limites',BTN_ALERTS_MENU:'Teste de avisos'};
const settingLabels={enabled:'Ativar M_Cockpit Plus',displayTarget:'Ecras de destino',uiLanguage:'Idioma',widgetMedia:'Cartao multimedia',mediaBackdrop:'Fundo com capa',mediaBackdropTransparency:'Transparencia do fundo (%)',mediaMStyle:'Estilo carbono M',mediaShowAlbum:'Mostrar album',widgetTrip:'Consumos e viagem',widgetTpms:'Estado do veiculo e pneus',hudNavMode:'Navegacao no HUD',hudHeadway:'Distancia ao veiculo da frente',hudLine1:'HUD - linha superior',hudLine2:'HUD - linha central',hudLine3:'HUD - linha inferior',cabinTempDisplay:'Temperatura do habitaculo',hvSocGauge:'Carga da bateria HV',cornerRightDisplay:'Indicador inferior direito',cornerLeftDisplay:'Temperaturas inferiores',belowSpeedLine1:'Abaixo da velocidade - linha 1',belowSpeedLine2:'Abaixo da velocidade - linha 2',belowSpeedPlate:'Fundo abaixo da velocidade',gearDisplay:'Indicador de mudanca',brakeIndicator:'Indicador de travagem',iceChargeBar:'Carga da bateria pelo motor',smartAlerts:'Avisos de anomalias',unitSystem:'Sistema de unidades',tempUnit:'Unidade de temperatura',evEffUnit:'Consumo eletrico',fuelEffUnit:'Consumo de combustivel',pressUnit:'Unidade de pressao',vehicle:'Tipo de veiculo',coldOilC:'Limite de aquecimento do oleo',oilWarnC:'Aviso de temperatura do oleo',coolantWarnC:'Aviso de liquido de refrigeracao',gearboxWarnC:'Aviso de temperatura da caixa',mapHostMode:'Modo do mapa e cartao BMW',nativeMapZoom:'Zoom do mapa nativo',mapBezelFeather:'Transparencia nas margens',mapBezelFeatherCustomPx:'Largura da margem em px',clusterTurnCard:'Cartao de navegacao',turnCardTriggerM:'Distancia de ativacao',turnCardAlign:'Alinhamento do cartao',turnCardScale:'Tamanho da navegacao',turnCardTextOffsetX:'Posicao horizontal do texto',turnCardPlate:'Fundo da navegacao',clusterEtaPill:'Cartao de chegada ETA',etaPillScale:'Tamanho ETA',etaPillPlate:'Fundo ETA',clusterSpeedOverlay:'Velocimetro digital',speedDisplayOffset:'Desvio de velocidade',speedFontStyle:'Tipo de letra',speedScale:'Tamanho do velocimetro',speedPlate:'Fundo do velocimetro',posTarget:'Elemento a ajustar',posStep:'Passo do movimento',demo:'Modo demonstracao'};
const valueLabels={on:'Ativo',off:'Inativo',both:'DKOMBI + HUD',cluster:'DKOMBI',hud:'HUD',auto:'Automatico',fullview_dials:'FullView',center_panel:'Mapa central',native:'Original BMW',compact:'85%',standard:'100%',large:'115%',xlarge:'130%',turn_card:'Cartao de navegacao',turn_card_text:'Texto de navegacao',eta_pill:'Cartao ETA',speed_overlay:'Velocimetro digital',gear_d:'Mudanca',cluster_all:'DKOMBI',hud_all:'HUD',map_zoom:'Zoom mapa nativo',map_fade:'Margem FullView','2':'2 px','10':'10 px','30':'30 px'};
function rounded(cv,x,y,w,h,r,c){if(cv.roundRect)cv.roundRect(x,y,w,h,r,c);else cv.fillRect(x,y,w,h,c);}
function text(cv,s,x,y,n,col){cv.text(String(s||''),x,y,n,col,{literal:true,font:'m-cockpit-ui'});}
function fit(v,n){const s=String(v==null?'':v);return s.length>n?s.slice(0,n-3)+'...':s;}
function card(cv,b){
 const rail=b.key.indexOf('rail-')===0,control=b.label==='+'||b.label==='-';
 if(b.run)theme.raised(cv,b,{focus:b.focus===true,graphite:true});
 else theme.panel(cv,b.x,b.y,b.w,b.h,10,false);
 if(control){
  const x=b.x+b.w/2,y=b.y+b.h/2;
  if(cv.line){cv.line(x-12,y,x+12,y,4,b.disabled?'#68717e':'#f3f6fb');if(b.label==='+')cv.line(x,y-12,x,y+12,4,b.disabled?'#68717e':'#f3f6fb');}
  else cv.fillRect(x-12,y-2,24,4,'#f3f6fb');
  return;
 }
 const offset=rail?48:20;
 if(rail)theme.icon(cv,({MAIN:'home',GENERAL:'settings',CLUSTER:'library',HUD:'history',MEDIA_MENU:'music',DIAG:'search'})[b.key.slice(5)],b.x+25,b.y+b.h/2,'#d7e5ef');
 const n=rail?20:b.detail?24:26;
 const max=Math.max(3,Math.floor((b.w-offset-14)/(n*.49)));
 text(cv,fit(b.label,max),b.x+offset,b.y+(b.detail?b.h*.44:b.h/2+8),n,b.disabled?'#68717e':'#edf2f8');
 if(b.detail)text(cv,fit(b.detail,Math.max(3,Math.floor((b.w-40)/9))),b.x+20,b.y+b.h*.76,19,'#9fb5c8');
}
function create(o){
 let page='MAIN',index=0,stack=[],choice=null;
 const map={};o.spec.screens.forEach(s=>map[s.name]=s);
 const settings={};(o.spec.settings||[]).forEach(s=>settings[s.key]=s);
 function open(next){if(!map[next]||next==='M_HOME')return;choice=null;if(next!==page)stack.push(page);page=next;index=0;if(o.onPage)o.onPage(page);}
 function back(){if(choice){choice=null;index=0;return;}if(!stack.length){if(page!=='MAIN'){page='MAIN';index=0;if(o.onPage)o.onPage(page);}else o.close();return;}page=stack.pop();index=0;if(o.onPage)o.onPage(page);}
 function root(next){choice=null;stack=[];page=next;index=0;if(o.onPage)o.onPage(page);}
 function entries(){const sc=map[page]||map.MAIN;return (sc.items||[]).concat(Array.isArray(sc.settings)?sc.settings:[]).filter(e=>!Array.isArray(e)||e[0]!=='header');}
 function settingValue(k){const v=o.settings.get(k);if(typeof v==='boolean')return v?'Ativo':'Inativo';return valueLabels[String(v)]||(typeof o.settings.display==='function'?o.settings.display(k):String(v));}
 function selectSetting(k){const st=settings[k];if(st&&st.type==='bool'){o.settings.cycle(k);return;}if(st&&(st.options||st.steps)){choice=k;index=0;}else o.settings.cycle(k);}
 function layout(own){
  const out=[],add=(key,x,y,w,h,label,detail,run,active)=>out.push({key,x,y,w,h,label,detail,run,active,r:10});
  if(!own){add('native',260,150,1060,130,'Modo nativo BMW','Usar o botao Native settings abaixo se o renderizador nao estiver disponivel.',o.native,false);return out;}
  const family=pages.includes(page)?page:(['UNITS','ALERTS'].includes(page)?'GENERAL':'CLUSTER');
  pages.forEach((p,i)=>add('rail-'+p,74,96+i*66,176,58,railNames[i],'',()=>root(p),family===p));
  add('back',1310,43,126,49,'Voltar','',back,false);
  add('native',1444,43,140,49,'BMW','',o.native,false);
  if(choice){
   const st=settings[choice],list=st.options||st.steps.map(v=>[v,String(v)+(st.unit?' '+st.unit:'')]);
   const max=Math.max(0,Math.ceil(list.length/6)-1);index=Math.min(index,max);
   list.slice(index*6,index*6+6).forEach((v,i)=>add('option-'+i,270+(i%2)*657,114+Math.floor(i/2)*105,640,94,valueLabels[String(v[0])]||v[1],o.settings.get(choice)===v[0]?'Selecionado':'',()=>{o.settings.set(choice,v[0]);choice=null;index=0;if(o.onPage)o.onPage(page);},o.settings.get(choice)===v[0]));
   if(index>0)add('prev',270,438,300,65,'< Anterior','',()=>{index--;},false);
   if(index<max)add('next',1266,438,318,65,'Seguinte >','',()=>{index++;},false);
   return out;
  }
  if(page==='LAYOUT_POS'){
   add('setting-posTarget',260,114,644,74,'Elemento a ajustar',settingValue('posTarget'),()=>selectSetting('posTarget'),false);
   add('setting-posStep',922,114,662,74,'Passo do movimento',settingValue('posStep'),()=>selectSetting('posStep'),false);
   const get=(id)=>o.rows[id]||[];
   const pos=get('POS_STATUS'),size=get('SIZE_STATUS');
   const acts=(id,x,y,w,h,label)=>{const enabled=!o.enabled||o.enabled(id);add('action-'+id,x,y,w,h,label,'',enabled?()=>o.action(id):null,false);out[out.length-1].disabled=!enabled;};
   const row=(idMinus,idPlus,y,label,detail)=>{
    acts(idMinus,260,y,170,72,'-');add('value-'+idPlus,442,y,548,72,label,detail,null,false);acts(idPlus,1002,y,170,72,'+');
   };
   const match=String(pos[0]||'').match(/X\s+([+-]?\d+)\s*px,\s*Y\s+([+-]?\d+)\s*px/);
   row('BTN_POS_LEFT','BTN_POS_RIGHT',200,'Horizontal / X',match?match[1]+' px':pos[0]||'--');
   row('BTN_POS_UP','BTN_POS_DOWN',282,'Vertical / Y',match?match[2]+' px':'--');
   row('BTN_SIZE_MINUS','BTN_SIZE_PLUS',364,'Dimensao',valueLabels[String(size[1]||'').split(' |')[0]]||String(size[1]||'--').split(' |')[0]);
   acts('BTN_SIZE_RESET',1190,200,394,72,'Repor tamanho');
   acts('BTN_POS_RESET_ONE',1190,282,394,72,'Repor posicao');
   acts('BTN_POS_RESET_ALL',1190,364,394,72,'Repor todas as posicoes');
   return out;
  }
  const items=entries(),per=6,max=Math.max(0,Math.ceil(items.length/per)-1);index=Math.max(0,Math.min(index,max));
  items.slice(index*per,index*per+per).forEach((e,i)=>{
   const x=260+(i%2)*662,y=114+Math.floor(i/2)*105,w=644,h=94;
   if(typeof e==='string'){
    const st=settings[e];if(!st)return;
    const value=settingValue(e);
    add('setting-'+e,x,y,w,h,settingLabels[e]||st.label,value,()=>selectSetting(e),st.type==='bool'&&o.settings.get(e)===true);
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
  const immersive=cv.own===true&&cv.place&&cv.place.immersive===true;
  const height=immersive?600:H;
  cv.fillRect(0,0,W,height,'#101216');
  for(let y=0;y<height;y+=32)for(let x=0;x<W;x+=64){const z=x+((y/32)%2?32:0);if(z<W){cv.fillRect(z,y,Math.min(32,W-z),Math.min(16,height-y),'#15181d');if(y+16<height)cv.fillRect(z,y+16,Math.min(32,W-z),Math.min(16,height-y-16),'#12151a');}}
  ['#56bceb','#2654a9','#e52b43'].forEach((c,i)=>{const x=22+i*15;if(cv.quad)cv.quad([[x,74],[x+13,74],[x+26,51],[x+13,51]],c);else cv.fillRect(x,51,13,23,c);});
  text(cv,'M_Cockpit Plus',88,73,28,'#f3f6fb');
  text(cv,choice?(settingLabels[choice]||settings[choice].label):(titles[page]||page),400,86,30,'#f3f6fb');
  text(cv,'V'+o.spec.version,1150,72,22,'#a9c5d9');
  const own=cv.own===true;
  // No fake touch or rotary targets on a software-only HMI path.
  const buttons=layout(own);
  if(immersive)buttons.forEach(b=>{b.y+=40;});
  buttons.forEach(b=>card(cv,b));
  const per=6,count=Math.max(1,Math.ceil((choice?(settings[choice].options||settings[choice].steps).length:entries().length)/per));
  if(own&&page!=='LAYOUT_POS')text(cv,'Pagina '+(index+1)+' / '+count,780,immersive?519:479,23,'#a9c5d9');
  cv.targets=[];
  if(own)buttons.filter(b=>typeof b.run==='function').forEach(b=>{const run=()=>{if(!o.canSelect||o.canSelect())return b.run();};if(typeof cv.target==='function')cv.target(b.x,b.y,b.w,b.h,run,b.key,b.r);else cv.targets.push({key:b.key,x:b.x,y:b.y,w:b.w,h:b.h,r:b.r,run});});
  return buttons;
 }
 return {open,back,page:()=>page,layout,draw};
}
module.exports={create,W,H};
