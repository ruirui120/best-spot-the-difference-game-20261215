'use strict';
plates.push({
  name:'Frostbell Vale',region:'Northwind Range',
  spots:{
    moon:['Moon grew larger',87,83,35,'size'],
    geese:['Another snow goose',215,111,22,'count'],
    summit:['Summit flag appeared',303,50,23,'added'],
    cable:['Gondola repainted',465,116,43,'colour'],
    flakes:['Cabin crest changed',152,242,23,'pattern'],
    clock:['Clock hands turned',330,229,21,'flipped'],
    sign:['Trail arrow reversed',530,267,33,'flipped'],
    boots:['Lost ice skater',245,348,29,'missing'],
    gift:['Gift on the sled',108,412,32,'added'],
    buttons:['An extra snowball',521,460,21,'count'],
    hat:['Scarf changed colour',485,411,36,'colour'],
    ice:['Lake cracks vanished',354,411,43,'missing']
  },
  draw(d,grad){
    const {ink,milk,gold,red,rep,p,line,c,e,r,g,at,text,star,spark,cloud,bird,pennant,ripples}=Ink;
    const sky=grad('sky',['#4446a0','#9678cb','#ff9ba1','#ffcd8b']);
    const ice=grad('lake',['#9576a7','#ffbdbc','#8ecde4','#487abc','#93b8ee']);
    const white='#fff9f5', blue='#564881', snow='#c2d8fa', night='#23335d', rust='#b0403d';
    const rand=randomStream(3102);
    let s=r(0,0,600,235,sky)+c(87,83,58,'#ffd2aa33')+c(87,83,42,'#ffdf9d44')
      +c(87,83,d('moon')?34:19,'#fff1c3',white)
      +rep(43,i=>spark(rand()*600,rand()*146,.15+rand()*.43))
      +cloud(17,152,.76,'#ffccb1','#ffaf97')+cloud(319,175,1,'#ffa1a8','#e77ba2')
      +bird(150,100,.64,-15,night)+bird(184,125,.5,8,night)+(d('geese')?bird(215,111,.74,-8,night):'');
    function peak(x,y,z,a,b,h) {
      return at(x,y,p('M-188 181L-121 124L-76 52L-50 60L0 0L35 39L56 47L92 105L117 92L201 181Z',a)
        +p('M-188 181L-121 124L-76 52L-96 127L-44 72L0 0L-21 99L6 79L-20 143L64 122L44 164L137 148L188 181',b)
        +p('M-122 130L-76 52L-50 60L0 0L33 38L56 47L78 86L48 62L41 70L18 45L22 66L3 31L-13 65L-9 38L-62 118L-45 71L-67 82L-75 69Z',h)
        +p('M-122 148L-88 127L-110 166M27 78L41 99L39 114M100 115L117 92L153 128L117 105L112 128L109 109',h)
        +line('M-23 88L-47 129M-15 85l-32 56M-3 107l-15 26M59 85l14 23M-96 134l-25 19',a,2),z);
    }
    s+=peak(99,135,.92,'#f57f8a','#8263ad','#ffcaa6')+peak(498,113,1.02,'#e96d86','#885d9c','#ffcba6')
      +peak(295,65,1.2,'#f08091','#685696','#ffdfbc')
      +(d('summit')?line('M295 67V39',night,3)+pennant(295,39,.72,red):'')
      +peak(71,177,1.03,'#8160a2',blue,snow)+peak(547,189,.8,'#69599b','#40457e',snow)
      +p('M0 165L158 194L272 245L426 218L501 180L600 178V326H0',blue);
    function fir(x,y,z,frost=true,fill='#195469'){
      return at(x,y,r(-3,-30,6,32,night)+rep(3,i=>at(0,-8-i*26,
        p('M0 -59Q-10 -25 -31 -3L-14 -6L-24 3L-3 0L19 4L14 -3L30 -1Q10 -27 0 -59Z',fill,night,2.3)
        +(frost?p('M0 -58Q-10 -25 -31 -3L-17 -11L-15 -7L0 -24L5 -14L8 -21L28 -2Q6 -38 0 -58Z',snow,night,1.3)+p('M0 -58Q-13 -19 -30 -4L-11 -19L-2 -39L3 -31Z',white):''),1-i*.16)),z);
    }
    s+=rep(42,i=>fir(15*i,293,.35+rand()*.8,false,'#354477'))
      +p('M0 264Q141 246 230 278T600 254V347H0',snow)
      +r(0,300,600,200,ice)+p('M0 303H600V349L469 324L445 335L372 324L342 338L277 330L200 359L155 340L0 378','#5d72b3')
      +p('M284 300L298 323L263 339L295 330L272 353L330 341L377 368L368 354L429 349L375 324L386 300','#ffcb94')
      +g(ripples(310,172,119,[white,snow,'#ffb0aa','#847cbd']),'',.8)
      +p('M0 293L190 277L355 287L450 265L600 256V316L491 314L501 319L360 305L140 314L0 365Z',white,night);
    function cabin(x,y,z,fill){
      return at(x,y,r(-57,-68,119,68,fill,1,night,2.6)
        +p('M-53 -60L0 -103L49 -60Z',fill,night)
        +p('M42 -64L64 -60V0H42Z','#742f43')
        +rep(8,i=>line(`M-55 ${-i*8-3}H61`,'#662c47',1.6))
        +r(24,-106,14,37,rust,1,night,2.6)+r(21,-109,20,7,white,3,night)
        +p('M-71 -59L-1 -119L75 -59L68 -46L-1 -99L-67 -47Z','#b73949',night,3)
        +p('M-74 -61Q-71 -71 -61 -70L-16 -113Q-5 -127 10 -117L77 -65Q80 -58 74 -56L62 -61Q53 -52 51 -72L-2 -108L-53 -66Q-56 -46 -62 -58Q-80 -46 -74 -61',white,night,2.6)
        +rep(2,i=>at(i*66-34,-40,r(-13,0,26,28,'#ffb42d',2,night,3)+r(-9,2,16,11,'#fff19e')+line('M0 0V28M-13 14H13',night,2.4)
          +r(-17,25,34,6,white,3,night)+r(-17,-3,34,5,snow,2,night)))
        +r(-12,-38,24,38,'#38416a',2,night,3)+c(5,-16,2,gold)+r(-6,-33,12,11,gold,2)
        +line('M-52 -50H53',night,6)+line('M-52 -53H53',white,4)
        +rep(9,i=>c(-48+i*12,-49+Math.sin(i*1.6)*3,2.6,[gold,'#ff5773','#28cace'][i%3],night,1))
        +p('M-68 3Q-43 -12 -10 -3Q16 -6 28 -2Q48 -12 70 2',white,night),z);
    }
    s+=cabin(397,289,.67,'#d8794d')+cabin(258,290,.56,'#f8aa54')
      +at(330,226,r(-20,-15,40,86,'#ffcf80',1,night,3)+r(8,-16,10,85,'#e07952')
        +p('M-28 -13L-11 -41L0 -89L12 -42L27 -13Z','#34517d',night,3)
        +p('M-28 -13L-11 -42L0 -89L-2 -32L-8 -36Z',white)+c(0,-89,4,gold,night)
        +r(-26,-18,52,6,white,2,night)+c(0,3,16,milk,night,2.8)
        +at(0,3,line('M0 -11V0L9 4',night,3),1,d('clock')?(d('clock')===1?120:-94):0)
        +r(-8,30,16,39,night,8)+r(-4,33,8,17,gold,4))
      +rep(5,i=>fir(438+i*41,298,1+rand()*.75))
      +fir(45,294,1.9)+fir(246,306,1.1)
      +p('M0 246Q79 258 144 291T252 313Q174 330 155 340L0 405Z',white,night)
      +p('M0 313Q68 284 214 317L171 323L185 327L74 348L0 381Z','#8298d0')
      +g(rep(5,i=>e(187+8*Math.sin(i*2),192-i*13,7+i*3,11+i*2,white)),'',.57)
      +cabin(152,314,1.04,'#dc7549')
      +at(152,241,c(0,0,18,night,'#ffbb55',2)+star(0,0,14,d('flakes')?8:4,d('flakes')?5:8,d('flakes')?gold:white))
      +fir(41,366,1.9)+fir(4,415,2.54)
      +line('M209 -5Q378 54 610 63M214 -12Q378 47 610 56',night,3)
      +at(465,116,
        line('M-14 -70h28M0 -69v22l10 12h-20Z',night,5)
        +rep(2,i=>c(i*26-13,-70,6,'#b0cfe8',night,3))
        +r(-38,-34,76,67,d('cable')?(d('cable')===1?'#1ab5af':gold):red,14,night,3.5)
        +r(-37,-28,74,8,white,4,night,2)
        +rep(3,i=>at(i*22-22,-17,r(-9,0,18,27,'#27507c',4,night,2)+p('M-7 12L2 2H7V6L-7 22Z','#92e1f0')))
        +line('M-31 17H31',milk,3)+r(-23,30,46,5,night,2)+star(0,21,7,3,6,white,night),1,5);
    // One skater tracing a loop, one waving from the far bank
    function skater(x,y,z,f){
      return at(x,y,e(0,4,20,3,'#56537e88')+line('M-20 -9L-7 -3L1 -21L11 -1',night,5)+line('M-23 -9l5 -5M7 0h11',night)
        +p('M0 -37L10 -34L9 -15L-9 -16Z',f,night,2.5)+line('M-14 -26L5 -32L21 -40',f,5)
        +c(7,-43,7,'#ffc48b',night)+p('M-1 -42Q-1 -57 10 -51L16 -45Z',f,night)+c(2,-54,4,white,night)+line('M10 -36L-17 -43',gold,3),z);
    }
    s+=line('M133 391Q355 325 383 348Q415 375 154 432M219 403Q478 344 446 393',white,2)
      +skater(397,355,.64,'#753683')+(d('boots')?'':skater(245,373,.94,red))
      +(d('ice')?'':line('M311 425l31 -17l14 6l20 -22m-34 16l-6 -11m20 17l13 8l28 -4',night,2.6)+line('M322 421l20 -10l13 6l19 -19',white,2.4))
      +p('M384 500Q475 480 471 385Q453 304 600 284V500Z',snow,night)
      +fir(607,358,2.28)
      +at(531,267,r(-4,-22,8,103,rust,2,night)+at(0,0,p('M-36 0L-18 -15H33V14H-18Z','#f0ae5f',night,2.8)+line('M-31 -7L-16 -17H31',white,5)+line('M-17 0h32m-20 -7l-12 7l12 6',night,3),1,0,!!d('sign')))
      +p('M0 389Q86 338 165 395Q274 458 352 444Q485 493 608 417V504H0Z',white,night)
      +p('M0 490Q101 444 183 462Q269 481 348 447Q309 472 237 479L267 486L439 460L368 500H0','#a3c7ee')
      +at(116,442,line('M-45 0v17M36 0v17M-56 17H49Q74 16 65 2L59 1',night,6)+line('M-54 17H49Q74 16 65 2',red,3)
        +r(-58,-6,112,13,red,5,night,3)+line('M-54 -2h103',gold,2)
        +(d('gift')?r(-25,-42,42,35,d('gift')===1?'#773588':'#099a8d',2,night,3)+line('M-4 -43v34M-24 -31h40',gold,6)+line('M-4 -42Q-25 -55 -13 -55Q-7 -54 -4 -42Q10 -60 10 -49Q10 -44 -4 -42',red,4):''),1,-9)
      +at(496,431,e(0,36,61,10,'#8fa1d6')+line('M-28 0l-31 -35l-12 2m12 -2v-14M28 -4l32 -31l9 -1m-9 1l-1 -11',night,4)
        +e(0,0,41,39,snow,night,3)+e(-6,-4,34,32,white)+c(-4,-55,28,white,night,3)
        +at(-4,-31,p('M-17 -4Q-19 20 -39 28L-26 37Q-8 26 -5 4',d('hat')?(d('hat')===1?'#0ea793':'#954bc4'):red,night,2.5)
          +r(-25,-8,53,13,d('hat')?(d('hat')===1?'#0ea793':'#954bc4'):red,6,night,2.4)+line('M8 -6V2M15 -6V2',gold,3))
        +c(-22,-58,3,night)+c(-4,-58,3,night)+p('M-14 -55L-43 -48L-12 -48Z','#fc7829',night,1.5)
        +at(-3,-78,r(-20,-30,39,31,night,4,ink)+r(-19,-13,37,11,red)+r(-32,-4,65,9,night,4,ink)+line('M-25 -4H22',snow,3),1,12)
        +c(0,-12,4,night)+c(0,15,4,night))
      +(d('buttons')?c(521,460,14,snow,night,2.5)+c(519,458,10,white):'')
      +fir(586,535,1.6)+fir(6,517,1.29)+rep(46,i=>c(rand()*600,rand()*500,1+rand(),white));
    return s;
  }
});

