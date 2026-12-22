import unittest
from report import render

class ReportTest(unittest.TestCase):
    def test_default(self):
        self.assertEqual(render([{'id': 5}]), '[{"id": 5}]')
