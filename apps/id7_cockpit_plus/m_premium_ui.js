'use strict';
// M-style independent RHMI canvas. No rendering, vehicle or signal permissions.
const theme=require('./m-theme');
const texture=require('./carbon-texture');
const studio=require('./m_layout_studio');
const dashboard=require('./m_dashboard_v2');
const W=1600,H=520;
const virtual={BMW_FUNCTIONS:{settings:[]},DRIVE_PROFILES:{settings:[]},AVAS:{settings:[]},APPEARANCE:{settings:['mUiSkin','mUiTexture','mUiFont']},HOME_CONFIG:{items:[['button','BTN_OPEN_EXTRA','Abrir atalho adicional']],settings:['homeShortcut1','homeShortcut2','homeShortcut3','homeShortcut4','homeShortcut5','homeShortcut6']},WAZE:{settings:['mapHostMode','nativeMapZoom','mapBezelFeather','mapBezelFeatherCustomPx','clusterTurnCard','clusterEtaPill']},CLUSTER_EDITOR:{settings:[]},HUD_EDITOR:{settings:[]}};
const shortcutTitles={DRIVE_PROFILES:'Perfis de Condução',AVAS:'AVAS',FULLVIEW:'FullView',HOME_CONFIG:'Acessos Rápidos',BMW_FUNCTIONS:'Funções BMW',off:'Oculto',CLUSTER:'DKOMBI',HUD:'HUD',MEDIA_MENU:'Multimedia',WAZE:'Waze on Dash',CLUSTER_EDITOR:'Editor DKOMBI',HUD_EDITOR:'Editor HUD',GENERAL:'Definicoes',DIAG:'Diagnostico',APPEARANCE:'Aspeto',NAV_GUIDE:'Navegacao e ETA',SPEED_MENU:'Velocimetro',TRIP_MENU:'BC e pneus',VITALS_MENU:'Instrumentos',COCKPIT_NAV:'Mapa'};
const pages=dashboard.RAIL.map(r=>r[0]);
const railNames=dashboard.RAIL.map(r=>r[1]);
const titles={BMW_FUNCTIONS:'Funções BMW',DRIVE_PROFILES:'Perfis de Condução',AVAS:'AVAS - Som elétrico',APPEARANCE:'Aspeto e skins',HOME_CONFIG:'Personalizar pagina inicial',WAZE:'Waze on Dash',CLUSTER_EDITOR:'Editor visual DKOMBI',HUD_EDITOR:'Editor visual HUD',MAIN:'Centro de controlo',GENERAL:'Sistema e configuracao',UNITS:'Unidades e limites',ALERTS:'Teste de avisos',CLUSTER:'DKOMBI - configuracao',COCKPIT_NAV:'Mapa e FullView',NAV_GUIDE:'Navegacao e chegada',SPEED_MENU:'Velocimetro',MEDIA_MENU:'Multimedia e capas',TRIP_MENU:'Computador de bordo',VITALS_MENU:'Instrumentos e dados',LAYOUT_POS:'Posicao e tamanho',HUD:'Head-Up Display',DIAG:'Diagnostico em tempo real'};
const labels={TAB_GENERAL:'Sistema',TAB_CLUSTER:'DKOMBI',TAB_HUD:'HUD',BTN_DIAG:'Diagnostico',BTN_COCKPIT_NAV:'Mapa e FullView',BTN_NAV_GUIDE:'Navegacao e ETA',BTN_SPEED_MENU:'Velocimetro',BTN_MEDIA_MENU:'Multimedia e capas',BTN_TRIP_MENU:'BC e pneus',BTN_VITALS_MENU:'Instrumentos',BTN_LAYOUT_POS:'Posicao e tamanho',BTN_POS_LEFT:'- X',BTN_POS_RIGHT:'+ X',BTN_POS_UP:'- Y',BTN_POS_DOWN:'+ Y',BTN_SIZE_MINUS:'-',BTN_SIZE_PLUS:'+',BTN_SIZE_RESET:'Repor tamanho',BTN_POS_RESET_ONE:'Repor posicao',BTN_POS_RESET_ALL:'Repor todas as posicoes',BTN_MEDIA_REFRESH:'Atualizar capa',BTN_MEDIA_STOCK:'Cartao BMW + mapa nativo',BTN_MEDIA_FULLVIEW:'FullView + cartao M',BTN_SPEED_TO_POS:'Ajustar posicao e tamanho',BTN_NAV_TO_POS:'Ajustar posicao',BTN_HUD_TO_POS:'Ajustar HUD',BTN_MAP_TO_POS:'Ajustar mapa',BTN_UNITS_MENU:'Unidades e limites',BTN_ALERTS_MENU:'Teste de avisos'};
const settingLabels={mUiSkin:'Tema da interface',mUiTexture:'Material do fundo',mUiFont:'Tamanho da letra',homeShortcut1:'Atalho 1',homeShortcut2:'Atalho 2',homeShortcut3:'Atalho 3',homeShortcut4:'Atalho 4',homeShortcut5:'Atalho 5',homeShortcut6:'Atalho 6',enabled:'Ativar M_Cockpit Plus',displayTarget:'Ecras de destino',uiLanguage:'Idioma',widgetMedia:'Cartao multimedia',mediaBackdrop:'Fundo com capa',mediaBackdropTransparency:'Transparencia do fundo (%)',mediaMStyle:'Estilo carbono M',mediaShowAlbum:'Mostrar album',widgetTrip:'Consumos e viagem',widgetTpms:'Estado do veiculo e pneus',hudNavMode:'Navegacao no HUD',hudHeadway:'Distancia ao veiculo da frente',hudLine1:'HUD - linha superior',hudLine2:'HUD - linha central',hudLine3:'HUD - linha inferior',cabinTempDisplay:'Temperatura do habitaculo',hvSocGauge:'Carga da bateria HV',cornerRightDisplay:'Indicador inferior direito',cornerLeftDisplay:'Temperaturas inferiores',belowSpeedLine1:'Abaixo da velocidade - linha 1',belowSpeedLine2:'Abaixo da velocidade - linha 2',belowSpeedPlate:'Fundo abaixo da velocidade',gearDisplay:'Indicador de mudanca',brakeIndicator:'Indicador de travagem',iceChargeBar:'Carga da bateria pelo motor',smartAlerts:'Avisos de anomalias',unitSystem:'Sistema de unidades',tempUnit:'Unidade de temperatura',evEffUnit:'Consumo eletrico',fuelEffUnit:'Consumo de combustivel',pressUnit:'Unidade de pressao',vehicle:'Tipo de veiculo',coldOilC:'Limite de aquecimento do oleo',oilWarnC:'Aviso de temperatura do oleo',coolantWarnC:'Aviso de liquido de refrigeracao',gearboxWarnC:'Aviso de temperatura da caixa',mapHostMode:'Modo do mapa e cartao BMW',nativeMapZoom:'Zoom do mapa nativo',mapBezelFeather:'Transparencia nas margens',mapBezelFeatherCustomPx:'Largura da margem em px',clusterTurnCard:'Cartao de navegacao',turnCardTriggerM:'Distancia de ativacao',turnCardAlign:'Alinhamento do cartao',turnCardScale:'Tamanho da navegacao',turnCardTextOffsetX:'Posicao horizontal do texto',turnCardPlate:'Fundo da navegacao',clusterEtaPill:'Cartao de chegada ETA',etaPillScale:'Tamanho ETA',etaPillPlate:'Fundo ETA',clusterSpeedOverlay:'Velocimetro digital',speedDisplayOffset:'Desvio de velocidade',speedFontStyle:'Tipo de letra',speedScale:'Tamanho do velocimetro',speedPlate:'Fundo do velocimetro',posTarget:'Elemento a ajustar',posStep:'Passo do movimento',demo:'Modo demonstracao'};
const valueLabels={on:'Ativo',off:'Inativo',both:'DKOMBI + HUD',cluster:'DKOMBI',hud:'HUD',auto:'Automatico',fullview_dials:'FullView',center_panel:'Mapa central',native:'Original BMW',compact:'85%',standard:'100%',large:'115%',xlarge:'130%',turn_card:'Cartao de navegacao',turn_card_text:'Texto de navegacao',eta_pill:'Cartao ETA',speed_overlay:'Velocimetro digital',gear_d:'Mudanca',cluster_all:'DKOMBI',hud_all:'HUD',map_zoom:'Zoom mapa nativo',map_fade:'Margem FullView','2':'2 px','10':'10 px','30':'30 px'};
function rounded(cv,x,y,w,h,r,c){if(cv.roundRect)cv.roundRect(x,y,w,h,r,c);else cv.fillRect(x,y,w,h,c);}
function text(cv,s,x,y,n,col){cv.text(String(s||''),x,y,n,col,{literal:true,font:'m-cockpit-ui'});}
function fit(v,n){const s=String(v==null?'':v);return s.length>n?s.slice(0,n-3)+'...':s;}
function card(cv,b,skin,font){
 const rail=b.key.indexOf('rail-')===0,control=b.label==='+'||b.label==='-';
 if(rail&&skin==='performance'){dashboard.rail(cv,b,false);return;}
 if(skin==='performance')dashboard.panel(cv,b,b.active||b.focus===true,false);
 else if(b.run)theme.raised(cv,b,{focus:b.focus===true,graphite:skin==='carbon',light:skin==='light'});
 else if(skin==='light')theme.round(cv,b.x,b.y,b.w,b.h,8,'#dbe5ed');else theme.panel(cv,b.x,b.y,b.w,b.h,10,false);
 if(control){
  const x=b.x+b.w/2,y=b.y+b.h/2;
  if(cv.line){cv.line(x-12,y,x+12,y,4,b.disabled?'#68717e':'#f3f6fb');if(b.label==='+')cv.line(x,y-12,x,y+12,4,b.disabled?'#68717e':'#f3f6fb');}
  else cv.fillRect(x-12,y-2,24,4,'#f3f6fb');
  return;
 }
 const offset=rail?48:20;
 if(rail)theme.icon(cv,({MAIN:'home',GENERAL:'settings',CLUSTER:'library',HUD:'history',WAZE:'search',MEDIA_MENU:'music',DIAG:'search'})[b.key.slice(5)],b.x+25,b.y+b.h/2,'#d7e5ef');
 const n=(rail?20:b.detail?24:26)+(font==='large'?2:0);
 const max=Math.max(3,Math.floor((b.w-offset-14)/(n*.49)));
 text(cv,fit(b.label,max),b.x+offset,b.y+(b.detail?b.h*.44:b.h/2+8),n,b.disabled?'#68717e':skin==='light'?'#17283b':'#edf2f8');
 if(b.detail)text(cv,fit(b.detail,Math.max(3,Math.floor((b.w-40)/9))),b.x+20,b.y+b.h*.76,19,skin==='light'?'#456079':'#9fb5c8');
}
function create(o){
 let page='MAIN',index=0,stack=[],choice=null,choiceReturn=0,epoch=0;
 function changed(){epoch++;}
 const materials=o.record?texture.create(o.record,o.dropImage):null;
 const art=dashboard.createArt(o.record);
 const legacy=['CLUSTER','HUD','MEDIA_MENU','WAZE','CLUSTER_EDITOR','HUD_EDITOR'];
 if(legacy.every((v,i)=>o.settings.get('homeShortcut'+(i+1))===v)){
  ['DRIVE_PROFILES','AVAS','FULLVIEW','APPEARANCE','HOME_CONFIG','HUD_EDITOR'].forEach((v,i)=>o.settings.set('homeShortcut'+(i+1),v));
  if(o.settings.get('mUiSkin')==='carbon')o.settings.set('mUiSkin','performance');
 }
 const map=Object.assign({},virtual);o.spec.screens.filter(s=>s.kind!=='canvas').forEach(s=>map[s.name]=s);
 const settings={};(o.spec.settings||[]).forEach(s=>settings[s.key]=s);
 function prepare(next){if(next==='HUD_EDITOR'&&o.settings.get('posTarget')!=='hud_all')o.settings.set('posTarget','hud_all');if(next==='CLUSTER_EDITOR'&&!['turn_card','turn_card_text','eta_pill','speed_overlay','gear_d','cluster_all'].includes(o.settings.get('posTarget')))o.settings.set('posTarget','turn_card');}
 function notify(){changed();if(o.onPage)o.onPage(page);}
 function depth(){return stack.length+(choice?1:0);}
 function open(next){if(!map[next])return;if(next===page&&!choice)return;if(next!==page&&!choice&&o.nativeHistory&&depth()>=8)return;
 const priorTarget=o.settings.get('posTarget');if(next!==page)stack.push({page,index:choice?choiceReturn:index,target:priorTarget});choice=null;prepare(next);page=next;index=0;notify();}
 function pop(){if(choice){choice=null;index=choiceReturn;return true;}if(!stack.length)return false;
 const prev=stack.pop();page=prev.page;index=prev.index;if(['CLUSTER_EDITOR','HUD_EDITOR','LAYOUT_POS'].includes(page)&&prev.target!==o.settings.get('posTarget'))o.settings.set('posTarget',prev.target);prepare(page);return true;}
 function restoreDepth(d){let did=false;while(depth()>d){if(!pop())break;did=true;}if(d===0&&page!=='MAIN'&&!stack.length){page='MAIN';index=0;choice=null;did=true;}if(did)notify();}
 function back(){if(pop()){notify();return;}if(page!=='MAIN'){page='MAIN';index=0;notify();}else o.close();}
 function root(next){if(o.nativeHistory){open(next);return;}stack=[];page='MAIN';open(next);stack=[];}
 function entries(){const sc=map[page]||map.MAIN;return (sc.items||[]).concat(Array.isArray(sc.settings)?sc.settings:[]).filter(e=>!Array.isArray(e)||e[0]!=='header');}
 function settingValue(k){const v=o.settings.get(k);if(typeof v==='boolean')return v?'Ativo':'Inativo';return (k.indexOf('homeShortcut')===0?shortcutTitles[v]:null)||valueLabels[String(v)]||(typeof o.settings.display==='function'?o.settings.display(k):String(v));}
 function selectSetting(k){const st=settings[k];if(!st)return;if(st.type==='bool'){o.settings.cycle(k);return;}if(st.options||st.steps){if(o.nativeHistory&&depth()>=8)return;choiceReturn=index;choice=k;index=0;notify();}else o.settings.cycle(k);}
 function applyChoice(v){const key=choice;if(!key)return;if(key==='mapBezelFeatherCustomPx')o.settings.set('mapBezelFeather','custom');o.settings.set(key,v);choice=null;index=choiceReturn;notify();}
 function layout(own,height){
  const out=[],add=(key,x,y,w,h,label,detail,run,active)=>out.push({key,x,y,w,h,label,detail,run,active,r:10});
  if(!own){add('native',260,150,1060,130,'Modo nativo BMW','Usar o botao Native settings abaixo se o renderizador nao estiver disponivel.',o.native,false);return out;}
  if(page==='MAIN'&&!choice)return dashboard.homeLayout(height||H,o.settings,open,root,shortcutTitles);
  const family=pages.includes(page)?page:(page==='HUD_EDITOR'?'HUD':['DRIVE_PROFILES','AVAS','WAZE'].includes(page)?'BMW_FUNCTIONS':['UNITS','ALERTS','HOME_CONFIG','DIAG'].includes(page)?'GENERAL':'CLUSTER');
  pages.forEach((p,i)=>{add('rail-'+p,74,96+i*54,179,49,railNames[i],'',()=>root(p),family===p);out[out.length-1].icon=dashboard.RAIL[i][2];});
  add('back',1310,43,126,49,'Voltar','',back,false);
  add('native',1444,43,140,49,'BMW','',o.native,false);
  if(choice){
   const st=settings[choice];let list=st.options||st.steps.map(v=>[v,String(v)+(st.unit?' '+st.unit:'')]);
   if(choice==='posTarget'&&page==='CLUSTER_EDITOR')list=list.filter(v=>v[0]!=='hud_all'&&v[0]!=='map_zoom'&&v[0]!=='map_fade');
   const max=Math.max(0,Math.ceil(list.length/6)-1);index=Math.min(index,max);
   list.slice(index*6,index*6+6).forEach((v,i)=>add('option-'+i,270+(i%2)*657,114+Math.floor(i/2)*105,640,94,(choice.indexOf('homeShortcut')===0?shortcutTitles[v[0]]:null)||valueLabels[String(v[0])]||v[1],o.settings.get(choice)===v[0]?'Selecionado':'',()=>applyChoice(v[0]),o.settings.get(choice)===v[0]));
   if(index>0)add('prev',270,438,300,65,'< Anterior','',()=>{index--;changed();},false);
   if(index<max)add('next',1266,438,318,65,'Seguinte >','',()=>{index++;changed();},false);
   return out;
  }
  if(page==='BMW_FUNCTIONS'){
   add('bmw-profiles',270,114,640,94,'Perfis de Condução','Estado do modo atual',()=>open('DRIVE_PROFILES'),false);
   add('bmw-avas',927,114,640,94,'AVAS','Disponibilidade do serviço BMW',()=>open('AVAS'),false);
   add('bmw-waze',270,219,640,94,'Waze on Dash','Mapa e FullView',()=>open('WAZE'),false);
   add('bmw-native',927,219,640,94,'BMW original','Configurações nativas',o.native,false);return out;
  }
  if(page==='DRIVE_PROFILES'||page==='AVAS'){
   const data=o.dashboard?o.dashboard():{};
   const isProfile=page==='DRIVE_PROFILES';
   add('bmw-status',270,114,1296,94,isProfile?'Modo de condução atual':'AVAS - Som elétrico',isProfile&&data.driveMode?String(data.driveMode):'Serviço de comando não validado',null,false);
   add('bmw-readonly',270,219,1296,94,'Comandos indisponíveis','Nenhuma escrita BMW simulada ou não verificada.',null,false);
   add('bmw-original',270,324,640,94,'Configurações originais BMW','Abrir menu nativo',o.native,false);return out;
  }
  if(page==='GENERAL'&&index===0){add('appearance',270,114,640,94,'Aspeto e skins','Tema, fundo e letra',()=>open('APPEARANCE'),false);add('home-config',927,114,640,94,'Pagina inicial','Escolher os atalhos',()=>open('HOME_CONFIG'),false);add('diag',270,219,640,94,'Diagnostico','Estado dos modulos',()=>open('DIAG'),false);add('system-config',927,219,640,94,'Sistema','Ativacao e unidades',()=>{index=1;changed();},false);return out;}
  if(page==='CLUSTER_EDITOR'||page==='HUD_EDITOR'){
   const hud=page==='HUD_EDITOR';if(!hud)add('setting-posTarget',270,114,620,64,'Elemento',settingValue('posTarget'),()=>selectSetting('posTarget'),false);
   else add('hud-target',270,114,620,64,'HUD','Conjunto de informacoes',null,false);
   add('setting-posStep',910,114,656,64,'Passo',settingValue('posStep'),()=>selectSetting('posStep'),false);
   const pos=o.rows.POS_STATUS||[],size=o.rows.SIZE_STATUS||[];
   const match=String(pos[0]||'').match(/X\s+([+-]?\d+)\s*px,\s*Y\s+([+-]?\d+)\s*px/);
   const act=(id,x,y,w,h,label)=>{const enabled=!o.enabled||o.enabled(id);add('action-'+id,x,y,w,h,label,'',enabled?()=>o.action(id):null,false);out[out.length-1].disabled=!enabled;};
   const row=(minus,plus,y,label,val)=>{act(minus,1070,y,90,64,'-');add('value-'+plus,1168,y,294,64,label,val,null,false);act(plus,1470,y,96,64,'+');};
   row('BTN_POS_LEFT','BTN_POS_RIGHT',195,'Horizontal / X',match?match[1]+' px':'--');row('BTN_POS_UP','BTN_POS_DOWN',269,'Vertical / Y',match?match[2]+' px':'--');row('BTN_SIZE_MINUS','BTN_SIZE_PLUS',343,'Dimensao',hud?'Fixa':(valueLabels[String(size[1]||'').split(' |')[0]]||String(size[1]||'--').split(' |')[0]));
   act('BTN_POS_RESET_ONE',1070,419,242,58,'Repor posicao');act('BTN_SIZE_RESET',1320,419,246,58,'Repor tamanho');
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
  const items=entries(),per=6,offset=page==='GENERAL'?1:0,max=Math.max(0,Math.ceil(items.length/per)-1)+offset;index=Math.max(offset,Math.min(index,max));
  items.slice((index-offset)*per,(index-offset)*per+per).forEach((e,i)=>{
   const x=260+(i%2)*662,y=114+Math.floor(i/2)*105,w=644,h=94;
   if(typeof e==='string'){
    const st=settings[e];if(!st)return;
    const value=settingValue(e);
    add('setting-'+e,x,y,w,h,settingLabels[e]||st.label,value,()=>selectSetting(e),st.type==='bool'&&o.settings.get(e)===true);
   }else{
    const id=e[1],row=o.rows[id],action=o.actions[id];
    if(id==='BTN_OPEN_EXTRA'){const route=o.settings.get('homeShortcut6');add('extra-shortcut',x,y,w,h,'Atalho adicional',shortcutTitles[route]||String(route||'--'),route&&route!=='off'&&route!=='FULLVIEW'?()=>open(route):route==='FULLVIEW'?()=>o.settings.set('mapHostMode',o.settings.get('mapHostMode')==='fullview_dials'?'center_panel':'fullview_dials'):null,false);return;}
    let detail=row?row[1]:'';
    if(id==='WIDGET_CHARGING'){add('row-'+id,x,y,w,h,'Fim do carregamento','Automatico - sem ajuste manual',null,false);return;}
    if(row&&!action){add('row-'+id,x,y,w,h,labels[id]||row[0],detail,null,false);return;}
    const editor=id==='BTN_LAYOUT_POS'||id==='BTN_NAV_TO_POS'||id==='BTN_SPEED_TO_POS'?'CLUSTER_EDITOR':id==='BTN_HUD_TO_POS'?'HUD_EDITOR':null;
    add('action-'+id,x,y,w,h,editor?(editor==='HUD_EDITOR'?'Editor visual HUD':'Editor visual DKOMBI'):(labels[id]||e[2]||id),detail,editor?()=>{if(id==='BTN_SPEED_TO_POS')o.settings.set('posTarget','speed_overlay');else if(id==='BTN_NAV_TO_POS')o.settings.set('posTarget','turn_card');open(editor);}:action&&(!o.enabled||o.enabled(id))?()=>o.action(id):null,false);
   }
  });
  if(index>0)add('prev',260,438,300,65,'< Anterior','',()=>{index--;changed();},false);
  if(index<max)add('next',1266,438,318,65,'Seguinte >','',()=>{index++;changed();},false);
  return out;
 }
 function registerTargets(cv,buttons,own){
  cv.targets=[];
  const frameEpoch=epoch;
  if(own)buttons.filter(b=>typeof b.run==='function').forEach(b=>{const run=()=>{if(frameEpoch===epoch&&(!o.canSelect||o.canSelect()))return b.run();};if(typeof cv.target==='function')cv.target(b.x,b.y,b.w,b.h,run,b.key,b.r);else cv.targets.push({key:b.key,x:b.x,y:b.y,w:b.w,h:b.h,r:b.r,run});});
  return buttons;
 }
 function draw(cv){
  const immersive=cv.own===true&&cv.place&&cv.place.immersive===true;
  const height=immersive?600:H;
  if(cv.own===true&&page==='MAIN'&&!choice){const buttons=layout(true,height);dashboard.draw(cv,height,buttons,o.settings,o.dashboard?o.dashboard():{},art);return registerTargets(cv,buttons,true);}
  const skin=o.settings.get('mUiSkin')||'performance',font=o.settings.get('mUiFont')||'normal',mat=o.settings.get('mUiTexture')||'m-carbon';
  const ink=skin==='light'?'#17283b':'#f3f6fb',quiet=skin==='light'?'#456079':'#a9c5d9';
  if(skin==='performance')dashboard.background(cv,height,false);
  else if(skin==='carbon'){if(!materials||!materials.draw(cv,W,height,mat))theme.carbon(cv,W,height);}
  else cv.fillRect(0,0,W,height,skin==='light'?'#e7edf3':'#101923');
  cv.fillRect(0,0,W,100,skin==='light'?'#dce5ee':'#080f17');
  if(cv.line&&skin==='performance'){cv.line(270,98,1360,98,2,'#168fdc');cv.line(1360,98,1600,98,2,'#ef2947');}
  ['#56bceb','#2654a9','#e52b43'].forEach((c,i)=>{const x=22+i*15;if(cv.quad)cv.quad([[x,74],[x+13,74],[x+26,51],[x+13,51]],c);else cv.fillRect(x,51,13,23,c);});
  text(cv,'M_Cockpit Plus',88,73,28,ink);
  text(cv,choice?(settingLabels[choice]||settings[choice].label):(titles[page]||page),400,86,30,ink);
  text(cv,'V'+o.spec.version,1150,72,22,quiet);
  const own=cv.own===true;
  // No fake touch or rotary targets on a software-only HMI path.
  const buttons=layout(own);
  if(immersive)buttons.forEach(b=>{b.y+=40;});
  buttons.forEach(b=>{
   if(choice==='mUiTexture'&&b.key.indexOf('option-')===0&&materials){const i=Number(b.key.slice(7))+index*6,option=settings.mUiTexture.options[i];if(option){theme.raised(cv,b,{light:skin==='light',graphite:skin==='carbon'});materials.preview(cv,option[0],b.x+8,b.y+8,160,b.h-19);text(cv,b.label,b.x+180,b.y+40,26,ink);if(b.active)text(cv,'Selecionado',b.x+180,b.y+66,18,quiet);return;}}
   card(cv,b,skin,font);
  });
  if(own&&!choice&&(page==='CLUSTER_EDITOR'||page==='HUD_EDITOR'))studio.draw(cv,270,immersive?235:195,780,282,page==='HUD_EDITOR',o.settings,o.preview?o.preview():null,text,o.record);
  if(own&&!choice&&page==='WAZE'&&o.wazeStatus){const st=o.wazeStatus()||{};text(cv,'Motor: '+String(st.state||'sem estado')+' | '+String(st.target||'--'),270,immersive?551:511,19,quiet);}
  const per=6,count=Math.max(1,Math.ceil((choice?(settings[choice].options||settings[choice].steps).length:entries().length)/per));
  if(own&&(choice||!['MAIN','GENERAL','CLUSTER_EDITOR','HUD_EDITOR','LAYOUT_POS','WAZE'].includes(page)))text(cv,'Pagina '+(index+1)+' / '+count,720,immersive?568:528,19,quiet);
  return registerTargets(cv,buttons,own);
 }
 return {open,back,restoreDepth,depth,page:()=>page,layout,draw,state:()=>({page,index,choice}),pages:()=>Object.keys(map)};
}
module.exports={create,W,H};
