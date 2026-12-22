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
