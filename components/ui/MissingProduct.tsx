import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLanguage } from '@/lib/LanguageContext';
import { QueryState } from './QueryState';

/**
- المنتج المختار محفوظ بـ Map بالذاكرة مش بمعاملات المسار (السبب مشروح
- بـ `lib/selectedProduct.ts`). يعني لو انتعاد تحميل الحزمة والمستخدم بشاشة
- منتج — أو فتح رابط عميق — بيوصل لهون بلا منتج.
 *
- بتستعملها الشاشات التلاتة يلي بتقرا من نفس الـ Map: المنتج، التوصية،
- والتوقّع.
 */
export function MissingProduct() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView className="flex-1 justify-center bg-bg px-6">
      <QueryState
        isEmpty
        emptyTitle={t('productNotFoundTitle')}
        emptyBody={t('productNotFoundBody')}
        emptyIcon="cube-outline"
        emptyAction={{
          label: t('backToSearch'),
          onPress: () => router.replace('/search'),
        }}
      />
    </SafeAreaView>
  );
}