import test from 'node:test';
import assert from 'node:assert/strict';
import {CATEGORIES,rankToGame,collectMarket,marketHandler} from '../worker/market.mjs';
const result=(x,status=200,headers={})=>new Response(JSON.stringify(x),{status,headers});
const observed=[];
function fakeFetch(url,options){
  const u=new URL(url);observed.push({url,auth:options.headers.Authorization});
  if(u.pathname.endsWith('/runs'))return result({runs:[{week_start:'2026-12-20',status:'running'},{week_start:'2026-12-13',status:'completed'}]});
  const cfg=CATEGORIES.find(x=>u.pathname.endsWith(x.key+'/rankings'));
  assert(cfg);assert.equal(u.searchParams.get('week'),'2026-12-13');
  return result({category:{key:cfg.key,name_ko:'테스트 '+cfg.id},week_start:'2026-12-13',methodology_version:'7.2',rankings:[
    {name:'A',rank:1,previous_rank:5,score:100},{name:'B',rank:2,previous_rank:2,score:90},{name:'C',rank:3,previous_rank:null,score:80}
  ]});
}
test('verified API shape, completed run, six fixed category queries',async ()=>{
 const out=await collectMarket('grk_test_fixture',fakeFetch);
 assert.equal(out.week,'2026-12-13');assert.equal(out.categories.length,6);assert.equal(out.source,'GenRank.com');assert.equal(out.partial,false);
 assert.equal(observed.length,7);assert(observed.every(x=>x.auth==='Bearer grk_test_fixture'));
 assert(out.categories.every(c=>c.index>100&&c.rows[0].rank===1));
 assert(!JSON.stringify(out).includes('grk_test'));
});
test('in-game demand is sensitive to rank movement',()=>{
 const up=rankToGame([{rank:1,previous_rank:7,score:60},{rank:2,previous_rank:4,score:40}]);
 const down=rankToGame([{rank:1,previous_rank:1,score:60},{rank:2,previous_rank:1,score:40}]);
 assert(up.index>down.index);assert.equal(rankToGame([{rank:1,previous_rank:null,score:3}]).index,100);
});
test('partial data does not fabricate missing rankings',async ()=>{
 const out=await collectMarket('grk_test_fixture',(url,opts)=>url.includes(CATEGORIES[0].key)?result({},404):fakeFetch(url,opts));
 assert.equal(out.partial,true);assert.equal(out.categories.length,5);assert(!out.categories.some(c=>c.id===CATEGORIES[0].id));
});
test('no key gives explicit demo status',async ()=>{
 const response=await marketHandler(new Request('https://example.test/api/market'),{});
 assert.equal(response.status,503);assert.deepEqual(await response.json(),{mode:'demo',code:'NOT_CONFIGURED'});
});
test('rate limiting and failed auth create genuine error status',async ()=>{
 for(const [status,code] of [[401,'AUTH_REQUIRED'],[429,'RATE_LIMIT']]){
  await assert.rejects(collectMarket('grk_test_fixture',()=>result({},status,{'Retry-After':'60'})),{code});
 }
});
