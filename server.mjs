import http from 'node:http';
import {readFile} from 'node:fs/promises';
const key=process.env.GEMINI_API_KEY,model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
const assets={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/icon.svg':['icon.svg','image/svg+xml'],'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json']};
const counts=new Map();let total=0,day='',active=0;
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
http.createServer(async(req,res)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
try{const path=new URL(req.url,'http://localhost').pathname;
if(req.method==='GET'&&assets[path]){const [file,type]=assets[path];res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});res.end(await readFile(new URL('./public/'+file,import.meta.url)));return}
if(req.method==='GET'&&path==='/api/status')return json(res,200,{live:Boolean(key)});
if(req.method!=='POST'||path!=='/api/ask')return json(res,404,{error:'Not found'});
if(!key)return json(res,503,{error:'AI is not configured. The podcast library remains available.'});
if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return json(res,403,{error:'Invalid origin'});
if(!String(req.headers['content-type']).startsWith('application/json'))return json(res,415,{error:'JSON required'});
let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>24000)return json(res,413,{error:'Message too large'})}
let data;try{data=JSON.parse(body)}catch{return json(res,400,{error:'Invalid JSON'})}
const message=typeof data.message==='string'?data.message.trim():'';if(!message||message.length>6000)return json(res,400,{error:'Enter a message up to 6000 characters.'});
const today=new Date().toISOString().slice(0,10);if(today!==day){day=today;total=0;counts.clear()}
const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'unknown').split(',')[0].trim();
if(total>=100||(counts.get(ip)||0)>=40||active>=4)return json(res,429,{error:'Shared AI limit reached. Try again later.'});
total++;counts.set(ip,(counts.get(ip)||0)+1);active++;
try{const level=['A1','A2','B1','B2','C1','C2'].includes(data.level)?data.level:'B1';const mode=String(data.mode||'Everyday German').slice(0,60);const history=Array.isArray(data.history)?data.history.slice(-8).filter(x=>x&&['user','model'].includes(x.role)&&typeof x.text==='string').map(x=>({role:x.role,parts:[{text:x.text.slice(0,1800)}]})):[];
const detailed=/\b(explain in detail|detailed explanation|step by step|comprehensive|long explanation|ausführlich|im detail)\b/i.test(message);
const system='You are TalkFrei, a fast German communication assistant for real life, not a textbook. The user needs a usable answer immediately. For how-do-I-say, translation, and everyday requests, begin with the actual natural German phrase, never an introduction. Give at most two alternatives, each on its own line, using labels Polite / Casual only if useful. Add a short English meaning only if useful. Default to 20–65 words, maximum 90 words unless explicitly asked for detail or a longer written artifact. Never add filler, background, unsolicited examples, summaries or follow-up questions. For direct factual questions answer directly in the user language. For correction give corrected German then one brief reason. For email or writing requests give the requested ready-to-use draft. For roleplay reply as the conversation partner in one or two sentences. Use natural current German, adapt to CEFR '+level+'. Current mode: '+mode+'. Output plain text. Separate alternatives with line breaks. '+(detailed?'User explicitly requested detail; provide it concisely.':'Keep the answer immediately usable and short.');

const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[...history,{role:'user',parts:[{text:message}]}],generationConfig:{maxOutputTokens:(detailed||/\b(email|e-mail|letter|cover letter|anschreiben|brief|story|essay)\b/i.test(message))?1000:350,temperature:0.3}}),signal:AbortSignal.timeout(30000)});
if(!response.ok)return json(res,response.status===429?429:502,{error:'AI provider unavailable ('+response.status+'). Try again or check server model configuration.'});
const out=await response.json();const answer=out.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();if(!answer)return json(res,502,{error:'No answer returned. Try rephrasing.'});return json(res,200,{answer});
}finally{active--}
}catch(e){if(!res.headersSent)json(res,500,{error:'Request failed. Please try again.'});else res.end()}
}).listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('TalkFrei listening'));
