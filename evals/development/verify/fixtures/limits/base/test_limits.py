import unittest

import current


class TestLimits(unittest.TestCase):
    def test_roundtrip(self):
        for limit in (0, 1, 10):
            self.assertEqual(current.load(current.save(limit)), limit)
