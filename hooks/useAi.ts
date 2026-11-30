import { useQuery } from '@tanstack/react-query';

import type { ApiError } from '@/lib/api/errors';
import { useLanguage } from '@/lib/LanguageContext';
import { AI_STALE_TIME } from '@/lib/query/client';
import { queryKeys } from '@/lib/query/keys';
import { getPrediction, getRecommendation } from '@/services/ai.service';
import type { Prediction, ProductInput, Recommendation } from '@/types/api';

export function useRecommendation(
  product: ProductInput | null,
  options?: { enabled?: boolean },
) {
  const { lang } = useLanguage();

  return useQuery<Recommendation, ApiError>({
    queryKey: [...queryKeys.ai.recommendation(product?.productId ?? ''), lang],
    queryFn: () => getRecommendation(product as ProductInput, lang),
    enabled: !!product && options?.enabled === true,
    staleTime: AI_STALE_TIME,
  });
}

export function usePrediction(
  product: ProductInput | null,
  options?: { enabled?: boolean },
) {
  const { lang } = useLanguage();

  return useQuery<Prediction, ApiError>({
    queryKey: [...queryKeys.ai.prediction(product?.productId ?? ''), lang],
    queryFn: () => getPrediction(product as ProductInput, lang),
    enabled: !!product && options?.enabled === true,
    staleTime: AI_STALE_TIME,
  });
}