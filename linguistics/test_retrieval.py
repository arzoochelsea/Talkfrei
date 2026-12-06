import unittest
from retrieval import default_index
from analyzer import analyze

class RetrievalTests(unittest.TestCase):
    def test_known_topics(self):
        index = default_index()
        for query, expected in [("difference between seit and vor","DE-G07"),("separable verb aufstehen","DE-G05"),("formal Sie du","DE-G06"),("subordinate clause weil","DE-G02"),("perfect tense haben sein","DE-G04")]:
            self.assertEqual(index.search(query)[0]["id"],expected)
    def test_unknown_abstains(self):
        self.assertEqual(default_index().search("xyzzy"),[])
    def test_stable_ranking(self):
        i=default_index()
        self.assertEqual(i.search("dative accusative"),i.search("dative accusative"))
    def test_integrated(self):
        self.assertEqual(analyze("Was ist der Unterschied zwischen seit und vor?")["knowledge"][0]["id"],"DE-G07")
