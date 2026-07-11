import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// API Routes
app.get('/api/products', (req, res) => {
  res.json([
    { id: '1', type: 'TextPlus', title: 'Premium TextPlus', price: 9.99, seller: 'seller1', rating: 4.8 },
    { id: '2', type: 'GoogleVoice', title: 'Google Voice Number', price: 14.99, seller: 'seller2', rating: 4.9 },
    { id: '3', type: 'Facebook', title: 'Facebook Account', price: 19.99, seller: 'seller3', rating: 4.7 },
  ]);
});

app.post('/api/auth/register', (req, res) => {
  res.status(201).json({ message: 'User registered', token: 'mock-token' });
});

app.post('/api/auth/login', (req, res) => {
  res.json({ message: 'Login successful', token: 'mock-token' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
