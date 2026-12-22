// GenRank v2 read API. Only the six fixed, game-relevant categories are requested.
// API credentials are supplied by the Worker environment, never the browser.
export const CATEGORIES = Object.freeze([
  { id:"perfume", key:"products-beauty-fragrance" },
  { id:"dessert", key:"places-cafes" },
  { id:"fashion", key:"products-fashion" },
  { id:"stationery", key:"products-office" },
  { id:"living", key:"products-home" },
  { id:"beauty", key:"products-beauty-makeup" }
]);
const BASE = "https://www.genrank.com/api/v2";
const FRESH_MS = 6 * 60 * 60 * 1000;
const STALE_MS = 14 * 24 * 60 * 60 * 1000;
let memory=null, failedUntil=0, failure=null, inflight=null;
const clamp = (n,a,b)=>Math.min(b,Math.max(a,n));
function error(code, retry=0) { const e=new Error(code); e.code=code; e.retry=retry; return e; }

async function read(path,key,fetcher=fetch) {
  const response=await fetcher(BASE+path,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(12000)});
  if(!response.ok){
    const retry=Number(response.headers.get("Retry-After")||0);
    throw error(response.status===401||response.status===403?"AUTH_REQUIRED":response.status===429?"RATE_LIMIT":response.status===404?"NOT_FOUND":"UPSTREAM_UNAVAILABLE",Number.isFinite(retry)?retry:0);
  }
  return {data:await response.json(),stale:response.headers.get("X-GenRank-Stale")||null};
}
const validRank=x=>Number.isInteger(x)&&x>0;
const safeName=x=>typeof x==="string"?x.slice(0,100):"";
// Game demand is a fictional 65–150 index; GenRank's unbounded scores are
// never compared across categories. Top five movers use previous rank only;
// top-three share within the same category is a small differentiation factor.
// No previous rank is treated as no measured movement, not invented movement.
export function rankToGame(rows){
 const current=rows.filter(x=>validRank(x.rank)).sort((a,b)=>a.rank-b.rank).slice(0,5);
 const comparable=current.filter(x=>validRank(x.previous_rank));
 const movement=comparable.length?comparable.reduce((n,x)=>n+clamp(x.previous_rank-x.rank,-10,10),0)/comparable.length:0;
 const scores=current.map(x=>Math.max(0,Number.isFinite(x.score)?x.score:0));
 const total=scores.reduce((a,b)=>a+b,0);
 const leaderShare=total&&scores.length>=2?scores[0]/total:0;
 const concentration=leaderShare?clamp((leaderShare-1/scores.length)*60,0,20):0;
 return {index:Math.round(clamp(100+movement*5+concentration,65,150)),movement:Math.round(movement*10)/10,comparable:comparable.length};
}
export async function collectMarket(key,fetcher=fetch){
 const run=await read("/runs?language=ko&scope=national&weeks=4",key,fetcher);
 const completed=(Array.isArray(run.data.runs)?run.data.runs:[]).filter(r=>r.status==="completed"&&/^\d{4}-\d{2}-\d{2}$/.test(r.week_start)).sort((a,b)=>b.week_start.localeCompare(a.week_start))[0];
 if(!completed)throw error("NO_COMPLETED_EDITION");
 const week=completed.week_start;
 const settled=await Promise.allSettled(CATEGORIES.map(async config=>{
    const path="/categories/"+config.key+"/rankings?language=ko&week="+encodeURIComponent(week)+"&limit=5";
    const {data:r,stale}=await read(path,key,fetcher);
    if(r.week_start!==week||r.category?.key!==config.key||!Array.isArray(r.rankings))throw error("INVALID_RESPONSE");
    const rows=r.rankings.filter(x=>validRank(x.rank)&&safeName(x.name)).sort((a,b)=>a.rank-b.rank).slice(0,5)
      .map(x=>({name:safeName(x.name),rank:x.rank,previous_rank:validRank(x.previous_rank)?x.previous_rank:null,score:Number.isFinite(x.score)?x.score:null}));
    if(!rows.length)throw error("EMPTY_RANKING");
    return {id:config.id,key:config.key,name:safeName(r.category.name_ko)||config.key,week,methodology:safeName(r.methodology_version||r.meta?.methodology_version),rows,...rankToGame(rows),stale:!!stale};
 }));
 const received=settled.filter(s=>s.status==="fulfilled").map(s=>s.value);
 const errors=settled.filter(s=>s.status==="rejected").map(s=>s.reason);
 if(!received.length)throw errors.find(e=>e.code==="AUTH_REQUIRED"||e.code==="RATE_LIMIT")||errors[0]||error("UPSTREAM_UNAVAILABLE");
 return {source:"GenRank.com",week,updatedAt:new Date().toISOString(),categories:received,partial:received.length!==CATEGORIES.length,stale:!!run.stale||received.some(c=>c.stale)};
}
const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...extra}});
const good=s=>s?.source==="GenRank.com"&&Array.isArray(s.categories)&&s.categories.length>0&&Number.isFinite(Date.parse(s.updatedAt));
export async function marketHandler(request,env,ctx){
 // Read-only, fixed data paths. Never forward user-supplied upstream paths.
 if(request.method!=="GET")return json({code:"METHOD_NOT_ALLOWED"},405,{Allow:"GET"});
 const key=env.GENRANK_API_KEY;
 if(typeof key!=="string"||!key.startsWith("grk_"))return json({mode:"demo",code:"NOT_CONFIGURED"},503);
 const now=Date.now();
 const cache=globalThis.caches?.default;
 const cacheKey=new Request(new URL("/__internal/rank-mart-market-v9",request.url).href);
 let saved=memory;
 if(!good(saved)&&cache){try{saved=await (await cache.match(cacheKey))?.json()}catch{}}
 if(good(saved))memory=saved;
 const age=good(saved)?now-Date.parse(saved.updatedAt):Infinity;
 const respond=(snapshot,cached=false)=>json({mode:"live",...snapshot,cached});
 if(age<FRESH_MS)return respond(saved,true);
 if(now<failedUntil) {
   if(age<STALE_MS)return respond({...saved,stale:true},true);
   return json({mode:"demo",code:failure?.code||"UPSTREAM_UNAVAILABLE",retryAfter:Math.ceil((failedUntil-now)/1000)},503);
 }
 if(!inflight){
   inflight=collectMarket(key).then(async snapshot=>{
     memory=snapshot;failedUntil=0;failure=null;
     if(cache){try{const res=new Response(JSON.stringify(snapshot),{headers:{"Content-Type":"application/json","Cache-Control":"public, max-age=1209600"}});const p=cache.put(cacheKey,res).catch(()=>{});if(ctx?.waitUntil)ctx.waitUntil(p);else await p}catch{}}
     return snapshot;
   }).catch(e=>{
     failure=e;failedUntil=Date.now()+Math.max(e.retry||0,60)*1000;throw e;
   }).finally(()=>{inflight=null});
 }
 try{return respond(await inflight)}catch(e){
   if(age<STALE_MS)return respond({...saved,stale:true},true);
   return json({mode:"demo",code:e.code||"UPSTREAM_UNAVAILABLE",retryAfter:Math.ceil((failedUntil-Date.now())/1000)},503);
 }
}
