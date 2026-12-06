import test from 'node:test';
import assert from 'node:assert/strict';
import {createQuota} from '../src/runtime/quota.mjs';
import {createMetrics} from '../src/runtime/metrics.mjs';
import {classifyIntent} from '../src/linguistics/intent.mjs';
test('quota isolates clients, caps concurrency and releases once',()=>{const q=createQuota({dailyLimit:3,clientLimit:2,concurrency:1});const release=q.acquire('a');assert.ok(release);assert.equal(q.acquire('b'),null);release();release();assert.equal(q.snapshot().active,0);q.acquire('a')();assert.equal(q.acquire('a'),null);q.acquire('b')();assert.equal(q.acquire('c'),null)});
test('daily rollover does not reset active requests',()=>{let date=new Date('2026-01-01');const q=createQuota({concurrency:1,clock:()=>date});const r=q.acquire('a');date=new Date('2026-01-02');assert.equal(q.acquire('b'),null);r();assert.ok(q.acquire('b'))});
test('metrics aggregate without text or identifiers',()=>{const m=createMetrics();m.observe(200,80);m.observe(502,300);assert.match(m.render(),/status_class="2xx"\} 1/);assert.match(m.render(),/le="100"\} 1/);assert.match(m.render(),/duration_ms_count 2/)});
test('intent routing is conservative and multilingual',()=>{for(const [q,i] of [['What is the difference between seit and vor?','grammar'],['Was bedeutet allerdings?','vocabulary'],['Write an email to my landlord','writing'],['How do I say good morning?','translation'],['Correct: Ich bin gut','correction'],['Hello','unknown']])assert.equal(classifyIntent(q),i)});
