// Provider contract: generate(request) returns a fetch-compatible response.
export function createGeminiProvider({key,model,transport=fetch}) {
 return {async generate({system,contents,generationConfig,timeoutMs}) {
 return transport('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents,generationConfig}),signal:AbortSignal.timeout(timeoutMs)});
 }};
}
