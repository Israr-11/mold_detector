import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useLatestReading(deviceId: number) {
  return useQuery({
    queryKey: ['latest-reading', deviceId],
    queryFn: () => api.getLatestReading(deviceId),
    refetchInterval: 5 * 60 * 1000, // 5 minutes instead of 5 seconds
    retry: 3,
    staleTime: 4 * 60 * 1000, // Consider data stale after 4 minutes
  });
}

export function useHistory(deviceId: number, hours: number = 24) {
  return useQuery({
    queryKey: ['history', deviceId, hours],
    queryFn: () => api.getHistory(deviceId, hours),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
  });
}

export function useStatistics(deviceId: number, hours: number = 24) {
  return useQuery({
    queryKey: ['statistics', deviceId, hours],
    queryFn: () => api.getStatistics(deviceId, hours),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
    gcTime: 10 * 60 * 1000,
  });
}