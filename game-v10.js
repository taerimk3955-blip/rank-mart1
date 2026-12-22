const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=n=>Math.round(n).toLocaleString("ko-KR"), won=n=>"₩"+fmt(n), cap=(n,a,b)=>Math.max(a,Math.min(b,n));
const CATS=[{id:"perfume",name:"향수",color:"#ce6797"},{id:"dessert",name:"디저트",color:"#d59b67"},{id:"fashion",name:"패션",color:"#a38ac8"},{id:"stationery",name:"문구",color:"#7fae9c"},{id:"living",name:"리빙",color:"#cbac70"},{id:"beauty",name:"뷰티",color:"#b987ad"}];
const BRANDS=[
{id:"fleur",name:"Fleur de Matin",kr:"플뢰르 드 마탱",cat:"perfume",fee:100000,cost:7200,price:15000,desc:"장미와 복숭아 꽃향을 담은 작은 향수.",quality:1.08},
{id:"rose",name:"Pâtisserie Rosé",kr:"파티스리 로제",cat:"dessert",fee:75000,cost:4100,price:9000,desc:"딸기 쇼트케이크와 마카롱 전문점.",quality:1.04},
{id:"lilas",name:"Lilas Garde",kr:"릴라 가르드",cat:"fashion",fee:120000,cost:10500,price:22000,desc:"라일락 빛 원피스와 리본 소품.",quality:1.09},
{id:"milky",name:"Milky Notes",kr:"밀키 노트",cat:"stationery",fee:65000,cost:3300,price:7400,desc:"다꾸 스티커와 포근한 컬러의 노트.",quality:1.01},
{id:"maison",name:"Maison Nuage",kr:"메종 뉘아주",cat:"living",fee:90000,cost:6100,price:13800,desc:"구름을 닮은 쿠션과 홈 데코.",quality:1.02},
{id:"cherie",name:"Chérie Color",kr:"셰리 컬러",cat:"beauty",fee:95000,cost:5800,price:12500,desc:"작은 리본 케이스의 블러셔와 립밤.",quality:1.04},
{id:"moon",name:"Moon Ribbon",kr:"문 리본",cat:"fashion",fee:155000,cost:12600,price:28500,desc:"달빛을 담은 빈티지 액세서리.",quality:1.16},
{id:"creme",name:"Crème Atelier",kr:"크렘 아틀리에",cat:"dessert",fee:110000,cost:5400,price:12500,desc:"크림과 구운 버터 향이 가득한 베이커리.",quality:1.13},
{id:"muguet",name:"Muguet",kr:"뮤게",cat:"perfume",fee:150000,cost:10000,price:24000,desc:"은방울꽃을 닮은 프리미엄 향수.",quality:1.15},
{id:"petal",name:"Petal Paper",kr:"페탈 페이퍼",cat:"stationery",fee:90000,cost:4800,price:10900,desc:"꽃잎 모양 메모와 편지지 컬렉션.",quality:1.12},
{id:"ciel",name:"Ciel Maison",kr:"시엘 메종",cat:"living",fee:135000,cost:7800,price:19000,desc:"파스텔 유리컵과 인형 같은 인테리어.",quality:1.13},
{id:"bonbon",name:"Bonbon Belle",kr:"봉봉 벨",cat:"beauty",fee:140000,cost:8000,price:19000,desc:"사탕빛 컬러의 한정 메이크업.",quality:1.15}
];
const DECORS=[{id:"flowers",name:"장미꽃 화단",cost:85000,pop:8,desc:"백화점 앞 광장에 분홍빛 꽃을 심어요."},{id:"fountain",name:"별빛 분수",cost:160000,pop:13,desc:"광장에 작고 반짝이는 분수를 설치해요."},{id:"banner",name:"리본 플래그",cost:65000,pop:6,desc:"백화점 지붕 위로 깃발이 나부껴요."}];
const MODELS=["종합","ChatGPT","Claude","Gemini","Perplexity"];
const TITLES={desk:"이번 주 점장 브리핑",mall:"나의 백화점",trend:"트렌드 조사",brands:"브랜드 입점",decor:"매장 꾸미기",collection:"브랜드 도감",report:"정산 리포트"};
const MESSAGES={desk:"새 주가 되면 추천 순위가 달라져요. 오늘은 어떤 매장을 고를까요?",mall:"점장님, 어서 오세요! 오늘의 인기 상품부터 확인해 볼까요?",trend:"트렌드 조사에서 주간 추천 순위와 게임 수요를 비교해 보세요!",brands:"다른 카테고리를 이웃 매장에 입점시키면 함께 쇼핑하는 손님이 늘어요.",decor:"작은 장식 하나로도 손님들의 기분이 좋아져요. 인기도는 판매량에 영향을 줘요!",collection:"새로운 브랜드를 모을수록 랭크마트만의 이야기가 풍성해져요.",report:"정산서를 통해 오늘의 선택이 어떤 결과를 만들었는지 확인해요."};
const key="rank-mart-v1.3";
function fresh(){return {v:1,day:1,cash:800000,pop:12,xp:0,slots:[{id:"fleur",cat:"perfume",stock:32,level:1,pricing:1},{id:"rose",cat:"dessert",stock:35,level:1,pricing:1},{id:"lilas",cat:"fashion",stock:28,level:1,pricing:1},null,null,null],floors:2,decor:[],collection:["fleur","rose","lilas"],history:[],visitors:0,revenue:0,added:0,claimed:[],selected:0,model:0,sound:false,seen:false,plan:"steady",shift:null,completedMissions:0,introSeen:false,weeklyPlans:[],chapter:RankEndings.create(1),endingArchive:{}};}
function loadState(){try{let x=JSON.parse(localStorage.getItem(key));if(x&&x.v===1&&Array.isArray(x.slots)&&x.slots.length===6&&Number.isFinite(x.cash))return {...fresh(),...x,chapter:x.chapter&&Number.isFinite(x.chapter.startDay)?x.chapter:RankEndings.create(Math.max(1,x.day||1)),endingArchive:x.endingArchive&&typeof x.endingArchive==="object"?x.endingArchive:{}}}catch(e){}return fresh()}
let S=loadState(), view="desk", model=cap(S.model,0,4), filter="all", running=false, runAt=0, runTimer=null, toastTimer=null, modalReturn=null;
let place={type:"exterior",floor:0,slot:0},avatar={x:216,y:251,dir:"down",moving:false},path=[],keys=new Set(),lastTick=0,holdDir=null;
const brand=id=>BRANDS.find(b=>b.id===id), cat=id=>CATS.find(c=>c.id===id);
function save(){S.model=model;try{localStorage.setItem(key,JSON.stringify(S));}catch(e){$(".save-status").textContent="저장 불가"}} 
function random(seed){let z=Math.sin(seed*127.1+311.7)*43758.5453;return z-Math.floor(z)}
function trendValue(day,index,m){if(m===0)return Math.round([1,2,3,4].reduce((sum,k)=>sum+trendValue(day,index,k),0)/4);const base=[146,128,112,96,94,105][index];let time=day-1;let val=base+(Math.sin(time*.84+index*1.12)-Math.sin(index*1.12))*27 + (random(day*11+index*13)-.5)*16;let modelOffset=(m===0?0:Math.round((random(day*83+index*17+m*23)-.5)*42));return Math.round(cap(val+modelOffset,55,178))}
function simulatedTrends(day=S.day,m=model){return CATS.map((c,i)=>{let val=trendValue(day,i,m);let track=Array.from({length:5},(_,j)=>trendValue(Math.max(1,day-4+j),i,m));if(day<5)track=Array.from({length:5},(_,j)=>j<5-day?Math.round(val-(4-j)*(val-100)/5):trendValue(Math.max(1,day-4+j),i,m));return {...c,val,delta:val-100,track,spread:Math.max(...MODELS.slice(1).map((_,k)=>trendValue(day,i,k+1)))-Math.min(...MODELS.slice(1).map((_,k)=>trendValue(day,i,k+1)))}}).sort((a,b)=>b.val-a.val)}
// Live snapshots contain only public ranking evidence, not credentials.
const MARKET_CACHE="rank-mart-market-cache-v9";
const MARKET_URL=location.hostname==="taerimk3955-blip.github.io"?"https://rank-mart-pixel.netlify.app/api/market":"/api/market";
let market=null, marketPending=null, marketStatus="checking", marketBusy=false, marketLastAttempt=0, marketIssue="";
const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function validMarket(x){
 return !!(x&&x.source==="GenRank.com"&&/^\d{4}-\d{2}-\d{2}$/.test(x.week)&&Number.isFinite(Date.parse(x.updatedAt))&&Array.isArray(x.categories)&&x.categories.length&&new Set(x.categories.map(c=>c?.id)).size===x.categories.length&&x.categories.every(c=>c&&CATS.some(a=>a.id===c.id)&&c.week===x.week&&Number.isFinite(c.index)&&c.index>=65&&c.index<=150&&Array.isArray(c.rows)&&c.rows.length&&c.rows.length<=5&&new Set(c.rows.map(r=>r?.rank)).size===c.rows.length&&c.rows.every(r=>r&&typeof r.name==="string"&&r.name.trim()&&Number.isInteger(r.rank)&&r.rank>0&&(r.previous_rank===null||(Number.isInteger(r.previous_rank)&&r.previous_rank>0))&&(r.score===null||Number.isFinite(r.score)))));
}
try{
 const embedded=JSON.parse(document.getElementById("verified-market").textContent);
 if(validMarket(embedded)&&Date.now()-Date.parse(embedded.updatedAt)<14*86400000){market={...embedded,stale:true};marketStatus="cached"}
}catch{}
try{const cached=JSON.parse(localStorage.getItem(MARKET_CACHE));if(validMarket(cached)&&Date.now()-Date.parse(cached.updatedAt)<14*86400000&&(!market||Date.parse(cached.updatedAt)>=Date.parse(market.updatedAt))){market={...cached,stale:true};marketStatus="cached"}}catch{}
function activeMarket(){return running&&S.shift?(validMarket(S.shift.market)?S.shift.market:null):(validMarket(market)&&Date.now()-Date.parse(market.updatedAt)<14*86400000?market:null)}
function realData(){return activeMarket()}
const MARKET_ISSUES={checking:"GenRank 새 주 확인 중",NOT_CONFIGURED:"API 키 미설정",AUTH_REQUIRED:"인증 확인 필요",RATE_LIMIT:"호출 한도 대기",UPSTREAM_UNAVAILABLE:"API 연결 실패",NO_COMPLETED_EDITION:"확정 에디션 없음",EMPTY_RESULT:"빈 순위 응답",TIMEOUT:"응답 시간 초과",SLOW:"응답 지연 · 최신 자료 확인 중",cached:"저장된 실제 응답"};
function marketLabel(){
 const x=realData(),issue=marketIssue?MARKET_ISSUES[marketIssue]||"API 확인 필요":"";
 if(x)return (x.stale?"저장된 실제 API 응답":x.partial?"일부 실제 연동":"GenRank 실제 API 연동")+" · "+x.week+" 측정 주"+(issue?" · "+issue:"");
 if(running)return "모의 데이터 · 현재 영업일";
 return "체험용 모의 데이터 · "+(MARKET_ISSUES[marketStatus]||"실제 데이터 확인 필요");
}
function applyPendingMarket(){if(!running&&marketPending){market=marketPending;marketPending=null;model=0}}
async function refreshMarket(manual=false){
 if(marketBusy){if(manual)notify("새 측정 주를 확인 중입니다.");return}
 if(manual&&Date.now()-marketLastAttempt<30000){notify("30초 뒤 다시 연결을 확인해 주세요.");return}
 marketBusy=true;marketLastAttempt=Date.now();marketIssue="";
 if(manual)notify("GenRank 최신 측정 주를 확인하고 있어요.");
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),12000);
 const slow=setTimeout(()=>{marketIssue="SLOW";if(view==="desk"&&!running&&$("#modal").hidden)renderDesk();},3500);
 try{
  const r=await fetch(MARKET_URL,{headers:{Accept:"application/json"},credentials:"omit",cache:"default",signal:controller.signal}), data=await r.json();
  if(r.ok&&data.mode==="live"&&validMarket(data)){
   marketStatus="live";marketIssue="";const snapshot={...data};
   try{localStorage.setItem(MARKET_CACHE,JSON.stringify(snapshot))}catch{}
   if(running||!$("#modal").hidden)marketPending=snapshot;else{market=snapshot;model=0}
   if(manual)notify(running?"영업 종료 후 새 데이터가 적용돼요.":"GenRank 실제 API 연결 완료");
  }else{
   marketStatus=data.code||(r.ok?"EMPTY_RESULT":"UPSTREAM_UNAVAILABLE");marketIssue=marketStatus;
   if(market)market={...market,stale:true};
   if(manual)notify(marketLabel());
  }
 }catch(e){marketStatus=e.name==="AbortError"?"TIMEOUT":"UPSTREAM_UNAVAILABLE";marketIssue=marketStatus;if(market)market={...market,stale:true};if(manual)notify(marketLabel())}
 finally{clearTimeout(timer);clearTimeout(slow);marketBusy=false;render()}
}
function trends(day=S.day,m=model){
 const live=realData();
 if(!live)return simulatedTrends(day,m);
 return CATS.map(c=>{const source=live.categories.find(x=>x.id===c.id),val=source?cap(Math.round(source.index),65,150):100;return {...c,val,delta:val-100,track:[val,val,val,val,val],spread:null,source}}).sort((a,b)=>b.val-a.val)
}
function sourceLine(){
 const x=realData();
 if(!x)return '<div class="market-info demo"><span class="market-state">'+escapeHTML(marketLabel())+'</span><small>실제 API 자료가 없어 게임용 모의 수요만 표시합니다. 실제 순위 분석은 브리핑에서 연결 후 제공됩니다.</small><span class="market-links"><a href="https://www.genrank.com/ko-kr" target="_blank" rel="noopener noreferrer">GenRank 원본 지수</a><button class="mini" data-action="market-refresh">연결 확인</button></span></div>';
 return '<div class="market-info live"><span class="market-state">'+escapeHTML(marketLabel())+'</span><small>출처: <a href="https://www.genrank.com/data?hl=ko" target="_blank" rel="noopener noreferrer">GenRank.com</a> · 한국어 주간 에디션'+(x.partial?' · 일부 카테고리 미수집':'')+(x.stale?' · 저장된 자료 사용':'')+'</small><span class="market-links"><button class="mini" data-action="market-refresh">연결 확인</button></span></div>';
}
function demand(c){return trends(S.day,0).find(t=>t.id===c)}
// ── Interior studio and street activities ─────────────────────────────────────
const THEMES=[
 {id:"classic",name:"기본 매장",desc:"브랜드 고유 컬러",price:0,colors:["#f4decf","#e5b9bb","#9f7d77"]},
 {id:"rose",name:"로즈 살롱",desc:"장밋빛 벽지와 리본 카펫",price:12000,colors:["#f7dce3","#f3c2d3","#b96f91"]},
 {id:"sage",name:"세이지 가든",desc:"민트빛 벽지와 정원 타일",price:12000,colors:["#dce9df","#bdd7c7","#689782"]},
 {id:"lavender",name:"라일락 스튜디오",desc:"보랏빛 벽지와 쿠션 타일",price:12000,colors:["#e9dff2","#cfc0e2","#9180ae"]}
];
const FIXTURES=[
 {id:"none",name:"기본 배치",icon:"mall",price:0,demand:0,mood:0,desc:"별도 장식 없음"},
 {id:"display",name:"시즌 진열대",icon:"bag",price:38000,demand:.13,mood:0,desc:"주력 상품을 눈에 띄게 배치"},
 {id:"lounge",name:"휴식 라운지",icon:"living",price:28000,demand:.04,mood:6,desc:"편안한 쇼핑과 체류 공간"},
 {id:"photo",name:"포토 스튜디오",icon:"decor",price:34000,demand:.08,mood:3,desc:"사진을 남기는 특별한 공간"}
];
const themeInfo=id=>THEMES.find(x=>x.id===id)||THEMES[0];
const fixtureInfo=id=>FIXTURES.find(x=>x.id===id)||FIXTURES[0];
function interiorOf(s){return {theme:themeInfo(s?.interior?.theme).id,fixture:fixtureInfo(s?.interior?.fixture).id}}
function dailyOutreach(){if(S.outreach?.day!==S.day)S.outreach={day:S.day,promo:false,greet:false,reward:false};return S.outreach}
function designDemand(s){return 1+fixtureInfo(s?.interior?.fixture).demand}
function designMood(){let stores=S.slots.filter(Boolean);return stores.length?Math.round(stores.reduce((n,s)=>n+fixtureInfo(s.interior?.fixture).mood,0)/stores.length):0}
function calculatedRecommendation(s){
 const t=demand(s.cat),b=brand(s.id);
 const theme=({perfume:"rose",dessert:"rose",fashion:"lavender",stationery:"sage",living:"sage",beauty:"lavender"})[s.cat]||"rose";
 // GenRank is a recommendation index, not an interior designer. Transform
 // the game's forecast and inventory/price strategy into a transparent rule.
 let fixture="photo",reason="브랜드의 분위기를 살리고 사진을 남길 수 있는 공간을 추천해요.";
 if(s.stock<12){fixture="lounge";reason="재고가 적어요. 추가 방문을 과하게 유도하기보다 만족도를 높이는 공간이 좋아요."}
 else if(t.val>=115&&s.stock>=18){fixture="display";reason=cat(s.cat).name+" 수요 지수 "+t.val+" · 재고 "+s.stock+"개. 상품이 충분하므로 시즌 진열대로 수요 기회를 살려 보세요."}
 else if(t.val<95){fixture="lounge";reason=cat(s.cat).name+" 수요 지수가 "+t.val+"로 낮아요. 휴식 공간으로 만족도를 높이는 전략을 추천해요."}
 else if(s.pricing>1){fixture="photo";reason="프리미엄 판매가를 선택했으니 상품의 분위기를 전달하는 포토 스튜디오가 잘 맞아요."}
 return {theme,fixture,reason,source:realData()?"GenRank.com 주간 AI 추천 지수 기반":"체험 모드의 가상 추천 지수 기반"};
}
let studioDraft=null,studioSlot=-1;
function studioCost(s,d){const old=interiorOf(s);return (old.theme===d.theme?0:themeInfo(d.theme).price)+(old.fixture===d.fixture?0:fixtureInfo(d.fixture).price)}
function showStudio(i,keep=false){
 if(running){notify("영업 종료 후 인테리어를 변경할 수 있어요.");return}
 const s=S.slots[i];if(!s){storeModal(i);return}
 if(!keep||studioSlot!==i){studioSlot=i;studioDraft={...interiorOf(s)}}
 const now=interiorOf(s),d=studioDraft,rec=calculatedRecommendation(s),cost=studioCost(s,d),fi=fixtureInfo(d.fixture);
 showModal('<div class="studio-head"><span class="overline">INTERIOR STUDIO · '+slotLabel(i)+'</span><h2 id="modalTitle">'+brand(s.id).kr+' 인테리어</h2><p>색상과 가구를 고른 뒤 미리보기에서 확인하세요.</p></div><div class="studio-preview"><canvas id="studioCanvas" width="432" height="288" aria-label="선택한 매장 인테리어 미리보기"></canvas><span>미리보기 · 실제 매장에 적용</span></div><div class="studio-ai"><div><b>AI 트렌드 스타일 추천</b><small>'+escapeHTML(rec.source)+'</small></div><p>'+escapeHTML(rec.reason)+'</p>'+briefSource(demand(s.cat).source)+'<button class="secondary" data-design-rec="'+i+'">추천 조합 미리보기</button></div><h3>색상 테마</h3><div class="theme-grid">'+THEMES.map(t=>'<button class="theme-choice '+(d.theme===t.id?"selected":"")+'" data-design-theme="'+t.id+'" aria-pressed="'+(d.theme===t.id)+'"><span class="theme-swatches">'+t.colors.map(c=>'<i style="background:'+c+'"></i>').join("")+'</span><b>'+t.name+'</b><small>'+ (now.theme===t.id?"현재 적용":t.price?won(t.price):"무료")+'</small></button>').join("")+'</div><h3>가구 배치</h3><div class="fixture-grid">'+FIXTURES.map(f=>'<button class="fixture-choice '+(d.fixture===f.id?"selected":"")+'" data-design-fixture="'+f.id+'" aria-pressed="'+(d.fixture===f.id)+'">'+iconMarkup(f.icon,24)+'<b>'+f.name+'</b><small>'+f.desc+'</small><em>'+(f.demand?"수요 +"+Math.round(f.demand*100)+"%":"수요 기본")+(f.mood?" · 만족도 +"+f.mood:"")+'</em><span>'+(now.fixture===f.id?"현재 적용":f.price?won(f.price):"무료")+'</span></button>').join("")+'</div><div class="studio-summary"><div><small>예상 수요 보정</small><b>+'+Math.round(fi.demand*100)+'%</b></div><div><small>매장 만족도 기여</small><b>+'+fi.mood+'</b></div><div><small>설치 비용</small><b>'+won(cost)+'</b></div></div><p class="text-data">추천은 AI 추천 순위에서 파생한 게임 규칙이에요. GenRank가 인테리어 자체를 생성하거나 추천하는 것은 아니에요. 만족도 보너스는 운영 매장 평균으로 반영됩니다.</p><div class="modal-actions"><button class="secondary" data-action="close">취소</button><button class="primary" data-design-apply="'+i+'" '+(cost>S.cash?"disabled":"")+'>적용하기 · '+won(cost)+'</button></div>');
 const virtual={...S,running:false,slots:S.slots.map((x,j)=>j===i?{...x,interior:{...d}}:x)};
 Art.drawInterior($("#studioCanvas"),virtual,i,null,0);
}
function applyStudio(i){
 if(running||i!==studioSlot||!S.slots[i]||!studioDraft)return;
 let s=S.slots[i],cost=studioCost(s,studioDraft);if(!spend(cost))return;
 const change=JSON.stringify(interiorOf(s))!==JSON.stringify(studioDraft);
 s.interior={...studioDraft};if(change)S.xp+=10;
 save();closeModal();view="mall";place={type:"shop",floor:Math.floor(i/2),slot:i};resetAvatar();render();notify(change?"매장 인테리어를 새로 꾸몄어요!":"현재 인테리어를 유지했어요.");beep(760);
}
function trafficValues(){let sh=S.shift;return {entered:sh?.visitors||0,exited:sh?.departed||0,inside:Math.max(0,(sh?.visitors||0)-(sh?.departed||0))}}
function trafficMarkup(){let t=trafficValues();return '<div class="traffic-bar" aria-label="오늘 고객 이동"><div><i class="traffic-dot in-dot"></i><span>전체 입장</span><b data-traffic-in>'+t.entered+'명</b></div><div><i class="traffic-dot now-dot"></i><span>백화점 안</span><b data-traffic-inside>'+t.inside+'명</b></div><div><i class="traffic-dot out-dot"></i><span>퇴장</span><b data-traffic-out>'+t.exited+'명</b></div></div>'}
function refreshTraffic(){let t=trafficValues();for(let [a,k] of [["in","entered"],["inside","inside"],["out","exited"]])$$("[data-traffic-"+a+"]").forEach(el=>el.textContent=t[k]+"명")}
function streetActivities(){
 let out=dailyOutreach(),done=(out.greet?1:0)+(out.promo?1:0);
 return '<div class="street-notice"><div class="street-notice-title"><div><span class="overline">TOWN NOTICE</span><h2>오늘의 거리 활동</h2></div><span class="street-stamps">'+done+' / 2</span></div><div class="activity-grid"><button class="activity-choice" data-action="street-promo" '+(out.promo||running||S.cash<12000?"disabled":"")+'>'+iconMarkup("trend",32)+'<span><b>봄빛 전단 홍보</b><small>오늘 전체 수요 +10% · '+won(12000)+'</small></span><em>'+(out.promo?"완료":running?"마감 후":"홍보하기")+'</em></button><button class="activity-choice" data-action="street-greet" '+(out.greet?"disabled":"")+'>'+iconMarkup("bag",32)+'<span><b>손님에게 인사</b><small>오늘 만족도 +5 · 무료</small></span><em>'+(out.greet?"완료":"인사하기")+'</em></button></div><p class="text-data">두 가지를 완료하면 점장 경험치 +15. 개점 전 홍보로 오늘 수요를 높일 수 있어요.</p></div>'
}
function streetAct(task){
 const out=dailyOutreach();if(out[task])return;
 if(task==="promo"){if(running){notify("홍보는 개점 전에 할 수 있어요.");return}if(!spend(12000))return;out.promo=true;notify("홍보 전단을 배포했어요. 오늘 전체 수요 +10%!")}
 else{out.greet=true;if(running&&S.shift){S.shift.mood=cap(S.shift.mood+5,0,100);shiftLog("점장이 손님에게 직접 인사했어요.","good")}notify("손님에게 인사했어요. 오늘 만족도 +5!")}
 if(out.promo&&out.greet&&!out.reward){out.reward=true;S.xp+=15;notify("거리 활동 완료! 점장 경험치 +15")}
 save();render();beep(680);
}
function enterStreet(){
 closeModal();view="mall";place={type:"street",floor:0,slot:0};resetAvatar(270,227);render();beep(520)
}
function renderStreet(){
 const out=dailyOutreach();
 $("#content").innerHTML='<div class="world-panel"><div class="world-nav"><button class="mini" data-action="overview">백화점 전경</button><button class="mini selected" data-action="street">봄빛 거리</button><button class="mini" data-lobby="0">1층 로비</button></div><div class="scene scene-dot scene-inside street-scene"><div class="world-frame"><canvas id="insideCanvas" width="432" height="288" aria-label="걸어 다닐 수 있는 봄빛 거리와 백화점 입구"></canvas><button class="portal street-door" style="--px:42%;--py:48%;--pw:16%;--ph:17%" data-lobby="0" aria-label="백화점 정문으로 들어가기"><span>정문 입장</span></button><button class="portal street-kiosk" style="--px:14%;--py:63%;--pw:10%;--ph:16%" data-action="street-notice" aria-label="거리 게시판 보기"><span>게시판</span></button><div class="player-tag" id="playerTag">점장</div></div></div>'+trafficMarkup()+'<div class="inside-controls"><div class="move-controls" aria-label="캐릭터 이동"><button data-move="up" aria-label="위로 이동">▲</button><div><button data-move="left" aria-label="왼쪽 이동">◀</button><button data-move="down" aria-label="아래로 이동">▼</button><button data-move="right" aria-label="오른쪽 이동">▶</button></div></div><span class="walk-hint">바닥을 누르거나 방향키로 이동<br><small>정문 · 거리 게시판을 찾아보세요</small></span><button class="primary interact-btn" data-action="interact">상호작용</button></div></div>'+streetActivities();
 paintIcons($("#content"));$("#insideCanvas").addEventListener("pointerdown",e=>{let r=e.currentTarget.getBoundingClientRect();setTarget((e.clientX-r.left)/r.width*432,(e.clientY-r.top)/r.height*288)});drawScene()
}

function predicted(s,i,indexOverride){const b=brand(s.id),t=demand(s.cat),neighbor=S.slots[i%2===0?i+1:i-1],synergy=neighbor&&neighbor.cat!==s.cat?1.11:neighbor?0.90:1;return Math.round((8+(Number.isFinite(indexOverride)?indexOverride:t.val)/11)*b.quality*(1+(s.level-1)*.27)*(1+Math.min(S.pop,100)/180)*(s.pricing===.85?1.21:s.pricing===1.2?.72:1)*synergy*designDemand(s)*(dailyOutreach().promo?1.1:1))}

function chapterStats(){return RankEndings.stats(S)}
function chapterDirection(){return RankEndings.PATHS.find(p=>p.id===S.chapter.direction)||RankEndings.PATHS[0]}
function termTrack(n){return '<div class="term-track" aria-label="영업일 '+n+' / 7">'+Array.from({length:7},(_,i)=>'<i class="'+(i<n?"done":"")+'"></i>').join("")+'</div>'}
function chapterTerm(){let c=S.chapter,n=chapterStats().days;return '<section class="story-term"><div class="story-term-head"><b>점장 평가 · '+c.number+'기</b><small>'+n+' / 7일</small></div>'+termTrack(n)+'<button class="secondary" data-action="'+(c.result?"ending-open":"ending-journal")+'">'+(c.result?"본사 평가 결과 확인":"점장 일지 · "+chapterDirection().name)+'</button></section>'}
function endingStats(s){return '<div class="ending-results"><div><small>기간 영업 이익</small><b>'+won(s.profit)+'</b></div><div><small>평균 만족도</small><b>'+s.mood+'점</b></div><div><small>방문객</small><b>'+fmt(s.visitors)+'명</b></div><div><small>일일 목표</small><b>'+s.missions+' / '+s.days+'</b></div><div><small>운영 매장</small><b>'+s.stores+'개</b></div><div><small>인테리어 매장</small><b>'+s.designed+'개</b></div></div>'}
function canRecover(){
 if(S.slots.some(x=>x?.stock>0))return true;
 if(S.slots.some(x=>x&&S.cash>=brand(x.id).cost))return true;
 return S.slots.slice(0,S.floors*2).some(x=>!x)&&BRANDS.some(b=>!S.slots.some(x=>x?.id===b.id)&&S.cash>=b.fee);
}
function recordEnding(emergency=false){
 const result=RankEndings.evaluate(S,emergency);
 if(!result)return null;
 if(!S.chapter.result){
  S.chapter.result=result;
  const old=S.endingArchive[result.id];
  S.endingArchive[result.id]={...result,count:(old?.count||0)+1};
  save();
 }
 return S.chapter.result;
}
function showEnding(id,active=false){
 const result=active?S.chapter.result:S.endingArchive[id],e=RankEndings.get(result?.id||id);if(!result||!e)return;
 const live=active&&S.chapter.result?.id===id,n=Object.keys(S.endingArchive).length;
 showModal('<div class="ending-epilogue-view" style="--ending-accent:'+e.color+'"><span class="overline">EPILOGUE · '+e.tag+'</span><h2 id="modalTitle" class="ending-title">'+e.name+'</h2><figure class="ending-cover"><canvas id="endingArt" width="432" height="288" aria-label="'+e.name+' 픽셀 엔딩 장면"></canvas><figcaption><span>RANK MART · '+String(result.number).padStart(2,"0")+'기</span><span>'+n+' / 7 수집</span></figcaption></figure><div class="ending-dialog"><b>'+e.speaker+'</b><p>'+e.line+'</p></div><p class="ending-epilogue">'+e.epilogue+'</p>'+endingStats(result.stats)+'<div class="ending-mini-note">'+(result.emergency?"영업을 재개할 수 없어 조기 평가가 이루어졌어요. ":"DAY "+result.startDay+'–'+result.endDay+' 운영 결과입니다. ')+(live?"엔딩을 도감에 기록했어요.":"발견한 엔딩을 다시 보고 있어요.")+'</div><div class="ending-actions">'+(live?(!result.emergency&&canRecover()?'<button class="primary" data-action="ending-next">다음 시즌 운영 계속하기</button>':'')+'<button class="secondary" data-action="ending-journal">엔딩 도감</button><button class="secondary" data-action="ending-replay">새로운 발령으로 다시 시작</button>':'<button class="primary" data-action="ending-journal">엔딩 도감으로 돌아가기</button>')+'</div></div>');
 EndingArt.draw($("#endingArt"),e,{...S,...result.visual,running:false});
}
function endingJournal(){
 const c=S.chapter,stats=chapterStats(),selected=chapterDirection(),changeable=!running&&!c.result&&stats.days<3,unlocked=Object.keys(S.endingArchive).filter(k=>RankEndings.get(k)).length;
 showModal('<div class="ending-panel"><div class="ending-head"><div><span class="overline">MANAGER JOURNAL</span><h2 id="modalTitle">점장의 기록</h2></div><button class="mini" data-action="close">닫기</button></div><div class="story-term"><div class="story-term-head"><b>'+c.number+'기 평가 · 7일 운영</b><small>'+stats.days+' / 7일</small></div>'+termTrack(stats.days)+'</div><p>영업 7일을 마치면 본사에서 백화점을 평가해요. 실제 운영 기록으로 엔딩이 정해지며, 같은 결과를 다시 보거나 다음 시즌에 다른 엔딩에 도전할 수 있어요.</p>'+endingStats(stats)+'<h3>나의 운영 방향</h3><p>'+ (changeable?"처음 3일 동안 방향을 변경할 수 있어요. 여러 조건을 달성하면 원하는 방향의 엔딩이 우선해요.":"운영 방향이 확정되었어요. 목표 조건을 달성하면 해당 엔딩이 우선됩니다.")+'</p><div class="story-paths">'+RankEndings.PATHS.map(p=>'<button class="story-path '+(selected.id===p.id?"selected":"")+'" data-story-path="'+p.id+'" aria-pressed="'+(selected.id===p.id)+'" '+(!changeable?"disabled":"")+'>'+iconMarkup(p.icon,24)+'<span><b>'+p.name+'</b><small>'+p.desc+'</small></span></button>').join("")+'</div><div class="ending-mini-note">단, 전체 평가에서 최우수 조건을 달성하면 대표 매장 엔딩이 우선하고, 운영을 지속하기 어려운 경우에는 휴점 엔딩이 나와요.</div><div class="ending-head"><div><h3>엔딩 도감</h3><small>'+unlocked+' / 7 발견</small></div></div><div class="ending-grid">'+RankEndings.ENDINGS.map(e=>{const own=S.endingArchive[e.id];return '<article class="ending-card '+(own?"":"locked")+'"><canvas width="432" height="288" data-ending-art="'+e.id+'" data-locked="'+(!own)+'" aria-label="'+(own?e.name:"미발견 편지")+'"></canvas><div class="ending-card-copy"><b>'+(own?e.name:"미발견 엔딩")+'</b><small>'+e.hint+'</small>'+(own?'<button class="secondary" data-ending-id="'+e.id+'">엔딩 다시 보기</button>':'')+'</div></article>'}).join("")+'</div><div class="ending-actions">'+(c.result?'<button class="primary" data-action="ending-open">현재 시즌 평가 보기</button>':'<button class="primary" data-action="close">운영 계속하기</button>')+'</div></div>');
 $$("[data-ending-art]").forEach(canvas=>EndingArt.draw(canvas,RankEndings.get(canvas.dataset.endingArt),{...S,...S.endingArchive[canvas.dataset.endingArt]?.visual},canvas.dataset.locked==="true"));
}
function chooseDirection(id){if(running||S.chapter.result||chapterStats().days>=3||!RankEndings.PATHS.some(p=>p.id===id))return;S.chapter.direction=id;save();render();endingJournal()}
function finishChapterAction(){if(!S.chapter.result)return;showEnding(S.chapter.result.id,true)}
function nextTerm(){if(running||!S.chapter.result||S.chapter.result.emergency||!canRecover())return;S.chapter=RankEndings.create(S.day,S.chapter.number+1);save();closeModal();view="mall";place.type="exterior";render();notify("다음 시즌을 시작합니다. 운영 자산과 엔딩 도감은 유지돼요.")}
function replayEnding(){
 if(running)return;
 showModal('<span class="overline">NEW APPOINTMENT</span><h2 id="modalTitle">새로운 발령을 받을까요?</h2><p>다시 DAY 01부터 시작합니다. 지금까지 모은 엔딩 도감과 효과음 설정은 유지되지만, 운영 자금·매장·영업 기록은 초기화됩니다.</p><div class="ending-actions"><button class="secondary" data-action="ending-open">돌아가기</button><button class="primary" data-action="ending-replay-confirm">새롭게 시작</button></div>');
}
function emergencyEnding(){if(running||canRecover()||S.chapter.result)return;recordEnding(true);render();finishChapterAction()}

function iconMarkup(kind,size=24,cl=""){return '<canvas class="'+cl+'" data-icon="'+kind+'" width="'+size*3+'" height="'+size*3+'"></canvas>'}
function paintIcons(root=document){root.querySelectorAll("canvas[data-icon]").forEach(el=>Art.icon(el,el.dataset.icon))}
function notify(msg){clearTimeout(toastTimer);$("#toast").textContent=msg;$("#toast").classList.add("show");toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2600)}
function beep(freq=520){if(!S.sound)return;try{const ac=new(window.AudioContext||window.webkitAudioContext)();const osc=ac.createOscillator(),gain=ac.createGain();osc.type="triangle";osc.frequency.value=freq;gain.gain.value=.035;osc.connect(gain);gain.connect(ac.destination);osc.start();gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.18);osc.stop(ac.currentTime+.19);osc.onended=()=>ac.close()}catch(e){}}
function canSpend(n){if(running){notify("영업 중에는 매장을 변경할 수 없어요.");return false}if(S.cash<n){notify("운영 자금이 부족해요.");return false}return true}
function spend(n){if(!canSpend(n))return false;S.cash-=n;save();return true}
function showModal(html){modalReturn=document.activeElement;$("#modalBody").innerHTML=html;$("#modal").hidden=false;paintIcons($("#modal"));$("#modalClose").focus()}
function closeModal(){if(!$("#modal").hidden){$("#modal").hidden=true;modalReturn?.focus?.();modalReturn=null;if(!running&&marketPending){applyPendingMarket();render()}}}
function go(v){if(!TITLES[v])return;view=v;if(v==="mall"){place.type="exterior";path=[]}filter="all";render();beep(500)}
function slotLabel(i){return (Math.floor(i/2)+1)+"F · "+(i%2===0?"A":"B")}
function goals(){return [{id:"visitors",name:"고객 100명 방문",target:100,value:S.visitors,reward:50000},{id:"revenue",name:"누적 매출 150만원",target:1500000,value:S.revenue,reward:100000},{id:"brand",name:"신규 브랜드 1개 입점",target:1,value:S.added,reward:40000}]}
function checkGoals(){for(const g of goals())if(g.value>=g.target&&!S.claimed.includes(g.id)){S.claimed.push(g.id);S.cash+=g.reward;S.xp+=25;notify("목표 달성! "+g.name+" · "+won(g.reward));beep(840)}}
function header(){
 $("#app").dataset.view=view; $("#level").textContent="LV."+String(1+Math.floor(S.xp/100)).padStart(2,"0");$("#xp").style.width=(S.xp%100||4)+"%";$("#cash").textContent=won(S.cash);$("#pop").textContent=S.pop;
 $("#day").textContent="DAY "+String(S.day).padStart(2,"0");$("#season").textContent=["봄","여름","가을","겨울"][Math.floor((S.day-1)/7)%4]+" · "+(running?"영업 중":"준비 중");$("#title").textContent=view==="mall"&&place.type!=="exterior"?(place.type==="street"?"봄빛 거리":place.type==="lobby"?String(place.floor+1)+"층 로비":(S.slots[place.slot]?brand(S.slots[place.slot].id).kr:"빈 매장")):TITLES[view];$(".section-bar .overline").textContent={desk:"WEEKLY MANAGER BRIEF",mall:"MY STORE",trend:"MARKET INSIGHTS",brands:"BRAND MARKET",decor:"STORE DESIGN",collection:"COLLECTION",report:"DAILY REPORT"}[view];$("#phase").innerHTML="<i></i> "+(running?"영업 중":"영업 준비 중");$("#phase").classList.toggle("live",running);$("#speech").textContent=running&&S.shift?(S.shift.status==="choice"?"점장님, "+SHIFT_NAMES[S.shift.stage]+"에 중요한 일이 생겼어요. 운영 상황을 확인해 주세요.":"지금 손님들이 구매하고 있어요. 품절에 대비해 재고를 살펴보세요."):view==="mall"&&place.type!=="exterior"?(place.type==="street"?"손님들이 정문을 오가고 있어요. 게시판에서 오늘의 활동을 확인하세요.":place.type==="lobby"?"점장님, 원하는 매장 문을 눌러 입장하세요.":"직접 매장을 둘러보고, 인테리어와 재고를 관리하세요."):MESSAGES[view];$$("nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 $("#storeCount").textContent=S.slots.filter(Boolean).length+"개 매장 운영";$("#open").disabled=false;$("#open").querySelector("b").textContent=running?"영업 상황 확인":"영업 준비하기";$("#open").querySelector("small").textContent=running?"LIVE SHIFT":"MORNING BRIEFING";$("#openingLabel").textContent=running?"NOW OPEN · "+SHIFT_TIMES[S.shift?.stage??0]:"OPENING TIME · 10:00";$("#openhint").textContent=running?"손님 상황에 맞춰 운영 전략과 긴급 입고를 선택하세요.":S.slots.some(s=>s&&s.stock>0)?"아침 브리핑에서 오늘의 운영 방침을 선택하세요.":"판매하려면 먼저 상품을 입고하세요.";if(!running&&S.chapter.result){$("#open").querySelector("b").textContent="본사 평가 확인";$("#open").querySelector("small").textContent="EPILOGUE";$("#openingLabel").textContent="SEASON COMPLETE";$("#openhint").textContent="운영 결과에 따라 엔딩이 열렸어요."}
}
function line(canvas,rows,large=false){if(!canvas)return;const dpr=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth||canvas.width,h=canvas.clientHeight||canvas.height;canvas.width=Math.max(80,Math.round(w*dpr));canvas.height=Math.max(35,Math.round(h*dpr));let c=canvas.getContext("2d");c.scale(dpr,dpr);const l=large?34:27,r=8,t=7,b=18,ww=w-l-r,hh=h-t-b; c.clearRect(0,0,w,h);c.font=(large?"11":"9")+"px Arial";c.textBaseline="middle";for(let v of [60,100,140,180]){let y=t+(180-v)/120*hh;c.strokeStyle="#e2e6d9";c.beginPath();c.moveTo(l,y);c.lineTo(w-r,y);c.stroke();c.fillStyle="#879181";c.textAlign="right";c.fillText(v,l-4,y)} for(let j=0;j<5;j++){let x=l+ww*j/4;c.fillStyle="#879181";c.textAlign="center";c.fillText(j===4?"오늘":"D-"+(4-j),x,h-6)}for(const row of rows){c.beginPath();row.track.forEach((v,i)=>{let x=l+ww*i/4,y=t+(180-v)/120*hh;i?c.lineTo(x,y):c.moveTo(x,y)});c.lineWidth=large?2.5:1.8;c.strokeStyle=row.color;c.stroke();row.track.forEach((v,i)=>{let x=l+ww*i/4,y=t+(180-v)/120*hh;c.beginPath();c.arc(x,y,large?3:2,0,Math.PI*2);c.fillStyle="#fffaf4";c.fill();c.strokeStyle=row.color;c.lineWidth=1.5;c.stroke()})}}
function spark(el,arr,color){const c=el.getContext("2d"),w=el.width,h=el.height;let min=Math.min(...arr)-6,max=Math.max(...arr)+6;c.clearRect(0,0,w,h);c.beginPath();arr.forEach((v,i)=>{let x=3+i*(w-6)/4,y=h-3-(v-min)/(max-min)*(h-6);i?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=color;c.lineWidth=1.8;c.stroke();for(let i=0;i<arr.length;i++){let x=3+i*(w-6)/4,y=h-3-(arr[i]-min)/(max-min)*(h-6);c.fillStyle=color;c.fillRect(x-1,y-1,3,3)}}
function deltaText(n){return (n>=0?"▲ +":"▼ ")+n+"%"}
function renderRight(){
 let ts=trends(),live=realData();$("#models").innerHTML=live?'<span class="market-mini-live">AI 종합 순위 기반 · 게임 수요</span>':MODELS.map((m,i)=>'<button data-model="'+i+'" class="'+(i===model?"active":"")+'">'+m+'</button>').join("");
 $("#quickTrends").innerHTML=ts.map((t,i)=>'<div class="trend-row"><span class="rank r'+(i+1)+'">'+(i+1)+'</span>'+iconMarkup(t.id,24,"icon")+'<strong>'+t.name+'</strong><span class="delta '+(t.delta>=0?"up":"down")+'">'+deltaText(t.delta)+'</span>'+(live?'<span class="market-index">'+t.val+'</span>':'<canvas class="spark" width="65" height="25" data-spark="'+t.id+'"></canvas>')+'</div>').join("");
 const top=ts[0],div=ts.reduce((a,b)=>a.spread>b.spread?a:b);$("#insight").innerHTML=live?'<b>이번 주 운영 인사이트</b>'+top.name+' 게임 수요 지수 '+top.val+'<br>'+(top.source?'GenRank 관측 상위: '+escapeHTML(top.source.rows[0].name):'해당 카테고리 자료 없음')+'. 입점 전략에 활용하세요.':'<b>오늘의 인사이트</b>'+top.name+' 수요 1위 · 지수 '+top.val+'<br>의견 격차 최대: '+div.name+' '+div.spread+'p. 입점 전 비교하세요.'; $("#marketNote").innerHTML=live?'<a href="https://www.genrank.com/data?hl=ko" target="_blank" rel="noopener noreferrer">출처: GenRank.com</a> · '+escapeHTML(marketLabel()):escapeHTML(marketLabel());
 const picks=BRANDS.filter(b=>!S.slots.some(s=>s?.id===b.id)).sort((a,b)=>demand(b.cat).val*b.quality-demand(a.cat).val*a.quality).slice(0,3);
 $("#picks").innerHTML=picks.length?picks.map(b=>'<button class="pick" data-brand="'+b.id+'">'+iconMarkup("brand:"+b.id,32)+'<span class="pickinfo"><strong>'+b.name+'</strong><small>'+cat(b.cat).name+' · '+won(b.fee)+'</small></span><span class="delta '+(demand(b.cat).delta>=0?"up":"down")+'">'+deltaText(demand(b.cat).delta)+'</span></button>').join(""):'<div class="text-data">모든 브랜드가 입점 중이에요.</div>';
 paintIcons($(".right"));$$("[data-spark]").forEach(c=>{let t=ts.find(t=>t.id===c.dataset.spark);spark(c,t.track,t.delta>=0?"#b96c7e":"#679889")})
}
function renderFooter(){let g=goals();$("#goal-count").textContent=g.filter(x=>x.value>=x.target).length+"/3";$("#goals").innerHTML=g.map(x=>'<div class="goal '+(x.value>=x.target?"done":"")+'"><span class="check">'+(x.value>=x.target?"✓":"")+'</span><span>'+x.name+'</span><em>'+ (x.id==="revenue"?Math.round(Math.min(x.value,x.target)/10000)+"만":fmt(Math.min(x.value,x.target)))+'/'+(x.id==="revenue"?"150만":fmt(x.target))+'</em></div>').join("");let rows=trends(S.day,0).slice(0,4);if(realData()){ $("#chartTitle").textContent="게임 수요 · "+realData().week+" 주";$("#miniChart").hidden=true;$("#chartLegend").hidden=true;$("#marketBars").hidden=false;$("#marketBars").innerHTML=rows.map(x=>'<div><b>'+x.name+'</b><span><i style="width:'+Math.round(x.val/150*100)+'%;background:'+x.color+'"></i></span><strong>'+x.val+'</strong></div>').join("");return;} $("#chartTitle").textContent="주간 트렌드";$("#miniChart").hidden=false;$("#chartLegend").hidden=false;$("#marketBars").hidden=true;$("#chartLegend").innerHTML=rows.map(x=>'<span class="legend"><i style="background:'+x.color+'"></i>'+x.name+'</span>').join("");line($("#miniChart"),rows)}
function renderMall(){
 if(place.type==="street"){renderStreet();return}if(place.type!=="exterior"){renderInside();return}
 const seasons=["봄빛 거리","여름빛 거리","가을빛 거리","겨울빛 거리"];
 const rooms=[2,1,0].flatMap(f=>[0,1].map(k=>{
  let i=f*2+k,s=S.slots[i],locked=f>=S.floors, r=Art.room(i);
  let style='--room-x:'+(r.x/432*100)+'%;--room-y:'+(r.y/288*100)+'%;--room-w:'+(r.w/432*100)+'%;--room-h:'+(r.h/288*100)+'%;';
  return '<button class="room-button '+(locked?'locked':s?'occupied':'available')+' '+(i===S.selected&&!locked?'selected':'')+'" style="'+style+'" '+(locked?'data-action="expand"':'data-enter="'+i+'"')+' aria-label="'+(locked?'3층 확장':slotLabel(i)+' '+(s?brand(s.id).kr+' 매장 입장':'빈 매장 입장'))+'"><span class="room-plaque">'+(locked?'확장 가능':s?brand(s.id).kr:'＋ 신규 입점')+'</span>'+(s&&!locked?'<span class="room-stock '+(s.stock===0?'no-stock':'')+'">'+s.stock+'</span>':'')+'</button>';
 })).join("");
 const floorChips=[2,1,0].map(f=>'<button class="floor-pin '+(Math.floor(S.selected/2)===f?'selected':'')+'" style="top:'+((Art.room(f*2).y+21)/288*100)+'%" data-lobby="'+f+'" aria-label="'+(f+1)+'층 '+(f>=S.floors?'확장':'관리')+'"><b>'+(f+1)+'F</b></button>').join("");
 const html='<div class="scene-toolbar"><div><span class="scene-indicator"></span><b>'+seasons[Math.floor((S.day-1)/7)%4]+'</b><span class="scene-day">DAY '+String(S.day).padStart(2,"0")+'</span></div><div class="scene-tools"><button class="mini street-btn" data-action="street">거리로 나가기</button><button class="mini entry-btn" data-lobby="0">백화점 입장</button><button class="mini" data-action="expand" '+(S.floors>=3?'disabled':'')+'>'+(S.floors>=3?"3층 운영 중":"＋ 층 확장")+'</button></div></div><div class="scene scene-dot" id="scene"><div class="world-frame"><canvas id="mallCanvas" width="432" height="288" aria-label="도트 그래픽 백화점"></canvas>'+rooms+floorChips+'<div class="mall-progress '+(running?"visible":"")+'"><b id="run-text">손님 입장 중…</b><div class="progress-track"><i id="run-bar" style="width:0"></i></div></div></div></div>'+trafficMarkup()+'<div class="store-list-heading"><b>운영 매장</b><span>'+S.slots.filter(Boolean).length+' / '+S.floors*2+'개 · 건물은 입장, 아래 카드는 관리</span></div><div class="storebar">'+S.slots.slice(0,S.floors*2).map((s,i)=>'<button class="store-slot '+(s?"":"empty")+' '+(i===S.selected?"selected":"")+'" data-slot="'+i+'">'+iconMarkup(s?"brand:"+s.id:"bag",32)+'<span><small>'+slotLabel(i)+'</small><strong>'+(s?brand(s.id).kr:"빈 매장")+'</strong><small class="inventory '+(s&&s.stock<10?"low":"")+'">'+(s?"재고 "+s.stock+"개":"신규 입점")+'</small></span></button>').join("")+'</div>';
 $("#content").innerHTML=html;paintIcons($("#content"));drawScene();
}
function resetAvatar(x=216,y=251){avatar={x,y,dir:"down",moving:false};path=[];keys.clear();holdDir=null;}
function enterLobby(f=0){
 if(f>=S.floors){expandModal();return}
 closeModal();view="mall";place={type:"lobby",floor:f,slot:f*2};resetAvatar();render();beep(560)
}
function enterShop(i){
 if(i>=S.floors*2){expandModal();return}
 closeModal();S.selected=i;view="mall";place={type:"shop",floor:Math.floor(i/2),slot:i};resetAvatar();render();beep(620)
}
function leaveInterior(){
 if(place.type==="shop"){enterLobby(place.floor);return}
 if(place.type==="lobby"){enterStreet();return}
 place.type="exterior";resetAvatar();view="mall";render()
}
function floorTabs(){return '<div class="floor-tabs" aria-label="층 선택">'+[0,1,2].map(f=>'<button class="pill '+(f===place.floor?"on":"")+'" data-lobby="'+f+'">'+(f+1)+'층'+(f>=S.floors?" · 잠김":"")+'</button>').join("")+'</div>'}
function renderInside(){
 const lobby=place.type==="lobby",f=place.floor,i=place.slot,s=S.slots[i],b=s?brand(s.id):null;
 let html='<div class="scene-toolbar inside-toolbar"><button class="mini" data-action="leave-inside">'+(lobby?"거리로 나가기":"복도로 돌아가기")+'</button>'+floorTabs()+'</div><div class="scene scene-dot scene-inside"><div class="world-frame"><canvas id="insideCanvas" width="432" height="288" aria-label="'+(lobby?"이동 가능한 백화점 로비":"이동 가능한 매장 실내")+'"></canvas>';
 if(lobby){
  html+=[0,1].map(k=>{let n=f*2+k,sl=S.slots[n],br=sl?brand(sl.id):null;return '<button class="portal" style="--px:'+(k?66.9:11.8)+'%;--py:14%;--pw:21.3%;--ph:24.4%" data-enter="'+n+'" aria-label="'+(br?br.kr:"빈 매장")+' 입장"><span>'+ (br?br.kr:"빈 매장")+'</span></button>'}).join("");
  html+='<button class="portal portal-exit" style="--px:43%;--py:88%;--pw:14%;--ph:9%" data-action="leave-inside" aria-label="백화점 밖으로 나가기"><span>출구</span></button>';
  html+='<button class="portal portal-elevator" style="--px:42%;--py:12%;--pw:16%;--ph:26%" data-action="elevator" aria-label="엘리베이터 층 선택"><span>엘리베이터</span></button>';
 }else{
  html+='<button class="portal portal-service" style="--px:77%;--py:69%;--pw:15%;--ph:16%" data-slot="'+i+'" aria-label="'+(b?"매장 관리":"브랜드 입점")+'"><span>'+(b?"관리 데스크":"입점하기")+'</span></button>';
 }
 html+='<div class="player-tag" id="playerTag" aria-hidden="true">점장</div></div></div>'+trafficMarkup()+'<div class="inside-controls"><div class="move-controls" aria-label="캐릭터 이동"><button data-move="up" aria-label="위로 이동">▲</button><div><button data-move="left" aria-label="왼쪽 이동">◀</button><button data-move="down" aria-label="아래로 이동">▼</button><button data-move="right" aria-label="오른쪽 이동">▶</button></div></div><span class="walk-hint">바닥을 누르거나 방향키로 이동<br><small>E · 가까운 곳과 상호작용</small></span><button class="primary interact-btn" data-action="interact">상호작용</button></div>';
 if(lobby){
  html+='<div class="store-list-heading"><b>'+ (f+1)+'층 매장 안내</b><span>입장할 매장을 선택하세요</span></div><div class="inside-directory">'+[0,1].map(k=>{let n=f*2+k,sl=S.slots[n],br=sl?brand(sl.id):null;return '<article class="directory-card" data-directory="'+n+'">'+iconMarkup(sl?"brand:"+sl.id:"bag",32)+'<div><small>'+slotLabel(n)+'</small><b>'+(br?br.kr:"신규 입점 가능")+'</b><span>'+(sl?cat(sl.cat).name+" · 재고 "+sl.stock+"개":"빈 매장")+'</span></div><button class="primary" data-enter="'+n+'">입장</button></article>'}).join("")+'</div>';
 }else {
  const capStock=s?60+(s.level-1)*25:0;
  html+='<div class="inside-store-info">'+iconMarkup(b?"brand:"+b.id:"bag",32)+'<div class="inside-store-name"><span>'+slotLabel(i)+' · '+(b?cat(b.cat).name:"신규 매장")+'</span><b>'+(b?b.kr:"입점 대기 중")+'</b><small>'+(b?b.desc:"브랜드를 입점시켜 실내를 채워 보세요.")+'</small></div>'+(s?'<div class="stock-meter"><span>재고 <b>'+s.stock+' / '+capStock+'</b></span><div><i style="width:'+Math.min(100,s.stock/capStock*100)+'%"></i></div></div>':'')+'<button class="primary" data-slot="'+i+'">'+(b?"매장 관리":"브랜드 입점")+'</button></div>'+(s?'<div class="shop-action-row"><button class="secondary" data-design="'+i+'" '+(running?"disabled":"")+'>'+iconMarkup("decor",24)+'<span>인테리어 꾸미기<small>'+themeInfo(interiorOf(s).theme).name+' · '+fixtureInfo(interiorOf(s).fixture).name+'</small></span></button><button class="secondary" data-action="leave-inside">복도로 이동</button></div>':"");
 }
 $("#content").innerHTML=html;paintIcons($("#content"));
 $("#insideCanvas").addEventListener("pointerdown",e=>{let r=e.currentTarget.getBoundingClientRect();setTarget((e.clientX-r.left)/r.width*432,(e.clientY-r.top)/r.height*288)});
 drawScene();
}
function blocked(x,y){
 if(place.type==="street"){if(x<24||x>408||y<190||y>269)return true;const obstacles=[[58,190,50,37],[344,210,32,20],...(S.decor.includes("fountain")?[[190,232,49,24]]:[])];return obstacles.some(r=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3]);}
 if(x<32||x>400||y<117||y>261)return true;
 let a=place.type==="lobby"?[[156,141,113,39],[63,199,37,26],[326,199,38,26]]:[[327,205,68,43],[27,194,31,47],[355,105,39,44]];
 if(place.type==="shop"){if(fixtureInfo(S.slots[place.slot]?.interior?.fixture).id!=="none")a.push([78,201,65,38]);let k=S.slots[place.slot]?.cat;if(k==="perfume"||k==="beauty"||k==="stationery")a.push([94,139,82,41],[260,139,82,41]);else if(k==="dessert")a.push([80,123,141,60],[274,141,91,49]);else if(k==="fashion")a.push([92,128,54,56],[273,128,54,56],[184,119,61,43]);else if(k==="living")a.push([85,127,39,29],[285,127,47,29],[164,135,92,49])}
 return a.some(r=>x>r[0]-3&&x<r[0]+r[2]+3&&y>r[1]-2&&y<r[1]+r[3]+4)
}
// Grid-based BFS keeps tap-to-walk paths out of furniture, including both sides of the info desk.
function setTarget(tx,ty){
 const stride=6,X=place.type==="street"?65:63,Y=place.type==="street"?27:25,originX=30,originY=114;
 let to=(x,y)=>[Math.max(0,Math.min(X-1,Math.round((x-originX)/stride))),Math.max(0,Math.min(Y-1,Math.round((y-originY)/stride)))];
 let point=(a,b)=>({x:originX+a*stride,y:originY+b*stride});
 let start=to(avatar.x,avatar.y),end=to(tx,Math.max(119,Math.min(place.type==="street"?269:261,ty))),target=point(...end);
 if(blocked(target.x,target.y)){let best=Infinity;for(let j=0;j<Y;j++)for(let k=0;k<X;k++){let p=point(k,j),d=(p.x-tx)**2+(p.y-ty)**2;if(!blocked(p.x,p.y)&&d<best){end=[k,j];best=d}}}
 let queue=[start],seen=new Map(),id=(a,b)=>b*X+a;seen.set(id(...start),null);
 let found=false;
 for(let n=0;n<queue.length;n++){let [a,b]=queue[n];if(a===end[0]&&b===end[1]){found=true;break}for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let x=a+dx,y=b+dy,i=id(x,y);if(x<0||x>=X||y<0||y>=Y||seen.has(i))continue;let p=point(x,y);if(blocked(p.x,p.y))continue;seen.set(i,[a,b]);queue.push([x,y])}}
 if(!found){path=[];return}let result=[],v=end;while(v){result.push(point(...v));v=seen.get(id(...v))}result.reverse();path=result.slice(1);if(!path.length&&!blocked(target.x,target.y))path=[target];
}
function stepAvatar(t){
 const dt=Math.min(34,Math.max(0,t-(lastTick||t)));lastTick=t;
 if(view!=="mall"||place.type==="exterior"||!$("#modal").hidden||!$("#intro").hidden){avatar.moving=false;return}
 let dx=0,dy=0,dirs={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 for(let k of [...keys,holdDir])if(dirs[k]){dx+=dirs[k][0];dy+=dirs[k][1]}
 let speed=dt*.115;
 if(dx||dy){path=[];let l=Math.hypot(dx,dy);dx=dx/l*speed;dy=dy/l*speed}
 else if(path.length){let p=path[0],a=p.x-avatar.x,b=p.y-avatar.y,l=Math.hypot(a,b);if(l<=speed){avatar.x=p.x;avatar.y=p.y;path.shift()}else {dx=a/l*speed;dy=b/l*speed}}
 if(dx||dy){if(!blocked(avatar.x+dx,avatar.y))avatar.x+=dx;if(!blocked(avatar.x,avatar.y+dy))avatar.y+=dy;avatar.dir=Math.abs(dx)>Math.abs(dy)?dx>0?"right":"left":dy<0?"up":"down";avatar.moving=true}else avatar.moving=path.length>0;
}
function interact(){
 if(place.type==="street"){if(avatar.x<138){$(".street-notice")?.scrollIntoView({behavior:"smooth",block:"nearest"});notify("거리 게시판에서 홍보와 인사를 선택하세요.");}else if(Math.abs(avatar.x-216)<65&&avatar.y<230)enterLobby(0);else streetAct("greet");return}
 if(place.type==="shop"){storeModal(place.slot);return}
 if(place.type==="lobby"){
  let near=avatar.x,atTop=avatar.y<164;if(avatar.y>236&&Math.abs(near-216)<55){enterStreet();return}
  if(atTop&&near>155&&near<277){elevator();return}
  if(near<171){enterShop(place.floor*2);return}
  if(near>261){enterShop(place.floor*2+1);return}
  elevator();return
 }
 enterLobby(0)
}
function elevator(){showModal('<span class="overline">ELEVATOR</span><h2 id="modalTitle">어느 층으로 갈까요?</h2><div class="floor-pick">'+[0,1,2].map(f=>'<button class="pill '+(f===place.floor?"on":"")+'" data-lobby="'+f+'">'+(f+1)+'층'+(f>=S.floors?" (잠김)":"")+'</button>').join("")+'</div><p>층을 선택하면 해당 로비로 이동합니다.</p>')}
function drawScene(time=performance.now()){
 if(!$("#intro").hidden)Art.drawStory($("#introArt"),storyPage,S,time);
 if(view!=="mall")return;
 const c=$("#mallCanvas"),inside=$("#insideCanvas");if(c)Art.drawMall(c,{...S,running},running?time-runAt:time);
 if(inside){if(place.type==="street")Art.drawStreet(inside,{...S,running},avatar,time);else if(place.type==="lobby")Art.drawLobby(inside,{...S,running},place.floor,avatar,time);else Art.drawInterior(inside,{...S,running},place.slot,avatar,time);
 let tag=$("#playerTag");if(tag){tag.style.left=(avatar.x/432*100)+"%";tag.style.top=((avatar.y-40)/288*100)+"%";}}
}
const STORY=[
 {caption:"본사 · 발령 통지",clock:"08:30",kicker:"PROLOGUE · 인사 발령",title:"새로운 발령이\n도착했어요.",speaker:"본사 인사팀",line:"오늘부로 봄빛 거리의 RANK MART 백화점 점장으로 발령합니다. 작은 상점들에 새로운 활기를 불어넣어 주세요.",button:"발령장을 받다"},
 {caption:"봄빛 거리 · 출근길",clock:"09:30",kicker:"PROLOGUE · 첫 출근",title:"여기가 나의\n백화점이구나.",speaker:"신임 점장",line:"아직 낯선 곳이지만, 멋진 백화점으로 만들고 싶어. 먼저 매장도 둘러보고 트렌드를 살펴봐야겠어.",button:"백화점으로 들어가기"},
 {caption:"1층 로비 · 첫 만남",clock:"09:45",kicker:"PROLOGUE · 첫 만남",title:"점장님,\n기다렸어요!",speaker:"매니저 로지",line:"어서 오세요! 저는 매니저 로지예요. 오늘의 트렌드와 손님 상황은 제가 알려드릴게요. 자, 첫 영업을 준비해 볼까요? 7일 뒤 본사 평가가 있어요. 매일의 선택이 봄빛점의 이야기를 바꿀 거예요.",button:"점장 생활 시작"}
];
let storyPage=0;
function showTitle(){if(running){notify("영업이 끝난 뒤 타이틀 화면으로 돌아갈 수 있어요.");return}closeModal();storyPage=0;$("#intro").hidden=false;$("#app").inert=true;document.body.classList.add("intro-open");renderStory();$("#introStart").focus()}
function renderStory(){
 let p=STORY[storyPage];$("#introCaption").textContent=p.caption;$("#introArt").setAttribute("aria-label",p.caption+" 픽셀 아트");$("#introClock").textContent=p.clock;$("#storyKicker").textContent=p.kicker;$("#introTitle").textContent=p.title;$("#introSpeaker").textContent=p.speaker;$("#introLine").textContent=p.line;$("#introSave").textContent="CHAPTER "+(storyPage+1)+" / 3"+(S.day>1?" · 저장된 DAY "+String(S.day).padStart(2,"0"):"");
 $("#introStart").querySelector("span").firstChild.textContent=storyPage===2&&S.day>1?"이어서 시작하기":p.button;
 $("#storySteps").innerHTML=STORY.map((_,i)=>'<i class="'+(i===storyPage?"current":i<storyPage?"done":"")+'"></i>').join("");
 $("#introBack").hidden=storyPage===0;$("#introSkip").textContent=S.day>1?"저장된 게임 계속":"인트로 건너뛰기";renderIntroEvidence();Art.drawStory($("#introArt"),storyPage,S,performance.now());
}
function hideTitle(){document.body.classList.remove("intro-open");$("#intro").hidden=true;$("#app").inert=false;try{sessionStorage.setItem("rankmart-intro-v7","yes")}catch(e){}}
function startTitle(){if(storyPage<2){storyPage++;renderStory();beep(550);return}finishTitle()}
function finishTitle(){hideTitle();S.introSeen=true;view="desk";place.type="exterior";render();beep(550);$("#title").setAttribute("tabindex","-1");$("#title").focus({preventScroll:true});if(S.day===1&&!S.history.length)notify("로지와 이번 주 실제 순위를 확인하고 첫 매장을 기획하세요.")}

function renderTrend(){
 let ts=trends(),live=realData();
 if(live){
  $("#content").innerHTML='<div class="content-panel"><h2>이번 주 트렌드 리포트</h2><p>실제 AI 추천 순위를 참고해 우리 백화점 수요를 예측해요.</p>'+sourceLine()+'<div class="market-explain"><b>게임 수요 지수 (기준 100)</b><p>각 카테고리의 상위 5개 브랜드 순위 이동과 해당 상위 5개 점수 합계 중 1위의 비중으로 산정한 게임 지수예요. 실제 판매량 또는 공식 GenRank 점수가 아니며, 입점한 가상 브랜드의 예상 판매와 재고 권장량에 반영돼요.</p></div><div class="market-category-grid">'+ts.map(t=>{const src=t.source;return '<article class="market-category"><header>'+iconMarkup(t.id,32)+'<div><strong>'+t.name+'</strong><small>'+(src?escapeHTML(src.name):'자료 미수집')+'</small></div><div class="market-demand"><small>게임 수요</small><b>'+t.val+'</b></div></header><div class="market-meter"><i style="width:'+Math.round(t.val/150*100)+'%;background:'+t.color+'"></i></div>'+(src?'<div class="market-rank-heading"><b>실제 상위 5개</b><span>순위 · 전주 순위 · 점수</span></div><ol class="market-rankings">'+src.rows.slice(0,5).map(row=>'<li><span class="rank">'+row.rank+'</span><strong><a href="'+brandLink(src,row)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(row.name)+'</a></strong><span>'+ (row.previous_rank===null?'—':row.previous_rank+'위')+'</span><b>'+(row.score===null?'—':Number(row.score).toLocaleString("ko-KR",{maximumFractionDigits:1}))+'</b></li>').join("")+'</ol><div class="market-source"><small>출처: GenRank.com · '+escapeHTML(src.week)+(src.methodology?' · v'+escapeHTML(src.methodology.replace(/^v/,"")):'')+'</small><a href="'+categoryLink(src)+'" target="_blank" rel="noopener noreferrer">원본 순위</a></div>':'<p class="text-data">원본 자료가 없어 기준 수요 100으로 운영합니다.</p>')+'</article>'}).join("")+'</div><div class="toolbar"><button class="primary" data-view="desk">순위 변화로 입점 전략 만들기</button></div><div class="text-data">GenRank 점수는 같은 카테고리·같은 에디션 안에서만 비교합니다. 실제 브랜드는 데이터 참고용이며 가상의 입점 브랜드와 제휴 관계가 없습니다.</div></div>';paintIcons($("#content"));return;
 }
$("#content").innerHTML='<div class="content-panel"><h2>트렌드 조사 · 체험 모드</h2><p>모의 AI 추천 지수로 영업 전략을 연습해 보세요.</p>'+sourceLine()+'<div class="toolbar">'+MODELS.map((m,i)=>'<button class="pill '+(i===model?"on":"")+'" data-model="'+i+'">'+m+'</button>').join("")+'</div><table class="trend-table"><thead><tr><th>순위</th><th>카테고리</th><th>수요 지수</th><th>변화</th><th>AI 의견 차이</th></tr></thead><tbody>'+ts.map((t,i)=>'<tr><td><span class="rank r'+(i+1)+'">'+(i+1)+'</span></td><td>'+iconMarkup(t.id,24)+t.name+'</td><td><b>'+t.val+'</b><div class="bar"><i style="width:'+Math.round(t.val/180*100)+'%"></i></div></td><td class="'+(t.delta>=0?"up":"down")+'"><b>'+deltaText(t.delta)+'</b></td><td>'+t.spread+'p</td></tr>').join("")+'</tbody></table><h3 style="font-size:15px;margin-bottom:0">최근 5일 수요 추이</h3><canvas class="large-chart" id="largeChart"></canvas><div class="text-data">기준 수요 100 대비 변화율 · 체험 모드의 가상 데이터입니다.</div></div>';paintIcons($("#content"));line($("#largeChart"),ts,true)
}
function renderBrands(){
 const list=BRANDS.filter(b=>filter==="all"||filter===b.cat).sort((a,b)=>demand(b.cat).val-demand(a.cat).val);
 $("#content").innerHTML='<div class="content-panel"><h2>브랜드를 선택하세요</h2><p>실제 순위로 산출한 게임 수요와 계약비를 비교해 가상 브랜드를 입점시키세요. 입점비에는 초기 재고 18개가 포함됩니다.</p><div class="toolbar">'+[{id:"all",name:"전체"},...CATS].map(c=>'<button class="pill '+(filter===c.id?"on":"")+'" data-filter="'+c.id+'">'+c.name+'</button>').join("")+'</div><div class="grid-cards">'+list.map(b=>{let own=S.slots.some(s=>s?.id===b.id),t=demand(b.cat);return '<article class="product-card"><div class="product-art '+""+'" data-category="'+b.cat+'" style="--tile:'+Art.palette[b.cat]+'55">'+iconMarkup("brand:"+b.id,32)+'<span class="tag">'+cat(b.cat).name+'</span></div><div class="product-body"><b>'+b.name+'</b><small>'+b.kr+'</small><div class="meta"><span>게임 수요 지수</span><strong class="'+(t.delta>=0?"up":"down")+'">'+t.val+'</strong></div><div class="meta"><span>입점비</span><strong>'+won(b.fee)+'</strong></div><button data-brand="'+b.id+'" class="'+(own?"secondary":"primary")+'">'+(own?"매장 관리":"브랜드 계약")+'</button></div></article>'}).join("")+'</div></div>';paintIcons($("#content"))
}
function renderDecor(){$("#content").innerHTML='<div class="content-panel"><h2>나만의 백화점 디자인</h2><p>매장별 테마와 가구를 선택해 손님 경험을 바꾸세요.</p><div class="interior-overview">'+S.slots.slice(0,S.floors*2).map((s,i)=>s?'<article class="interior-card"><canvas data-preview-room="'+i+'" width="432" height="288"></canvas><div><small>'+slotLabel(i)+'</small><b>'+brand(s.id).kr+'</b><span>'+themeInfo(interiorOf(s).theme).name+' · '+fixtureInfo(interiorOf(s).fixture).name+'</span><button class="primary" data-design="'+i+'" '+(running?"disabled":"")+'>꾸미기</button></div></article>':"").join("")+'</div><h3 class="design-exterior-title">백화점 외부 장식</h3><p>설치한 장식은 거리와 백화점에 반영돼요.</p><div class="grid-cards">'+DECORS.map(d=>{let owned=S.decor.includes(d.id);return '<article class="product-card"><div class="product-art" style="--tile:#f4d9e5">'+iconMarkup(d.id,24)+'</div><div class="product-body"><b>'+d.name+'</b><small>'+d.desc+'</small><div class="meta"><span>인기도</span><b class="up">+'+d.pop+'</b></div><div class="meta"><span>설치비</span><b>'+won(d.cost)+'</b></div><button class="'+(owned?"decor-active":"primary")+'" data-decor="'+d.id+'" '+(owned?"disabled":"")+'>'+ (owned?"✓ 설치 완료":"설치하기")+'</button></div></article>'}).join("")+'</div><div class="toolbar"><button class="secondary" data-view="mall">백화점에서 확인</button></div><div class="tipbox">현재 인기도 '+S.pop+'점 · 설치 장식 '+S.decor.length+'/'+DECORS.length+'</div></div>';paintIcons($("#content"));$$("[data-preview-room]").forEach(c=>Art.drawInterior(c,{...S,running:false},Number(c.dataset.previewRoom),null,0))}
function renderCollection(){$("#content").innerHTML='<div class="content-panel"><h2>나의 브랜드 컬렉션</h2><p>한 번이라도 입점한 브랜드는 도감에 기록돼요. 다양한 브랜드를 모아 모든 컬렉션을 완성해 보세요.</p><div class="metric-grid"><div class="metric"><span>수집한 브랜드</span><b>'+S.collection.length+' / '+BRANDS.length+'</b></div><div class="metric"><span>완성도</span><b>'+Math.round(S.collection.length/BRANDS.length*100)+'%</b></div><div class="metric"><span>현재 입점</span><b>'+S.slots.filter(Boolean).length+'</b></div></div><div class="grid-cards">'+BRANDS.map(b=>{let own=S.collection.includes(b.id);return '<article class="product-card" style="'+(own?"":"opacity:.6")+'"><div class="product-art" style="--tile:'+(own?Art.palette[b.cat]+"55":"#e2d9df")+'">'+iconMarkup(own?"brand:"+b.id:"bag",32)+'<span class="tag">'+(own?"수집 완료":"미수집")+'</span></div><div class="product-body"><b>'+(own?b.name:"? ? ?")+'</b><small>'+cat(b.cat).name+'</small><span class="text-data">'+(own?b.desc:"입점하면 공개됩니다.")+'</span></div></article>'}).join("")+'</div></div>';paintIcons($("#content"))}
function receipt(r){return '<div class="receipt"><div class="receipt-header">RANK MART</div><p style="text-align:center;margin:3px 0 12px;font-size:12px;">DAY '+String(r.day).padStart(2,"0")+' · SALES RECEIPT</p>'+r.items.map(i=>'<div class="receipt-line"><span>'+i.name+' × '+i.units+'</span><b>'+won(i.revenue)+'</b></div>').join("")+'<div class="receipt-line"><span>총매출</span><b>'+won(r.revenue)+'</b></div><div class="receipt-line"><span>판매 상품 원가</span><b>−'+won(r.cogs)+'</b></div><div class="receipt-line"><span>운영비</span><b>−'+won(r.expenses)+'</b></div><div class="receipt-line total"><span>순이익</span><b>'+(r.profit<0?"−":"")+won(Math.abs(r.profit))+'</b></div></div>'}
function renderReport(){let last=S.history.at(-1);$("#content").innerHTML='<div class="content-panel"><h2>영업일별 정산</h2><p>영업에서 발생한 매출, 비용, 손님 수와 실제 판매 성과를 확인하세요.</p><div class="metric-grid"><div class="metric"><span>누적 매출</span><b>'+won(S.revenue)+'</b></div><div class="metric"><span>누적 방문</span><b>'+fmt(S.visitors)+'명</b></div><div class="metric"><span>영업 일수</span><b>'+S.history.length+'일</b></div></div>'+ (last?receipt(last)+weeklyOutcomeHTML(last)+(last.mood!==undefined?'<div class="closing-stats"><div><small>판매</small><b>'+last.units+'개</b></div><div><small>만족도</small><b>'+last.mood+'점</b></div><div><small>목표</small><b>'+(last.missionOk?'달성':'미달성')+'</b></div></div>':'')+'<div class="tipbox">오늘 방문 '+last.visitors+'명 · '+(last.soldOut?"품절된 매장 "+last.soldOut+"개 · 내일 재고를 보충하세요.":"모든 매장에 여유 재고가 있었어요.")+'</div><h3 style="font-size:15px;margin-top:20px">지난 영업 기록</h3>'+[...S.history].reverse().map(r=>'<button class="history-row" data-report="'+r.day+'" style="width:100%;background:none;border:0;border-bottom:1px solid #eed8e1;text-align:left"><span>DAY '+String(r.day).padStart(2,"0")+' · '+r.visitors+'명</span><b class="'+(r.profit>=0?"up":"down")+'">'+(r.profit>=0?"+":"−")+won(Math.abs(r.profit))+'</b></button>').join(""):'<div class="empty-state">'+iconMarkup("report",24)+'<h3>아직 정산 기록이 없어요.</h3><p>첫 영업을 시작하면 일일 정산서가 생성돼요.</p><button class="primary" data-view="mall">나의 백화점으로</button></div>')+'</div>';$("#content").insertAdjacentHTML("beforeend",chapterTerm());paintIcons($("#content"))}
function render(){header();renderRight();renderFooter();({desk:renderDesk,mall:renderMall,trend:renderTrend,brands:renderBrands,decor:renderDecor,collection:renderCollection,report:renderReport}[view])();renderOps();annotateSources();renderIntroEvidence();if(running)updateLiveScene();save()}
function storeModal(i){
 if(i<0||i>=S.floors*2)return;S.selected=i;save();
 $$(".room-button[data-enter],.store-slot[data-slot]").forEach(el=>el.classList.toggle("selected",Number(el.dataset.enter??el.dataset.slot)===i)); $$(".floor-pin").forEach(el=>el.classList.toggle("selected",Number(el.dataset.floor)===Math.floor(i/2)));
 let s=S.slots[i];if(running){if(!s){notify("영업 중에는 신규 계약을 할 수 없어요.");return}let b=brand(s.id),n=Math.min(8,60+(s.level-1)*25-s.stock);showModal('<span class="overline">LIVE INVENTORY</span><h2 id="modalTitle">'+b.kr+'</h2><p>영업 중 재고를 확인하고 긴급 배송을 요청할 수 있어요.</p><div class="detail-list"><div><span>현재 재고</span><b>'+s.stock+'개</b></div><div><span>긴급 입고</span><b>'+n+'개 · '+won(Math.round(n*b.cost*1.15))+'</b></div></div><div class="modal-actions"><button class="secondary" data-action="close">닫기</button><button class="primary" data-rush="'+i+'" '+(S.shift.delivery||!n||S.cash<Math.round(n*b.cost*1.15)?"disabled":"")+'>긴급 입고</button></div>');return}if(!s){closeModal();view="brands";filter="all";render();notify(slotLabel(i)+" 빈 매장에 입점할 브랜드를 고르세요.");return}
 let b=brand(s.id),t=demand(s.cat);let price=Math.round(b.price*s.pricing/100)*100;
 showModal('<span class="overline">'+slotLabel(i)+' · STORE MANAGEMENT</span><h2 id="modalTitle">'+b.name+'</h2>'+iconMarkup("brand:"+b.id,32,"hero-icon")+'<p>'+b.desc+'</p><div class="detail-list"><div><span>현재 재고</span><strong>'+s.stock+' / '+(60+(s.level-1)*25)+'개</strong></div><div><span>수요 지수</span><strong>'+t.val+' ('+deltaText(t.delta)+')</strong></div><div><span>예상 판매량</span><strong>약 '+predicted(s,i)+'개</strong></div><div><span>판매가 / 상품 원가</span><strong>'+won(price)+' / '+won(b.cost)+'</strong></div><div><span>매장 레벨</span><strong>Lv.'+s.level+'</strong></div></div>'+briefSource(t.source)+'<button class="secondary store-design-link" data-design="'+i+'">인테리어 스튜디오 열기</button><h3>상품 입고</h3><div class="quantity"><button data-qty="-5">−</button><input id="qty" type="number" min="1" max="'+(Math.max(1,60+(s.level-1)*25-s.stock))+'" value="'+Math.min(10,Math.max(1,60+(s.level-1)*25-s.stock))+'" aria-label="입고 수량"><button data-qty="5">+</button><button class="primary" data-restock="'+i+'" '+(running||s.stock>=60+(s.level-1)*25?"disabled":"")+'>입고</button></div><div class="text-data" id="restock-cost">입고 비용 '+won(b.cost*Math.min(10,Math.max(1,60+(s.level-1)*25-s.stock)))+'</div><h3>판매가 전략</h3><div class="price-control">'+[{v:.85,n:"할인 85%"},{v:1,n:"정가 100%"},{v:1.2,n:"프리미엄 120%"}].map(o=>'<button class="pill '+(s.pricing===o.v?"on":"")+'" data-price="'+o.v+'" data-index="'+i+'" '+(running?"disabled":"")+'>'+o.n+'</button>').join("")+'</div><div class="modal-actions"><button class="secondary" data-remove="'+i+'" '+(running?"disabled":"")+'>계약 종료</button><button class="primary" data-upgrade="'+i+'" '+(running||s.level>=3?"disabled":"")+'>매장 확장 '+(s.level>=3?"MAX":won(70000*s.level))+'</button></div>');
 $("#qty").addEventListener("input",()=>{$("#restock-cost").textContent="입고 비용 "+won(b.cost*cap(Math.round(Number($("#qty").value)||1),1,Math.max(1,60+(s.level-1)*25-s.stock)))})
}
function brandModal(id){
 let b=brand(id),found=S.slots.findIndex(s=>s?.id===id);if(found>=0){storeModal(found);return}
 let empty=S.slots.map((s,i)=>!s&&i<S.floors*2?i:-1).filter(i=>i>=0),selected=empty.includes(S.selected)?S.selected:empty[0],t=demand(b.cat);
 showModal('<span class="overline">BRAND CONTRACT</span><h2 id="modalTitle">'+b.name+'</h2>'+iconMarkup("brand:"+b.id,32,"hero-icon")+'<p>'+b.desc+'</p><div class="detail-list"><div><span>카테고리</span><strong>'+cat(b.cat).name+'</strong></div><div><span>예상 수요 지수</span><strong>'+t.val+'</strong></div><div><span>계약 비용 (재고 18개 포함)</span><strong>'+won(b.fee)+'</strong></div><div><span>개당 원가 / 판매가</span><strong>'+won(b.cost)+' / '+won(b.price)+'</strong></div></div>'+briefSource(t.source)+'<h3>입점할 매장</h3><div class="floor-pick">'+(empty.length?empty.map(i=>'<button class="pill '+(i===selected?"on":"")+'" data-contract-slot="'+i+'">'+slotLabel(i)+'</button>').join(""):'<p>빈 매장이 없습니다. 먼저 매장을 확보하세요.</p><button class="secondary" data-action="expand" '+(S.floors>=3||running?"disabled":"")+'>3층 확장 (25만원)</button><button class="secondary" data-view="mall">운영 매장 관리</button>')+'</div><div class="modal-actions"><button class="secondary" data-action="close">취소</button><button class="primary" data-contract="'+id+'" data-target="'+(selected??-1)+'" '+(!empty.length||running?"disabled":"")+'>계약하기 '+won(b.fee)+'</button></div>')
}
function expandModal(){showModal('<span class="overline">DEPARTMENT EXPANSION</span><h2 id="modalTitle">백화점 층 확장</h2>'+iconMarkup("mall",24,"hero-icon")+'<p>3층을 리모델링하면 새로운 매장 2개를 열 수 있어요. 더 다양한 카테고리를 입점시키고 손님을 맞이하세요.</p><div class="detail-list"><div><span>현재 운영 층</span><b>'+S.floors+'층</b></div><div><span>확장 비용</span><b>'+won(250000)+'</b></div></div><div class="modal-actions"><button data-action="close" class="secondary">닫기</button><button data-action="expand-confirm" class="primary" '+(S.floors>=3||running?"disabled":"")+'>'+(S.floors>=3?"확장 완료":"3층 개방")+'</button></div>')}
function guide(){showModal('<span class="overline">WELCOME TO RANK MART</span><h2 id="modalTitle">점장님, 어서 오세요!</h2><p>AI가 유행을 만들고, 점장님이 백화점을 운영합니다.</p><div class="tutorial-list"><div><b>1</b>오른쪽 AI 트렌드 리포트에서 인기 카테고리와 게임 수요를 확인하세요. 체험 모드에서는 가상의 AI별 의견도 비교할 수 있어요.</div><div><b>2</b>봄빛 거리에서 홍보하고 정문으로 입장하세요. 매장 인테리어와 재고, 가격을 조정할 수 있어요. 바닥을 누르거나 방향키로 움직일 수 있어요.</div><div><b>3</b>아침 브리핑에서 일일 목표와 운영 방침을 확인한 뒤 영업하세요. 오전·점심·마감 상황마다 전략을 골라 판매량과 만족도를 조절해요.</div><div><b>4</b>영업 중 품절이 걱정되면 구간마다 한 번 긴급 입고하세요. 정산서와 목표 보너스를 확인한 뒤 다음 날을 준비해요.</div><div><b>5</b>7일마다 본사 평가가 진행돼요. 점장 일지에서 운영 방향과 엔딩 조건을 확인하고, 발견한 엔딩은 도감에 수집하세요.</div></div><div class="tipbox">이 게임은 실제 GenRank 연동과 체험 모드를 구분해 표시합니다. API 키가 없으면 게임용 모의 자료를 사용해요.</div><div class="modal-actions"><button class="primary" data-action="close">점장 생활 시작</button></div>');S.seen=true;save()}
function settings(){showModal('<span class="overline">GAME SETTINGS</span><h2 id="modalTitle">설정</h2><div class="setting-row"><span>효과음</span><button class="'+(S.sound?"primary":"secondary")+'" data-action="sound">'+(S.sound?"켜짐":"꺼짐")+'</button></div><div class="setting-row"><span>자동 저장</span><b style="color:#769e8c">활성화</b></div><div class="setting-row"><span>게임 방법</span><button class="secondary" data-action="guide">보기</button></div><div class="setting-row"><span>점장 일지 · 엔딩 도감</span><button class="secondary" data-action="ending-journal">보기</button></div><div class="setting-row"><span>처음부터 시작</span><button class="secondary" data-action="reset">초기화</button></div><p>저장 데이터는 현재 브라우저에 보관됩니다.</p>'+sourceLine())}
// Each shift is a persistent, three-wave operation. Sales are committed once per pulse.
const SHIFT_NAMES=["오전 개점","점심 피크","마감 특가"], SHIFT_TIMES=["10:00","13:00","17:00"], WAVE_WEIGHTS=[.30,.43,.27], PLAN_LIST=[
 {id:"steady",name:"기본 영업",icon:"mall",cost:0,boost:1,mood:0,desc:"추가 비용 없이 안정적으로 운영",effect:"비용 0원"},
 {id:"flyer",name:"봄빛 홍보",icon:"banner",cost:24000,boost:1.20,mood:0,desc:"거리 전단과 SNS 홍보로 방문객 유치",effect:"전체 구매 수요 +20%"},
 {id:"care",name:"친절 서비스",icon:"decor",cost:16000,boost:1.04,mood:12,desc:"직원 응대와 포장 서비스 강화",effect:"만족도 +12 · 수요 +4%"}
];
const getPlan=()=>PLAN_LIST.find(p=>p.id===S.plan)||PLAN_LIST[0];
const missionTypes=["units","mood","revenue"];
function todayMission(){
 if(S.shift?.mission)return S.shift.mission;
 const day=S.day,active=S.slots.filter(Boolean).length,kind=missionTypes[(day-1)%3],target=kind==="units"?Math.max(24,Math.round(active*17)):kind==="mood"?82:Math.max(200000,active*155000);
 return {kind,target,reward:30000+active*5000,name:kind==="units"?"상품 "+target+"개 판매":kind==="mood"?"고객 만족도 "+target+"점 달성":"매출 "+won(target)+" 달성"};
}
function missionValue(sh,m){return m.kind==="units"?sh.units:m.kind==="mood"?sh.mood:sh.revenue}
const focusSlot=()=>S.slots.map((s,i)=>({s,i})).filter(x=>x.s).sort((a,b)=>demand(b.s.cat).val-demand(a.s.cat).val)[0]?.i??0;
function makeEvent(stage){
 let sh=S.shift, fi=focusSlot(), f=S.slots[fi], name=f?brand(f.id).kr:"인기 매장";
 let variant=(S.day-1)%3;
 let event;
 const choice=(name,detail,cost=0,boost=1,focus=1,price=1,mood=0)=>({name,detail,cost,boost,focus,price,mood});
 if(stage===0){
 const events=[
 {title:"첫 손님이 줄을 섰어요!",who:"로지 · 안내 데스크",text:"개점 전부터 "+name+" 앞에 손님들이 모였어요. 첫인상을 어떻게 만들까요?",choices:[choice("오픈 기념 증정품","수요 +25% · 만족도 +7 · 18,000원",18000,1.25,1,1,7),choice("인기 매장 집중 진열","해당 매장 수요 +50% · 무료",0,1,1.5,1,0),choice("차분하게 안내하기","만족도 +9 · 무료",0,1,1,1,9)]},
 {title:"동네 매거진의 촬영 요청",who:"지역 매거진 · 편집자",text:name+"을 오늘의 숨은 명소로 소개하고 싶대요. 진열을 바꿔볼까요?",choices:[choice("특집 쇼윈도 제작","해당 매장 수요 +80% · 24,000원",24000,1,1.8,1,4),choice("사진 촬영만 허락","전체 수요 +10% · 무료",0,1.1,1,1,1),choice("일반 고객 우선","만족도 +10 · 무료",0,1,1,1,10)]},
 {title:"봄빛 산책 모임 방문",who:"단체 손님 · 1층",text:"산책을 마친 손님들이 선물을 찾고 있어요. 오늘의 추천 매장을 알려주세요.",choices:[choice("추천 선물 코너","해당 매장 수요 +65% · 10,000원",10000,1.03,1.65,1,5),choice("전 매장 할인","수요 +35% · 판매가 −10%",0,1.35,1,.9,3),choice("무료 포장 안내","만족도 +8 · 6,000원",6000,1.07,1,1,8)]}];event=events[variant];
 }else if(stage===1){
 const events=[
 {title:"점심시간, 계산대가 붐벼요",who:"로지 · 긴급 연락",text:"손님이 몰려 기다리는 시간이 길어졌어요. 지금 어떻게 대응할까요?",choices:[choice("임시 계산원 지원","수요 +25% · 만족도 +12 · 28,000원",28000,1.25,1,1,12),choice("인기 매장에 직원 집중","해당 매장 수요 +50% · 만족도 −3",0,1,1.5,1,-3),choice("대기 손님에게 안내","만족도 +7 · 수요 −8% · 무료",0,.92,1,1,7)]},
 {title:"SNS에서 갑자기 화제가 됐어요",who:"트렌드 알림 · 실시간",text:name+"의 상품 사진이 빠르게 공유되고 있어요. 재고와 가격을 함께 고려해야 해요.",choices:[choice("한정 수량 특집","해당 매장 수요 +90% · 15,000원",15000,1,1.9,1,4),choice("전 매장 추천 안내","전체 수요 +20% · 무료",0,1.2,1,1,2),choice("품절 대비 차분히 운영","만족도 +9 · 무료",0,.95,1,1,9)]},
 {title:"손님이 선물 포장을 부탁해요",who:"고객 · 서비스 데스크",text:"선물용 구매가 늘었지만 포장 줄이 길어지고 있어요.",choices:[choice("포장 직원 추가","수요 +20% · 만족도 +12 · 20,000원",20000,1.2,1,1,12),choice("인기 상품 포장 세트","해당 매장 수요 +65% · 12,000원",12000,1,1.65,1,6),choice("기본 포장으로 전환","수요 −8% · 만족도 +5 · 무료",0,.92,1,1,5)]}];event=events[variant];
 }else{
 const events=[
 {title:"마감 전 선물 손님이 왔어요",who:"로지 · 마감 브리핑",text:"오늘 마지막 손님들이 선물을 고르는 중이에요. 남은 재고를 확인하고 마지막 전략을 선택하세요.",choices:[choice("마감 세일","수요 +45% · 판매가 −15%",0,1.45,1,.85,4),choice("프리미엄 포장 판매","판매가 +10% · 수요 −12% · 만족도 +4",0,.88,1,1.10,4),choice("정상 판매 유지","만족도 +6 · 무료",0,1,1,1,6)]},
 {title:"단골 손님이 다시 방문했어요",who:"단골 고객 · 매장",text:"다음에도 찾아올 수 있도록 마지막 응대를 신경 써주세요.",choices:[choice("단골 감사 쿠폰","수요 +28% · 만족도 +12 · 10,000원",10000,1.28,1,1,12),choice("추천 상품 안내","해당 매장 수요 +40% · 무료",0,1,1.4,1,4),choice("느긋한 쇼핑 지원","만족도 +8 · 무료",0,.98,1,1,8)]},
 {title:"오늘의 마지막 특집 시간",who:"로지 · 마감 방송",text:"남은 재고를 활용해 마감 진열을 바꿔볼 수 있어요.",choices:[choice("재고 소진 특가","수요 +40% · 판매가 −12%",0,1.4,1,.88,4),choice("여유 재고 추천","전체 수요 +15% · 무료",0,1.15,1,1,2),choice("깔끔한 마감 서비스","만족도 +10 · 무료",0,1,1,1,10)]}];event=events[variant];
 }return {...event,focus:fi};
}
function shiftLog(inner,kind="normal"){let sh=S.shift;if(!sh)return;sh.log.unshift({time:SHIFT_TIMES[sh.stage]||"20:00",text:inner,kind});sh.log=sh.log.slice(0,7)}
function operationBrief(){
 if(running){focusOperations();return}
 if(S.chapter.result){finishChapterAction();return}if(!canRecover()){emergencyEnding();return}
 const m=todayMission(),plan=getPlan(), t=trends(S.day,0)[0];
 let needs=S.slots.map((s,i)=>s?{s,i,n:Math.max(0,Math.min(60+(s.level-1)*25,Math.ceil(predicted(s,i)*1.12))-s.stock)}:null).filter(x=>x&&x.n>0),orderCost=needs.reduce((sum,x)=>sum+x.n*brand(x.s.id).cost,0);
 showModal('<div class="brief-top"><span class="overline">MORNING BRIEFING · DAY '+String(S.day).padStart(2,"0")+'</span><h2 id="modalTitle">오늘의 운영 전략</h2><p>오늘의 목표와 매장 상황을 확인한 뒤 영업을 시작하세요.</p></div><div class="brief-mission"><span>오늘의 목표</span><b>'+m.name+'</b><small>달성 보너스 '+won(m.reward)+' · 인기도 +2</small></div><div class="brief-forecast"><small>'+(dailyOutreach().promo?"거리 홍보 +10% 수요 · ":"")+'인테리어 만족도 +'+designMood()+''+(dailyOutreach().greet?" · 고객 인사 +5":"")+'</small><b>오늘의 인기: '+t.name+' · 수요 '+t.val+'</b><span>'+ (needs.length?needs.length+'개 매장 재고 보충 권장':'현재 충분한 재고를 확보했어요.')+'</span>'+(needs.length?'<button class="secondary batch-order" data-action="batch-order" '+(orderCost>S.cash?'disabled':'')+'><span>권장 재고 일괄 발주 · '+needs.reduce((n,x)=>n+x.n,0)+'개</span><b>'+won(orderCost)+'</b></button>':'')+'</div><button class="secondary ending-journal-btn" data-action="ending-journal">점장 평가 · 운영 방향 확인</button><h3>오늘의 운영 방침</h3><div class="plan-list">'+PLAN_LIST.map(p=>'<button class="plan-card '+(p.id===plan.id?"chosen":"")+'" data-plan="'+p.id+'" '+(p.cost>S.cash?"disabled":"")+'>'+iconMarkup(p.icon,24)+'<span><b>'+p.name+'</b><small>'+p.desc+'</small><em>'+p.effect+'</em></span><strong>'+(p.cost?won(p.cost):"무료")+'</strong></button>').join("")+'</div><div class="modal-actions"><button class="secondary" data-action="close">매장 준비 계속</button><button class="primary" data-action="begin-shift" '+(!S.slots.some(s=>s?.stock>0)||plan.cost>S.cash?"disabled":"")+'>이 전략으로 영업 시작</button></div>');
}
function batchOrder(){
 if(running)return;
 const rows=S.slots.map((s,i)=>s?{s,n:Math.max(0,Math.min(60+(s.level-1)*25,Math.ceil(predicted(s,i)*1.12))-s.stock)}:null).filter(x=>x&&x.n>0),cost=rows.reduce((n,x)=>n+x.n*brand(x.s.id).cost,0);
 if(!rows.length){notify("현재 권장 재고를 확보했어요.");return}
 if(!spend(cost))return;rows.forEach(x=>x.s.stock+=x.n);save();render();operationBrief();notify(rows.reduce((n,x)=>n+x.n,0)+"개 상품을 일괄 발주했어요.");beep(620)
}
function choosePlan(id){if(running)return;let p=PLAN_LIST.find(x=>x.id===id);if(p&&p.cost<=S.cash){S.plan=id;save();operationBrief();renderOps()}}
function beginShift(){
 if(running||S.chapter.result||!S.slots.some(s=>s?.stock>0))return;
 let p=getPlan();if(p.cost>S.cash){notify("운영 자금이 부족해요.");return}
 let m=todayMission(),top=trends(S.day,0).slice(0,2),trendCoverage=top.filter(t=>S.slots.some(s=>s?.cat===t.id)).length;S.cash-=p.cost;S.shift={day:S.day,trendCoverage,trendChoices:0,market:market?JSON.parse(JSON.stringify(market)):null,plan:p.id,stage:0,pulse:0,status:"choice",event:null,choice:null,planned:[],items:S.slots.map(s=>s?{id:s.id,name:brand(s.id).kr,units:0,revenue:0}:null),revenue:0,cogs:0,expense:p.cost,visitors:0,departed:0,units:0,mood:cap(76+p.mood+designMood()+(dailyOutreach().greet?5:0),0,100),lost:0,delivery:false,log:[],decisions:[],mission:m};
 running=true;runAt=performance.now();S.shift.event=makeEvent(0);shiftLog(p.name+" 방침으로 문을 열었어요.","good");save();closeModal();if(view!=="mall"){place={type:"street",floor:0,slot:0};resetAvatar(216,216)}view="mall";render();beep(620);startClock();
 if(innerWidth<=650)focusOperations()
}
function startClock(){clearInterval(runTimer);runTimer=setInterval(()=>{if(!running||!S.shift||S.shift.status!=="selling"||!$("#modal").hidden||!$("#intro").hidden)return;shiftPulse()},1150)}
function choiceEvent(index){
 let sh=S.shift;if(!running||sh?.status!=="choice")return;let ch=sh.event.choices[index];if(!ch||ch.cost>S.cash){notify("운영 자금이 부족해요.");return}
 S.cash-=ch.cost;sh.expense+=ch.cost;sh.mood=cap(sh.mood+ch.mood,0,100);sh.choice=ch;if(ch.focus>=1.4)sh.trendChoices=(sh.trendChoices||0)+1;sh.decisions.push({time:SHIFT_TIMES[sh.stage],event:sh.event.title,choice:ch.name});
 let p=PLAN_LIST.find(x=>x.id===sh.plan)||PLAN_LIST[0];
 sh.planned=S.slots.map((s,i)=>{if(!s)return 0;return Math.max(1,Math.round(predicted(s,i)*WAVE_WEIGHTS[sh.stage]*p.boost*ch.boost*(i===sh.event.focus?ch.focus:1)*(0.88+random(S.day*51+i*11+sh.stage*19)*.24)))});
 sh.status="selling";sh.pulse=0;shiftLog(ch.name+" 선택"+(ch.cost?" · −"+won(ch.cost):""),"good");save();header();renderOps();updateLiveScene();beep(740)
}
function shiftPulse(){
 let sh=S.shift;if(!sh||sh.status!=="selling")return;
 const p=sh.pulse, ch=sh.choice;sh.departed=cap((sh.departed||0)+Math.round(Math.max(0,sh.visitors-(sh.departed||0))*.64),0,sh.visitors);let waveSales=0, waveLost=0, waveRevenue=0;
 S.slots.forEach((s,i)=>{if(!s||!sh.planned[i])return;
 let total=sh.planned[i],goal=Math.floor(total*(p+1)/5)-Math.floor(total*p/5);
 let b=brand(s.id),n=Math.min(s.stock,goal),price=Math.round(b.price*s.pricing*ch.price/100)*100,rev=n*price;
 s.stock-=n;sh.items[i].units+=n;sh.items[i].revenue+=rev;sh.units+=n;sh.revenue+=rev;sh.cogs+=n*b.cost;
 sh.visitors+=Math.max(goal,Math.round(goal*1.35));sh.lost+=goal-n;waveSales+=n;waveLost+=goal-n;waveRevenue+=rev;S.cash+=rev;
 });
 sh.mood=cap(sh.mood-Math.min(5,waveLost),0,100);sh.pulse++;
 if(waveSales>0)shiftLog(waveSales+"개 판매 · +"+won(waveRevenue),"good");
 if(waveLost>0)shiftLog(waveLost+"명 품절로 구매하지 못했어요.","warn");
 if(sh.pulse>=5){
  if(sh.stage===2){finishShift();return}
  sh.stage++;sh.pulse=0;sh.status="choice";sh.choice=null;sh.event=makeEvent(sh.stage);sh.delivery=false;shiftLog(SHIFT_NAMES[sh.stage]+" 상황 발생","warn");beep(480);
 }
 save();header();updateLiveScene();renderOps();
}
function finishShift(){
 let sh=S.shift;if(!running||!sh)return;
 running=false;clearInterval(runTimer);runTimer=null;
 let rent=S.slots.reduce((n,s)=>n+(s?9000+3500*s.level:0),0);S.cash-=rent;let expenses=sh.expense+rent,profit=sh.revenue-sh.cogs-expenses,m=sh.mission,ok=missionValue(sh,m)>=m.target;
 let soldOut=S.slots.filter(s=>s&&s.stock===0).length;
 let report={day:S.day,plan:sh.plan,greet:dailyOutreach().greet,trendChoices:sh.trendChoices||0,trendCoverage:sh.trendCoverage||0,marketWeek:sh.market?.week||null,items:sh.items.filter(Boolean),revenue:sh.revenue,cogs:sh.cogs,expenses,profit,visitors:sh.visitors,departed:sh.visitors,soldOut,units:sh.units,mood:sh.mood,lost:sh.lost,decisions:sh.decisions,mission:m,missionOk:ok,bonus:ok?m.reward:0};
 S.revenue+=sh.revenue;S.visitors+=sh.visitors;S.xp+=25+Math.round(sh.visitors/15)+(ok?15:0);S.pop=cap(S.pop+Math.round(sh.visitors/70)+Math.round((sh.mood-75)/12)-soldOut+(ok?2:0),0,100);
 if(ok){S.cash+=m.reward;S.completedMissions=(S.completedMissions||0)+1}
 recordWeeklyOutcome(report);S.history.push(report);S.shift=null;applyPendingMarket();S.day++;S.plan="steady";checkGoals();recordEnding(!canRecover());save();closeModal();view="mall";place.type="exterior";render();beep(880);
 showModal('<span class="overline">CLOSING REPORT · DAY '+String(report.day).padStart(2,"0")+'</span><h2 id="modalTitle">오늘 영업이 끝났어요!</h2><div class="closing-mission '+(ok?"success":"")+'"><b>'+(ok?"목표 달성!":"내일 다시 도전해요")+'</b><span>'+m.name+(ok?" · 보너스 "+won(m.reward):"")+'</span></div><div class="closing-stats"><div><small>판매</small><b>'+report.units+'개</b></div><div><small>입장 / 퇴장</small><b>'+report.visitors+' / '+report.departed+'</b></div><div><small>만족도</small><b>'+report.mood+'점</b></div></div>'+receipt(report)+weeklyOutcomeHTML(report)+'<h3>오늘의 점장 일지</h3><div class="decision-summary">'+report.decisions.map(d=>'<div><small>'+d.time+'</small><span>'+d.event+'<b>'+d.choice+'</b></span></div>').join("")+'</div><div class="tipbox">'+(report.lost?"품절로 놓친 구매 "+report.lost+"건. 내일 재고를 더 확보해 보세요.":"품절로 놓친 구매가 없었어요!")+'<br>내일 사용할 자금 '+won(S.cash)+'</div><div class="modal-actions"><button class="secondary" data-view="report">정산 기록</button><button class="primary" data-action="'+(S.chapter.result?"ending-open":"close")+'">'+(S.chapter.result?"본사 평가 · 엔딩 확인":"DAY "+String(S.day).padStart(2,"0")+" 준비")+'</button></div>');
}
function rushDelivery(i){
 let sh=S.shift,s=S.slots[i];if(!running||!sh||sh.delivery||!s)return;
 let b=brand(s.id),n=Math.min(8,60+(s.level-1)*25-s.stock),base=b.cost*n,fee=Math.round(base*.15),cost=base+fee;
 if(n<=0){notify("재고가 이미 가득 차 있어요.");return}
 if(S.cash<cost){notify("긴급 입고 비용이 부족해요.");return}
 S.cash-=cost;s.stock+=n;sh.expense+=fee;sh.delivery=true;shiftLog(b.kr+" 긴급 입고 +"+n+"개","good");save();header();renderOps();updateLiveScene();beep(700);notify("긴급 배송으로 "+n+"개 입고했어요.")
}
function focusOperations(){if(view!=="mall"){view="mall";place.type="exterior";render()}$("#opsCard")?.scrollIntoView({block:"nearest",behavior:"smooth"})}
function updateLiveScene(){
 if(!S.shift)return;let sh=S.shift;refreshTraffic();
 $$(".room-button[data-enter]").forEach(el=>{let s=S.slots[Number(el.dataset.enter)],stock=el.querySelector(".room-stock");if(s&&stock){stock.textContent=s.stock;stock.classList.toggle("no-stock",s.stock===0)}});
 $$(".store-slot[data-slot]").forEach(el=>{let s=S.slots[Number(el.dataset.slot)],stock=el.querySelector(".inventory");if(s&&stock){stock.textContent="재고 "+s.stock+"개";stock.classList.toggle("low",s.stock<10)}});
 $$("[data-directory]").forEach(el=>{let sl=S.slots[Number(el.dataset.directory)],sp=el.querySelector("div span");if(sl&&sp)sp.textContent=cat(sl.cat).name+" · 재고 "+sl.stock+"개"});const bar=$("#run-bar"),label=$("#run-text");if(bar)bar.style.width=((sh.stage*5+sh.pulse)/15*100)+"%";if(label)label.textContent=sh.status==="choice"?SHIFT_TIMES[sh.stage]+" · 점장 판단 대기":SHIFT_TIMES[sh.stage]+" · 판매 진행 중";
 if(place.type==="shop"&&S.slots[place.slot]){let s=S.slots[place.slot],capStock=60+(s.level-1)*25;let meter=$(".stock-meter");if(meter){meter.querySelector("b").textContent=s.stock+" / "+capStock;meter.querySelector("i").style.width=(s.stock/capStock*100)+"%"}}
 drawScene()
}
function renderOps(){
 const root=$("#opsCard");if(!root)return;
 $("#app").classList.toggle("shift-live",running);
 const m=todayMission();
 if(!running||!S.shift){
  root.innerHTML='<div class="ops-heading"><div><span class="overline">MANAGER DESK</span><h2>오늘의 업무</h2></div>'+iconMarkup("report",24)+'</div><div class="mini-mission"><span>DAY '+String(S.day).padStart(2,"0")+' 일일 목표</span><b>'+m.name+'</b><small>보너스 '+won(m.reward)+'</small></div><button class="brief-button" data-action="brief"><span>아침 브리핑 · 영업 준비</span><b>'+getPlan().name+'</b></button>';
 }else {
  const sh=S.shift,ev=sh.event,v=missionValue(sh,m),selling=sh.status==="selling";
  const progress=Math.min(100,Math.round((sh.stage*5+sh.pulse)/15*100));
  root.innerHTML='<div class="ops-heading live"><div><span class="overline">LIVE SHIFT</span><h2>'+SHIFT_TIMES[sh.stage]+' <small>'+SHIFT_NAMES[sh.stage]+'</small></h2></div><span class="on-air"><i></i> '+(selling?"영업 중":"판단 대기")+'</span></div><div class="stage-rail">'+SHIFT_NAMES.map((n,i)=>'<span class="'+(i===sh.stage?"current":i<sh.stage?"done":"")+'"><i>'+(i<sh.stage?"✓":i+1)+'</i>'+n+'</span>').join("")+'</div><div class="shift-track"><i style="width:'+progress+'%"></i></div><div class="shift-metrics"><div><small>오늘 매출</small><b>'+won(sh.revenue)+'</b></div><div><small>판매</small><b>'+sh.units+'개</b></div><div><small>만족도</small><b>'+sh.mood+'점</b></div></div><div class="mini-mission active-mission"><div><span>오늘의 목표</span><small>'+Math.min(v,m.target)+' / '+m.target+(m.kind==="mood"?"점":m.kind==="units"?"개":"원")+'</small></div><b>'+m.name+'</b><div class="mission-progress"><i style="width:'+cap(v/m.target*100,0,100)+'%"></i></div></div><div class="event-box '+(selling?"selling":"")+'"><span class="event-source">'+ev.who+'</span><h3>'+ev.title+'</h3><p>'+ev.text+'</p>'+(selling?'<div class="choice-result"><b>선택: '+sh.choice.name+'</b><span>실시간 상품 판매 중 · '+sh.pulse+'/5</span><div class="shift-track"><i style="width:'+sh.pulse*20+'%"></i></div></div>':'<div class="event-choices">'+ev.choices.map((c,i)=>'<button data-event-choice="'+i+'" '+(S.cash<c.cost?"disabled":"")+'><b>'+c.name+'</b><small>'+c.detail+'</small></button>').join("")+'</div><span class="pause-note">선택할 때까지 영업 시간이 멈춰 있어요.</span>')+'</div><div class="supply-head"><b>긴급 입고</b><small>'+(sh.delivery?"이번 구간 사용 완료":"구간별 1회 · 원가 +15%")+'</small></div><div class="supply-list">'+S.slots.map((s,i)=>{if(!s)return "";let n=Math.min(8,60+(s.level-1)*25-s.stock),cost=Math.round(brand(s.id).cost*n*1.15);return '<div class="supply-row">'+iconMarkup("brand:"+s.id,24)+'<span><b>'+brand(s.id).kr+'</b><small class="'+(s.stock<8?"danger":"")+'">재고 '+s.stock+'개</small></span><button data-rush="'+i+'" '+(sh.delivery||!n||S.cash<cost?"disabled":"")+' aria-label="'+brand(s.id).kr+' 긴급 입고 '+n+'개"><b>+'+n+'개</b><small>'+won(cost)+'</small></button></div>'}).join("")+'</div><button class="secondary mobile-scene" data-action="mall-scene">백화점 화면 보기</button><div class="log-head">운영 일지</div><div class="shift-log">'+sh.log.slice(0,4).map(l=>'<div class="'+l.kind+'"><small>'+l.time+'</small><span>'+l.text+'</span></div>').join("")+'</div>';
 }
 if(!running)root.insertAdjacentHTML("beforeend",chapterTerm());
 paintIcons(root)
}
function openDay(){if(running){focusOperations();return}operationBrief()}
function resumeShift(){if(S.shift?.day===S.day&&Array.isArray(S.shift.items)&&S.shift.stage>=0&&S.shift.stage<=2){S.shift.departed=cap(S.shift.departed||0,0,S.shift.visitors||0);running=true;runAt=performance.now();startClock();return true}S.shift=null;return false}

function action(a){if(a==="ending-journal")endingJournal();else if(a==="ending-open")finishChapterAction();else if(a==="ending-next")nextTerm();else if(a==="ending-replay")replayEnding();else if(a==="ending-replay-confirm"){if(running)return;const archive=S.endingArchive,sound=S.sound;S=fresh();S.endingArchive=archive;S.sound=sound;model=0;closeModal();view="mall";place.type="exterior";render();showTitle();notify("새로운 발령을 받았어요. 엔딩 도감은 유지됩니다.")}else if(a==="street")enterStreet();else if(a==="overview"){closeModal();place.type="exterior";view="mall";render()}else if(a==="street-notice")$(".street-notice")?.scrollIntoView({behavior:"smooth",block:"nearest"});else if(a==="street-promo")streetAct("promo");else if(a==="street-greet")streetAct("greet");else if(a==="market-refresh"){refreshMarket(true)}else if(a==="brief")operationBrief();else if(a==="batch-order")batchOrder();else if(a==="mall-scene"){$(".center").scrollIntoView({behavior:"smooth",block:"start"})}else if(a==="begin-shift")beginShift();else if(a==="title")showTitle();else if(a==="leave-inside")leaveInterior();else if(a==="elevator")elevator();else if(a==="interact")interact();else if(a==="close")closeModal();else if(a==="guide")guide();else if(a==="expand")expandModal();else if(a==="expand-confirm"){if(S.floors<3&&spend(250000)){S.floors=3;S.xp+=25;save();closeModal();view="mall";render();notify("3층 매장 2개가 개방됐어요!")}}else if(a==="sound"){S.sound=!S.sound;save();settings();beep()}else if(a==="reset"){if(running){notify("영업 종료 후 초기화할 수 있어요.");return}showModal('<h2 id="modalTitle">게임을 초기화할까요?</h2><p>지금까지의 자금, 상점, 브랜드와 엔딩 도감 기록이 모두 사라집니다.</p><div class="modal-actions"><button class="secondary" data-action="close">취소</button><button class="primary" data-action="reset-confirm">초기화</button></div>')}else if(a==="reset-confirm"){S=fresh();model=0;closeModal();view="mall";place.type="exterior";render();showTitle();notify("새로운 백화점을 시작합니다.")}}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
 if(d.briefPlan){saveWeeklyPlan(d.briefPlan)}else if(d.briefContract){openWeeklyContract(d.briefContract)}else if(d.briefStock!==undefined){applyWeeklyStock(Number(d.briefStock))}else if(d.briefFocus){focusBrief(d.briefFocus)}else if(d.briefCat){applyBriefCategory(d.briefCat)}else if(d.briefMarket){briefMarket(d.briefMarket)}else if(d.storyPath){chooseDirection(d.storyPath)}else if(d.endingId){showEnding(d.endingId,S.chapter.result?.id===d.endingId)}else if(d.design!==undefined){showStudio(Number(d.design))}else if(d.designTheme){studioDraft.theme=d.designTheme;showStudio(studioSlot,true)}else if(d.designFixture){studioDraft.fixture=d.designFixture;showStudio(studioSlot,true)}else if(d.designRec!==undefined){let rec=calculatedRecommendation(S.slots[studioSlot]);studioDraft={theme:rec.theme,fixture:rec.fixture};showStudio(studioSlot,true);notify("추천 조합을 미리보기에 적용했어요.")}else if(d.designApply!==undefined){applyStudio(Number(d.designApply))}else if(d.eventChoice!==undefined){choiceEvent(Number(d.eventChoice))}else if(d.rush!==undefined){rushDelivery(Number(d.rush));if(!$("#modal").hidden)closeModal()}else if(d.plan){choosePlan(d.plan)}else if(d.view){closeModal();go(d.view)}else if(d.model!==undefined){model=Number(d.model);renderRight();if(view==="trend")renderTrend();save()}
 else if(d.action)action(d.action);
 else if(d.enter!==undefined)enterShop(Number(d.enter));else if(d.lobby!==undefined)enterLobby(Number(d.lobby));else if(d.floor!==undefined){let f=Number(d.floor);f>=S.floors?expandModal():storeModal(f*2)}
 else if(d.slot!==undefined)storeModal(Number(d.slot));
 else if(d.brand)brandModal(d.brand);
 else if(d.filter){filter=d.filter;render()}
 else if(d.contractSlot!==undefined){$$("[data-contract-slot]").forEach(x=>x.classList.toggle("on",x===b));$("[data-contract]").dataset.target=d.contractSlot}
 else if(d.contract){let i=Number(d.target),bInfo=brand(d.contract);if(running||!bInfo)return;if(i>=0&&i<S.floors*2&&!S.slots[i]&&!S.slots.some(s=>s?.id===bInfo.id)&&spend(bInfo.fee)){S.slots[i]={id:bInfo.id,cat:bInfo.cat,stock:18,level:1,pricing:1};S.selected=i;if(!S.collection.includes(bInfo.id))S.collection.push(bInfo.id);S.added++;S.xp+=15;linkWeeklyContract(bInfo.id,i);checkGoals();save();closeModal();view="mall";render();notify(bInfo.kr+" 입점 완료!");beep(750);if(weeklyPlanFor(bInfo.id))weeklyStockModal(i)}}
 else if(d.qty){let q=$("#qty");q.value=cap((Number(q.value)||1)+Number(d.qty),1,Number(q.max));q.dispatchEvent(new Event("input"))}
 else if(d.restock!==undefined){let i=Number(d.restock),s=S.slots[i],bInfo=brand(s.id),n=cap(Math.round(Number($("#qty").value)||1),1,Math.max(0,60+(s.level-1)*25-s.stock));if(n>0&&spend(n*bInfo.cost)){s.stock+=n;save();render();storeModal(i);notify(n+"개 상품을 입고했어요.")}}
 else if(d.price){if(!running){let i=Number(d.index);S.slots[i].pricing=Number(d.price);save();storeModal(i);notify("판매가 전략을 변경했어요.")}}
 else if(d.upgrade!==undefined){let i=Number(d.upgrade),s=S.slots[i];if(s.level<3&&spend(s.level*70000)){s.level++;S.xp+=15;save();render();storeModal(i);notify("매장 확장 완료! 판매 용량이 증가했어요.")}}
 else if(d.remove!==undefined){let i=Number(d.remove),s=S.slots[i];if(running){notify("영업 중에는 계약을 종료할 수 없어요.");return}showModal('<h2 id="modalTitle">계약을 종료할까요?</h2><p>'+brand(s.id).kr+' 매장이 비워집니다. 재고는 원가의 절반으로 회수할 수 있어요.</p><div class="detail-list"><div><span>재고 회수 예정액</span><b>'+won(s.stock*brand(s.id).cost*.5)+'</b></div></div><div class="modal-actions"><button class="secondary" data-slot="'+i+'">돌아가기</button><button class="primary" data-remove-confirm="'+i+'">계약 종료</button></div>')}
 else if(d.removeConfirm!==undefined){let i=Number(d.removeConfirm),s=S.slots[i];if(!running&&s){S.cash+=Math.round(s.stock*brand(s.id).cost*.5);S.slots[i]=null;save();closeModal();render();notify("계약이 종료됐어요.")}}
 else if(d.decor){let item=DECORS.find(x=>x.id===d.decor);if(!S.decor.includes(item.id)&&spend(item.cost)){S.decor.push(item.id);S.pop=cap(S.pop+item.pop,0,100);S.xp+=10;save();render();notify(item.name+" 설치 완료!")}}
 else if(d.report){let r=S.history.find(r=>r.day===Number(d.report));if(r)showModal('<h2 id="modalTitle">DAY '+r.day+' 정산서</h2>'+receipt(r)+(r.decisions?'<div class="closing-stats"><div><small>판매</small><b>'+r.units+'개</b></div><div><small>만족도</small><b>'+r.mood+'점</b></div><div><small>목표</small><b>'+(r.missionOk?'달성':'미달성')+'</b></div></div><h3>운영 일지</h3><div class="decision-summary">'+r.decisions.map(d=>'<div><small>'+d.time+'</small><span>'+d.event+'<b>'+d.choice+'</b></span></div>').join('')+'</div>':'')+'<div class="modal-actions"><button class="primary" data-action="close">닫기</button></div>')}
});
$("#open").addEventListener("click",openDay);$("#help").addEventListener("click",guide);$("#settings").addEventListener("click",settings);$("#modalClose").addEventListener("click",closeModal);$("#modal").addEventListener("click",e=>{if(e.target===$("#modal"))closeModal()});document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){if(!$("#modal").hidden)closeModal();else if(place.type!=="exterior"&&$("#intro").hidden)leaveInterior();return}
 if(view!=="mall"||place.type==="exterior"||!$("#modal").hidden||!$("#intro").hidden||["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName))return;
 let k=e.key.length===1?e.key.toLowerCase():e.key;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"].includes(k)){e.preventDefault();keys.add(k)}else if(k==="e"){e.preventDefault();interact()}
});document.addEventListener("keyup",e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
document.addEventListener("pointerdown",e=>{let b=e.target.closest("[data-move]");if(b){e.preventDefault();holdDir=b.dataset.move;path=[];let [dx,dy]={up:[0,-3],down:[0,3],left:[-3,0],right:[3,0]}[holdDir];if(!blocked(avatar.x+dx,avatar.y+dy)){avatar.x+=dx;avatar.y+=dy}try{b.setPointerCapture(e.pointerId)}catch(e){}}});
document.addEventListener("pointerup",()=>holdDir=null);document.addEventListener("pointercancel",()=>holdDir=null);window.addEventListener("blur",()=>{keys.clear();holdDir=null});
document.addEventListener("click",e=>{let b=e.target.closest("[data-move]");if(b&&e.detail===0){let [dx,dy]={up:[0,-6],down:[0,6],left:[-6,0],right:[6,0]}[b.dataset.move];if(!blocked(avatar.x+dx,avatar.y+dy)){avatar.x+=dx;avatar.y+=dy}}});
$("#introStart").addEventListener("click",startTitle);$("#introBack").addEventListener("click",()=>{if(storyPage>0){storyPage--;renderStory()}});$("#introSkip").addEventListener("click",finishTitle);$("#introDirect").addEventListener("click",finishTitle);$("#introHelp").addEventListener("click",()=>{hideTitle();guide()});window.addEventListener("resize",()=>{if(!realData())line($("#miniChart"),trends(S.day,0).slice(0,4));if(view==="trend"&&!realData())line($("#largeChart"),trends(),true)});Art.logo($("#brandMark"));Art.logo($("#introMark"));Art.managerPortrait($("#portrait"));Art.mascot($("#mascot"));paintIcons(document);const resumed=resumeShift();const params=new URLSearchParams(location.search),requested=params.get("category");hideTitle();if(resumed)view="mall";if(!resumed&&CATS.some(c=>c.id===requested))briefCat=requested;render();if(!resumed&&params.get("start")!=="brief"&&!CATS.some(c=>c.id===requested))showTitle();
let prev=0;function animate(t){stepAvatar(t);if((view==="mall"||!$("#intro").hidden)&&t-prev>(place.type!=="exterior"||running?32:130)){drawScene(t);prev=t}requestAnimationFrame(animate)}requestAnimationFrame(animate);

refreshMarket();
setInterval(()=>{if(!document.hidden)refreshMarket()},60*60*1000);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-marketLastAttempt>15*60*1000)refreshMarket()});
