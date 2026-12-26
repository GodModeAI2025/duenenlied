import * as T from 'three';
import {PI,TAU,sin,cos,min,max,sqrt,abs,floor,round,hypot,clamp,smooth,mix,damp,vec,scene,camera,state,random,axes,run,stats,$,setText,sound,ambience,moment,finish,view,net} from './engine.js';
import {group,mesh,mat,unlit,box,rod,disc,torus,orb,loft,grid,instances,world,tube,bake} from './art.js';
import {comicMaterials,linework} from './druck.js';

const rng=random(847),ink=unlit(0x140f2a),cream=unlit(0xffedb5),gold=unlit(0xffc33c),pearl=unlit(0xfffbde);
const peacock=mat(0x369caa),blue=mat(0x29427b),scarlet=unlit(0xfc4136);
let whale,skies,rocks,horizon,planet,skyline,print,wheel,birds,rings,travellers;
let clock,players,history,fresh,lastInput,other;
const instant=()=>clock/60;
const mine=()=>players[net.guest?1:0];
const L=36000,speed=8.5;
function flukes(root){
  for(const s of [-1,1]){
    const f=loft(root,peacock,[[0,1.05,.48], [.45,1.49,.47,-.07], [1.32,1.53,.39,-.43],
      [2.41,1.26,.32,-1.03], [3.41,.84,.21,-1.53], [4.23,.42,.16,-2.36],[5.16,0,0,-3.04]],13);
    f.rotation.x=s*PI/2;
    const seam=loft(root,cream,[[.28,.25,.19,-1.15],[1.56,.21,.17,-1.78],[2.65,.085,.13,-2.26],[4.63,.02,.05,-2.79]],8);
    seam.rotation.x=s*PI/2;
  }
}
function leviathan(){
  const root=group(),spine=[],flippers=[];
  const shape=[
    [10.93,.89,.018,.02],[10.61,1.05,.55,.98],[9.67,1.07,1.22,1.75],[8.02,.91,1.92,2.25],
    [5.82,.58,2.58,2.72],[3.86,.22,2.878,2.758],[1.42,.05,2.826,2.54],[-1.52,0,2.34,2.06],
    [-4.3,-.17,1.83,1.61],[-6.84,-.343,1.23,1.09],[-9.31,-.34,.83,.62],[-11.213,-.241,.54,.42],[-11.6,-.26,.02,.02]
  ];
  const section=u=>{
    const f=clamp(u)*(shape.length-1),n=min(shape.length-2,floor(f)),t=f-n;
    return shape[n].map((x,i)=>mix(x,shape[n+1][i],t));
  };
  const n=48;
  const g=grid(n,48,(u,v)=>{
    const [x,y,ry,rz]=section(v),a=u*TAU;
    const stripe=cos(a);
    const color=new T.Color(stripe<-.26?0xffedc1:stripe<-.11?0x41bdb4:stripe<.6?0x244483:0x357bad);
    return [x,y+ry*cos(a),rz*sin(a),color];
  },true,true);
  const bind=[],weights=[],pos=g.getAttribute('position');
  for(let i=0;i<pos.count;i++){
    const s=clamp(-pos.getX(i)/2,0,5),a=floor(s);
    bind.push(a,a+1,0,0);weights.push(1-(s-a),s-a,0,0);
  }
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(bind,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  const body=new T.SkinnedMesh(g,mat(0xffffff,{vertexColors:true,side:T.DoubleSide}));
  body.frustumCulled=false;root.add(body);
  for(let i=0;i<7;i++){
    const bone=new T.Bone();spine.push(bone);
    if(i){bone.position.x=-2;spine[i-1].add(bone)}else body.add(bone);
  }
  body.bind(new T.Skeleton(spine));
  const tail=group(spine[5],-1.11,-.29,0);flukes(tail);
  const head=group(root);
  for(const s of [-1,1]){
    const eye=group(head,6.127,.37,2.716*s);eye.rotation.y=s>.1?.15:PI-.15;
    orb(eye,ink,.412,.311,.07);
    orb(eye,gold,.247,.216,.063,.029,.016,.055);
    orb(eye,ink,.138,.152,.056,.031,.003,.081);
    orb(eye,pearl,.051,.056,.028,.118,.083,.132);
    tube(eye,ink,[[-.55,.37,.01],[-.18,.52,.08],[.2,.531,.13],[.45,.422,.1]].map(a=>vec(...a)),.042);
    const line=(idx,a,b)=>Array.from({length:28},(_,j)=>{
      const [x,y,ry,rz]=section(mix(a,b,j/27)),angle=PI*.5+idx+.18*sin(j/27*PI);
      return vec(x,y+(ry+.038)*cos(angle),(rz+.035)*sin(angle)*s);
    });
    tube(head,ink,line(.036,.001,.301),.062,6,34);
    for(let i=0;i<8;i++)tube(head,ink,line(.258+i*.167,.066+i*.007,.437+i*.008),.022,5,21);
    for(let j=0;j<49;j++){
      const v=rng(.136,.48),[x,y,ry,rz]=section(v),a=rng(.51,1.17);
      const size=rng(.037,.112);
      orb(head,j%3?cream:ink,size,size*.614,size,x,y+ry*cos(a),rz*sin(a)*s,6);
    }
    const shoulder=group(root,3.98,-.31,2.31*s),fin=group(shoulder);
    const plate=loft(fin,peacock,[[0,.44,.28],[.41,.907,.423,-.22],[1.52,1.13,.37,-1.11],
      [3.31,.91,.26,-2.76],[4.51,.713,.22,-3.37],[5.51,.43,.112,-4.21],[6.76,0,0,-4.96]],14);
    plate.rotation.x=s*PI/2;
    for(let i=0;i<11;i++){
      const f=i/11;
      orb(fin,cream,.17-f*.076,.15-f*.072,.206,-.024+cos(PI*f*.65)-f*4.29,0,s*(.441+f*5.7),8);
    }
    flippers.push({shoulder,s});
  }
  loft(spine[1],blue,[[1.63,1.612,.6],[2.36,1.376,.301],[3.09,.52,.116,-1.01],[3.55,0,0,-1.71]],10);
  bake(head);
  return {root,swim(t,roll){
    root.rotation.z=.093*sin(t*.534)+.04;root.rotation.x=roll;
    for(const [i,b] of spine.entries())if(i)b.rotation.z=.153*sin(t*1.17-.52*i)+.028*cos(t*.468);
    tail.rotation.x=-.428+.259*sin(t*.614);
    for(const {shoulder,s} of flippers){
      shoulder.rotation.x=s*(.384+.218*cos(t*.84));
      shoulder.rotation.y=.138*s*sin(t*.57);shoulder.rotation.z=.15*cos(t*.387);
    }
  }};
}

function dunes(){
  const m=new T.ShaderMaterial({side:T.DoubleSide,
    uniforms:{u:{value:0},night:{value:0},dusk:{value:0}},
    vertexShader:`varying vec3 p,normalDune;
      uniform float u;
      float elevation(vec3 q){
        vec3 p=q;
        float z=p.z-u;
        float ridge=sin(z*.105+1.41*sin(p.x*.081+z*.016))+cos(z*.147-p.x*.038)*.62+sin(z*.058-p.x*.048)*.94;
        return 1.6+ridge*(4.17+1.61*sin(z*.042+p.x*.018))-.007*abs(p.x)-2.46*smoothstep(-24.,.0,p.z);
      }
      void main(){
        p=position;
        p.y=elevation(p);
        normalDune=normalize(vec3(p.y-elevation(p+vec3(.11,0.,0.)),.11,p.y-elevation(p+vec3(0.,0.,.11))));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`varying vec3 p,normalDune;
      uniform float u,night,dusk;
      void main(){
        float z=p.z-u;
        vec3 n=normalize(normalDune);
        float facing=dot(n,normalize(vec3(-.72,.38,-.16)));
        float dune=sin(z*.068+p.x*.037+sin(p.x*.103)+.032*p.y);
        vec3 lit=mix(vec3(.156,.759,.428),vec3(1.,.232,.463),step(.0,dune));
        vec3 shadow=mix(vec3(.016,.273,.286),vec3(.62,.036,.201),step(.0,dune));
        lit=mix(lit,mix(vec3(.109,.201,.61),vec3(.451,.085,.425),step(.0,dune)),night);
        shadow=mix(shadow,vec3(.026,.014,.105),night);
        lit=mix(lit,mix(vec3(.688,.106,.315),vec3(.177,.311,.531),step(.0,dune)),dusk);
        vec3 color=mix(shadow,lit,step(.261,facing));
        float ridge=smoothstep(.35,.91,facing);
        color=mix(color,vec3(1.,.85,.56),.23*ridge*(1.-night));
        color*=.88+.12*smoothstep(-.45,.13,facing);
        float line=abs(fract((p.y+.054*z+.206*sin(.22*p.x))*.64)-.5);
        float thick=clamp(fwidth(p.y)*.352,.015,.21);
        color=mix(color,vec3(.017,.008,.021),1.-smoothstep(.0,thick,line));
        float fog=floor(6.*smoothstep(41.,164.,distance(cameraPosition,p)))/6.;
        color=mix(color,mix(vec3(.972,.305,.217),vec3(.199,.043,.246),night),fog*.69);
        gl_FragColor=vec4(color,1.);
      }`});
  return mesh(scene,grid(164,189,(u,v)=>[432*(u-.5),0,122-314*v]),m,0,0,0,false);
}
function skyArt(){
  const material=new T.ShaderMaterial({
    uniforms:{night:{value:0},dusk:{value:0},drop:{value:0}},
    vertexShader:`varying vec2 world;
      void main(){world=position.xy;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 world;
      uniform float night,dusk,drop;
      void main(){
        float bands=clamp(floor((world.y+11.)/15.)/10.,0.,1.);
        vec3 a=mix(vec3(.991,.389,.072),vec3(.721,.014,.039),bands);
        vec3 b=mix(vec3(.43,.078,.32),vec3(.027,.015,.089),bands);
        vec3 d=mix(vec3(.76,.069,.083),vec3(.094,.026,.188),bands);
        vec3 color=mix(mix(a,b,night),d,dusk);
        color=mix(color,vec3(.012,.008,.088),smoothstep(42.,139.,drop)*.84);
        vec2 dotCell=floor(world*.129);
        float stars=fract(sin(dot(dotCell,vec2(12.867,4.291)))*9874.617);
        if(night+dusk>.23&&stars>.832&&length(fract(world*.129)-.5)<.081)color=vec3(1.,.95,.671);
        float r=distance(world,vec2(5.,54.-drop));
        if(r<80.)color=mix(color,vec3(1.,.693,.252),.34);
        if(r<74.)color=vec3(.017,.006,.02);
        if(r<73.23)color=mix(vec3(.99,.906,.481),vec3(.74,.792,1.),night);
        if(r<72.88&&world.y<46.-drop&&mod(world.y+drop,8.)<2.)color=mix(vec3(.996,.61,.201),vec3(.62,.435,1.),night);
        gl_FragColor=vec4(color,1.);
      }`});
  skies=mesh(scene,new T.PlaneGeometry(1900,1100),material,0,0,-262,false);
  planet=group(scene,-94,77,-147);
  orb(planet,cream,17,17,17,0,0,0,32);
  for(const [r,m] of [[22,ink],[23.4,peacock],[25.83,ink],[29,cream]]){
    const ring=torus(planet,m,r,r===23.4?1.31:.596,0,0,0,64);ring.rotation.x=PI*.538;
  }
  planet.rotation.z=.349;
  horizon=dunes();
  const far=group();
  for(let i=0;i<58;i++){
    const x=rng(-162,162),y=rng(-.3,1.4);
    loft(far,i%2?unlit(0xc14741):unlit(0xae3b51),[[-15,33,12],[0,29,6],[rng(4,11),15,4,rng(-7,7)],[rng(13,17),0,0,rng(-13,13)]],7,x,y,rng(-187,-121));
  }
  bake(far);
  skyline=group();
  const cap=unlit(0xec764f);
  const panels=[unlit(0x331953),unlit(0x432652),unlit(0x19345e),unlit(0x372d62)];
  for(let i=0;i<118;i++){
    const x=rng(-148,148),h=rng(9,53)-13*cos(x*.046),z=rng(-143,-74),w=rng(3.4,8.3);
    box(skyline,panels[i%4],w,h+8,5,x,h*.5-4,z);
    box(skyline,i%2?gold:cream,.26,h,.22,x-w*.4,h*.5,z+2.55);
    if(i%3===0){
      rod(skyline,ink,vec(x,h,z),vec(x,h+7,z),.14,5);
      orb(skyline,gold,.57,.57,.57,x,h+7,z,6);
      disc(skyline,panels[(i+2)%4],w*.45,3.8,x,h+1.93,z,9,w*.286);
      disc(skyline,cap,w*.3,.9,x,h+3.87,z,9);
    }else if(i%4===0){
      box(skyline,panels[i%4],w*.68,2.1,3.1,x,h+1.05,z);
      box(skyline,gold,w*.69,.51,3.2,x,h+1.83,z);
    }
    for(let k=0;k<h/2.1;k++)if(rng()>.17)box(skyline,i%3?cream:scarlet,w*.48,.474,.12,x+.3,1+2.1*k,z+2.54);
  }
  bake(skyline);
  rocks=instances(scene,new T.DodecahedronGeometry(1,0),mat(0xffffff),154,(o,i)=>{
    const x=rng(-92,92);
    o.position.set(abs(x)<14?x+Math.sign(x)*13:x,rng(3,39),rng(-202,-25));
    o.rotation.set(rng(0,6),rng(0,6),rng(0,6));o.scale.setScalar(rng(.106,.944));
    return new T.Color([0x554170,0xff7965,0xecc761,0x337586][i%4]);
  },false);
  birds=[];
  for(let i=0;i<24;i++){
    const o=group(),wings=[];
    for(const s of [-1,1]){
      const wing=loft(o,ink,[[0,.296,.092],[.646,.307,.083,-.146],[1.713,0,0,-.53]],7);
      wing.rotation.x=s*PI/2;wings.push(wing);
    }
    orb(o,ink,.52,.139,.166);orb(o,cream,.141,.143,.162,.312,.067,0);
    birds.push({o,wings,t:rng(0,TAU),depth:rng(43,96),x:rng(-34,23),y:rng(16,31)});
  }
}
function glider(id){
  const root=group(),frame=group(root),fabric=id?unlit(0x29ddd4):scarlet;
  for(const s of [-1,1]){
    const panel=grid(9,11,(u,v)=>{
      const x=.14+v*1.52;
      return [s*x,.16+sin(v*PI)*.21+.23*v+sin(u*PI)*.113,-1.03+v*.93+u*(1.71-v*1.11)];
    });
    const canvas=fabric.clone();canvas.side=T.DoubleSide;
    mesh(frame,panel,canvas);
    rod(frame,ink,vec(.16*s,.163,-1.02),vec(1.663*s,.376,-.1),.027);
    tube(frame,cream,[vec(.16*s,.177,-.97),vec(.83*s,.517,-.591),vec(1.663*s,.388,-.061)],.047);
    rod(frame,gold,vec(1.63*s,.33,-.073),vec(.13*s,-.22,.13),.016);
    rod(frame,ink,vec(0,-.176,-.165),vec(s*.622,.32,-.346),.082);
    orb(frame,cream,.111,.094,.1,s*.622,.357,-.35);
  }
  const pilot=loft(frame,blue,[[-.56,.094,.16],[-.29,.19,.3],[.03,.236,.226],[.17,.155,.14]],13);pilot.rotation.x=-1.05;
  orb(frame,ink,.229,.241,.205,0,.13,-.25,18);
  disc(frame,cream,.268,.078,0,.177,-.25,20);
  orb(frame,gold,.19,.114,.199,0,.24,-.25,16);
  const ribbons=[];
  for(const s of [-1,1]){
    const f=mesh(root,grid(1,12,(u,v)=>[s*1.52,-.082,.45]),(id?cream:gold).clone());
    f.material.side=T.DoubleSide;f.frustumCulled=false;ribbons.push({s,f});
  }
  const shower=group(root);
  for(let i=0;i<17;i++){
    const a=TAU*i/17;
    const m=orb(shower,i%3?cream:gold,.056,.213,.072,sin(a)*2.21,cos(a)*2.21,-.076,6);
    m.rotation.z=-a;
  }
  bake(shower);
  const legs=[];
  for(const s of [-1,1]){
    const foot=group(root,s*.096,-.237,.35);
    rod(foot,ink,vec(),vec(.044*s,-.041,.423),.068);
    orb(foot,cream,.088,.158,.096,s*.047,-.077,.432);
    legs.push(foot);
  }
  bake(frame);
  return {root,legs,ribbons,shower};
}

function portals(){
  return Array.from({length:3},()=>{
    const root=group(),marks=group(root,0,0,.03);
    torus(root,ink,3.407,.21,0,0,0,72);torus(root,cream,3.407,.157,0,0,.113,72);
    for(let i=0;i<20;i++){
      const a=i/20*TAU;
      const shape=orb(marks,i%5?gold:cream,.107,i%5?.21:.39,.12,3.83*sin(a),3.83*cos(a),0,7);shape.rotation.z=-a;
    }
    bake(root);return root;
  });
}
function setup(){
  stats(['place','Flug über'],['song','Lied'],['time','Bis zum Abschied']);
  world({top:'#a8243e',horizon:'#ffac44',ground:'#88527a',light:'#ffedbd',ambient:'#e6f4ff',hemi:2.08,
    reflect:0,power:1.824,sun:[-15,28,21],shadow:0,density:0,glow:0,far:580});
  camera.near=.23;
  skyArt();whale=leviathan();
  travellers=[glider(0),glider(1)];
  rings=portals();
  wheel=Array.from({length:12},()=>mesh(scene,new T.OctahedronGeometry(.243),cream));
  comicMaterials();
  print=linework(1.34);
}
const glide=t=>{
  const pass=1-smooth(5.18,13.4,abs(t-61));
  return vec((10*sin(t*.069)+3.6*cos(t*.174))*(1-pass),23.48+3.03*sin(t*.112)*(1-pass),-25+2.76*cos(t*.183));
};
const near=(p,t)=>{const a=glide(t);return hypot(p.x-a.x,p.y-a.y)<10.3};
const atRing=j=>vec(j?sin(j*2.35)*8.5:0,j?19.9+cos(j*1.83)*3.91:18.4,0);
const first=552,interval=708;
const next=()=>max(0,Math.ceil((clock-first)/interval));
const tone=(code,t)=>{
  const base=130.813*(1+.0021*cos(t*.78));
  const hz=base*[1,1.25,1.5,2,2.25,2.5,3][(code*13+floor(code*.3))%7];
  sound(hz,hz*1.004,5.75,.102,'sine');
  sound(hz*2.001,hz*1.998,4.62,.028,'sine',.078);
};
function calls(t){
  if(near(mine(),t)&&clock%298===90){
    const c=85+8*cos(t*.496);
    sound(c,c*1.39,7.67,.116,'sine');
    sound(c*2,c*2.78,7.1,.033,'sine',.19);
  }
  if(history.length&&clock%119===45)tone(history[floor(clock/119)%history.length],t);
}
function reset(){
  clock=0;history=[];fresh=-160;other=[0,0];lastInput='';
  players=Array.from({length:net.active?2:1},(_,id)=>({x:net.active?id?1.38:-1.38:0,y:18.4,dx:0,dy:0,notes:0,shine:0}));
}
function move(p,input){
  const [x,y]=input;
  p.dx=damp(p.dx,8.52*x,2.92,1/60);
  p.dy=damp(p.dy,6.53*y,2.83,1/60);
  p.x=clamp(p.x+p.dx/60,-17,17);
  p.y=clamp(p.y+p.dy/60,12.76,31);
  p.shine=max(0,p.shine-1);
}
function control(){const a=axes();return [a.x,a.y]}
function tick(){
  clock++;
  for(const [i,p] of players.entries()){
    move(p,i?(state.frame-fresh<35?other:[0,0]):control());
    if(clock>=first&&clock<L-1170&&(clock-first)%interval===0){
      const idx=(clock-first)/interval,ring=atRing(idx);
      if(hypot(p.x-ring.x,p.y-ring.y)<=3.4){
        p.notes++;p.shine=94;
        const key=2*idx+i;history.push(key);tone(key,instant());
      }
    }
  }
  if(clock>=3480&&clock<=3900)moment('ruecken',.09);
  calls(instant());
  if(clock===L){
    sound(164,81,8,.117,'sine');
    finish(true,'Bis zum nächsten Wind','Der Wal taucht hinter die letzte Düne. Sein Lied klingt nach.');
  }
}
function read(){
  return [clock,...players.flatMap(p=>[p.x,p.y,p.dx,p.dy,p.notes,p.shine]).map(x=>round(x*1000)/1000),...history];
}
function valid(a){
  return a.length>=13&&a.length<=115&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<=L
    &&[1,7].every(i=>abs(a[i])<=17&&a[i+1]>=12&&a[i+1]<=31&&abs(a[i+2])<=9&&abs(a[i+3])<=7
      &&Number.isInteger(a[i+4])&&a[i+4]>=0&&a[i+4]<=51&&a[i+5]>=0&&a[i+5]<=94)
    &&a[5]+a[11]===a.length-13&&a.slice(13).every((v,i)=>Number.isInteger(v)&&v>=0&&v<102&&(!i||v>a[i+12]));
}
function apply(a){
  clock=a[0];
  for(const [i,p] of players.entries())[p.x,p.y,p.dx,p.dy,p.notes,p.shine]=a.slice(1+i*6,7+i*6);
  if(a.length-13>history.length)tone(a.at(-1),instant());
  history=a.slice(13);
}
const duo={
  shared:true,about:'Zwei Gleiter begleiten einen Wal. Jeder durchflogene Ring steuert einen Ton zu eurem gemeinsamen Lied bei. Nach zehn Minuten verabschiedet sich der Wal.',
  outcome:()=>'Bis zum nächsten Wind',summary:()=> 'Der Wal taucht hinter die letzte Düne. Euer Lied klingt nach.',
  badge:()=>'Zu zweit im Wind',
  control(){
    const a=control(),text=a.join(',');
    if(text!==lastInput||state.frame%9===1){net.send(a);lastInput=text}
    if(clock<L){clock++;calls(instant())}
  },
  sync(){if(net.host&&clock%4===0)net.send(read())},
  read,acceptEnd:valid,final:(_,v)=>apply(v),
  accept:v=>net.guest?valid(v):v.length===2&&v.every(x=>abs(x)<=1),
  receive(v){if(net.guest)apply(v);else{other=v;fresh=state.frame}}
};
function draw(dt){
  const t=instant(),p=mine(),intro=state.phase==='intro',narrow = camera.aspect<.93;
  const night=smooth(185,211,t)*(1-smooth(385,410,t)),dusk=smooth(385,410,t);
  const close=near(p,t);
  for(const item of [skies,horizon]){
    const uniforms=item.material.uniforms;
    uniforms.night.value=night;uniforms.dusk.value=dusk;
  }
  const fade=smooth(565,600,t);
  skies.material.uniforms.drop.value=145*fade;
  horizon.material.uniforms.u.value=t*speed;
  skyline.visible=dusk>0;skyline.position.set(6*sin(.057*t),-68*(1-dusk),0);
  planet.position.set(99,54+5*cos(.018*t),-147);planet.rotation.y=.29*sin(t*.11);
  rocks.position.z=9+11*sin(.193*t);rocks.position.y=1.29*sin(.264*t);
  for(const b of birds){
    const a=b.t+t*.76;b.o.position.set(b.x+11*sin(.3*a),b.y+2.6*sin(.42*a),-b.depth+9*cos(.3*a));
    b.o.rotation.y=.28*cos(.3*a);
    for(const [j,l] of b.wings.entries())l.rotation.x=(j?1:-1)*(PI*.5+.71*cos(a*3));
  }
  const wal=glide(t),stretch=max(1,.91/camera.aspect);
  const turn=smooth(49,62,t)+smooth(65,77,t);
  whale.root.position.copy(wal);
  whale.root.position.y-=22*fade;
  whale.root.position.z-=(stretch-1)*23+33*fade;
  whale.root.rotation.y=.44+.24*sin(.2*t)-.54*sin(turn*PI*.5);
  whale.swim(t,PI*turn+.086*sin(t*.46));
  for(const [i,g] of travellers.entries()){
    const a=players[i];
    g.root.visible=!!a;if(!a)continue;
    g.root.position.lerp(vec(a.x,a.y+.15*sin(t*1.633+i*.81),0),net.guest&&dt?1-Math.exp(-dt*17):1);
    g.shower.visible=a.shine>0;
    g.shower.position.z=6.9*(1-a.shine/94);
    g.shower.scale.setScalar(1.61-.84*a.shine/94);
    g.root.rotation.set(a.dy*.06,-a.dx*.032,-a.dx*.061+.031*cos(t),'YXZ');
    for(const {s,f} of g.ribbons){
      const pos=f.geometry.getAttribute('position');
      for(let j=0;j<=12;j++){
        const v=j/12;
        const x=s*1.49+v*(.112*cos(v*9-5*t+s)-a.dx*.037);
        const y=.484+v*(.102*sin(v*13-t*5.61)-.541-a.dy*.042);
        const z=.475+v*1.95;
        for(let k=0;k<2;k++)pos.setXYZ(2*j+k,x+(k-.5)*.136*(1-.645*v),y,z);
      }
      pos.needsUpdate=true;
    }
    for(let k=0;k<2;k++)g.legs[k].rotation.x=.175*cos(1.62*t+k*2.1)-.087;
  }
  const index=next(),passed=index>0&&clock-(first+interval*(index-1))<138;
  for(let i=0;i<rings.length;i++){
    const j=passed&&i===2?index-1:index+i,r=rings[i],f=first+interval*j;
    r.visible=f<L-1170;
    r.position.copy(atRing(j));r.position.z=(clock-f)*speed/60;r.rotation.z=t*.29+j;
    r.scale.setScalar(j<index?1+.49*smooth(f,f+71,clock):1);
  }
  for(const [i,o] of wheel.entries()){
    const f=i/wheel.length;
    o.visible=close&&rings[0].visible;
    o.position.copy(rings[0].position).lerp(wal,f);
    o.position.y+=2.6*sin(f*PI);o.position.x+=.26*sin(t*2+f*10);
    o.rotation.y=1.89*t+f*4;o.scale.setScalar(.78+.46*sin(f*8-t*3));
  }
  const hero=1-smooth(4.65,11.67,abs(t-62));
  const eye=vec(p.x*.9,p.y+2.741,10.64*max(1,.751/camera.aspect));
  const look=vec(mix(p.x,wal.x,narrow?.56:.35),mix(p.y+3.55,wal.y,.33),-25);
  if(intro&&!narrow){
    eye.x=-8.49;look.x=-11.66;eye.z=8.735;
  }
  if(hero>0){eye.lerp(vec(1,21.13,11.89*stretch),hero*.84);look.lerp(vec(1.56,20.54,-23),hero)}
  if(fade>0)look.y-=4.2*fade;
  let paperScale=narrow?1.08:1.16;
  // Der Abstand folgt auf schmalen Geräten auch dem zweiten Gleiter.
  if(net.active){
    const a=players[0],b=players[1],cx=(a.x+b.x)*.5,cy=(a.y+b.y)*.5;
    const spread=max((abs(a.x-b.x)*.5+3.41)/camera.aspect,abs(a.y-b.y)*.5+4.71);
    eye.set(cx,cy+2.6,max(11.13,spread*2.17));
    look.set(cx+.06*(wal.x-cx),cy+2.16,-21);
    paperScale=1+.64*smooth(22,63,eye.z)*smooth(4,9,hypot(a.x-b.x,a.y-b.y));
  }else if(!intro){
    eye.x=clamp(eye.x,p.x-2.27,p.x+2.27);eye.y=clamp(eye.y,p.y+1.79,p.y+4.31);
    look.x=clamp(look.x,p.x-4.1,p.x+4.1);look.y=clamp(look.y,p.y-2.16,p.y+5.25);
  }
  for(const g of travellers)g.root.scale.setScalar(paperScale);
  const zoom=(262+eye.z)/(eye.z-whale.root.position.z);
  skies.position.x=(eye.x+(wal.x-eye.x)*zoom-5)*hero;
  skies.position.y=(eye.y+(wal.y-eye.y)*zoom-54-16.2)*hero;
  view(eye,look,55.3+hypot(p.dx,p.dy)*.65+(narrow?6:0),dt,5.38,p.dx*.005);
  setText('#place',t<200?'Rosenwüste':t<400?'Nachtmeer':'Lichterstadt');
  setText('#song',history.length ?history.length+(history.length===1?' Ton':' Töne'):(close?'Walgesang':'Wind'));
  setText('#time',t>565?'Leb wohl':Math.ceil((L-clock)/3600)+' min');
  $('#song').dataset.naehe=close?'nah':'fern';
  $('#song').dataset.eigen=String(p.notes);
  ambience(420+hypot(p.dx,p.dy)*36,.053,64,.009);
}
run({id:'duenenlied',duo,title:'Dünenlied',over:'Ein Flug in drei Farben',start:'Losgleiten',
  text:'Gleite mit dem Wal über die Dünen. In seiner Nähe hörst du ihn singen. Jeder Ring fügt einen Ton hinzu.',
  aside:'Zehn Minuten bis die Sonne sinkt. Es gibt nichts zu verlieren.',
  controls:[['Pfeile / WASD','Gleiten'],['Maus ziehen','Richtung wählen']],phone:'Links den Kreis ziehen. Folge dem Wal durch die Ringe.',
  mouseAxis:true,setup,reset,tick,draw,render:()=>print()});
