"""Hybrid lexical, character n-gram and personalized graph retrieval."""
from collections import Counter
import math
from retrieval import KnowledgeIndex, tokens

# Explicit pedagogical relationships, not learned semantic associations.
LINKS = [("DE-G01","DE-G02"),("DE-G01","DE-G05"),("DE-G02","DE-G05"),
         ("DE-G04","DE-G05"),("DE-G04","DE-G07"),("DE-G03","DE-G08")]
ALIASES = {"neben­satz":"nebensatz","subclause":"nebensatz","auxiliaries":"auxiliary",
           "past tense":"perfekt","wordorder":"satzstellung","politeness":"höflich"}

def grams(text):
    return Counter(g for word in tokens(text) if len(word)>=4
                   for g in (word[i:i+3] for i in range(len(word)-2)))

def cosine(a,b):
    denom=math.sqrt(sum(v*v for v in a.values())*sum(v*v for v in b.values()))
    return sum(v*b.get(k,0) for k,v in a.items())/denom if denom else 0.0

class HybridIndex(KnowledgeIndex):
    def __init__(self,records,*,graph_ranking=False):
        self.graph_ranking=graph_ranking
        super().__init__(records)
        self.ids={r["id"]:i for i,r in enumerate(records)}
        self.ngrams=[grams(" ".join([r["title"],*r["terms"]])) for r in records]
        self.graph=[set() for _ in records]
        for a,b in LINKS:
            if a in self.ids and b in self.ids:
                i,j=self.ids[a],self.ids[b]
                self.graph[i].add(j)
                self.graph[j].add(i)

    def search(self,query,limit=3):
        q=query.casefold()
        for source,target in ALIASES.items():
            if source in q:
                q=q.replace(source,target)
        lexical=super().search(q,limit=5)
        scores={self.ids[r["id"]]:r["retrieval_score"] for r in lexical}
        maximum=max(scores.values(),default=1)
        chars=grams(q)
        similarity=[cosine(chars,g) for g in self.ngrams]
        # Lexical evidence dominates; fuzzy matching is only admitted above a threshold.
        seed=[0.85*scores.get(i,0)/maximum+0.15*sim if i in scores
              else (0.25*sim if sim>=0.45 else 0.0)
              for i,sim in enumerate(similarity)]
        total=sum(seed)
        if total<=0:return []
        prior=[v/total for v in seed]
        rank=prior.copy()
        for _ in range(30 if self.graph_ranking else 0):
            nxt=[0.8*v for v in prior]
            for i,neighbors in enumerate(self.graph):
                if neighbors:
                    for j in sorted(neighbors):nxt[j]+=0.2*rank[i]/len(neighbors)
                else:
                    for j,p in enumerate(prior):nxt[j]+=0.2*rank[i]*p
            if sum(abs(a-b) for a,b in zip(nxt,rank))<1e-10:
                rank=nxt
                break
            rank=nxt
        # Graph neighbors may rerank evidence, but cannot create unsupported hits.
        ordered=sorted((i for i,v in enumerate(seed) if v>0),key=lambda i:(-rank[i],i))
        return [{**self.records[i],"retrieval_score":round(rank[i],6),
                 "evidence":{"bm25":round(scores.get(i,0),4),"trigram_cosine":round(similarity[i],4),
                             "graph_score":round(rank[i],6) if self.graph_ranking else None,
                             "graph_enabled":self.graph_ranking}} for i in ordered[:max(0,min(limit,5))]]
