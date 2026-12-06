import test from 'node:test';
import assert from 'node:assert/strict';
import {createGeminiProvider} from '../src/providers/gemini.mjs';
import {createGateway} from '../src/providers/gateway.mjs';
const request={system:'test',messages:[{role:'assistant',text:'Hallo'}],schema:{},maxOutputTokens:100,temperature:0.2,timeoutMs:1000};
test('gateway delegates to injected provider',async()=>{const result={ok:true,complete:true,text:'{}'};assert.equal(await createGateway({generate:async r=>{assert.equal(r,request);return result}}).generate(request),result)});
test('gateway rejects invalid provider',()=>assert.throws(()=>createGateway({})));
test('Gemini adapter normalizes responses and maps conversation roles',async()=>{const provider=createGeminiProvider({key:'fake',model:'test',transport:async(url,options)=>{assert.match(url,/models\/test:generateContent$/);assert.equal(options.headers['x-goog-api-key'],'fake');const body=JSON.parse(options.body);assert.equal(body.systemInstruction.parts[0].text,'test');assert.equal(body.contents[0].role,'model');return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'hidden'},{text:'{}'}]}}]})}}});assert.deepEqual(await provider.generate(request),{ok:true,complete:true,text:'{}'})});
test('provider normalizes HTTP errors',async()=>{const p=createGeminiProvider({key:'fake',model:'test',transport:async()=>({ok:false,status:429})});assert.deepEqual(await p.generate(request),{ok:false,status:429})});
