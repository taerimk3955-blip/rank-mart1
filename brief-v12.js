/* Weekly brief: evidence from GenRank's actual API response, not simulated ranks. */
const GENRANK_CATEGORY_KEYS={perfume:"products-beauty-fragrance",dessert:"places-cafes",fashion:"products-fashion",stationery:"products-office",living:"products-home",beauty:"products-beauty-makeup"};
const GENRANK_ORIGIN="https://www.genrank.com";
const VERIFIED_BRAND_LINKS={
  "유니클로": "https://www.genrank.com/ko-kr/e/%EC%9C%A0%EB%8B%88%ED%81%B4%EB%A1%9C",
  "무신사 스탠다드": "https://www.genrank.com/ko-kr/e/%EB%AC%B4%EC%8B%A0%EC%82%AC-%EC%8A%A4%ED%83%A0%EB%8B%A4%EB%93%9C",
  "Cartier": "https://www.genrank.com/ko-kr/e/cartier-2",
  "SPAO": "https://www.genrank.com/ko-kr/e/spao",
  "이케아": "https://www.genrank.com/ko-kr/e/%EC%9D%B4%EC%BC%80%EC%95%84",
  "한샘": "https://www.genrank.com/ko-kr/e/%ED%95%9C%EC%83%98",
  "Romand": "https://www.genrank.com/ko-kr/e/romand",
  "클리오": "https://www.genrank.com/ko-kr/e/%ED%81%B4%EB%A6%AC%EC%98%A4",
  "페리페라": "https://www.genrank.com/ko-kr/e/%ED%8E%98%EB%A6%AC%ED%8E%98%EB%9D%BC",
  "에뛰드하우스": "https://www.genrank.com/ko-kr/e/%EC%97%90%EB%9B%B0%EB%93%9C%ED%95%98%EC%9A%B0%EC%8A%A4",
  "The Saem": "https://www.genrank.com/ko-kr/e/the-saem",
  "라미 사파리": "https://www.genrank.com/ko-kr/e/%EB%9D%BC%EB%AF%B8-%EC%82%AC%ED%8C%8C%EB%A6%AC",
  "Daniel Smith": "https://www.genrank.com/ko-kr/e/daniel-smith",
  "미도리 MD 노트": "https://www.genrank.com/ko-kr/e/%EB%AF%B8%EB%8F%84%EB%A6%AC-md-%EB%85%B8%ED%8A%B8",
  "신한화구": "https://www.genrank.com/ko-kr/e/%EC%8B%A0%ED%95%9C%ED%99%94%EA%B5%AC",
  "컴포즈커피": "https://www.genrank.com/ko-kr/e/%EC%BB%B4%ED%8F%AC%EC%A6%88%EC%BB%A4%ED%94%BC",
  "투썸": "https://www.genrank.com/ko-kr/e/%ED%88%AC%EC%8D%B8",
  "메가커피": "https://www.genrank.com/ko-kr/e/%EB%A9%94%EA%B0%80%EC%BB%A4%ED%94%BC",
  "빽다방": "https://www.genrank.com/ko-kr/e/%EB%B9%BD%EB%8B%A4%EB%B0%A9",
  "성심당": "https://www.genrank.com/ko-kr/e/%EC%84%B1%EC%8B%AC%EB%8B%B9",
  "Byredo Blanche": "https://www.genrank.com/ko-kr/e/byredo-blanche",
  "조 말론 (Jo Malone) Wood Sage & Sea Salt": "https://www.genrank.com/ko-kr/e/%EC%A1%B0-%EB%A7%90%EB%A1%A0-jo-malone-wood-sage-sea-salt",
  "Bleu de Chanel": "https://www.genrank.com/ko-kr/e/bleu-de-chanel",
  "메종 마르지엘라 - 레플리카 레이지 선데이 모닝": "https://www.genrank.com/ko-kr/e/%EB%A9%94%EC%A2%85-%EB%A7%88%EB%A5%B4%EC%A7%80%EC%97%98%EB%9D%BC-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-%EB%A0%88%EC%9D%B4%EC%A7%80-%EC%84%A0%EB%8D%B0%EC%9D%B4-%EB%AA%A8%EB%8B%9D",
  "Tom Ford Tobacco Vanille": "https://www.genrank.com/ko-kr/e/tom-ford-tobacco-vanille-2"
};
let briefCat=null, briefBudget=100000;
const eBrief=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function editionLabel(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return null;
 const dt=new Date(s+"T12:00:00Z");dt.setUTCDate(dt.getUTCDate()+4);
 const y=dt.getUTCFullYear(),first=new Date(Date.UTC(y,0,1,12));
 return y+"-"+String(Math.ceil(((dt-first)/86400000+1)/7)).padStart(2,"0");
}
function categoryLink(c){const week=editionLabel(c?.week);return GENRANK_ORIGIN+"/ko-kr/"+(week?"w/"+week+"/":"")+"c/"+encodeURIComponent(c?.key||GENRANK_CATEGORY_KEYS[c?.id]||"products");}
function brandLink(c,r){return VERIFIED_BRAND_LINKS[r.name]||categoryLink(c)}
function briefSource(c){if(!c)return "";return '<div class="brief-source">출처: <a href="'+categoryLink(c)+'" target="_blank" rel="noopener noreferrer">GenRank.com</a> <span>· '+eBrief(c.week)+' 측정 주 · '+eBrief(c.name)+'</span></div>'}
function rankGain(r){return Number.isInteger(r.previous_rank)?r.previous_rank-r.rank:null}
function getDiscovery(data){
 const rows=data.categories.flatMap(c=>c.rows.map(r=>({c,r,gain:rankGain(r)}))).filter(x=>x.gain!==null);
 return rows.sort((a,b)=>b.gain-a.gain||a.r.rank-b.r.rank)[0]||null;
}
function scoreText(s){return Number.isFinite(s)?s.toLocaleString("ko-KR",{maximumFractionDigits:4}):"—"}
function gainLabel(g){return g===null?"신규 / 이전 순위 없음":g>0?"▲ "+g+"계단":g<0?"▼ "+Math.abs(g)+"계단":"유지"}
function buildRecommendation(src){
 const empties=S.slots.map((s,i)=>!s&&i<S.floors*2?i:-1).filter(i=>i>=0),slot=empties.includes(S.selected)?S.selected:(empties[0]??-1);
 const budget=Math.min(briefBudget,S.cash);
 const items=BRANDS.filter(b=>b.cat===src.id&&!S.slots.some(s=>s?.id===b.id)&&b.fee<=budget).map(b=>{
   const forecast=predicted({id:b.id,cat:b.cat,stock:18,level:1,pricing:1},slot<0?0:slot);
   const units=Math.min(18,forecast);
   const gross=(b.price-b.cost)*units;
   return {b,forecast,units,gross,eff:gross/b.fee};
 }).sort((a,b)=>b.eff-a.eff||a.b.fee-b.b.fee);
 return {slot,budget,items,pick:items[0]||null};
}
function evidenceRows(c){
 const sum=c.rows.reduce((a,r)=>a+(Number.isFinite(r.score)?r.score:0),0);
 return '<div class="brief-rank-table" role="table" aria-label="'+eBrief(c.name)+' GenRank 순위"><div class="brief-rank-head" role="row"><span>현재</span><span>브랜드 / 점수</span><span>이전</span><span>순위 이동</span></div>'+c.rows.map(r=>{
  const g=rankGain(r);return '<div class="brief-rank-row" role="row"><span class="brief-rank-no">'+r.rank+'</span><div><strong><a href="'+brandLink(c,r)+'" target="_blank" rel="noopener noreferrer" title="GenRank.com 원본">'+eBrief(r.name)+'</a></strong><small>점수 '+scoreText(r.score)+'</small><div class="brief-score-track"><i style="width:'+Math.min(100,Math.max(0,sum?100*r.score/sum:0))+'%"></i></div></div><span>'+ (r.previous_rank??"—")+'</span><span class="brief-gain '+(g>0?"gain":g<0?"loss":"")+'">'+eBrief(gainLabel(g))+'</span></div>';
 }).join("")+'</div>'+briefSource(c)+'<p class="brief-fine">막대는 같은 카테고리 상위 '+c.rows.length+'개 점수 합계에서 각 브랜드가 차지하는 비중입니다. 점수와 순위는 원본이며 실제 매출이나 시장 점유율이 아닙니다.</p>';
}
function renderDesk(){
 const root=$("#content"),data=realData(),n=data?.categories?.length||0;
 if(!data){
  root.innerHTML='<section class="brief-sheet"><div class="brief-mast"><div><p class="brief-kicker">RANK MART · 매장 기획실</p><h2>이번 주 무엇을 입점할까?</h2><p>매장 MD와 디자인·유통을 공부하는 예비 점장이 매주 월요일, 새 AI 추천 순위로 입점·재고 전략을 세우는 경영 게임.</p></div><canvas data-icon="mall" width="144" height="144"></canvas></div><div class="brief-wait" role="status"><b>'+eBrief(marketLabel())+'</b><p>실제 순위가 없을 때는 분석을 만들지 않습니다. 연결을 확인하거나 게임 체험을 이어갈 수 있어요.</p><button class="primary" data-action="market-refresh">실제 데이터 다시 확인</button><button class="secondary" data-view="mall">게임 체험하기</button></div>'+'<div class="brief-source">실제 원본: <a href="https://www.genrank.com/ko-kr" target="_blank" rel="noopener noreferrer">GenRank.com</a></div>'+'<button class="secondary" data-action="title">새 점장 발령 스토리</button></section>';paintIcons(root);return;
 }
 const discovered=getDiscovery(data);
 if(!briefCat||!data.categories.some(c=>c.id===briefCat))briefCat=(discovered?.c||data.categories[0]).id;
 const c=data.categories.find(c=>c.id===briefCat)||data.categories[0];
 const best=c.rows.filter(r=>rankGain(r)!==null).sort((a,b)=>rankGain(b)-rankGain(a)||a.rank-b.rank)[0];
 const g=best?rankGain(best):null,leader=c.rows[0],second=c.rows[1],gap=second&&Number.isFinite(leader.score)&&Number.isFinite(second.score)?leader.score-second.score:null;
 const count=data.categories.reduce((a,c)=>a+c.rows.length,0),comparable=data.categories.flatMap(c=>c.rows).filter(r=>rankGain(r)!==null).length;
 const rec=buildRecommendation(c),pick=rec.pick;
 const status=marketStatus==="live"&&!data.stale?"실제 API 연결 완료":data.stale?"저장된 실제 API 응답":"실제 API 응답";
 const fetched=new Date(data.updatedAt).toLocaleString("ko-KR",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"short"});
 const sourceAge=Math.max(0,Math.floor((Date.now()-Date.parse(data.updatedAt))/86400000));
 root.innerHTML='<section class="brief-sheet">'+
 '<div class="brief-mast"><div><p class="brief-kicker">WEEKLY BUYER\'S LETTER</p><h2>이번 주 무엇을 입점할까?</h2><p>매장 MD와 유통·디자인을 공부하는 예비 점장이 매주 월요일 새 순위로 입점·재고 전략을 실험하는 픽셀 경영 게임.</p></div><canvas data-icon="mall" width="144" height="144"></canvas></div>'+
 '<div class="brief-status" role="status"><div><span class="brief-live-dot"></span><b>'+status+'</b><span>'+eBrief(data.week)+' 측정 주</span></div><small>한국어 전국 · '+n+'개 분야 / '+count+'개 실제 순위 · 수집 '+eBrief(fetched)+(data.partial?' · 일부 자료 없음':'')+(marketBusy?' · 새 주 확인 중':'')+(marketIssue?' · '+eBrief(MARKET_ISSUES[marketIssue]||'연결 확인 필요'):'')+(sourceAge>0?' · '+sourceAge+'일 전 수집':'')+'</small><button class="brief-refresh" data-action="market-refresh">갱신 확인</button></div>'+
 '<div class="brief-discovery"><div class="brief-section-label"><span>01 / 이번 주 발견</span><a href="'+categoryLink(discovered?.c||c)+'" target="_blank" rel="noopener noreferrer">원본 순위 ↗</a></div>'+
 (discovered&&discovered.gain>0?'<h3>'+eBrief(discovered.r.name)+'의 순위가 '+discovered.gain+'계단 올랐어요.</h3><div class="rank-motion"><div><small>이전 순위</small><strong>'+discovered.r.previous_rank+'<sub>위</sub></strong></div><span class="rank-arrow">→</span><div class="rank-current"><small>이번 주</small><strong>'+discovered.r.rank+'<sub>위</sub></strong></div><div class="rank-note"><b>+'+discovered.gain+'</b><span>순위 상승</span></div></div><p>'+n+'개 분야에서 수집한 '+count+'개 상위 순위 중 이전 순위가 있는 '+comparable+'개를 비교했을 때 가장 큰 상승이에요. '+eBrief(discovered.c.name)+'의 기회로 살펴보세요.</p>'+briefSource(discovered.c):'<h3>상위 순위의 변화부터 살펴보세요.</h3><p>이전 순위 비교가 가능한 범위에서 큰 상승 항목이 확인되지 않았습니다.</p>'+briefSource(c))+
 '<div class="brief-discovery-actions"><button class="primary" data-brief-focus="'+(discovered?.c.id||c.id)+'">이 분야로 입점 전략 세우기</button><button class="secondary" data-view="mall">백화점 운영하기</button></div>'+contrastHTML(data)+'</div>'+
 '<div class="brief-config" id="brief-operations"><div class="brief-section-label"><span>02 / 나의 입점 전략</span><a href="'+categoryLink(c)+'" target="_blank" rel="noopener noreferrer">출처: GenRank.com ↗</a></div><h3>관심 분야와 계약 예산을 선택하세요.</h3><div class="brief-cats" aria-label="관심 분야">'+CATS.map(k=>'<button data-brief-cat="'+k.id+'" aria-pressed="'+(k.id===c.id)+'" '+(!data.categories.some(z=>z.id===k.id)?'disabled':'')+' class="'+(k.id===c.id?'active':'')+'">'+iconMarkup(k.id,24)+'<span>'+k.name+'</span></button>').join("")+'</div>'+
 '<div class="brief-filter"><label for="briefBudget">입점 예산</label><select id="briefBudget"><option value="70000" '+(briefBudget===70000?'selected':'')+'>7만원</option><option value="100000" '+(briefBudget===100000?'selected':'')+'>10만원</option><option value="150000" '+(briefBudget===150000?'selected':'')+'>15만원</option><option value="200000" '+(briefBudget===200000?'selected':'')+'>20만원</option></select><span>실제 사용 가능 '+won(rec.budget)+'</span></div>'+
 '<div class="brief-spot"><strong>'+eBrief(c.name)+'</strong><span>게임 수요 <b>'+c.index+'</b> <small>기준 100</small></span></div><p class="brief-observation">'+(best&&g>0?eBrief(best.name)+' · '+best.previous_rank+'위에서 '+best.rank+'위로 상승했어요.':gap!==null?'1위 '+eBrief(leader.name)+' / 2위 '+eBrief(second.name)+'의 점수 차는 '+scoreText(gap)+'점이에요.':'수집된 실제 순위 목록을 확인하세요.')+' 아래 원본 수치로 판단해 보세요.</p>' +briefSource(c)+'</div>'+
 '<div class="brief-recommend"><div class="brief-section-label"><span>03 / 추천 입점안</span><span>게임 시뮬레이션</span></div>'+
 (pick?'<div class="brief-product">'+iconMarkup("brand:"+pick.b.id,32)+'<div><small>'+eBrief(cat(pick.b.cat).name)+' · 가상 브랜드</small><h3>'+eBrief(pick.b.name)+'</h3><p>'+eBrief(pick.b.kr)+' / '+eBrief(pick.b.desc)+'</p></div></div><dl class="brief-figures"><div><dt>입점비</dt><dd>'+won(pick.b.fee)+'</dd></div><div><dt>예상 판매</dt><dd>'+pick.units+' / 18개</dd></div><div><dt>예상 상품마진</dt><dd>'+won(pick.gross)+'</dd></div></dl><p class="brief-fine">실제 순위에서 계산한 게임 수요 '+c.index+' 및 가상 상품의 판매가·원가·입점비를 반영했습니다. 계약 예산 안에서 첫 재고 18개의 예상 상품마진/입점비가 가장 높은 매장입니다. 임대료 및 추가 비용 제외; 실제 상거래 예측이 아닙니다.</p>'+briefSource(c)+'<div class="brief-cta"><button class="primary" data-brief-contract="'+pick.b.id+'" '+(running?'disabled':'')+'>'+(rec.slot>=0?'추천 매장 계약하기':'계약 가능 매장 확인')+'</button><button class="secondary" data-brief-market="'+c.id+'">다른 입점안 비교</button></div>': '<h3>이 예산에서 새로 계약할 매장이 없어요.</h3><p>입점한 매장을 관리하거나 예산을 높여 보세요.</p><div class="brief-cta"><button class="primary" data-brief-market="'+c.id+'">해당 분야 매장 보기</button><button class="secondary" data-view="mall">내 백화점 관리</button></div>')+
 '</div>'+weeklyComparisonHTML(c,rec)+'<div class="brief-config"><div class="brief-section-label"><span>04 / 분석 근거</span><a href="'+categoryLink(c)+'" target="_blank" rel="noopener noreferrer">측정 주 원본 ↗</a></div><h3>실제 상위 '+c.rows.length+'개 순위</h3>'+evidenceRows(c)+'</div>'+weeklyJournalHTML(data)+'<div class="brief-bottom"><button class="primary" data-view="mall">백화점 플레이</button><button class="secondary" data-action="title">발령 이야기 보기</button><a href="./research/'+c.id+'/index.html">측정 주별 자료 보관함 ↗</a><a href="https://rank-mart-pixel.netlify.app/api/market" target="_blank" rel="noopener noreferrer">실제 API 응답 ↗</a></div><p class="brief-fine">다음 주 새로운 GenRank 에디션이 나오면 순위·운영 수요가 갱신됩니다. 7일 경영 결과와 엔딩은 기기에 저장됩니다. 실제 브랜드와 게임 속 가상 매장은 별개입니다.</p></section>';
 paintIcons(root);
}
function updateBriefBudget(e){if(e.target.id==="briefBudget"){briefBudget=Number(e.target.value);renderDesk();$("#briefBudget")?.focus({preventScroll:true});}}
document.addEventListener("change",updateBriefBudget);
function applyBriefCategory(id){briefCat=id;if(view!=="desk")view="desk";render();}
function focusBrief(id){applyBriefCategory(id);requestAnimationFrame(()=>$("#brief-operations")?.scrollIntoView({behavior:"smooth",block:"start"}))}
function briefMarket(id){closeModal();view="brands";filter=id;render();$(".center")?.scrollIntoView({behavior:"smooth",block:"start"});}
function annotateSources(){
 const data=realData();if(!data)return;
 const map=new Map(data.categories.map(c=>[c.id,c]));
 $$("#quickTrends .trend-row").forEach((el,i)=>{const c=map.get(trends()[i]?.id);if(c){const a=document.createElement("a");a.className="row-origin";a.href=categoryLink(c);a.target="_blank";a.rel="noopener noreferrer";a.textContent="출처: GenRank.com · "+c.week;el.append(a)}});
 $$("#content .product-art[data-category]").forEach(el=>{const c=map.get(el.dataset.category);if(c)el.parentElement.querySelector(".product-body")?.insertAdjacentHTML("beforeend",briefSource(c));});
 $$("#picks .pick").forEach(el=>{const source=map.get(brand(el.dataset.brand)?.cat);if(source)el.insertAdjacentHTML("afterend",briefSource(source));});
 $$("#marketBars > div").forEach((el,i)=>{const src=map.get(trends(S.day,0)[i]?.id);if(src){const a=document.createElement("a");a.className="footer-origin";a.href=categoryLink(src);a.target="_blank";a.rel="noopener noreferrer";a.textContent="GenRank.com";el.append(a)}});
}

// One-click entry never hides the original three-scene story from new visitors.
function renderIntroEvidence(){
 const el=$("#introEvidence");if(!el)return;
 const data=realData(),d=data&&getDiscovery(data);
 const msg=data?(d&&d.gain>0?eBrief(d.r.name)+' '+d.r.previous_rank+'위 → '+d.r.rank+'위':'이번 주 '+data.categories.length+'개 분야 실제 순위 수집'):'실제 순위를 확인하고 첫 입점 전략을 세워 보세요.';
 const label=data?(data.stale?'저장된 실제 응답':'실제 API 연결')+' · '+data.week+' 측정 주':marketBusy?'실제 API 확인 중':'실제 순위 연결 대기';
 const href=data?categoryLink(d?.c||data.categories[0]):GENRANK_ORIGIN+"/ko-kr";
 el.innerHTML='<div><strong>'+msg+'</strong><small>'+eBrief(label)+'</small></div><a href="'+href+'" target="_blank" rel="noopener noreferrer">출처: GenRank.com</a>';
}
function rankMotion(c){
 const values=c.rows.map(rankGain).filter(x=>x!==null);
 return {avg:values.length?values.reduce((a,b)=>a+b,0)/values.length:null,up:values.filter(v=>v>0).length,down:values.filter(v=>v<0).length,flat:values.filter(v=>v===0).length,n:values.length};
}
function contrastHTML(data){
 const evidence=data.categories.map(c=>({c,...rankMotion(c)})).filter(x=>x.n>0);
 if(!evidence.length)return "";
 const fast=[...evidence].sort((a,b)=>b.avg-a.avg||b.up-a.up)[0];
 const stable=[...evidence].filter(x=>x.n>=2&&x.flat===x.n&&x.c.id!==fast.c.id).sort((a,b)=>b.c.index-a.c.index)[0];
 if(!stable||fast.avg<=0)return "";
 const item=(x,label,detail)=>'<div class="strategy-contrast-item"><small>'+label+'</small><strong>'+eBrief(x.c.name)+'</strong><p>'+detail+'</p><button class="secondary" data-brief-focus="'+x.c.id+'">이 전략 비교하기</button>'+briefSource(x.c)+'</div>';
 return '<div class="strategy-contrast"><h3>상승을 노릴까, 안정적인 분야를 고를까?</h3><p>수집한 분야 내 순위 이동을 비교했어요. 점수 크기는 분야 사이에서 비교하지 않습니다.</p><div>'+item(fast,"상승 탐색","이전 순위가 있는 "+fast.n+"개 평균 "+(fast.avg>0?"+":"")+scoreText(fast.avg)+"계단 · 상승 "+fast.up+"개 / 하락 "+fast.down+"개")+item(stable,"순위 안정","이전 순위가 있는 "+stable.n+"개 모두 동일 순위 · 게임 수요 "+stable.c.index)+'</div><p class="brief-fine">상승 탐색은 이전 순위가 있는 수집 브랜드의 평균 이동이 가장 큰 분야입니다. 안정은 표본 전체 순위가 변하지 않은 분야 중 게임 수요가 가장 높은 분야입니다. 실제 투자·판매를 보장하지 않습니다.</p></div>';
}
function weeklyPlans(){if(!Array.isArray(S.weeklyPlans))S.weeklyPlans=[];return S.weeklyPlans}
function weeklyPlanFor(id,week=realData()?.week){return weeklyPlans().find(p=>p.id===id&&p.week===week)}
function compareForecast(b,slot,index){
 const virtual={id:b.id,cat:b.cat,stock:18,level:1,pricing:1};
 const baseline=predicted(virtual,slot,100),live=predicted(virtual,slot,index);
 const need=Math.max(0,Math.min(60,live)-18);
 return {baseline,live,delta:live-baseline,need,stockCost:need*b.cost};
}
function weeklyComparisonHTML(c,rec){
 if(!rec.pick)return "";
 const b=rec.pick.b,slot=rec.slot<0?S.floors*2-1:rec.slot,f=compareForecast(b,slot,c.index);
 const fresh=weeklyPlanFor(b.id,c.week);
 const status=rec.slot<0?'현재 빈 매장 없음 · 마지막 운영 슬롯 조건으로 비교':'예상 입점 위치: '+slotLabel(slot);
 const delta=f.delta===0?'차이 없음':(f.delta>0?'+':'')+f.delta+'개';
 const other=rec.items.filter(x=>x.b.id!==b.id).slice(0,2);
 return '<section class="brief-experiment"><div class="brief-section-label"><span>입점 실험실 · 동일 조건 비교</span><span>게임 예측</span></div><h3>실제 순위를 적용하면 얼마나 달라질까?</h3><p>'+eBrief(b.kr)+' · '+eBrief(status)+' · 기본 영업, 추가 이벤트 미반영</p><div class="experiment-pair"><div><small>중립 수요 100</small><strong>'+f.baseline+'<sub>개</sub></strong><i style="width:'+Math.min(100,f.baseline/Math.max(f.baseline,f.live,1)*100)+'%"></i></div><div><small>실제 순위 반영 '+c.index+'</small><strong>'+f.live+'<sub>개</sub></strong><i style="width:'+Math.min(100,f.live/Math.max(f.baseline,f.live,1)*100)+'%"></i></div></div><div class="experiment-result"><strong>게임 예상 수요 '+delta+'</strong><span>'+(f.need?'초기 재고 18개 → '+(18+f.need)+'개 권장 · 추가 발주 '+won(f.stockCost):'초기 재고 18개로 기본 예상 수요 충족')+'</span></div><p class="brief-fine">매장 위치·인기도·가격·브랜드 품질을 동일하게 두고 게임 수요 지수만 100에서 '+c.index+'로 바꾼 비교입니다. 실제 판매량 예측이 아니며 영업 이벤트에 따라 결과가 달라집니다.</p>'+briefSource(c)+(other.length?'<div class="experiment-alternatives"><b>예산 내 다른 후보</b>'+other.map(x=>'<button class="secondary" data-brief-contract="'+x.b.id+'" '+(running?'disabled':'')+'><span>'+eBrief(x.b.kr)+'</span><small>'+won(x.b.fee)+' · 예상 상품마진 '+won(x.gross)+'</small></button>').join("")+'</div>':'')+'<div class="brief-cta"><button class="secondary" data-brief-plan="'+b.id+'" '+(running?'disabled':'')+'>'+(fresh?'입점 계획 다시 저장':'이번 주 계획 저장')+'</button><button class="primary" data-brief-contract="'+b.id+'" '+(running?'disabled':'')+'>'+(rec.slot<0?'매장 확보 후 계약':'추천 매장 계약하기')+'</button></div></section>';
}
function planSnapshot(id){
 const data=realData(),b=brand(id),c=data?.categories.find(x=>x.id===b?.cat);
 if(!b||!c||running||b.fee>Math.min(briefBudget,S.cash)||S.slots.some(s=>s?.id===id))return null;
 const slots=S.slots.map((s,i)=>!s&&i<S.floors*2?i:-1).filter(i=>i>=0),slot=slots.includes(S.selected)?S.selected:(slots[0]??-1);
 const f=compareForecast(b,slot<0?S.floors*2-1:slot,c.index);
 return {id,cat:b.cat,week:data.week,source:categoryLink(c),index:c.index,day:S.day,amount:briefBudget,fee:b.fee,...f,contractDay:null,outcome:null};
}
function saveWeeklyPlan(id,quiet=false){
 const plan=planSnapshot(id);if(!plan){if(!quiet)notify("현재 실제 순위와 계약 예산을 먼저 확인해 주세요.");return null}
 const list=weeklyPlans(),i=list.findIndex(p=>p.id===id&&p.week===plan.week);
 if(i>=0)list[i]=plan;else list.unshift(plan);
 S.weeklyPlans=list.slice(0,40);save();
 if(!quiet){renderDesk();notify("이번 주 점장 일지에 입점 계획을 저장했어요.")}
 return plan;
}
function openWeeklyContract(id){
 if(!saveWeeklyPlan(id,true)){notify("현재 예산이나 입점 상태를 확인해 주세요.");return}
 brandModal(id);
}
function linkWeeklyContract(id,slot){
 const p=weeklyPlanFor(id),b=brand(id);
 if(p&&b){Object.assign(p,compareForecast(b,slot,p.index),{contractDay:S.day,slot});save()}
}
function weeklyStockModal(i){
 const s=S.slots[i],b=s&&brand(s.id),p=b&&weeklyPlanFor(b.id);if(!p||!b)return;
 const target=Math.min(60+(s.level-1)*25,p.live);
 const n=Math.max(0,Math.min(target-s.stock,Math.floor(S.cash/b.cost)));
 if(n<1)return;
 showModal('<span class="overline">WEEKLY STOCK PLAN</span><h2 id="modalTitle">'+eBrief(b.kr)+' 첫 발주</h2><p>입점 계획에서 계산한 기본 영업 예상 수요에 맞춰 재고를 준비해요.</p><div class="detail-list"><div><span>측정 주</span><b>'+eBrief(p.week)+'</b></div><div><span>게임 수요</span><b>'+p.index+'</b></div><div><span>현재 재고 / 권장</span><b>'+s.stock+' / '+target+'개</b></div><div><span>추가 입고 / 비용</span><b>'+n+'개 · '+won(n*b.cost)+'</b></div></div><div class="brief-source"><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">출처: GenRank.com</a> · '+p.week+' 측정 주</div><div class="modal-actions"><button class="secondary" data-action="close">나중에 발주</button><button class="primary" data-brief-stock="'+i+'">권장량 입고하기</button></div>');
}
function applyWeeklyStock(i){
 if(running)return;const s=S.slots[i],b=s&&brand(s.id),p=b&&weeklyPlanFor(b.id);if(!p||!b)return;
 const n=Math.max(0,Math.min(Math.min(60+(s.level-1)*25,p.live)-s.stock,Math.floor(S.cash/b.cost)));
 if(n>0&&spend(n*b.cost)){s.stock+=n;save();closeModal();render();notify(b.kr+" 권장 재고 "+n+"개 입고 완료!")}
}
function recordWeeklyOutcome(report){
 for(const p of weeklyPlans()){
  if(p.outcome||!p.contractDay||p.contractDay>report.day||p.week!==report.marketWeek)continue;
  const item=report.items.find(i=>i.id===p.id);if(item){p.outcome={day:report.day,units:item.units,revenue:item.revenue};}
 }
}
function weeklyOutcomeHTML(report){
 const list=weeklyPlans().filter(p=>p.outcome?.day===report.day);
 if(!list.length)return "";
 return '<div class="weekly-journal"><h3>입점 실험 결과</h3>'+list.map(p=>'<article><strong>'+eBrief(brand(p.id)?.kr||p.id)+'</strong><div class="journal-figures"><span>계획 예상 '+p.live+'개</span><b>실제 게임 판매 '+p.outcome.units+'개</b><span>매출 '+won(p.outcome.revenue)+'</span></div><p>예상과 판매량의 차이는 재고, 가격, 영업 이벤트 등 게임 조건에 따라 발생합니다.</p><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">출처: GenRank.com · '+eBrief(p.week)+'</a></article>').join("")+'</div>';
}
function weeklyJournalHTML(data){
 const list=weeklyPlans();if(!list.length)return '<section class="weekly-journal"><h3>나의 주간 점장 일지</h3><p>입점 실험을 저장하면 측정 주, 예상 수요, 계약 및 실제 게임 판매 결과를 기록해요. 다음 에디션에서 다시 비교할 수 있습니다.</p></section>';
 const newWeek=list.some(p=>p.week!==data.week);
 return '<section class="weekly-journal"><h3>나의 주간 점장 일지</h3><p>'+(newWeek?'이전 측정 주와 현재 '+eBrief(data.week)+' 에디션이 달라졌어요. 새 입점 전략을 비교해 보세요.':'이번 측정 주에 설정한 전략을 기억해 두고 영업 결과와 비교하세요.')+'</p>'+list.slice(0,5).map(p=>'<article><div class="journal-title"><strong>'+eBrief(brand(p.id)?.kr||p.id)+'</strong><span>'+eBrief(p.week)+'</span></div><div class="journal-figures"><span>게임 수요 '+p.index+'</span><span>예상 '+p.live+'개</span><b>'+(p.outcome?'판매 '+p.outcome.units+'개':p.contractDay?'입점 완료':'계획 저장')+'</b></div><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">출처: GenRank.com · '+eBrief(p.week)+'</a></article>').join("")+'</section>';
}
