import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip } from '@/components/ui/Chip';
import { Num } from '@/components/ui/Num';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { QueryState } from '@/components/ui/QueryState';
import { useTabBarInset } from '@/components/ui/TabBar';
import { useToast } from '@/components/ui/Toast';
import { useDeleteWatch, useWatches } from '@/hooks/useWatches';
import { countLabel, formatNumber, formatSar, relativeTime } from '@/lib/format';
import { useLanguage, type TranslationKey } from '@/lib/LanguageContext';
import { deriveWatch } from '@/lib/watchDerive';

type Filter = 'all' | 'active' | 'hit';

const FILTERS: { key: Filter; labelKey: TranslationKey }[] = [
  { key: 'all', labelKey: 'allLabel' },
  { key: 'active', labelKey: 'filterActiveLabel' },
  { key: 'hit', labelKey: 'filterHitLabel' },
];

export default function WatchlistScreen() {
  const router = useRouter();
  const { isEnglish, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();
  const toast = useToast();

  const [filter, setFilter] = useState<Filter>('all');
  const { data: watches, isPending, error, refetch } = useWatches();
  const deleteWatch = useDeleteWatch();

  const rows = useMemo(() => {
    const list = watches ?? [];
    return list
      .map((watch) => ({ watch, derived: deriveWatch(watch) }))
      .filter(({ watch, derived }) => {
        if (filter === 'active') return watch.isActive && !derived.hitTarget;
        if (filter === 'hit') return derived.hitTarget;
        return true;
      });
  }, [watches, filter]);

  const activeCount = watches?.filter((watch) => watch.isActive).length ?? 0;
  const alignClass = isEnglish ? 'text-left' : 'text-right';

  const activeSummary =
    activeCount > 0
      ? isEnglish
        ? `${activeCount} ${
            activeCount === 1 ? t('watchUnisex') : t('watchPlural')
          } ${t('activeWatchSuffix')}`
        : `${countLabel(
            activeCount,
            t('watchSingular'),
            t('watchDual'),
            t('watchPlural'),
            t('watchUnisex'),
          )} ${t('activeWatchSuffix')}`
      : t('noWatchesLabel');

  const onDelete = (watchId: string) => {
    deleteWatch.mutate(watchId, {
      onSuccess: () => toast.show(t('watchDeletedToast')),
    });
  };

  return (
    <ScrollView
      style={{ paddingTop: insets.top }}
      className="flex-1 bg-bg"
      contentContainerStyle={{ paddingBottom: tabBarInset }}
    >
      <View className="flex-row items-end justify-between px-6 pb-4 pt-2">
        <View>
          <Text className={`font-bold text-[21px] text-tx ${alignClass}`}>
            {t('watchlistTitle')}
          </Text>
          <Text className={`mt-1 font-sans text-[12px] text-muted ${alignClass}`}>
            {activeSummary}
          </Text>
        </View>

        <Pressable
          onPress={() => router.push('/search')}
          accessibilityRole="button"
          accessibilityLabel={t('addWatchAccessibility')}
          className="h-9 w-9 items-center justify-center rounded-field bg-brand"
        >
          <Ionicons name="add" size={22} color="#FFFFFF" />
        </Pressable>
      </View>

      {watches && watches.length > 0 ? (
        <View className="flex-row gap-2 px-6 pb-4">
          {FILTERS.map((item) => (
            <Chip
              key={item.key}
              label={t(item.labelKey)}
              selected={filter === item.key}
              onPress={() => setFilter(item.key)}
            />
          ))}
        </View>
      ) : null}

      <View className="px-6">
        <QueryState
          isLoading={isPending}
          error={error}
          isEmpty={!isPending && !error && rows.length === 0}
          emptyTitle={
            watches?.length
              ? t('noWatchesInCategoryTitle')
              : t('noWatchesAtAllTitle')
          }
          emptyBody={
            watches?.length
              ? t('tryAnotherCategoryBody')
              : t('emptyWatchlistBody')
          }
          emptyIcon="eye-outline"
          emptyAction={
            watches?.length
              ? undefined
              : { label: t('startSearchButton'), onPress: () => router.push('/search') }
          }
          onRetry={() => void refetch()}
        />
      </View>

      <View className="gap-3 px-6">
        {rows.map(({ watch, derived }) => {
          const checkedAt = relativeTime(watch.lastCheckedAt);

          return (
            <Pressable
              key={watch._id}
              onPress={() =>
                router.push({ pathname: '/history', params: { watchId: watch._id } })
              }
              accessibilityRole="button"
              accessibilityLabel={`${t('priceHistoryOfPrefix')} ${watch.productName}`}
              style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
              className="rounded-panel border border-line bg-card p-3.5"
            >
              <View className="flex-row gap-3">
                <ProductThumb uri={watch.productImage} size={60} />

                <View className="min-w-0 flex-1">
                  <View className="mb-1 flex-row items-center gap-2">
                    <Text
                      className={`overflow-hidden rounded-pill px-2 py-0.5 font-semibold text-[9.5px] ${
                        derived.hitTarget ? 'bg-ok-bg text-ok' : 'bg-tint text-brand'
                      }`}
                    >
                      {derived.hitTarget ? t('targetReachedBadge') : t('activeBadge')}
                    </Text>
                    <Text className="font-sans text-[10.5px] text-faint">
                      {checkedAt
                        ? `${t('lastCheckedPrefix')} ${checkedAt}`
                        : t('notCheckedYetLabel')}
                    </Text>
                  </View>

                  <Num
                    numberOfLines={2}
                    className={`font-semibold text-[13px] leading-[19px] text-tx ${alignClass}`}
                  >
                    {watch.productName}
                  </Num>
                  <Text className={`mt-1 font-sans text-[11px] text-muted ${alignClass}`}>
                    {`${t('cheapestAtPrefix')} ${watch.store}`}
                  </Text>
                </View>

                <Pressable
                  onPress={() => onDelete(watch._id)}
                  disabled={deleteWatch.isPending}
                  accessibilityRole="button"
                  accessibilityLabel={t('deleteWatchAccessibility')}
                  hitSlop={6}
                  className="h-7 w-7 items-center justify-center rounded-[9px] bg-chip"
                >
                  <Ionicons name="close" size={15} color="#7C808C" />
                </Pressable>
              </View>

              <View className="mt-3.5 flex-row gap-4 border-t border-line pt-3.5">
                <View className="flex-1">
                  <Text className={`font-sans text-[10.5px] text-faint ${alignClass}`}>
                    {t('priceNowLabel')}
                  </Text>
                  <Num className={`mt-0.5 font-bold text-[14px] text-tx ${alignClass}`}>
                    {formatSar(derived.currentPrice)}
                  </Num>
                  {!derived.hasReading ? (
                    <Text className={`mt-0.5 font-sans text-[10px] text-faint ${alignClass}`}>
                      {t('addedPriceNotCheckedYet')}
                    </Text>
                  ) : null}
                </View>

                <View className="flex-1">
                  <Text className={`font-sans text-[10.5px] text-faint ${alignClass}`}>
                    {t('yourTargetShortLabel')}
                  </Text>
                  <Num className={`mt-0.5 font-bold text-[14px] text-brand ${alignClass}`}>
                    {formatSar(watch.targetPrice)}
                  </Num>
                </View>
              </View>

              <View className="mt-3 h-[5px] overflow-hidden rounded-[3px] bg-chip">
                <View
                  style={{ width: `${Math.round(derived.progress * 100)}%` }}
                  className={`h-full rounded-[3px] ${
                    derived.hitTarget ? 'bg-ok' : 'bg-brand'
                  }`}
                />
              </View>

              <Text className={`mt-1.5 font-sans text-[10.5px] text-faint ${alignClass}`}>
                {derived.hitTarget
                  ? t('reachedTargetSentNotification')
                  : isEnglish
                  ? `${t('remainingPrefix')} ${formatNumber(derived.remaining)} ${t('toYourTargetSuffix')}`
                  : `${t('remainingPrefix')} ${formatNumber(derived.remaining)} ${t('toYourTargetSuffix')}`}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}