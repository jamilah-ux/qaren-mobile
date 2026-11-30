# Qaren Electronics — Mobile App | قارن للإلكترونيات

An AI-powered mobile application for comparing electronics prices across Saudi retailers in SAR, tracking price drops, receiving alerts, and getting buy/wait recommendations and price forecasts in both Arabic and English.

تطبيق ذكي لمقارنة أسعار الأجهزة الإلكترونية في المتاجر السعودية بالريال، وتتبع انخفاض الأسعار، والحصول على توصيات وتوقعات سعرية بالذكاء الاصطناعي باللغتين العربية والإنجليزية.

## Key Features | المميزات الرئيسية
- **Instant Price Comparison | مقارنة الأسعار الفورية:** Search electronics and view offers across Saudi stores sorted by price via SerpAPI.
- **Watchlist & Price Alerts | قائمة المراقبة والتنبيهات:** Track products and receive notifications on price drops.
- **AI Buy/Wait Advisor | مستشار الشراء الذكي:** Purchase recommendations powered by Google Gemini.
- **Price Forecasting | توقع حركة السعر:** Predict price trends and expected percentage changes over time.
- **Bilingual Support | دعم ثنائي اللغة:** Full Arabic (RTL) and English (LTR) interface support.

## Tech Stack | التقنيات المستخدمة
- **Mobile:** React Native, Expo (SDK 57), Expo Router, TypeScript, NativeWind
- **State & Networking:** TanStack React Query, Axios
- **Authentication:** Clerk
- **Backend Repository:** [qaren-backend](https://github.com/jamilah-ux/qaren-backend)

## Local Setup | طريقة التشغيل المحلي
1. **تثبيت الحزم (Install dependencies):**
   ```bash
   npm install