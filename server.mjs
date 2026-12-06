import {schema,validate,asText,curated,prompt,draftPrompt,draftInput,documentSchema,documentPrompt,validateDocument} from './engine.mjs';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
const key=(process.env.GEMINI_API_KEY||'').trim(),model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
import {createGeminiProvider} from './src/providers/gemini.mjs';
import {createGateway} from './src/providers/gateway.mjs';
import {randomUUID} from 'node:crypto';
const gateway=createGateway(createGeminiProvider({key,model}));
const assets={'/vocabulary.mjs':['vocabulary.mjs','text/javascript; charset=utf-8'],'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/icon.svg':['icon.svg','image/svg+xml'],'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json']};
import {createQuota} from './src/runtime/quota.mjs';
import {createMetrics} from './src/runtime/metrics.mjs';
import {classifyIntent} from './src/linguistics/intent.mjs';
import {analyzeGerman} from './src/linguistics/python.mjs';
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
export function createServer({aiGateway=gateway,configured=Boolean(key),quota=createQuota(),metrics=createMetrics(),metricsEnabled=process.env.METRICS_ENABLED==='true'}={}){return http.createServer(async(req,res)=>{const requestId=randomUUID(), startedAt=Date.now();res.setHeader('X-Request-ID',requestId);res.once('finish',()=>{const durationMs=Date.now()-startedAt;metrics.observe(res.statusCode,durationMs);console.log(JSON.stringify({event:'http_request',requestId,method:req.method,status:res.statusCode,durationMs}))});res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
try{const path=new URL(req.url,'http://localhost').pathname;
if(req.method==='GET'&&assets[path]){const [file,type]=assets[path];res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});res.end(await readFile(new URL('./public/'+file,import.meta.url)));return}
if(req.method==='GET'&&path==='/metrics'&&metricsEnabled){res.writeHead(200,{'Content-Type':'text/plain; version=0.0.4; charset=utf-8','Cache-Control':'no-store'});return res.end(metrics.render())}
if(req.method==='GET'&&path==='/healthz')return json(res,200,{status:'ok'});
if(req.method==='GET'&&path==='/api/status')return json(res,200,{live:configured});
if(req.method!=='POST'||path!=='/api/ask')return json(res,404,{error:'Not found'});

if(req.headers.origin){let origin;try{origin=new URL(req.headers.origin)}catch{return json(res,403,{error:'Invalid origin'})}const host=String(req.headers.host||'').toLowerCase();const forwarded=String(req.headers['x-forwarded-host']||'').split(',')[0].trim().toLowerCase();const publicHost=String(process.env.RENDER_EXTERNAL_HOSTNAME||'').toLowerCase();if(!['http:','https:'].includes(origin.protocol)||![host,publicHost,...(publicHost?[forwarded].filter(h=>h===publicHost):[])].includes(origin.host.toLowerCase()))return json(res,403,{error:'Open TalkFrei directly in your browser and retry.'})}
if(!String(req.headers['content-type']).startsWith('application/json'))return json(res,415,{error:'JSON required'});
let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>100000)return json(res,413,{error:'Message too large'})}
let data;try{data=JSON.parse(body)}catch{return json(res,400,{error:'Invalid JSON'})}
if(!data||typeof data!=='object'||Array.isArray(data))return json(res,400,{error:'JSON object required'});
const documentMode=data.mode==='Legal documents'&&data.document&&typeof data.document==='object';
const message=typeof data.message==='string'?data.message.trim():'';const maxLength=documentMode?16000:6000;if(!message||message.length>maxLength)return json(res,400,{error:'Enter text up to '+maxLength+' characters.'});
const depth=['quick','explain','deep'].includes(data.depth)?data.depth:'quick';
const drafting=data.draft&&typeof data.draft==='object'&&data.mode==='Writing studio';
const local=!documentMode&&!drafting&&(!Array.isArray(data.history)||!data.history.length)?curated(message,depth):null;
if(local)return json(res,200,{answer:asText(local),response:local,source:'curated'});
if(!configured)return json(res,503,{error:'AI is not configured. Daily expressions and selected everyday phrases remain available.'});
const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'unknown').split(',')[0].trim();
const release=quota.acquire(ip);
if(!release)return json(res,429,{error:'Shared AI limit reached. Try again later.'});
try{const level=['A1','A2','B1','B2','C1','C2'].includes(data.level)?data.level:'B1';const mode=String(data.mode||'Everyday German').slice(0,60);const history=Array.isArray(data.history)?data.history.slice(-8).filter(x=>x&&['user','model'].includes(x.role)&&typeof x.text==='string').map(x=>({role:x.role==='model'?'assistant':'user',text:x.text.slice(0,1800)})):[];
const detailed=depth==='deep'||/explain in detail|ausführlich|step by step/i.test(message);
const writing=/\b(email|e-mail|letter|anschreiben|brief|message|whatsapp)\b/i.test(message);
const hint=classifyIntent(message);
const structure=!documentMode&&!drafting&&['correction','grammar','vocabulary'].includes(hint)?await analyzeGerman(message):null;
const flags=Array.isArray(structure?.findings)?structure.findings.slice(0,5).map(({code,suggestion,explanation})=>({code,suggestion,explanation})):[];
const structuralHint=flags.length?' Local heuristic diagnostics (verify independently, not proof): '+JSON.stringify(flags):'';
const knowledge=Array.isArray(structure?.knowledge)?structure.knowledge.slice(0,3).map(({id,rule,examples,exceptions})=>({id,rule,examples,exceptions})):[];
const grounding=knowledge.length?' Optional local teaching notes (not independently reviewed; check relevance and exceptions, do not claim external verification): '+JSON.stringify(knowledge):'';
const system=documentMode?documentPrompt(data.document.language):drafting?draftPrompt(data.draft):prompt(level,mode,depth)+(hint==='unknown'?'':' Routing hint (verify against context): '+hint+'.')+structuralHint+grounding;
const userContent=documentMode?JSON.stringify({source:message}):drafting?draftInput(message,data.draft):message;
const started=Date.now();
let lastError='The AI returned an incomplete answer. Please try again.';
for(let attempt=0;attempt<2;attempt++){
 const response=await aiGateway.generate({system:system+(attempt?' Return valid complete JSON; avoid unsupported expressions.':''),messages:[...(drafting||documentMode?[]:history),{role:'user',text:userContent}],schema:documentMode?documentSchema:schema,maxOutputTokens:documentMode?16000:drafting||detailed||writing?3500:depth==='explain'?2000:1100,temperature:0.2,timeoutMs:documentMode?60000:depth==='quick'?25000:40000});
 if(!response.ok)return json(res,response.status===429?429:502,{error:'AI provider unavailable ('+response.status+'). Please try again later.'});
 const raw=response.text;
 try{if(!response.complete)throw Error('Incomplete response');if(documentMode)return json(res,200,{document:validateDocument(JSON.parse(raw))});const value=validate(JSON.parse(raw));if(drafting&&(!['email','message'].includes(value.intent)||!value.body))throw Error('Invalid writing draft');return json(res,200,{answer:asText(value),response:value,source:'ai',elapsedMs:Date.now()-started})}catch{lastError='The AI could not produce a reliable structured answer. Please rephrase or try again.'}
 if(documentMode||Date.now()-started>35000)break;
}
return json(res,502,{error:documentMode?'The complete translation could not be returned. Divide the text into smaller sections and try again.':lastError});
}finally{release()}
}catch(e){if(!res.headersSent)json(res,e.name==='TimeoutError'?504:500,{error:e.name==='TimeoutError'?'AI took too long. Tap send to retry.':'Request failed. Please try again.'});else res.end()}
})}
import {pathToFileURL} from 'node:url';
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)createServer().listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('TalkFrei listening'));
