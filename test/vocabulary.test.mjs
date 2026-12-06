import test from 'node:test';
import assert from 'node:assert/strict';
import {vocabulary,dailyWords,filterWords} from '../public/vocabulary.mjs';
test('1062 unique entries across six levels',()=>{assert.equal(vocabulary.length,1062);assert.equal(new Set(vocabulary.map(x=>x.word.toLocaleLowerCase('de'))).size,1062);for(const level of ['A1','A2','B1','B2','C1','C2'])assert.ok(vocabulary.filter(x=>x.level===level).length>=170);for(const x of vocabulary)assert.ok(x.word&&x.meaning&&typeof x.example==='string'&&x.topic);assert.equal(vocabulary.filter(x=>x.example).length,240)});
test('daily set is stable and changes the next day',()=>{const entries=filterWords(vocabulary,'B1','All topics','');const d=new Date(2026,11,6);assert.equal(dailyWords(entries,d).length,10);assert.deepEqual(dailyWords(entries,d),dailyWords(entries,d));assert.equal(dailyWords(entries,d).filter(x=>dailyWords(entries,new Date(2026,11,7)).includes(x)).length,0);assert.deepEqual(dailyWords([],d),[])});
test('search and filters',()=>{assert.ok(filterWords(vocabulary,'A1','Travel & shopping','ticket').some(x=>x.word==='die Fahrkarte'));assert.equal(filterWords(vocabulary,'C2','All topics','xyzzy').length,0)});
