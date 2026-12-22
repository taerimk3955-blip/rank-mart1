/* RANK MART / DOT ARCADE
   Authored from integer-grid geometry. All imagery is original, no raster
   illustration or generated textures. Native scene 432×288; icons 24×24. */
const Art=(()=>{
const P={roof:"#ce8fa4",roofDark:"#995f7d",roofLight:"#f5c1cf",berry:"#a35575",petal:"#f8dfe5",pinkpaper:"#fff4ef",ink:"#484b53",dark:"#394b4a",shadow:"#7b7775",cream:"#f9efd9",white:"#fff9eb",sand:"#e2c9aa",stone:"#c2ac91",gold:"#d6a563",glint:"#f7df9b",teal:"#548e85",deep:"#376f69",mint:"#98c3ad",pale:"#c9e0c6",sky:"#c9e3df",sky2:"#b6d8cc",blue:"#94b9c4",glass:"#dcece7",rose:"#c97682",pink:"#e7a8ac",blush:"#f7d4cb",plum:"#8a657b",lilac:"#b5a8d0",leaf:"#7da278",pine:"#5e8a72",lime:"#acc492",wood:"#ac846d",brown:"#8e6c60",brown2:"#725b55",denim:"#8599ba",smoke:"#b3aaa4"};
const palette={perfume:"#d9929a",dessert:"#e8be86",fashion:"#b2a0cf",stationery:"#9fc7b4",living:"#d1b694",beauty:"#dba4b9"};
const color=k=>P[k]||k;
function R(c,x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=color(k);c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function B(c,x,y,w,h,k,edge="ink"){R(c,x,y,w,h,edge);R(c,x+1,y+1,w-2,h-2,k)}
function bevel(c,x,y,w,h,k,hi="white",lo="shadow",edge="ink"){B(c,x,y,w,h,k,edge);R(c,x+1,y+1,w-2,1,hi);R(c,x+1,y+2,1,h-3,hi);R(c,x+2,y+h-2,w-3,1,lo);R(c,x+w-2,y+2,1,h-4,lo)}
function cluster(c,x,y,rows,k){rows.forEach((r,j)=>R(c,x+r[0],y+j,r[1],1,k))}
function ell(c,x,y,w,h,k){for(let j=0;j<h;j++){let q=Math.abs((j-(h-1)/2)/((h+1)/2));let dx=Math.round((1-Math.sqrt(1-q*q))*w/2);R(c,x+dx,y+j,w-2*dx,1,k)}}
function staircase(c,x,y,points,k){points.forEach(([a,b,w,h])=>R(c,x+a,y+b,w,h,k))}
function cross(c,x,y,k="white"){R(c,x+1,y,1,3,k);R(c,x,y+1,3,1,k)}
const chars={
A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01111","10000","10000","10000","10000","10000","01111"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],F:["11111","10000","10000","11110","10000","10000","10000"],G:["01111","10000","10000","10111","10001","10001","01111"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["111","010","010","010","010","010","111"],J:["00111","00010","00010","00010","10010","10010","01100"],K:["10001","10010","10100","11000","10100","10010","10001"],L:["10000","10000","10000","10000","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],Q:["01110","10001","10001","10001","10101","10010","01101"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],V:["10001","10001","10001","10001","10001","01010","00100"],W:["10001","10001","10001","10101","10101","11011","10001"],X:["10001","10001","01010","00100","01010","10001","10001"],Y:["10001","10001","01010","00100","00100","00100","00100"],Z:["11111","00001","00010","00100","01000","10000","11111"],"0":["01110","10001","10011","10101","11001","10001","01110"],"1":["010","110","010","010","010","010","111"],"2":["01110","10001","00001","00110","01000","10000","11111"],"3":["11110","00001","00001","01110","00001","00001","11110"],".":["0","0","0","0","0","0","1"]," ":["00","00","00","00","00","00","00"]};
function textWidth(t,s=1){return [...t].reduce((a,k)=>a+((chars[k]||chars[" "])[0].length+1)*s,0)-s}
function pixtext(c,t,x,y,k="ink",s=1){for(const ch of t){const v=chars[ch]||chars[" "];v.forEach((r,j)=>[...r].forEach((q,i)=>q==="1"&&R(c,x+i*s,y+j*s,s,s,k)));x+=(v[0].length+1)*s}}
function label(c,t,x,y,k="ink",s=1){pixtext(c,t,Math.round(x-textWidth(t,s)/2),y,k,s)}
// Align pixel text to the geometric center of its actual visible label plate.
function labelBox(c,t,x,y,w,h,k="ink",s=1){pixtext(c,t,x+Math.floor((w-textWidth(t,s))/2),y+Math.floor((h-7*s)/2),k,s)}
function logo(canvas){const c=canvas.getContext("2d");c.clearRect(0,0,144,32);
 // A shopping bag with rising graph built into the negative space.
 R(c,7,3,14,2,"berry");R(c,5,5,3,8,"berry");R(c,20,5,3,8,"berry");
 R(c,2,11,25,17,"berry");R(c,3,28,23,2,"berry");R(c,4,12,21,15,"roofLight");
 R(c,7,20,4,5,"berry");R(c,13,17,4,8,"berry");R(c,19,14,4,11,"berry");R(c,4,12,21,1,"white");R(c,24,13,1,13,"roofDark");
 pixtext(c,"RANK",34,5,"berry",2);pixtext(c,"MART",82,5,"berry",2);
 R(c,34,22,94,2,"rose");R(c,34,25,58,2,"roofLight");cross(c,135,8,"rose");
}
function bottle(c,x,y,k="pink",variant=0){const sh=variant%2? "plum":"rose";R(c,x+3,y,4,3,"brown2");R(c,x+2,y+1,6,2,"gold");R(c,x+3,y+2,4,3,"gold");R(c,x+1,y+5,8,9,"ink");R(c,x+2,y+4,6,11,"ink");R(c,x+2,y+6,6,7,k);R(c,x+3,y+5,4,9,k);R(c,x+2,y+6,1,7,"white");R(c,x+7,y+7,1,6,sh);R(c,x+3,y+8,4,4,"cream");R(c,x+4,y+9,2,2,sh)}
function cake(c,x,y,k="pink"){R(c,x,y+9,14,2,"brown2");R(c,x+1,y+8,12,2,"white");B(c,x+2,y+2,10,7,k,"brown2");R(c,x+3,y+2,8,2,"white");R(c,x+3,y+6,8,1,"gold");R(c,x+4,y+1,6,2,"cream");R(c,x+6,y,3,2,"rose");R(c,x+7,y-1,1,1,"leaf")}
function dress(c,x,y,k="lilac"){cluster(c,x,y,[[3,3],[2,5],[1,7],[0,9],[1,7],[2,5],[2,5],[1,7],[0,9],[-1,11],[-2,13],[-2,13],[-1,11]],"ink");cluster(c,x,y+1,[[3,3],[2,5],[1,7],[2,5],[3,3],[3,3],[2,5],[1,7],[0,9],[-1,11],[-1,11]],k);R(c,x+2,y+5,5,2,"cream");R(c,x+4,y+7,1,5,"plum");R(c,x+1,y+11,2,1,"white");R(c,x+7,y+10,2,2,"white")}
function notebook(c,x,y,k="mint"){B(c,x,y,9,13,k,"ink");R(c,x+1,y+1,2,11,"deep");R(c,x+3,y+2,5,1,"white");R(c,x+4,y+4,3,3,"cream");R(c,x+4,y+5,1,1,"rose");R(c,x+3,y+11,5,1,"white")}
function sofa(c,x,y,k="pink"){B(c,x+3,y,19,12,k);B(c,x+1,y+7,23,9,k);B(c,x,y+5,5,11,k);B(c,x+20,y+5,5,11,k);R(c,x+6,y+2,6,5,"blush");R(c,x+13,y+2,7,5,"blush");R(c,x+5,y+9,15,3,"white");R(c,x+5,y+12,15,3,"rose");R(c,x+3,y+16,3,3,"brown2");R(c,x+19,y+16,3,3,"brown2")}
function planter(c,x,y,k="leaf"){R(c,x+6,y+1,1,13,"pine");R(c,x+1,y+5,6,4,"pine");R(c,x+2,y+3,5,4,k);R(c,x+7,y+1,5,7,k);R(c,x+8,y+3,4,4,"pine");R(c,x+4,y,4,4,"lime");R(c,x+2,y+11,11,3,"brown2");R(c,x+3,y+12,9,2,"sand");B(c,x+4,y+14,7,5,"wood","brown2");R(c,x+5,y+15,2,3,"sand")}
function blossom(c,x,y,k="rose"){R(c,x+2,y,3,7,k);R(c,x,y+2,7,3,k);R(c,x+2,y+2,3,3,"glint")}
function flowers(c,x,y){R(c,x+9,y+5,1,15,"pine");R(c,x+6,y+12,4,3,"leaf");R(c,x+10,y+10,5,3,"pine");blossom(c,x+6,y,"rose");blossom(c,x+1,y+5,"pink");blossom(c,x+11,y+3,"blush");B(c,x+5,y+16,10,7,"wood","brown2");R(c,x+6,y+17,3,5,"sand")}
function bag(c,x,y){R(c,x+6,y+1,8,2,"ink");R(c,x+5,y+3,2,6,"ink");R(c,x+13,y+3,2,6,"ink");B(c,x+2,y+7,16,15,"mint");R(c,x+3,y+8,2,13,"pale");R(c,x+15,y+8,2,12,"teal");R(c,x+6,y+15,2,4,"deep");R(c,x+9,y+12,2,7,"deep");R(c,x+12,y+10,2,9,"deep")}
function iconNative(c,kind){
 switch(kind){case"perfume":bottle(c,7,4,"pink");R(c,9,2,6,3,"gold");cross(c,18,6,"gold");break;
 case"dessert":cake(c,5,8,"pink");R(c,5,18,14,2,"wood");cross(c,19,4,"gold");break;
 case"fashion":dress(c,8,4);R(c,5,18,14,1,"cream");break;
 case"stationery":case"book":notebook(c,4,5);notebook(c,11,7,"lilac");R(c,19,3,2,16,"gold");break;
 case"living":case"decor":sofa(c,0,3);break;
 case"beauty":bottle(c,3,6,"lilac",1);B(c,14,11,6,10,"rose");R(c,15,4,4,8,"plum");R(c,15,4,3,3,"pink");R(c,15,14,4,2,"gold");break;
 case"flowers":flowers(c,3,0);break;
 case"fountain":B(c,2,15,20,7,"blue");R(c,4,16,16,3,"glass");R(c,10,5,4,12,"teal");R(c,9,3,6,2,"blue");R(c,6,6,3,2,"blue");R(c,4,8,3,6,"glass");R(c,15,6,3,2,"blue");R(c,17,8,3,6,"glass");cross(c,12,1,"white");break;
 case"banner":R(c,4,3,16,2,"brown2");B(c,6,5,12,16,"rose");R(c,7,6,10,1,"pink");R(c,8,19,8,3,"rose");R(c,10,21,4,2,"ink");cross(c,10,10,"glint");break;
 case"mall":B(c,3,8,18,14,"sand");R(c,2,6,20,3,"deep");R(c,5,3,14,3,"mint");R(c,4,5,16,2,"teal");for(let i=0;i<3;i++){B(c,5+i*5,11,4,5,"blue");R(c,6+i*5,12,1,3,"glass")}B(c,9,17,6,5,"deep");R(c,10,18,4,3,"mint");break;
 case"trend":B(c,3,3,18,18,"cream");R(c,6,6,1,11,"brown");R(c,6,17,12,1,"brown");R(c,8,13,2,4,"mint");R(c,12,10,2,7,"rose");R(c,16,6,2,11,"teal");break;
 case"report":B(c,5,2,14,20,"cream");R(c,7,5,10,2,"teal");for(let j=0;j<3;j++){R(c,7,10+3*j,6,1,"brown");R(c,15,10+3*j,2,1,"rose")}break;
 case"bag":default:bag(c,2,0)
 }}
// Each fictional label has a unique small product composition, not a hue-swapped generic picture.
function brandNative(c,id){
 ell(c,3,26,26,4,"#c3aeaa");
 switch(id){
 case "fleur":
   R(c,10,3,10,4,"brown2");R(c,11,3,8,3,"gold");R(c,12,7,6,4,"gold");
   cluster(c,6,10,[[4,12],[2,16],[1,18],[0,20],[0,20],[0,20],[0,20],[0,20],[0,20],[0,20],[0,20],[0,20],[1,18],[2,16],[4,12]],"ink");
   R(c,7,14,18,10,"pink");R(c,9,12,14,13,"pink");R(c,8,14,2,9,"blush");R(c,22,15,2,9,"rose");B(c,11,15,10,8,"cream","rose");blossom(c,12,15,"rose");cross(c,26,5,"gold");break;
 case "muguet":
   R(c,12,2,8,4,"gold");R(c,13,6,6,5,"brown2");
   cluster(c,10,9,[[3,6],[2,8],[1,10],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[0,12],[1,10]],"ink");
   R(c,11,12,10,12,"mint");R(c,12,11,8,14,"mint");R(c,12,13,2,10,"pale");R(c,19,14,1,9,"teal");B(c,13,16,6,6,"cream","teal");R(c,6,10,1,13,"pine");R(c,4,13,3,3,"leaf");R(c,3,9,5,3,"cream");R(c,4,12,3,2,"white");R(c,7,18,2,4,"pine");break;
 case "rose":
   ell(c,3,23,26,4,"brown2");ell(c,4,23,24,2,"white");B(c,7,11,18,12,"pink","brown2");R(c,8,12,16,3,"cream");R(c,8,17,16,2,"white");R(c,8,21,16,1,"gold");R(c,9,8,14,4,"cream");
   for(let x of [10,16,22]){R(c,x-1,6,4,4,"rose");R(c,x,5,2,1,"leaf");R(c,x,7,1,1,"blush")}break;
 case "creme":
   ell(c,3,21,26,6,"brown2");ell(c,4,21,24,4,"cream");
   cluster(c,5,11,[[4,15],[2,19],[0,23],[0,24],[0,24],[0,24],[1,22],[3,18],[5,14]],"brown2");
   cluster(c,6,12,[[4,13],[2,17],[0,21],[0,22],[1,20],[3,16],[5,12]],"gold");
   R(c,9,14,3,5,"sand");R(c,15,12,3,8,"glint");R(c,22,13,3,5,"sand");R(c,15,5,4,2,"cream");R(c,19,7,2,3,"cream");break;
 case "lilas":
   R(c,15,3,2,4,"brown2");R(c,13,2,6,2,"brown2");
   cluster(c,6,6,[[5,3],[4,5],[2,9],[3,7],[4,5],[5,3],[5,3],[4,5],[3,7],[2,9],[1,11],[0,13],[0,13]],"ink");
   dress(c,13,6,"lilac");R(c,9,20,14,3,"plum");R(c,10,20,12,2,"lilac");R(c,13,13,5,2,"cream");R(c,5,7,3,2,"pink");R(c,23,6,4,3,"pink");cross(c,25,13,"gold");break;
 case "moon":
   ell(c,7,6,19,19,"brown2");ell(c,8,7,17,17,"gold");ell(c,15,6,12,13,"#e6dced");R(c,19,6,5,2,"cream");cross(c,23,15,"gold");cross(c,5,4,"gold");R(c,11,23,11,3,"plum");R(c,8,21,5,6,"lilac");R(c,21,21,5,6,"lilac");R(c,14,24,5,4,"pink");break;
 case "milky":
   notebook(c,5,8,"mint");notebook(c,14,10,"lilac");R(c,24,6,3,18,"gold");R(c,25,4,1,3,"brown2");R(c,7,23,15,3,"cream");R(c,9,23,2,2,"rose");cross(c,20,5,"gold");break;
 case "petal":
   B(c,4,8,15,20,"blush","plum");R(c,5,9,13,18,"cream");R(c,7,10,9,3,"pink");blossom(c,8,14,"rose");B(c,12,16,17,11,"pink","plum");
   for(let j=0;j<7;j++){R(c,13+j,17+j,1,1,"plum");R(c,27-j,17+j,1,1,"plum")}blossom(c,18,19,"rose");break;
 case "maison":
   sofa(c,3,8,"pink");B(c,10,10,7,7,"cream","rose");R(c,11,11,5,4,"blush");R(c,16,15,7,4,"white");break;
 case "ciel":
   B(c,5,9,14,14,"mint","deep");R(c,6,10,12,10,"pale");R(c,2,12,5,3,"teal");R(c,2,13,2,6,"teal");R(c,19,12,5,2,"deep");R(c,22,14,2,5,"deep");R(c,19,19,4,2,"deep");R(c,8,5,8,4,"gold");R(c,10,3,4,3,"deep");B(c,20,19,8,7,"cream","deep");R(c,28,20,2,4,"teal");R(c,18,26,12,2,"wood");cross(c,10,14,"gold");break;
 case "cherie":
   ell(c,4,8,16,17,"plum");ell(c,5,9,14,15,"rose");ell(c,7,11,10,11,"blush");R(c,9,13,6,2,"pink");R(c,12,10,2,1,"white");B(c,21,13,6,13,"pink","plum");R(c,22,7,4,6,"rose");R(c,23,5,3,3,"rose");R(c,22,15,4,2,"gold");break;
 case "bonbon":
   B(c,4,10,20,16,"lilac","plum");R(c,6,12,16,5,"glass");R(c,7,12,5,1,"white");R(c,6,19,16,5,"cream");for(let j=0;j<4;j++){R(c,7+j*4,20,3,3,["rose","pink","gold","mint"][j])}R(c,25,9,3,15,"gold");R(c,24,5,5,6,"plum");R(c,25,5,3,3,"rose");break;
 default:iconNative(c,id)
 }
}
const cache={};
function sprite(kind){if(!cache[kind]){let t=document.createElement("canvas");t.width=t.height=kind.startsWith("brand:")?32:24;if(kind.startsWith("brand:"))brandNative(t.getContext("2d"),kind.slice(6));else iconNative(t.getContext("2d"),kind);cache[kind]=t}return cache[kind]}
function icon(canvas,kind){if(!canvas)return;let c=canvas.getContext("2d");c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=false;c.drawImage(sprite(kind),0,0,canvas.width,canvas.height)}
function mascot(canvas,portrait=false){
 const t=document.createElement("canvas");t.width=48;t.height=56;let c=t.getContext("2d");
 // Rosy: a new original sprite, shaded with flat clusters at native 48×56.
 ell(c,6,48,36,7,"#d8cbbb");R(c,11,39,26,12,"ink");R(c,12,40,24,10,"berry");R(c,9,43,6,7,"ink");R(c,10,44,5,5,"roofDark");R(c,33,43,6,7,"ink");R(c,34,44,4,5,"roofDark");
 R(c,14,40,5,7,"roofLight");R(c,29,40,5,7,"roofLight");R(c,19,40,10,8,"cream");R(c,21,43,6,3,"rose");R(c,23,46,2,4,"rose");R(c,12,50,8,3,"brown2");R(c,28,50,8,3,"brown2");
 // bob, face and bangs
 ell(c,6,9,36,32,"brown2");ell(c,7,10,34,30,"#c99b69");R(c,10,14,28,22,"sand");R(c,8,22,6,14,"#c99b69");R(c,34,22,6,15,"#c99b69");R(c,10,29,5,8,"#e9c389");R(c,34,29,5,8,"#e9c389");
 ell(c,12,16,24,24,"brown2");ell(c,13,16,22,23,"#f6d7b2");R(c,14,28,20,8,"#f6d7b2");R(c,17,36,14,3,"#ecc4a5");
 cluster(c,10,15,[[5,21],[3,25],[1,28],[1,28],[1,27],[2,25],[3,20],[5,15],[5,6]],"#e7c08a");R(c,15,18,9,3,"#f5d99b");R(c,23,18,11,4,"#f5d99b");R(c,27,23,7,3,"#c99b69");
 R(c,16,27,4,6,"ink");R(c,28,27,4,6,"ink");R(c,17,29,2,3,"wood");R(c,29,29,2,3,"wood");R(c,17,27,2,2,"white");R(c,29,27,2,2,"white");R(c,15,34,5,2,"pink");R(c,28,34,5,2,"pink");R(c,23,35,2,1,"rose");R(c,22,36,4,1,"rose");
 // Tilted shop bonnet / hair clip
 cluster(c,7,5,[[7,23],[4,29],[2,32],[1,33],[0,33],[0,33],[0,32],[1,31],[3,26]],"ink");
 cluster(c,8,6,[[7,21],[4,27],[2,29],[1,31],[1,31],[2,29],[4,25]],"berry");R(c,13,8,20,2,"roofDark");R(c,11,12,24,2,"roofLight");R(c,30,12,8,2,"rose");blossom(c,31,9,"pink");
 let dest=canvas.getContext("2d");dest.clearRect(0,0,canvas.width,canvas.height);dest.imageSmoothingEnabled=false;
 if(portrait)dest.drawImage(t,4,4,40,40,0,0,canvas.width,canvas.height);
 else dest.drawImage(t,0,0,48,56,0,0,canvas.width,canvas.height);
}
function person(c,x,y,i,time=0){x=Math.round(x);y=Math.round(y);let outfit=["rose","teal","lilac","gold","denim","pink"][i%6],hair=["brown2","wood","plum","#b78d61"][i%4];let s=Math.floor(time/180)%2;
 ell(c,x,y+18,15,4,"#b4a79b");R(c,x+4,y+15,3,4+s,"ink");R(c,x+9,y+15,3,5-s,"ink");R(c,x+2,y+10,12,7,"ink");R(c,x+3,y+11,10,5,outfit);R(c,x+1,y+12,3,4,"#edc9a0");R(c,x+12,y+12,3,4,"#edc9a0");R(c,x+6,y+11,4,2,"cream");
 ell(c,x+1,y,14,12,"ink");ell(c,x+2,y+1,12,10,"#f3d3ad");R(c,x+3,y+1,10,4,hair);R(c,x+2,y+4,2,4,hair);R(c,x+12,y+3,2,5,hair);R(c,x+5,y+6,1,2,"ink");R(c,x+10,y+6,1,2,"ink");R(c,x+7,y+9,2,1,"rose");if(i%4===0){B(c,x+2,y-3,12,4,"teal");R(c,x+1,y+1,14,2,"deep")}if(i%3===0){B(c,x+13,y+13,4,6,"cream");R(c,x+14,y+11,2,2,"brown2")}
}
function cloud(c,x,y){R(c,x,y+8,43,7,"#b2d1c9");R(c,x+3,y+5,37,8,"white");R(c,x+9,y+1,14,10,"white");R(c,x+16,y,13,11,"white");R(c,x+28,y+4,9,8,"white");R(c,x+5,y+12,33,2,"glass")}
function tree(c,x,y,pink=false){R(c,x+13,y+23,5,28,"brown");R(c,x+14,y+26,2,24,"wood");let dk=pink?"rose":"pine",md=pink?"pink":"leaf",lt=pink?"blush":"lime";
 ell(c,x,y+7,31,28,dk);ell(c,x+4,y+1,23,29,dk);ell(c,x+2,y+6,27,21,md);ell(c,x+5,y+3,19,19,md);ell(c,x+4,y+8,14,10,lt);ell(c,x+13,y+4,10,9,lt);R(c,x+18,y+20,9,5,md);R(c,x+7,y+25,11,3,md);if(pink){cross(c,x+6,y+6,"cream");cross(c,x+19,y+12,"cream");cross(c,x+10,y+21,"blush")}}
function awning(c,x,y,w,k="rose"){R(c,x,y,w,2,"ink");for(let i=0;i<w;i+=8){R(c,x+i,y+2,Math.min(8,w-i),7,i%16===0?k:"cream");R(c,x+i,y+9,Math.min(7,w-i),2,i%16===0?"plum":"sand")}R(c,x,y+11,w,1,"brown2")}
function window(c,x,y,w,h){B(c,x,y,w,h,"blue","brown2");R(c,x+2,y+2,w-4,h-4,"blue");R(c,x+2,y+2,4,h-4,"glass");R(c,x+2,y+3,w-4,1,"glass");R(c,x+Math.floor(w/2),y+1,1,h-2,"cream");R(c,x+1,y+Math.floor(h/2),w-2,1,"cream");R(c,x-2,y+h,w+4,2,"brown2");R(c,x-1,y+h,w+2,1,"sand")}
function column(c,x,y,h){R(c,x,y,7,h,"brown2");R(c,x+1,y,5,h,"sand");R(c,x+1,y,2,h,"cream");R(c,x+5,y,1,h,"stone");R(c,x-2,y,11,3,"brown2");R(c,x-1,y,9,2,"cream");R(c,x-2,y+h-3,11,3,"brown2");R(c,x-1,y+h-3,9,1,"cream")}
function counter(c,x,y,w,k){B(c,x,y,w,12,k,"brown2");R(c,x+1,y+1,w-2,2,"cream");R(c,x+3,y+6,w-6,4,k);R(c,x+2,y+10,w-4,1,"shadow");for(let i=5;i<w-4;i+=13){R(c,x+i,y+5,8,4,"white");R(c,x+i,y+8,8,1,"sand")}}
function shelf(c,x,y,w,h){B(c,x,y,w,h,"sand","brown2");R(c,x+2,y+2,w-4,h-4,"wood");R(c,x+2,y+2,1,h-4,"cream");R(c,x+2,y+11,w-4,2,"brown2");R(c,x+2,y+12,w-4,1,"sand");R(c,x+2,y+h-3,w-4,1,"cream")}
function lamps(c,x,y,k){for(const a of [x+19,x+62,x+108]){R(c,a,y,1,5,"brown");R(c,a-3,y+5,7,3,"gold");R(c,a-2,y+6,5,1,"glint");R(c,a-2,y+8,5,1,k)}}
function room(i){return {x:i%2?221:78,y:68+(2-Math.floor(i/2))*55,w:124,h:50}}
const a={perfume:["#f3d9cf","#edc2be","rose","pink"],dessert:["#f4e4c5","#e9c79f","gold","cream"],fashion:["#e6dced","#d2c5dc","plum","lilac"],stationery:["#dbe6ce","#c7d3ba","teal","mint"],living:["#eadcc6","#dfc6a4","wood","sand"],beauty:["#f0d6e4","#dfb9c9","plum","pink"]};
function renderRoom(c,i,state,time){let {x,y,w,h}=room(i),s=state.slots[i],locked=Math.floor(i/2)>=state.floors,k=locked?"locked":s?s.cat:"empty",
 cols=a[k]||["#e1dfcf","#d5cfbd","stone","sand"];
 B(c,x,y,w,h,"brown2");R(c,x+1,y+1,w-2,h-2,cols[0]);
 R(c,x+2,y+2,w-4,3,cols[1]);R(c,x+2,y+5,w-4,1,"white");
 R(c,x+1,y+35,w-2,14,cols[1]);for(let j=0;j<w-3;j+=15){R(c,x+2+j,y+36,1,11,"sand");R(c,x+3+j,y+36,14,1,"white")}
 if(locked){R(c,x+2,y+2,w-4,h-5,"#c2beb0");R(c,x+5,y+5,w-10,39,"#b1afa4");for(let j=0;j<8;j++){R(c,x+6,y+6+j*5,w-12,1,"#858c85");R(c,x+6,y+7+j*5,w-12,1,"#d8d5c8")}B(c,x+47,y+13,30,21,"cream","shadow");R(c,x+57,y+14,10,2,"shadow");R(c,x+55,y+16,2,7,"shadow");R(c,x+67,y+16,2,7,"shadow");B(c,x+54,y+22,16,9,"gold","brown2");R(c,x+61,y+24,2,4,"brown2");return}
 lamps(c,x,y+7,cols[2]);R(c,x+7,y+7,4,20,cols[1]);R(c,x+w-12,y+7,4,20,cols[1]);
 if(!s){window(c,x+45,y+12,34,23);planter(c,x+11,y+23);planter(c,x+99,y+23);R(c,x+21,y+39,82,2,"stone");return}
 const displayCount=Math.min(4,Math.ceil(s.stock/5));
 if(k==="perfume"||k==="beauty"){
  shelf(c,x+7,y+12,46,24);shelf(c,x+71,y+12,43,24);
  for(let j=0;j<displayCount;j++){bottle(c,x+10+j*10,y+14,["pink","mint","lilac","gold"][j],j%2);bottle(c,x+74+j*9,y+14,["lilac","blush","gold","mint"][j],j%2)}
  counter(c,x+45,y+32,42,cols[2]);if(s.stock>0)bottle(c,x+49,y+20,"pink");if(s.stock>5)bottle(c,x+62,y+20,"mint");R(c,x+77,y+29,6,4,"deep");R(c,x+78,y+30,4,2,"glass");
 }else if(k==="dessert"){
  B(c,x+7,y+14,45,21,"sand","brown2");R(c,x+9,y+16,41,12,"glass");R(c,x+9,y+27,41,1,"blue");for(let j=0;j<Math.min(displayCount,3);j++)cake(c,x+9+j*13,y+17,j%2?"gold":"pink");
  counter(c,x+8,y+34,46,"wood");window(c,x+74,y+13,34,23);awning(c,x+68,y+6,47,"rose");counter(c,x+69,y+34,43,"gold");if(s.stock)cake(c,x+84,y+25);
 }else if(k==="fashion"){
  window(c,x+7,y+12,26,25);R(c,x+40,y+14,65,2,"brown2");R(c,x+40,y+16,2,24,"wood");R(c,x+103,y+16,2,24,"wood");
  for(let j=0;j<displayCount;j++){R(c,x+47+j*15,y+15,1,4,"wood");dress(c,x+46+j*15,y+19,["lilac","pink","mint","gold"][j])}
  counter(c,x+8,y+35,25,"plum");R(c,x+18,y+29,7,6,"cream");R(c,x+20,y+30,3,4,"rose");
 }else if(k==="stationery"){
  shelf(c,x+7,y+12,60,24);for(let j=0;j<Math.min(6,Math.ceil(s.stock/4));j++)notebook(c,x+10+j*9,y+15,["mint","pink","lilac","gold"][j%4]);counter(c,x+75,y+33,37,"teal");for(let j=0;j<Math.min(displayCount,3);j++)notebook(c,x+77+j*10,y+21,["gold","mint","lilac"][j]);planter(c,x+61,y+24);
 }else{
  window(c,x+9,y+12,26,26);sofa(c,x+42,y+23,"pink");planter(c,x+99,y+23);B(c,x+77,y+31,21,6,"wood","brown2");R(c,x+79,y+37,2,5,"brown2");R(c,x+94,y+37,2,5,"brown2");R(c,x+81,y+28,10,3,"cream");
 }
 if(s.stock===0){R(c,x+3,y+3,5,5,"rose")}
 if(state.running&&s.stock>0){person(c,x+13+((Math.floor(time/66)+i*29)%79),y+23,i+3,time)}
 else person(c,x+101,y+24,i+4,0)
}
function lamp(c,x,y){R(c,x+4,y+7,2,25,"deep");R(c,x+1,y+30,8,3,"deep");B(c,x,y,10,10,"gold","deep");R(c,x+2,y+2,6,5,"glint");R(c,x+3,y+2,2,5,"white");R(c,x-1,y-2,12,3,"deep");R(c,x+3,y-4,4,2,"deep")}
function bench(c,x,y){R(c,x,y,29,3,"brown2");R(c,x+1,y,27,2,"wood");R(c,x,y+4,29,3,"brown2");R(c,x+1,y+4,27,2,"sand");R(c,x+2,y+7,3,6,"brown2");R(c,x+24,y+7,3,6,"brown2")}
function drawMall(canvas,state,time=0){
 let c=canvas.getContext("2d");c.imageSmoothingEnabled=false;R(c,0,0,432,288,"#e9dce6");
 R(c,0,83,432,97,"#dfd8e3");R(c,0,175,432,64,"#c3cdbd");cloud(c,9,21);cloud(c,93,11);cloud(c,333,20);cloud(c,384,49);
 // Quiet town blocks behind the central arcade. Low contrast gives the shop visual priority.
 for(let j=0;j<5;j++){let x=[-11,17,367,392,411][j],yy=[105,136,100,132,115][j],ww=[50,40,36,34,30][j];R(c,x,yy,ww,104,"#98b7ac");R(c,x+2,yy-3,ww-4,3,"#91afa7");R(c,x+3,yy+3,ww-6,104,"#b0c6b4");for(let q=0;q<3;q++)for(let v=0;v<2;v++){R(c,x+6+q*12,yy+10+v*19,7,10,"#93b2b2");R(c,x+7+q*12,yy+11+v*19,2,8,"#cadbd0")}}
 R(c,0,234,432,54,"#cec3ac");R(c,0,237,432,2,"#99a5a0");R(c,0,239,432,2,"#f3e4cd");
 for(let row=0;row<4;row++)for(let j=-1;j<16;j++){let x=j*32+(row%2)*16,y=242+row*12;R(c,x,y,31,11,(j+row)%6===0?"#e9d3c0":"#d8c9b1");R(c,x,y,31,1,"cream");R(c,x,y+1,1,10,"#bba998")}
 // Main building silhouette, cast ground shadow and side towers.
 R(c,48,62,337,175,"#a2a49a");B(c,47,57,337,180,"sand","brown2");R(c,49,59,333,175,"cream");R(c,49,63,5,168,"stone");R(c,378,63,4,168,"stone");
 // Pent roof, tiled solid clusters, cornice and an original enamel sign.
 staircase(c,43,0,[[12,36,322,22],[7,42,332,16],[2,48,342,12],[-2,55,350,7]],"brown2");
 staircase(c,43,0,[[14,37,318,19],[9,43,328,12],[4,49,338,9]],"roof");
 R(c,58,37,318,2,"petal");R(c,54,43,326,2,"roofLight");R(c,48,49,335,2,"roofLight");for(let y of [41,47,53])for(let x=58;x<373;x+=13){R(c,x+(y===47?6:0),y,1,5,"roofDark");R(c,x+1+(y===47?6:0),y,1,4,"roofLight")}
 R(c,40,58,351,4,"brown2");R(c,42,58,347,2,"cream");R(c,44,62,343,3,"stone");R(c,45,63,341,1,"sand");
 // Roof crown and badge.
 B(c,153,22,126,30,"cream","brown2");B(c,157,25,118,23,"roofDark","roof");R(c,159,27,114,1,"roofLight");R(c,159,45,114,1,"roofLight");labelBox(c,"RANK MART",157,25,118,23,"cream",1);cross(c,165,34,"gold");cross(c,264,34,"gold");R(c,208,18,17,4,"brown2");R(c,210,16,13,5,"gold");R(c,214,13,5,3,"gold");
 // Side glass bays and rendered store rooms.
 for(let j=0;j<3;j++){let y=68+j*55;window(c,53,y+4,17,35);R(c,55,y+42,13,2,"stone");for(let q=0;q<3;q++){R(c,55+q*5,y+39,4,3,"pine");R(c,56+q*5,y+38,2,2,j%2?"pink":"gold")}window(c,354,y+5,22,35);
  R(c,347,y+1,31,4,"sand");R(c,349,y+6,27,31,"#bacfbe");for(let n=0;n<7;n++){R(c,350+n*3,y+7+n*4,7,2,"deep");R(c,350+n*3,y+9+n*4,6,1,"cream")}R(c,351,y+5,2,36,"brown2");R(c,375,y+5,2,36,"brown2");
 }
 for(let i=0;i<6;i++)renderRoom(c,i,state,time);
 for(let j=0;j<3;j++){let y=68+j*55;column(c,70,y-1,52);column(c,209,y-1,52);column(c,345,y-1,52);
  for(let q=0;q<3;q++){R(c,56+q*5,y+42,4,2,"rose");R(c,57+q*5,y+41,2,2,"pink")}R(c,48,y+50,336,5,"brown2");R(c,49,y+50,334,2,"cream");R(c,50,y+52,332,1,"sand");for(let k=0;k<27;k++)R(c,56+k*12,y+53,4,1,"stone")}
 // Street-level entry strip, shopfront window and terrace.
 R(c,48,233,336,5,"brown2");R(c,50,233,332,2,"cream");R(c,43,238,346,3,"stone");R(c,45,238,342,1,"cream");
 // Tiny flags and planters animate only when bought.
 if(state.decor?.includes("banner"))for(let x of [72,344]){R(c,x,18,2,19,"brown2");R(c,x+2,19,19,9,"rose");R(c,x+3,20,16,1,"pink");cross(c,x+9,22,"cream")}
 tree(c,7,184,true);tree(c,394,184,false);lamp(c,37,229);lamp(c,385,228);
 bench(c,65,256);bench(c,337,256);
 planter(c,111,236);planter(c,301,236);
 if(state.decor?.includes("flowers")){for(let j=0;j<5;j++){R(c,136+j*31,252,19,7,"wood");R(c,137+j*31,251,17,3,"pine");for(let q=0;q<3;q++)blossom(c,137+j*31+q*5,246,q%2?"pink":"rose")}}
 if(state.decor?.includes("fountain")){ell(c,192,249,48,21,"brown2");ell(c,194,250,44,18,"blue");ell(c,197,252,38,13,"glass");R(c,214,239,4,17,"teal");R(c,210,237,12,2,"blue");R(c,206,240,5,2,"glass");R(c,222,240,5,2,"glass");R(c,205,243,2,9,"white");R(c,226,243,2,9,"white")}
 // A small central doorway links the cutaway and the walkable street.
 arch(c,205,210,21,29,"blue");R(c,214,220,2,16,"sand");R(c,207,232,17,2,"cream");
 streetVisitors(c,state,time,216,239);
}
/* INTERIOR EXPANSION — original pixel-room tiles. Room geometry and interaction
   coordinates are shared with the controller so the avatar walks on the floor. */
function floorTile(c,x,y,w,h,kind="pink"){
 const dark=kind==="pink"?"#dec2c1":"#d0c6b4",light=kind==="pink"?"#f5e1dc":"#efdfcb";
 R(c,x,y,w,h,light);
 for(let j=0;j<Math.ceil(h/14);j++)for(let k=0;k<Math.ceil(w/18);k++){
  let xx=x+k*18,yy=y+j*14,ww=Math.min(18,x+w-xx),hh=Math.min(14,y+h-yy);
  R(c,xx,yy,ww-1,hh-1,(k+j)%2?light:kind==="pink"?"#ecd4cf":"#e6d4bd");
  R(c,xx,yy,ww-1,1,"#fff3e4");R(c,xx+ww-1,yy,1,hh,dark);R(c,xx,yy+hh-1,ww,1,dark);
 }
}
function rug(c,x,y,w,h,main="roofDark",light="petal"){
 R(c,x,y,w,h,"#b68b8a");R(c,x+1,y+1,w-2,h-2,main);R(c,x+4,y+4,w-8,h-8,light);
 R(c,x+6,y+6,w-12,h-12,main);R(c,x+8,y+8,w-16,h-16,light);
 for(let i=9;i<w-8;i+=9){cross(c,x+i,y+5,"cream");cross(c,x+i,y+h-8,"cream")}
 for(let j=12;j<h-10;j+=10){cross(c,x+5,y+j,"cream");cross(c,x+w-8,y+j,"cream")}
}
function wallFrame(c,x,y,w,h,k="pink"){
 B(c,x,y,w,h,"sand","brown2");R(c,x+2,y+2,w-4,h-4,"cream");R(c,x+4,y+4,w-8,h-8,k);R(c,x+4,y+4,w-8,1,"white");
}
function arch(c,x,y,w,h,k="glass",edge="brown2"){
 // Stepped arch silhouette (no Bézier or smoothing).
 R(c,x+6,y,w-12,3,edge);R(c,x+3,y+3,w-6,4,edge);R(c,x,y+7,w,h-7,edge);
 R(c,x+7,y+1,w-14,3,"sand");R(c,x+4,y+4,w-8,4,"sand");R(c,x+2,y+8,w-4,h-10,"sand");
 R(c,x+9,y+4,w-18,3,k);R(c,x+6,y+7,w-12,4,k);R(c,x+4,y+11,w-8,h-15,k);
 R(c,x-2,y+h-3,w+4,3,"brown2");R(c,x-1,y+h-3,w+2,1,"cream");
}
function wallWindow(c,x,y,w,h){
 arch(c,x,y,w,h,"blue");R(c,x+5,y+12,5,h-18,"glass");R(c,x+Math.floor(w/2),y+6,2,h-10,"cream");R(c,x+4,y+22,w-8,2,"cream");
 R(c,x+6,y+12,3,8,"white");R(c,x+8,y+9,3,5,"glass");
}
function ceilingLight(c,x,y){
 R(c,x+8,y,1,8,"brown2");R(c,x+4,y+8,9,2,"gold");R(c,x+1,y+10,15,4,"rose");R(c,x,y+14,17,2,"brown2");R(c,x+3,y+13,11,2,"glint");cross(c,x+6,y+17,"cream");
}
function door(c,x,y,w,h,catKey,s,placeCode){
 const shades=a[catKey]||["#f4ead9","#d8c4be","roofDark","roof"];
 // The portal reads as a boutique storefront in its own right.
 wallFrame(c,x-3,y-4,w+6,h+6,"roofLight");
 arch(c,x+2,y+2,w-4,h-1,s?"blue":"smoke");
 if(s){R(c,x+9,y+14,w-18,h-19,"glass");R(c,x+10,y+15,6,h-20,"white");R(c,x+Math.floor(w/2),y+10,3,h-15,"sand");R(c,x+Math.floor(w/2)-6,y+h-19,3,6,"gold");R(c,x+Math.floor(w/2)+4,y+h-19,3,6,"gold");R(c,x+7,y+h-8,w-14,3,"cream");}
 else{for(let j=0;j<8;j++)R(c,x+8,y+15+j*4,w-16,1,"shadow")}
 B(c,x-4,y-11,w+8,15,shades[2],"brown2");R(c,x-3,y-10,w+6,1,"cream");R(c,x-3,y+2,w+6,1,"sand");labelBox(c,placeCode,x-4,y-11,w+8,15,"white");
 if(s)awning(c,x-5,y+4,w+10,shades[2]);
}
function plantLarge(c,x,y){
 R(c,x+11,y+18,3,18,"pine");ell(c,x+1,y+5,19,20,"pine");ell(c,x+3,y+4,17,16,"leaf");ell(c,x+12,y+0,14,20,"pine");ell(c,x+13,y+2,10,14,"lime");
 R(c,x+9,y+13,6,8,"lime");R(c,x+5,y+27,19,5,"brown2");R(c,x+6,y+28,17,3,"sand");B(c,x+8,y+32,13,14,"wood","brown2");R(c,x+9,y+33,3,11,"sand");R(c,x+12,y+43,8,1,"brown");
}
function lobbyDesk(c,x,y){
 // Information island, ticket terminal and a small bouquet.
 ell(c,x-3,y+20,105,8,"#c9b1a9");
 B(c,x,y,99,24,"roof","brown2");R(c,x+1,y+1,97,7,"cream");R(c,x+2,y+8,95,2,"sand");R(c,x+3,y+13,93,9,"roofLight");
 R(c,x+6,y+15,87,1,"cream");labelBox(c,"INFO",x+3,y+13,93,9,"berry",1);
 B(c,x+12,y-12,17,14,"deep");R(c,x+14,y-10,13,8,"glass");R(c,x+17,y+2,6,2,"brown2");
 flowers(c,x+78,y-20);person(c,x+46,y-21,0,0);
}
function decorateRoom(c,slot,s,stock){
 let k=s?s.cat:"empty",custom=roomTheme(s),theme=custom?[custom.wall,custom.pale,custom.trim,custom.pale]:a[k]||["#e9e1d9","#d9cdc5","roofDark","rose"];
 // The picture wall, crown moulding and built-in back cabinetry are shared furniture tiles.
 for(let j=0;j<8;j++){R(c,31+j*48,19,38,66,theme[0]);R(c,33+j*48,22,1,58,"white");R(c,67+j*48,21,1,60,theme[1]);}
 wallWindow(c,175,24,82,61);R(c,172,86,88,3,"sand");
 for(let j=0;j<3;j++)ceilingLight(c,103+j*108,7);
 if(!s){
  wallFrame(c,46,42,83,43,"cream");labelBox(c,"FOR RENT",46,42,83,43,"roofDark");
  wallFrame(c,302,42,83,43,"cream");R(c,315,55,56,2,"roofLight");labelBox(c,"NEW SHOP",302,42,83,43,"roofDark");
  plantLarge(c,47,102);plantLarge(c,360,102);return;
 }
 function stockItem(x,y,size=31){let tile=sprite("brand:"+s.id);c.imageSmoothingEnabled=false;c.drawImage(tile,x,y,size,size)}
 // Stocked displays visibly empty out as the actual inventory decreases.
 const count=Math.min(4,Math.ceil(stock/5));
 if(k==="perfume"||k==="beauty"){
  for(let i of [0,1]){
   let x=i?290:32;B(c,x,25,108,65,"wood","brown2");R(c,x+4,29,100,57,"#ecd4bd");R(c,x+5,30,98,2,"cream");
   for(let row=0;row<2;row++){let yy=32+row*27;R(c,x+3,yy+23,102,3,"brown2");R(c,x+3,yy+23,102,1,"sand");for(let j=0;j<4;j++){R(c,x+8+j*25,yy+24,18,1,"cream");R(c,x+14+j*25,yy+21,6,1,"brown");if(j<count)bottle(c,x+11+j*25,yy+4,["pink","mint","lilac","gold"][j],j%2);}}
   R(c,x+2,27,3,60,"sand");R(c,x+103,27,3,60,"sand");
  }
  for(let x of [100,265]){ell(c,x-4,175,76,8,"#cdb9ae");B(c,x,144,69,31,theme[2],"brown2");R(c,x+1,145,67,6,"cream");R(c,x+3,152,63,21,theme[3]);R(c,x+6,155,57,1,"white");if(stock){stockItem(x+19,116,32)}}
 }else if(k==="dessert"){
  for(let x of [32,290]){B(c,x,31,108,59,"wood","brown2");R(c,x+4,35,100,50,"sand");R(c,x+5,37,98,22,"glass");R(c,x+5,59,98,2,"brown2");for(let j=0;j<count;j++){cake(c,x+12+j*24,42,j%2?"gold":"pink");cake(c,x+12+j*24,68,j%2?"cream":"blush")}}
  B(c,86,128,129,49,"sand","brown2");R(c,88,130,125,29,"blue");R(c,90,133,121,25,"glass");R(c,90,133,121,2,"white");R(c,89,159,122,2,"brown2");for(let j=0;j<count;j++)cake(c,95+j*28,142,j%2?"gold":"pink");R(c,89,164,123,11,"roofLight");
  ell(c,289,153,58,39,"brown2");ell(c,290,155,56,35,"sand");ell(c,293,155,50,28,"cream");if(stock)stockItem(303,139,32);B(c,279,162,14,18,"rose","brown2");B(c,346,162,14,18,"rose","brown2");
 }else if(k==="fashion"){
  for(let x of [35,288]){B(c,x,25,109,66,"cream","brown2");R(c,x+3,28,102,60,"#e2d5e8");R(c,x+9,39,91,3,"brown2");for(let j=0;j<count;j++){R(c,x+16+j*24,42,1,4,"wood");dress(c,x+17+j*24,46,["lilac","pink","mint","gold"][j])}}
  for(let x of [99,280]){ell(c,x,171,37,8,"#bcab9f");R(c,x+17,135,3,35,"brown2");ell(c,x+5,158,28,9,"sand");if(stock){dress(c,x+14,131,"lilac");stockItem(x+3,110,32)}}
  wallFrame(c,190,100,49,57,"lilac");R(c,195,105,39,47,"blue");R(c,197,107,4,40,"glass");
 }else if(k==="stationery"){
  for(let x of [33,290]){B(c,x,28,108,63,"wood","brown2");R(c,x+3,31,102,57,"sand");for(let row=0;row<2;row++){let yy=34+row*27;R(c,x+3,yy+22,102,3,"brown2");for(let j=0;j<count;j++)notebook(c,x+12+j*24,yy+6,["mint","pink","lilac","gold"][j])}}
  for(let x of [94,265]){B(c,x,143,75,29,"mint","brown2");R(c,x+2,145,71,5,"cream");if(stock)stockItem(x+24,118,32);R(c,x+3,155,69,14,"teal");R(c,x+7,158,61,2,"pale")}
 }else if(k==="living"){
  for(let x of [34,290]){wallFrame(c,x,29,108,61,"sand");window(c,x+9,37,30,39);planter(c,x+69,58);if(stock)stockItem(x+40,40,42)}
  sofa(c,91,131,"pink");sofa(c,294,130,"mint");B(c,170,139,80,40,"wood","brown2");R(c,172,141,76,6,"cream");if(stock)stockItem(194,114,32);R(c,173,169,74,7,"sand");
 }
 // Side checkout. Accessible from the wide walkway and the explicit management button.
 B(c,332,208,63,37,"roofDark","brown2");R(c,334,210,59,8,"cream");R(c,336,222,55,19,"roofLight");R(c,338,225,50,1,"white");B(c,341,199,19,15,"deep");R(c,343,201,15,9,"glass");R(c,356,214,4,3,"brown2");flowers(c,370,188);
 plantLarge(c,31,194);plantLarge(c,366,102);
}
function drawLobby(canvas,state,floor,avatar,time){
 let c=canvas.getContext("2d");c.imageSmoothingEnabled=false;
 R(c,0,0,432,288,"#f4e2e8");R(c,8,9,416,270,"brown2");R(c,10,11,412,266,"cream");
 R(c,18,20,396,93,"petal");R(c,18,20,396,5,"roofLight");R(c,18,25,396,2,"white");
 for(let i=0;i<18;i++)R(c,19+i*22,29,1,83,"#e8cbd0");R(c,18,108,396,5,"roofDark");
 floorTile(c,18,113,396,153,"pink");R(c,18,266,396,3,"brown2");R(c,18,269,396,8,"sand");R(c,18,270,396,1,"cream");
 column(c,20,20,244);column(c,405,20,244);column(c,157,22,91);column(c,268,22,91);
 const i=floor*2;
 door(c,51,50,92,60,state.slots[i]?.cat,state.slots[i],(floor+1)+"F A");
 door(c,289,50,92,60,state.slots[i+1]?.cat,state.slots[i+1],(floor+1)+"F B");
 // Central elevator in fluted arch and directional signage.
 wallFrame(c,171,30,90,81,"roofLight");arch(c,181,43,70,66,"#b5bbb9");R(c,184,57,28,48,"#ced8d4");R(c,216,57,32,48,"#c5cfca");R(c,214,47,2,60,"shadow");B(c,201,34,30,11,"berry");labelBox(c,(floor+1)+"F",201,34,30,11,"cream");R(c,257,78,3,10,"gold");
 for(let x of [34,380]){ceilingLight(c,x,25);plantLarge(c,x,102)}
 rug(c,165,221,102,38,"roofDark","pinkpaper");labelBox(c,"WELCOME",165,221,102,38,"berry");
 lobbyDesk(c,166,147);
 bench(c,70,205);bench(c,332,205);planter(c,114,204);planter(c,308,204);
 wallFrame(c,34,30,28,31,"cream");cross(c,45,41,"rose");wallFrame(c,371,30,27,31,"cream");cross(c,382,41,"rose");
 // Wayfinding set in the tile pattern, left and right aisle.
 for(let q=0;q<4;q++){R(c,102,126+q*9,7,2,"roofDark");R(c,324,126+q*9,7,2,"roofDark")}
 shopVisitors(c,state,time,"lobby",floor);
 if(avatar)player(c,avatar,time);
}
function player(c,avatar,time){
 let x=Math.round(avatar.x),y=Math.round(avatar.y);
 ell(c,x-10,y-2,20,5,"#a68d9b");
 // The newly appointed manager wears a rose blazer and lilac hair bow.
 let step=avatar.moving?Math.floor(time/95)%2:0;
 R(c,x-6,y-9,5,5+step,"brown2");R(c,x+1,y-9,5,6-step,"brown2");
 R(c,x-8,y-19,16,12,"ink");R(c,x-7,y-18,14,10,"berry");R(c,x-6,y-17,3,6,"roofLight");R(c,x+3,y-17,3,6,"roofLight");R(c,x-2,y-18,4,3,"cream");R(c,x-1,y-15,2,5,"gold");
 R(c,x-10,y-17,3,6,"#eac8aa");R(c,x+7,y-17,3,6,"#eac8aa");
 ell(c,x-9,y-34,18,18,"brown2");ell(c,x-8,y-33,16,16,"#895f55");ell(c,x-6,y-30,12,13,"#f6d5b2");R(c,x-7,y-31,5,4,"#b68a74");R(c,x+1,y-31,6,3,"#b68a74");
 if(avatar.dir!=="up"){R(c,x-4,y-25,2,2,"ink");R(c,x+2,y-25,2,2,"ink");R(c,x-5,y-21,3,1,"pink");R(c,x+2,y-21,3,1,"pink");R(c,x-1,y-20,2,1,"berry")}
 else{R(c,x-7,y-28,14,9,"#895f55");R(c,x-5,y-26,10,2,"#aa7968")}
 R(c,x+2,y-35,6,4,"plum");R(c,x+5,y-34,5,4,"lilac");R(c,x+4,y-33,2,2,"cream");
 if(avatar.moving){R(c,x-8,y-1,2,1,"cream");R(c,x+6,y-2,2,1,"cream")}
}
function drawInterior(canvas,state,slot,avatar,time){
 const c=canvas.getContext("2d");c.imageSmoothingEnabled=false;const s=state.slots[slot],catKey=s?.cat,custom=roomTheme(s),theme=custom?[custom.wall,custom.pale,custom.trim,custom.pale]:a[catKey]||["#ebe1d9","#dacbc6","roofDark","roofLight"];
 R(c,0,0,432,288,"#eacfd9");B(c,8,9,416,270,"cream","brown2");R(c,17,19,398,99,theme[0]);R(c,17,20,399,4,"cream");R(c,17,25,398,2,"roofLight");R(c,17,113,398,5,"brown2");
 floorTile(c,18,118,396,148,catKey==="stationery"||catKey==="living"?"cream":"pink");if(custom)customTile(c,18,118,396,148,custom);R(c,18,266,396,3,"brown2");R(c,18,269,396,8,"sand");R(c,18,270,396,1,"cream");column(c,19,20,244);column(c,406,20,244);
 rug(c,188,210,58,48,custom?.rug||theme[2],custom?.mat||"cream");labelBox(c,"EXIT",188,231,58,26,theme[2]);
 decorateRoom(c,slot,s,s?.stock||0);interiorDetails(c,s);
 if(s){/* Tiny engraved wall plaques and brass skirting tie each room to the store identity. */
 const accent=custom?.trim||theme[2];B(c,185,88,62,11,"cream","brown2");R(c,187,89,58,9,accent);labelBox(c,({perfume:"PARFUM",dessert:"PATISSERIE",fashion:"ATELIER",stationery:"PAPETERIE",living:"MAISON",beauty:"BEAUTE"})[catKey]||"SHOP",187,89,58,9,"white");
 for(let x of [20,408]){R(c,x,115,4,146,"sand");R(c,x+1,118,1,140,"cream");}
 for(let x=24;x<406;x+=21){R(c,x,262,12,1,"sand");R(c,x+6,261,1,3,"gold");}
 }
 // Category stock/service marker at checkout, shown even when the shop is empty.
 if(s){R(c,355,195,9,2,"white");R(c,359,191,2,10,"white");shopVisitors(c,state,time,"shop",slot);}
 if(avatar)player(c,avatar,time);
}
/* Walkable town and directional visitors, built on the same 432×288 pixel grid. */
const ROOM_THEMES={
 rose:{wall:"#f7dce3",pale:"#f3c2d3",trim:"#b96f91",floor:["#f6e3db","#ead0ce","#d3afbc"],rug:"#b97691",mat:"#f7d7e3"},
 sage:{wall:"#dce9df",pale:"#bdd7c7",trim:"#689782",floor:["#e7ecdb","#d4e1cd","#abbfa9"],rug:"#678c7b",mat:"#d4e6d3"},
 lavender:{wall:"#e9dff2",pale:"#cfc0e2",trim:"#9180ae",floor:["#f0e8f0","#e3d6e9","#c3afce"],rug:"#9b84b9",mat:"#e9daf0"}
};
function roomTheme(s){return ROOM_THEMES[s?.interior?.theme]||null}
function customTile(c,x,y,w,h,t){
 if(!t)return;
 R(c,x,y,w,h,t.floor[0]);
 for(let j=0;j<Math.ceil(h/14);j++)for(let k=0;k<Math.ceil(w/18);k++){let xx=x+k*18,yy=y+j*14,ww=Math.min(18,x+w-xx),hh=Math.min(14,y+h-yy);R(c,xx,yy,ww-1,hh-1,(k+j)%2?t.floor[0]:t.floor[1]);R(c,xx,yy,ww-1,1,"white");R(c,xx+ww-1,yy,1,hh,t.floor[2]);R(c,xx,yy+hh-1,ww,1,t.floor[2]);}
}
function directionalCustomer(c,x,y,i,time,dir="down",shopping=false){
 x=Math.round(x);y=Math.round(y);let cloth=["#c88ba4","#8fb8a7","#b0a0cd","#d8aa79","#8ca9bd","#d5a9b3"][i%6],hair=["#8d645b","#c09a75","#6c596e","#9e7e66"][i%4],step=Math.floor(time/135+i)%2;
 ell(c,x-8,y-2,17,4,"#ae999b");
 R(c,x-5,y-6,4,5+step,"brown2");R(c,x+1,y-6,4,6-step,"ink");
 B(c,x-6,y-16,12,11,cloth,"brown2");R(c,x-8,y-14,2,5,"#edc9a8");R(c,x+6,y-14,2,5,"#edc9a8");
 ell(c,x-8,y-29,16,16,"brown2");ell(c,x-7,y-28,14,14,hair);
 if(dir!=="up"){
  ell(c,x-5,y-25,10,10,"#f4d6b5");R(c,x-6,y-26,4,3,hair);R(c,x+1,y-25,5,2,hair);
  let eye=dir==="left"?-4:dir==="right"?1:-3;R(c,x+eye,y-21,2,2,"ink");if(dir==="down")R(c,x+2,y-21,2,2,"ink");
  R(c,x-1,y-17,3,1,"rose");
 }else R(c,x-5,y-24,10,6,hair);
 if(i%4===0){B(c,x-7,y-30,14,4,"#abcbb5","brown2");R(c,x-9,y-27,18,2,"deep")}
 if(shopping){B(c,x+7,y-13,7,8,i%2?"pink":"mint","brown2");R(c,x+9,y-15,3,2,"brown2");R(c,x+9,y-11,3,1,"white")}
}
function pointAlong(points,p){let scaled=p*(points.length-1),j=Math.min(points.length-2,Math.floor(scaled)),u=scaled-j,a=points[j],b=points[j+1];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?(b[0]>a[0]?"right":"left"):(b[1]>a[1]?"down":"up")]}
function streetVisitors(c,state,time,doorX=216,doorY=177){
 const live=state.running;
 // Entrants take a real route toward the doorway; shoppers carrying bags exit on a separate lane.
 const inRoutes=[[[-18,242],[100,242],[doorX-14,242],[doorX-14,doorY]],[[450,248],[329,248],[doorX+14,248],[doorX+14,doorY]]];
 const outRoutes=[[[doorX+9,doorY],[doorX+9,261],[90,261],[-18,261]],[[doorX-5,doorY],[doorX-5,254],[330,254],[450,254]]];
 if(live){for(let j=0;j<8;j++){let inbound=j<4,route=(inbound?inRoutes:outRoutes)[j%2],p=(time/(8200+j%3*900)+j*.239)%1,[x,y,dir]=pointAlong(route,p);directionalCustomer(c,x,y,j,time,dir,!inbound);}}
 else for(let j=0;j<4;j++){let p=(time/(9000+j*1500)+j*.29)%1,x=j%2?450-p*470:-18+p*470;directionalCustomer(c,x,248+j%2*14,j,time,j%2?"left":"right",false)}
}
function shopVisitors(c,state,time,kind="shop",floor=0){
 if(!state.running)return;
 let routes=kind==="lobby"?[
 [[214,265],[133,247],[116,191],[96,120]],
 [[218,265],[293,246],[319,192],[338,120]],
 [[100,119],[124,191],[132,238],[212,266]],
 [[336,119],[307,195],[291,240],[224,266]]
 ]:[
 [[212,267],[203,214],[193,193],[193,184]],
 [[222,267],[252,240],[279,211],[300,195]],
 [[193,186],[202,205],[207,237],[213,267]]
 ];
 routes.forEach((route,j)=>{let p=(time/(6800+j*700)+j*.29+floor*.17)%1,[x,y,d]=pointAlong(route,p);directionalCustomer(c,x,y,4+j,time,d,j>=routes.length-1)});
}
function drawStreet(canvas,state,avatar,time){
 let c=canvas.getContext("2d");c.imageSmoothingEnabled=false;
 R(c,0,0,432,288,"#f4dce8");R(c,0,66,432,111,"#e6d4df");R(c,0,177,432,111,"#d8dfc7");
 cloud(c,11,13);cloud(c,92,2);cloud(c,339,11);cloud(c,390,39);
 // Background façades, shop cornices and low garden beds.
 B(c,2,68,93,108,"#e5c8c6","brown2");R(c,3,69,90,7,"cream");R(c,5,56,86,12,"#bfa8bd");R(c,1,65,94,4,"plum");
 for(let x of [12,47])window(c,x,80,28,34);
 B(c,7,119,83,14,"cream","brown2");labelBox(c,"PAPER",7,119,83,14,"berry");awning(c,6,134,86,"rose");window(c,12,149,31,25);window(c,54,149,29,25);
 B(c,340,71,91,105,"#d2e1ce","brown2");R(c,341,73,89,5,"cream");R(c,339,58,94,11,"#a2bfa9");R(c,337,67,95,4,"pine");
 for(let x of [350,386])window(c,x,82,28,32);
 B(c,345,120,81,14,"cream","brown2");labelBox(c,"CAFE",345,120,81,14,"deep");awning(c,344,134,83,"teal");window(c,351,150,30,24);window(c,390,150,28,24);
 // Grand original department store façade; three recessed upper bays.
 R(c,102,38,232,143,"#a68e97");B(c,101,36,230,143,"#e6c7bd","brown2");R(c,103,38,226,136,"cream");
 staircase(c,96,0,[[12,25,220,16],[6,31,232,10],[0,38,244,5]],"brown2");
 staircase(c,96,0,[[14,26,216,12],[8,32,228,6]],"roof");
 for(let x=111;x<333;x+=15)R(c,x,30,1,6,"roofDark");
 R(c,96,41,241,4,"cream");R(c,97,45,239,3,"stone");
 B(c,145,15,142,28,"cream","brown2");B(c,149,18,134,21,"berry","rose");labelBox(c,"RANK MART",149,18,134,21,"white",1);cross(c,158,26,"gold");cross(c,272,26,"gold");
 for(let row=0;row<2;row++){let y=50+row*44;for(let x of [119,188,257]){wallFrame(c,x,y,52,36,"sky");window(c,x+4,y+4,44,25);R(c,x+2,y+30,48,2,"roofDark");for(let k=0;k<5;k++){R(c,x+5+k*9,y+33,5,2,"leaf");if(k%2===0)R(c,x+7+k*9,y+31,2,3,"pink")}}}
 for(let x of [108,176,245,316])column(c,x,48,84);
 R(c,101,132,230,5,"brown2");R(c,102,133,228,2,"cream");
 for(let x of [111,263]){B(c,x,140,58,38,"blue","brown2");R(c,x+3,143,52,30,"glass");R(c,x+5,143,3,29,"white");R(c,x+28,142,2,34,"sand");R(c,x+3,160,52,1,"sand");}
 arch(c,182,137,68,44,"#88a5b1");R(c,190,151,25,25,state.running?"#9da6a8":"glass");R(c,218,151,24,25,state.running?"#9da6a8":"glass");R(c,215,145,3,32,"brown2");R(c,211,162,3,6,"gold");R(c,219,162,3,6,"gold");
 awning(c,176,132,80,"roofDark");B(c,196,145,40,10,state.running?"deep":"berry","cream");labelBox(c,state.running?"OPEN":"CLOSED",196,145,40,10,"white");
 R(c,97,178,239,4,"brown2");R(c,94,182,244,4,"sand");R(c,92,186,248,2,"cream");
 // Walkable plaza: inlaid tile lanes, curb and crossing.
 R(c,0,189,432,88,"#dbc8b6");for(let row=0;row<7;row++)for(let j=-1;j<15;j++){let x=j*32+(row%2)*16,y=189+row*13;R(c,x,y,31,12,(row+j)%7===0?"#e8d4c7":"#e7d5c2");R(c,x,y,31,1,"cream");R(c,x,y+1,1,10,"#c7afa4")}
 R(c,0,276,432,12,"#aaa3aa");R(c,0,275,432,2,"cream");for(let x=7;x<432;x+=31)R(c,x,283,19,2,"#e7ddca");
 // Poster stand, bench, planted islands, bus-stop pole and storefront trim.
 for(let x of [36,381]){tree(c,x,152,true);lamp(c,x-13,194)}
 B(c,64,184,38,37,"#f4dfd7","brown2");R(c,68,188,30,25,"cream");labelBox(c,"EVENT",68,188,30,10,"berry");R(c,72,202,22,2,"roof");R(c,72,207,17,1,"wood");R(c,70,221,3,6,"brown2");R(c,93,221,3,6,"brown2");
 bench(c,341,214);planter(c,331,194);planter(c,104,184);planter(c,313,184);
 if(state.decor?.includes("flowers"))for(let x of [145,269]){B(c,x,198,26,11,"wood","brown2");for(let j=0;j<3;j++)blossom(c,x+1+j*8,194,"rose")}
 if(state.decor?.includes("banner"))for(let x of [170,260]){R(c,x,23,2,18,"brown2");R(c,x+2,24,17,9,"rose");cross(c,x+8,26,"cream")}
 if(state.decor?.includes("fountain")){ell(c,192,235,47,19,"brown2");ell(c,194,236,43,15,"blue");ell(c,198,238,35,11,"glass");R(c,214,229,3,14,"teal");R(c,207,228,17,2,"blue");}
 streetVisitors(c,state,time,216,185);
 if(avatar)player(c,avatar,time);
}
function interiorDetails(c,s){
 let d=s?.interior||{},t=roomTheme(s);if(!s)return;
 // A decorative display zone near the left foreground, with space around it.
 if(d.fixture==="display"){
  ell(c,80,234,61,9,"#c5a9ad");B(c,83,211,55,24,t?.trim||"roofDark","brown2");R(c,85,213,51,5,"cream");R(c,88,221,45,11,t?.pale||"pink");
  for(let j=0;j<3;j++){let tile=sprite("brand:"+s.id);c.drawImage(tile,85+j*17,194,20,20)}R(c,89,223,42,1,"white");
 }else if(d.fixture==="lounge"){
  ell(c,79,233,64,9,"#bea9ad");c.save();c.translate(85,205);c.scale(2,2);sofa(c,0,0,t?.pale||"pink");c.restore();flowers(c,136,216);R(c,129,235,16,2,"wood");
 }else if(d.fixture==="photo"){
  // Small photo frame with bow, rose backdrop, dais and flowers.
  ell(c,78,232,66,10,"#c4adb6");B(c,84,201,54,34,t?.trim||"roofDark","brown2");B(c,88,205,46,25,t?.pale||"pink","cream");
  R(c,93,229,36,2,"white");for(let i=0;i<3;i++)blossom(c,90+i*15,207,i%2?"blush":"rose");R(c,99,199,22,3,"gold");cross(c,108,212,"white");
  R(c,82,236,58,2,"brown2");flowers(c,76,218);
 }
}

function drawIntro(canvas,time=0){
 const c=canvas.getContext("2d");c.imageSmoothingEnabled=false;R(c,0,0,432,288,"#f6dae5");R(c,0,67,432,115,"#ead9e7");R(c,0,180,432,108,"#c7d6c0");
 cloud(c,20,24);cloud(c,84,9);cloud(c,327,13);cloud(c,379,54);
 // Small skyline is desaturated so the fully original rose arcade façade reads first.
 for(let j=0;j<5;j++){let x=[-8,31,355,388,414][j],y=[105,129,111,127,106][j];R(c,x,y,38,117,"#c0b7be");R(c,x+2,y-3,34,5,"#b5a9b7");R(c,x+3,y+3,32,116,"#d4c5cb");for(let r=0;r<3;r++)for(let k=0;k<2;k++){R(c,x+7+k*14,y+11+r*17,8,11,"#b7aabc");R(c,x+8+k*14,y+12+r*17,2,7,"#e4d6df")}}
 floorTile(c,0,230,432,58,"pink");
 // Edwardian-inspired symmetrical boutique arcade, rendered entirely by tiles.
 B(c,60,57,312,175,"sand","brown2");R(c,62,59,308,171,"cream");R(c,65,62,302,162,"blush");R(c,68,64,296,160,"cream");
 staircase(c,53,0,[[13,41,300,22],[8,46,310,18],[3,51,320,14],[-2,58,330,7]],"brown2");staircase(c,53,0,[[15,42,296,20],[10,47,306,13],[5,52,316,10]],"roof");
 for(let yy of [46,52,58]){R(c,62,yy,308,1,"roofLight");for(let xx=68;xx<365;xx+=14){R(c,xx+(yy%2)*5,yy+1,1,4,"roofDark")}}
 R(c,50,63,332,6,"brown2");R(c,52,64,328,2,"cream");
 B(c,154,25,124,37,"sand","brown2");B(c,158,29,116,28,"berry","roofDark");R(c,160,31,112,2,"roofLight");R(c,160,54,112,1,"roofLight");labelBox(c,"RANK MART",158,29,116,28,"white",1);cross(c,166,42,"gold");cross(c,263,42,"gold");
 R(c,207,20,18,5,"brown2");R(c,209,18,14,6,"gold");R(c,215,14,3,5,"gold");
 for(let x of [72,132,241,301]){wallWindow(c,x,82,46,58);R(c,x-1,140,48,5,"stone");R(c,x,139,46,3,"sand");for(let q=0;q<6;q++){R(c,x+4+q*7,135,5,4,"pine");cross(c,x+5+q*7,132,q%2?"pink":"cream")}}
 for(let x of [62,123,183,239,298,360])column(c,x,71,79);
 // Tall central clock niche with tiny decorative rosette.
 wallFrame(c,187,77,58,65,"roofLight");arch(c,193,81,46,52,"cream");ell(c,203,91,26,26,"brown2");ell(c,204,92,24,24,"white");R(c,215,95,2,10,"roofDark");R(c,215,104,8,2,"roofDark");for(let i=0;i<4;i++){const xy=[[215,94],[225,104],[215,114],[205,104]][i];R(c,xy[0],xy[1],2,2,"gold")}
 R(c,59,149,314,7,"brown2");R(c,60,149,312,2,"cream");R(c,62,152,308,2,"sand");
 for(let x of [70,135,251,313]){wallWindow(c,x,158,49,64);awning(c,x-4,160,57,"rose");R(c,x+1,203,46,1,"white");for(let i=0;i<3;i++)bottle(c,x+6+i*13,207,["pink","mint","gold"][i])}
 arch(c,178,154,76,72,"blue");R(c,184,177,64,44,"glass");R(c,188,180,26,37,"blue");R(c,219,180,25,37,"blue");R(c,187,182,4,33,"white");R(c,215,174,3,47,"sand");R(c,207,198,3,9,"gold");R(c,222,198,3,9,"gold");awning(c,172,164,88,"berry");
 for(let x of [62,124,175,253,309,360])column(c,x,155,72);
 R(c,55,226,322,7,"brown2");R(c,57,226,318,2,"cream");R(c,59,230,314,2,"sand");
 rug(c,178,236,76,37,"berry","petal");
 tree(c,10,178,true);tree(c,391,177,true);plantLarge(c,143,190);plantLarge(c,266,190);lamp(c,44,223);lamp(c,379,223);
 bench(c,80,254);bench(c,320,254);
 person(c,111,243,1,time);person(c,284,246,3,time);player(c,{x:216,y:264,dir:"down",moving:false},time);
 // A few gently moving petals, all integer aligned, not random noise.
 for(let n=0;n<9;n++){let x=(n*71+Math.floor(time/92)*(n%2?1:-1)+4320)%432,y=16+(n*41+Math.floor(time/230))%245;R(c,x,y,2,1,"#f8bfd0");R(c,x+1,y+1,2,1,"#f9e3e5")}
}
function managerPortrait(canvas){
 const t=document.createElement("canvas");t.width=48;t.height=56;let c=t.getContext("2d");
 ell(c,6,48,36,6,"#d9b9bf");R(c,10,38,28,13,"ink");R(c,11,39,26,11,"berry");
 R(c,9,43,5,8,"plum");R(c,34,43,5,8,"plum");R(c,14,40,6,8,"roofLight");R(c,28,40,6,8,"roofLight");
 R(c,19,39,10,9,"cream");R(c,21,43,6,3,"lilac");R(c,23,46,2,5,"plum");R(c,30,41,5,4,"gold");
 ell(c,5,9,38,34,"brown2");ell(c,6,10,36,32,"#885b51");
 R(c,6,26,9,13,"#8b5d55");R(c,33,24,9,15,"#8b5d55");R(c,8,34,5,4,"#b18370");R(c,35,34,5,4,"#b18370");
 ell(c,12,15,24,25,"#f6d7b2");R(c,15,29,18,8,"#f6d7b2");R(c,18,36,12,3,"#ecc4a5");
 cluster(c,10,13,[[5,22],[2,27],[1,30],[1,28],[0,26],[0,22],[1,17],[1,12],[1,6]],"#865c54");R(c,14,16,9,2,"#bf9077");R(c,11,22,3,5,"#a77764");R(c,30,17,5,7,"#a77764");
 R(c,16,27,4,6,"ink");R(c,28,27,4,6,"ink");R(c,17,27,2,2,"white");R(c,29,27,2,2,"white");R(c,16,34,4,2,"pink");R(c,29,34,4,2,"pink");R(c,23,35,2,2,"berry");
 // Tiny embroidered lilac bow and pearl pin distinguish the protagonist from Rosy.
 cluster(c,27,10,[[1,5],[0,7],[0,9],[2,7],[4,5]],"plum");R(c,35,12,6,5,"lilac");R(c,29,12,6,4,"roofLight");R(c,34,14,2,2,"cream");R(c,36,18,2,4,"lilac");
 const d=canvas.getContext("2d");d.clearRect(0,0,canvas.width,canvas.height);d.imageSmoothingEnabled=false;d.drawImage(t,4,4,40,47,0,0,canvas.width,canvas.height);
}
function drawStory(canvas,page,state,time){
 let c=canvas.getContext("2d");c.imageSmoothingEnabled=false;
 if(page===1){drawIntro(canvas,time);return}
 if(page===2){
  drawLobby(canvas,state,0,{x:216,y:245,dir:"up",moving:false},time);
  // Rosy steps from the information desk; distinct blonde beret silhouette.
  let t=document.createElement("canvas");t.width=48;t.height=56;mascot(t,false);c.drawImage(t,241,175,36,42);
  B(c,222,163,70,12,"white","roofDark");labelBox(c,"WELCOME",222,163,70,12,"berry");
  return;
 }
 // A tangible first-day appointment: desk, stationery and original pixel document.
 R(c,0,0,432,288,"#f1d7e0");R(c,0,0,432,7,"roofDark");R(c,0,117,432,171,"#e5c4b8");
 for(let i=0;i<18;i++)R(c,i*26,7,1,113,"#e4bacb");
 wallFrame(c,22,15,99,88,"roofLight");wallWindow(c,28,22,87,75);
 R(c,25,103,96,4,"wood");R(c,26,102,94,2,"white");plantLarge(c,127,74);
 B(c,305,15,106,90,"cream","brown2");R(c,308,18,100,84,"white");R(c,310,20,96,14,"roofLight");labelBox(c,"RANK MART",310,20,96,14,"berry");
 for(let i=0;i<4;i++){R(c,315,42+i*12,88,2,"#dcc1ba");R(c,316,43+i*12,42+(i%2)*17,1,"roofDark")}
 floorTile(c,0,121,432,167,"pink");
 // Main desktop held in a three-quarter front view; paper, emblem and rose wax seal.
 B(c,15,147,402,126,"wood","brown2");R(c,18,150,396,117,"#efd0bf");R(c,20,151,392,3,"cream");R(c,19,267,394,4,"brown2");
 B(c,162,128,168,131,"cream","brown2");R(c,165,131,162,124,"white");R(c,168,134,156,118,"#fff8ed");
 R(c,176,143,140,1,"roofDark");R(c,176,145,140,1,"roofLight");label(c,"RANK MART",246,150,"berry",1);
 label(c,"APPOINTMENT",246,168,"brown2",1);R(c,190,181,112,1,"roofLight");
 for(let i=0;i<4;i++){R(c,185,190+i*11,121-(i%3)*15,1,"#b99c9f");R(c,185,191+i*11,49+i*10,1,"#e6c8c4")}
 ell(c,276,222,25,25,"berry");ell(c,279,225,19,19,"rose");cross(c,287,233,"cream");R(c,185,241,70,1,"plum");R(c,182,240,2,3,"plum");
 // Closed envelope, fountain pen, badge and teacup.
 B(c,318,191,79,45,"#f1d2d8","roofDark");for(let j=0;j<23;j++){R(c,319+j,j+192,1,1,"roofDark");R(c,395-j,192+j,1,1,"roofDark")}R(c,343,211,29,2,"roofDark");ell(c,350,207,16,16,"berry");cross(c,356,213,"cream");
 B(c,332,246,56,7,"deep","brown2");R(c,335,247,46,2,"mint");R(c,386,247,4,4,"gold");
 ell(c,39,164,60,22,"shadow");ell(c,43,161,52,20,"white");ell(c,50,164,38,14,"roofLight");B(c,59,147,27,24,"cream","brown2");ell(c,61,144,23,10,"brown2");ell(c,62,145,21,7,"wood");B(c,85,151,10,10,"cream","brown2");R(c,87,153,5,5,"#e6b4b5");R(c,60,169,25,1,"white");
 // Hero standing beside the desk, shown larger for the introduction.
 let t=document.createElement("canvas");t.width=48;t.height=56;managerPortrait(t);c.drawImage(t,26,82,112,130);
 B(c,51,214,72,29,"roofDark","brown2");R(c,53,216,68,25,"petal");R(c,54,217,65,1,"white");labelBox(c,"MANAGER",53,216,68,25,"berry");
 R(c,54,239,66,1,"roofLight");
 for(let k=0;k<3;k++){let x=345+k*18,y=139+((Math.floor(time/340)+k)%3)*2;cross(c,x,y,"white")}
}

return {palette,icon,mascot,managerPortrait,logo,drawMall,room,person,drawLobby,drawInterior,drawStreet,drawIntro,drawStory,pixelLabel:label}
})();
