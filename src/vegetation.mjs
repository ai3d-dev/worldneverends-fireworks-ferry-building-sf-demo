// Golden-angle spirals, individual arching leaflets and a diamond-pruned trunk.
const crown=`
fn p(x,y,z,v){
 let a=vertex(x,y,z);color(v,v,v*.89);return a;
}
for i in 0..54{
 let u=(i+.4)/54;
 let a=i*2.39996+rand()*.17;
 let c=cos(a);let s=sin(a);
 let length=(4.18+1.04*sin(u*pi))*(.88+.23*rand());
 let bend=.22+1.93*(1-pow(1-u,2.38));
 let tilt=.04+u*1.37;
 let col=.57+.36*rand()-.12*u;
 material(0);
 if(i%6==0 || i>47){material(1);}
 if(i>50){material(2);}
 let r=.09;let h=.05-u*.33;let twist=rand()-.5;
 for j in 0..29{
   let v=j/28;let angle=tilt+bend*pow(v,1.32);
   let rise=cos(angle);let spread=sin(angle);
   h=h+length/28*rise;r=r+length/28*spread;
   let x=c*r;let z=s*r;
   let width=.054*(1-v)+.009;
   let k=p(x+s*width,h,z-c*width,col*.75);
   p(x-s*width,h,z+c*width,col*.75);
   if(j>0){quad(k-2,k-1,k+1,k);}
   if(j>3 && j<28){
    for side in 0..2{
      let t=side*2-1;
      let m=t*(.16+.49*sin(pi*v))*(.68+.42*rand());
      let roll=twist*m+.21*rand()-.06;
      let dy=rise*.34-.24*u-.18*v+roll;
      let dr=.39*spread-.07*rise;
      let f=.098*(1.14-.43*v);
      let b=p(x,h,z,col*.44);
      p(x+dr*c*.53-s*m*.54,h+dy*.49+.051,z+dr*s*.53+c*m*.54,col*.77);
      p(x+dr*c-s*m,h+dy-.07,z+dr*s+c*m,col);
      p(x+c*spread*f,h+rise*f,z+s*spread*f,col*.85);
      quad(b,b+1,b+2,b+3);
    }
   }
 }
}
material(3);
for j in 0..32{
 let t=j/31;
 let r=.327+.093*pow(1-t,14)+.195*pow(t,10);
 for i in 0..11{
  let a=i*pi/5+.14*(j%2);
  let k=p(r*sin(a)+.09*sin(t*pi),-11+11.08*t,r*cos(a),.29+.27*rand());
  if(i*j>0){quad(k-12,k-11,k,k-1);}
 }
}
for i in 0..338{
 let t=i/338;let a=i*2.39996;let y=-10.83+10.73*t;
 let c=cos(a);let s=sin(a);let r=.34+.081*pow(1-t,14)+.27*pow(t,12);
 let b=.38+.36*rand();let x=.09*sin(t*pi);
 let k=p(x+r*c-.164*s,y,r*s+.164*c,b*.77);
 p(x+(r+.077+.08*pow(t,12))*c,y+.057,(r+.077+.08*pow(t,12))*s,b);
 p(x+r*c+.164*s,y,r*s-.164*c,b*.89);
 p(x+r*c,y-.217,r*s,b*.71);
 quad(k,k+1,k+2,k+3);
}
`
export function vegetation({mat,put,box,random,program}){
 mat('blade',['#708638',.095],.61);mat('sunLeaf',['#9aa53e',.12],.56);mat('dry','#8c6338');mat('bark','#896b53')
 mat('hedge','#4f652c');mat('pit','#373227')
 program('datePalm',['blade','sunLeaf','dry','bark'],crown)
 function palm(x,z,h,w=1){
  let y=z===58?.06:z>80?.15:0
  put('datePalm','blade',x,h+y,z,w*1.035,h/11,w*1.035,0,random()*6.28,0)
  if(z>80)put('pole','pit',x,y+.01,z,2.13,.07,2.13)
 }
 for(let s of [-1,1]){
  for(let i=0;i<7;i++)palm(s*(18+20*i),58,10+random()*3,.84+random()*.25)
  for(let i=0;i<7;i++)palm(s*(18+20*i),38.5,8+random()*3,.72+random()*.31)
  for(let i=0;i<7;i++)palm(s*(18+20*i),76.8,10+random()*4,.88+random()*.17)
 }
 for(let i=0;i<5;i++)palm(-92+i*18,99,10.6+random()*2,.95)
 for(let i=0;i<4;i++)palm(-273+i*15,109+7*Math.sin(i*5),9+random()*3,.9)
}
