import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const snapshot=JSON.parse(fs.readFileSync('data/verified-week.json','utf8'));
function gameVM(){
 const root={innerHTML:"",querySelectorAll:()=>[]};
 const ctx={
  console,URLSearchParams,URL,Date,Math,Number,JSON,Array,Set,Map,performance,
  document:{addEventListener(){},querySelector:()=>root,querySelectorAll:()=>[],getElementById:()=>({textContent:JSON.stringify(snapshot)})},
  localStorage:{getItem:()=>null,setItem(){}},location:{hostname:"taerimk3955-blip.github.io",search:""}
 };
 vm.createContext(ctx);
 vm.runInContext(fs.readFileSync('endings-v11.js','utf8'),ctx);
 vm.runInContext(fs.readFileSync('brief-v12.js','utf8'),ctx);
 const code=fs.readFileSync('game-v10.js','utf8');
 vm.runInContext(code.slice(0,code.indexOf('document.addEventListener("click",e=>{')),ctx);
 vm.runInContext('market={...'+JSON.stringify(snapshot)+',stale:true};marketStatus="cached";',ctx);
 return {ctx,root,run:(s)=>vm.runInContext(s,ctx)};
}
test('actual measured record +4 from prior 8 to 4, not a mock rank',()=>{
 const {run}=gameVM();
 assert.equal(run('getDiscovery(market).r.name'),'미도리 MD 노트');
 assert.equal(run('getDiscovery(market).gain'),4);
 assert.equal(run('editionLabel("2026-12-20")'),'2026-52');
 assert.equal(run('categoryLink(getDiscovery(market).c)'),'https://www.genrank.com/ko-kr/w/2026-52/c/products-office');
});
test('selected category and budget change the actual game recommendation',()=>{
 const {run}=gameVM();
 assert.equal(run('briefBudget=70000;buildRecommendation(market.categories.find(c=>c.id==="stationery")).pick.b.id'),'milky');
 assert.equal(run('briefBudget=10000;buildRecommendation(market.categories.find(c=>c.id==="stationery")).pick'),null);
 assert.equal(run('briefBudget=150000;buildRecommendation(market.categories.find(c=>c.id==="beauty")).pick.b.cat'),'beauty');
 assert.equal(run('S.cash=1000;buildRecommendation(market.categories.find(c=>c.id==="beauty")).pick'),null);
});
test('desk displays source, edition, actual evidence, action and stored data honestly',()=>{
 const {run,root}=gameVM();
 run('renderDesk()');
 assert.match(root.innerHTML,/저장된 실제 API 응답/);
 assert.match(root.innerHTML,/미도리 MD 노트/);
 assert.match(root.innerHTML,/2026-12-20/);
 assert.match(root.innerHTML,/GenRank\.com/);
 assert.match(root.innerHTML,/추천 매장 계약하기/);
 assert.match(root.innerHTML,/게임 시뮬레이션/);
 assert.match(root.innerHTML,/82\.9378/);
});
test('without actual response no fabricated evidence is displayed',()=>{
 const {run,root}=gameVM();
 run('market=null;marketStatus="UPSTREAM_UNAVAILABLE";renderDesk()');
 assert.match(root.innerHTML,/실제 순위가 없을 때는 분석을 만들지 않습니다/);
 assert.doesNotMatch(root.innerHTML,/미도리 MD 노트/);
});

test('data-derived simulation compares fixed brand and conditions, not raw cross-category scores',()=>{
 const {run}=gameVM();
 assert.equal(run('compareForecast(brand("petal"),3,100).delta'),0);
 assert.equal(run('compareForecast(brand("moon"),3,150).live > compareForecast(brand("moon"),3,100).live'),true);
 assert.equal(run('compareForecast(brand("moon"),3,65).live < compareForecast(brand("moon"),3,100).live'),true);
 assert.equal(run('compareForecast(brand("petal"),3,150).stockCost===compareForecast(brand("petal"),3,150).need*brand("petal").cost'),true);
});
test('weekly strategy saved without spending, records first matching-week outcome, preserves actual source',()=>{
 const {run}=gameVM();
 assert.equal(run('const cashBefore=S.cash;briefBudget=100000;saveWeeklyPlan("petal",true).week'),snapshot.week);
 assert.equal(run('S.cash===cashBefore'),true);
 assert.equal(run('weeklyPlanFor("petal").source'),'https://www.genrank.com/ko-kr/w/2026-52/c/products-office');
 run('linkWeeklyContract("petal",3);recordWeeklyOutcome({day:1,marketWeek:"2026-12-13",items:[{id:"petal",units:14,revenue:152600}]})');
 assert.equal(run('weeklyPlanFor("petal").outcome'),null);
 run('recordWeeklyOutcome({day:1,marketWeek:market.week,items:[{id:"petal",units:15,revenue:163500}]})');
 assert.equal(run('weeklyPlanFor("petal").outcome.units'),15);
 run('recordWeeklyOutcome({day:2,marketWeek:market.week,items:[{id:"petal",units:99,revenue:0}]})');
 assert.equal(run('weeklyPlanFor("petal").outcome.units'),15);
});
test('live briefing contains visible launch, comparison, source, and plan actions',()=>{
 const {run,root}=gameVM();
 run('renderIntroEvidence()');assert.match(root.innerHTML,/미도리 MD 노트 8위 → 4위/);
 assert.match(root.innerHTML,/출처: GenRank.com/);
 run('renderDesk()');
 assert.match(root.innerHTML,/중립 수요 100/);
 assert.match(root.innerHTML,/이번 주 계획 저장/);
 assert.match(root.innerHTML,/나의 주간 점장 일지/);
 assert.match(root.innerHTML,/data-brief-contract=/);
});
test('prologue is default, allows immediate briefing and continues in-progress shifts',()=>{
 const js=fs.readFileSync('game-v10.js','utf8'),html=fs.readFileSync('index.html','utf8');
 assert.match(js,/if\(!resumed&&params\.get\("start"\)!=="brief"&&!CATS\.some\(c=>c\.id===requested\)\)showTitle\(\)/);
 assert.match(js,/function finishTitle\(\)\{hideTitle\(\);S\.introSeen=true;view="desk"/);
 assert.match(html,/id="introDirect"/);
 assert.match(html,/brief-v12\.js\?v=13\.0/);
});
test('actual category contrast distinguishes momentum from stability',()=>{
 const {run}=gameVM();
 assert.equal(run('rankMotion(market.categories.find(c=>c.id==="stationery")).avg'),0.8);
 assert.equal(run('rankMotion(market.categories.find(c=>c.id==="fashion")).flat'),5);
 assert.match(run('contrastHTML(market)'),/상승 2개 \/ 하락 1개/);
 assert.match(run('contrastHTML(market)'),/5개 모두 동일 순위/);
 assert.match(run('contrastHTML(market)'),/products-office/);
 assert.match(run('contrastHTML(market)'),/products-fashion/);
});
test('reject malformed or mixed-week API rows without presenting invented rankings',()=>{
 const {run}=gameVM();
 assert.equal(run('validMarket(market)'),true);
 assert.equal(run('const invalid=JSON.parse(JSON.stringify(market));invalid.categories[0].rows[0].rank="first";validMarket(invalid)'),false);
 assert.equal(run('invalid.categories[0].rows[0].rank=1;invalid.categories[0].week="2026-11-01";validMarket(invalid)'),false);
});
