import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const original=JSON.parse(readFileSync("data/txt-questions.json","utf8"));
assert.equal(original.length,45);
assert.deepEqual([15,30,45].map(n=>original.filter(q=>q.sourceNumber<=n).length),[15,30,45]);
for(const q of original){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices.map(c=>c.id)).size,4);assert.equal(q.choices.find(c=>c.id===q.correctChoiceId)?.text,q.correctAnswer);}
assert.deepEqual(original[3].choices.map(c=>c.id),["B","A","D","C"]);
assert.equal(original[3].correctChoiceId,"B");
assert.equal(original[3].correctAnswer,"Use cases and user interactions");
const files=["data/facts4.ts","data/facts5.ts","data/facts5-extra.ts","data/facts6.ts"];
const facts=files.flatMap(file=>readFileSync(file,"utf8").split(/\r?\n/).filter(line=>line.trim().startsWith('["')).map(line=>JSON.parse(line.trim().replace(/,$/,""))));
assert.equal(facts.length,109,"Expected 109 PDF source concepts");
const prompts=new Set();
for(const [topic,prompt,answer,wrong,explanation,reference] of facts){assert.ok(topic&&prompt&&answer&&explanation&&reference);assert.equal(wrong.split("|").length,3,topic+" must have three distractors");assert.ok(!prompts.has(prompt),"Duplicate generated prompt: "+prompt);prompts.add(prompt);}
const bank=readFileSync("lib/question-bank.ts","utf8");
const idBlock=bank.match(/const idPrompts:Record<number,string> = \{([\s\S]*?)\n\};/);
assert.ok(idBlock,"TXT identification prompt map missing");
const idCount=[...idBlock[1].matchAll(/^\s*\d+:/gm)].length;
assert.equal(idCount,39,"Expected 39 suitable TXT identification variants");
assert.ok(45+idCount+facts.length*3>=245);
const calculations=[14-11+2,4+1,4,18-13+2,2+1,12-8+2];
assert.deepEqual(calculations,[5,5,4,7,3,6]);
const app=readFileSync("app/page.tsx","utf8");
for(const removed of ["Original 45 Questions","Original Questions","Original Master"]) assert.ok(!app.includes(removed),"Removed source category/achievement returned");
console.log(JSON.stringify({txt:original.length,txtIdentification:idCount,pdfConcepts:facts.length,pdfQuestions:facts.length*3,total:original.length+idCount+facts.length*3},null,2));
