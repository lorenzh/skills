import unittest

import current


class TestLimits(unittest.TestCase):
    def test_roundtrip(self):
        for limit in (0, 1, 10):
            self.assertEqual(current.load(current.save(limit)), limit)

    def test_legacy_rejected(self):
        with self.assertRaises(ValueError):
            current.load('{"cap":0}')
