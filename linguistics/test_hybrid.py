import unittest
from retrieval import default_index
from hybrid import HybridIndex
from analyzer import analyze

class HybridTests(unittest.TestCase):
    def setUp(self):
        self.index=HybridIndex(default_index().records)
    def test_exact_and_alias(self):
        self.assertEqual(self.index.search("auxiliaries")[0]["id"],"DE-G04")
        self.assertEqual(self.index.search("seit vor")[0]["id"],"DE-G07")
    def test_unknown(self):
        self.assertEqual(self.index.search("xyzzy"),[])
    def test_determinism(self):
        self.assertEqual(self.index.search("verb position"),self.index.search("verb position"))
    def test_evidence(self):
        self.assertIn("graph_score",self.index.search("nebensatz")[0]["evidence"])
    def test_agreement(self):
        r=analyze("Ich bist müde.")
        self.assertEqual(r["findings"][0]["suggestion"],"bin")
        self.assertEqual(analyze("Ich bin müde.")["findings"],[])
    def test_ambiguity(self):
        self.assertEqual(analyze("Sie sind müde.")["findings"],[])
    def test_graph_is_optional(self):
        default=self.index.search("nebensatz")[0]["evidence"]
        experimental=HybridIndex(default_index().records,graph_ranking=True).search("nebensatz")[0]["evidence"]
        self.assertFalse(default["graph_enabled"])
        self.assertIsNone(default["graph_score"])
        self.assertTrue(experimental["graph_enabled"])
        self.assertIsInstance(experimental["graph_score"],float)
