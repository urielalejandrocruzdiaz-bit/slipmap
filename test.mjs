import { MAKERS, build, same, Rand } from "./site/items.js";
import { SLIPS, INDEX } from "./site/slips.js";
import { Model, level } from "./site/model.js";
let n=0,bad=[];const cover={};
for(const m of MAKERS){for(let s=1;s<=300;s++){let q;try{q=build(m,s)}catch(e){bad.push(m.id+' '+e.message);break}n++;
  // the right answer, checked against a separately written truth
  const multi=/,\\ x/.test(q.a.t),ineq=/[<>]|\\[lg]e/.test(q.a.t);
  if(!multi&&!ineq&&!same(q.a.v,q.truth))bad.push(m.id+' truth '+q.m+' '+q.a.t);
  if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)bad.push(m.id+' options');
  for(const w of q.w)if(!(w.slip in INDEX))bad.push(m.id+' slip '+w.slip);if(/NaN|undefined|\+-|--/.test(q.m+q.options.map(o=>o.t).join()))bad.push(m.id+' text '+q.m+' | '+q.options.map(o=>o.t));
  // equations and inequalities: put the solution back in
  const ev=(t,x)=>Function('x','return '+t.replace(/\\log_\{(\d+)\}\((.*?)\)/g,'(Math.log($2)/Math.log($1))').replace(/\|(.+?)\|/g,'Math.abs($1)').replace(/-\\frac\{x\}\{(\d+)\}/g,'(-x/$1)').replace(/(\d)x/g,'$1*x').replace(/\\ge/,'>=').replace(/(\(x-\d+\)|x)\^2/g,'($1)**2').replace(/([^<>=])=([^=])/,'$1-($2').replace(/$/,m2=>t.includes('=')&&!/\\ge/.test(t)?')':''))(x);
  if(q.q.en==='Solve'){const xs=[...q.a.t.matchAll(/x(?:=|>|<|\\le )(-?\d+)/g)].map(z=>+z[1]);if(ineq){const x=xs[0],up=/x>/.test(q.a.t);if(ev(q.m,x+(up?1:-1))!==true||ev(q.m,x+(up?-1:1))!==false)bad.push(m.id+' ineq '+q.m+' '+q.a.t)}else for(const x of xs)if(Math.abs(ev(q.m,x))>1e-9)bad.push(m.id+' root '+q.m+' '+q.a.t);
    if(!ineq)for(const w of q.w){const ws=[...w.t.matchAll(/x=(-?\d+)(?![}\d])/g)].map(z=>+z[1]);if(w.slip!=='lost'&&ws.length===xs.length&&ws.every(x=>Math.abs(ev(q.m,x))<1e-9))bad.push(m.id+' wrong option is right '+q.m+' '+w.t)}}}
  for(const s of Model.offers()[m.id])cover[s]=(cover[s]||0)+1}
console.log('questions',n,'problems',bad.length,[...new Set(bad)].slice(0,12));console.log('makers per slip',cover,'offers ok',MAKERS.every(m=>[3,7,11].every(s=>build(m,s).w.map(w=>w.slip).join()===Model.offers()[m.id].join())));
// simulated students: does the map find the slips they really have?
const R=new Rand(5);let hit=0,miss=0,fa=0,ok=0;const runs=4000,Q=12;for(let k=0;k<runs;k++){const has=SLIPS.map(()=>R.next()<.25),M=new Model(),asked=[];for(let i=0;i<Q;i++){const m=M.next(asked,()=>R.next());asked.push(m.id);const w=Model.offers()[m.id];const mine=w.filter(s=>has[INDEX[s]]);let c=null;for(const s of mine)if(c===null&&R.next()<.6)c=s;if(c===null&&R.next()<.12)c=R.pick(w);M.see(w,c)}SLIPS.forEach((s,i)=>{const f=level(M.p[i])===2;if(has[i])f?hit++:miss++;else f?fa++:ok++})}
console.log(`12 questions: finds ${(100*hit/(hit+miss)).toFixed(0)}% of real slips, false alarm on ${(100*fa/(fa+ok)).toFixed(1)}%`);
