"""Transparent development fixtures; not an independent holdout benchmark."""
import json
from retrieval import default_index
from hybrid import HybridIndex
from evaluate import CASES

EXTRA=[("auxiliaries","DE-G04"),("wordorder","DE-G01"),("subclause","DE-G02"),
       ("politeness","DE-G06"),("past tense","DE-G04")]
def evaluate(index,cases):
    ranks=[]
    for q,expected in cases:
        hits=index.search(q)
        ranks.append(next((i+1 for i,r in enumerate(hits) if r["id"]==expected),None))
    return {"top1":sum(r==1 for r in ranks)/len(ranks),
            "mrr_at_3":sum(1/r if r else 0 for r in ranks)/len(ranks),
            "ranks":ranks}
if __name__=="__main__":
    base=default_index()
    hybrid=HybridIndex(base.records)
    graph=HybridIndex(base.records,graph_ranking=True)
    print(json.dumps({"protocol":"development fixtures; aliases explicitly designed for EXTRA; no independent accuracy claim",
                      "original_cases":len(CASES),"challenge_cases":len(EXTRA),
                      "baseline_original":evaluate(base,CASES),"hybrid_original":evaluate(hybrid,CASES),
                      "baseline_challenge":evaluate(base,EXTRA),"hybrid_challenge":evaluate(hybrid,EXTRA),
                      "graph_original":evaluate(graph,CASES),"graph_challenge":evaluate(graph,EXTRA)},indent=2))
    if evaluate(hybrid,CASES)["top1"]<evaluate(base,CASES)["top1"]:raise SystemExit(1)
