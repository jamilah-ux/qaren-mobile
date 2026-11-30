import { useLocalSearchParams } from 'expo-router';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui/Card';
import { Num } from '@/components/ui/Num';
import { PriceChart } from '@/components/ui/PriceChart';
import { QueryState } from '@/components/ui/QueryState';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useWatchHistory } from '@/hooks/useHistory';
import { useWatches } from '@/hooks/useWatches';
import { countLabel, formatSar, relativeTime } from '@/lib/format';
import { useLanguage } from '@/lib/LanguageContext';

function Stat({
  label,
  value,
  accent,
  alignClass,
}: {
  label: string;
  value: string;
  accent?: string;
  alignClass: string;
}) {
  return (
    <View className="flex-1">
      <Text className={`font-sans text-[10.5px] text-faint ${alignClass}`}>{label}</Text>
      <Num
        style={accent ? { color: accent } : undefined}
        className={`mt-0.5 font-bold text-[14px] ${accent ? '' : 'text-tx'} ${alignClass}`}
      >
        {value}
      </Num>
    </View>
  );
}

export default function HistoryScreen() {
  const { isEnglish, t } = useLanguage();
  // ⚠️ المعرّف هون هو **watchId** مش معرّف منتج — الـ endpoint مربوط بالمراقبة
  const { watchId } = useLocalSearchParams<{ watchId?: string }>();

  // الاسم والهدف موجودين بكاش قائمة المراقبة أصلاً، فما منمرّرهن بالمسار
  const { data: watches } = useWatches();
  const watch = watches?.find((item) => item._id === watchId) ?? null;

  const { data, isPending, isFetching, error, refetch } = useWatchHistory(
    watchId ?? null,
  );

  const points = data?.dataPoints ?? [];
  const stats = data?.stats ?? null;
  const checkedAt = relativeTime(watch?.lastCheckedAt ?? null);
  const alignClass = isEnglish ? 'text-left' : 'text-right';

  const readingsSummary = isEnglish
    ? `${points.length} ${points.length === 1 ? t('readingUnisex') : t('readingPlural')}`
    : countLabel(
        points.length,
        t('readingSingular'),
        t('readingDual'),
        t('readingPlural'),
        t('readingUnisex'),
      );

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <ScreenHeader
        title={t('priceHistoryTitle')}
        subtitle={watch?.productName ?? t('last30Days')}
        className="pb-4 pt-1"
      />

      <ScrollView
        contentContainerClassName="px-6 pb-10"
        // طريقة يدوية تجيب أول قراءة فور ما ينتهي الفحص، بدل انتظار انتهاء
        // صلاحية الكاش
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isPending}
            onRefresh={() => void refetch()}
            tintColor="#F0434A"
            colors={['#F0434A']}
          />
        }
      >
        <QueryState
          isLoading={isPending}
          error={error}
          onRetry={() => void refetch()}
          // مراقبة جديدة بلا قراءات وضع طبيعي تمامًا مش عطل: الكرون بيسجّل
          // قراءة وحدة كل ليلة 12:00، فأول نقطة بتوصل بعد أول فحص
          isEmpty={!isPending && !error && points.length === 0}
          emptyTitle={t('noCheckYetTitle')}
          emptyBody={t('noCheckYetBody')}
          emptyIcon="stats-chart-outline"
        />

        {points.length > 0 ? (
          <>
            <Card className="px-4 pb-4 pt-3">
              <PriceChart points={points} />
            </Card>

            {stats ? (
              <Card className="mt-3 flex-row gap-4 px-[18px] py-4">
                <Stat
                  label={t('lowestPrice')}
                  value={formatSar(stats.min)}
                  accent="#1BA672"
                  alignClass={alignClass}
                />
                <View className="w-px bg-line" />
                <Stat
                  label={t('highestPrice')}
                  value={formatSar(stats.max)}
                  alignClass={alignClass}
                />
                <View className="w-px bg-line" />
                <Stat
                  label={t('averagePrice')}
                  value={formatSar(stats.avg)}
                  alignClass={alignClass}
                />
              </Card>
            ) : null}

            {watch ? (
              <Card className="mt-3 flex-row items-center justify-between px-[18px] py-4">
                <Text className="font-sans text-[12.5px] text-muted">
                  {t('yourTargetPrice')}
                </Text>
                <Num className="font-bold text-[14px] text-brand">
                  {formatSar(watch.targetPrice)}
                </Num>
              </Card>
            ) : null}

            <Text className="mt-4 text-center font-sans text-[11px] text-faint">
              {`${readingsSummary}${
                checkedAt ? ` · ${t('lastCheckedPrefix')} ${checkedAt}` : ''
              }`}
            </Text>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}