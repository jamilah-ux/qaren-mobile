import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui/Card';
import { ConfidenceBar } from '@/components/ui/ConfidenceBar';
import { MissingProduct } from '@/components/ui/MissingProduct';
import { Num } from '@/components/ui/Num';
import { QueryState } from '@/components/ui/QueryState';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { usePrediction } from '@/hooks/useAi';
import { countLabel } from '@/lib/format';
import { useLanguage, type TranslationKey } from '@/lib/LanguageContext';
import { getSelectedProduct } from '@/lib/selectedProduct';
import type { BestTimeToBuy, PredictionFactors, Trend } from '@/types/api';

type IconName = keyof typeof Ionicons.glyphMap;

/** نزول السعر خبر منيح للمشتري، فهو الأخضر — مش الأحمر */
const TREND: Record<
  Trend,
  { labelKey: TranslationKey; icon: IconName; color: string; bg: string }
> = {
  falling: {
    labelKey: 'trendFallingLabel',
    icon: 'trending-down',
    color: '#1BA672',
    bg: '#E7F7F0',
  },
  rising: {
    labelKey: 'trendRisingLabel',
    icon: 'trending-up',
    color: '#F0434A',
    bg: '#FDECEC',
  },
  stable: {
    labelKey: 'trendStableLabel',
    icon: 'remove-outline',
    color: '#7C808C',
    bg: '#F2F2F6',
  },
};

const BEST_TIME_KEYS: Record<BestTimeToBuy, TranslationKey> = {
  now: 'bestTimeNow',
  soon: 'bestTimeSoon',
  wait: 'bestTimeWait',
};

/** ترتيب العوامل هون هو ترتيب الموجّه بالسيرفر — من الأقوى للأضعف أثرًا */
const FACTORS: { key: keyof PredictionFactors; labelKey: TranslationKey; icon: IconName }[] = [
  { key: 'priceHistory', labelKey: 'factorPriceHistory', icon: 'stats-chart-outline' },
  { key: 'productLifecycle', labelKey: 'factorProductLifecycle', icon: 'hourglass-outline' },
  { key: 'currentDiscounts', labelKey: 'factorCurrentDiscounts', icon: 'pricetag-outline' },
  { key: 'marketBehavior', labelKey: 'factorMarketBehavior', icon: 'storefront-outline' },
];

export default function PredictScreen() {
  const { isEnglish, t } = useLanguage();
  const { productId } = useLocalSearchParams<{ productId?: string }>();
  const product = getSelectedProduct(productId ?? null);

  const { data, isPending, error, refetch } = usePrediction(
    product
      ? {
          productId: product.id as string,
          name: product.name,
          price: product.price,
          store: product.store,
          rating: product.rating,
          reviews: product.reviews,
        }
      : null,
    { enabled: true },
  );

  if (!product) return <MissingProduct />;

  const trend = data ? TREND[data.trend] : null;
  const alignClass = isEnglish ? 'text-left' : 'text-right';

  // الإشارة هي المعنى: سالب = نزول متوقّع. النص بيعرض القيمة المطلقة مع
  // الفعل المناسب، وإلا بتطلع «ينزل ‎−8%» ونفي مزدوج
  const change = data ? Math.round(data.expectedChangePercent) : 0;
  const weeks = data
    ? isEnglish
      ? `${data.horizonWeeks} ${data.horizonWeeks === 1 ? t('weekUnisex') : t('weekPlural')}`
      : countLabel(
          data.horizonWeeks,
          t('weekSingular'),
          t('weekDual'),
          t('weekPlural'),
          t('weekUnisex'),
        )
    : '';
  const outlook =
    change === 0
      ? `${t('priceExpectedStableDuring')} ${weeks}`
      : `${t('expectedPrefix')} ${
          change < 0 ? t('expectedDropVerb') : t('expectedRiseVerb')
        } ${Math.abs(change)}% ${t('duringPrefix')} ${weeks}`;

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <ScreenHeader
        title={t('predictPriceTitle')}
        subtitle={product.name}
        className="pb-4 pt-1"
      />

      <ScrollView contentContainerClassName="px-6 pb-10">
        <QueryState
          isLoading={isPending}
          loadingMessage={t('predictingTrendMessage')}
          loadingHint={t('predictingTrendHint')}
          error={error}
          onRetry={() => void refetch()}
        />

        {data && trend ? (
          <>
            <Card className="p-5">
              <View className="flex-row items-center gap-3">
                <View
                  style={{ backgroundColor: trend.bg }}
                  className="h-[52px] w-[52px] items-center justify-center rounded-field"
                >
                  <Ionicons name={trend.icon} size={24} color={trend.color} />
                </View>

                <View className="min-w-0 flex-1">
                  <Text
                    style={{ color: trend.color }}
                    className={`font-bold text-[17px] ${alignClass}`}
                  >
                    {`${t('trendPrefix')} ${t(trend.labelKey)}`}
                  </Text>
                  <Num className={`mt-1 font-sans text-[12.5px] text-muted ${alignClass}`}>
                    {outlook}
                  </Num>
                </View>
              </View>

              <View className="mt-4 flex-row items-center gap-2 self-start rounded-pill bg-tint px-3.5 py-2">
                <Ionicons name="time-outline" size={13} color="#F0434A" />
                <Text className="font-semibold text-[11.5px] text-brand">
                  {t(BEST_TIME_KEYS[data.bestTimeToBuy])}
                </Text>
              </View>

              <ConfidenceBar value={data.confidence} className="mt-5" />
            </Card>

            <Text className={`mb-2.5 mt-6 font-semibold text-[14px] text-tx ${alignClass}`}>
              {t('analysisSectionTitle')}
            </Text>
            <Card className="px-[18px] py-4">
              <Text className={`font-sans text-[13px] leading-[24px] text-tx ${alignClass}`}>
                {data.analysis}
              </Text>
            </Card>

            <Text className={`mb-2.5 mt-6 font-semibold text-[14px] text-tx ${alignClass}`}>
              {t('basedOnWhatSectionTitle')}
            </Text>
            <View className="gap-2.5">
              {FACTORS.map((factor) => (
                <Card key={factor.key} className="flex-row gap-3 px-4 py-3.5">
                  <View className="h-[30px] w-[30px] items-center justify-center rounded-[10px] bg-chip">
                    <Ionicons name={factor.icon} size={15} color="#7C808C" />
                  </View>

                  <View className="min-w-0 flex-1">
                    <Text className={`font-semibold text-[12.5px] text-tx ${alignClass}`}>
                      {t(factor.labelKey)}
                    </Text>
                    <Text
                      className={`mt-1 font-sans text-[11.5px] leading-[21px] text-muted ${alignClass}`}
                    >
                      {data.factors[factor.key]}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>

            {/* التنبؤ ما بيلمس سجل الأسعار عنا إطلاقًا — منقولها صريحة عشان
                المستخدم ما يفهم إنه الرقم مبني على مراقباته */}
            <Text className="mt-5 text-center font-sans text-[10.5px] leading-[19px] text-faint">
              {t('estimateDisclaimer')}
            </Text>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}