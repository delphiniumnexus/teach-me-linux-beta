// Runs trusted application source in a minimal DOM/storage/cache harness; not a browser test.
import {readFileSync} from "node:fs";
import foundations from "./curriculum-foundations.js";
import infrastructure from "./curriculum-infrastructure.js";
import professional from "./curriculum-professional.js";
import languages from "./curriculum-languages.js";
import {workplace, careers} from "./workplace.js";
import * as engine from "./engine.js";
const names=["normalizeAnswer","proofResults","choiceOptions","checkChoice","newRecord","advance","cleanRecords","subnet","filterRows","traceSum","metric"];
const source=readFileSync(new URL("./app.js",import.meta.url),"utf8");
const app=new Function("foundations","infrastructure","professional","languages","workplace","careers",...names,"document","window","location","localStorage","FormData","confirm","URL","Blob","setTimeout",source.replace(/^import .*;\n/gm,""));
function testApp(app, tracks, workplace, careers, engine, names){
 let checks=0;function assert(x,m){checks++;if(!x)throw Error(m)}
 function harness(hash,initial){
 let events={},saved=initial||{},forms={},loc={hash};
 function stub(id){return {id,innerHTML:"",textContent:"",className:"",dataset:{},events:{},focus(){},click(){this.events.click?.({preventDefault(){}})},addEventListener(k,f){this.events[k]=f},querySelector(){return this.feedback||(this.feedback=stub("feedback"))},querySelectorAll(){return Array.from({length:12},(_,i)=>this["field"+i]||(this["field"+i]=stub("field"+i)))}};}
 const els=Object.fromEntries(["app","nav","status","skip"].map(id=>[id,stub(id)]));
 const doc={getElementById(id){if(["app","nav","status"].includes(id))return els[id];if(!els.app.innerHTML.includes('id="'+id+'"'))return null;return forms[id]||(forms[id]=stub(id));},querySelector(sel){if(sel===".skip")return els.skip;if(sel.includes(".feedback"))return this.getElementById(sel.split(" ")[0].slice(1))?.querySelector(".feedback");return null;},querySelectorAll(){return []},createElement(){return stub("download")}};
 const win={addEventListener(k,f){events[k]=f},scrollTo(){}};const storage={getItem(){return JSON.stringify(initial||{})},setItem(k,v){saved=JSON.parse(v)}};class FD{constructor(f){this.values=f.values||{}}get(k){return this.values[k]??null;}}
 app(...tracks,workplace,careers,...names.map(n=>engine[n]),doc,win,loc,storage,FD,()=>true,{},null,()=>{});
 return {root:els.app,route(dest){loc.hash="#"+dest;forms={};events.hashchange()},click(id){const el=doc.getElementById(id);assert(!!el,"missing "+id);el.click()},submit(id,values){const el=doc.getElementById(id);assert(!!el&&!!el.events.submit,"missing "+id);el.values=values;el.events.submit({preventDefault(){}})},state(){return saved},skip(){els.skip.click()},location:loc};
 }
 const h=harness("#home");
 assert(h.root.innerHTML.includes("18 focused tracks"),"home");h.skip();assert(h.location.hash==="#home","skip");
 for(const page of ["subjects","labs","workplace","careers","passport"]){h.route(page);assert(!h.root.innerHTML.includes("PAGE NOT FOUND"),page);}
 for(const t of tracks.flat()){h.route("track/"+t[0]);assert(h.root.innerHTML.includes("Start lesson"),"track "+t[0]);for(let i=0;i<t[4].length;i++){h.route("lesson/"+t[0]+"-"+(i+1));assert(h.root.innerHTML.includes("STEP 1 OF 5"),"lesson route "+t[0]);}}
 h.route("lesson/computer-1");h.click("next");assert(h.root.innerHTML.includes("STEP 2 OF 5"),"step 2");h.click("next");assert(h.root.innerHTML.includes("STEP 3 OF 5"),"step 3");
 h.submit("practice-form",{answer:"not an answer"});assert(h.state().lessons["computer-1"].passed===2,"wrong practice");h.submit("practice-form",{answer:"RAM"});assert(h.root.innerHTML.includes("STEP 4 OF 5"),"step 4");
 h.submit("proof-form",{field0:"bad",field1:"bad"});assert(h.state().lessons["computer-1"].passed===3,"bad proof");h.submit("proof-form",{field0:"ssd",field1:"ram"});assert(h.root.innerHTML.includes("STEP 5 OF 5"),"step 5");
 h.submit("quiz-form",{answer:"The computer's brand"});assert(h.state().lessons["computer-1"].passed===4,"bad exit");h.submit("quiz-form",{answer:"Measurements of resource utilization"});assert(h.state().lessons["computer-1"].passed===5,"completion");
 h.route("passport");assert(h.root.innerHTML.includes("Inside a computer"),"passport");
 for(const id of ["subnet","sql","trace","metrics"]){h.route("lab/"+id);assert(h.root.innerHTML.includes("Independent challenge")&&h.root.innerHTML.includes("Experiment"),"lab "+id);}
 h.route("lab/subnet");h.submit("lab-form",{field0:"192.0.2.128",field1:"192.0.2.191",field2:"62"});assert(h.state().labs.subnet.passed===5,"computed lab");
 for(const w of workplace){h.route("case/"+w.id);assert(h.root.innerHTML.includes("Evidence packet"),"case "+w.id);}
 h.route("case/access");h.submit("case-form",{field0:"disable",field1:"support-read",field2:"no"});assert(h.state().work.access.passed===4,"case proof");h.submit("case-quiz",{answer:workplace[0].quiz[1]});assert(h.state().work.access.passed===5,"case passed");
 h.route("does-not-exist");assert(h.root.innerHTML.includes("PAGE NOT FOUND"),"invalid route");
 assert(engine.traceSum([1,2,3]).join(",")==="1,3,6","trace");let threw=false;try{engine.traceSum([1e308,1e308])}catch{threw=true}assert(threw,"overflow");
 const restored=harness("#passport",h.state());assert(restored.root.innerHTML.includes("Inside a computer")&&restored.root.innerHTML.includes("IPv4 subnet calculator")&&restored.root.innerHTML.includes("Staff turnover and access"),"restore");
 return checks;
}
async function testServiceWorker(source,URLClass){
 let checks=0;const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
 const events={},cacheKeys=[],opened=[],cache={addAll:async paths=>{cacheKeys.push(...paths)},match:async req=>({matched:typeof req==="string"?req:req.url})};
 const self={registration:{scope:"https://example.test/teach/"},addEventListener(k,fn){events[k]=fn},skipWaiting(){},clients:{claim(){}}};
 const caches={open:async key=>{opened.push(key);return cache},keys:async()=>["teach-me-linux-static-v3","other"],delete:async()=>true};
 const offline=async()=>{throw Error("offline")};
 new Function("self","caches","fetch","URL","Response",source)(self,caches,offline,URLClass,{error:()=>({error:true})});
 let p;events.install({waitUntil(v){p=v}});await p;assert(cacheKeys.includes("./it/index.html")&&cacheKeys.includes("./index.html")&&cacheKeys.includes("./linux.html")&&cacheKeys.includes("./icons/teach-me.svg")&&cacheKeys.includes("./it/app.js"),"Both routes and assets precached");assert(opened[0]==="teach-me-linux-static-v5","Cache version");
 async function request(path,mode="navigate",method="GET"){let resp;events.fetch({request:{url:"https://example.test/teach/"+path,method,mode},respondWith(v){resp=v}});return resp?await resp:null;}
 assert((await request("?lesson=2")).matched==="https://example.test/teach/index.html","Legacy Linux link loads platform redirect offline");
 assert((await request("linux.html?lesson=2")).matched==="https://example.test/teach/linux.html","Linux offline lesson route");
 assert((await request("linux.html?scenario=opening")).matched==="https://example.test/teach/linux.html","Linux offline scenario route");
 assert((await request("it/index.html")).matched==="https://example.test/teach/it/index.html","IT offline route");
 assert((await request("it/")).matched==="https://example.test/teach/it/index.html","IT directory route");
 assert(await request("other.html")===null,"Unknown navigation not redirected");
 assert(await request("it/index.html","navigate","POST")===null,"No non-GET cache");
 assert((await request("it/app.js","cors")).matched==="https://example.test/teach/it/app.js","IT asset cached");
 return checks;
}
console.log(JSON.stringify({appChecks:testApp(app,[foundations,infrastructure,professional,languages],workplace,careers,engine,names),serviceWorkerChecks:await testServiceWorker(readFileSync(new URL("../sw.js",import.meta.url),"utf8"),URL)},null,2));
