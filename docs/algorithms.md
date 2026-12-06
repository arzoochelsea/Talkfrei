# Linguistic algorithms

Hybrid retrieval combines BM25 lexical relevance, character-trigram cosine similarity, and personalized PageRank over explicit grammar-topic relationships. Only candidates supported by lexical or thresholded character evidence are returned. The graph is manually defined and small; it is not a learned semantic graph. Scores are ranking signals, not confidence probabilities. The grammar analyzer additionally checks unambiguous adjacent pronoun–auxiliary/modal agreement and abstains on ambiguous subjects. Review flags are advisory, not automatic corrections.

Run `python linguistics/compare_retrieval.py` to compare BM25 with hybrid retrieval on original regression fixtures and five deliberately constructed alias cases. These are development tests, not independent evidence of language accuracy. Run `python -m unittest discover -s linguistics -v` to check regressions. No external API required.
