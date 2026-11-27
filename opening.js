import {T,scene,camera,player,macho,gokcen,swaran,doberman,wreck,animateChar} from './world.js';
const $=id=>document.getElementById(id);let active=false,time=0,done=null,lastShot=-1;
const fill=new T.PointLight('#daffd1',7,9,2);fill.visible=false;scene.add(fill);
const shots=[
 {duration:3,model:player,head:1.83,distance:1.65,name:'INCOMING',tag:'ONE VERY LOST LITTLE GUY',line:'Wrong planet. Wrong exit. Very wrong night.'},
 {duration:4,crash:true,name:'NEW YORK',tag:'BROOKLYN WATERFRONT / 02:13 AM',line:'A quiet landing was never really an option.'},
 {duration:3,model:gokcen,head:1.53,distance:2.1,name:'GOKCEN',tag:'FIVE FEET. EVERY FREQUENCY.',line:'Square frames. Leopard print. The whole city on her radio.'},
 {duration:3,model:swaran,head:1.98,distance:2.65,name:'SWARAN',tag:'BUILT DIFFERENT. ON YOUR SIDE.',line:'Gold aviators, silver chain. The guy you want in your corner.'},
 {duration:3,model:doberman,head:2.00,distance:2.65,name:'DOBERMAN MAN',tag:'VERY LEGITIMATE. MOSTLY HUMAN.',line:'Never ask about the tongue. Or the business.'},
 {duration:3,model:macho,head:.68,distance:1.8,name:'MACHO',tag:'HEAD OF OPERATIONS / VERY GOOD BOY',line:'He knows a way out. You should probably follow him.'},
 {duration:3,model:player,head:1.64,distance:3.2,name:'THE ALIEN',tag:'SUBJECT 04 / YOUR PROBLEM NOW',line:'A tiny fugitive. Four new friends. One way off this planet.'},
 {duration:2,final:true,name:'LET’S GO',tag:'CHAPTER 01 / THE WORST PARKING JOB',line:'Find your friends. Lose the cops. Get home.'}
];
export function startOpening(callback){active=true;time=0;lastShot=-1;done=callback;fill.visible=true;$('intro').classList.remove('hidden');camera.fov=49;camera.updateProjectionMatrix();updateOpening(0)}
export function skipOpening(){if(!active)return;active=false;$('intro').classList.add('hidden');fill.visible=false;camera.fov=58;camera.updateProjectionMatrix();const cb=done;done=null;cb?.()}
export function openingStatus(){return{active,time,shot:lastShot}}
export function updateOpening(dt){if(!active)return;time+=dt;let local=time,idx=0;while(idx<shots.length&&local>=shots[idx].duration){local-=shots[idx].duration;idx++}if(idx>=shots.length){skipOpening();return}const shot=shots[idx],p=local/shot.duration,ease=p*p*(3-2*p);if(idx!==lastShot){lastShot=idx;$('introName').textContent=shot.name;$('introTag').textContent=shot.tag;$('introLine').textContent=shot.line}const fadeIn=Math.max(0,1-local/.3),fadeOut=Math.max(0,1-(shot.duration-local)/.3);$('intro-fade').style.opacity=Math.max(fadeIn,fadeOut);
 let look=new T.Vector3();if(shot.crash){const from=player.position.clone().add(new T.Vector3(0,2.03,2.5)),to=wreck.position.clone().add(new T.Vector3(14,14,17));camera.position.copy(from).lerp(to,ease);look.copy(player.position).add(new T.Vector3(0,1.83,0)).lerp(wreck.position.clone().add(new T.Vector3(2,1,0)),ease)}else if(shot.final){look.copy(player.position).add(new T.Vector3(0,1.55,0));camera.position.copy(look).add(new T.Vector3(.8,3.4-1.1*ease,8-1.5*ease))}else{const model=shot.model;look.copy(model.position).add(new T.Vector3(0,shot.head,0));const shift=idx===0?Math.sin(local*1.3)*.12:(p-.5)*.65;const offset=new T.Vector3(shift,.12,shot.distance+(idx===0?ease*.8:0));offset.applyAxisAngle(new T.Vector3(0,1,0),model.rotation.y);camera.position.copy(look).add(offset);animateChar(model,time,false);if(model.userData.head)model.userData.head.rotation.y=Math.sin(time*.8)*.05}camera.lookAt(look);fill.position.copy(camera.position).lerp(look,.35);scene.updateMatrixWorld();}
