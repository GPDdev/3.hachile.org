import {geoOrthographic,geoGraticule,geoPath,geoDistance,feature} from './projection.js';
const canvas=document.querySelector('.planet canvas');
const ctx=canvas.getContext('2d'), projection=geoOrthographic(), path=geoPath(projection,ctx);
const grid=geoGraticule().step([15,15])(), sphere={type:'Sphere'};
const cities=[[121.47,31.23],[114.17,22.32],[-1.26,51.75]];
const pins=[...document.querySelectorAll('.planet button')], output=document.querySelector('output');
let lon=92,lat=8,side,land,drag;
function paint(shape,fill,stroke,width){
 ctx.beginPath();path(shape);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();
}
function render(){
 projection.rotate([-lon,-lat]);
 ctx.clearRect(0,0,side,side);
 paint(sphere,'#fdfdfd','#999',1);
 if(land)paint(land,'#dedede','#999',.52);
 paint(grid,null,'#999',.45);
 cities.forEach((pt,i)=>{
  const [x,y]=projection(pt),pin=pins[i];
  pin.hidden=geoDistance([lon,lat],pt)>Math.PI/2-.15;
  pin.style.left=x+'px';pin.style.top=y+'px';
 });
}
function resize(){
 side=canvas.clientWidth;
 const dpr=Math.min(2,devicePixelRatio*1.3);
 canvas.width=canvas.height=Math.round(side*dpr);ctx.scale(dpr,dpr);
 projection.translate([side/2,side/2]).scale(side/2-1);
 render();
}
new ResizeObserver(resize).observe(canvas);
resize();
fetch('/assets/world.json').then(r=>r.json()).then(data=>{
 land=feature(data,data.objects.countries);render();
});
function turn(x,y){
 lon=(x+540)%360-180;lat=Math.min(85,Math.max(-85,y));render();
}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,lon,lat};
};
canvas.onlostpointercapture=()=>drag=null;
canvas.onpointerleave=()=>output.innerHTML='LAT —<br>LON —';
canvas.onpointermove=e=>{
 const r=canvas.getBoundingClientRect();
 if(drag)turn(drag.lon-(e.clientX-drag.x)*120/r.width,drag.lat+(e.clientY-drag.y)*120/r.width);
 const [x,y]=projection.invert([(e.clientX-r.left)*side/r.width,(e.clientY-r.top)*side/r.height]);
 output.innerHTML='LAT '+Math.abs(y).toFixed(4)+'° '+(y<0?'S':'N')+'<br>LON '+Math.abs(x).toFixed(4)+'° '+(x<0?'W':'E');
};
canvas.onkeydown=e=>{
 const delta={ArrowRight:[-6,0],ArrowLeft:[6,0],ArrowDown:[0,6],ArrowUp:[0,-6],Home:[92-lon,8-lat]}[e.key];
 if(delta){e.preventDefault();turn(lon+delta[0],lat+delta[1])}
};
for(const btn of document.querySelectorAll('.bio button'))btn.addEventListener('click',()=>turn(...cities[+btn.dataset.city]));
