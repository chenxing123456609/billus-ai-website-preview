import {ref,watch,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';

const asset='/billus-ai-website-preview/assets/company/rabbit-body-code-particles-20261128';

export default{
 props:{disperse:Boolean,hoverInteractive:{type:Boolean,default:true}},emits:['scatter-start'],
 setup(props,{emit}){
  const root=ref(null),canvas=ref(null),ready=ref(false);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const controller=new AbortController();
  let host=null,context=null,source=null,particles=[],buckets=[],frame=0,previous=0,visible=true,disposed=false,settled=true,gathering=false;
  let resizeObserver=null,intersectionObserver=null,width=0,height=0,dpr=1,scale=1,mix=0;
  let pointer={x:0,y:0,active:false};
  function state(value){if(root.value)root.value.dataset.motion=value;}
  function stop(){cancelAnimationFrame(frame);frame=0;previous=0;}
  function draw(){
   if(!context||!source)return;
   context.setTransform(dpr,0,0,dpr,0,0);context.clearRect(0,0,width,height);
   context.font=`${Math.max(7.5,8.8*scale)}px Consolas,monospace`;context.textAlign='center';context.textBaseline='middle';
   for(const bucket of buckets){
    context.beginPath();
    for(const point of bucket.points){if(!point.glyph){context.moveTo(point.x+point.r,point.y);context.arc(point.x,point.y,point.r,0,Math.PI*2);}}
    context.fillStyle=bucket.color;context.globalAlpha=bucket.opacity;context.fill();
    for(const point of bucket.points){if(point.glyph)context.fillText(point.glyph,point.x,point.y);}
   }
   context.globalAlpha=1;
  }
  function reset(){
   gathering=false;
   mix=props.disperse?1:0;pointer.active=false;settled=true;
   for(const point of particles){point.x=point.hx+point.sx*mix*5;point.y=point.hy+point.sy*mix*5;point.vx=0;point.vy=0;}
   state(props.disperse?'dispersed':'rest');draw();
  }
  function gather(){
   if(!source||!context)return;
   if(motion.matches){reset();return;}
   stop();gathering=true;mix=1;pointer.active=false;settled=false;
   for(const point of particles){point.x=point.hx+point.sx*5;point.y=point.hy+point.sy*5;point.vx=0;point.vy=0;}
   state('assembling');draw();start();
  }
  function tick(time){
   frame=0;
   if(disposed||!visible||document.hidden||motion.matches){previous=0;return;}
   const dt=previous?Math.min(2,(time-previous)/16.667):1;previous=time;
   const gentle=gathering||props.disperse;
   const targetMix=props.disperse?1:gathering?0:Number(pointer.active),spread=gentle?5:1;
   const smoothing=gathering?.945:props.disperse?.95:.88,stiffness=gentle?.018:.032;
   mix+=(targetMix-mix)*(1-Math.pow(smoothing,dt));
   const radius=Math.max(80,Math.min(150,height*.27));
   let energy=0;
   for(const point of particles){
    const tx=point.hx+point.sx*mix*spread,ty=point.hy+point.sy*mix*spread;
    point.vx+=(tx-point.x)*stiffness*dt;point.vy+=(ty-point.y)*stiffness*dt;
    if(pointer.active&&!props.disperse&&!gathering){
     const dx=point.x-pointer.x,dy=point.y-pointer.y,distance=Math.hypot(dx,dy);
     if(distance<radius){const force=Math.pow(1-distance/radius,2)*3.5*dt;point.vx+=dx/Math.max(distance,1)*force;point.vy+=dy/Math.max(distance,1)*force;}
    }
    const damping=Math.pow(gentle?.78:.79,dt);point.vx*=damping;point.vy*=damping;
    point.x+=point.vx*dt;point.y+=point.vy*dt;
    energy=Math.max(energy,Math.abs(point.x-tx)+Math.abs(point.y-ty),Math.abs(point.vx)+Math.abs(point.vy));
   }
   draw();
   if((pointer.active&&!props.disperse&&!gathering)||energy>(gentle?.65:.045)||Math.abs(mix-targetMix)>(gentle?.0015:.001)){frame=requestAnimationFrame(tick);}
   else{stop();if(props.disperse){settled=true;state('dispersed');}else reset();}
  }
  function start(){if(!source||!context||frame||!visible||document.hidden||motion.matches)return;settled=false;frame=requestAnimationFrame(tick);}
  function leave(){if(gathering||props.disperse||(!pointer.active&&settled))return;pointer.active=false;state('returning');start();}
  function move(event){
   if(!source||gathering||props.disperse||!props.hoverInteractive||motion.matches||event.pointerType==='touch')return;
   const rect=host.getBoundingClientRect();pointer.x=event.clientX-rect.left;pointer.y=event.clientY-rect.top;
   const b=source.bounds;
   const halfWidth=(b[2]-b[0])*scale/2+12,halfHeight=(b[3]-b[1])*scale/2+10;
   const inside=Math.abs(pointer.x-width/2)<=halfWidth&&Math.abs(pointer.y-height/2)<=halfHeight;
   if(inside){pointer.active=true;state('scattering');start();emit('scatter-start');}else leave();
  }
  function resize(){
   if(!source||!root.value||!canvas.value||!context)return;
   const oldParticles=particles,oldWidth=width,wasAnimating=!settled;
   stop();const rect=root.value.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(devicePixelRatio||1,2);
   canvas.value.width=Math.round(width*dpr);canvas.value.height=Math.round(height*dpr);
   const b=source.bounds,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;
   scale=Math.min(width*.9/(b[2]-b[0]),height*.96/(b[3]-b[1]));
   // A wider glyph grid keeps the enlarged characters individually readable.
   const cells=new Set(),cellX=Math.max(6,5.5/scale),cellY=Math.max(8,7.5/scale);
   const points=source.points.filter(([x,y])=>{const cell=Math.round(x/cellX)+':'+Math.round(y/cellY);if(cells.has(cell))return false;cells.add(cell);return true;});
   particles=points.map(([x,y,r,color,opacity,sx,sy,glyph])=>({hx:width/2+(x-cx)*scale,hy:height/2+(y-cy)*scale,r:r*scale,color,opacity,glyph:glyph||'',sx:sx*scale,sy:sy*scale,x:0,y:0,vx:0,vy:0}));
   const colors=['#285c25','#4f7c39','#a7bd92','#397b29'];
   const groups=new Map();for(const point of particles){const key=point.color*10+point.opacity;if(!groups.has(key))groups.set(key,{color:colors[point.color],opacity:point.color===2?.24:Math.min(.94,.38+point.opacity*.08),points:[]});groups.get(key).points.push(point);}buckets=[...groups.values()];
   if(!ready.value&&!props.disperse&&!motion.matches)gather();
   else if(wasAnimating&&(gathering||props.disperse)&&oldParticles.length===particles.length&&!motion.matches){
    particles.forEach((point,index)=>{const old=oldParticles[index];point.x=old.x+(width-oldWidth)/2;point.y=old.y;point.vx=old.vx;point.vy=old.vy;});
    settled=false;state(gathering?'assembling':'dispersing');draw();start();
   }else reset();
   root.value.dataset.pointCount=String(particles.length);root.value.dataset.codeCount=String(source.codeCount||0);root.value.dataset.interactive=String(props.hoverInteractive&&!motion.matches);ready.value=true;
  }
  function visibility(){if(document.hidden)stop();else if(gathering||!settled)start();}
  function motionChange(){stop();reset();if(root.value)root.value.dataset.interactive=String(props.hoverInteractive&&!motion.matches);}
  watch(()=>props.disperse,value=>{pointer.active=false;if(!value){gather();return;}gathering=false;state('dispersing');if(motion.matches){stop();reset();}else start();});
  onMounted(async()=>{
   host=root.value.closest('.about-story-hero');context=canvas.value.getContext('2d');if(!host||!context){state('fallback');return;}
   host.addEventListener('pointermove',move,{passive:true});host.addEventListener('pointerleave',leave);host.addEventListener('pointercancel',leave);
   document.addEventListener('visibilitychange',visibility);window.addEventListener('blur',leave);motion.addEventListener('change',motionChange);
   resizeObserver=new ResizeObserver(resize);resizeObserver.observe(root.value);
   if('IntersectionObserver'in window){intersectionObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)stop();else if(gathering||!settled)start();});intersectionObserver.observe(root.value);}
   try{const response=await fetch(asset+'.json',{signal:controller.signal});if(!response.ok)throw new Error('Particle data unavailable');const data=await response.json();if(disposed)return;source=data;resize();}catch(error){if(!disposed)root.value.dataset.motion='fallback';}
  });
  onBeforeUnmount(()=>{disposed=true;controller.abort();stop();resizeObserver?.disconnect();intersectionObserver?.disconnect();host?.removeEventListener('pointermove',move);host?.removeEventListener('pointerleave',leave);host?.removeEventListener('pointercancel',leave);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('blur',leave);motion.removeEventListener('change',motionChange);});
  return{root,canvas,ready,asset};
 },
 template:`<div ref="root" class="about-rabbit-particles" :data-ready="ready" data-motion="loading" aria-hidden="true"><img class="about-rabbit-fallback" :src="asset+'.svg'" alt="" width="600" height="720" decoding="async"><canvas ref="canvas" class="about-rabbit-canvas"></canvas></div>`,
};
