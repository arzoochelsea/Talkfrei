# Language analysis and retrieval experiments

The optional Python module provides punctuation-based clause segmentation, token offsets, a limited clause graph and conservative agreement review flags. It is not a full dependency parser.

The default hybrid index combines BM25, normalized aliases and character-trigram cosine similarity. These support alternative wording and partial word matches. Unsupported candidates are filtered. A manually connected grammar-topic graph and personalized PageRank are retained as an opt-in research experiment through `HybridIndex(records, graph_ranking=True)`. The default path does not run PageRank because the existing small corpus and authored fixtures do not demonstrate its incremental value.

The comparison script reports baseline, hybrid and graph-enabled results separately. The five challenge queries were explicitly constructed for alias testing; do not interpret their results as independent evidence of accuracy. Scores are ranking signals, not confidence probabilities. The eight teaching notes are machine-authored and require independent review.

Run `python linguistics/compare_retrieval.py` and `python -m unittest discover -s linguistics -v`.
