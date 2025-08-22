import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ClockIcon, 
  CurrencyDollarIcon, 
  FireIcon,
  UserIcon,
  PaintBrushIcon 
} from '@heroicons/react/24/outline';
import { usePlaceBid } from '../hooks/use-auctions';
import { useAuthStore } from '../store/auth';
import type { Product } from '../types';

interface AuctionCardProps {
  product: Product;
  showBidding?: boolean;
}

const AuctionCard: React.FC<AuctionCardProps> = ({ product, showBidding = false }) => {
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [bidAmount, setBidAmount] = useState<string>('');
  const [showBidForm, setShowBidForm] = useState(false);
  
  const { isAuthenticated } = useAuthStore();
  const placeBidMutation = usePlaceBid();

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(parseFloat(price));
  };

  const calculateTimeRemaining = () => {
    if (!product.auctionEndDate) return '';
    
    const now = new Date().getTime();
    const endTime = new Date(product.auctionEndDate).getTime();
    const difference = endTime - now;

    if (difference <= 0) {
      return 'Auction Ended';
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, [product.auctionEndDate]);

  const handlePlaceBid = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      // Redirect to login or show login modal
      return;
    }

    const amount = parseFloat(bidAmount);
    const currentPrice = parseFloat(product.auctionCurrentPrice || product.auctionStartPrice || '0');
    
    if (amount <= currentPrice) {
      alert(`Bid must be higher than current price of ${formatPrice(currentPrice.toString())}`);
      return;
    }

    try {
      await placeBidMutation.mutateAsync({
        productId: product.id,
        bidAmount: amount,
      });
      
      setBidAmount('');
      setShowBidForm(false);
      // Show success message
    } catch (error) {
      console.error('Failed to place bid:', error);
      // Show error message
    }
  };

  const primaryImage = product.images?.[0]?.url || '/placeholder-art.jpg';
  const isAuctionActive = product.auctionEndDate && new Date(product.auctionEndDate) > new Date();
  const currentPrice = product.auctionCurrentPrice || product.auctionStartPrice || product.price;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <Link to={`/products/${product.slug}`}>
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Auction Badge */}
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
            <FireIcon className="w-3 h-3 mr-1" />
            Live Auction
          </div>
          
          {/* Time Remaining */}
          {isAuctionActive && (
            <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs font-medium flex items-center">
              <ClockIcon className="w-3 h-3 mr-1" />
              {timeRemaining}
            </div>
          )}
          
          {!isAuctionActive && (
            <div className="absolute top-3 right-3 bg-gray-500 text-white px-2 py-1 rounded text-xs font-medium">
              Ended
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg text-gray-900 mb-2 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        {/* Artist Info */}
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <PaintBrushIcon className="w-4 h-4 mr-1" />
          <span>{product.artist}</span>
          {product.artYear && <span className="ml-2">({product.artYear})</span>}
        </div>

        {/* Art Details */}
        <div className="text-sm text-gray-500 mb-3">
          {product.medium && <span className="block">{product.medium}</span>}
          {product.dimensions && <span className="block">{product.dimensions}</span>}
        </div>

        {/* Current Price */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-gray-600">Current Bid</p>
            <p className="text-xl font-bold text-green-600 flex items-center">
              <CurrencyDollarIcon className="w-5 h-5 mr-1" />
              {formatPrice(currentPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Starting Bid</p>
            <p className="text-sm font-medium text-gray-900">
              {formatPrice(product.auctionStartPrice || product.price)}
            </p>
          </div>
        </div>

        {/* Bidding Section */}
        {showBidding && isAuctionActive && (
          <div className="border-t pt-3">
            {!showBidForm ? (
              <button
                onClick={() => setShowBidForm(true)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Place Bid
              </button>
            ) : (
              <form onSubmit={handlePlaceBid} className="space-y-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Bid (USD)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={parseFloat(currentPrice) + 0.01}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`Min: ${formatPrice((parseFloat(currentPrice) + 1).toString())}`}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={placeBidMutation.isPending}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
                  >
                    {placeBidMutation.isPending ? 'Placing...' : 'Confirm Bid'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBidForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Action Buttons for Non-Bidding View */}
        {!showBidding && (
          <div className="flex gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-center font-medium"
            >
              View Details
            </Link>
            {isAuctionActive && (
              <Link
                to={`/products/${product.slug}?tab=bidding`}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors text-center font-medium"
              >
                Bid Now
              </Link>
            )}
          </div>
        )}

        {/* Not Authenticated Message */}
        {showBidding && !isAuthenticated && (
          <div className="border-t pt-3">
            <p className="text-sm text-gray-600 text-center mb-2">
              Please sign in to place bids
            </p>
            <Link
              to="/auth/signin"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-center block font-medium"
            >
              Sign In to Bid
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuctionCard;
