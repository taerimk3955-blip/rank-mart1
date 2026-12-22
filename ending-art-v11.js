/* Original pixel postcards, built with hard-edged blocks and the game's sprites. */
(function(root){
function draw(canvas,ending,state,locked=false){
 if(!canvas)return;const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
 const W=432,H=288;canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;
 const scene=ending.scene,ink="#715268",paper="#fff7e8",accent=ending.color,light="#efd4dd",wood="#b58a7e";
 const r=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x|0,y|0,w|0,h|0)};
 const border=(x,y,w,h,col=paper,out=ink)=>{r(x,y,w,h,out);r(x+2,y+2,w-4,h-4,col)};
 const st=(kind,x,y,size)=>{const t=document.createElement("canvas");t.width=t.height=24;Art.icon(t,kind);ctx.drawImage(t,x,y,size,size)};
 const person=(who,x,y,w,h)=>{let t=document.createElement("canvas");t.width=48;t.height=56;(who==="rosy"?Art.mascot:Art.managerPortrait)(t);ctx.drawImage(t,x,y,w,h)};
 const star=(x,y,c=paper)=>{r(x+3,y,3,9,c);r(x,y+3,9,3,c);r(x+4,y+1,1,7,"#fffdf8")};
 const text=(s,x,y,size=12,col=ink)=>Art.pixelLabel(ctx,s,x,y-3,col,1);
 if(locked){r(0,0,W,H,"#f4e5e8");for(let i=0;i<13;i++){r(i*36,0,1,H,"#ead3db")}border(87,44,258,200,"#fff8ee","#c09aab");border(96,53,240,182,"#f7e8e3","#e3c5cd");r(128,73,176,3,"#e8c7d0");st("book",180,86,72);r(125,173,182,2,"#d9b3c5");text("SEALED LETTER",216,191,12,"#a1788e");star(148,104,"#ddbccb");star(276,132,"#ddbccb");return}
 if(scene==="celebrate"||scene==="morning"||scene==="closed"){
   Art.drawStreet(canvas,{...state,running:scene==="celebrate"},{x:214,y:247,dir:"down",moving:false},0);
   if(scene==="celebrate"){for(let i=0;i<15;i++){let x=12+(i*79)%408,y=15+(i*47)%121;star(x,y,[paper,"#e3a9ab","#e9c482"][i%3])}r(107,176,218,5,"#dc97af");r(107,181,218,3,"#a76a8a");border(135,205,162,27,"#fff8e8",ink);text("GRAND OPENING",216,219,13,accent)}
   else if(scene==="closed"){r(0,0,W,H,"rgba(68,53,78,.25)");border(150,119,132,42,"#f4e6e6",ink);text("SEE YOU AGAIN",216,140,12,ink);star(56,25,"#f4d7df")}
   else {border(141,205,150,27,paper,ink);text("GOOD MORNING",216,219,13,accent);star(52,22,"#fff3d8");star(360,39,"#fff3d8")}
 }else{
   const wall={trend:"#e9dfef",heart:"#e0e9dc",design:"#f2dedb",office:"#efdfc9"}[scene]||"#f0d9e1";r(0,0,W,H,wall);for(let x=0;x<W;x+=24)r(x,0,1,177,"#c8b5c2");r(0,177,W,111,"#e6cdbd");for(let x=0;x<W;x+=30)for(let y=180;y<H;y+=22){r(x,y,30,1,"#cfb5ae");r(x,y,1,22,"#cfb5ae")}
   border(18,16,111,111,"#afd0d2","#b18a91");r(24,22,99,99,"#c1d9d8");r(72,22,3,99,paper);r(24,70,99,3,paper);r(27,25,4,91,"#f1eadb");r(20,127,107,6,wood);
   border(147,20,259,101,paper,ink);r(151,24,251,8,accent);r(151,113,251,4,"#e6c4ca");text(ending.tag,276,45,13,accent);
   if(scene==="trend"){for(let i=0;i<5;i++){let h=16+i*8;r(166+i*44,105-h,25,h,["#a58ebd","#d5a9bc","#a1baa5","#d4b88b","#a76f91"][i]);r(166+i*44,105-h,25,3,paper)}}
   else if(scene==="heart"){for(let i=0;i<4;i++){border(165+i*58,62,47,37,["#f6dce2","#e0eadb","#f5e1c5","#eee1f4"][i],ink);r(170+i*58,68,36,2,accent);r(170+i*58,74,25,2,"#bda1ad");star(181+i*58,83,accent)}}
   else if(scene==="design"){for(let i=0;i<3;i++){border(165+i*78,60,64,41,["#f5d6e2","#dae9dd","#e4daf1"][i],ink);st(["decor","living","bag"][i],181+i*78,65,30)}}
   else {for(let i=0;i<4;i++){r(169,62+i*10,135-i*14,2,"#bfa8a3");r(320,62+i*10,54,2,accent)}}
   border(52,190,328,55,"#e8c6b7",ink);r(56,194,320,5,"#f9e4cf");r(56,239,320,4,wood);
   person("manager",42,108,103,120);person("rosy",310,110,89,105);
   border(149,145,135,85,paper,ink);r(158,154,117,3,accent);text(scene==="office"?"NEW KEY":scene==="trend"?"WEEKLY PICK":scene==="heart"?"THANK YOU":"DESIGN PRIZE",216,169,12,accent);
   if(scene==="office"){
    border(195,182,21,21,"#e7ba6b",ink);border(200,187,11,11,paper,ink);r(214,190,30,5,ink);r(215,191,29,3,"#e7ba6b");r(236,195,5,8,ink);r(237,195,3,6,"#e7ba6b");
   }else if(scene==="heart"){
    border(189,179,54,33,"#eec8d4",ink);for(let n=0;n<16;n++){r(191+n,181+n,2,1,accent);r(240-n,181+n,2,1,accent)}
    r(212,193,9,7,accent);r(210,191,5,4,accent);r(218,191,5,4,accent);r(214,200,5,2,accent);
   }else if(scene==="design"){
    border(194,178,44,38,"#f1dfba",ink);r(199,183,34,28,"#f8e7e0");st("flowers",203,183,26);
   }else st(ending.icon,197,177,38);
   r(157,220,118,2,"#d3b5bd");star(145,129,accent);star(284,126,accent);
 }
 r(0,0,W,2,ink);r(0,H-2,W,2,ink);r(0,0,2,H,ink);r(W-2,0,2,H,ink);
}
root.EndingArt={draw};
})(globalThis);
