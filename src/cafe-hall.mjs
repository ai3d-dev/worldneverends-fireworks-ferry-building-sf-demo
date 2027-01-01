import * as T from 'three'
const pi=Math.PI, pair=[-1,1], Y=10.37
// Radial profiles keep masonry, plates and the circular fanlight concentric.
function solid(path,depth,bevel=.002,n=18){
  const g=new T.ExtrudeGeometry(path,{depth:depth-2*bevel,curveSegments:n,
    bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,bevelEnabled:!!bevel})
  return g.translate(0,0,-depth/2+bevel)
}
function ring(r,w,d,a=0,b=pi,n=24,lip=.003){
  const p=new T.Shape()
  p.absarc(0,0,r+w,a,b,false)
  p.absarc(0,0,r,b,a,true)
  p.closePath()
  return solid(p,d,lip,n)
}
function opening(half,r,h,slope=0){
  const p=new T.Shape()
  p.moveTo(-half,0);p.lineTo(-r,0)
  p.absarc(0,0,r,pi,0,true);p.lineTo(half,0)
  p.lineTo(half,h-slope*half);p.lineTo(0,h);p.lineTo(-half,h-slope*half);p.closePath()
  return solid(p,.31,.002,36)
}
export function vault({mesh},{b,c,l,o}){
  const put=(m,g,x,y,z,yaw=0,a=0)=>mesh('sh'+m,g,x,Y+y,z,0,yaw,a)
  const slab=opening(4.559,3.38,4.46)
  const arch=ring(3.38,.302,.437)
  const bead=ring(3.324,.055,.489)
  const outer=ring(3.699,.068,.402)
  const stone=ring(3.387,.281,.482,.001,pi/49-.001,2,.002)
  for(const side of pair){
    const z=6.775*side
    for(const x of [75.665,84.785,93.905]){
      put('Clay',slab,x,.01,z)
      put('Mortar',arch,x,.01,z)
      put('Buff',bead,x,.01,z)
      put('Buff',outer,x,.01,z)
      for(let j=0;j<49;j++)put(['Brick','PaleBrick','Brick','Sand','Brick','Brick','Sand'][j%7],stone,x,.01,z,0,j*pi/49)
      put('Buff',ring(3.281,.462,.534,1.524,1.618,3),x,.01,z)
      put('Iron',ring(3.263,.066,.125),x,.01,z+.12*side)
      if(side!==1||x!==75.665){
        b('Plaster',x,2.068,z+.256*side,9.06,4.136,.121)
        b('Walnut',x,.077,z+.15*side,6.68,.154,.068)
      }else{
        for(const d of pair){
          b('Iron',x+d*1.55,1.425,z+.071*side,.042,2.85,.062)
          b('Glass',x+d*1.983,1.135,z+.071*side,.812,2.269,.014)
          b('Iron',x+d*2.39,1.119,z+.071*side,.037,2.238,.066)
          b('Brass',x+d*1.596,1.205,z-.004*side,.019,.469,.024)
          b('Iron',x+d*1.96,2.262,z+.071*side,.91,.036,.068)
        }
      }
    }
    for(const [y,w,h,m] of [[4.004,.37,.088,'Buff'],[4.128,.362,.155,'Sand'],[4.245,.511,.076,'Buff'],
        [4.322,.438,.066,'Mortar'],[4.399,.386,.082,'Clay'],[4.49,.488,.088,'Buff']])
      b(m,84.75,y,z,27.28,h,w)
    c('Milk',84.71,5.45,side*5.24,.222,.222,27.3,0,0,pi/2)
    for(let j=0;j<15;j++){
      const x=71.74+j*1.842
      c('Steel',x,5.45,side*5.24,.228,.228,.024,0,0,pi/2)
      if(j%2===1){
        c('Plaster',x,5.181,side*5.24,.109,.173,.232)
        c('Rim',x,5.066,side*5.24,.178,.178,.024)
        c('Coal',x,5.049,side*5.24,.156,.156,.012)
        for(let r=.048;r<.163;r+=.035)c('Milk',x,5.036+r*.072,side*5.24,r-.014,r,.012)
      }
    }
  }
  const web=ring(6.012,.226,.073),flange=ring(5.979,.046,.254),lip=ring(6.234,.048,.254)
  const gusset=ring(6.023,.217,.106,-.04,.04,3)
  for(const x of [71.22,80.22,89.34,98.13]){
    put('Iron',web,x,.194,0,-pi/2)
    put('Coal',flange,x,.194,0,-pi/2)
    put('Coal',lip,x,.194,0,-pi/2)
    for(let i=1;i<8;i++){
      const a=i*pi/8
      put('Iron',gusset,x,.194,0,-pi/2,a)
      for(const s of pair) for(const d of pair)for(const r of [6.069,6.191]){
        const f=a+.031*d
        c('Rim',x+s*.059,.194+r*Math.sin(f),r*Math.cos(f),.016,.016,.023,0,0,pi/2)
      }
    }
    for(const s of pair){
      b('Coal',x,.069,s*6.14,.554,.138,.603)
      b('Iron',x,.16,s*6.14,.414,.064,.526)
      for(const u of pair)for(const v of pair)c('Steel',x+.182*u,.169,s*6.14+.226*v,.029,.029,.069)
      b('Iron',x,2.25,s*6.34,.336,4.47,.173)
      for(const h of [.26,1.18,2.11,3.17,4.29]){
        const z=Math.sqrt(6.25**2-(h-.194)**2)
        b('Iron',x,h,s*((z+6.37)*.5),.121,.107,6.39-z)
      }
    }
    for(let i=-3;i<=3;i++){
      const z=i*1.36,lo=.194+Math.sqrt(6.262**2-z*z),hi=9.274-Math.abs(z)*.484
      b('Iron',x,(lo+hi)/2,z,.074,hi-lo,.077)
      b('Coal',x,lo+.049,z,.153,.142,.159)
    }
  }
  // The semicircular end window is visible in profile from reception.
  put('Plaster',opening(6.83,4.74,9.16,.486),98.14,0,0,-pi/2)
  for(const [r,w,d,x,m] of [[4.73,.31,.558,98.05,'Milk'],[4.65,.11,.599,98.04,'Buff'],
      [4.54,.12,.203,98.06,'Iron'],[4.49,.058,.244,98.05,'Milk'],[2.136,.113,.173,98.039,'Milk'],
      [2.245,.044,.118,98.108,'Iron'],[.45,.08,.196,98.059,'Iron']])
    put(m,ring(r,w,d),x,0,0,-pi/2)
  for(let j=1;j<16;j++){
    const a=j*pi/16,z=Math.cos(a),h=Math.sin(a),q=j%2===0?.078:.041
    l('Iron',98.066,.418*h,.418*z,98.066,4.55*h,4.55*z,.111,q)
    if(j%2===0)l('Milk',97.994,.418*h,.418*z,97.994,4.54*h,4.54*z,.071,.09)
  }
  const glass=new T.Shape()
  glass.absarc(0,0,4.62,0,pi,false);glass.closePath()
  put('Glass',solid(glass,.014,0,40),98.231,0,0,-pi/2)
  b('Plaster',97.916,.235,0,.405,.47,12.64)
  b('Iron',97.843,.473,0,.397,.031,12.64)
  b('Oak',97.819,.512,0,.488,.048,12.74)
  // Skylight suspension channels, cross ties and globe sockets.
  for(let i=0;i<15;i++){
    const x=84.12+i*.68
    for(const s of pair)l('Iron',x,9.017,0,x,7.077,s*4.03,.025,.032)
  }
  for(let j=0;j<20;j++){
    const a=(j-9.5)*.119,z=4.29*Math.sin(a),top=9.006-.481*Math.abs(z)
    b('Iron',88.88,top,z,10.2,.031,.031)
    for(let i=0;i<15;i++){
      const x=84.12+i*.68,y=1.286+3.37*Math.cos(a)+.095*Math.sin(i*.46)
      b('Cord',x,(top+y)/2,z,.005,top-y,.005)
      c('Coal',x,y+.115,z,.017,.021,.055)
      c('Brass',x,y+.082,z,.026,.033,.035)
      c('Rim',x,y+.063,z,.033,.027,.009)
      const level=(i*11+j*7+i*j)%17
      o(level<4?'Warm':level>12?'Light':level<8?'Lit':'Opal',x,y,z,.139,.143,.139)
    }
  }
}
