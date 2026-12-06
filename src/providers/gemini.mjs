// @ts-check
/** @param {{key:string,model:string,transport?:typeof fetch}} options
 * @returns {import('./contract.js').LanguageProvider} */
export function createGeminiProvider({key,model,transport=fetch}) {
 return {async generate({system,messages,schema,maxOutputTokens,temperature,timeoutMs}) {
 const response=await transport('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:messages.map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.text}]})),generationConfig:{responseMimeType:'application/json',responseSchema:schema,maxOutputTokens,temperature}}),signal:AbortSignal.timeout(timeoutMs)});
 if(!response.ok)return {ok:false,status:response.status};
 const candidate=(await response.json()).candidates?.[0];
 const parts=Array.isArray(candidate?.content?.parts)?candidate.content.parts:[];
 return {ok:true,complete:candidate?.finishReason==='STOP',text:parts.filter(/** @param {any} p */p=>p&&!p.thought&&typeof p.text==='string').map(/** @param {any} p */p=>p.text).join('').trim()};
 }};
}
