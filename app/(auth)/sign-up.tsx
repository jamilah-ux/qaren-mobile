import { useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { clerkErrorMessage } from "@/lib/clerkError";
import { useLanguage } from "@/lib/LanguageContext";

export default function SignUpScreen() {
  // واجهة الإشارات تبع @clerk/expo 4.x — `signUp.password()` بتعمل المحاولة
  // وبتحط كلمة السر بنداء واحد، والنداءات بترجّع `{ error }` بدل ما ترمي
  const { signUp } = useSignUp();
  const { isEnglish, toggleLanguage, t } = useLanguage();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    if (!signUp || busy) return;

    setError(null);
    setBusy(true);
    try {
      const created = await signUp.password({
        emailAddress: email.trim(),
        password,
      });
      if (created.error) {
        setError(clerkErrorMessage(created.error));
        return;
      }

      const sent = await signUp.verifications.sendEmailCode();
      if (sent.error) {
        setError(clerkErrorMessage(sent.error));
        return;
      }

      // محاولة التسجيل محفوظة بعميل Clerk نفسه، فشاشة التحقق بتكمّلها
      // بدون ما نمرّر إشي بالمسار
      router.push("/verify");
    } catch (err) {
      setError(clerkErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const canSubmit = email.trim().length > 0 && password.length >= 8;
  const alignClass = isEnglish ? "text-left" : "text-right";

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow px-[30px] pb-8 pt-5"
          keyboardShouldPersistTaps="handled"
        >
          <View className="mb-4 flex-row items-center justify-between">
            <Logo />
            <Pressable
              onPress={() => void toggleLanguage()}
              className="rounded-full border border-brand/30 bg-tint px-3 py-1.5"
            >
              <Text className="font-semibold text-[12px] text-brand">
                {isEnglish ? "عربي" : "EN"}
              </Text>
            </Pressable>
          </View>

          <Text
            className={`mb-2 font-bold text-[25px] leading-[36px] text-tx ${alignClass}`}
          >
            {t("createYourAccountTitle")}
          </Text>
          <Text
            className={`mb-7 font-sans text-[13.5px] leading-[24px] text-muted ${alignClass}`}
          >
            {t("signUpSubtitle")}
          </Text>

          <Input
            label={t("emailLabel")}
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            ltr
            className="mb-[18px]"
          />

          <Input
            label={t("passwordLabel")}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            ltr
            error={
              password.length > 0 && password.length < 8
                ? t("passwordMinLengthError")
                : null
            }
            className="mb-6"
          />

          {error ? (
            <View className="mb-4 rounded-field border border-brand/30 bg-tint px-4 py-3">
              <Text
                className={`font-medium text-[12.5px] leading-[21px] text-brand ${alignClass}`}
              >
                {error}
              </Text>
            </View>
          ) : null}

          <Button
            label={t("continueButton")}
            onPress={onSubmit}
            loading={busy}
            disabled={!canSubmit || !signUp}
          />

          <View className="mt-7 flex-row items-center justify-center gap-1.5">
            <Text className="font-sans text-[12.5px] text-muted">
              {t("alreadyHaveAccount")}
            </Text>
            <Link
              href="/sign-in"
              className="font-semibold text-[12.5px] text-brand"
            >
              {t("signInLink")}
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}