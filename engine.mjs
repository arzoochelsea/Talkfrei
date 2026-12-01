export const registers=['Formal · Sie','Informal · du','Neutral','Colloquial','Professional','Expression','Corrected','Example','Conversation'];
export const intents=['translation','correction','question','explanation','vocabulary','idiom','email','message','professional','conversation','grammar','interview','pronunciation','comprehension'];
const string={type:'STRING'};
export const schema={type:'OBJECT',required:['intent','cards','body','note'],properties:{intent:{type:'STRING',enum:intents},cards:{type:'ARRAY',items:{type:'OBJECT',required:['register','german','meaning'],properties:{register:{type:'STRING',enum:registers},german:string,meaning:string}}},body:string,note:string}};
export function validate(x){
 if(!x||!intents.includes(x.intent)||!Array.isArray(x.cards)||x.cards.length>4||typeof x.body!=='string'||typeof x.note!=='string'||x.body.length>12000||x.note.length>2500)throw Error('Invalid response structure');
 if(!x.cards.every(c=>c&&registers.includes(c.register)&&typeof c.german==='string'&&c.german.trim()&&c.german.length<=2000&&typeof c.meaning==='string'&&c.meaning.length<=2000))throw Error('Invalid phrase');
 if(!x.cards.length&&!x.body.trim())throw Error('Empty response');
 if(['translation','professional','idiom','vocabulary','correction','pronunciation'].includes(x.intent)&&!x.cards.length)throw Error('Missing German phrase');
 if(['email','message','question','explanation','grammar','comprehension'].includes(x.intent)&&!x.body.trim())throw Error('Missing answer');
 const all=[x.body,x.note,...x.cards.map(c=>c.german)].join(' ');
 if(/Schmiermädchen/i.test(all))throw Error('Known invalid idiom');
 return {intent:x.intent,cards:x.cards.map(({register,german,meaning})=>({register,german:german.trim(),meaning:meaning.trim()})),body:x.body.trim(),note:x.note.trim()};
}
export const asText=x=>[...x.cards.map(c=>c.register+'\n'+c.german+(c.meaning?'\n'+c.meaning:'')),x.body,x.note].filter(Boolean).join('\n\n');
const phrase=(register,german,meaning)=>({register,german,meaning});
const result=(intent,cards,note='',body='')=>validate({intent,cards,note,body});
export const daily=[
 ['Das passt mir gut.','That works well for me.','Dienstag um zehn? Ja, das passt mir gut.'],
 ['Das kriegen wir hin.','We will manage that.','Keine Sorge, das kriegen wir hin.'],
 ['Ich melde mich später.','I will get back to you later.','Ich bin gerade beschäftigt. Ich melde mich später.'],
 ['Das kommt darauf an.','It depends.','Kommst du morgen? Das kommt darauf an.'],
 ['Das läuft wie geschmiert.','Everything is running smoothly.','Die Produktion läuft heute wie geschmiert.'],
 ['Mach dir keinen Kopf.','Do not worry about it.','Mach dir keinen Kopf, das passiert.'],
 ['Ich bin gleich da.','I will be there shortly.','Warte kurz, ich bin gleich da.']
];
export function curated(message,depth='quick',date=new Date()){
 if(depth!=='quick')return null;
 const q=message.trim().toLowerCase().replace(/[?.!]+$/,'');
 if(q==='teach me a useful german expression'||q==='daily german expression'){
 const [g,m,e]=daily[Math.floor(date.getTime()/86400000)%daily.length];
 return result('idiom',[phrase('Expression',g,m)],'Example: '+e);
 }
 if(q==='how do i order a coffee naturally')return result('translation',[phrase('Neutral','Ich hätte gerne einen Kaffee, bitte.','I would like a coffee, please.'),phrase('Colloquial','Ich kriege einen Kaffee, bitte.','I’ll have a coffee, please.')],'Ich hätte gerne is polite and safe everywhere. Ich kriege is heard in casual ordering in some regions; Einen Kaffee, bitte is also a natural short option.');
 if(q==='how are you'||q==='how do you say how are you in german')return result('translation',[phrase('Formal · Sie','Wie geht es Ihnen?','How are you?'),phrase('Informal · du','Wie geht es dir?','How are you?')]);
 if(q==='how do i ask my colleague to help me'||q==='how can i ask my colleague for help')return result('professional',[phrase('Formal · Sie','Könnten Sie mir bitte kurz helfen?','Could you please help me for a moment?'),phrase('Informal · du','Kannst du mir kurz helfen?','Can you help me for a moment?')],'Use the form of address you normally use with your colleague.');
 if(q==='how can i politely ask someone to repeat themselves')return result('translation',[phrase('Formal · Sie','Könnten Sie das bitte wiederholen?','Could you please repeat that?'),phrase('Informal · du','Kannst du das bitte noch mal sagen?','Can you please say that again?'),phrase('Neutral','Wie bitte?','Pardon?')]);
 if(q==='correct: ich habe gestern nach münchen gegangen')return result('correction',[phrase('Corrected','Ich bin gestern nach München gegangen.','I walked / went to Munich yesterday.')],'Gehen uses sein in the Perfekt.','Original: Ich habe gestern nach München gegangen.');
 return null;
}
export function prompt(level,mode,depth){
 return 'You are TalkFrei, a German communication and learning companion. Infer intent from the latest request and context, not merely the selected category. Return only JSON matching the schema. German phrases must be authentic, grammatical and natural in present-day Germany. Never invent idioms; prefer familiar expressions when unsure. Prioritize phrases people actually say in shops, trains, cafes and workplaces in Germany. When useful, contrast a broadly polite natural phrase with a genuinely common spoken alternative, e.g. Ich hätte gerne einen Kaffee, bitte. vs Ich kriege einen Kaffee, bitte. (casual and regionally variable). Do not confuse politeness with Sie/du; for orders without an addressee use Neutral or Colloquial. Avoid presenting a regionally variable or blunt phrase as universally preferred. Preserve meaning, facts and names. For translations or professional communication provide one to three useful German cards, distinguishing Formal · Sie and Informal · du when the audience is unspecified and both are natural. Do not invent variants or label neutral expressions as formal. Each card contains one German phrase and a short meaning in the user language. For idioms and vocabulary supply a common phrase, meaning, register or context in note, and one example. For corrections include the original in body, corrected phrase in a Corrected card, and brief reason in note; if already correct say so. For email or message give complete copy-ready draft in body, including subject if needed; never invent details. For general questions, grammar, explanation or comprehension answer the actual question in body. For roleplay or interview reply naturally as partner, one question at a time; corrections only when helpful. For pronunciation give a German phrase, not invented accuracy scores. Body and note can be empty when unnecessary. No filler. Quick mode: default to two short German phrases with short meanings, no body and at most one brief optional usage note for communication requests; do not omit a necessary direct answer. Keep ordinary responses under 45 words if possible. Explain mode: brief context and examples. Deep mode: substantive explanation. Honor explicit requests for detail or longer drafts. German level: '+level+'. Category: '+mode+'. Depth: '+depth+'.';
}
