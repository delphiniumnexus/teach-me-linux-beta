import foundations from "./curriculum-foundations.js";
import infrastructure from "./curriculum-infrastructure.js";
import professional from "./curriculum-professional.js";
import languages from "./curriculum-languages.js";
import {workplace, careers} from "./workplace.js";
import {normalizeAnswer,proofResults,choiceOptions,checkChoice,newRecord,advance,cleanRecords,subnet,filterRows,traceSum,metric} from "./engine.js";

function boot(){
"use strict";
const tracks=[...foundations,...infrastructure,...professional,...languages];
const lessons=tracks.flatMap(t=>t[4].map((l,i)=>({id:t[0]+"-"+(i+1),track:t[0],data:l})));
const lessonById=new Map(lessons.map(l=>[l.id,l]));
const trackById=new Map(tracks.map(t=>[t[0],t]));
const key="teachMeIT_v1";
const root=document.getElementById("app");
const nav=document.getElementById("nav");
const status=document.getElementById("status");
const E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let storeOK=true;
let raw={};try{raw=JSON.parse(localStorage.getItem(key)||"{}")||{};}catch{storeOK=false;}
let state={lessons:cleanRecords(raw.lessons,lessons.map(l=>l.id),5),work:cleanRecords(raw.work,workplace.map(w=>w.id),5),labs:cleanRecords(raw.labs,["subnet","sql","trace","metrics"],5)};
let viewStep=null;
let currentRoute="";
const tabItems=[["home","Home"],["subjects","Subjects"],["labs","Labs"],["workplace","Workplace"],["careers","Careers"],["passport","Skill passport"]];
function save(){try{localStorage.setItem(key,JSON.stringify(state));storeOK=true;}catch{storeOK=false;}status.textContent=storeOK?"Progress saved on this device.":"Local storage unavailable; progress may be lost when you leave.";}
function rec(group,id){return state[group][id]||(state[group][id]=newRecord());}
function completed(group,id){return state[group][id]?.passed===5;}
function courseCount(t){return t[4].filter((_,i)=>completed("lessons",t[0]+"-"+(i+1))).length;}
function link(route,label,klass="button secondary"){return '<a class="'+E(klass)+'" href="#'+E(route)+'">'+E(label)+'</a>';}
function route(){const value=location.hash.slice(1)||"home";return value.split("/");}
function go(dest){if(location.hash.slice(1)===dest){viewStep=null;render();}else location.hash=dest;}
function countAll(){return lessons.filter(l=>completed("lessons",l.id)).length;}
function feedback(el,message,good){el.textContent=message;el.className="feedback "+(good?"good":"bad");}
function card(title,desc,body){return '<article class="card"><h3>'+E(title)+'</h3><p>'+E(desc)+'</p>'+body+'</article>';}
function progress(done,total){return '<progress value="'+done+'" max="'+total+'" aria-label="'+done+' of '+total+' completed"></progress><small>'+done+' / '+total+' complete</small>';}
function heading(kicker,title,description){return '<div class="heading"><div class="kicker">'+E(kicker)+'</div><h1>'+E(title)+'</h1><p>'+E(description)+'</p></div>';}
function home(){
 const next=lessons.find(l=>!completed("lessons",l.id));
 const started=lessons.find(l=>state.lessons[l.id]?.passed>0&&!completed("lessons",l.id));
 const resume=started||next;
 return '<section class="hero"><div><div class="kicker">YOUR PRACTICAL IT LEARNING ENVIRONMENT</div><h1>Learn it. <span>Practice it.</span> Prove it.</h1><p>Build transferable technology skills, one guided lesson at a time. Learn across six departments, practice in computational labs and solve realistic workplace cases.</p><div class="actions">'+link("subjects","Explore subjects","button primary")+(resume?link("lesson/"+resume.id,"Continue learning"):link("passport","Review skill passport"))+'</div></div><aside class="hero-progress"><div class="kicker">YOUR PROGRESS</div><strong>'+countAll()+' <span>/ '+lessons.length+'</span></strong>'+progress(countAll(),lessons.length)+'<p>54 new IT lessons are tracked here; the 22 Linux lessons retain their own progress.</p></aside></section><section><h2>Your learning environment</h2><div class="grid">'+card("Learn a subject","18 focused tracks, from hardware to AI and enterprise technology.",link("subjects","Browse subjects"))+card("Practice a skill","Four actual browser calculations with independently checked answers.",link("labs","Enter labs"))+card("Train in the workplace","Six case-based assignments with evidence, decisions and verification plans.",link("workplace","View assignments"))+card("Follow a career pathway","Nine paths connect competencies to common IT roles.",link("careers","Choose a pathway"))+card("Your skill passport","Review locally recorded lessons, lab checks and case assessments.",link("passport","View records"))+card("Teach Me Linux","22 guided Ubuntu lessons, terminal practice, scripting and workplace scenarios.",'<a class="button secondary" href="../linux.html">Open Teach Me Linux</a>')+'</div></section>';
}
function subjects(){
 const departments=[...new Set(tracks.map(t=>t[2]))];
 return heading("CURRICULUM","Explore IT subjects","Study a subject in order, or enter where your knowledge is strongest. These are introductory and practitioner-level lessons, not accredited qualifications.")+''+departments.map(d=>'<section class="department"><h2>'+E(d)+'</h2><div class="grid">'+(d==="Computer Technology"?card("Teach Me Linux","22 guided Ubuntu lessons, terminal and scripting practice, and workplace simulations.",'<a class="button secondary" href="../linux.html">Open Linux course</a>'):"")+tracks.filter(t=>t[2]===d).map(t=>card(t[1],t[3],progress(courseCount(t),t[4].length)+link("track/"+t[0],"View lessons"))).join("")+'</div></section>').join("");
}
function trackPage(t){
 return link("subjects","← All subjects","back")+heading(t[2],t[1],t[3])+progress(courseCount(t),t[4].length)+'<div class="stack">'+t[4].map((l,i)=>{const id=t[0]+"-"+(i+1),r=state.lessons[id];return '<article class="card list-card"><div class="number">'+String(i+1).padStart(2,"0")+'</div><div><h3>'+E(l[0])+'</h3><p>'+E(l[1])+'</p><small>'+(r?.passed===5?"Passed browser assessment":r?.passed>0?"In progress":"Not started")+'</small></div>'+link("lesson/"+id,r?.passed===5?"Review":r?.passed>0?"Continue":"Start lesson","button secondary")+'</article>';}).join("")+'</div>'+(t[0]==="os"?'<div class="callout">Want terminal practice? <a href="../linux.html">Open the existing Linux track.</a></div>':"");
}
function choiceForm(q,seed,id){
 return '<form id="'+E(id)+'"><fieldset><legend>'+E(q[0])+'</legend>'+choiceOptions(q,seed).map((v,i)=>'<label class="option"><input type="radio" name="answer" value="'+E(v)+'" required><span>'+E(v)+'</span></label>').join("")+'</fieldset><button class="button primary" type="submit">Check answer</button><p class="feedback" role="status" aria-live="polite"></p></form>';
}
function fieldsForm(fields,id){
 return '<form id="'+E(id)+'">'+fields.map((f,i)=>'<label class="field"><span>'+E(f[0])+'</span><input name="field'+i+'" required maxlength="200" autocomplete="off" spellcheck="false"><small class="field-feedback" aria-live="polite"></small></label>').join("")+'<button class="button primary" type="submit">Check work</button><p class="feedback" role="status" aria-live="polite"></p></form>';
}
function bindChoice(id,q,onSuccess,wrongMessage){
 const f=document.getElementById(id);f.addEventListener("submit",ev=>{ev.preventDefault();const value=new FormData(f).get("answer");const ok=checkChoice(q,value);if(ok)onSuccess(value);else feedback(f.querySelector(".feedback"),wrongMessage||q[4],false);});
}
function bindFields(id,fields,onSuccess,customResults){
 const f=document.getElementById(id);f.addEventListener("submit",ev=>{ev.preventDefault();const fd=new FormData(f),values=fields.map((_,i)=>String(fd.get("field"+i)||""));const results=customResults?customResults(values):proofResults(fields,values);results.forEach((ok,i)=>{const msg=f.querySelectorAll(".field-feedback")[i];feedback(msg,ok?"Correct.":"Not correct yet. Review the task and try again.",ok);});if(results.every(Boolean))onSuccess(values);else feedback(f.querySelector(".feedback"),"Check the highlighted fields and retry.",false);});
}
function lessonPage(item){
 const l=item.data,t=trackById.get(item.track),r=rec("lessons",item.id),passed=r.passed;
 const step=viewStep??Math.min(passed+1,5);
 const names=["Predict & learn","Worked example","Guided practice","Prove","Exit quiz"];
 let body="";
 if(step===1)body='<div class="callout"><b>Think first</b><p>Before reading, consider how you would explain this topic to a coworker. What would you need to know to complete the objective?</p></div><h2>Understand the concept</h2><p class="lesson-text">'+E(l[2])+'</p>';
 if(step===2)body='<h2>See the concept in action</h2><div class="worked">'+E(l[3])+'</div><p>Explain each part of the example in your own words before proceeding.</p>';
 if(step===3)body='<h2>Guided practice</h2><p>Try the question. If you miss it, use the explanation and try again.</p>'+choiceForm(l[4],item.id+"practice","practice-form");
 if(step===4)body='<h2>Independent task</h2><p>Enter the requested results yourself. These are structured browser assessments, not proof of executing commands on a real computer.</p>'+fieldsForm(l[5],"proof-form");
 if(step===5)body='<h2>Exit quiz</h2><p>Check your understanding after the independent task.</p>'+choiceForm(l[6],item.id+"exit","quiz-form");
 const already=passed>=step;
 let actions=(step>1?'<button class="button secondary" id="prev">Previous</button>':"")+(step<=2||already?'<button class="button primary" id="next">'+(step===5?"Review completion":already?"Next step":step===1?"Continue to example":"Start practice")+'</button>':"");
 const done=passed===5?'<div class="callout success"><b>Lesson assessment passed</b><p>All five steps completed. This verifies the browser exercise, not an external laboratory or accredited credential.</p>'+link("track/"+item.track,"Back to track")+ ' <button class="button secondary" id="retake">Retake assessment</button></div>':"";
 return link("track/"+item.track,"← "+t[1],"back")+heading(t[1],l[0],l[1])+done+'<div class="lesson-layout"><aside class="card steps"><h2>Lesson steps</h2>'+names.map((n,i)=>'<button class="step '+(i+1===step?"active":"")+'" data-step="'+(i+1)+'" '+(i+1>passed+1?"disabled":"")+'><span>'+(i+1<=passed?"✓":i+1)+'</span>'+E(n)+'</button>').join("")+progress(passed,5)+'</aside><article class="card lesson-body"><div class="kicker">STEP '+step+' OF 5 · '+E(names[step-1])+'</div>'+body+'<div class="actions step-actions">'+actions+'</div></article></div>';
}
function bindLesson(item){
 const r=rec("lessons",item.id),step=viewStep??Math.min(r.passed+1,5),l=item.data;
 const done=(valid,proof=[])=>{if(r.passed<step){if(!advance(r,step,valid,proof))return;save();}viewStep=Math.min(step+1,5);if(step===5){go("track/"+item.track);return;}render();};
 document.querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>{viewStep=Number(b.dataset.step);render();}));
 document.getElementById("prev")?.addEventListener("click",()=>{viewStep=step-1;render();});
 document.getElementById("next")?.addEventListener("click",()=>done(true));
 document.getElementById("retake")?.addEventListener("click",()=>{if(confirm("Retake this lesson? Its local completion record will be reset.")){state.lessons[item.id]=newRecord();save();viewStep=1;render();}});
 if(step===3)bindChoice("practice-form",l[4],()=>done(true),l[4][4]);
 if(step===4)bindFields("proof-form",l[5],values=>done(true,values));
 if(step===5)bindChoice("quiz-form",l[6],()=>done(true),"Review the concept and try again.");
}
const labs=[
 {id:"subnet",title:"IPv4 subnet calculator",intro:"Compute an ordinary IPv4 subnet (prefix 0–30). Use the exercise address to calculate the network address, broadcast and usable host count.",data:"IP: 192.0.2.130 / 26",fields:[["Network address",[]],["Broadcast address",[]],["Usable host count",[]]],solve:()=>{const v=subnet("192.0.2.130",26);return [v.network,v.broadcast,String(v.hosts)];},tool:"Enter any IPv4 address and prefix 0–30 for a calculated subnet."},
 {id:"sql",title:"Relational filter laboratory",intro:"Trace a SELECT id WHERE amount >= 25 ORDER BY id. The browser actually filters and sorts the provided rows; this is not a SQL database engine.",data:"Rows (id, amount): (4, 40), (2, 25), (1, 10), (3, 24)",fields:[["Result IDs, ascending and comma separated",[]],["Number of matched rows",[]]],solve:()=>{const v=filterRows([{id:4,amount:40},{id:2,amount:25},{id:1,amount:10},{id:3,amount:24}],25);return [v.join(","),String(v.length)];},tool:"Change the amount threshold to see the actual filter result."},
 {id:"trace",title:"Loop trace laboratory",intro:"Trace a running sum from zero. The browser actually computes each accumulation step. This is a defined algorithm, not an arbitrary code interpreter.",data:"Input sequence: 4, 1, 8, 2",fields:[["Running totals, comma separated",[]],["Final sum",[]]],solve:()=>{const v=traceSum([4,1,8,2]);return [v.join(","),String(v.at(-1))];},tool:"Enter a new sequence to calculate its running totals."},
 {id:"metrics",title:"AI classification metrics",intro:"Calculate precision and recall from classification outcomes. The browser computes the actual formulas and handles undefined denominators.",data:"True positives: 8; false positives: 2; false negatives: 8",fields:[["Precision as percentage number",[]],["Recall as percentage number",[]]],solve:()=>{const v=metric(8,2,8);return [String(v.precision),String(v.recall)];},tool:"Enter counts to compute precision and recall."}
];
function labList(){return heading("PRACTICAL WORK","Computational laboratories","These four labs perform real calculations in your browser. They do not access a host operating system, a network device or a database server.")+'<div class="grid">'+labs.map(l=>card(l.title,l.intro,'<p><small>'+(completed("labs",l.id)?"Calculation check passed":"Ready for practice")+'</small></p>'+link("lab/"+l.id,"Open laboratory"))).join("")+'</div><div class="callout"><b>Operating system practice</b><p>The original Linux terminal and scenario simulator remain available separately.</p><a href="../linux.html" class="button secondary">Open Linux</a></div>';}
function labPage(l){
 let inputs={subnet:'<label class="field">IPv4 address<input name="ip" value="192.0.2.5" required></label><label class="field">CIDR prefix<input name="prefix" type="number" min="0" max="30" step="1" value="24" required></label>',sql:'<label class="field">Minimum amount<input name="min" type="number" step="any" value="20" required></label>',trace:'<label class="field">Comma-separated numbers<input name="values" value="1,2,3" required maxlength="200"></label>',metrics:'<label class="field">True positives<input name="tp" type="number" min="0" step="1" value="10" required></label><label class="field">False positives<input name="fp" type="number" min="0" step="1" value="5" required></label><label class="field">False negatives<input name="fn" type="number" min="0" step="1" value="4" required></label>'}[l.id];
 return link("labs","← All labs","back")+heading("COMPUTATIONAL LAB",l.title,l.intro)+'<div class="lesson-layout"><article class="card"><h2>Independent challenge</h2><div class="worked">'+E(l.data)+'</div>'+fieldsForm(l.fields,"lab-form")+(completed("labs",l.id)?'<div class="callout success">Calculation check passed.</div>':"")+'</article><article class="card"><h2>Experiment</h2><p>'+E(l.tool)+'</p><form id="experiment">'+inputs+'<button class="button secondary" type="submit">Calculate</button></form><pre id="experiment-result" aria-live="polite">Results appear here.</pre></article></div>';
}
function bindLab(l){
 bindFields("lab-form",l.fields,values=>{state.labs[l.id]={passed:5,proof:values,updated:new Date().toISOString()};save();feedback(document.querySelector("#lab-form .feedback"),"All results are correct. Computational assessment recorded.",true);},values=>l.solve().map((a,i)=>normalizeAnswer(a)===normalizeAnswer(values[i])));
 const form=document.getElementById("experiment");form.addEventListener("submit",ev=>{ev.preventDefault();const f=new FormData(form);try{let result;if(l.id==="subnet")result=subnet(String(f.get("ip")),Number(f.get("prefix")));if(l.id==="sql")result=filterRows([{id:4,amount:40},{id:2,amount:25},{id:1,amount:10},{id:3,amount:24}],Number(f.get("min")));if(l.id==="trace"){const v=String(f.get("values")).split(",");if(v.length>50||v.some(x=>!x.trim()))throw Error("Enter 1–50 valid comma-separated numbers.");result=traceSum(v.map(Number));}if(l.id==="metrics")result=metric(...["tp","fp","fn"].map(k=>Number(f.get(k))));document.getElementById("experiment-result").textContent=JSON.stringify(result,null,2);}catch(e){document.getElementById("experiment-result").textContent=e.message;}});
}
function workList(){return heading("VIRTUAL WORKPLACE","Solve real-world IT cases","These are fictional, guided case assessments. No real systems are changed. Inspect the provided evidence, select a safe response and check your understanding.")+'<div class="grid">'+workplace.map(w=>card(w.title,w.brief,'<small>'+E(w.role)+' · '+E(w.severity)+' priority'+(completed("work",w.id)?" · Case passed":"")+'</small><div class="actions">'+link("case/"+w.id,"Open ticket")+'</div>')).join("")+'</div>';}
function workPage(w){
 const r=rec("work",w.id),done=r.passed===5;
 return link("workplace","← Workplace","back")+heading(w.role+" · "+w.severity+" priority",w.title,w.brief)+(done?'<div class="callout success"><b>Case assessment passed.</b> This is a case-based result, not evidence of changing a real system.</div>':"")+'<div class="lesson-layout"><aside class="card"><h2>Evidence packet</h2><div class="worked">'+E(w.facts)+'</div><h3>Verification plan</h3><ol>'+w.verify.map(v=>'<li>'+E(v)+'</li>').join("")+'</ol></aside><article class="card"><h2>Response plan</h2>'+(r.passed<4?fieldsForm(w.fields,"case-form"):'<p>Your response plan passed. Complete the verification question.</p>'+choiceForm(w.quiz,w.id+"work","case-quiz"))+'</article></div>';
}
function bindWork(w){const r=rec("work",w.id);if(r.passed<4)bindFields("case-form",w.fields,values=>{r.passed=4;r.proof=values;r.updated=new Date().toISOString();save();render();});else bindChoice("case-quiz",w.quiz,()=>{r.passed=5;r.updated=new Date().toISOString();save();render();},"Review the evidence and verification plan.");}
function careerPage(){return heading("CAREER TRAINING","Choose your direction","Pathways reuse the same transferable lessons. They suggest a learning sequence, not a claim of job readiness or professional certification.")+'<div class="grid">'+careers.map(c=>{const ts=c.slice(1).map(id=>trackById.get(id));return card(c[0],"Recommended sequence",progress(ts.reduce((n,t)=>n+courseCount(t),0),ts.reduce((n,t)=>n+t[4].length,0))+'<ol class="career-links">'+ts.map(t=>'<li>'+link("track/"+t[0],t[1],"text-link")+'</li>').join("")+'</ol>');}).join("")+'</div>';}
function passport(){
 const entries=lessons.filter(l=>completed("lessons",l.id)).map(l=>({title:l.data[0],group:trackById.get(l.track)[1],r:state.lessons[l.id]})).concat(labs.filter(l=>completed("labs",l.id)).map(l=>({title:l.title,group:"Computational lab",r:state.labs[l.id]})),workplace.filter(w=>completed("work",w.id)).map(w=>({title:w.title,group:"Workplace case",r:state.work[w.id]})));
 return heading("YOUR LEARNING RECORD","Skill passport","Local records show passed browser assessments. They are editable device data, not independently verified credentials or evidence of external system execution.")+'<div class="grid three">'+card("Lessons",countAll()+" of "+lessons.length+" passed",progress(countAll(),lessons.length))+card("Labs",labs.filter(l=>completed("labs",l.id)).length+" of "+labs.length+" passed","")+card("Workplace cases",workplace.filter(w=>completed("work",w.id)).length+" of "+workplace.length+" passed","")+'</div><div class="card"><h2>Assessment record</h2>'+(entries.length?'<div class="stack">'+entries.map(e=>'<div class="record"><b>'+E(e.title)+'</b><small>'+E(e.group)+' · '+E(e.r.updated?.slice(0,10)||"Date unavailable")+'</small></div>').join("")+'</div>':'<p>No assessments passed yet. Start a lesson to build your record.</p>')+'<div class="actions"><button id="export" class="button primary">Export local record</button><button id="reset" class="button secondary">Reset IT progress</button></div><p><small>Linux progress is stored separately and is not reset or included here.</small></p></div>';
}
function bindPassport(){
 document.getElementById("export").addEventListener("click",()=>{const payload={schema:"teach-me-it-progress-v1",exportedAt:new Date().toISOString(),assessmentScope:"Browser-local practice; not independently verified or accredited",state};const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="teach-me-it-skill-passport.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 document.getElementById("reset").addEventListener("click",()=>{if(confirm("Clear all Teach Me IT progress on this device? Existing Linux progress will remain.")){state={lessons:{},work:{},labs:{}};save();render();}});
}
function render(){
 const [page,id]=route(),full=page+(id?"/"+id:"");
 if(currentRoute!==full){viewStep=null;currentRoute=full;}
 const active=page==="lesson"||page==="track"?"subjects":page==="lab"?"labs":page==="case"?"workplace":page;
 nav.innerHTML=tabItems.map(([k,n])=>'<a href="#'+k+'" '+(active===k?'aria-current="page" class="active"':"")+'>'+E(n)+'</a>').join("");
 let bind=null;
 if(page==="home")root.innerHTML=home();
 else if(page==="subjects")root.innerHTML=subjects();
 else if(page==="track"&&trackById.has(id))root.innerHTML=trackPage(trackById.get(id));
 else if(page==="lesson"&&lessonById.has(id)){const l=lessonById.get(id);root.innerHTML=lessonPage(l);bind=()=>bindLesson(l);}
 else if(page==="labs")root.innerHTML=labList();
 else if(page==="lab"&&labs.some(l=>l.id===id)){const l=labs.find(l=>l.id===id);root.innerHTML=labPage(l);bind=()=>bindLab(l);}
 else if(page==="workplace")root.innerHTML=workList();
 else if(page==="case"&&workplace.some(w=>w.id===id)){const w=workplace.find(w=>w.id===id);root.innerHTML=workPage(w);bind=()=>bindWork(w);}
 else if(page==="careers")root.innerHTML=careerPage();
 else if(page==="passport"){root.innerHTML=passport();bind=bindPassport;}
 else root.innerHTML=heading("PAGE NOT FOUND","Return to Teach Me IT","This lesson or page does not exist.")+link("home","Home","button primary");
 if(bind)bind();
 status.textContent=storeOK?"Progress stays on this device.":"Local storage unavailable; progress may be lost when you leave.";
}
document.querySelector(".skip")?.addEventListener("click",event=>{event.preventDefault();root.focus();});
window.addEventListener("hashchange",()=>{render();root.focus({preventScroll:true});window.scrollTo(0,0);});
render();
}
boot();
