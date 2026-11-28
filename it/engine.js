// Pure browser lesson and lab engine. No shell, network access, or arbitrary code execution.
// Track: [id,title,department,description,lessons]; lesson: [title,goal,concept,example,practice,proof,quiz].
// Choice: [question,correct,distractor,distractor,feedback]; proof field: [prompt,acceptedAnswers].
export function normalizeAnswer(value){return String(value??"").normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ").replace(/\s*,\s*/g,",");}

export function proofResults(fields,answers){return fields.map((field,i)=>field[1].some(a=>normalizeAnswer(a)===normalizeAnswer(answers[i])&&normalizeAnswer(answers[i])!==""));}

export function choiceOptions(question,seed){const opts=question.slice(1,4);const offset=Array.from(seed).reduce((a,c)=>a+c.charCodeAt(0),0)%3;return opts.slice(offset).concat(opts.slice(0,offset));}

export function checkChoice(question,answer){return normalizeAnswer(answer)===normalizeAnswer(question[1]);}

export function newRecord(){return {passed:0,proof:[],updated:null};}

export function advance(record,step,valid,proof=[]){if(!Number.isInteger(step)||step<1||step>5||!valid||record.passed!==step-1)return false;record.passed=step;record.updated=new Date().toISOString();if(step===4)record.proof=proof.map(v=>String(v).slice(0,200));return true;}

export function cleanRecords(raw,ids,max){const result={};if(!raw||typeof raw!=="object"||Array.isArray(raw))return result;for(const id of ids){const r=raw[id];if(!r||!Number.isInteger(r.passed)||r.passed<0||r.passed>max)continue;result[id]={passed:r.passed,proof:Array.isArray(r.proof)?r.proof.filter(x=>typeof x==="string").slice(0,12).map(x=>x.slice(0,200)):[],updated:typeof r.updated==="string"?r.updated.slice(0,40):null};}return result;}

export function subnet(ip,prefix){if(typeof ip!=="string"||!Number.isInteger(prefix)||prefix<0||prefix>30)throw Error("Use a valid IPv4 address and prefix 0–30.");const parts=ip.split(".");if(parts.length!==4||parts.some(p=>!/^(0|[1-9]\d{0,2})$/.test(p)||Number(p)>255))throw Error("Invalid IPv4 address.");const n=parts.reduce((v,p)=>v*256+Number(p),0),size=2**(32-prefix),network=Math.floor(n/size)*size;const fmt=x=>[24,16,8,0].map(s=>Math.floor(x/2**s)%256).join(".");return {network:fmt(network),broadcast:fmt(network+size-1),first:fmt(network+1),last:fmt(network+size-2),hosts:size-2};}

export function filterRows(rows,min){if(!Number.isFinite(min))throw Error("Enter a finite amount.");return rows.filter(r=>r.amount>=min).map(r=>r.id).sort((a,b)=>a-b);}

export function traceSum(values){if(values.some(x=>!Number.isFinite(x)))throw Error("Enter finite numbers.");let total=0;return values.map(x=>{total+=x;if(!Number.isFinite(total))throw Error("The running total exceeds the numeric range.");return total;});}

export function metric(tp,fp,fn){if([tp,fp,fn].some(v=>!Number.isInteger(v)||v<0))throw Error("Use nonnegative integer counts.");return {precision:tp+fp?100*tp/(tp+fp):null,recall:tp+fn?100*tp/(tp+fn):null};}
