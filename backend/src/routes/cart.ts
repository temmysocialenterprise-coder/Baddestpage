import { Router } from 'express';
import { authMiddleware } from '@middleware/auth';

const router = Router();

router.get('/', authMiddleware, (req, res) => {
  res.json({ items: [], total: 0 });
});

router.post('/items', authMiddleware, (req, res) => {
  const { productId, quantity } = req.body;
  res.json({ message: 'Item added to cart' });
});

router.post('/checkout', authMiddleware, (req, res) => {
  res.json({ message: 'Checkout successful', orderId: 'ORD-001' });
});

export default router;
