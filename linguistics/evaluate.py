"""Offline retrieval regression benchmark; authored fixtures, not a human accuracy study."""
import json
from retrieval import default_index
CASES = [
 ("verb position main clause","DE-G01"),("Satzstellung Hauptsatz","DE-G01"),
 ("Nebensatz weil","DE-G02"),("dass subordinate","DE-G02"),
 ("Wechselpräposition wo wohin","DE-G03"),("accusative dative two-way","DE-G03"),
 ("Perfekt haben sein","DE-G04"),("past participle auxiliary","DE-G04"),
 ("separable aufstehen","DE-G05"),("trennbar anrufen","DE-G05"),
 ("formal informal register","DE-G06"),("Sie du höflich","DE-G06"),
 ("seit vor","DE-G07"),("since ago","DE-G07"),
 ("nicht kein","DE-G08"),("negation verneinung","DE-G08")
]
if __name__ == "__main__":
    index=default_index()
    results=[]
    for query, expected in CASES:
        hits=index.search(query)
        rank=next((i+1 for i,r in enumerate(hits) if r["id"]==expected),None)
        results.append({"query":query,"expected":expected,"rank":rank})
    print(json.dumps({"protocol":"authored retrieval regression v1","cases":len(results),"top1":sum(r["rank"]==1 for r in results)/len(results),"mrr_at_3":sum(1/r["rank"] if r["rank"] else 0 for r in results)/len(results),"results":results},indent=2))
    if any(r["rank"]!=1 for r in results):
        raise SystemExit(1)
