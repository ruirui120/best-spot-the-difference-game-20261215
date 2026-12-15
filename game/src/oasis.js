'use strict';
plates.push({
  name:'Saffron Wells',region:'Mirage Pass',
  spots:{
    sun:['Sun disc shrank',209,131,41,'size'],
    dates:['Coconuts appeared',68,121,24,'added'],
    jewel:['Jewel on the spire',315,71,17,'added'],
    dome:['Dome tiles repainted',315,143,42,'colour'],
    kites:['A kite flew away',426,105,31,'missing'],
    lamp:['Lantern grew larger',525,81,37,'size'],
    gate:['New gate medallion',316,228,22,'pattern'],
    jug:['An extra water jug',410,302,22,'count'],
    saddle:['Saddle blanket changed',125,350,29,'pattern'],
    neck:['Camel tassel gone',205,330,20,'missing'],
    mat:['Rug border changed',516,390,50,'colour'],
    beetle:['Beetle turned around',343,449,28,'flipped']
  },
  draw(d,grad){
    const {p,c,r,e,line,at,rep,g,sun,cloud,star,milk,gold,leaf,shrub,text,spark,ripples}=Ink;
    const plum='#49253c', berry='#a52e47', yellow='#ffc74b', warm='#fa814c', aqua='#188887', cool='#205b6a';
    const sky=grad('rose',['#a74070','#ff7862','#ffb657','#ffe082']);
    const tiles=grad('tile',d('dome')?[yellow,'#e53557','#852347']:['#66e2ba',aqua,'#134361'],false,true);
    const sand=grad('dune',['#ffde7a','#ffab4c','#da5b3f']);
    let a=r(0,0,600,354,sky)+sun(209,131,d('sun')?23:37,'#fff7bd','#ffc345')
      +cloud(21,148,.95,'#ffda93','#ffad61')+cloud(448,170,.67,'#ffdb99','#ffae70')
      +p('M0 179L64 151L89 178L145 165L195 196L275 156L382 181L425 159L489 186L521 148L600 133V293H0','#ea734a')
      +p('M0 197Q93 168 215 227Q306 281 600 177V310H0','#b8424d')
      +p('M0 237Q103 187 196 249L600 195V322H0Z',sand)
      +r(0,270,600,116,grad('pool',['#86e5c5','#259fa5','#176477']))
      +g(p('M152 271L451 270L414 282L448 287L368 290L331 314L292 296L248 312L216 299L165 314L196 286Z',plum),'',.51)
      +ripples(276,98,106,[milk,'#5cd5c6',yellow,cool]);
    function palace(x,y,z,fill){
      return at(x,y,line('M0 -28V-63',plum,3)+c(0,-52,5,gold,plum)
        +p('M-38 6C-64 -28 -11 -32 0 -48C14 -31 59 -25 38 6Z',fill,plum,2.5)
        +line('M-30 -6Q-34 -23 -5 -38M16 2Q25 -14 7 -37M33 1Q43 -16 15 -31','#ffda76',2)
        +r(-42,6,84,104,'#ffd172',0,plum,2.3)
        +p('M20 6H42V110H27V22H-42V6Z','#d96343')
        +r(-46,4,92,9,warm,1,plum)
        +rep(10,i=>star(-40+i*9,8,4,2,4,milk))
        +p('M-25 110V57Q-25 46 0 31Q25 46 25 57V110Z',berry,plum,2)
        +p('M-19 110V60Q-19 49 0 37Q19 49 19 60V110Z',plum)
        +line('M-14 108V67Q-12 53 0 47Q13 53 14 67V108',aqua,2)
        +rep(2,i=>at(-34+68*i,34,r(-4,0,8,21,plum,4)+r(-4,33,8,21,plum,4))),z);
    }
    a+=rep(9,i=>palace(134+i*42,210+Math.sin(i*8)*14,.5,[berry,warm,yellow][i%3]))
      +palace(225,185,.82,berry)+palace(397,183,.85,berry)
      +rep(2,i=>at(254+123*i,128,r(-12,0,24,142,'#ffaa4c',1,plum,2)
        +p('M-12 0Q-24 -10 0 -31Q24 -10 12 0Z',aqua,plum,2.3)
        +line('M0 -29V-44',plum,2.5)+c(0,-38,3,yellow)+r(-16,0,32,7,berry,1,plum)
        +r(-6,12,12,21,plum,6)+line('M-12 39H12M-12 45H12',plum,3)))
      +palace(315,153,1.1,tiles)
      +(d('jewel')?star(315,71,14,7,d('jewel')===1?6:4,yellow,plum,2)+c(315,71,5,berry):line('M315 86V71',plum,2))
      +at(315,228,star(0,0,14,d('gate')?11:4,d('gate')?4:8,d('gate')?aqua:gold,milk,1.4))
      +line('M105 272H478',plum,5)+line('M89 277h414',milk,3);
    function kite(x,y,z){
      return at(x,y,line('M0 10Q7 22 0 32T-1 47',plum,1.7)+p('M0 -16L14 -5L0 16L-14 -5Z',berry,plum)
        +p('M0 -15L12 -5H-12L0 14Z',yellow)+p('M2 24l-7 -4v8l13 -9v10Z',aqua,plum,1),z,20);
    }
    a+=kite(393,55,.68)+(d('kites')?'':kite(430,93,.94));
    function palm(x,y,z,flip){
      const frond=p('M0 0Q24 -48 91 -19L79 -17L109 9L73 -8L77 1L53 -10L58 3L29 -8L31 -2Z',aqua,plum,2.5)
        +p('M0 0Q37 -30 90 -8Q33 -22 0 0Z','#b3c85e');
      return at(x,y,p('M-43 215Q-6 118 -11 -2L3 -7Q15 108 -18 214Z','#a94c36',plum,3)
        +line('M-34 210Q-5 122 -6 5','#ffb45c',4)
        +rep(9,i=>line(`M${-9-i*i*.36} ${15+i*21}l19 9`,plum,3))
        +rep(8,i=>at(0,0,frond,1-i%2*.12,(i%4*34-44)*(i<4?1:-1),i>=4)),z,0,flip);
    }
    a+=palm(152,184,.5,true)+palm(486,156,.65,false)+palm(72,97,1.15,false)
      +(d('dates')?rep(3,i=>c(56+i*12,117+(i%2)*13,9,'#b84e26',plum,2.5)+c(53+i*12,114+(i%2)*13,3,yellow)):'')
      +p('M0 285Q74 352 213 345L303 356Q385 347 409 335L378 326L466 284L600 249V500H0Z',sand)
      +p('M0 388Q129 349 226 373T500 316L339 386L515 367L600 500H0Z','#ffbe54')
      +p('M0 459L318 413L199 441L418 423L548 467L600 506H0Z','#dd6c39')
      +rep(14,i=>at(25+76*i%580,454+i*47%46,p('M0 0L16 -7L27 0Z','#8f3742')));
    // Spice stall and hanging lamps
    function jar(x,y,z,f){
      return at(x,y,e(2,0,20,5,berry)+p('M-10 0Q-31 -27 -9 -34L-8 -44H8L9 -34Q29 -27 10 0Z',f,plum,2.5)
        +e(0,-44,12,4,plum,gold,2)+line('M-16 -26H16M-17 -15H17',plum,2)
        +rep(3,i=>star(-10+i*10,-20,5,3,4,milk)),z);
    }
    a+=jar(447,317,.86,berry)+(d('jug')?jar(410,321,.82,aqua):'')
      +r(471,198,139,208,'#652b43',0,plum,3)
      +rep(5,i=>at(427+i*39,207,p('M0 0L66 -73H105L39 0V12Q23 40 0 12Z',i%2?berry:'#ffb333',plum,2.6)
        +star(20,8,10,5,6,i%2?yellow:berry)))
      +r(449,230,11,186,'#b85238',1,plum,3)+at(538,266,r(-52,-21,104,42,aqua,6,plum,3)+r(-47,-16,94,32,null,5,gold,2)+text(0,6,'ZARI',21,milk),1,5)
      +line('M288 -54Q437 85 624 0',plum,4);
    function lantern(x,y,z,f){
      return line(`M${x} 0V${y}`,plum,2.5)+at(x,y,line('M0 -25V28',plum,3)+p('M-11 -14L-16 1L-10 15H10L16 1L11 -14Z',f,plum,2.5)
        +p('M0 -13L7 1L0 14L-7 1Z',milk,plum,1.5)
        +p('M-15 -14Q-8 -25 0 -26Q10 -25 15 -14ZM-13 15L0 25L13 15Z',yellow,plum)
        +c(0,29,4,yellow,plum),z);
    }
    a+=lantern(357,23,.68,berry)+lantern(478,66,.76,gold)+lantern(525,81,d('lamp')?1.23:.77,aqua)+lantern(578,50,.73,berry)
      +jar(552,364,1.68,berry)+jar(591,356,1.09,gold)+jar(490,355,1.13,aqua)
      +r(435,350,180,111,'#964037',3,plum,3)
      +rep(6,i=>line(`M442 ${358+17*i}h159`,plum,2))
      +r(471,346,90,93,berry,1,plum,2)
      +r(479,350,74,81,d('mat')?(d('mat')===1?yellow:'#99cf62'):aqua,0,plum,2)
      +star(516,390,31,18,8,berry,gold,2)+star(516,390,15,6,4,milk)+rep(12,i=>line(`M${475+i*7} 439v9`,gold,3))
      +jar(423,449,1.38,aqua)+jar(385,413,.88,berry)+jar(575,482,1.45,berry);
    // A single-humped pack camel with knotted blanket
    a+=at(128,344,e(10,97,112,10,'#85304077')
      +line('M-58 -8Q-72 6 -76 30L-80 27',plum,4)
      +rep(4,i=>at([-48,-26,26,43][i],11,p('M-9 0L-5 36L-10 83H6L2 76L5 38L11 0Z',i%2?'#cf6336':'#914133',plum,2.8)+p('M-10 75H5L11 84H-10Z',plum),1,i%2?4:-4))
      +p('M-52 20Q-77 -25 -42 -30Q-9 -100 21 -27L41 -23Q47 -82 68 -84L70 -96L78 -87Q95 -94 100 -81L122 -69Q130 -57 117 -52L83 -54Q73 13 49 22Q-3 37 -52 20Z','#d87b3e',plum,3.4)
      +p('M-51 -21Q-18 -33 -7 -53Q13 -29 28 -21L51 -12Q48 -61 69 -79L62 -32Q68 3 43 8L16 -3Z','#ffb74f')
      +p('M-43 -25Q-4 -14 36 -27L32 23Q0 36 -38 23Z',berry,plum,3)
      +line('M-36 -16Q-13 -10 30 -17V16Q-4 28 -32 16Z',gold,2)
      +star(-3,5,18,d('saddle')?6:12,d('saddle')?(d('saddle')===1?7:5):4,d('saddle')?milk:aqua,gold,2)
      +rep(6,i=>c(-32+i*12,27+Math.sin(.61*i)*5,4,gold,plum))
      +c(85,-76,4,plum)+c(86,-77,1.3,milk)+c(117,-64,2,plum)+line('M105 -60l18 2M94 -85L81 -52L57 -62',plum,2.8)
      +line('M54 -41L80 -32',aqua,8)
      +(d('neck')?'':line('M79 -33V-16',plum)+c(79,-20,7,gold,plum)+p('M79 -15L68 0H88Z',berry,plum))
      +line('M102 -78Q60 15 23 -35',plum,2.4))
      +shrub(6,488,1.51,21,['#29554c',aqua,'#75842a','#a7b842'],gold)
      +at(343,449,line('M-13 -4l-7 -7l-6 3M-9 -5L1 -15h7M8 -4l10 -8h4M-12 4l-7 6L-25 8M-6 7l7 7h5M11 4l6 8h5',plum,2.5)
        +e(0,0,16,9,aqua,plum,2.6)+line('M-14 0H11',gold,2)+c(13,0,7,plum)+c(16,-3,1.7,milk)+line('M17 -4Q27 -8 25 -17M17 3Q28 6 26 12',plum,3),1,14,!!d('beetle'))
      +rep(6,i=>spark(199+i*34,285+i*39%51,.46));
    return a;
  }
});

