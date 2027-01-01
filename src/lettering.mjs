// Nine-unit cap height. Each pen stroke becomes a small strip of raised type.
const faces={
 A:'00293960 1353', B:'00095968655404 5463615000', C:'6859190801105061',
 D:'0009395867614000', E:'69090060 0454', F:'000969 0454', G:'68591908011050616434',
 H:'0009 0464 6069', I:'1969 3930 1050', J:'09696150100103', K:'0900 6903 2460', L:'090060',
 M:'0009346960', N:'00096069', O:'195968615010010819', P:'00095968655404',
 Q:'195968625110010819 3260', R:'00095968655404 3460', S:'685919080615556461501001',
 T:'0969 3930', U:'090110506169', V:'093069', W:'0910335069', X:'0960 0069', Y:'093469 3430',
 Z:'09690060', 0:'195968615010010819',1:'173930 1050',2:'07195968660060',
 3:'08195968665535 556461501001',4:'50590363',5:'69090545556361501001',
 6:'685929080110506164551504',7:'096920',8:'1454646150100104140508195968655414',
 9:'0150616859190806155566',':':'3635 3231','.':'3031','/':'0069','-':'0454',
 '&':'605107091958560201204061','+':'0464 3731',"'":'3937'
}
export function type(box,label,m,x,y,z,h,yaw=0,spacing=.86,bold=.119){
 const c=Math.cos(yaw),s=Math.sin(yaw),u=h/9
 label=String(label).toUpperCase()
 for(let i=0;i<label.length;i++){
   const glyph=faces[label[i]]
   if(!glyph)continue
   const base=(i-(label.length-1)/2)*spacing*h
   for(const stroke of glyph.split(' ')){
     for(let j=2;j<stroke.length;j+=2){
       const a=+stroke[j-2],b=+stroke[j-1],d=+stroke[j],e=+stroke[j+1]
       const w=base+u*((a+d)/2-3),v=u*((b+e)/2-4.5)
       box(m,x+c*w,y+v,z-s*w,Math.hypot(a-d,b-e)*u+bold*h*.72,bold*h,h*.055,0,yaw,Math.atan2(e-b,d-a))
     }
   }
 }
}
