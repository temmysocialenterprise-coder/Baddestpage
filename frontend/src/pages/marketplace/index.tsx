import { useState, useEffect } from 'react';

interface Product {
  id: string;
  type: string;
  title: string;
  price: number;
  seller: string;
  rating: number;
}

export default function Marketplace() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', type: 'TextPlus', title: 'Premium TextPlus', price: 9.99, seller: 'seller1', rating: 4.8 },
    { id: '2', type: 'GoogleVoice', title: 'Google Voice Number', price: 14.99, seller: 'seller2', rating: 4.9 },
    { id: '3', type: 'Facebook', title: 'Facebook Account', price: 19.99, seller: 'seller3', rating: 4.7 },
  ]);
  const [filter, setFilter] = useState('all');

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.type === filter);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Marketplace</h1>
        <div className="mb-8 flex gap-4 flex-wrap">
          {['all', 'TextPlus', 'GoogleVoice', 'Facebook', 'Instagram', 'Twitter', 'Snapchat'].map(type => (
            <button key={type} onClick={() => setFilter(type)} className={`px-4 py-2 rounded-lg font-semibold ${
              filter === type ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 hover:bg-gray-200'
            }`}>
              {type}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-4">
              <div className="h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded mb-4 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-3xl mb-2">📱</div>
                  <p className="font-semibold">{product.type}</p>
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{product.title}</h3>
              <p className="text-sm text-gray-600 mb-3">by {product.seller}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                <span className="text-yellow-400">⭐ {product.rating.toFixed(1)}</span>
              </div>
              <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
