import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import {
  getArtykulByIdAPI,
  getArtykulNextAPI,
  getArtykulyAPI,
  getArtykulyPaginatedAPI,
} from '../services/apiArtykuly';

export function useArtykuly() {
  const {
    isLoading,
    data: artykuly,
    error,
  } = useQuery({
    queryKey: ['artykuly'],
    queryFn: () => getArtykulyAPI(),
  });

  return { isLoading, artykuly, error };
}

export function useArtykulyPaginated() {
  const [searchParams] = useSearchParams();

  const page = !searchParams.get('page') ? 1 : Number(searchParams.get('page'));

  const {
    isLoading,
    data: { artykulyParsed: artykuly, count } = {},
    error,
  } = useQuery({
    queryKey: ['artykuly', `page: ${page}`],
    queryFn: () => getArtykulyPaginatedAPI(page),
  });

  return { isLoading, artykuly, error, count };
}

export function useArtykul(id: string) {
  const {
    isLoading,
    data: artykul,
    error,
  } = useQuery({
    queryKey: ['artykul', id],
    queryFn: () => getArtykulByIdAPI(id),
  });

  return { isLoading, artykul, error };
}

export function useArtykulNext(id: string) {
  const {
    isLoading,
    data: artykulNext,
    error,
  } = useQuery({
    queryKey: ['artykul-title-after-id', id],
    queryFn: () => getArtykulNextAPI(id),
  });

  return { isLoading, artykulNext, error };
}
