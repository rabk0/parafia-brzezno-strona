import { useQuery } from '@tanstack/react-query';
import { getOgloszeniaAPI } from '../services/apiOgloszenia';

export function useOgloszenia() {
  const {
    data: ogloszenia,
    isLoading,
    error,
  } = useQuery({ queryKey: ['ogloszenia'], queryFn: getOgloszeniaAPI });

  return { isLoading, ogloszenia, error };
}
