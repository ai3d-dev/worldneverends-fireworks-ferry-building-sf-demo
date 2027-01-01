// The restoration reuses a warm grey paint over several masonry substrates.
// Bands of exposed arrises catch the light independently of the flat shaft.
// Model the course ends against each reveal, with a full or half stone at
// the jamb to avoid any reliance on a tiling image or repeated UVs.
const wall = `
let tint=1;let cosa=1;let sina=0;let z0=17;let finish=.806;
fn v(x,y,z,shade){
  let k=vertex(x*cosa+z*sina,y,z0+z*cosa-x*sina);
  color(min(.999,shade*tint),shade,min(.999,shade*(2-tint)));
  return k;
}
fn stone(a,b,c,d,z,soil){
  if(b-a<.05 || d-c<.05){return 0;}
  let sep=.0045;
  a=a+sep; b=b-sep; c=c+sep; d=d-sep;
  let q=.009+rand()*.004;
  let t=z+.012+rand()*.005;
  let f=finish-rand()*.056-soil*.062;
  tint=.994+rand()*.015;
  let drip=1-.065*soil;
  let n=v(a+q,c+q,t,f*.977);
  v(b-q,c+q,t,f*.976);v(b-q,d-q,t,f*drip);v(a+q,d-q,t,f*drip);
  quad(n,n+1,n+2,n+3);
  let p=v(a+q,c+q,t,f*.899);
  v(b-q,c+q,t,f*.899);v(b-q,d-q,t,f*.92);v(a+q,d-q,t,f*.92);
  v(a,c,z-.002,f*.75);v(b,c,z-.002,f*.75);
  v(b,d,z-.002,f*.76);v(a,d,z-.002,f*.76);
  for j in 0..4 {let k=(j+1)%4;quad(p+j,p+j+4,p+k+4,p+k);}
}
fn run(x,w,b,t,row){
  let a=x-w/2;let e=x+w/2;
  let s=.5-((row%2)-.5)*.282;
  let stain=.08+.55*max(0,1-abs(t-34.6)/2.72);
  if(row%3==1){stone(a,e,b,t,4.717,stain);}
  else{
    stone(a,a+w*s,b,t,4.717,stain);
    stone(a+w*s,e,b,t,4.717,stain);
  }
}
fn bay(x,w,h,b,t,i){
  let a=x-w/2;let e=x+w/2;
  for j in 0..2 {
    let u=x+(j-.5)*(w-.22);
    stone(u-.11,u+.11,b,t,4.793,.18);
  }
  if(t<h-1.19 || b>h+1.19){run(x,w-.44,b,t,i);}
  else{
    let l=max(b,h-1.19);let r=min(t,h+1.19);
    stone(a+.22,x-.315,l,r,4.717,.5);
    stone(x+.315,e-.22,l,r,4.717,.52);
    if(l>b){run(x,w-.44,b,l,i);}
    if(r<t){run(x,w-.44,r,t,i);}
  }
}
for side in 0..4 {
  cosa=cos(side*pi*.5);sina=sin(side*pi*.5);
for i in 0..49 {
  let b=16.656+i*.5375;let t=b+.5375;
  for j in 0..2 {
    let s=j*2-1;
    let x=s*4.248;
    let dirt=.74*max(0,1-abs(t-43)*.53)+.52*max(0,1-(b-16.6)*.45);
    if(i%2==1){
      stone(x-.625,x+.625,b,t,4.88,dirt);
    }else{
      stone(x-.625,x+.165*s,b,t,4.88,dirt);
      stone(x+.165*s,x+.625,b,t,4.88,dirt);
    }
    if(i<46){
      stone(s*1.25-.255,s*1.25+.255,b,t,4.88,.08);
      bay(s*2.5625,2.115,25.66,b,t,i);
    }
  }
  if(i<46){
    bay(0,1.99,19.93+(i>=16)*11.45,b,t,i);
  }else{
    for j in 0..6 {
      let x=-3.62+7.24*j/6;
      stone(x,x+7.24/6,b,t,4.88,.46);
    }
  }
}
for j in 0..2 {
  let s=2*j-1;
  for i in 0..3 {
    stone(4.264*s-.611,4.264*s+.611,43.667+i*.478,44.145+i*.478,4.875,.24);
  }
  for i in 0..8{
    stone(s*4.324-.554,s*4.324+.554,47.67+i*.412,48.082+i*.412,4.881,.16);
  }
}
}
// Secondary relief on the Tuscan pilasters and their much heavier footings.
z0=0;sina=0;
for side in 0..2 {
  cosa=side*2-1;
  for wing in 0..2 {
    let s=wing*2-1;
    for j in 1..18 {
      let x=s*(14.1+j*4.8);
      finish=.72;
      for i in 0..8 {
        let b=6.576+i*.592;
        stone(x-.476,x+.476,b,b+.592,21.77,.13+.35*(i==7));
      }
      finish=.701;
      for i in 0..6 {
        let b=.5575+i*.395;
        stone(x-.525,x+.525,b,b+.388,21.685,.77/(i+1));
      }
    }
    finish=.735;
    for i in 0..54 {
      let x=s*(14.9+1.6*i);
      stone(x-.8,x+.8,14.593,15.28,21.85,.32);
    }
  }
}
`

export function finish({box,beam,mat,put,program,random}) {
  mat('fPewter','#9da3a0',.42,.55)
  mat('fGalvanized','#b9bbb1',.52,.43)
  mat('fPatina','#586969',.66,.32)
  mat('fSeal','#434846',.84,.09)
  mat('fStrip','#828780',.7,.18)
  program('fCoursing',['tCornice'],wall)
  put('fCoursing','tCornice',0,0,0,1,1,1)

  // Continuous sill and folded metal apron at the base of the shaft. The
  // visible masonry must close the step down from the higher portico.
  box('tShell',0,15.361,17,10.242,.322,10.246)
  box('fPatina',0,15.261,17,10.689,.131,10.689)
  for(const side of [-1,1]){
    box('fPewter',side*5.183,15.391,16.713,.283,.09,9.664,0,0,-side*.49)
    box('fSeal',side*5.47,15.282,16.46,.293,.093,9.03)
    box('fPatina',side*6.27,15.268,15.361,.836,.136,10.158)
    box('fGalvanized',side*6.27,15.339,15.361,.682,.05,10.158)
    for(let i=0;i<13;i++)box('fStrip',side*6.27,15.382,11.139+i*.686,.674,.054,.055)
  }
  box('fPewter',0,15.388,11.785,10.606,.093,.322,-.46)
  // Masonry sill, drip and a bronze collar at the stair windows. Each assembly
  // follows the setbacks on the original shaft instead of covering the glazing.
  for(let i=0;i<4;i++) {
    const a=i*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
    const detail=(m,x,y,z,w,h,d)=>box(m,x*c+z*s,y,17+z*c-x*s,w,h,d,0,a)
    for(const [x,y] of [[0,19.93],[0,31.38],[-2.5625,25.66],[2.5625,25.66]]){
      detail('tCornice',x,y-1.144,4.772,.809,.106,.197)
      detail('tBed',x,y-1.223,4.751,.717,.055,.128)
      detail('tShell',x,y+1.146,4.745,.778,.122,.1)
      for(const d of [-1,1])detail('tBronze',x+.246*d,y,4.572,.034,2.15,.073)
    }
    // Small restoration tie plates are visible on the two narrow uprights.
    for(const d of [-1,1])for(const y of [17.78,26.32,33.55]){
      detail('tShell',d*1.25,y,4.909,.149,.145,.066)
      detail('tBed',d*1.25,y,4.947,.063,.063,.041)
    }
  }

  // A standing-seam roof on each side of the glazed ridge.
  // Y=15.104 is the sill of the service deck above the arcade.
  const pole=(m,x,y,z,w,h)=>put('pole',m,x,y,z,w,h,w)
  const cyl=(m,x,y,z,w,h)=>put('cyl',m,x,y,z,w,h,w)
  const keepClear=(x,s)=>s>0?Math.abs(x)<6:Math.abs(x)<34
  function airHandler(x,z,s,width){
    const deck=15.107
    const unit=(m,u,y,v,w,h,d)=>box(m,x+u,deck+y,z+v*s,w,h,d)
    unit('fSeal',0,.05,0,width+.52,.188,2.59)
    unit('fPewter',0,.188,0,width+.25,.108,2.23)
    unit('fGalvanized',0,.754,0,width,1.086,2.09)
    unit('fStrip',0,1.276,0,width+.116,.137,2.18)
    unit('hZinc',0,.721,1.044,width-.42,.797,.045)
    for(let k=0;k<7;k++)unit('fPewter',0,.366+.112*k,1.094,width-.49,.053,.106)
    for(const u of [-1,1]){
      const v=u*width*.249
      unit('fGalvanized',v,.712,1.112,.051,.836,.077)
      cyl('hZinc',x+v,16.474,z,1.53,.12)
      cyl('fSeal',x+v,16.549,z,1.338,.051)
      for(let k=0;k<4;k++)box('fStrip',x+v,16.596,z,1.344,.046,.036,0,k*Math.PI/4)
      cyl('fPewter',x+v,16.628,z,.268,.108)
      unit('fStrip',u*(width/2+.027),.69,0,.071,.82,1.734)
      unit('fGalvanized',u*(width/2+.067),.704,0,.054,.724,1.651)
    }
    // Folded rectangular duct, service door and conduit to the clerestory.
    unit('fPewter',.56,.556,-1.983,1.073,.759,2.102)
    for(let i=0;i<3;i++)unit('fGalvanized',.56,.556,-1.19-i*.771,1.142,.824,.051)
    unit('fStrip',.56,.314,-2.766,1.116,.619,.636)
    unit('fSeal',.56,.075,-2.766,1.438,.168,.93)
    unit('fPewter',-.751,.35,-2.463,.123,.125,3.146)
    unit('fPewter',-.751,.202,-3.996,.125,.382,.13)
  }
  for(const s of [-1,1]){
    // The central deck is set one step above the two side wings.
    for(let i=-22;i<=22;i++){
      const shoulder=s>0 && Math.abs(i)<9
      box('fStrip',i*.625,15.22,(shoulder?10.165:14.431)*s,.047,.043,shoulder?3.13:11.719)
    }
    for(const f of [-1,1]){
      // Paired equipment banks flank two separate service runs. Position them
      // clear of the low louvres on the original roof and the bayside sign.
      const stations = s>0 ? (f>0?[19,26,73]:[28,71,78]) : (f>0?[43,84,91]:[51,58,83])
      for(const u of stations)airHandler(f*u,14.08*s,s,4.3+random()*1.2)
      box('fSeal',f*49.661,15.137,s*8.125,99.319,.095,1.07)
      box('fStrip',f*49.661,15.21,s*8.125,99.319,.074,.876)
      for(const z of [7.415,8.815]){
        box('fPewter',f*49.661,15.256,s*z,99.319,.092,.09)
        for(let i=0;i<20;i++)box('fPatina',f*(7.88+i*4.714),15.173,s*z,.136,.181,.329)
      }
      // Double lock seams. Existing five-metre expansion joints stay broader.
      for(let i=1;i<159;i++) {
        const x=i*.625*f
        if(i%8===0 || Math.abs(x)<14.1)continue
        box(i%7===0?'hZinc':'fStrip',x,15.116,14.866*s,.047,.043,12.343)
      }
      for(let i=0;i<13;i++){
        const x=(17.83+i*6.25)*f
        if(keepClear(x,s))continue
        const z=s*(18.61+random()*1.33)
        box('fSeal',x,15.16,z,.866,.128,.815)
        pole('fGalvanized',x,15.42,z,.432,.475)
        pole('fPatina',x,15.684,z,.515,.141)
        pole('fPewter',x,15.78,z,.724,.116)
        pole('fStrip',x,15.865,z,.655,.062)
      }
      // Counterflashing, scuppers and collector boxes recessed behind the parapet.
      const end=(s>0?14.2:0)
      const L=99.445-end
      for(const [z,y,w,h,m] of [[20.56,15.145,.511,.081,'fPatina'],[20.84,15.212,.099,.211,'fPewter'],[21.06,15.283,.395,.074,'fPewter']])
        box(m,f*(end+L/2),y,s*z,L,h,w)
      for(let i=0;i<9;i++){
        const x=f*(16.45+i*9.6)
        box('fSeal',x,15.198,s*20.53,.587,.052,.459)
        for(let j=-1;j<=1;j++)box('fPewter',x+j*.147,15.236,20.53*s,.041,.037,.467)
      }
      for(let i=0;i<4;i++){
        const x=f*(22+i*21.7)
        if(keepClear(x,s))continue
        box('fSeal',x,15.148,17.527*s,2.537,.16,1.364)
        box('fPewter',x,15.322,17.527*s,2.344,.249,1.216)
        box('hZinc',x,15.476,17.527*s,2.425,.083,1.287)
        box('fGalvanized',x,15.541,17.527*s,2.216,.063,1.078)
        for(let j=-1;j<=1;j++)box('fPewter',x+j*.751,15.533,16.978*s,.217,.144,.154)
      }
    }
    // Double folded cap on the ridge and narrow steel muntins in the glass.
    const slope=Math.atan(3.43/7.12)
    box('fPewter',0,19.958,.236*s,199.21,.079,.376,s*slope)
    box('fPatina',0,16.462,7.325*s,199.093,.172,.226)
    for(let i=-41;i<=40;i++)box('fPatina',2.4*i+1.2,18.246,3.541*s,.073,.096,7.921,s*slope)
  }
}
