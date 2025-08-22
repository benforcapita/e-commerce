import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon, SparklesIcon, FireIcon } from '@heroicons/react/24/outline';
import { useFeaturedProducts } from '../hooks/use-products';
import { useActiveAuctions } from '../hooks/use-auctions';
import { useRootCategories } from '../hooks/use-categories';
import ProductCard from '../components/ProductCard.tsx';
import AuctionCard from '../components/AuctionCard.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';

const Home: React.FC = () => {
  const { data: featuredProducts, isLoading: productsLoading } = useFeaturedProducts(4);
  const { data: activeAuctions, isLoading: auctionsLoading } = useActiveAuctions(6);
  const { data: categories, isLoading: categoriesLoading } = useRootCategories();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to <span className="text-yellow-300">ArtBid</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Discover exceptional artwork and bid on unique paintings
            </p>
            <div className="space-x-4">
              <Link
                to="/products"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 transition-colors duration-200"
              >
                <ShoppingBagIcon className="w-5 h-5 mr-2" />
                Shop Now
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Auctions Section */}
      <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              <FireIcon className="w-8 h-8 inline-block mr-2 text-red-500" />
              Live Auctions
            </h2>
            <p className="text-lg text-gray-600">
              Bid on extraordinary paintings from talented artists
            </p>
          </div>

          {auctionsLoading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="large" />
            </div>
          ) : activeAuctions && activeAuctions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeAuctions.map((auction) => (
                <AuctionCard key={auction.id} product={auction} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No Active Auctions
              </h3>
              <p className="text-gray-600">
                Check back soon for new auction listings!
              </p>
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/auctions"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors duration-200"
            >
              <FireIcon className="w-5 h-5 mr-2" />
              View All Auctions
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              <SparklesIcon className="w-8 h-8 inline-block mr-2 text-yellow-500" />
              Featured Products
            </h2>
            <p className="text-lg text-gray-600">
              Handpicked products just for you
            </p>
          </div>

          {productsLoading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="large" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600">
              Find exactly what you're looking for
            </p>
          </div>

          {categoriesLoading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="large" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories?.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  to={`/categories/${category.slug}`}
                  className="group text-center"
                >
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors duration-200">
                      <ShoppingBagIcon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                      {category.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/categories"
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get notified about new products and exclusive deals
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-l-md border-0 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button className="px-6 py-3 bg-yellow-500 text-black font-medium rounded-r-md hover:bg-yellow-400 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
