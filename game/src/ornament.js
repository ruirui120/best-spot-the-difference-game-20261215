'use strict';
// Brass and enamel fittings around the atlas.
const Trim=(()=>{
  const {rep,p,line,c,r,g,at,star,spark,text}=Ink;
  const ink='#092a39', paper='#fff1c7', brass='#ffcf6a', sea='#43c6b6';
  function svg(body,w,h,cls=''){
    return `<svg class="${cls}" aria-hidden="true" viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  }
  function rose(size=74){
    return `<span class="rose" style="--size:${size}px">`+svg(at(50,50,
      c(0,0,39,ink,brass,1.5)+c(0,0,32,null,brass,1.2)
      +rep(32,i=>at(0,0,line('M0 -35v'+(i%4?2:5),paper,1.2),1,i*11.25))
      +star(0,0,40,10,4,sea,ink,1.5,45)
      +rep(4,i=>at(0,0,p('M0 -48L9 -9L0 0L-9 -9Z',brass,ink,1.8)+p('M0 -43L-7 -10L0 -3Z',paper)
        +p('M0 -40L6 -10L0 -3Z','#ca843d'),1,i*90))
      +c(0,0,7,ink,paper,1.6)+c(0,0,4,sea)
    ),100,100)+'</span>';
  }
  function icon(key,size=22){
    const f='currentColor';
    const path=(d,w=2)=>line(d,f,w);
    const fill=d=>p(d,f);
    const dot=(x,y,rad)=>c(x,y,rad,f);
    const art={
      time:()=>c(12,13,8.5,null,f,2)+path('M10 1h4M12 5V2M12 8v6l3 1M19 6l1.5 -1.5'),
      score:()=>star(12,12,11,5.6,5,brass,'#fbab3e',1.6)+p('M12 2V12L7 9Z',paper),
      wrong:()=>c(12,12,9,null,f,2.3)+path('M9 9l6 6M9 15l6 -6',2.6),
      streak:()=>p('M12 1Q19 7 17 12Q20 11 20 8Q26 22 12 23Q1 23 3 12Q7 14 7 8L10 11Q14 7 12 1Z','#ff743b','#ff9855',1.2)+p('M12 22Q5 20 11 13Q11 16 14 12Q20 21 12 22','#ffe26a'),
      hint:()=>path('M9 18C9 14 5 15 5 9A7 7 0 1 1 19 9C19 14 15 14 15 18ZM10 21h4M12 17v-6m-2 -1l2 2l2 -2'),
      lens:()=>c(10,10,7.6,null,f,2.5)+path('M16 16l5 5',3.4)+path('M7 9q1 -3 4 -3',1.5),
      pause:()=>r(5,3,5,18,f,1)+r(14,3,5,18,f,1),
      atlas:()=>path('M2 5l6 -3l8 3l6 -3v17l-6 3l-8 -3l-6 3ZM8 2v17M16 5v17'),
      audio:()=>fill('M2 9H6L13 3V21L6 15H2Z')+path('M16 8Q20 12 16 16M19 5Q26 12 19 19'),
      mute:()=>fill('M2 9H6L13 3V21L6 15H2Z')+path('M16 9l6 6M16 15l6 -6'),
      help:()=>c(12,12,10,null,f,2)+path('M9 9a3 3 0 1 1 4 3Q12 12 12 14')+dot(12,17.5,1.2),
      next:()=>path('M3 12H20M13 5L20 12L13 19',2.5),
      back:()=>path('M21 12H4M11 5L4 12L11 19',2.5),
      replay:()=>path('M5 9a8 8 0 1 1 1 8M4 3v7h7',2.5),
      lock:()=>r(4,10,16,12,f,2)+path('M7 11V8a5 5 0 0 1 10 0v3',2.5)+c(12,15,2,ink)+line('M12 16v2',ink),
      daily:()=>r(2,5,20,16,null,3,f,2)+path('M2 10H22M7 2v5M17 2v5')+star(12,15.5,4,2,5,f),
      random:()=>at(12,12,r(-9,-9,18,18,null,4,f,2.2)+rep(5,i=>dot([0,-4,4,-4,4][i],[0,-4,-4,4,4][i],1.65)),1,14),
      check:()=>path('M3 13L9 19L21 5',3.4),
      quill:()=>fill('M1 23L10 12L7 13Q11 2 23 1L20 8L15 10L19 10Q14 18 7 17Z')+line('M6 18L17 7',ink,1.4),
      mouse:()=>r(5,1.5,14,21,null,7,f,2)+path('M12 6v4'),
      cross:()=>c(12,12,7,null,f,1.8)+path('M12 1v6M12 17v6M1 12h6M17 12h6'),
      twinkle:()=>spark(12,12,.99,f)
    };
    return `<span class="icon" style="width:${size}px;height:${size}px">${svg(art[key](),24,24)}</span>`;
  }
  function stars(count,size=28) {
    return `<span class="stars" style="--size:${size}px">`+rep(3,i=>svg(
      star(15,15,13.7,7.1,5,i<count?'#ffcb48':'#829098',i<count?'#ae5d20':'#596f72',1.3)
      +(i<count?p('M15 3L15 15L5 12L12 11Z','#fff7b4')+p('M15 15L22 24L21 17L26 12Z','#f59724'):'')
    ,30,30))+'</span>';
  }
  function corners(){
    return rep(4,i=>svg(p('M0 31V0H31L23 6Q8 8 6 23Z',brass,ink,1)+p('M2 3H19Q7 5 3 18Z',ink)+c(5,5,2.5,paper),32,32,'corner c'+i));
  }
  function waves(){
    return svg(`<defs><pattern id="swells" patternUnits="userSpaceOnUse" width="72" height="36">`
      +rep(3,i=>at([36,0,72][i],i?36:18,rep(4,j=>line(`M${-35+j*6} 0q${35-j*6} ${-33+j*6} ${70-j*12} 0`,'#87d5c9',.95))))
      +`</pattern></defs>`+r(0,0,1280,720,'url(#swells)'),1280,720,'swells');
  }
  function chart(){
    const coast='#b8854e', wash='#cc9b5e';
    const rand=randomStream(285);
    const shore='M-64 75Q25 60 39 101L95 117L76 147L34 148L29 193L62 234L39 254L84 292L40 304L34 353L-3 360L-32 414L-39 249Z';
    const island=(x,y,z,rot)=>at(x,y,rep(3,i=>at(0,0,p(shore,i===2?'#c48a49':null,coast,1.7),1.23-i*.11))
      +rep(14,i=>at(rand()*41-7,97+i*17,p('M-11 6L0 -11L11 6L1 1L-4 8Z',paper,ink,1.6))),z,rot);
    const seaWaves=rep(98,i=>at(1280*rand(),525*rand(),line('M-18 0q4 6 9 0q5 6 9 0q4 6 9 0q5 6 9 0',coast,1.6),.7+rand()*.66));
    const route='M216 148Q417 24 625 128T1055 130C1264 124 1262 372 1069 383Q862 488 630 387T204 384';
    return svg(g(rep(24,i=>line(`M${i*56} 0v540`,wash,.9))+rep(10,i=>line(`M0 ${i*56}h1280`,wash,.9)),'',.45)
      +g(island(-28,6,1,-9)+island(1265,114,.81,-51)+island(467,-50,1.3,10)+island(779,248,.89,-27)+seaWaves,'',.44)
      +g(at(639,267,rep(32,i=>at(0,0,line('M0 0V-720',coast,.8),1,i*11.25))+c(0,0,230,null,coast,2)),'',.36)
      +`<path d="${route}" fill="none" stroke="#a45336" stroke-width="4" stroke-dasharray="6 10"/>`
      +at(72,276,star(0,0,58,12,8,coast)+c(0,0,39,null,ink,1.4)+star(0,0,51,12,4,paper,ink,1.8)+star(0,0,27,7,4,ink)+text(0,-62,'N',16,ink),.91)
      +rep(3,i=>at(1230+i*8,120+129*i,line('M-12 -12l24 24m-24 0l24 -24','#974329',4),.72)),1280,536,'chart');
  }
  return {icon,stars,rose,corners,waves,chart};
})();

