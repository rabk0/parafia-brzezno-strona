import { useQuery } from '@tanstack/react-query';

import { getIntencjeAPI } from '../services/apiIntencje';

export function useIntencje() {
  const {
    isLoading,
    data: intencje,
    error,
  } = useQuery({ queryKey: ['intencje'], queryFn: getIntencjeAPI });

  return { isLoading, intencje, error };
}
