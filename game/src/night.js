'use strict';
plates.push({
  name:'Starfall Hill',region:'The Indigo Heights',
  spots:{
    lunar:['Crescent flipped',114,83,42,'flipped'],
    group:['A sixth bright star',216,139,19,'count'],
    comet:['Comet head grew',361,91,29,'size'],
    planet:['A ringed planet rose',512,80,33,'added'],
    owl:['Owl closed an eye',97,256,22,'pattern'],
    vane:['Weather vane reversed',465,154,28,'flipped'],
    lens:['Telescope lens changed',179,181,28,'colour'],
    light:['Window went dark',489,289,20,'missing'],
    wing:['Button on the wing',119,349,20,'added'],
    chart:['A star chart vanished',265,438,36,'missing'],
    mug:['Mug glaze changed',438,421,26,'colour'],
    cover:['New book binding',540,443,25,'pattern']
  },
  draw(d,grad){
    const {p,c,r,e,rep,at,line,g,text,spark,star,leaf,flower,milk,gold,red}=Ink;
    const ink='#100f38', violet='#502c7a', blue='#283374', turquoise='#3fbcca', peach='#ffa663';
    const sky=grad('sky',['#171441','#243890','#6a45a1','#df5a88','#ffae6d']);
    const haze=grad('mist',['#fff7a984','#ffcc3b00'],true);
    const flash=grad('light',['#fff7b9','#faa73700'],true);
    const brass=grad('brass',['#fff7b9','#ffb337','#b05234']);
    const rand=randomStream(551);
    let a=r(0,0,600,350,sky)
      +p('M-20 193Q134 -56 396 8Q164 -23 -20 238M172 240Q286 128 620 64V119Q407 63 172 240','#897dfa33')
      +p('M-10 164Q27 88 99 57Q20 100 -10 193M128 34Q238 7 295 18Q223 -2 128 34','#859aff5e')
      +rep(160,i=>c(rand()*600,rand()*275,.55+rand()*1.38,i%3?'#fff8dc':'#87edef'))
      +rep(43,i=>spark(rand()*600,rand()*227,.22+rand()*.6))
      +at(114,83,c(0,0,84,haze)+c(0,0,45,null,'#ffdf9077',1)
        +at(0,0,p('M9 -36C-24 -20 -10 29 34 13A37 37 0 1 1 9 -36Z','#ffdb67',milk,2.6)
          +c(-24,2,5,'#eda443')+c(-16,17,3,'#eda443')+spark(16,-9,.99),1,0,!!d('lunar')))
      +line('M183 93L236 78L268 119L264 151L309 132','#929ff4',1.5)
      +[[183,93],[236,78],[268,119],[264,151],[309,132]].map(([x,y])=>spark(x,y,.93)).join('')
      +(d('group')?star(216,139,15,6,5,gold,milk,1.6):'')
      +at(361,91,p('M-8 -11Q110 -77 205 -117Q99 -41 7 8Z','#ffa97a77')+p('M0 -7L162 -92L9 3Z','#fff7df')
        +line('M61 -20l65 -37M21 -25l70 -43',peach,2)+c(0,0,51,haze)+c(0,0,d('comet')?21:9,peach,milk,3)+spark(0,0,1.26))
      +(d('planet')?at(512,80,c(0,0,18,d('planet')===1?'#ff888c':turquoise,ink,2.4)+line('M-10 -14h18m-25 8h32',peach,3)+e(0,2,33,6,null,gold,3),1,-20):'')
      +p('M0 187L91 172L136 200L191 160L278 228L308 218L365 183L451 252L551 155L600 187V342H0','#4f387e')
      +p('M0 238L138 217L201 228L279 277L367 244L417 249L512 200L600 250V364H0','#332965')
      +p('M0 302Q84 239 222 279L320 306L430 270L600 283V394H0','#232056')
      +p('M160 291Q310 321 382 298Q353 321 336 323Q424 328 376 352L272 396L166 358Q332 340 309 327L202 316Z','#796dcb')
      +rep(46,i=>{const x=174+rand()*237,y=288+rand()*25;return r(x,y,7+rand()*13,17,blue,0,ink,1.5)+p(`M${x-2} ${y}l9 -9l12 9Z`,ink)+r(x+4,y+4,3,4,gold);})
      +p('M0 272L223 344L600 313V500H0',ink);
    // Copper cupola with a slit facing the northern sky
    a+=at(463,245,r(-75,0,150,106,'#8e5a99',2,ink,3.4)+r(8,0,65,104,'#452c66')
      +p('M-85 0A85 75 0 0 1 85 0Z','#19768e',ink,3.5)
      +p('M-85 0A85 75 0 0 1 0 -75Q-42 -49 -40 0Z','#39c1c2')
      +line('M-76 -9Q-77 -46 -23 -67M-35 -2Q-36 -55 0 -75',milk,2.1)
      +p('M3 -75Q52 -66 57 -1H21Q20 -62 3 -75Z',ink,gold,2.7)
      +line('M-83 -12H80',ink,3)+r(-90,-4,180,13,brass,2,ink,3)
      +line('M-75 14H75M-74 78H75M-74 86H75',ink,3)
      +rep(4,i=>at(-50+i*38,29,p('M-10 31V5A10 10 0 1 1 10 5V31Z',i===2&&d('light')?blue:gold,ink,3)
        +line('M-11 13H11M0 -3V31M-13 33H13',ink,2)))
      +line('M2 -75V-107',ink,3)+at(2,-91,p('M-27 0L-9 -8V-3H14L22 -10V10L14 3H-9V8Z',gold,ink,1.7),1,0,!!d('vane')))
      +p('M0 362Q157 293 263 372Q427 324 600 311V500H0Z','#16516b',ink,3)
      +p('M0 393Q191 340 302 403L480 359L599 344V500H0Z','#122e58')
      +rep(14,i=>at(378+i*20,359+Math.sin(i*3)*16,p('M-13 2Q-27 -23 0 -70Q26 -29 13 1Z',ink),.33+rand()*.56));
    // Telescope and tripod, with focus knob
    a+=at(310,307,rep(3,i=>at(0,0,r(-6,0,12,153,brass,2,ink,3.4)+r(-8,86,16,15,blue,2,ink,3)+p('M-8 149H8L0 167Z',ink),1,[28,-6,-32][i]))
      +r(-12,-49,24,53,brass,4,ink,3)+c(0,0,20,blue,ink,3)+c(0,0,12,gold,ink,2)+star(0,0,9,4,6,ink))
      +at(310,254,
        r(-128,-20,190,40,brass,3,ink,3)+r(-153,-29,105,58,blue,4,ink,3)
        +r(-137,-21,79,8,'#6e7ed1',3)+rep(4,i=>star(-124+i*20,4,8,3,4,gold))
        +r(-63,-28,15,56,brass,2,ink,3)+r(-146,-31,15,62,brass,3,ink,3)
        +r(53,-13,40,26,blue,4,ink,3)+r(84,-16,16,32,brass,3,ink,3)
        +e(-150,0,16,34,brass,ink,3.3)+e(-151,0,11,27,d('lens')?(d('lens')===1?'#fa667c':gold):turquoise,ink,3)
        +line('M-157 0Q-157 -12 -153 -19',milk,3)
        +r(13,-26,10,53,blue,3,ink,3)+c(18,0,11,gold,ink,2.7)+c(18,0,5,ink),1,29);
    a+=p('M-6 42Q51 171 27 253Q35 321 89 350L207 379L178 397L208 413L85 390L48 381L0 445Z','#4c274d',ink,4)
      +line('M7 187Q27 273 11 309Q0 361 90 373L171 391','#af554c',5)
      +rep(9,i=>leaf(24+rand()*20,168+rand()*225,1+rand(),rand()*140-70,i%2?'#1d9383':blue));
    function owl(x,y,z,f) {
      return at(x,y,p('M-32 -27L-42 -67L-15 -52Q5 -58 15 -52L42 -67L34 -22Q50 42 20 55H-17Q-51 48 -32 -27Z',f,ink,3)
        +e(0,13,29,39,'#ffce98',ink,2.6)
        +rep(3,i=>line(`M-14 ${7+10*i}q7 10 14 0q7 10 14 0`,'#b76552',2.5))
        +rep(2,i=>at(-16+i*32,-23,c(0,0,21,milk,ink,3)
          +(f===violet&&i&&d('owl')?line('M-11 3Q0 -11 11 3',ink,4):c(0,0,13,peach,ink)+c(1,0,9,ink)+c(4,-4,3,milk))
          +line('M-6 80v-6m7 6v-6m6 6v-6',gold,4)))
        +p('M-7 -10H7L0 1Z',gold,ink,2)
        +p('M-29 -2Q-18 13 -33 36Q-53 13 -29 -2ZM28 -2Q17 20 35 37Q54 13 28 -2Z',f,ink,3),z);
    }
    a+=owl(78,288,1.26,violet)+owl(146,338,.83,'#dc7049')
      +(d('wing')?star(119,349,12,6,6,gold,ink,2):'')
      +at(265,438,d('chart')?'':r(-32,-26,64,48,'#ffce8b',3,ink,3)+c(0,-2,18,null,violet,1.6)+star(0,-2,18,6,8,violet)+c(0,-2,6,gold),1,-18)
      +at(520,462,rep(3,i=>at(-i*7,-i*21,r(-63,-10,125,21,[red,violet,turquoise][i],4,ink,3)
        +r(-58,-6,49,13,'#ffd293',2,ink,1.4)+rep(3,j=>at(9+j*19,0,d('cover')&&i===1?c(0,0,5,milk):line('M0 -7V7',gold,4))),1,i%2?6:-5)))
      +at(437,422,line('M20 -7Q40 -8 29 9L19 12',gold,5)+r(-21,-16,42,39,d('mug')?(d('mug')===1?red:turquoise):blue,7,ink,3)
        +e(0,-16,21,6,ink,gold,3)+star(0,4,11,4,5,gold)+line('M-3 -28q-12 -12 0 -22t-1 -20','#fff6dc99',3));
    a+=rep(23,i=>{
      const x=rand()*600,y=320+rand()*176;
      return c(x,y,15+rand()*11,flash)+c(x,y,2.9,'#fffdb4');
    })+rep(18,i=>leaf(rand()*614,525,.87+rand(),rand()*117-55,i%2?'#228282':ink))
      +rep(12,i=>flower(rand()*600,474+rand()*29,.51+rand()*.36,i%2?'#a76bbe':'#ff8852',gold,5));
    return a;
  }
});

