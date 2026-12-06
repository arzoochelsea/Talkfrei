// Conservative routing hints, not a classifier of linguistic correctness.
export function classifyIntent(text) {
 const q=text.normalize('NFKC').trim();
 if (/^(?:what(?:'s| is) the difference|difference between|why (?:do|does|is|are)|when (?:do|should) (?:i|we) use|was ist der unterschied|unterschied zwischen|wann verwendet|warum (?:ist|steht))/iu.test(q)) return 'grammar';
 if (/^(?:correct(?: me)?[: ]|korrigiere[: ]|is (?:this|my sentence) correct)/iu.test(q)) return 'correction';
 if (/^(?:what does .+ mean|meaning of |was bedeutet |was heißt )/iu.test(q)) return 'vocabulary';
 if (/^(?:write|draft|compose|rewrite|reply to|schreib|formuliere|beantworte).{0,80}(?:email|e-mail|letter|brief|whatsapp|message|nachricht)/iu.test(q)) return 'writing';
 if (/^(?:translate|how (?:do|can) i (?:say|ask)|übersetze|wie sage ich)/iu.test(q)) return 'translation';
 return 'unknown';
}
