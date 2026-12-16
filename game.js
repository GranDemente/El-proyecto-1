import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const scene=new THREE.Scene();scene.background=new THREE.Color(0x929292);scene.fog=new THREE.Fog(0x929292,12,48);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,100);camera.position.set(0,2,6);
const renderer=new THREE.WebGLRenderer({canvas:document.querySelector('#game'),antialias:false});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
scene.add(new THREE.HemisphereLight(0xd8d8d8,0x454545,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(-5,10,5);sun.castShadow=true;scene.add(sun);
const mat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:1,flatShading:true});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0x777777));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
function block(x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
for(let i=0;i<34;i++){let x=(Math.random()-.5)*38,z=(Math.random()-.5)*38;if(Math.abs(x)<4&&z>0&&z<8)continue;let h=1+Math.random()*4;block(x,0,z,1+Math.random()*2,h,1+Math.random()*2, i%3?0x686868:0x858585)}
// Ruined walls and a small abandoned structure
block(-5,0,-7,12,2.4,.35,0x555555);block(5,0,-10,.35,3,7,0x5d5d5d);block(-1,0,-13,8,3,.35,0x626262);
block(0,0,-9,3,.25,3,0x4c4c4c);
const player=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.55,1.1,.35),mat(0x343434));body.position.y=.8;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.IcosahedronGeometry(.28,0),mat(0xaaa));head.position.y=1.52;player.add(head);player.position.set(0,0,4);scene.add(player);
const shards=[];for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.25,0),new THREE.MeshStandardMaterial({color:0xd0d0d0,emissive:0x555555,flatShading:true}));s.position.set((i-2)*3,0.55,-5-(i%2)*5);scene.add(s);shards.push(s)}
let count=0,keys={};const bind=(id,k)=>{let b=document.getElementById(id);b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))};[['up','f'],['down','b'],['left','l'],['right','r']].forEach(x=>bind(...x));
addEventListener('keydown',e=>{keys[{ArrowUp:'f',w:'f',ArrowDown:'b',s:'b',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'}[e.key]||'']=true});addEventListener('keyup',e=>{keys[{ArrowUp:'f',w:'f',ArrowDown:'b',s:'b',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'}[e.key]||'']=false});
let yaw=0,drag=null;renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientY<innerHeight*.72)drag={x:e.clientX,y:e.clientY}});renderer.domElement.addEventListener('pointermove',e=>{if(drag){yaw-=(e.clientX-drag.x)*.006;drag={x:e.clientX,y:e.clientY}}});addEventListener('pointerup',()=>drag=null);
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);let dt=Math.min(clock.getDelta(),.04);let forward=(keys.f?1:0)-(keys.b?1:0),side=(keys.r?1:0)-(keys.l?1:0);let speed=3.3*dt;player.position.x+=(-Math.sin(yaw)*forward+Math.cos(yaw)*side)*speed;player.position.z+=(-Math.cos(yaw)*forward-Math.sin(yaw)*side)*speed;player.position.x=THREE.MathUtils.clamp(player.position.x,-22,22);player.position.z=THREE.MathUtils.clamp(player.position.z,-22,22);player.rotation.y=yaw;
camera.position.set(player.position.x+Math.sin(yaw)*5,player.position.y+3.1,player.position.z+Math.cos(yaw)*5);camera.lookAt(player.position.x,player.position.y+1,player.position.z);
for(let i=shards.length-1;i>=0;i--){let s=shards[i];s.rotation.y+=dt;s.rotation.x+=dt*.5;if(s.position.distanceTo(player.position)<1.25){scene.remove(s);shards.splice(i,1);count++;document.querySelector('#count').textContent=count;if(count===5)document.querySelector('#tip').textContent='Has reunido los fragmentos. El silencio continúa.'}}
renderer.render(scene,camera)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
