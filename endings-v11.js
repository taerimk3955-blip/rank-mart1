/* Seven-day management story, independent of the DOM. */
(function(root){
"use strict";
const TERM_DAYS=7;
const PATHS=[
 {id:"balanced",name:"균형 있는 백화점",icon:"mall",desc:"매출과 방문객, 서비스와 성장을 고르게 운영해요."},
 {id:"trend",name:"유행을 이끄는 백화점",icon:"trend",desc:"인기 카테고리 입점과 데이터에 맞춘 진열을 우선해요."},
 {id:"heart",name:"단골이 사랑하는 백화점",icon:"bag",desc:"인사, 친절한 응대, 고객 만족도에 집중해요."},
 {id:"design",name:"취향을 발견하는 백화점",icon:"decor",desc:"매장별 색과 가구, 외부 공간을 차별화해요."},
 {id:"profit",name:"알차게 성장하는 백화점",icon:"report",desc:"재고 손실을 줄이고 영업 이익과 신규 입점을 챙겨요."}
];
const ENDINGS=[
 {id:"flagship",name:"봄빛 거리의 랜드마크",tag:"GRAND OPENING",color:"#a96383",seal:"★",icon:"mall",scene:"celebrate",hint:"운영 매장 5개 이상 · 카테고리 4개 이상 · 평균 만족도 85점 · 목표 5회 · 7일 영업 이익 120만원",
 speaker:"본사 인사팀",line:"매출과 고객 경험을 모두 지켜냈군요. 봄빛점은 이제 랭크마트의 대표 매장입니다.",epilogue:"정문 앞에 긴 리본이 걸렸다. 처음 받은 발령장은 어느새 새로운 점장들의 교육 자료가 되었고, 봄빛 거리는 오늘도 당신의 백화점에서 하루를 시작한다."},
 {id:"trend",name:"유행의 시작점",tag:"TREND EDITOR",color:"#8977ae",seal:"↗",icon:"trend",scene:"trend",hint:"인기 상위 2개 카테고리를 모두 운영한 날 4일 · 트렌드 진열 선택 7회 · 영업 이익 40만원",
 speaker:"지역 매거진 편집자",line:"이 거리에서 새 상품이 유행하기 시작한다는 이야기가 있어요. 다음 호의 표지는 랭크마트로 정했답니다.",epilogue:"점장은 매일의 순위를 기록했다. 흩어진 숫자들은 이제 새로운 브랜드를 만나는 지도처럼 쓰인다. 다음 유행을 가장 먼저 발견할 사람은 누구일까?"},
 {id:"heart",name:"우리가 다시 찾는 곳",tag:"NEIGHBORHOOD FAVORITE",color:"#749c83",seal:"♥",icon:"bag",scene:"heart",hint:"평균 만족도 88점 · 손님 인사 또는 친절 서비스 4일 · 영업 이익 10만원",
 speaker:"매니저 로지",line:"점장님, 오늘도 같은 손님이 찾아오셨어요. 여기만 오면 기분이 좋아진대요.",epilogue:"유명한 상품보다 먼저 떠오르는 것은 다정한 인사와 작은 서비스였다. 단골들의 손편지가 안내 데스크 한쪽을 가득 채웠다."},
 {id:"design",name:"취향이 머무는 층",tag:"THE LITTLE DESIGN MUSEUM",color:"#bb8a76",seal:"✿",icon:"decor",scene:"design",hint:"색상 또는 가구 변경 매장 4개 · 서로 다른 테마 3종 이상 · 가구 2종 이상 · 외부 장식 2개",
 speaker:"매장 디자이너",line:"누군가 랭크마트를 작은 전시관 같다고 했어요. 층마다 다른 취향이 자연스럽게 이어지네요.",epilogue:"리본을 따라 올라간 손님들은 향수, 디저트, 문구 사이에서 자신만의 취향을 발견했다. 당신이 고른 색과 배치는 봄빛점의 또 다른 브랜드가 되었다."},
 {id:"profit",name:"다음 층의 열쇠",tag:"PROFIT & GROWTH",color:"#b5965f",seal:"◆",icon:"report",scene:"office",hint:"7일 영업 이익 130만원 · 운영 매장 4개 이상 · 일일 목표 4회",
 speaker:"본사 운영팀",line:"탄탄한 운영 성적을 확인했습니다. 다음 시즌에는 더 큰 프로젝트를 맡겨도 되겠군요.",epilogue:"오래 묵히는 재고도, 무리한 확장도 피한 점장에게 새로운 층의 열쇠가 전달되었다. 작은 숫자가 모여 다음 도전을 열었다."},
 {id:"quiet",name:"내일의 문을 열며",tag:"A NEW MORNING",color:"#a58b9e",seal:"○",icon:"book",scene:"morning",hint:"특별 엔딩의 조건을 충족하지 못했지만 계속 운영할 수 있는 경우",
 speaker:"매니저 로지",line:"첫 평가가 끝났네요. 아직 우리가 바꿔 볼 수 있는 게 많아요. 내일은 어떤 날이 될까요?",epilogue:"큰 화제는 아니었지만 오늘도 몇 사람이 다시 오겠다고 인사를 건넸다. 점장은 불을 끄고, 다음 아침 준비 목록에 작은 별표를 그렸다."},
 {id:"rest",name:"잠시 닫힌 문",tag:"SEE YOU AGAIN",color:"#857c92",seal:"◇",icon:"book",scene:"closed",hint:"7일 영업 이익 적자 또는 평균 만족도 50점 미만, 영업 재개 불가",
 speaker:"매니저 로지",line:"괜찮아요, 점장님. 잠깐 멈추고 제대로 준비하는 것도 운영의 일부예요.",epilogue:"불이 꺼진 쇼윈도에는 준비 중이라는 작은 팻말이 걸렸다. 이것이 마지막은 아니다. 새로운 발령장에서 다시 이야기를 쓸 수 있다."}
];
const num=v=>Number.isFinite(v)?v:0;
function create(startDay=1,number=1){return {startDay,number,direction:"balanced",result:null}}
function stats(state){
 const c=state.chapter||create(state.day||1),days=(state.history||[]).filter(r=>r.day>=c.startDay&&r.day<c.startDay+TERM_DAYS),size=days.length;
 const slots=(state.slots||[]).filter(Boolean),vars=slots.map(s=>({theme:s.interior?.theme||"classic",fixture:s.interior?.fixture||"none"}));
 const moodRows=days.filter(r=>Number.isFinite(r.mood));
 return {days:size,profit:days.reduce((n,r)=>n+num(r.profit),0),revenue:days.reduce((n,r)=>n+num(r.revenue),0),visitors:days.reduce((n,r)=>n+num(r.visitors),0),
 mood:moodRows.length?Math.round(moodRows.reduce((n,r)=>n+r.mood,0)/moodRows.length):0,missions:days.filter(r=>r.missionOk).length,stores:slots.length,categories:new Set(slots.map(s=>s.cat)).size,
 trendDays:days.filter(r=>r.trendCoverage>=2).length,trendChoices:days.reduce((n,r)=>n+num(r.trendChoices),0),careDays:days.filter(r=>r.greet||r.plan==="care").length,
 designed:vars.filter(v=>v.theme!=="classic"||v.fixture!=="none").length,themes:new Set(vars.map(v=>v.theme)).size,fixtures:new Set(vars.filter(v=>v.fixture!=="none").map(v=>v.fixture)).size,decor:(state.decor||[]).length,cash:num(state.cash)};
}
function eligible(s){return {
 flagship:s.days>=TERM_DAYS&&s.stores>=5&&s.categories>=4&&s.mood>=85&&s.missions>=5&&s.profit>=1200000,
 trend:s.trendDays>=4&&s.trendChoices>=7&&s.profit>=400000,
 heart:s.mood>=88&&s.careDays>=4&&s.profit>=100000,
 design:s.designed>=4&&s.themes>=3&&s.fixtures>=2&&s.decor>=2,
 profit:s.profit>=1300000&&s.stores>=4&&s.missions>=4
}}
function evaluate(state,emergency=false){
 const c=state.chapter||create(state.day||1),s=stats(state);if(c.result)return c.result;if(s.days<TERM_DAYS&&!emergency)return null;
 const pass=eligible(s);let id;
 if(emergency||s.profit<0||s.mood<50)id="rest";
 else if(pass.flagship)id="flagship";
 else if(c.direction!=="balanced"&&pass[c.direction])id=c.direction;
 else id=["trend","heart","design","profit"].find(k=>pass[k])||"quiet";
 return {id,number:c.number,startDay:c.startDay,endDay:Math.max(c.startDay,(state.day||1)-1),direction:c.direction,stats:s,visual:{decor:[...(state.decor||[])]},emergency:!!emergency};
}
function get(id){return ENDINGS.find(e=>e.id===id)}
root.RankEndings={TERM_DAYS,PATHS,ENDINGS,create,stats,eligible,evaluate,get};
})(globalThis);
