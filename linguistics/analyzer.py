"""Deterministic German clause graph; heuristic, not a trained dependency parser."""
import re
import json
import sys
from retrieval import default_index
from hybrid import HybridIndex
from diagnostics import agreement

TOKEN = re.compile(r"[^\W\d_]+(?:[-'][^\W\d_]+)*|\d+(?:[.,]\d+)*|[^\w\s]", re.UNICODE)
SUB = {"weil", "dass", "obwohl", "wenn", "während", "ob", "damit", "bevor", "nachdem"}
MODALS = {"kann", "kannst", "können", "muss", "musst", "müssen", "will", "willst", "wollen", "soll", "sollen", "darf", "dürfen", "möchte", "möchten"}
AUX = {"bin", "bist", "ist", "sind", "seid", "war", "waren", "habe", "hast", "hat", "haben", "habt", "hatte", "hatten", "wird", "werden", "wurde"}
PRONOUNS = {"ich", "du", "er", "sie", "es", "wir", "ihr", "man"}
def analyze(text):
    if not isinstance(text, str) or not text.strip() or len(text) > 16000:
        raise ValueError("Expected 1–16000 characters")
    nodes = [{"id": i, "text": m.group(), "start": m.start(), "end": m.end()} for i, m in enumerate(TOKEN.finditer(text))]
    clauses, edges, current = [], [], []
    def flush():
        if not current:
            return
        ids = current.copy()
        words = [nodes[i]["text"].lower() for i in ids]
        kind = "subordinate" if words[0] in SUB else "unclassified"
        cid = len(clauses)
        finite = [i for i in ids if nodes[i]["text"].lower() in AUX | MODALS]
        subjects = [i for i in ids if nodes[i]["text"].lower() in PRONOUNS]
        clauses.append({"id": cid, "kind": kind, "tokens": ids, "finite_candidates": finite})
        for i in ids:
            edges.append({"from": "c" + str(cid), "to": "t" + str(i), "kind": "contains"})
        if len(finite) == 1 and len(subjects) == 1:
            edges.append({"from": "t" + str(finite[0]), "to": "t" + str(subjects[0]), "kind": "possible_subject"})
        current.clear()
    for node in nodes:
        if node["text"] in {",", ".", "!", "?", ";", ":"}:
            flush()
        else:
            current.append(node["id"])
    flush()
    findings = []
    for c in clauses:
        if c["kind"] == "subordinate" and len(c["finite_candidates"]) == 1:
            verb = c["finite_candidates"][0]
            if verb != c["tokens"][-1]:
                findings.append({"code": "SUBORDINATE_VERB_POSITION", "clause": c["id"], "severity": "review", "explanation": "Check finite verb placement in this subordinate clause; exceptions exist."})
    findings.extend(agreement(nodes, clauses))
    return {"version": "1", "tokens": nodes, "clauses": clauses, "edges": edges, "findings": findings,
            "knowledge": HybridIndex(default_index().records).search(text),
            "summary": {"token_count": len(nodes), "clause_count": len(clauses), "subordinate_count": sum(c["kind"] == "subordinate" for c in clauses), "finding_count": len(findings)},
            "limitations": "Punctuation-based clauses and limited finite-verb lexicon; no full syntactic or grammatical validation."}

if __name__ == "__main__":
    try:
        payload = json.load(sys.stdin)
        print(json.dumps(analyze(payload["text"]), ensure_ascii=False))
    except (ValueError, KeyError, TypeError):
        print(json.dumps({"error": "Invalid input"}))
        sys.exit(2)
