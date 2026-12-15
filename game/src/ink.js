// Each view has a private paint server namespace. Decorative variation comes
// from local fixed sequences, independent of the deck of alterations.
'use strict';
const plates = [];
function randomStream(key) {
  let n=2166136261;
  for(const ch of String(key)) n=Math.imul(n ^ ch.charCodeAt(0),16777619);
  return () => {
    n=(n+0x6D2B79F5)|0;
    let k=Math.imul(n^(n>>>15),n|1);
    k^=k+Math.imul(k^(k>>>7),k|61);
    return ((k^(k>>>14))>>>0)/4294967296;
  };
}
const Ink = (() => {
  const ink='#163348', milk='#fff6d8', gold='#ffbe38', red='#e74935';
  const rep=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
  const paint=(f,s,w)=>`fill="${f||'none'}" ${s?`stroke="${s}" stroke-width="${w}"`:''}`;
  const p=(d,f,s,w=2)=>`<path d="${d}" ${paint(f,s,w)}/>`;
  const line=(d,s=ink,w=2)=>p(d,null,s,w);
  const c=(x,y,r,f,s,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" ${paint(f,s,w)}/>`;
  const e=(x,y,a,b,f,s,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${paint(f,s,w)}/>`;
  const r=(x,y,w,h,f,round=0,s,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" ${paint(f,s,sw)}/>`;
  const g=(content,transform='',op=1)=>`<g transform="${transform}" opacity="${op}">${content}</g>`;
  const at=(x,y,content,z=1,deg=0,flip=false)=>g(content,`translate(${x} ${y}) rotate(${deg}) scale(${flip?-z:z} ${z})`);
  const text=(x,y,word,size,f=ink,family='Georgia,serif')=>`<text x="${x}" y="${y}" fill="${f}" text-anchor="middle" font-family="${family}" font-weight="bold" font-size="${size}" letter-spacing="1">${word}</text>`;
  const star=(x,y,a,b,n,f,s,w=1,deg=0)=>at(x,y,p('M'+rep(n*2,i=>{
    const t=i*Math.PI/n,R=i%2?b:a;
    return `${(Math.sin(t)*R).toFixed(2)} ${(-Math.cos(t)*R).toFixed(2)} `;
  })+'Z',f,s,w),1,deg);
  const spark=(x,y,z,f=milk)=>at(x,y,p('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',f),z);
  // A stock of engraved marks shared by the six paintings.
  function sun(x,y,radius,light='#fff6ba',rim='#ffcd53'){
    return at(x,y,g(rep(30,i=>at(0,0,p(`M-1 -40l-6 -${i%2?30:94}h12L2 -40Z`,light),1,i*12)), '',.2)
      +c(0,0,radius+9,null,light,1.3)+c(0,0,radius,rim,light,3)+c(-2,-2,radius-4,light));
  }
  function cloud(x,y,z=1,f=milk,shadow='#ffdba0'){
    return at(x,y,p('M-125 0Q-119 -6 -93 -5Q-85 -19 -58 -16Q-55 -30 -28 -26C-25 -63 12 -68 29 -44C45 -50 66 -42 66 -26Q87 -28 92 -12Q100 -14 116 -4L149 0Z',f)
      +p('M-90 0Q-75 -11 -49 -8Q-35 -26 -3 -15Q14 -34 37 -30Q25 -27 21 -18Q51 -19 56 -8Q82 -10 100 0Z',shadow)
      +p('M-94 5L80 3L49 8L122 11L-62 11L-27 7Z',f)
      +line('M-133 12h40m146 6h41M-54 16h23',f,3),z);
  }
  function bird(x,y,z,deg=0,dark=ink) {
    return at(x,y,p('M-21 -6Q-8 -7 0 3Q8 -10 23 -8Q7 -3 1 8L-2 8Q-6 1 -21 -6Z',milk,dark,2.1),z,deg);
  }
  function pennant(x,y,z,fill=red,flip=false){
    return at(x,y,p('M0 0C14 -5 19 8 38 3L28 11L35 18C20 20 13 10 0 15Z',fill,ink,2.4)+line('M4 3Q12 1 20 6',milk,1.8),z,0,flip);
  }
  function leaf(x,y,z,angle,fill,spine=ink){
    return at(x,y,p('M0 0Q-25 -21 1 -52Q18 -22 0 0Z',fill,ink,1.6)+line('M0 0Q-4 -15 0 -41M-2 -16l9 -9',spine,1.6),z,angle);
  }
  function flower(x,y,z,f=red,mid=gold,n=6) {
    return at(x,y,rep(n,i=>at(0,0,p('M0 0Q-13 -12 -5 -17Q2 -22 6 -15Q10 -10 0 0Z',f,ink,1.5),1,i*360/n))+c(0,0,5,mid,ink,1.8)+c(-1,-2,1.6,milk),z);
  }
  function shrub(x,y,z,seed,colors=['#164653','#168377','#65ab61','#e2cc42'],petal='#ff6441'){
    const rand=randomStream(seed);
    return at(x,y,rep(18,i=>leaf(rand()*86-43,rand()*22,.6+rand()*.98,rand()*160-80,colors[i%colors.length]))
      +rep(9,i=>flower(rand()*108-54,rand()*46-37,.32+rand()*.35,i%4?petal:milk)),z);
  }
  function bunting(x,y,w,h,z=1,colors=[red,milk,'#23a194',gold]){
    const point=t=>[w*t,4*h*t*(1-t)];
    return at(x,y,line(`M0 0q${w/2} ${2*h} ${w} 0`,ink,2)
      +rep(10,i=>{
        const [a,b]=point((i+.5)/10);
        return at(a,b,p('M-10 0H10L0 22Z',colors[i%colors.length],ink,1.5)+line('M-7 3h12',milk,1),z,Math.atan(4*h*(1-2*(i+.5)/10)/w)*57.3);
      }));
  }
  function ripples(y,h,n,colors,seed=57){
    const rand=randomStream(seed);
    return rep(n,()=>{
      const t=rand(),x=Math.round(rand()*600),w=8+Math.floor(rand()*28*(1+t)),yy=Math.round(y+t*h);
      return at(x,yy,p(`M0 0l${w} -1l${-w*.45} 2l${w*.27} 1L-6 2Z`,colors[Math.floor(rand()*colors.length)]),.5+t*.85);
    });
  }
  function render(index,namespace,changes={},view="0 0 600 500") {
    let definitions='';
    function grad(key,stops,radial=false,diagonal=false) {
      const name=namespace+key, tag=radial?'radialGradient':'linearGradient';
      definitions+=`<${tag} id="${name}" ${radial?'':`x1="0" y1="0" x2="${diagonal?1:0}" y2="1"`}>`
        +stops.map((color,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${color}"/>`).join('')+`</${tag}>`;
      return `url(#${name})`;
    }
    const art=plates[index].draw(key=>changes[key]||0,grad);
    const name=namespace+'hatch';
    definitions+=`<pattern id="${name}" patternUnits="userSpaceOnUse" width="5" height="5"><path d="M0 5L5 0M-1 1L1 -1M4 6L6 4" stroke="#583e35" stroke-opacity=".08" stroke-width=".65"/></pattern>`;
    return `<svg class="scene" viewBox="${view}" preserveAspectRatio="xMidYMid slice" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><defs>${definitions}</defs>${art}${r(0,0,600,500,`url(#${name})`)}</svg>`;
  }
  return {ink,milk,gold,red,rep,p,line,c,e,r,g,at,text,star,spark,sun,cloud,bird,pennant,leaf,flower,shrub,bunting,ripples,render};
})();

