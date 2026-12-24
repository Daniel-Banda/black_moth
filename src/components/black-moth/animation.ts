/** BLACK MOTH — Metamorphosis V2 / Next.js — fade-out final sin partículas. */
export type BlackMothOptions = { oncePerSession?: boolean; onComplete?: () => void };

export function startBlackMothPreloader(
  ROOT: HTMLDivElement,
  { oncePerSession = true, onComplete }: BlackMothOptions = {},
): () => void {
  const sessionKey='black-moth-metamorphosis-v2-played';
  let seenThisSession=false;
  try { seenThisSession=oncePerSession && sessionStorage.getItem(sessionKey)==='1'; } catch {}
  // Guard against an incomplete DOM, without blocking the real website.
  if (!ROOT.querySelector('#bm-composition')) {
    ROOT.style.display = 'none';
    return () => {};
  }
const svg=ROOT.querySelector<SVGSVGElement>('#bm-composition')!;
const icon=svg.querySelector<SVGGElement>('#bm-icon-shift')!;
const symbol=svg.querySelector<SVGGElement>('#bm-symbol')!;
const left=svg.querySelector<SVGGElement>('#bm-left-wing')!,right=svg.querySelector<SVGGElement>('#bm-right-wing')!;
const body=svg.querySelector<SVGPathElement>('#bm-body')!,aL=svg.querySelector<SVGGElement>('#bm-ant-left')!,aR=svg.querySelector<SVGGElement>('#bm-ant-right')!;
const word=svg.querySelector<SVGGElement>('.bm-wordmark')!;
const letters=Array.from(word.querySelectorAll<SVGGElement>('.bm-glyph'));
const ambient=ROOT.querySelector<HTMLDivElement>('.bm-ambient')!, flare=ROOT.querySelector<HTMLDivElement>('.bm-flare')!;
const rust=[135,60,34],olive=[65,73,54],bone=[221,216,202];
const TOTAL=4.65;
const qs=new URLSearchParams(location.search),capture=qs.has('capture');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let raf=0, start=0, running=false, finished=false, disposed=false;
const clamp=(v: number,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a: number,b: number,p: number)=>a+(b-a)*p;
const ease=(x: number)=>{let t=clamp(x);return t*t*(3-2*t)};
const out=(x: number)=>1-Math.pow(1-clamp(x),4);
const range=(t: number,a: number,b: number)=>clamp((t-a)/(b-a));
const L=(a: number[],b: number[],x: number)=>a.map((v,i)=>Math.round(lerp(v,b[i],x)));
const color=(arr: number[])=>'rgb('+arr.join(',')+')';
const setGlyph=(element: SVGGElement,opacity: number,dy: number,blur: number)=>{
 element.style.opacity=String(clamp(opacity));
 element.style.transform='translate(0px,'+dy.toFixed(2)+'px)';
 // visual softness only, avoids jarring letter-by-letter reveal
 element.style.filter=blur>0.12?'blur('+blur.toFixed(2)+'px)':'none';
};
function render(t: number){
 t=clamp(t,0,TOTAL);const assemble=out(range(t,.12,.98));
 const c1=ease(range(t,1.06,1.78)),c2=ease(range(t,1.79,2.53));
 function waveColor(delay: number){
  const first=ease(range(t,1.06+delay,1.58+delay));
  const second=ease(range(t,1.79+delay,2.32+delay));
  return L(L(rust,olive,first),bone,second);
 }
 const leftC=waveColor(0), centerC=waveColor(.11), rightC=waveColor(.20);
 const c=centerC;
 left.style.color=color(leftC);right.style.color=color(rightC);body.style.color=color(centerC);
 aL.style.color=color(leftC);aR.style.color=color(rightC);
 symbol.style.color=color(centerC);
 const morph=Math.sin(Math.PI*range(t,1.06,1.78))* ((t>=1.06&&t<=1.78)?1:0)
             +Math.sin(Math.PI*range(t,1.79,2.53))* ((t>=1.79&&t<=2.53)?1:0);
 const enter=ease(range(t,2.55,3.42));
 const breath=Math.sin(t*10.6)*(.7+.4*morph)*(.25+ (1-enter)*.8);
 const leftDX=lerp(51,0,assemble)+5.4*morph;
 const rightDX=lerp(-51,0,assemble)-5.4*morph;
 const leftAng=lerp(35,0,assemble)+13*morph+breath;
 const rightAng=lerp(-35,0,assemble)-13*morph-breath;
 const yFloat=(1-enter)*(Math.sin(t*4.1)*1.15) ;
 left.setAttribute('transform',`translate(${leftDX.toFixed(3)} ${(lerp(17,0,assemble)+2*morph+yFloat).toFixed(3)}) rotate(${leftAng.toFixed(3)} -7 -17)`);
 right.setAttribute('transform',`translate(${rightDX.toFixed(3)} ${(lerp(17,0,assemble)+2*morph+yFloat).toFixed(3)}) rotate(${rightAng.toFixed(3)} 7 -17)`);
 body.setAttribute('transform',`translate(0 ${lerp(16,0,assemble).toFixed(2)}) scale(${(1-.06*morph).toFixed(3)} ${lerp(.42,1-.115*morph,assemble).toFixed(3)})`);
 const ant=out(range(t,.47,.99));
 aL.setAttribute('transform',`translate(${lerp(8,0,ant).toFixed(2)} ${lerp(14,0,ant).toFixed(2)}) rotate(${lerp(12,0,ant).toFixed(2)} -7 -17)`);
 aR.setAttribute('transform',`translate(${lerp(-8,0,ant).toFixed(2)} ${lerp(14,0,ant).toFixed(2)}) rotate(${lerp(-12,0,ant).toFixed(2)} 7 -17)`);
 aL.style.opacity=aR.style.opacity=String(ant);
 symbol.style.opacity=String(ease(range(t,.18,.71)));
 const scale=lerp(1.41,1,enter) * (1+.022*morph);
 const x=lerp(223,0,enter),y=lerp(2,0,enter)-morph*1.2;
 icon.setAttribute('transform',`translate(${x.toFixed(3)} ${y.toFixed(3)}) translate(114 95) scale(${scale.toFixed(4)}) translate(-114 -95)`);
 // staggered typography in the ORIGINAL wordmark vector contours
 word.style.opacity=String(ease(range(t,2.66,2.92)));
 letters.forEach((g,i)=>{
  const p=out(range(t,2.68+i*.033,3.17+i*.029));
  setGlyph(g,p,(1-p)*12,(1-p)*2.3);
 });
 ambient.style.opacity=String((1-enter)*.66*Math.min(1,assemble+.1)*(1-.35*c2));
 ambient.style.background=`radial-gradient(ellipse 24vw 14vw at 50% 50%, rgba(${c.join(',')},.09), transparent 75%)`;
 flare.style.opacity=String(Math.max(0,(1-Math.abs(t-1.35)/.35)*.35,(1-Math.abs(t-2.06)/.35)*.3));
 flare.style.width=`${lerp(30,260,ease(range(t,1.05,1.75)))}px`;
 // Salida: el preloader ENTERO (logo + fondo) desaparece con opacidad.
 // Mantiene el logo completo visible hasta 3.83 s y luego revela la web suavemente.
 const fade=ease(range(t,3.83,TOTAL));
 ROOT.style.opacity=String(1-fade);
 ROOT.style.background='var(--bm-obsidian)';
 ROOT.style.visibility=t>=TOTAL?'hidden':'visible';
 ROOT.style.pointerEvents=t>=TOTAL?'none':'auto';
 ROOT.setAttribute('aria-hidden',t>=TOTAL?'true':'false');
 if(t>=TOTAL&&!finished){finished=true;running=false;if(oncePerSession){try{sessionStorage.setItem(sessionKey,'1')}catch(e){}}document.documentElement.classList.add('bm-intro-done');window.dispatchEvent(new CustomEvent('blackmoth:ready'));onComplete?.();}
}
function tick(now: number){if(!running || disposed)return;render((now-start)/1000);if(!finished)raf=requestAnimationFrame(tick);}
function play(){cancelAnimationFrame(raf);finished=false;running=true;ROOT.style.opacity='1';ROOT.style.visibility='visible';ROOT.style.pointerEvents='auto';document.documentElement.classList.remove('bm-intro-done');render(0);start=performance.now();raf=requestAnimationFrame(tick);}

  if ((reduced || seenThisSession) && !capture) {
    render(TOTAL);
  } else if (capture) {
    render(0);
  } else {
    raf=requestAnimationFrame(() => { if (!disposed) play(); });
  }
  return () => {
    disposed = true;
    running = false;
    cancelAnimationFrame(raf);
  };
}
