import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { auctionsApi } from '../api/auctions';

// Get active auctions
export const useActiveAuctions = (limit = 10) => {
  return useQuery({
    queryKey: ['auctions', 'active', limit],
    queryFn: () => auctionsApi.getActiveAuctions(limit),
    staleTime: 1000 * 60 * 2, // 2 minutes - more frequent updates for auctions
    refetchInterval: 1000 * 60 * 1, // Auto-refresh every minute
  });
};

// Get auction details
export const useAuction = (id: number, enabled = true) => {
  return useQuery({
    queryKey: ['auctions', id],
    queryFn: () => auctionsApi.getAuction(id),
    enabled: enabled && !!id,
    staleTime: 1000 * 30, // 30 seconds
    refetchInterval: 1000 * 30, // Auto-refresh every 30 seconds
  });
};

// Get auction bids
export const useAuctionBids = (productId: number, enabled = true) => {
  return useQuery({
    queryKey: ['auctions', productId, 'bids'],
    queryFn: () => auctionsApi.getAuctionBids(productId),
    enabled: enabled && !!productId,
    staleTime: 1000 * 15, // 15 seconds
    refetchInterval: 1000 * 15, // Auto-refresh every 15 seconds
  });
};

// Get auction status
export const useAuctionStatus = (productId: number, enabled = true) => {
  return useQuery({
    queryKey: ['auctions', productId, 'status'],
    queryFn: () => auctionsApi.checkAuctionStatus(productId),
    enabled: enabled && !!productId,
    staleTime: 1000 * 10, // 10 seconds
    refetchInterval: 1000 * 10, // Auto-refresh every 10 seconds
  });
};

// Get user bids
export const useUserBids = (userId: string, enabled = true) => {
  return useQuery({
    queryKey: ['auctions', 'user', userId, 'bids'],
    queryFn: () => auctionsApi.getUserBids(userId),
    enabled: enabled && !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Place bid mutation
export const usePlaceBid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, bidAmount }: { productId: number; bidAmount: number }) =>
      auctionsApi.placeBid(productId, bidAmount),
    onSuccess: (data, variables) => {
      // Invalidate and refetch auction data
      queryClient.invalidateQueries({ queryKey: ['auctions', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['auctions', variables.productId, 'bids'] });
      queryClient.invalidateQueries({ queryKey: ['auctions', variables.productId, 'status'] });
      queryClient.invalidateQueries({ queryKey: ['auctions', 'active'] });
    },
    onError: (error) => {
      console.error('Failed to place bid:', error);
    },
  });
};
