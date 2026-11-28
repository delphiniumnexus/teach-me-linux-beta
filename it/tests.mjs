import foundations from "./curriculum-foundations.js";
import infrastructure from "./curriculum-infrastructure.js";
import professional from "./curriculum-professional.js";
import languages from "./curriculum-languages.js";
import * as engine from "./engine.js";
import {workplace, careers} from "./workplace.js";
function testCurriculum(tracks, engine, workplace, careers){
 const {normalizeAnswer,proofResults,choiceOptions,checkChoice,newRecord,advance,cleanRecords,subnet,filterRows,traceSum,metric}=engine;
 let checks=0;const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
 const ids=new Set(),lessonTitles=new Set();let count=0;
 for(const t of tracks){assert(t.length===5&&!ids.has(t[0]),"Unique track");ids.add(t[0]);assert(t[4].length===3,"Three lessons per initial track");for(const [i,l] of t[4].entries()){count++;assert(l.length===7&&l[5].length===2,l[0]+" structure");assert(!lessonTitles.has(l[0]),"Unique title "+l[0]);lessonTitles.add(l[0]);assert(l.slice(0,4).every(v=>typeof v==="string"&&v.length>0),"Complete content");for(const [j,q] of [l[4],l[6]].entries()){assert(q.length===5&&new Set(choiceOptions(q,t[0]+i+j)).size===3,l[0]+" options");assert(checkChoice(q,q[1])&&!checkChoice(q,q[2])&&!checkChoice(q,q[3]),l[0]+" scoring");}assert(proofResults(l[5],l[5].map(f=>f[1][0])).every(Boolean),l[0]+" proof");assert(!proofResults(l[5],["",""]).some(Boolean),l[0]+" empty proof");assert(!proofResults(l[5],["__incorrect__","__incorrect__"]).some(Boolean),l[0]+" invalid proof");let r=newRecord();assert(!advance(r,5,true),l[0]+" skipping");for(let s=1;s<=5;s++){assert(!advance(r,s,false),l[0]+" reject wrong");assert(advance(r,s,true,s===4?l[5].map(f=>f[1][0]):[]),l[0]+" step");}assert(r.passed===5&&r.proof.length===2,l[0]+" completion");}}
 assert(tracks.length===18&&count===54,"Expected curriculum coverage");
 assert(workplace.length===6&&new Set(workplace.map(w=>w.id)).size===6,"Case count");for(const w of workplace){assert(w.fields.length>=3&&w.verify.length>=2,"Case evidence and verification");assert(proofResults(w.fields,w.fields.map(f=>f[1][0])).every(Boolean),"Case proof");assert(checkChoice(w.quiz,w.quiz[1])&&!checkChoice(w.quiz,w.quiz[2]),"Case quiz");}
 assert(careers.length===9&&careers.every(c=>c.slice(1).every(id=>ids.has(id))),"Career references");
 assert(subnet("192.0.2.130",26).network==="192.0.2.128","Network");assert(subnet("192.0.2.130",26).broadcast==="192.0.2.191","Broadcast");assert(subnet("192.0.2.130",26).hosts===62,"Hosts");assert(subnet("0.0.0.0",0).broadcast==="255.255.255.255","Prefix zero");
 assert(filterRows([{id:3,amount:15},{id:1,amount:16},{id:2,amount:10}],15).join(",")==="1,3","Filter");
 assert(traceSum([4,1,8]).join(",")==="4,5,13","Trace");assert(metric(8,2,8).precision===80&&metric(8,2,8).recall===50,"Metrics");assert(metric(0,0,0).precision===null,"Undefined metric");
 assert(Object.keys(cleanRecords({a:{passed:9},b:{passed:5},c:{passed:1}},["a","b"],5)).join(",")==="b","Storage limits");
 for(const [f,label] of [[()=>subnet("256.0.0.1",24),"Invalid address"],[()=>subnet("192.0.2.1",31),"Unsupported prefix"],[()=>traceSum([1e308,1e308]),"Overflow"],[()=>metric(-1,0,0),"Invalid metric counts"]]){let threw=false;try{f()}catch{threw=true}assert(threw,label)}
 assert(normalizeAnswer("2, 3")==="2,3","Normalization");
 return {tracks:tracks.length,lessons:count,cases:workplace.length,careers:careers.length,assertions:checks};
}
console.log(JSON.stringify(testCurriculum([...foundations,...infrastructure,...professional,...languages],engine,workplace,careers),null,2));
