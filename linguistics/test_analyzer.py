import unittest
from analyzer import analyze

class AnalyzerTests(unittest.TestCase):
    def test_graph(self):
        r = analyze("Ich bleibe zu Hause, weil ich krank bin.")
        self.assertEqual(r["summary"]["clause_count"], 2)
        self.assertEqual(r["summary"]["subordinate_count"], 1)
        self.assertEqual(r["findings"], [])
        self.assertTrue(any(e["kind"] == "possible_subject" for e in r["edges"]))
    def test_flag(self):
        self.assertEqual(analyze("Weil ich bin krank.")["findings"][0]["code"], "SUBORDINATE_VERB_POSITION")
    def test_offsets(self):
        text = "Grüße, München!"
        for t in analyze(text)["tokens"]:
            self.assertEqual(text[t["start"]:t["end"]], t["text"])
    def test_invalid(self):
        for text in ("", "x"*16001, None):
            with self.assertRaises(ValueError):
                analyze(text)

if __name__ == "__main__":
    unittest.main()
