import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const js=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
test('unified text workspace has one input and no legacy form controls',()=>{
 for(const id of ['textForm','textInput','textLanguage','translateText','writeText','textResult'])assert.match(html,new RegExp('id="'+id+'"'));
 for(const id of ['legalForm','draftForm','draftChannel','draftAction','draftTone'])assert.ok(!html.includes('id="'+id+'"'));
 assert.ok(!html.includes('id="legal"'));
});
test('all literal DOM lookups resolve to existing markup',()=>{
 for(const m of js.matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+m[1]+'"'),'Missing '+m[1]);
});
