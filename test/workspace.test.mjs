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

test('reading workspace provides filters and offline download',()=>{for(const id of ['reading','readingSearch','readingLevel','readingType','readingCards'])assert.ok(html.includes('id="'+id+'"'));assert.match(js,/URL\.createObjectURL\(new Blob/);assert.match(js,/link\.download=/);});

test('reply workspace separates reply language from translation and sends reply intent',()=>{for(const id of ['replyOptions','replyIntent','replyLanguage','generateReply'])assert.ok(html.includes('id="'+id+'"'));assert.match(js,/action:'reply'/);assert.match(js,/language:\$\('replyLanguage'\)\.value/);assert.match(js,/intent:\$\('replyIntent'\)\.value\.trim\(\)/);assert.ok(!html.includes('Write or improve a message'));});

test('minimal homepage uses contextual examples without extra buttons',()=>{assert.ok(html.includes('Your German, made simple.'));assert.ok(!html.includes('id="examples"'));assert.ok(!html.includes('Ask, translate or practise German. Type or speak in English or German.'));assert.match(js,/function nextHomeExample/);assert.match(js,/return 'Try: '\+homeExamples\[index\]/);assert.ok(html.includes('id="mic"'));assert.ok(html.includes('id="input"'));});
