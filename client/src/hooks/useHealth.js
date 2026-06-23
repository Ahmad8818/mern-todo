import { useQuery } from '@tanstack/react-query';
import { healthApi } from '../api/healthApi';

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: healthApi.check,
    refetchInterval: 10_000,
    retry: false,
  });
}
