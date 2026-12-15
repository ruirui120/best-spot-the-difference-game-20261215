'use strict';
plates.push({
  name:'Sunspire Harbor', region:'The Amber Coast',
  // Short field notes, centre on the plate, radius, family
  spots:{
    beacon:['Beacon glass turned teal',116,102,24,'colour'],
    flock:['Another gull took flight',248,110,24,'count'],
    disk:['The sun shrank',397,89,48,'size'],
    dome:['The cupola changed colour',534,140,25,'colour'],
    flag:['Pennant reversed',302,194,37,'flipped'],
    port:['Tower window vanished',116,205,20,'missing'],
    crest:['Sail gained a sunburst',258,290,28,'added'],
    tender:['A skiff set sail',400,293,35,'added'],
    canvas:['Canopy gained dots',521,331,42,'pattern'],
    cap:['Gull lost its cap',72,367,25,'missing'],
    float:['Buoy grew larger',231,422,34,'size'],
    fruit:['New fruit in the crate',486,441,45,'colour']
  },
  draw(d,grad){
    const {ink,milk,gold,red,rep,p,line,c,e,r,g,at,text,star,spark,sun,cloud,bird,pennant,shrub,bunting,ripples}=Ink;
    const sea=grad('bay',['#6bdfdc','#15a9b6','#08718c','#124465']);
    const sky=grad('sky',['#30aaca','#84dfde','#fff1bf','#ffbe79']);
    const sail=grad('sail',['#fffbe0','#fff1b9','#f6bd68'],false,true);
    const seaInk='#155268', pine='#175352', aqua='#00817e', shade='#bc5039', sienna='#9d4335', peach='#ff9560';
    const rand=randomStream(271);
    const gull=(x,y,z,t)=>bird(x,y,z,t,'#153e55');
    let a=r(0,0,600,280,sky)+sun(397,89,d('disk')?26:43,'#fff7be','#ffc643')
      +cloud(30,145,1.13)+cloud(610,90,.85)+cloud(308,161,.78)+cloud(147,184,.72)
      +g(cloud(470,182,1.25),'',.67)
      +p('M0 248L38 224L75 232L126 190L151 211L201 187L258 224L277 216L321 238L408 162L434 175L469 153L561 184L600 149V265H0','#77adba')
      +p('M156 219L201 187L192 211L215 207L229 220L204 219L225 242M352 212L408 162L398 187L415 181L397 202L450 182L432 215','#a3d0c7')
      +p('M0 210L160 216L258 242L319 251L407 215L518 175L600 162V270H0','#488d9d')
      +p('M0 226L97 206L205 224L270 250L300 254L396 240L497 201L600 198V271H0','#266880')
      +r(0,260,600,240,sea)+line('M0 261H600','#fff9ce',3)
      +g(p('M0 265H226L193 282L208 288L164 312L205 318L136 351L156 361L0 425M395 262H600V386L498 350L462 352L510 331L410 324L474 309L385 304L438 286Z','#12496a'),'',.46)
      +g(p('M366 262H419L401 272L453 274L391 281L406 290L344 296L404 303L373 311L435 324L349 334L401 340L315 368L405 373L328 383L373 407L263 418L381 426L262 440L324 451L251 471L219 471L231 451L192 446L246 427L203 405L305 391L246 377L319 350L281 341L346 320L325 311L356 290L323 286Z','#ffec95'),'',.47)
      +ripples(264,235,215,['#ffe8ac','#68e3d8','#138291','#84d9c2','#1c5977'])
      +rep(21,i=>spark(147+rand()*302,267+rand()*221,.24+rand()*.5));
    function house(x,y,w,h,color,roof,levels=2) {
      const ww=Math.max(1,Math.floor(w/15));
      return at(x,y,r(0,0,w,h,color,0,ink,1.7)
        +p(`M0 0h${w}v${h}h-10V8H0Z`,'#a8483e66')
        +p(`M-4 1L${w*.22} -13L${w-6} -13L${w+4} 1Z`,roof,ink,1.8)
        +line(`M${w*.22} -10h${w*.6}`,peach,2)
        +rep(ww,i=>rep(levels,j=>at((i+.5)*w/ww,8+j*15,
          r(-3,0,6,9,ink,1)+line('M-1 2v4',j===1?gold:'#79d6c6',1.5)+line('M-5 10h10',sienna,1.5))))
        +line(`M2 ${h-6}h${w-4}`,sienna,1.2));
    }
    const cypress=(x,y,z)=>at(x,y,p('M-2 1L-3 -10Q-18 -14 0 -63Q16 -16 3 -10L2 2',pine,ink,2)+p('M-5 -15Q-10 -22 0 -53L-1 -24L-4 -30Z','#80aa55'),z);
    // Carved quayside and tiers of terracotta houses
    a+=p('M336 265Q385 206 437 210Q490 134 600 125V269Z',pine,ink)
      +rep(11,i=>cypress(403+i*20,240-i*7,.54+rand()*.76))
      +house(472,189,60,49,'#f69a59',red)+house(559,161,48,64,milk,shade,3)
      +r(516,153,36,79,milk,0,ink,2.5)+r(539,154,12,74,'#f6ab62')+line('M534 123V104',ink,3)+c(534,114,4,gold,ink)
      +p('M513 154Q515 130 534 123Q554 130 555 154Z',d('dome')?(d('dome')===1?red:'#9e4d88'):aqua,ink,2.6)
      +line('M519 147Q522 133 531 131M537 130Q545 141 544 151',milk,2)
      +r(510,151,48,6,'#fcb35c',2,ink)
      +p('M525 182V171A9 9 0 0 1 543 171V182Z',ink)+p('M528 178Q531 177 531 171Q534 166 537 171Q537 177 540 178Z',gold)
      +house(435,209,49,47,milk,red)+house(554,204,55,59,'#ffba59',red,3)+house(390,231,37,32,'#ef8053',red,1)
      +house(499,198,42,50,'#ffa879','#217776')+house(465,226,55,36,'#ffd984',shade,1)+house(529,230,48,36,milk,red,1)
      +cypress(450,251,.85)+cypress(483,257,.68)+cypress(586,255,1.13)
      +p('M362 270L390 254H600V276H362Z','#ce7960',ink)
      +line('M389 254H600','#fff0be',5)
      +rep(7,i=>at(401+i*32,275,p('M-11 0V-4A11 10 0 0 1 11 -4V0Z',ink)+line('M-12 -5Q-8 -22 9 -14','#ffc987',2)))
      +line('M357 276H600M413 282h42m19 0h43','#7de9df',3)
      +g(rep(30,i=>r(393+rand()*216,280+rand()*35,4+rand()*14,3,[peach,milk,red,gold][i%4],1)),'',.62)
      +gull(194,69,.87,-12)+gull(270,69,.57,13)+gull(324,110,.87,-17)+gull(373,181,.5,5)
      +(d('flock')?gull(248,110,.91,d('flock')===1?12:-17):'');
    // Headland
    a+=p('M-5 164L55 197L118 222L181 246L206 274L179 290L160 324L102 326L0 346Z','#244a55',ink,3)
      +p('M0 203L70 205L118 233L182 240L206 274L186 263L170 291L147 295L122 311L64 307L0 333Z','#bb6746',ink)
      +p('M0 223L21 236L64 228L85 250L147 245L176 260L142 257L134 276L112 270L92 301L75 265L61 283L46 259L16 273Z','#faab61')
      +p('M0 271L54 289L66 265L64 298L83 311L131 282L129 308L160 299L109 327L0 345Z','#493e43')
      +line('M0 330l36 -4l-10 -5h68l18 -7h37l21 -6m-61 19h50l15 -10h18M156 302h27l12 -9',milk,3)
      +p('M-10 176Q10 146 40 180Q74 167 90 210Q164 214 179 244Q134 228 80 249L36 224L0 238Z','#267257',ink)
      +shrub(43,228,.81,21);
    // Red-banded lighthouse with octagonal lantern
    a+=at(116,110,
      p('M-21 17H21L38 129Q6 139 -38 130Z',milk,ink,3)
      +p('M-23 36Q-1 42 23 36L28 67Q4 74 -28 67Z',red,ink)
      +p('M-33 103Q-3 111 33 103L38 130L-38 130Z',red,ink)
      +p('M9 18L21 17L38 129L15 128Z','#6c253970')
      +line('M-16 29L-30 120',milk,3)
      +r(-6,46,12,17,ink,5,'#ffb780')+line('M-2 50v7','#8bd6cd',2)
      +(d('port')?'':r(-7,84,14,19,ink,6,'#b06c4f')+line('M-3 89v7','#8bd6cd',2))
      +r(-7,116,14,19,ink,6)
      +line('M0 -46V-68',ink,3)+c(0,-64,4,gold,ink)
      +p('M-27 -26Q-18 -41 0 -47Q21 -38 27 -26Z',red,ink,3)
      +line('M-17 -30L-4 -40',milk,2)+p('M0 -45L8 -26H24Z',shade)
      +r(-21,-25,42,31,d('beacon')?'#12c9bb':gold,0,ink,3)
      +c(0,-10,9,d('beacon')?'#08767b':'#fffdbf')
      +line('M-9 -24V5M9 -24V5M-27 -25H27M-31 5H31',ink,3)
      +p('M-32 4H32L23 21H-23Z','#255065',ink,3)+line('M-24 9H24',milk,2)
      +line('M-34 4V-5H34V4M-28 3V-5M28 3V-5',ink,2.5));
    a+=house(15,232,63,34,'#ffcf80',red,1)+p('M0 251L33 260L56 255L79 275L87 246L144 240L164 252L119 249L95 266L79 284L35 267L0 275Z','#709033',ink)
      +at(133,252,line('M-25 0L47 7m-45 -9v9m18 -7v10m19 -6v9',ink,2.8))
      +shrub(-16,290,1.12,47);
    function skiff(x,y,z,fill) {
      return at(x,y,line('M0 -42V4',ink,2.8)+p('M-3 -36L-25 -3H-3Z',milk,ink)+p('M4 -26L18 -4H4Z',fill,ink)+p('M-30 2H27L19 11H-17Z',fill,ink)+line('M-31 14H34',milk,3),z);
    }
    a+=skiff(211,271,.54,red)+skiff(367,259,.45,gold)+(d('tender')?skiff(400,305,.93,d('tender')===1?red:'#339293'):'');
    // Wind-filled sloop, red pinstripes and brass fittings
    a+=g(p('M196 389L369 382L348 395L379 398L310 404L342 411L265 420L300 410L212 403L252 397Z',ink),'',.68)
      +p('M180 351Q264 365 382 344L362 376Q267 394 208 376Z','#b03930',ink,3.7)
      +p('M180 351Q264 365 382 344L372 360Q261 381 193 363Z','#fff3bd',ink,2.4)
      +p('M209 376Q294 388 362 372L351 382L231 387Z',ink)
      +rep(5,i=>c(222+30*i,362-(i-1)**2*.68,3.4,ink))
      +line('M302 185V355',ink,6)+line('M301 190V349','#f4a440',2)
      +line('M188 350L302 201L374 344M193 344L311 331',ink,1.6)
      +p('M295 207Q222 259 199 340Q237 325 293 331Q269 279 295 207Z',sail,ink,3)
      +p('M286 219Q218 284 207 330Q245 315 282 322L277 308Q251 302 226 312Z','#f6a447')
      +p('M295 207Q247 241 220 292L237 282Q260 238 295 207',red,ink,1.6)
      +(d('crest')?star(258,290,20,10,d('crest')===1?9:6,red,ink,1.7)+c(258,290,6,gold,ink):'')
      +p('M310 223Q324 269 367 332L311 327Q323 280 310 223Z',milk,ink,2.7)
      +p('M316 247Q336 284 342 293H321Z',red,ink,1.7)
      +p('M320 301H347L355 314H318Z',red,ink,1.7)
      +pennant(302,186,.99,red,!!d('flag'))+c(302,185,3,gold,ink)
      +line('M201 380q13 -10 25 1h41m18 4h53q22 -3 31 -13q7 -7 20 -6M179 377h14m33 15h52m31 4h44',milk,3)
      +line('M270 374Q315 421 424 394',ink,2);
    // Panoramic garland
    a+=at(-28,-24,bunting(0,0,315,56,1.18),1,-6)+at(398,-27,bunting(0,0,260,44,1.05),1,9);
    // Market on the right
    a+=p('M431 397L600 362V500H335Z','#ae593a',ink,3)
      +rep(6,i=>line(`M${442-i*18} ${395+i*20}l168 -33`,ink,2))
      +r(483,300,126,116,'#7d4035',0,ink,3)
      +rep(2,i=>r(456+i*133,327,10,131,'#c0713c',2,ink,3))
      +rep(6,i=>at(433+i*30,349,p(`M0 0l${34-i*2} -41h28L30 0V7Q16 24 0 7Z`,i%2?'#fff2c7':red,ink,2.1)
        +p('M2 0H28V7Q14 23 2 7Z','#83353544')
        +(d('canvas')&&i%2?c(27,-19,6,aqua,ink,1.6):'')))
      +line('M438 348H605',ink,3)
      +at(530,389,line('M-33 -20V-32M33 -20V-32',ink,2)+r(-43,-17,86,31,seaInk,4,ink,2.5)+r(-39,-13,78,23,null,3,gold,1.2)+text(0,4,'SOLARO',15,milk),1,-4)
      +rep(2,i=>at(490+i*92,460,
        r(-48,-22,96,50,'#935134',1,ink,3)
        +rep(14,j=>at((j%5)*17-36+rand()*6,Math.floor(j/5)*13-32-rand()*8,
          c(0,0,10,i?red:d('fruit')?'#8ac252':gold,ink,1.6)+c(-3,-4,2.5,milk)+p('M0 -8Q-2 -18 10 -13L2 -7',pine,ink,1.4)))
        +r(-47,-7,94,44,'#d48b45',0,ink,3)+line('M-46 7H46M-46 22H46M-40 -5V36M39 -5V35',ink,2.5)
        +line('M-27 1h32m-18 13h38','#ffe699',2),1,-7));
    // Rope and lookout gull
    function post(x,y,z){
      return at(x,y,r(-22,0,44,110,'#93533b',0,ink,3)+p('M-18 0H-5V97H-18Z','#c27e4f')
        +e(0,0,22,7,'#ffcc84',ink,3)+e(0,0,12,3,null,'#925339')
        +line('M10 22V96M-11 39V70M2 49v26',ink,2)
        +rep(3,i=>r(-26,12+i*7,52,8,'#efb95d',4,ink,2)),z);
    }
    a+=line('M231 435v42',ink,3)+at(231,429,
      p('M-15 4Q-9 -11 -5 -26H5L15 4Z',milk,ink,2.6)
      +r(-5,-32,10,9,red,2,ink)+e(0,7,20,10,red,ink,3)+line('M-16 5Q-10 11 16 6',milk,2)
      +line('M-23 16h24m6 0h19',milk,2),d('float')?1.17:.73)
      +post(72,425,1.12)+post(393,454,.94)
      +line('M65 440Q219 547 389 472M389 472L615 413',ink,12)
      +line('M65 440Q219 547 389 472M389 472L615 413','#e7b569',7)
      +`<path d="M65 440Q219 547 389 472M389 472L615 413" fill="none" stroke="#875231" stroke-width="7" stroke-dasharray="2 9"/>`
      +at(72,392,
        line('M1 13v17l9 2M-8 11l-4 20h7',ink,4)+line('M1 13v17M-8 11l-4 20',gold,2)
        +p('M-52 12L-18 -3Q-16 -27 0 -24Q18 -25 15 -7Q26 16 3 22Q-16 24 -32 14Z',milk,ink,3)
        +p('M-49 12Q-10 -12 1 4Q-5 15 -27 13Z','#6aa4b9',ink,2.6)+p('M-47 11L-20 1L-30 14Z',ink)
        +p('M14 -14Q28 -14 33 -6L14 -5Z',gold,ink,2.4)+c(6,-14,2.8,ink)
        +(d('cap')?'':at(-3,-23,p('M-16 -4Q-19 -19 2 -14Q19 -13 16 -3Z',milk,ink,2.5)+r(-15,-5,33,8,'#255978',2,ink)+line('M7 2h15',ink,3)+star(2,-8,5,2,5,gold),1,9)))
      +shrub(20,493,1.18,8)+shrub(123,512,1.04,9)+shrub(565,525,1.36,19,undefined,'#f65d57');
    return a;
  }
});

