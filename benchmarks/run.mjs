import {readFile} from 'node:fs/promises';
import {curated,validate} from '../engine.mjs';
import {classifyIntent} from '../src/linguistics/intent.mjs';
import {performance} from 'node:perf_hooks';
const rows=JSON.parse(await readFile(new URL('./scenarios.json',import.meta.url)));
const results=rows.map(row=>{const start=performance.now();const intentHint=classifyIntent(row.input);const answer=curated(row.input);let schemaValid=null;if(answer){try{validate(answer);schemaValid=true}catch{schemaValid=false}}return {id:row.id,intentHint,curatedHit:!!answer,schemaValid,elapsedMs:performance.now()-start}});
console.log(JSON.stringify({protocol:'offline-routing-v1',scenarioCount:rows.length,curatedHits:results.filter(x=>x.curatedHit).length,invalidCurated:results.filter(x=>x.schemaValid===false).length,accuracy:null,note:'Coverage and schema validation only; no human-reviewed accuracy measured.',results},null,2));
if(results.some(x=>x.schemaValid===false))process.exitCode=1;
