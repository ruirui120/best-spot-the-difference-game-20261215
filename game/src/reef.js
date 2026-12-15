'use strict';
plates.push({
  name:'Opaline Reef',region:'The Pearl Straits',
  spots:{
    goldfish:['One more yellow tang',98,104,25,'count'],
    pearl:['Pearl bubble grew',379,66,25,'size'],
    bell:['Jelly cap turned pink',522,122,40,'colour'],
    shell:['Shell gained a flower',270,165,32,'pattern'],
    cheek:['Turtle cheek spots',390,149,21,'added'],
    coral:['A coral branch vanished',60,228,41,'missing'],
    stripe:['Clownfish gained a stripe',172,316,28,'pattern'],
    tiny:['Blue fish turned around',321,310,32,'flipped'],
    star:['New star on the sand',257,432,29,'added'],
    jewel:['The ruby disappeared',458,364,22,'missing'],
    lock:['Golden lock grew',451,409,25,'size'],
    hat:['Octopus found a crown',95,361,23,'added']
  },
  draw(d,grad){
    const {p,c,e,r,g,line,star,spark,at,rep,leaf,milk,gold}=Ink;
    const ink='#092f50', deep='#102450', sea='#167896', mint='#73ede2', coral='#fa5956', ivory='#fff6c7', teal='#079785';
    const blue=grad('deep',['#6effdc','#19b7c5','#10749d','#10497e','#142358']);
    const sand=grad('sand',['#fadd96','#ffb477','#cb6966']);
    const carapace=grad('enamel',['#a6d849','#0f9d81','#12607b'],false,true);
    const skin=grad('skin',['#f8ed7c','#72d586','#25a896']);
    const jelly=grad('cap',d('bell')?(d('bell')===1?['#ffbcde','#ff5980','#f74961']:['#fff6ae','#ffb344','#ff6d46']):['#e3faff','#93b2ff','#7154cd']);
    const rand=randomStream('reef');
    let a=r(0,0,600,500,blue)
      +g(rep(15,i=>at(20+i*54,-15,p(`M0 0H${12+rand()*40}L${rand()*90-238} 414L-264 414Z`,mint))),'',.115)
      +g(rep(26,i=>at(rand()*660,rand()*34,p('M-68 0Q-21 7 56 -3Q21 8 -24 9Z',ivory))),'',.52)
      +rep(128,i=>c(rand()*600,rand()*475,rand()*1.75+.4,'#eeffdc8a'))
      +rep(14,i=>at(i*49,394,p('M-76 0Q-108 -46 -64 -60T-38 -115Q-61 -158 -13 -160Q36 -166 42 -88L84 0Z','#12578a'),.5+rand()*.86))
      +p('M0 275L87 307L178 297L239 329L323 319L388 301L454 322L600 195V483H0','#183d72')
      +p('M0 374Q107 313 192 366T304 354Q447 302 605 389V500H0Z',sand,ink,3)
      +p('M41 391Q145 337 200 381T398 375Q320 394 292 423L378 437L241 449L249 471L0 494Z','#ffe2a3')
      +rep(70,i=>e(rand()*600,381+rand()*111,2+rand()*4,1+rand()*1.4,i%2?'#d17457':ivory));
    function bubble(x,y,z){
      return at(x,y,c(0,0,13,'#83f8ff47','#baffec',1.6)+line('M-9 -3Q-8 -8 -3 -9',milk,3)+line('M4 9L8 6',mint,2),z);
    }
    a+=rep(21,i=>bubble(rand()*592+4,16+rand()*391,.25+rand()*.51))
      +bubble(379,66,d('pearl')?1.69:.83)+bubble(351,39,.4)+bubble(367,106,.61)+bubble(415,87,.49);
    function fish(x,y,z,color,mirror=false) {
      return at(x,y,p('M-14 -4L-29 -14L-26 -1L-30 12L-13 5Q4 21 26 1Q12 -19 -14 -4Z',color,ink,2.5)
        +p('M-7 -7L-6 -16L10 -10M-7 8L-9 14L9 10',color,ink,1.7)+c(14,-2,3.5,ivory,ink)+c(15,-2,2,ink)
        +p('M2 0L-8 -2L-3 5Z',ivory)+line('M-10 -5Q-6 -8 6 -8',ivory,1.7),z,-9,mirror);
    }
    a+=fish(67,63,.85,gold)+fish(136,72,.68,gold)+fish(166,114,.52,gold)+fish(51,124,.58,gold)
      +(d('goldfish')?fish(98,104,.73,gold):'')
      +fish(321,310,1.06,'#4dc5ee',!!d('tiny'))+fish(418,257,.66,gold,true)+fish(458,230,.5,gold,true);
    // Ribbon arms, bell and spots of a drifting jelly
    a+=at(522,122,rep(6,i=>at(-24+i*10,10,
      line(`M0 0q14 12 0 25t0 24t0 ${17-i*1.6}`,i%2?'#f5c7ff':'#a098ff',3.5)))
      +p('M-40 9Q-40 -33 0 -33Q37 -33 40 9Q33 18 25 10Q14 22 6 10Q-6 19 -15 9Q-29 18 -32 8Q-36 15 -40 9Z',jelly,ink,2.7)
      +line('M-31 -3Q-24 -22 -9 -24',milk,4)+rep(5,i=>c(-25+i*13,1-i%2*6,3+i%3,'#ffe1f2')),1,-9);
    // Turtle in mid-stroke
    a+=at(275,170,p('M-83 -1Q-150 2 -157 52Q-153 63 -100 39L-70 26Z',teal,ink,3.5)
      +p('M-101 12Q-132 19 -144 41L-99 26Z','#a6d951')+line('M-142 39l12 5m-3 -13l16 6m-4 -13l14 7',ink,2.5)
      +p('M19 -8Q8 -95 -48 -107Q-61 -120 -34 -121Q35 -128 66 -42L73 0Z',skin,ink,3.7)
      +p('M-40 -116Q7 -114 32 -70L15 -75Q-17 -108 -40 -116Z',teal)
      +rep(6,i=>e(-8+i*9,-112+i*i*1.72,4,3,sea))
      +p('M-110 18Q-18 80 74 35Q87 32 105 18L94 -10L41 -17L-54 2Z',ivory,ink,3.6)
      +line('M-83 30Q-61 47 -34 48Q30 60 83 19M-48 32l7 16m22 -12l8 16M9 34l13 14','#ac8041',2.4)
      +p('M57 16Q82 4 82 -20Q96 -70 153 -47Q181 -33 168 1Q158 22 128 21Q97 22 75 36Z',skin,ink,3.7)
      +p('M95 17Q145 15 169 -5Q166 34 95 17Z',ivory)
      +line('M115 6Q139 15 169 -4M116 4l-5 5',ink,2.6)
      +c(143,-20,12,ivory,ink,3)+c(146,-19,9,ink)+c(148,-23,3.2,milk)+c(166,-12,2,ink)
      +p('M92 -23L101 -36L115 -39L119 -29L105 -20ZM120 -44L136 -49L145 -40L129 -35Z',teal)
      +c(98,-10,5,sea)+c(89,-2,4,sea)
      +(d('cheek')?c(112,-15,5,ink)+c(124,-9,4.5,ink)+c(111,-4,3,ink):'')
      +p('M-122 24C-105 -91 4 -120 72 -25L90 -5Q99 14 62 20Q-49 52 -122 24Z',carapace,ink,4)
      +p('M-121 24Q-84 32 -26 23T85 -10L94 4C56 37 -82 46 -121 24Z','#e5ce56',ink,2.7)
      +p('M-95 -16L-65 -19L-45 8L-58 27L-105 24ZM-46 7L-22 -36L13 -36L41 -6L19 15L-28 23ZM-18 -43L-27 -71L9 -66L29 -46L16 -36Z',teal,ink,2.7)
      +p('M-93 -17L-67 -47L-50 -46L-37 -22L-46 3L-63 -21ZM42 -6L23 -34L45 -48L71 -22L78 -9Z','#64be65',ink,2.7)
      +line('M-109 14Q-83 -61 -27 -63M-41 10L-19 -25L9 -28M-94 17L-89 -7L-71 -11',ivory,2.8)
      +rep(9,i=>line(`M${-93+20*i} ${26-i*i*.38}l6 8`,ink,2))
      +(d('shell')?star(-5,-5,21,9,d('shell')===1?6:8,gold,ink,2.3)+c(-5,-5,6,coral,ink):'')
      +p('M44 7Q4 28 25 74Q45 110 97 105Q117 104 94 84Q69 63 68 24Q68 4 44 7Z',skin,ink,3.6)
      +p('M30 28Q29 92 98 98Q49 71 49 22Z',teal)
      +rep(5,i=>at(40+i*i*2,32+i*14,p('M0 0l15 -5l6 10l-15 5Z',sea,ink,1.5),.93,-i*7))
      +line('M58 18Q62 56 77 72',ivory,2.6),1,-5);
    // Clownfish
    a+=at(172,316,
      p('M-41 3L-71 -22Q-85 -4 -71 25L-39 13Q13 49 56 2Q19 -42 -41 3Z','#ff7534',ink,3.7)
      +p('M-28 -6Q-20 -38 4 -30L27 -18M-22 23Q-15 38 6 26',coral,ink,2.7)
      +p('M21 -18Q13 1 24 22L33 16Q27 5 35 -12ZM-42 2L-32 -3L-30 17L-42 14Z',ivory,ink,2.4)
      +(!d('stripe')?'':p('M-12 -15Q-18 0 -8 25L6 26Q-3 5 5 -20Z',ivory,ink,2.3))
      +c(40,0,6,milk,ink)+c(41,0,3.8,ink)+line('M43 8l7 -1',ink),.95,-12);
    function branch(x,y,z,f,deg=0){
      const stem='M0 0Q-6 -51 4 -96M-3 -24Q-45 -32 -32 -75M1 -48Q34 -52 34 -88M-28 -48Q-49 -55 -49 -73M25 -58Q48 -58 49 -72M1 -62Q-18 -67 -13 -87';
      return at(x,y,line(stem,ink,15)+line(stem,f,10)+at(-2,0,line(stem,'#ffe89d77',2.6)),z,deg);
    }
    a+=branch(10,327,1.11,coral,1)+(d('coral')?'':branch(54,262,.65,'#ff9975',12))
      +branch(583,343,1.38,'#fc695e',-12)+branch(501,360,.85,'#fd8a47',5);
    function anemone(x,y,z,f,h){
      return at(x,y,rep(15,i=>at(0,0,line('M0 0Q-10 -23 1 -29T0 -52',deep,13)
        +line('M0 0Q-10 -23 1 -29T0 -52',i%3?f:h,9)+c(0,-52,6,h,ink,1.6)+c(-2,-54,1.8,ivory),.75+rand()*.47,i*12-82))
        +e(0,0,37,10,deep),z);
    }
    a+=anemone(45,356,.93,'#c958b0','#ffa1d9')+anemone(584,402,1.17,'#ffd050','#ff8847');
    // Sunken chest overflowing with coins
    a+=at(451,405,e(-5,40,101,13,'#92365888')
      +p('M-65 -21L-75 -79Q-21 -106 60 -84L70 -20Z','#a44932',ink,3.5)
      +p('M-55 -30L-61 -71Q0 -88 50 -74L59 -30Z','#442339',gold,5)
      +rep(37,i=>at(-62+rand()*123,-24-rand()*24,e(0,0,9,6,gold,ink,1.7)+line('M-6 -1h9',ivory,2),1,rand()*90))
      +(d('jewel')?'':star(13,-38,19,15,5,'#ec285c',ink,2.4)+p('M-1 -42L17 -52L12 -42Z',ivory))
      +p('M-72 -19H68L57 36H-66Z','#a95235',ink,3.5)
      +line('M-68 -8H63M-66 8H62M-65 23H59',ink,2)
      +rep(2,i=>at(i*101-55,-18,r(0,0,12,54,gold,1,ink,2.6)+c(6,16,2,ink)+c(6,38,2,ink)))
      +r(-73,-22,142,12,gold,2,ink,3)
      +at(0,4,r(-12,-17,24,31,gold,4,ink,2.3)+c(0,-4,4,ink)+line('M0 -4v10',ink,3),d('lock')?1.47:.83)
      +rep(11,i=>c(-29-i*3,-23+i*6,4,milk,ink,1.4))
      +spark(-43,-53,1.1)+spark(24,-68,1.35),1,-7);
    a+=at(257,432,(d('star')?star(0,0,27,11,5,d('star')===1?'#ef5491':coral,ink,2.8,15)+rep(5,i=>at(0,0,c(0,-12,2,milk),1,15+i*72)):''))
      +at(95,412,rep(5,i=>at(0,0,line('M0 0Q19 24 45 9T59 -6',ink,16)+line('M0 0Q19 24 45 9T59 -6','#ec6da2',11)+c(61,-5,3,milk),1,-28+i*54))
        +e(0,-9,34,32,'#fa88ad',ink,3)+e(-9,-22,13,8,'#ffbbcd')
        +rep(2,i=>at(-11+i*25,-8,c(0,0,8,milk,ink)+c(2,0,5,ink)+c(3,-2,2,milk)))+line('M0 1q4 5 8 0',ink)
        +(d('hat')?p('M-18 -37L-21 -56L-9 -48L0 -64L10 -49L20 -56L17 -37Z',d('hat')===1?gold:coral,ink,3):''))
      +rep(14,i=>leaf(573+rand()*60,470+rand()*42,1+rand()*1.6,rand()*118-88,[teal,mint,sea][i%3]))
      +branch(496,517,.82,coral,24)+anemone(367,514,.92,'#913988','#fd91c5')
      +branch(5,501,.9,'#f6893b')+anemone(185,522,1.12,'#24a49c','#84eab0');
    return a;
  }
});

