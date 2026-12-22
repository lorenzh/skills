import unittest
from cart import total

class CartTest(unittest.TestCase):
    def test_default(self):
        self.assertEqual(total([{'price': 3}]), 3)
