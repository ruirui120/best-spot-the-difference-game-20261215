'use strict';
plates.push({
  name:'Verdant Hall',region:'The Garden Isles',
  spots:{
    pane:['Rose window changed',300,68,36,'pattern'],
    chime:['Wind chime appeared',113,111,46,'added'],
    left:['Butterfly turned blue',205,202,36,'colour'],
    right:['Butterfly flew away',410,128,36,'missing'],
    orchid:['Orchids changed hue',522,224,51,'colour'],
    fish:['Fountain fish turned',300,204,30,'flipped'],
    lily:['One more water lily',360,337,22,'count'],
    collar:['Cat gained a bow',129,397,24,'added'],
    sign:['Garden sign vanished',485,391,47,'missing'],
    path:['Tiles gained diamonds',274,446,29,'pattern'],
    pot:['Pot grew larger',48,279,39,'size'],
    can:['Spout points left',398,426,45,'flipped']
  },
  draw(d,grad){
    const {p,c,r,e,line,g,rep,at,star,text,spark,leaf,flower,shrub,milk,gold,red}=Ink;
    const ink='#163f44',light='#edffd1',copper='#ae623c',jade='#256b62',pink='#ef6d97',blue='#65e2dc';
    const sky=grad('sky',['#81d8c9','#f7ffc4','#ffe3a1','#76c98d']);
    const tile=grad('tiles',['#fff2bc','#ea9769']);
    const jadeite=grad('jade',['#ffeea1','#8dca82','#188583','#195869']);
    const rand=randomStream(247);
    let a=r(0,0,600,384,sky)+r(0,370,600,130,tile)
      +rep(14,i=>line(`M300 279L${-363+i*96} 500`,copper,2))
      +rep(5,i=>line(`M0 ${371+11*i+i*i*4}H600`,copper,2))
      +rep(10,i=>p(`M${300+i*25} 0l-140 353h37L${327+i*25} 0Z`,'#fbffd055'))
      +rep(8,i=>at(40+i*74,0,line('M0 299V172Q0 74 118 -18',jade,5)+line('M3 296V172Q0 74 123 -18',light,2),1,0,i>3))
      +rep(3,i=>line(`M0 ${74+i*97}Q300 ${52+i*97} 600 ${74+i*97}`,jade,4))
      +line('M34 352V239A266 266 0 1 1 566 239V310M153 349V157Q153 64 300 4Q447 64 447 157V352',ink,13)
      +line('M34 352V239A266 266 0 1 1 566 239V310M153 349V157Q153 64 300 4Q447 64 447 157V352','#79af89',6)
      +at(300,68,c(0,0,40,light,ink,4)+c(0,0,34,blue,ink,2.6)+star(0,0,32,d('pane')?19:12,d('pane')?6:10,d('pane')?pink:gold,ink,2.4)+c(0,0,12,milk,ink,2.5)+c(0,0,6,red))
      +rep(12,i=>at(300,68,spark(0,54,.63,'#fff9d8'),1,i*30))
      +rep(23,i=>at(i*29,284,p('M-38 6Q-59 -26 -29 -35Q-44 -60 0 -73Q22 -62 19 -45Q60 -28 32 8Z',i%2?'#7abc67':'#abd962'),.45+rand()*.53))
      +r(0,286,600,57,jade)+line('M0 286H600',gold,4);
    function strand(x,y,n,f){
      return at(x,y,line(`M0 -5Q15 41 0 ${n*12}`,ink,2.5)+rep(n,i=>at(5*Math.sin(i*.6),12*i,line('M0 -1V9',jade,3)+leaf(0,1,.45,120*(i%2?1:-1),i%2?f:'#6db751'))));
    }
    a+=rep(9,i=>strand(i*23,-25,5+Math.floor(rand()*7),'#0a815c'))
      +rep(8,i=>strand(597-i*23,-23,5+Math.floor(rand()*8),'#226a52'))
      +rep(31,i=>flower(i%2?rand()*178:600-rand()*178,rand()*55,.35+rand()*.47,i%2?'#d880c3':pink,gold,5))
      +rep(6,i=>at(193+i*43,0,p('M-22 0Q0 80 22 0',null,ink,2)+leaf(0,37,.48,136,jade),1,.4))
      +(d('chime')?at(113,125,line('M0 -64V-12M-14 0V23M0 0V31M14 0V22',ink,3)
        +p('M-24 -3Q-22 -28 0 -28Q21 -26 24 -3Z',red,ink,3)+line('M-23 -5H23',gold,3)+c(0,31,5,gold,ink)+c(-14,23,5,red,ink)+c(14,23,5,red,ink)):'');
    function planter(x,y,z,f){
      return at(x,y,p('M-28 -43L-19 0H19L28 -43Z',f,ink,3)
        +r(-31,-46,62,11,f,3,ink,2.8)+line('M-22 -28H22M-19 -8H19',milk,2)
        +rep(3,i=>star(-12+i*12,-18,7,4,4,gold,ink,1.4)),z);
    }
    a+=rep(4,i=>at(44+103*i+(i>1?196:0),345,shrub(0,-69,1.05,505+i,undefined,i%2?pink:red)+planter(0,0,1.58,'#e26c47')))
      +r(0,304,151,14,copper,2,ink,3)+r(7,319,12,70,jade,2,ink)
      +planter(48,305,d('pot')?1.06:.64,'#fea550')
      +rep(3,i=>shrub(60+i*211,361,.89,10+i,undefined,i%2?'#fff374':'#ff7296'));
    function butterfly(x,y,z,f,deg) {
      return at(x,y,rep(2,i=>at(0,0,p('M0 3Q-38 -60 -42 -23Q-47 -6 -22 3Q-40 9 -26 27Q-8 34 0 7Z',f,ink,3.5)
        +p('M-7 -2Q-36 -39 -36 -19Q-37 -9 -7 -2Z',gold,ink)+line('M-7 0l-9 17M-2 -6l-10 -19',ink,2)
        +c(-20,12,6,milk,ink,2.6)+c(-19,11,2.5,ink)+c(-30,-2,3.2,milk),1,0,i===1))
        +e(0,0,4,15,ink),z,deg);
    }
    a+=butterfly(205,202,.8,d('left')?(d('left')===1?blue:'#a376f3'):'#f77933',19)+(d('right')?'':butterfly(410,128,.76,'#a86ab7',-25))
      +butterfly(78,196,.52,pink,-14);
    // Fountain pedestal and scalloped rim
    a+=at(300,361,e(0,17,155,24,'#98684b90')
      +p('M-133 -15Q-129 25 0 25Q133 25 133 -15Z',jadeite,ink,3.4)
      +e(0,-16,136,26,blue,ink,4)+e(0,-15,119,19,'#159997',light,3)
      +rep(8,i=>spark(-98+i*28,-14+Math.sin(i)*8,.45))
      +p('M-40 -17Q-5 -42 -23 -90H23Q5 -42 40 -17Q0 -1 -40 -17Z',jadeite,ink,3)
      +e(0,-31,26,7,gold,ink,2.6)
      +p('M-71 -108Q-63 -62 0 -63Q63 -62 71 -108Z',jadeite,ink,3)
      +rep(7,i=>star(-45+i*15,-88+Math.sin(i*.55)*9,7,4,4,milk,ink))
      +e(0,-109,73,13,blue,ink,3.5)+e(0,-109,61,8,'#0faca7',light,2.6)
      +r(-16,-138,32,29,jade,7,ink,2.6)+r(-22,-137,44,9,gold,3,ink,2.6)
      +at(0,-158,p('M-11 -6Q-1 -29 17 -11Q33 3 13 11Q0 24 -12 8L-29 14L-25 1L-29 -16Z',gold,ink,3)
        +c(14,-3,4,ink)+line('M-2 -6Q-9 0 -3 8',copper,2),1,0,!!d('fish'))
      +rep(2,i=>at(0,0,line('M-8 -132Q-39 -182 -54 -110M-55 -108Q-94 -126 -97 -15M-39 -103Q-57 -90 -61 -18M-10 -98Q-18 -59 -38 -21',blue,6)
        +line('M-8 -132Q-39 -182 -54 -110M-55 -108Q-94 -126 -97 -15M-39 -103Q-57 -90 -61 -18',milk,2),1,0,i)))
      +flower(216,345,.73,pink)+(d('lily')?flower(360,337,.86,pink):'');
    // Orchid spray and its label
    a+=line('M556 372Q457 216 546 144M522 273Q474 177 443 201',ink,5)
      +rep(10,i=>leaf(553,387,1.2+rand()*1.76,rand()*135-76,i%2?'#56a446':jade))
      +rep(5,i=>flower([508,538,550,450,565][i],[245,201,149,204,267][i],i<2?1.6:1.23,i<2&&d('orchid')?(d('orchid')===1?gold:milk):'#ed63a8',milk,5))
      +planter(545,440,1.99,'#e36746')
      +(d('sign')?'':at(485,373,r(-4,9,8,58,copper,0,ink)+r(-36,-14,72,28,milk,3,ink,3)+text(0,6,'LUMA',15,ink),1,-14))
      +shrub(590,498,1.57,337,undefined,pink);
    // Conservatory cat
    a+=at(126,398,e(0,57,78,12,'#9a534c88')
      +line('M-16 50Q-86 65 -82 14Q-78 -11 -94 0',ink,20)+line('M-16 50Q-86 65 -82 14Q-78 -11 -94 0','#e9843b',14)
      +e(-10,10,42,50,'#ff953b',ink,3.5)+e(0,14,24,40,milk)+rep(2,i=>e(-15+34*i,51,15,8,milk,ink,2.7))
      +p('M-39 -37L-37 -76L-15 -60Q5 -66 16 -60L43 -78L39 -37Q53 3 0 2Q-48 4 -39 -37Z','#ff9c46',ink,3.6)
      +p('M-32 -53L-30 -68L-20 -55ZM24 -55L36 -69L34 -50Z',pink)
      +rep(3,i=>p(`M${-18+i*14} -58l5 17l6 -18Z`,copper))
      +e(1,-14,23,15,milk)+p('M-6 -23H9L2 -16Z',ink)
      +line('M-28 -28q9 -11 19 0M12 -28q10 -11 18 0M-6 -11q4 4 8 -3q4 7 9 2M-19 -21l-33 -6m32 13l-30 4M20 -21l34 -6m-33 13l33 4',ink,2.8)
      +(d('collar')?p('M-19 -9L19 11V-9L-19 11Z',d('collar')===1?red:jade,ink,2.6)+c(0,0,6,red,ink):''))
      +at(397,440,at(0,0,line('M-15 1Q-55 -22 -17 -19',ink,6)+p('M14 -7L37 -37L44 -32L20 9Z',jade,ink,2.8)
        +r(-21,-22,44,43,'#28ac94',5,ink,3)+e(0,-22,21,5,ink)+flower(0,1,.61,gold),.94,0,!d('can')))
      +(d('path')?rep(3,i=>star(250+i*24,446,11,6,4,jade,ink)):'')
      +shrub(81,523,1.55,36,undefined,'#fa8e99')+shrub(480,521,1.22,30);
    return a;
  }
});

