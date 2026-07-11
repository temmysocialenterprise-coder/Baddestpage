import { Router } from 'express';

const router = Router();

const mockProducts = [
  { id: '1', type: 'TextPlus', title: 'Premium TextPlus', price: 9.99, seller: 'seller1', rating: 4.8 },
  { id: '2', type: 'GoogleVoice', title: 'Google Voice Number', price: 14.99, seller: 'seller2', rating: 4.9 },
  { id: '3', type: 'Facebook', title: 'Facebook Account', price: 19.99, seller: 'seller3', rating: 4.7 },
  { id: '4', type: 'Instagram', title: 'Instagram Account', price: 24.99, seller: 'seller4', rating: 4.6 },
  { id: '5', type: 'Twitter', title: 'Twitter Account', price: 19.99, seller: 'seller5', rating: 4.5 },
  { id: '6', type: 'Snapchat', title: 'Snapchat Account', price: 14.99, seller: 'seller6', rating: 4.7 },
];

router.get('/', (req, res) => {
  res.json(mockProducts);
});

router.get('/:id', (req, res) => {
  const product = mockProducts.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Product created' });
});

export default router;
