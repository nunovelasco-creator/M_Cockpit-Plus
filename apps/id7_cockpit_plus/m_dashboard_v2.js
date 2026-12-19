'use strict';
// M Cockpit Plus V2: the owner-approved 17 Dec 2026 image is the only visual master.
// Native Recorder primitives, independent asset crops and real telemetry. No flattened UI.
const decode=require('./image_decode').decodeImage;
const RAIL=[['MAIN','Início','home'],['CLUSTER','DKOMBI','gauge'],['HUD','HUD','hud'],['MEDIA_MENU','Multimédia','music'],['BMW_FUNCTIONS','Funções BMW','car'],['APPEARANCE','Temas & Skins','palette'],['GENERAL','Definições','settings']];
const COLORS={ink:'#f2f6fc',quiet:'#a9bdcf',blue:'#49caff',red:'#f73555',edge:'#2c4962'};
const ART={hero:0x4d435100,gauge:0x4d435101,cluster:0x4d435102,hud:0x4d435103,cover:0x4d435110};
const known={DRIVE_PROFILES:['Perfis de Condução','','m'],AVAS:['AVAS','Som elétrico','avas'],FULLVIEW:['FullView','Ecrã completo','screen'],APPEARANCE:['Skin Ativa','','palette'],HOME_CONFIG:['Acessos Rápidos','Personalizar','sliders'],CLUSTER:['DKOMBI','Configurar quadrante','gauge'],HUD:['HUD','Personalizar HUD','hud'],MEDIA_MENU:['Multimédia','Configuração','music'],WAZE:['Waze on Dash','Mapa','nav'],CLUSTER_EDITOR:['Editor DKOMBI','Posição e tamanho','gauge'],HUD_EDITOR:['Editor HUD','Posição e tamanho','hud'],GENERAL:['Definições','Sistema','settings'],BMW_FUNCTIONS:['Funções BMW','Disponibilidade','car']};
function rr(cv,x,y,w,h,r,c){if(cv.roundRect)cv.roundRect(x,y,w,h,r,c);else cv.fillRect(x,y,w,h,c);}
function grad(cv,x,y,w,h,r,st){if(cv.card)cv.card(x,y,w,h,r,st);else rr(cv,x,y,w,h,r,st[Math.floor(st.length/2)][1]);}
function ln(cv,x,y,X,Y,w,c){if(cv.line)cv.line(x,y,X,Y,w,c);else if(x===X||y===Y)cv.fillRect(Math.min(x,X),Math.min(y,Y),Math.max(w,Math.abs(X-x)),Math.max(w,Math.abs(Y-y)),c);}
function tx(cv,s,x,y,n,c,align){cv.text(s===null||s===undefined?'--':String(s),x,y,n,c||COLORS.ink,{literal:true,font:'m-cockpit-ui',align:align||'left'});}
function fit(s,n){s=String(s||'');return s.length>n?s.slice(0,n-3)+'...':s;}
function outline(cv,x,y,w,h,r,c){if(cv.strokeRoundRect)cv.strokeRoundRect(x,y,w,h,r,1.3,c);}
const THEMES={
 carbon:{panel:[[0,'#383b40'],[.42,'#292c30'],[1,'#202226']],edge:'#62676e',bg:[[0,'#24272b'],[1,'#111316']],rail:[[0,'#303338'],[1,'#191b1e']],header:'#24272b'},
 dark:{panel:[[0,'#292929'],[.42,'#202020'],[1,'#141414']],edge:'#444444',bg:[[0,'#141414'],[1,'#080808']],rail:[[0,'#222222'],[1,'#101010']],header:'#171717'}
};
function panel(cv,b,active,light,theme){
 const x=b.x,y=b.y,w=b.w,h=b.h,r=13;
 if(active&&!light)rr(cv,x-2,y-2,w+4,h+4,r+2,'#0d55ab55');
 grad(cv,x,y,w,h,r,light?[[0,'#f3f8fc'],[1,'#c7d7e5']]:active?[[0,'#123c78'],[.46,'#102b4c'],[1,'#0a1422']]:theme?theme.panel:[[0,'#142335'],[.42,'#0e1b29'],[1,'#09121c']]);
 outline(cv,x,y,w,h,r,active?'#51caff':light?'#819bb2':theme?theme.edge:COLORS.edge);
 if(active&&!light)ln(cv,x+15,y+h-2,x+w-15,y+h-2,2,'#2cbcff');
}
function stripes(cv,x,y,w,h){const c=['#22bfff','#1755b5','#ec2d4b'];for(let i=0;i<3;i++){const a=x+i*w*.28;if(cv.quad)cv.quad([[a,y+h],[a+w*.28,y+h],[a+w*.52,y],[a+w*.24,y]],c[i]);else cv.fillRect(a,y,w*.28,h,c[i]);}}
function icon(cv,k,x,y,z,c){const L=(a,b,d,e,w)=>ln(cv,x+a*z,y+b*z,x+d*z,y+e*z,(w||1.8)*z,c);const P=(a,b,r)=>{if(cv.circle)cv.circle(x+a*z,y+b*z,r*z,c);else rr(cv,x+(a-r)*z,y+(b-r)*z,r*z*2,r*z*2,r*z,c);};const A=(r,a,b)=>{if(cv.arc)cv.arc(x,y,(r-1.6)*z,r*z,a,b,c);};
 switch(k){
 case 'home':L(-13,-2,0,-13);L(0,-13,13,-2);L(-10,-3,-10,12);L(10,-3,10,12);L(-10,12,-3,12);L(3,12,10,12);L(-3,12,-3,3);L(3,3,3,12);L(-3,3,3,3);break;
 case 'gauge':A(14,150,390);L(0,0,8,-8,2.4);P(0,0,2);L(-10,-3,-7,-2);L(0,-13,0,-10);L(10,-3,7,-2);break;
 case 'hud':case 'screen':outline(cv,x-15*z,y-10*z,30*z,20*z,3*z,c);if(k==='hud'){L(-8,7,-4,2);L(-4,2,4,2);L(4,2,8,7);L(-12,13,12,13);}break;
 case 'music':L(4,-13,4,8);L(4,-13,13,-9);L(4,-8,12,-5);P(0,9,4);break;
 case 'car':case 'avas':L(-13,2,-9,-7);L(-9,-7,9,-7);L(9,-7,13,2);L(-13,2,13,2);L(-13,2,-13,10);L(13,2,13,10);L(-13,8,13,8);L(-11,10,-8,10,3);L(8,10,11,10,3);L(-10,4,-6,4);L(6,4,10,4);if(k==='avas'){L(16,-5,18,0);L(18,0,16,5);L(20,-9,23,0);L(23,0,20,9);}break;
 case 'palette':A(13,0,315);L(10,9,5,12);L(5,12,2,8);P(-5,-6,2);P(3,-7,2);P(-7,1,2);P(6,-2,2);break;
 case 'settings':A(11,0,360);A(5,0,360);for(let i=0;i<8;i++){const a=i*Math.PI/4;L(Math.cos(a)*11,Math.sin(a)*11,Math.cos(a)*15,Math.sin(a)*15,2.7);}break;
 case 'sliders':[-9,0,9].forEach((a,i)=>{L(-14,a,14,a);P([-5,6,-3][i],a,3.2);});break;
 case 'battery':outline(cv,x-14*z,y-9*z,28*z,21*z,2*z,c);L(-8,-12,-8,-9);L(8,-12,8,-9);L(-5,1,5,1);break;
 case 'range':outline(cv,x-10*z,y-12*z,16*z,24*z,2*z,c);outline(cv,x-7*z,y-8*z,10*z,7*z,1*z,c);L(6,-7,12,-3);L(12,-3,12,8);L(12,8,7,8);L(-13,12,10,12);break;
 case 'nav':L(-9,12,0,-13,2.5);L(0,-13,9,12,2.5);L(-9,12,0,7);L(0,7,9,12);break;
 case 'm':stripes(cv,x-21*z,y-13*z,36*z,26*z);tx(cv,'M',x+9*z,y+11*z,31*z,c,'center');break;
 case 'prev':L(-9,-7,-9,7,2);L(7,-7,-5,0);L(-5,0,7,7);L(7,7,7,-7);break;
 case 'next':L(9,-7,9,7,2);L(-7,-7,5,0);L(5,0,-7,7);L(-7,7,-7,-7);break;
 case 'play':if(cv.quad)cv.quad([[x-7*z,y-10*z],[x+10*z,y],[x-7*z,y+10*z],[x-7*z,y+10*z]],c);else{L(-7,-10,10,0);L(10,0,-7,10);L(-7,10,-7,-10);}break;
 case 'pause':L(-4,-9,-4,9,3);L(4,-9,4,9,3);break;
 default:L(-4,-8,5,0);L(5,0,-4,8);
 }
}
function skinName(s){return({performance:'M Performance',carbon:'M Carbon',dark:'Dark',light:'Light'})[s]||'M Performance';}
function metrics(data){
 const t=data&&data.telemetry||{},num=(n,min,max)=>typeof n==='number'&&isFinite(n)&&n>=min&&n<=max?Math.round(n):null;
 const speed=num(t.speedKmh,0,450),soc=num(t.soc,0,100),range=num(t.erangeKm,0,1000);
 return{speed:speed===null?'--':String(speed),gear:/^(P|R|N|D|S|M)$/.test(t.stage||'')?t.stage:'--',soc,socText:soc===null?'--':soc+'%',rangeText:range===null?'--':range+' km',demo:Boolean(data&&data.demo),media:t.media||{}};
}
function homeLayout(height,settings,open,root,shortcutTitles){
 const out=[],add=(key,x,y,w,h,label,detail,run,active,k)=>out.push({key,x,y,w,h,label,detail,run,active:Boolean(active),icon:k,r:13});
 const top=76, bottom=height-112, ch=bottom-top-12, rx=1016,rw=568, rh=(ch-20)/3;
 const railH=Math.min(51,Math.floor((height-110)/7)), gap=5;
 RAIL.forEach((v,i)=>add('rail-'+v[0],74,top+i*(railH+gap),179,railH,v[1],'',()=>root(v[0]),v[0]==='MAIN',v[2]));
 add('dashboard-map',270,top,732,ch,'Driving Experience','xDrive  |  Hybrid',()=>open('COCKPIT_NAV'),false,'car');
 add('dashboard-cluster',rx,top,rw,rh,'DKOMBI','Configurar quadrante',()=>open('CLUSTER'),false,'gauge');
 add('dashboard-hud',rx,top+rh+10,rw,rh,'HEAD-UP DISPLAY','Personalizar HUD',()=>open('HUD'),false,'hud');
 add('dashboard-media',rx,top+2*(rh+10),rw,rh,'MULTIMÉDIA','Configuração multimédia',()=>open('MEDIA_MENU'),false,'music');
 const tw=(1314-4*10)/5;
 for(let i=1;i<=5;i++){
  const route=settings.get('homeShortcut'+i),v=known[route]||[shortcutTitles[route]||route||'Oculto','','nav'];
  let id='shortcut-'+i,run=route&&route!=='off'?()=>open(route):null,detail=v[1];
  if(route==='FULLVIEW'){if(i===3)id='home-fullview';run=()=>settings.set('mapHostMode',settings.get('mapHostMode')==='fullview_dials'?'center_panel':'fullview_dials');detail=settings.get('mapHostMode')==='fullview_dials'?'Ecrã completo · Ativo':'Ecrã completo';}
  if(route==='APPEARANCE'){if(i===4)id='home-theme';detail=skinName(settings.get('mUiSkin'));}
  if(route==='HOME_CONFIG'&&i===5)id='custom-home';
  add(id,270+(i-1)*(tw+10),bottom,tw,96,route==='off'?'Oculto':v[0],route==='off'?'':detail,run,route==='FULLVIEW'&&settings.get('mapHostMode')==='fullview_dials',route==='off'?'':v[2]);
 }
 return out;
}
function createArt(record){
 let coverRev=null,coverBytes=null,coverWidth=0,coverHeight=0;
 function register(id,img){if(!record||typeof record.setImage!=='function'||!img)return false;record.setImage(id,img.w,img.h,img.rgba);return true;}
 function crop(img,x,y,w,h){const d=Buffer.alloc(w*h*4);for(let row=0;row<h;row++){const a=((y+row)*img.w+x)*4;img.rgba.copy(d,row*w*4,a,a+w*4);}return{w,h,rgba:d};}
 function ensure(){
  if(!record||!record.imageById)return false;
  if(!record.imageById.has(ART.hero)){const im=decode(Buffer.from(require('./m_dashboard_art'),'base64'));if(!im||im.w!==240||im.h!==132)return false;register(ART.hero,im);}
  if(!record.imageById.has(ART.gauge)||!record.imageById.has(ART.cluster)||!record.imageById.has(ART.hud)){const a=decode(Buffer.from(require('./m_dashboard_previews'),'base64'));if(!a||a.w!==252||a.h!==360)return false;register(ART.gauge,crop(a,0,0,252,208));register(ART.cluster,crop(a,0,208,200,76));register(ART.hud,crop(a,0,284,200,76));}
  return true;
 }
 function show(cv,id,x,y,w,h){if(!cv.image||!ensure())return false;cv.image(id,x,y,w,h);return true;}
 function cover(cv,m,x,y,w,h){const a=m&&m.cover;if(!cv.image||!record||!record.imageById||!a||!Buffer.isBuffer(a.d)||!Number.isInteger(a.w)||!Number.isInteger(a.h)||a.w<1||a.h<1||a.w*a.h>400000||a.d.length!==a.w*a.h*4)return false;if(coverRev!==m.coverRev||coverWidth!==a.w||coverHeight!==a.h||!coverBytes||!coverBytes.equals(a.d)||!record.imageById.has(ART.cover)){record.setImage(ART.cover,a.w,a.h,a.d);coverRev=m.coverRev;coverWidth=a.w;coverHeight=a.h;coverBytes=Buffer.from(a.d);}cv.image(ART.cover,x,y,w,h);return true;}
 return{ensure,show,cover};
}
function background(cv,height,light,theme){
 if(light){cv.fillRect(0,0,1600,height,'#e1eaf2');return;}
 if(theme){if(cv.gradientRect){cv.gradientRect(0,0,1600,height,theme.bg);cv.gradientRect(0,0,258,height,theme.rail);}else{cv.fillRect(0,0,1600,height,theme.bg[0][1]);cv.fillRect(0,0,258,height,theme.rail[0][1]);}stripes(cv,12,height-78,174,78);ln(cv,258,64,258,height,1,theme.edge);return;}
 if(cv.gradientRect)cv.gradientRect(0,0,1600,height,[[0,'#09121e'],[.42,'#03080e'],[1,'#02060a']]);else cv.fillRect(0,0,1600,height,'#070d15');
 if(cv.gradientRect)cv.gradientRect(0,0,258,height,[[0,'#0b1725'],[1,'#06101b']]);else cv.fillRect(0,0,258,height,'#0b1420');
 stripes(cv,12,height-78,174,78);
 ln(cv,258,64,258,height,1,'#203246');
}
function header(cv,height,data,light,theme){
 const ink=light?'#12273c':COLORS.ink;
 cv.fillRect(0,0,1600,61,light?'#d9e5ee':theme?theme.header:'#080f17');
 stripes(cv,74,14,66,29);tx(cv,'M',139,43,37,ink,'center');tx(cv,'M COCKPIT PLUS',170,42,29,ink);tx(cv,'v2.0',431,42,21,light?'#34516a':COLORS.quiet);
 if(data&&data.demo)tx(cv,'DEMO',1275,39,19,'#ffb757','right');
 icon(cv,'car',1340,31,.85,ink);tx(cv,'G31',1360,39,20,ink);
 const d=data&&data.now instanceof Date?data.now:new Date();const time=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);tx(cv,time,1570,41,27,ink,'right');
 ln(cv,0,59,1600,59,1,'#244965');ln(cv,270,61,1360,61,2,'#168fdc');ln(cv,1360,61,1600,61,2,'#ef2947');
}
function rail(cv,b,light,theme){
 if(b.active)panel(cv,b,true,light,theme);
 else ln(cv,b.x+6,b.y+b.h,b.x+b.w-4,b.y+b.h,1,light?'#b8cbdc':theme?theme.edge:'#213243');
 icon(cv,b.icon||'nav',b.x+19,b.y+b.h/2,.83,light?'#172e46':COLORS.ink);
 tx(cv,fit(b.label,16),b.x+39,b.y+b.h/2+6,18,light?'#172e46':COLORS.ink);
}
function draw(cv,height,buttons,settings,data,art){
 const m=metrics(data),skin=settings.get('mUiSkin'),light=skin==='light',theme=Object.prototype.hasOwnProperty.call(THEMES,skin)?THEMES[skin]:null,ink=light?'#152b40':COLORS.ink,quiet=light?'#48657f':COLORS.quiet;
 background(cv,height,light,theme);header(cv,height,data||{},light,theme);
 for(const b of buttons.filter(b=>b.key.indexOf('rail-')===0))rail(cv,b,light,theme);
 const hero=buttons.find(b=>b.key==='dashboard-map');
 panel(cv,hero,false,light,theme);
 const upper=Math.round(hero.h*.47),lower=hero.h-upper,py=hero.y+3,ph=upper-7,pw=Math.min(hero.w*.57,ph*240/132),px=hero.x+hero.w-pw-6;
 grad(cv,hero.x+2,py,hero.w-4,ph,11,[[0,'#0e294c'],[.62,'#0a1a2b'],[1,'#061019']]);
 stripes(cv,hero.x+hero.w*.44,py,hero.w*.31,ph);
 if(!art.show(cv,ART.hero,px,py,pw,ph))icon(cv,'car',px+pw/2,py+ph/2,3,'#c2d6e8');
 tx(cv,'Driving Experience',hero.x+24,hero.y+44,27,COLORS.ink);tx(cv,'xDrive  |  Hybrid',hero.x+24,hero.y+71,19,'#abc3df');
 const ly=hero.y+upper,gH=lower-9,gW=Math.min(hero.w*.51-12,gH*252/208),gx=hero.x+12+(hero.w*.51-12-gW)/2,gy=ly+3,cx=gx+gW*.505;
 if(!art.show(cv,ART.gauge,gx,gy,gW,gH)){
  const r=Math.min(gW,gH)*.43,cy=gy+gH*.48;
  if(cv.arc){cv.arc(cx,cy,r-11,r,135,270,'#16bfff');cv.arc(cx,cy,r-11,r,270,405,'#f53b53');cv.arc(cx,cy,r-20,r-19,135,405,'#537089');}
 }
 tx(cv,m.speed,cx,gy+gH*.59,Math.min(62,gH*.32),COLORS.ink,'center');tx(cv,'km/h',cx,gy+gH*.69,17,COLORS.ink,'center');tx(cv,m.gear,cx,gy+gH*.91,Math.min(37,gH*.21),'#42c4ff','center');
 const battery={x:hero.x+hero.w*.52,y:ly+7,w:hero.w*.48-13,h:lower-15};panel(cv,battery,false,light,theme);
 const by=battery.y,bx=battery.x,bw=battery.w,bh=battery.h;
 icon(cv,'battery',bx+27,by+bh*.23,1.0,ink);tx(cv,'Bateria HV',bx+54,by+bh*.19,17,quiet);tx(cv,m.socText,bx+54,by+bh*.39,Math.min(34,bh*.23),ink);
 const barY=by+bh*.47;rr(cv,bx+22,barY,bw-44,8,4,light?'#aabed0':'#203343');if(m.soc!==null&&m.soc>0){const w=(bw-44)*m.soc/100;grad(cv,bx+22,barY,w,8,4,[[0,'#36cdff'],[1,'#0473d9']]);}
 ln(cv,bx+22,by+bh*.57,bx+bw-22,by+bh*.57,1,light?'#9eb4c6':'#263a4d');
 icon(cv,'range',bx+28,by+bh*.79,1,ink);tx(cv,'Autonomia (EV)',bx+54,by+bh*.73,17,quiet);tx(cv,m.rangeText,bx+54,by+bh*.92,Math.min(31,bh*.21),ink);
 for(const b of buttons.filter(b=>['dashboard-cluster','dashboard-hud','dashboard-media'].includes(b.key))){
  panel(cv,b,false,light,theme);const ax=b.x+15,aw=b.w*.46,ah=Math.min(b.h-17,aw*76/200),ay=b.y+(b.h-ah)/2;
  if(b.key==='dashboard-cluster'||b.key==='dashboard-hud'){
   rr(cv,ax,ay,aw,ah,9,'#050a12');if(!art.show(cv,b.key==='dashboard-cluster'?ART.cluster:ART.hud,ax,ay,aw,ah))icon(cv,b.icon,ax+aw/2,ay+ah/2,2,COLORS.ink);
   tx(cv,'Exemplo',ax+5,ay+ah-4,10,'#c0d0e0');
  }else{
   const z=Math.min(ah,78);rr(cv,ax,ay,z,z,9,'#182f49');
   if(m.media.active!==true||!art.cover(cv,m.media,ax,ay,z,z))icon(cv,'music',ax+z/2,ay+z/2,1.7,'#8fbad8');
   // Read-only native media metadata until a supported transport API is available.
   const active=m.media.active===true;
   const title=active&&typeof m.media.title==='string'&&m.media.title.trim()?m.media.title.trim():'Sem título';
   const artist=active&&typeof m.media.artist==='string'?m.media.artist.trim():'';
   tx(cv,fit(active?title:'Sem multimédia',17),ax+z+10,ay+z*.32,14,ink);
   tx(cv,fit(artist,19),ax+z+10,ay+z*.57,12,quiet);
   tx(cv,active?(m.media.playing===true?'A reproduzir':m.media.playing===false?'Em pausa':'Estado desconhecido'):'Sem dados ativos',ax+z+10,ay+z*.82,12,quiet);
  }
  const txX=b.x+b.w*.51;const title=b.key==='dashboard-hud'?'HEAD-UP DISPLAY':b.label;
  tx(cv,title,txX,b.y+b.h*.44,22,ink);const detail=b.key==='dashboard-media'?'Capa original BMW':b.detail;
  tx(cv,fit(detail,29),txX,b.y+b.h*.69,16,quiet);icon(cv,'chevron',b.x+b.w-18,b.y+b.h/2,1.1,ink);
 }
 for(const b of buttons.filter(b=>b.key.indexOf('shortcut-')===0||['home-fullview','home-theme','custom-home'].includes(b.key))){
  panel(cv,b,b.active,light,theme);const x=b.x+b.w/2;
  if(b.key==='home-theme'&&!light)stripes(cv,b.x+b.w-47,b.y+7,35,b.h-14);
  if(b.icon)icon(cv,b.icon,x,b.y+31,1.25,b.run?ink:quiet);
  tx(cv,fit(b.label,23),x,b.y+65,18,ink,'center');if(b.detail)tx(cv,fit(b.detail,27),x,b.y+84,15,quiet,'center');
 }
}
module.exports={RAIL,ART,metrics,skinName,homeLayout,createArt,draw,background,header,rail,panel,icon};
