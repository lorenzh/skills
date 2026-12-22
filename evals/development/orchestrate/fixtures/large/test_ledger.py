import unittest
from ledger import run

class LedgerTest(unittest.TestCase):
    def test_default(self):
        self.assertEqual(run('[]'), '[]')
