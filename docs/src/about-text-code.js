// Turn the visible text itself into code glyphs, then assemble the next text in place.
export function createAboutTextCode({canvas,motion}){
 const context=canvas?.getContext('2d');
 const alphabet='01{}<>/;+=AI';
 let frame=0,version=0,disposed=false,finishRun=null,width=0,height=0;
 const hidden=new Set();
 const random=(index,salt)=>{const n=Math.sin(index*12.9898+salt*78.233)*43758.5453;return n-Math.floor(n);};
 function clear(){if(context)context.clearRect(0,0,width,height);if(canvas){canvas.dataset.motion='idle';canvas.dataset.progress='0';}}
 function show(element){if(element){element.classList.remove('about-code-hidden');hidden.delete(element);}}
 function hide(element){if(element){element.classList.add('about-code-hidden');hidden.add(element);}}
 function cancel(){version++;cancelAnimationFrame(frame);frame=0;finishRun?.(false);finishRun=null;for(const element of hidden)element.classList.remove('about-code-hidden');hidden.clear();clear();}
 function sample(element){
  if(!context||!element)return[];
  const bounds=canvas.getBoundingClientRect(),clip=element.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  width=bounds.width;height=bounds.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  context.setTransform(dpr,0,0,dpr,0,0);context.textAlign='center';context.textBaseline='middle';
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT),range=document.createRange(),particles=[];
  let node;
  while((node=walker.nextNode())&&particles.length<1500){
   const parent=node.parentElement;
   if(!parent||parent.closest('button,svg,canvas,[aria-hidden="true"]')||!node.textContent.trim())continue;
   const style=getComputedStyle(parent),size=parseFloat(style.fontSize);
   if(style.display==='none'||style.visibility==='hidden')continue;
   let offset=0;
   for(const glyph of node.textContent){
    const start=offset;offset+=glyph.length;if(!glyph.trim())continue;
    range.setStart(node,start);range.setEnd(node,offset);const r=range.getBoundingClientRect();
    if(!r.width||r.bottom<=Math.max(bounds.top,clip.top)||r.top>=Math.min(bounds.bottom,clip.bottom))continue;
    const index=particles.length;
    particles.push({glyph,x:r.left-bounds.left+r.width/2,y:r.top-bounds.top+r.height/2,size,font:style.fontWeight+' '+size+'px '+style.fontFamily,color:style.color,code:alphabet[index%alphabet.length],dx:(random(index,1)-.5)*Math.min(620,width*.8),dy:(random(index,2)-.5)*Math.min(380,height*.65),seed:random(index,3)*Math.PI*2});
    if(particles.length>=1500)break;
   }
  }
  canvas.dataset.codeCount=String(particles.length);return particles;
 }
 function animate(particles,incoming,token,direction){
  if(!particles.length||motion.matches)return Promise.resolve(true);
  canvas.dataset.motion=incoming?'gathering':'scattering';
  return new Promise(resolve=>{
   let start=0;finishRun=resolve;
   function tick(now){
    if(disposed||token!==version){finishRun=null;resolve(false);return;}
    if(!start)start=now;
    const t=Math.min(1,(now-start)/(incoming?540:520));
    const spread=incoming?Math.pow(1-t,3):1-Math.pow(1-t,3);
    const alpha=incoming?Math.min(1,t*1.7):Math.pow(1-t,.8);
    const codeMix=incoming?Math.min(1,(1-t)*3.4):Math.min(1,t*4.8);
    context.clearRect(0,0,width,height);canvas.dataset.progress=t.toFixed(2);
    for(const point of particles){
     const x=point.x+point.dx*spread,y=point.y+point.dy*spread+Math.sin(point.seed+t*4)*spread*7*direction;
     if(codeMix<1){context.globalAlpha=alpha*(1-codeMix);context.font=point.font;context.fillStyle=point.color;context.fillText(point.glyph,x,y);}
     if(codeMix>0){context.globalAlpha=alpha*codeMix;context.font=Math.max(9,Math.min(12,point.size*.65))+'px Consolas,monospace';context.fillStyle=point.seed>4?'#337a27':'#687c5e';context.fillText(point.code,x,y);}
    }
    context.globalAlpha=1;
    if(t<1)frame=requestAnimationFrame(tick);else{frame=0;finishRun=null;resolve(true);}
   }
   frame=requestAnimationFrame(tick);
  });
 }
 async function swap(element,renderNext,direction=1){
  if(disposed)return false;
  if(!context||motion.matches){await renderNext();return!disposed;}
  const token=++version,oldParticles=sample(element);hide(element);
  if(!await animate(oldParticles,false,token,direction)){show(element);return false;}
  if(disposed||token!==version){show(element);return false;}
  const next=await renderNext();show(element);
  if(disposed||token!==version||!next)return false;
  const nextParticles=sample(next);hide(next);
  const finished=await animate(nextParticles,true,token,direction);show(next);clear();
  return finished&&!disposed;
 }
 clear();
 return{swap,cancel,dispose(){disposed=true;cancel();}};
}
