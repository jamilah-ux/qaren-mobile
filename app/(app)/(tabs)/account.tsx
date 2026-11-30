import { useAuth } from '@clerk/expo';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Num } from '@/components/ui/Num';
import { useTabBarInset } from '@/components/ui/TabBar';
import { displayCityNameByLang } from '@/constants/saudiCities';
import { useMe, useUpdatePreferences } from '@/hooks/useUser';
import { useLanguage, type AppLanguage } from '@/lib/LanguageContext';
import { clearSelectedProducts } from '@/lib/selectedProduct';

function Row({
  label,
  value,
  alignClass,
}: {
  label: string;
  value: string;
  alignClass: string;
}) {
  return (
    <View className="flex-row items-center justify-between border-b border-line px-4 py-3.5">
      <Text className={`font-sans text-[12.5px] text-muted ${alignClass}`}>
        {label}
      </Text>
      <Num className="font-medium text-[12.5px] text-tx">{value}</Num>
    </View>
  );
}

/**
 * شاشة الحساب: بيانات الحساب، اختيار المدينة، اختيار اللغة (عربي / English)،
 * مفتاح الإشعارات، وتسجيل الخروج.
 */
export default function AccountScreen() {
  const { lang, isEnglish, setLanguage, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();
  const router = useRouter();
  const { signOut } = useAuth();
  const { data: user } = useMe();
  const updatePreferences = useUpdatePreferences();

  // المخزّن إنجليزي (لأن السيرفر بيترجمه لموقع SerpAPI)، والمعروض يتبدّل حسب اللغة
  const city = displayCityNameByLang(user?.location.city ?? null, isEnglish) ?? '—';
  const alignClass = isEnglish ? 'text-left' : 'text-right';

  const handleSelectLanguage = (nextLang: AppLanguage) => {
    if (nextLang !== lang) {
      void setLanguage(nextLang);
    }
  };

  const onSignOut = async () => {
    clearSelectedProducts();
    await signOut();
  };

  return (
    <ScrollView
      style={{ paddingTop: insets.top }}
      className="flex-1 bg-bg"
      contentContainerStyle={{
        paddingHorizontal: 24,
        paddingTop: 8,
        paddingBottom: tabBarInset,
      }}
    >
      <Text className={`mb-5 font-bold text-[21px] text-tx ${alignClass}`}>
        {t('accountTitle')}
      </Text>

      <Card className="mb-4 overflow-hidden">
        <Row
          label={t('emailLabel')}
          value={user?.email ?? '—'}
          alignClass={alignClass}
        />

        <Pressable
          onPress={() =>
            router.push({ pathname: '/location', params: { mode: 'change' } })
          }
          accessibilityRole="button"
          style={({ pressed }) => (pressed ? { opacity: 0.6 } : null)}
          className="flex-row items-center justify-between border-b border-line px-4 py-3.5"
        >
          <Text className={`font-sans text-[12.5px] text-muted ${alignClass}`}>
            {t('cityLabel')}
          </Text>
          <View className="flex-row items-center gap-2">
            <Text className="font-medium text-[12.5px] text-tx">{city}</Text>
            <Ionicons
              name={isEnglish ? 'chevron-forward' : 'chevron-back'}
              size={14}
              color="#9A9DA8"
            />
          </View>
        </Pressable>

        {/* خيار اللغة: عربي أو English */}
        <View className="flex-row items-center justify-between border-b border-line px-4 py-3.5">
          <Text className={`font-sans text-[12.5px] text-muted ${alignClass}`}>
            {isEnglish ? 'Language' : 'اللغة'}
          </Text>
          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={() => handleSelectLanguage('ar')}
              accessibilityRole="button"
              className={`rounded-full border px-3 py-1 ${
                lang === 'ar'
                  ? 'border-brand bg-brand'
                  : 'border-line bg-card'
              }`}
            >
              <Text
                className={`font-semibold text-[11.5px] ${
                  lang === 'ar' ? 'text-white' : 'text-tx'
                }`}
              >
                عربي
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleSelectLanguage('en')}
              accessibilityRole="button"
              className={`rounded-full border px-3 py-1 ${
                lang === 'en'
                  ? 'border-brand bg-brand'
                  : 'border-line bg-card'
              }`}
            >
              <Text
                className={`font-semibold text-[11.5px] ${
                  lang === 'en' ? 'text-white' : 'text-tx'
                }`}
              >
                English
              </Text>
            </Pressable>
          </View>
        </View>

        <View className="flex-row items-center justify-between px-4 py-3.5">
          <View className={`flex-1 ${isEnglish ? 'pr-3' : 'pl-3'}`}>
            <Text className={`font-sans text-[12.5px] text-tx ${alignClass}`}>
              {t('priceDropNotificationsTitle')}
            </Text>
            <Text className={`mt-0.5 font-sans text-[10.5px] text-muted ${alignClass}`}>
              {t('appliesToAllWatchesSubtitle')}
            </Text>
          </View>
          <Switch
            value={user?.preferences.pushNotificationsEnabled ?? true}
            onValueChange={(next) =>
              updatePreferences.mutate({ pushNotificationsEnabled: next })
            }
            trackColor={{ false: '#DEDEE4', true: '#F0434A' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </Card>

      <Button label={t('signOut')} onPress={() => void onSignOut()} variant="secondary" />
    </ScrollView>
  );
}