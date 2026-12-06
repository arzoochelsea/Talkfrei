"""Conservative agreement diagnostics with explicit abstention on ambiguity."""
FORMS={
 "sein":{"ich":"bin","du":"bist","er":"ist","es":"ist","wir":"sind","ihr":"seid"},
 "haben":{"ich":"habe","du":"hast","er":"hat","es":"hat","wir":"haben","ihr":"habt"},
 "werden":{"ich":"werde","du":"wirst","er":"wird","es":"wird","wir":"werden","ihr":"werdet"},
 "können":{"ich":"kann","du":"kannst","er":"kann","es":"kann","wir":"können","ihr":"könnt"},
 "müssen":{"ich":"muss","du":"musst","er":"muss","es":"muss","wir":"müssen","ihr":"müsst"}
}
def agreement(nodes,clauses):
    findings=[]
    for clause in clauses:
        ids=clause["tokens"]
        # Only adjacent unambiguous pronoun + present-tense auxiliary/modal.
        # Avoid quoted material, ambiguous sie/Sie, and complex inversion.
        if len(ids)<2 or clause["kind"]=="subordinate":continue
        subject,verb=(nodes[i] for i in ids[:2])
        person=subject["text"].lower()
        actual=verb["text"].lower()
        if person not in {"ich","du","er","es","wir","ihr"}:continue
        candidates=[(lemma,forms[person]) for lemma,forms in FORMS.items() if actual in forms.values()]
        if len(candidates)!=1:continue
        lemma,expected=candidates[0]
        if actual!=expected:
            findings.append({"code":"SUBJECT_VERB_AGREEMENT","clause":clause["id"],
                             "severity":"review","start":verb["start"],"end":verb["end"],
                             "suggestion":expected,"explanation":f"Check agreement of {lemma} with the subject pronoun."})
    return findings
