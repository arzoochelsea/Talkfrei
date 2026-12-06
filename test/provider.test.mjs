import test from 'node:test';
import assert from 'node:assert/strict';
import {createGeminiProvider} from '../src/providers/gemini.mjs';
import {createGateway} from '../src/providers/gateway.mjs';
test('gateway delegates to injected provider',async()=>{const request={system:'test'};assert.equal(await createGateway({generate:async r=>r}).generate(request),request)});
test('gateway rejects invalid provider',()=>assert.throws(()=>createGateway({})));
test('Gemini sends structured request with server-side credentials',async()=>{const provider=createGeminiProvider({key:'fake',model:'test',transport:async(url,options)=>{assert.match(url,/models\/test:generateContent$/);assert.equal(options.headers['x-goog-api-key'],'fake');assert.equal(JSON.parse(options.body).systemInstruction.parts[0].text,'test');assert.ok(options.signal);return {ok:true}}});assert.equal((await provider.generate({system:'test',contents:[],generationConfig:{},timeoutMs:1000})).ok,true)});
