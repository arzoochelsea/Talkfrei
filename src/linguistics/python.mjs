import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export function analyzeGerman(text,{enabled=process.env.PYTHON_ANALYSIS==='true',timeoutMs=2000}={}){
 if(!enabled)return Promise.resolve(null);
 return new Promise(resolve=>{
  let child;
  try{child=spawn('python3',[fileURLToPath(new URL('../../linguistics/analyzer.py',import.meta.url))],{stdio:['pipe','pipe','ignore']})}catch{return resolve(null)}
  let output='',settled=false;
  const finish=value=>{if(settled)return;settled=true;clearTimeout(timer);resolve(value)};
  const timer=setTimeout(()=>{child.kill('SIGKILL');finish(null)},timeoutMs);
  child.on('error',()=>finish(null));
  child.stdin.on('error',()=>finish(null));
  child.stdout.on('data',chunk=>{output+=chunk;if(Buffer.byteLength(output)>2000000){child.kill('SIGKILL');finish(null)}});
  child.on('close',code=>{try{if(code!==0)return finish(null);const data=JSON.parse(output);finish(data?.version==='1'&&Array.isArray(data.findings)?data:null)}catch{finish(null)}});
  child.stdin.end(JSON.stringify({text}));
 });
}
