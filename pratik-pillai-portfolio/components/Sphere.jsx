'use client';
import {useRef,useEffect} from 'react';
import {useRouter} from 'next/navigation';
import * as THREE from 'three';
import {TrackballControls} from 'three/addons/controls/TrackballControls.js';
export default function Sphere({films}){
  const mount=useRef(null);
  const router=useRouter();
  // Rebuild only when collection membership changes.
  const key=films.map(f=>f.slug).join('|');
  useEffect(()=>{
    const host=mount.current;
    let renderer;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch{return}
    host.appendChild(renderer.domElement);
    const canvas=renderer.domElement;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(38,1,.1,50);
    camera.position.z=4.3;
    const controls=new TrackballControls(camera,canvas);
    controls.noZoom=true;
    controls.noPan=true;
    controls.rotateSpeed=3;
    const globe=new THREE.Group();
    scene.add(globe);
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(.98,48,32),new THREE.MeshBasicMaterial({color:0x191b17})));
    const grid=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1,3)),new THREE.LineBasicMaterial({color:0xb99058,opacity:.35,transparent:true}));
    globe.add(grid);
    const frames=[],textures=[];
    const loader=new THREE.TextureLoader();
    const count=films.length;
    const columns=Math.max(3,Math.ceil(Math.sqrt(count*2)));
    films.forEach((film,i)=>{
      const rows=Math.ceil(count/columns);
      const row=Math.floor(i/columns);
      const columnsHere=Math.min(columns,count-row*columns);
      const phi=rows===1 ? Math.PI/2 : .5+(Math.PI-1)*(row+.5)/rows;
      const angle=(i%columns)*2*Math.PI/columnsHere+row*.34;
      const width=Math.min(1.12,4.9*Math.sin(phi)/columnsHere);
      const texture=loader.load(film.poster);
      texture.colorSpace=THREE.SRGBColorSpace;
      textures.push(texture);
      const frame=new THREE.Mesh(new THREE.PlaneGeometry(width,width*.48),new THREE.MeshBasicMaterial({map:texture}));
      frame.position.set(Math.sin(angle)*Math.sin(phi),Math.cos(phi),Math.cos(angle)*Math.sin(phi)).multiplyScalar(1.02);
      frame.lookAt(frame.position.clone().multiplyScalar(2));
      frame.userData.slug=film.slug;
      globe.add(frame);frames.push(frame);
    });
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false,dragging=false,startX=0,startY=0,frameId=0,last=0;
    function draw(now){
      frameId=requestAnimationFrame(draw);
      if(!visible||document.hidden){last=0;return}
      if(!dragging&&!reduced.matches&&last)globe.rotation.y+=Math.min(now-last,40)*.00015;
      last=now;controls.update();renderer.render(scene,camera);
    }
    function down(e){dragging=true;startX=e.clientX;startY=e.clientY}
    function up(e){
      if(!dragging)return;
      dragging=false;
      if(Math.hypot(e.clientX-startX,e.clientY-startY)>5)return;
      const r=canvas.getBoundingClientRect();
      const ray=new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);
      const first=ray.intersectObjects([globe.children[0],...frames],false)[0];
      if(first?.object.userData.slug)router.push('/films/'+first.object.userData.slug);
    }
    const cancel=()=>{dragging=false};
    canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);
    const resize=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();controls.handleResize()});
    resize.observe(host);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});
    observer.observe(host);frameId=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frameId);resize.disconnect();observer.disconnect();controls.dispose();canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',cancel);globe.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});textures.forEach(t=>t.dispose());renderer.dispose();canvas.remove()};
  },[key,router]);
  return <div className="canvas" ref={mount} aria-hidden="true"/>;
}
