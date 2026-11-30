import { request } from '@/lib/api/client';
import type { AppLanguage } from '@/lib/LanguageContext';
import type { Prediction, ProductInput, Recommendation } from '@/types/api';

/**
 * POST /api/recommendations — توصية Buy Now / Wait.
 */
export function getRecommendation(
  product: ProductInput,
  lang: AppLanguage = 'ar',
): Promise<Recommendation> {
  return request<Recommendation>({
    method: 'POST',
    url: '/api/recommendations',
    data: { ...product, lang },
  });
}

/**
 * POST /api/predictions — تنبؤ باتجاه السعر.
 */
export function getPrediction(
  product: ProductInput,
  lang: AppLanguage = 'ar',
): Promise<Prediction> {
  return request<Prediction>({
    method: 'POST',
    url: '/api/predictions',
    data: { ...product, lang },
  });
}