import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from '../server.mjs';
import {once} from 'node:events';
test('HTTP contract with mocked AI',async()=>{
const response={intent:'question',cards:[],body:'Test response',note:''};
const server=createServer({configured:true,aiGateway:{generate:async()=>({ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(response)}]}}]})})}});
server.listen(0,'127.0.0.1');await once(server,'listening');const url='http://127.0.0.1:'+server.address().port;
try{const health=await fetch(url+'/healthz');assert.equal(health.status,200);assert.ok(health.headers.get('x-request-id'));assert.deepEqual(await health.json(),{status:'ok'});
const ask=body=>fetch(url+'/api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
assert.equal((await ask(null)).status,400);assert.equal((await ask([])).status,400);assert.equal((await ask({message:''})).status,400);
const result=await ask({message:'Explain the German word Termin'});assert.equal(result.status,200);assert.equal((await result.json()).response.body,'Test response');
const local=await ask({message:'How are you?'});assert.equal((await local.json()).source,'curated');
}finally{await new Promise(resolve=>server.close(resolve))}});
