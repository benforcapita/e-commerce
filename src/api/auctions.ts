import type { Product, Bid } from '../types';

const API_BASE = '/api';

export const auctionsApi = {
  // Get active auctions
  getActiveAuctions: async (limit = 10): Promise<Product[]> => {
    const response = await fetch(`${API_BASE}/auctions/active?limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch active auctions');
    }
    return response.json();
  },

  // Get auction details
  getAuction: async (id: number): Promise<Product> => {
    const response = await fetch(`${API_BASE}/auctions/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch auction details');
    }
    return response.json();
  },

  // Place a bid
  placeBid: async (productId: number, bidAmount: number): Promise<Bid> => {
    const response = await fetch(`${API_BASE}/auctions/${productId}/bid`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ bidAmount }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to place bid');
    }
    
    return response.json();
  },

  // Get bids for an auction
  getAuctionBids: async (productId: number): Promise<Bid[]> => {
    const response = await fetch(`${API_BASE}/auctions/${productId}/bids`);
    if (!response.ok) {
      throw new Error('Failed to fetch auction bids');
    }
    return response.json();
  },

  // Get user's bids
  getUserBids: async (userId: string): Promise<Bid[]> => {
    const response = await fetch(`${API_BASE}/auctions/user/${userId}/bids`);
    if (!response.ok) {
      throw new Error('Failed to fetch user bids');
    }
    return response.json();
  },

  // Check auction status
  checkAuctionStatus: async (productId: number): Promise<{
    isActive: boolean;
    timeRemaining: number;
    currentPrice: number;
    totalBids: number;
  }> => {
    const response = await fetch(`${API_BASE}/auctions/${productId}/status`);
    if (!response.ok) {
      throw new Error('Failed to check auction status');
    }
    return response.json();
  },
};
