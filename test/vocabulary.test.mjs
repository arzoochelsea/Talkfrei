import test from 'node:test';
import assert from 'node:assert/strict';
import {vocabulary,dailyWords,filterWords} from '../public/vocabulary.mjs';
test('240 unique complete entries, 40 per level',()=>{assert.equal(vocabulary.length,240);assert.equal(new Set(vocabulary.map(x=>x.word)).size,240);for(const level of ['A1','A2','B1','B2','C1','C2'])assert.equal(vocabulary.filter(x=>x.level===level).length,40);for(const x of vocabulary)assert.ok(x.word&&x.meaning&&x.example&&x.topic)});
test('daily set is stable and changes the next day',()=>{const entries=filterWords(vocabulary,'B1','All topics','');const d=new Date(2026,11,6);assert.equal(dailyWords(entries,d).length,10);assert.deepEqual(dailyWords(entries,d),dailyWords(entries,d));assert.equal(dailyWords(entries,d).filter(x=>dailyWords(entries,new Date(2026,11,7)).includes(x)).length,0);assert.deepEqual(dailyWords([],d),[])});
test('search and filters',()=>{assert.equal(filterWords(vocabulary,'A1','Travel & shopping','ticket').length,1);assert.equal(filterWords(vocabulary,'C2','All topics','xyzzy').length,0)});
