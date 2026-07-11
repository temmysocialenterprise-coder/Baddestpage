import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Baddestpage</h1>
          <p className="text-xl text-blue-100 mb-8">The Ultimate Marketplace for Social Media Accounts</p>
          <div className="space-x-4">
            <Link href="/marketplace" className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50">
              Browse Marketplace
            </Link>
            <Link href="/auth/register" className="inline-block px-8 py-3 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900">
              Become a Seller
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
