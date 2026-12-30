
import React, {useMemo, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Canvas, useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import htm from 'htm';
const html = htm.bind(React.createElement);

/* Lotus made of light: parametric petal outlines, slowly breathing.
   React Three Fiber renders it; the poster underneath is the fallback. */
function lotusObject(){
  const group = new THREE.Group();
  const mat = new THREE.LineBasicMaterial({color:0xb794ff, transparent:true, opacity:.55, blending:THREE.AdditiveBlending});
  const mat2 = new THREE.LineBasicMaterial({color:0x7dd3fc, transparent:true, opacity:.28, blending:THREE.AdditiveBlending});
  const petal = (len, wid, lift) => {
    const pts=[];
    for(let i=0;i<=40;i++){const t=i/40, a=Math.PI*t;
      pts.push(new THREE.Vector3(Math.sin(a)*wid, Math.sin(a)*lift + t*len*.35, t*len));}
    for(let i=40;i>=0;i--){const t=i/40, a=Math.PI*t;
      pts.push(new THREE.Vector3(-Math.sin(a)*wid, Math.sin(a)*lift + t*len*.35, t*len));}
    return new THREE.BufferGeometry().setFromPoints(pts);
  };
  const rings=[[8,1.55,.42,.30,.95],[6,1.15,.34,.55,.55],[5,.72,.24,.72,.25]];
  rings.forEach(([count,len,wid,lift,tilt],r)=>{
    for(let i=0;i<count;i++){
      const line=new THREE.Line(petal(len,wid,lift), r%2?mat2:mat);
      const holder=new THREE.Group();
      line.rotation.x=tilt; holder.add(line);
      holder.rotation.y=(i/count)*Math.PI*2 + r*.35;
      group.add(holder);
    }
  });
  const starGeo=new THREE.BufferGeometry();
  const pos=new Float32Array(600*3);
  for(let i=0;i<600;i++){pos[i*3]=(Math.random()-.5)*14;pos[i*3+1]=(Math.random()-.5)*8;pos[i*3+2]=-2-Math.random()*5;}
  starGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  group.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xcdb8ff,size:.025,transparent:true,opacity:.8})));
  group.position.y=-.55; group.rotation.x=.55;
  return group;
}
function Lotus(){
  const obj=useMemo(lotusObject,[]);
  const ref=useRef();
  useFrame(({clock,pointer})=>{
    const t=clock.elapsedTime;
    if(!ref.current) return;
    ref.current.rotation.y=t*.12 + pointer.x*.35;
    ref.current.rotation.x=.55 + pointer.y*.12;
    const s=1+Math.sin(t*1.4)*.035; ref.current.scale.set(s,s,s);
  });
  return html`<primitive ref=${ref} object=${obj}/>`;
}
const mount=document.getElementById('lotus3d');
if(mount && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  try{
    createRoot(mount).render(html`<${Canvas} camera=${{position:[0,1.1,5.2],fov:45}} dpr=${[1,1.75]} gl=${{alpha:true,antialias:true}}>
      <${Lotus}/></${Canvas}>`);
  }catch(e){ mount.remove(); }
}

/* Command examples */
const COMMANDS=[
 ['Spotify kholo','Open Spotify','DIRECT — no model load'],
 ['Sukoon playlist chalao','Play the sukoon playlist','DIRECT — playlist intent'],
 ['Tap on gmail','Click the word “gmail” on screen','OCR — exact text box'],
 ['Click on the green circle','Click by colour and shape','COLOUR — no model call'],
 ['Study mode','Class tab, Discord, Spotify, notes folder','ROUTINE — JSON steps'],
 ['Writing mode','Dictate instead of commanding','DICTATION — cleanup only'],
 ['Pause Spotify','Pause, not toggle','DIRECT — separate intent'],
 ['Neeche wala button dabao','Press the button below','OCR + position'],
];
const box=document.getElementById('cmds');
COMMANDS.forEach(([cmd,en,route],i)=>{
  const b=document.createElement('button'); b.textContent='“'+cmd+'”';
  if(i===0)b.classList.add('on');
  b.onclick=()=>{
    box.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
    document.getElementById('cmdOut').textContent='“'+cmd+'”';
    document.getElementById('cmdEn').textContent=en;
    document.getElementById('cmdRoute').textContent='Route: '+route;
  };
  box.appendChild(b);
});
