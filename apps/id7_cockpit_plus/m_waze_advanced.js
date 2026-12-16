'use strict';
const {WazeClusterControl,SHOWN_ON,HUD_SIZE_STEPS}=require('./waze_cluster_control');
const {ProfileSync,sessionReader}=require('./profile_sync');
function create(o){
 const log=o.log||{info(){},warn(){}};
 const control=new WazeClusterControl({log});
 const profiles=new ProfileSync({control,log,readProfile:sessionReader(o.someipBuilders,log)});
 let active=false;
 control.setWriteTarget(()=>profiles.writeTarget(),w=>profiles.confirmWrite(w),()=>profiles.loading());
 control.on('refused',()=>{if(active)profiles.load();});
 control.patch.on('connect',()=>{if(active)profiles.load();});
 function visible(on){if(active===on)return;active=on;if(on){profiles.start();control.open();}else{control.close();profiles.stop();}}
 function rows(){
  const row=(id,label,detail,allowed,fn,confirm=false)=>({id,label,detail:String(detail==null?'--':detail),enabled:active&&allowed,run:()=>{if(active&&allowed&&(!confirm||o.parked()))fn();},confirm});
  const p=profiles.settled();
  return [
   row('display','Destino do mapa',control.shownOn(),p&&control.canChooseShownOn(),()=>{const i=SHOWN_ON.indexOf(control.shownOn());control.showOn(SHOWN_ON[(i+1)%SHOWN_ON.length]);}),
   row('hud-plus','HUD tamanho +',control.hudSizeText(),p&&control.canChangeHudSize(),()=>control.setHudSizeStep(Math.min(HUD_SIZE_STEPS,control.hudSizeStep()+1))),
   row('hud-minus','HUD tamanho -',control.hudSizeText(),p&&control.canChangeHudSize(),()=>control.setHudSizeStep(Math.max(0,control.hudSizeStep()-1))),
   ...['left','right','up','down'].map((d,i)=>row('hud-'+d,['HUD esquerda','HUD direita','HUD cima','HUD baixo'][i],control.hudPositionText(),p&&control.canChangeHudSize(),()=>control.moveHud(d))),
   row('hud-centre','Centrar HUD',control.hudPositionText(),p&&control.canCentreHud(),()=>control.centreHud()),
   row('profile','Perfil individual',profiles.own===null?'A sincronizar':profiles.own?'Ativo':'Partilhado',profiles.canChooseOwn(),()=>profiles.setOwn(!profiles.own)),
   row('zoom-plus','Zoom AA +',control.zoomText(),control.canZoom(1),()=>control.zoom(1)),
   row('zoom-minus','Zoom AA -',control.zoomText(),control.canZoom(-1),()=>control.zoom(-1)),
   row('card','Cartao AA',control.cardText(),control.canToggleCard(),()=>control.toggleCard()),
   row('cp-apply','Aplicar patch CarPlay',control.mapText(),control.canEnable()&&o.parked(),()=>control.enableMap(),true),
   row('cp-revert','Repor CarPlay',control.mapText(),control.canDisable()&&o.parked(),()=>control.disableMap(),true),
   row('aa-apply','Aplicar patch AA',control.aaStatusText(),control.canEnableAa()&&o.parked(),()=>control.enableAa(),true),
   row('aa-revert','Repor Android Auto',control.aaStatusText(),control.canDisableAa()&&o.parked(),()=>control.disableAa(),true),
   row('restart','Reiniciar MGU',control.restartText(),control.canRestart()&&o.parked(),()=>control.requestRestart(),true)
  ];
 }
 function execute(id,confirmed=false){const r=rows().find(x=>x.id===id);if(r&&r.enabled&&(!r.confirm||confirmed))r.run();}
 return {visible,rows,execute,close:()=>visible(false)};
}
module.exports={create};
