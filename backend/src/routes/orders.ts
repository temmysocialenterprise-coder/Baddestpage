import { Router } from 'express';
import { authMiddleware } from '@middleware/auth';

const router = Router();

router.get('/', authMiddleware, (req, res) => {
  res.json({ orders: [] });
});

router.post('/', authMiddleware, (req, res) => {
  res.status(201).json({ message: 'Order created', orderId: 'ORD-001' });
});

router.get('/:id', authMiddleware, (req, res) => {
  res.json({ orderId: req.params.id, status: 'pending' });
});

export default router;
