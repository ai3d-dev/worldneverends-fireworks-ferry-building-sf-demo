import {landing} from './north-layout.mjs'
// Clock-tower portico viewed from the Embarcadero. Open passage between
// the office elevators on the left and stone stair on the right.
export function portico({box,beam,mat,word,cyl}){
 const stone=mat('gaTileStair',0xe2d6bd,.58)
 const panel=mat('gaBuffLobby',0xd0bfa7,.59)
 const brass=mat('gaBrassElevator',0xc19d63,.3,.8)
 const bronze=mat('gaIronElevator',0x383634,.34,.4)
 const nick=mat('gaChromeCab',0xada89b,.32,.61)
 const light=mat('gaLampLobby',0xffe9c2,.27,.08,1.97)
 const glass=mat('gaDoor',0x9eb1b5,.21,.12,0,.12)
 for(const s of [-1,1]){
   const cx=s*7.06
   box(stone,cx,.023,16,6.83,.082,12.68)
   for(const dx of [-3.405,3.405])box(panel,cx+dx,2.58,14.75,.15,5.16,10.61)
   // Bronze storefront with recessed returns and transom.
   for(const dx of [-2.89,-1.39,1.39,2.89])box(bronze,cx+dx,2.553,20.143,.092,5.11,.2)
   for(const dx of [-2.12,2.12]){
     box(glass,cx+dx,1.402,20.141,1.43,2.678,.022)
     for(const y of [.176,1.035])box(brass,cx+dx,y,20.167,1.448,.05,.071)
     box(bronze,cx+dx,1.437,20.134,.033,2.745,.052)
   }
   for(const dx of [-1.34,1.34]){
     box(glass,cx+dx,1.392,19.486,.024,2.647,1.258)
     for(const y of [.103,2.68])box(bronze,cx+dx,y,19.486,.071,.074,1.289)
     box(bronze,cx+dx,1.408,18.87,.075,2.66,.072)
     box(brass,cx+dx*.926,1.207,19.061,.038,.656,.038)
   }
   box(bronze,cx,3.037,20.149,5.855,.594,.203)
   for(const y of [2.779,3.295])box(brass,cx,y,20.258,5.846,.022,.019)
   word(s<0?'OFFICE LOBBY':'GRAND HALL',light,cx,3.033,20.263,.257,0,.94,.115)
   for(let i=-3;i<=3;i++)box(bronze,cx+i*.96,4.22,20.143,.04,1.825,.094)
   box(glass,cx,4.22,20.093,5.825,1.79,.021)
 }
 box(panel,-7.06,2.6,13.665,6.88,5.2,.245)
 for(const x of [-8.56,-5.56]){
   box(bronze,x,1.37,13.83,2.014,2.69,.224)
   for(const d of [-1,1]){
     box(brass,x+d*.934,1.37,13.981,.105,2.684,.153)
     box(nick,x+d*.423,1.316,13.953,.835,2.51,.044)
   }
   box(brass,x,2.675,13.974,1.97,.143,.132)
   box(bronze,x,2.974,13.838,.426,.219,.093)
   word('1',light,x,2.976,13.892,.127)
   cyl(light,x,5.143,16.59,.166,.172,.059)
 }
 box(brass,-7.06,1.145,13.84,.14,.37,.116)
 box(light,-7.06,1.152,13.919,.057,.057,.028)
 const rise=(landing-.064)/32,step=.287,topZ=8.28,mid=1.18
 // The upper landing meets the tiled gallery at x=4.8.
 box(stone,4.8,landing-.105,(topZ+6.895)/2,2.86,.21,topZ-6.895)
 const half=.064+rise*16
 box(stone,4.8,half-.101,topZ+step*16+mid/2,2.84,.202,mid)
 for(let run=0;run<2;run++){
   const z=topZ+run*(step*16+mid),y=landing-run*rise*16
   for(let j=0;j<16;j++){
     const a=z+step*(j+.5),b=y-j*rise
     box(stone,4.8,b-.124,a,2.82,.248,step+.002)
     box(brass,4.8,b+.0005,a+.12,2.806,.0018,.024)
     box(panel,4.8,b-.034,a+.159,2.827,.064,.032)
   }
   for(const x of [3.86,6.048]){
     beam(brass,x,y+1,z,x,y+1-16*rise,z+step*16,.057)
     for(let k=0;k<16;k++)box(bronze,x,y+.487-k*rise,z+(k+.15)*step,.031,.979,.031)
   }
 }
 for(const x of [3.86,6.048]){
   beam(brass,x,half+1,topZ+step*16,x,half+1,topZ+step*16+mid,.057)
   for(let k=1;k<=4;k++)box(bronze,x,half+.483,topZ+step*16+mid*k/5,.03,.966,.03)
 }
 for(const x of [3.318,6.306])box(panel,x,7.564,12.724,.176,5.162,11.831)
 box(panel,8.437,2.595,12.28,4.1,5.19,5.64)
 for(const x of [3.86,6.048]){
   for(const y of [1.021,1.021+16*rise]){
     const z=y>3?topZ+step*16:topZ+32*step+mid
     cyl(brass,x,y-.428,z,.041,.064,1.035)
   }
 }
 for(const x of [-10.296,-3.826]){
   box(bronze,x,.178,16.97,.062,.232,6.32)
   box(brass,x,.297,16.97,.064,.021,6.32)
 }
 for(const z of [10.01,13.42,16.76]){
   box(bronze,4.8,10.046,z,2.45,.106,.136)
   box(light,4.8,9.986,z,2.34,.023,.123)
 }
 for(const x of [-9.81,-7.06,-4.31]){
   box(bronze,x,3.56,13.82,.035,3.012,.044)
   box(brass,x,3.56,13.843,.014,3.012,.014)
 }
 box(bronze,7.057,3.628,15.134,1.21,.995,.087)
 word('SHACK15',light,7.057,3.787,15.19,.149)
 word('LEVEL 2',light,7.057,3.512,15.19,.119)
}
