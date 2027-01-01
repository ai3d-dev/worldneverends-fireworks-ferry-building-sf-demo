import * as T from 'three'
const tau=Math.PI*2
// Sweep a scored profile along a loaf. Colour varies along the same folds
// that make up the crust so the cuts stay aligned at every viewing angle.
function sweep(n,m,sample){
 const pos=[],rgb=[],index=[]
 for(let j=0;j<=n;j++)for(let k=0;k<m;k++){
   const [x,y,z,t]=sample(2*j/n-1,k*tau/m)
   pos.push(x,y,z);rgb.push(t,Math.pow(t,1.6),Math.pow(t,2.2))
   if(j<n){
     const i=j*m+k,a=j*m+(k+1)%m
     index.push(i,a,a+m,i,a+m,i+m)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(index);g.computeVertexNormals()
 return g
}
const {sin,cos,abs,max,exp,pow}=Math
function score(u,a,n){
 return pow(max(0,cos(n*u+.98*sin(a))),5)*pow(max(0,cos(a)),3)
}
export function bread(){
 const loaf=sweep(28,14,(u,a)=>{
   const slits=score(u,a,11.8),r=pow(1-u*u,.45)*(1-.092*slits+.022*sin(7*a+5*u))
   return [.151*u,max(0,.062+.112*r*cos(a)),.095*r*sin(a),.923-.147*cos(a)+.06*sin(a*3+u*5)+.54*slits]
 })
 const stick=sweep(36,12,(u,a)=>{
   const cut=score(u,a,15.8),r=pow(1-pow(u,6),.45)*(.044-.006*cut+.001*sin(11*u+a*3))
   return [r*sin(a),u*.5,r*cos(a)+.013*sin(u*3),.82+.53*cut+.068*sin(u*18-a)]
 })
 return {loaf,stick}
}
export function pastries({mesh,mat,round},{b,c,o}){
 mat('shCrust',0xde8d3b,.7)
 mat('shToast',0x995228,.6)
 mat('shJam',0x862c31,.22)
 const coil=sweep(48,14,(u,a)=>{
   const fold=cos(24*u+sin(a)*1.03)
   const r=Math.pow(1-u*u,.65)*(.041+.0028*fold+.0016*sin(46*u+2*a))
   return [r*cos(a)-.046*u*u,.031+max(-.031,r*sin(a)),.079*u,.905+.16*fold+.06*cos(75*u-2*a)-.15*sin(a)]
 })
 const tart=new T.LatheGeometry([[0,0],[.056,0],[.063,.023],[.064,.029],[.056,.029],[.051,.023],[0,.023]].map(p=>new T.Vector2(...p)),24)
 for(let j=0;j<2;j++){
   const y=1.063+j*.188
   b('Nickel',87.54,y-.008,-2.684,.636,.016,1.737)
   b('Light',87.37,y+.172,-2.684,.012,.005,1.669)
   for(let k=0;k<9;k++){
     const z=-3.438+k*.189
     for(let t=0;t<3;t++){
       if(j===0&&t===1&&(k===2||k===6))continue
       const x=87.347+t*.191+.009*cos(k*7+t*12),q=.964+.052*sin(x*225+z*12)
       if(j===1&&k<6)mesh('shCrust',coil,x,10.37+y,z,0,.15*sin(k+3*t),0,q,q,q)
       else if(j===0&&k>2){
         mesh('shCrust',tart,x,10.37+y,z)
         c('Honey',x,y+.029,z,.055,.055,.012)
         for(let i=0;i<7;i++){
           const r=i?.032:0,a=i*1.0472+k
           o(k>5?'Jam':'InkBlue',x+r*cos(a),y+.045,z+r*sin(a),.028,.023,.027)
         }
       }else{
         round('shToast',x,10.37+y+.034,z,.128,.068,.124,.021,0,q-.98)
         for(let i=-1;i<=1;i++)b('Paper',x,y+.069,z+i*.027,.092,.002,.006,0,.23)
       }
     }
     if(k%3===1){
       b('Paper',87.199,y-.008,z,.009,.052,.11)
       for(let i=0;i<3;i++)b('Teak',87.193,y+.003-i*.01,z,.002,.003,i===0?.065:.037)
     }
   }
 }
}
