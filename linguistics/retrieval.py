"""Small offline BM25 retrieval index for original German teaching notes."""
import json
import math
import re
from collections import Counter
from pathlib import Path

def tokens(text):
    return re.findall(r"[^\W\d_]+", text.casefold(), re.UNICODE)

class KnowledgeIndex:
    def __init__(self, records):
        self.records = records
        self.docs = [Counter(tokens(" ".join([r["title"], *r["terms"], *r["terms"]]))) for r in records]
        self.lengths = [sum(d.values()) for d in self.docs]
        self.avg = sum(self.lengths) / max(1, len(self.docs))
        self.df = Counter(t for d in self.docs for t in d)
    def search(self, query, limit=3):
        q = set(tokens(query))
        ranked = []
        for i, doc in enumerate(self.docs):
            score = 0.0
            for t in q & doc.keys():
                df = self.df[t]
                idf = math.log(1 + (len(self.docs)-df+0.5)/(df+0.5))
                tf = doc[t]
                score += idf * tf * 2.2 / (tf + 1.2*(0.25+0.75*self.lengths[i]/max(self.avg,1)))
            if score > 0:
                ranked.append((score, i))
        return [{**self.records[i], "retrieval_score": round(score, 4)} for score,i in sorted(ranked,key=lambda x:(-x[0],x[1]))[:max(0,min(limit,5))]]

def default_index():
    return KnowledgeIndex(json.loads(Path(__file__).with_name("knowledge.json").read_text(encoding="utf-8")))
