export const translations = {
  ar: {
    // app/(app)/_layout.tsx
    preparingAccount: 'عم نجهّز حسابك…',
    waitingForServer:
      'حسابك انعمل، وعم ننتظر يوصل للخادم. ثواني وبنخلص.',
    signOut: 'تسجيل الخروج',

    // app/(auth)/sign-in.tsx
    extraVerificationNotSupported:
      'حسابك بدو خطوة تحقق إضافية مش مدعومة حاليًا.',
    welcomeBack: 'أهلاً فيك مرة تانية',
    signInSubtitle: 'سجّل دخولك لتتابع أسعار أجهزتك وقائمة المراقبة.',
    emailLabel: 'البريد الإلكتروني',
    passwordLabel: 'كلمة السر',
    signInButton: 'تسجيل الدخول',
    noAccountYet: 'ما عندك حساب؟',
    createAccountLink: 'أنشئ حساب',

    // app/(auth)/sign-up.tsx
    createYourAccountTitle: 'أنشئ حسابك',
    signUpSubtitle:
      'حساب واحد يكفي لمتابعة أسعار كل أجهزتك ومراقبتها يوميًا.',
    passwordMinLengthError: 'لازم 8 محارف على الأقل.',
    continueButton: 'تابع',
    alreadyHaveAccount: 'عندك حساب؟',
    signInLink: 'سجّل دخولك',

    // app/(auth)/verify.tsx
    verificationNotCompleteError: 'ما اكتمل التحقق. جرّب كود جديد.',
    newCodeSentNotice: 'بعتنالك كود جديد.',
    verifyEmailTitle: 'أكّد بريدك',
    verifyCodeSentPart1: 'بعتنا كود من',
    verifyCodeSentDigits: 'أرقام',
    verifyCodeSentOnPrefix: 'على',
    verifyCodeSentPart2: 'اكتبو هون لتفعيل حسابك.',
    verificationCodeLabel: 'كود التحقق',
    activateAccountButton: 'فعّل حسابي',
    resendCodeButton: 'ابعت الكود مرة تانية',
    changeEmailButton: 'غيّر البريد',

    // constants/catalog.ts
    categoryPhonesLabel: 'جوالات',
    categoryLaptopsLabel: 'لابتوبات',
    categoryHeadphonesLabel: 'سماعات',
    categoryWatchesLabel: 'ساعات',
    categoryTabletsLabel: 'تابلت',
    sortCheapestLabel: 'الأرخص أولاً',
    sortRatingLabel: 'الأعلى تقييمًا',

    // components/ui/ConfidenceBar.tsx
    analysisConfidenceLabel: 'ثقة التحليل',

    // components/ui/PriceChart.tsx
    singleReadingCurveHint:
      'قراءة وحدة لحد الآن — المنحنى بيبان بعد فحص تاني',

    // components/ui/QueryState.tsx
    defaultEmptyTitle: 'ما لقينا نتائج',
    networkErrorTitle: 'ما في اتصال',
    locationRequiredTitle: 'الموقع مطلوب قبل البحث',
    locationRequiredBody:
      'الأسعار مرتبطة بمنطقتك، فلازم نعرف موقعك أول شي.',
    rateLimitedTitle: 'هدّي شوي',
    rateLimitedBody:
      'وصلت للحد الأقصى من الطلبات. جرّب بعد دقيقة.',
    tokenExpiredTitle: 'المرجع للمنتج ما عاد صالح',
    tokenExpiredBody:
      'مراجع SerpAPI بتنتهي بعد فترة. ارجع للبحث وافتح المنتج من جديد.',
    duplicateWatchTitle: 'هالجهاز مراقَب أصلاً',
    duplicateWatchBody:
      'بتلاقيه بقائمة المراقبة. احذف المراقبة القديمة إذا بدك تغيّر السعر المستهدف.',
    userNotFoundTitle: 'ما لقينا حسابك على الخادم',
    userNotFoundBody:
      'الحساب انعمل عند Clerk بس ما وصل للخادم. تأكد إنه الـ webhook مسجّل وشغّال.',
    upstreamErrorTitle: 'مزوّد البيانات ما استجاب',
    upstreamErrorBody: 'المشكلة مش عندك. جرّب بعد شوي.',
    genericErrorTitle: 'صار خطأ',
    setLocationButton: 'حدّد موقعي',
    retryButton: 'حاول مرة تانية',

    // components/ui/ScreenHeader.tsx
    backAccessibility: 'رجوع',

    // watch-add.tsx
    productNotFoundTitle: 'ما لقينا المنتج',
    productNotFoundBody: 'ارجع للبحث وافتح المنتج من جديد.',
    backToSearch: 'ارجع للبحث',
    watchStartedToast: 'بدأت المراقبة — منفحص كل ليلة 12:00',
    targetPriceTitle: 'سعرك المستهدف',
    currentPricePrefix: 'السعر الحالي',
    notifyWhenPriceDropsTo: 'نبّهني لما ينزل السعر لـ',
    currencySar: 'ر.س',
    belowCurrentPriceBy: 'أقل من السعر الحالي بـ',
    targetAboveCurrentHint: 'هدفك أعلى من السعر الحالي — بيتحقق من أول فحص',
    pushNotificationTitle: 'إشعار على الجوال',
    pushNotificationSubtitle: 'إعداد عام لكل المراقبات',
    watchDurationLabel: 'مدة المراقبة',
    watchDurationValue: '30 يوم (تلقائي)',
    watchScheduleNote:
      'الفحص يصير كل يوم منتصف الليل. أول ما يتحقق هدفك يوصلك إشعار وتنتهي المراقبة تلقائياً.',
    startWatchingButton: 'ابدأ المراقبة',

    // history.tsx
    priceHistoryTitle: 'سجل الأسعار',
    last30Days: 'آخر 30 يوم',
    noCheckYetTitle: 'لسا ما صار فحص',
    noCheckYetBody:
      'منسجّل سعر واحد كل ليلة الساعة 12:00. أول قراءة بتظهر هون بعد فحص الليلة.',
    lowestPrice: 'أقل سعر',
    highestPrice: 'أعلى سعر',
    averagePrice: 'المتوسط',
    yourTargetPrice: 'سعرك المستهدف',
    readingSingular: 'قراءة وحدة',
    readingDual: 'قراءتين',
    readingPlural: 'قراءات',
    readingUnisex: 'قراءة',
    lastCheckedPrefix: 'آخر فحص',

    // filters.tsx
    filtersTitle: 'الفلاتر',
    resetLabel: 'إعادة تعيين',
    categoryLabel: 'الفئة',
    allLabel: 'الكل',
    brandLabel: 'الماركة',
    priceRangeLabel: 'نطاق السعر (ر.س)',
    fromLabel: 'من',
    toLabel: 'إلى',
    filtersServerNote:
      'الفلاتر تنمرّر مباشرة لمحرك البحث، مش فلترة محلية — فالنتائج تطلع أدق.',
    cancelButton: 'إلغاء',
    applyFiltersButton: 'تطبيق الفلاتر',

    // product.tsx
    cheapestAtPrefix: 'أرخص عند',
    buyOrWaitTitle: 'اشتري أو استنّى؟',
    buyOrWaitHint: 'حكم سريع على سعر اليوم',
    predictPriceTitle: 'توقّع السعر',
    predictPriceHint: 'لوين رايح خلال الأسابيع الجاية',
    storeOffersTitle: 'العروض من المتاجر',
    specsTitle: 'المواصفات',
    addToWatchlistButton: 'أضف للمراقبة',
    visitStoreButton: 'زيارة المتجر',

    // recommend.tsx
    analyzingPriceMessage: 'عم نحلّل السعر…',
    analyzingPriceHint: 'منقارن سعر اليوم بدورة خصومات هالفئة وعمر الموديل.',
    buyNowLabel: 'اشترِ الآن',
    waitLabel: 'استنّى',
    basedOnHistoryNote: 'التوصية مبنية على سجل الأسعار المسجّل عنا لهالمنتج.',
    noHistoryAnalysisNote:
      'ما في سجل أسعار محفوظ لهالمنتج، فالتحليل مبني على دورة حياة الموديل وخصومات فئته.',
    watchPriceAndNotifyButton: 'راقب السعر وخلّينا نخبرك',

    // results.tsx
    offersFromPrefix: 'عرض من',
    storesWord: 'متاجر',
    priceComparisonTitle: 'مقارنة الأسعار',
    tryShorterNameOrRemoveFilters: 'جرّب اسم أقصر أو شيل بعض الفلاتر.',
    editFiltersButton: 'عدّل الفلاتر',
    priceDiffBetweenCheapestAndMostExpensive:
      'فرق السعر بين الأرخص والأغلى',
    cheapestOfferAtPrefix: 'أرخص عرض عند',
    mostExpensiveAtPrefix: 'أغلى عند',
    cheapestBadge: 'الأرخص',
    cheapestOfferLabel: 'أرخص عرض',
    noIdNotOpenable: 'ما في معرّف لهالعرض — ما بينفتح',

    // search.tsx
    searchPlaceholder: 'اسم الجهاز أو الماركة',
    recentSearchesTitle: 'بحثاتك الأخيرة',
    browseByCategoryTitle: 'تصفّح بالفئة',
    searchAndCompareButton: 'ابحث وقارن الأسعار',

    // location.tsx
    whereAreYouTitle: 'وين موقعك؟',
    locationMandatorySubtitle:
      'الأسعار والمتاجر المتوفرة تختلف حسب المنطقة، فاختيار مدينتك إلزامي قبل أول بحث.',
    searchCityPlaceholder: 'دوّر على مدينتك',
    cityNotFoundTitle: 'ما لقينا هالمدينة',
    saudiCitiesCoverageNote:
      'منغطّي أكبر مدن السعودية حاليًا. جرّب أقرب مدينة كبيرة إلك.',
    saveCityButton: 'احفظ المدينة',
    confirmLocationAndContinueButton: 'تأكيد الموقع والمتابعة',

    // predict.tsx
    predictingTrendMessage: 'عم نتوقّع اتجاه السعر…',
    predictingTrendHint:
      'منوزن سعره بالسوق وعمر الموديل والخصومات وموسم العروض.',
    trendFallingLabel: 'نازل',
    trendRisingLabel: 'طالع',
    trendStableLabel: 'ثابت',
    bestTimeNow: 'الوقت مناسب للشراء',
    bestTimeSoon: 'الأفضل تنتظر شوي',
    bestTimeWait: 'الأفضل تستنّى',
    factorPriceHistory: 'سعره بالسوق',
    factorProductLifecycle: 'عمر الموديل',
    factorCurrentDiscounts: 'الخصومات الحالية',
    factorMarketBehavior: 'سلوك السوق',
    weekSingular: 'أسبوع',
    weekDual: 'أسبوعين',
    weekPlural: 'أسابيع',
    weekUnisex: 'أسبوع',
    priceExpectedStableDuring: 'السعر متوقّع يثبت خلال',
    expectedPrefix: 'متوقّع',
    expectedDropVerb: 'ينزل',
    expectedRiseVerb: 'يطلع',
    duringPrefix: 'خلال',
    trendPrefix: 'الاتجاه',
    analysisSectionTitle: 'التحليل',
    basedOnWhatSectionTitle: 'على شو مبني التوقّع',
    estimateDisclaimer:
      'توقّع اجتهادي مبني على تحليل السوق، مش على قراءات مسجّلة عنا.',

    // watchlist.tsx
    watchDeletedToast: 'تم حذف المراقبة',
    watchlistTitle: 'قائمة المراقبة',
    watchSingular: 'مراقبة وحدة',
    watchDual: 'مراقبتين',
    watchPlural: 'مراقبات',
    watchUnisex: 'مراقبة',
    activeWatchSuffix: 'نشطة · الفحص كل ليلة 12:00',
    noWatchesLabel: 'ما في مراقبات',
    filterActiveLabel: 'نشطة',
    filterHitLabel: 'تحقق الهدف',
    noWatchesInCategoryTitle: 'ما في مراقبات بهالتصنيف',
    noWatchesAtAllTitle: 'ما في مراقبات لحد الآن',
    tryAnotherCategoryBody: 'جرّب تصنيف تاني.',
    emptyWatchlistBody:
      'دوّر على جهاز، افتح تفاصيله، وحدّد السعر اللي بدك نراقبه لك.',
    startSearchButton: 'ابدأ البحث',
    addWatchAccessibility: 'أضف مراقبة',
    priceHistoryOfPrefix: 'سجل أسعار',
    deleteWatchAccessibility: 'احذف المراقبة',
    targetReachedBadge: 'تحقق الهدف',
    activeBadge: 'نشطة',
    notCheckedYetLabel: 'لسا ما صار فحص',
    priceNowLabel: 'السعر الآن',
    addedPriceNotCheckedYet: 'سعر الإضافة — لسا ما صار فحص',
    yourTargetShortLabel: 'هدفك',
    reachedTargetSentNotification: 'وصل لهدفك — تم إرسال الإشعار',
    remainingPrefix: 'باقي',
    toYourTargetSuffix: 'ر.س لحد هدفك',

    // notifications.tsx
    notificationsTitle: 'الإشعارات',
    alertSingular: 'تنبيه واحد',
    alertDual: 'تنبيهين',
    alertPlural: 'تنبيهات',
    alertUnisex: 'تنبيه',
    priceDropAlertsSuffix: 'تنبيهات نزول السعر',
    noAlertsTitle: 'ما في تنبيهات لحد الآن',
    noAlertsBody:
      'أول ما ينزل سعر منتج بتراقبه لهدفك، بيوصلك تنبيه وبينحفظ هون.',
    viewWatchlistButton: 'شوف قائمة المراقبة',
    priceDropAlertAccessibilityPrefix: 'تنبيه نزول سعر',
    newBadge: 'جديد',
    droppedAtPrefix: 'نزل عند',
    droppedToLabel: 'نزل لـ',
    yourTargetWasLabel: 'هدفك كان',
    watchDeletedHistoryOnly: 'انحذفت المراقبة — السجل بس',

    // index.tsx
    currentLocationLabel: 'موقعك الحالي',
    notificationsAccessibility: 'الإشعارات',
    homeSearchPlaceholder: 'دوّر على جهاز… iPhone، لابتوب، سماعات',
    activeWatchesCardTitle: 'مراقباتك النشطة',
    viewAllLabel: 'الكل',
    monitoredDeviceLabel: 'جهاز مراقَب',
    sarDroppedLabel: 'ر.س نزلت',
    alertsThisMonthLabel: 'تنبيه هذا الشهر',
    categoriesTitle: 'الفئات',

    // account.tsx
    accountTitle: 'حسابي',
    cityLabel: 'المدينة',
    priceDropNotificationsTitle: 'إشعارات نزول السعر',
    appliesToAllWatchesSubtitle: 'بتنطبق على كل المراقبات',

    // (tabs)/_layout.tsx
    tabHomeTitle: 'الرئيسية',
    tabWatchlistTitle: 'المراقبة',
    tabNotificationsTitle: 'الإشعارات',
    tabAccountTitle: 'حسابي',
  },
  en: {
    // app/(app)/_layout.tsx
    preparingAccount: 'Setting up your account…',
    waitingForServer:
      'Your account is ready and syncing with the server. Just a few seconds.',
    signOut: 'Sign Out',

    // app/(auth)/sign-in.tsx
    extraVerificationNotSupported:
      'Your account requires an additional verification step that is not currently supported.',
    welcomeBack: 'Welcome back',
    signInSubtitle: 'Sign in to track your device prices and watchlist.',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    signInButton: 'Sign In',
    noAccountYet: "Don't have an account?",
    createAccountLink: 'Create account',

    // app/(auth)/sign-up.tsx
    createYourAccountTitle: 'Create your account',
    signUpSubtitle:
      'One account to track and monitor all your devices daily.',
    passwordMinLengthError: 'Must be at least 8 characters.',
    continueButton: 'Continue',
    alreadyHaveAccount: 'Already have an account?',
    signInLink: 'Sign in',

    // app/(auth)/verify.tsx
    verificationNotCompleteError:
      'Verification is not complete. Try a new code.',
    newCodeSentNotice: 'We sent you a new code.',
    verifyEmailTitle: 'Verify your email',
    verifyCodeSentPart1: 'We sent a',
    verifyCodeSentDigits: 'digit code',
    verifyCodeSentOnPrefix: 'to',
    verifyCodeSentPart2: 'Enter it here to activate your account.',
    verificationCodeLabel: 'Verification code',
    activateAccountButton: 'Activate account',
    resendCodeButton: 'Resend code',
    changeEmailButton: 'Change email',

    // constants/catalog.ts
    categoryPhonesLabel: 'Phones',
    categoryLaptopsLabel: 'Laptops',
    categoryHeadphonesLabel: 'Headphones',
    categoryWatchesLabel: 'Watches',
    categoryTabletsLabel: 'Tablets',
    sortCheapestLabel: 'Cheapest first',
    sortRatingLabel: 'Highest rated',

    // components/ui/ConfidenceBar.tsx
    analysisConfidenceLabel: 'Analysis confidence',

    // components/ui/PriceChart.tsx
    singleReadingCurveHint:
      'Only one reading so far — the chart will appear after a second check',

    // components/ui/QueryState.tsx
    defaultEmptyTitle: 'No results found',
    networkErrorTitle: 'No connection',
    locationRequiredTitle: 'Location required before searching',
    locationRequiredBody:
      'Prices depend on your area, so we need your location first.',
    rateLimitedTitle: 'Slow down a bit',
    rateLimitedBody:
      'You reached the request limit. Try again in a minute.',
    tokenExpiredTitle: 'Product reference expired',
    tokenExpiredBody:
      'SerpAPI references expire over time. Go back to search and open the product again.',
    duplicateWatchTitle: 'This device is already watched',
    duplicateWatchBody:
      'You can find it in your watchlist. Remove the old watch to change your target price.',
    userNotFoundTitle: 'Account not found on server',
    userNotFoundBody:
      'Your Clerk account was created, but did not reach the server yet. Make sure the webhook is registered and active.',
    upstreamErrorTitle: 'Data provider did not respond',
    upstreamErrorBody: 'The issue is not on your side. Try again shortly.',
    genericErrorTitle: 'Something went wrong',
    setLocationButton: 'Set my location',
    retryButton: 'Try again',

    // components/ui/ScreenHeader.tsx
    backAccessibility: 'Back',

    // watch-add.tsx
    productNotFoundTitle: 'Product not found',
    productNotFoundBody: 'Go back to search and open the product again.',
    backToSearch: 'Back to Search',
    watchStartedToast: 'Watchlist started — checked nightly at 12:00',
    targetPriceTitle: 'Your Target Price',
    currentPricePrefix: 'Current price',
    notifyWhenPriceDropsTo: 'Notify me when price drops to',
    currencySar: 'SAR',
    belowCurrentPriceBy: 'Below current price by',
    targetAboveCurrentHint: 'Your target is above current price — triggers on first check',
    pushNotificationTitle: 'Push Notifications',
    pushNotificationSubtitle: 'Global setting for all watches',
    watchDurationLabel: 'Watch Duration',
    watchDurationValue: '30 days (automatic)',
    watchScheduleNote:
      'Price checks run daily at midnight. Once your target is reached, you get notified and the watch ends automatically.',
    startWatchingButton: 'Start Watching',

    // history.tsx
    priceHistoryTitle: 'Price History',
    last30Days: 'Last 30 days',
    noCheckYetTitle: 'No checks yet',
    noCheckYetBody:
      'We record one price every night at 12:00. The first reading will appear after tonight’s check.',
    lowestPrice: 'Lowest',
    highestPrice: 'Highest',
    averagePrice: 'Average',
    yourTargetPrice: 'Your target price',
    readingSingular: '1 reading',
    readingDual: '2 readings',
    readingPlural: 'readings',
    readingUnisex: 'reading',
    lastCheckedPrefix: 'Last checked',

    // filters.tsx
    filtersTitle: 'Filters',
    resetLabel: 'Reset',
    categoryLabel: 'Category',
    allLabel: 'All',
    brandLabel: 'Brand',
    priceRangeLabel: 'Price Range (SAR)',
    fromLabel: 'From',
    toLabel: 'To',
    filtersServerNote:
      'Filters are sent directly to the search engine rather than filtered locally, giving more accurate results.',
    cancelButton: 'Cancel',
    applyFiltersButton: 'Apply Filters',

    // product.tsx
    cheapestAtPrefix: 'Cheapest at',
    buyOrWaitTitle: 'Buy or Wait?',
    buyOrWaitHint: 'Quick verdict on today’s price',
    predictPriceTitle: 'Price Forecast',
    predictPriceHint: 'Where it’s heading over coming weeks',
    storeOffersTitle: 'Store Offers',
    specsTitle: 'Specifications',
    addToWatchlistButton: 'Add to Watchlist',
    visitStoreButton: 'Visit Store',

    // recommend.tsx
    analyzingPriceMessage: 'Analyzing price…',
    analyzingPriceHint:
      'Comparing today’s price against category discount cycles and model age.',
    buyNowLabel: 'Buy Now',
    waitLabel: 'Wait',
    basedOnHistoryNote:
      'Recommendation is based on our recorded price history for this product.',
    noHistoryAnalysisNote:
      'No saved price history for this product yet; analysis is based on model lifecycle and category discounts.',
    watchPriceAndNotifyButton: 'Watch Price & Notify Me',

    // results.tsx
    offersFromPrefix: 'offers from',
    storesWord: 'stores',
    priceComparisonTitle: 'Price Comparison',
    tryShorterNameOrRemoveFilters:
      'Try a shorter name or remove some filters.',
    editFiltersButton: 'Edit Filters',
    priceDiffBetweenCheapestAndMostExpensive:
      'Price gap between cheapest and highest',
    cheapestOfferAtPrefix: 'Cheapest at',
    mostExpensiveAtPrefix: 'Highest at',
    cheapestBadge: 'Cheapest',
    cheapestOfferLabel: 'Lowest offer',
    noIdNotOpenable: 'No offer ID — cannot be opened',

    // search.tsx
    searchPlaceholder: 'Device name or brand',
    recentSearchesTitle: 'Recent Searches',
    browseByCategoryTitle: 'Browse by Category',
    searchAndCompareButton: 'Search & Compare Prices',

    // location.tsx
    whereAreYouTitle: 'Where are you located?',
    locationMandatorySubtitle:
      'Prices and available stores vary by region, so selecting your city is required before your first search.',
    searchCityPlaceholder: 'Search for your city',
    cityNotFoundTitle: 'City not found',
    saudiCitiesCoverageNote:
      'We currently cover major cities in Saudi Arabia. Try the nearest major city.',
    saveCityButton: 'Save City',
    confirmLocationAndContinueButton: 'Confirm Location & Continue',

    // predict.tsx
    predictingTrendMessage: 'Forecasting price trend…',
    predictingTrendHint:
      'Weighing market price, model age, discounts, and sale seasons.',
    trendFallingLabel: 'Falling',
    trendRisingLabel: 'Rising',
    trendStableLabel: 'Stable',
    bestTimeNow: 'Good time to buy',
    bestTimeSoon: 'Better to wait a bit',
    bestTimeWait: 'Better to wait',
    factorPriceHistory: 'Market price',
    factorProductLifecycle: 'Model age',
    factorCurrentDiscounts: 'Current discounts',
    factorMarketBehavior: 'Market behavior',
    weekSingular: 'week',
    weekDual: '2 weeks',
    weekPlural: 'weeks',
    weekUnisex: 'week',
    priceExpectedStableDuring: 'Price is expected to stay steady over',
    expectedPrefix: 'Expected to',
    expectedDropVerb: 'drop',
    expectedRiseVerb: 'rise',
    duringPrefix: 'over',
    trendPrefix: 'Trend:',
    analysisSectionTitle: 'Analysis',
    basedOnWhatSectionTitle: 'What This Forecast Is Based On',
    estimateDisclaimer:
      'Market-based estimate rather than readings recorded in our history.',

    // watchlist.tsx
    watchDeletedToast: 'Watch removed',
    watchlistTitle: 'Watchlist',
    watchSingular: '1 watch',
    watchDual: '2 watches',
    watchPlural: 'watches',
    watchUnisex: 'watch',
    activeWatchSuffix: 'active · Checked nightly at 12:00',
    noWatchesLabel: 'No watches',
    filterActiveLabel: 'Active',
    filterHitLabel: 'Target Hit',
    noWatchesInCategoryTitle: 'No watches in this category',
    noWatchesAtAllTitle: 'No watches yet',
    tryAnotherCategoryBody: 'Try another filter.',
    emptyWatchlistBody:
      'Search for a device, open its details, and set a target price to watch.',
    startSearchButton: 'Start Search',
    addWatchAccessibility: 'Add watch',
    priceHistoryOfPrefix: 'Price history for',
    deleteWatchAccessibility: 'Delete watch',
    targetReachedBadge: 'Target Hit',
    activeBadge: 'Active',
    notCheckedYetLabel: 'Not checked yet',
    priceNowLabel: 'Current Price',
    addedPriceNotCheckedYet: 'Added price — not checked yet',
    yourTargetShortLabel: 'Your Target',
    reachedTargetSentNotification: 'Target reached — notification sent',
    remainingPrefix: 'SAR',
    toYourTargetSuffix: 'away from your target',

    // notifications.tsx
    notificationsTitle: 'Notifications',
    alertSingular: '1 alert',
    alertDual: '2 alerts',
    alertPlural: 'alerts',
    alertUnisex: 'alert',
    priceDropAlertsSuffix: 'Price drop alerts',
    noAlertsTitle: 'No alerts yet',
    noAlertsBody:
      'As soon as a watched product drops to your target, you’ll get an alert saved here.',
    viewWatchlistButton: 'View Watchlist',
    priceDropAlertAccessibilityPrefix: 'Price drop alert for',
    newBadge: 'New',
    droppedAtPrefix: 'Dropped at',
    droppedToLabel: 'Dropped to',
    yourTargetWasLabel: 'Your target was',
    watchDeletedHistoryOnly: 'Watch deleted — history only',

    // index.tsx
    currentLocationLabel: 'Current location',
    notificationsAccessibility: 'Notifications',
    homeSearchPlaceholder: 'Search device… iPhone, laptop, headphones',
    activeWatchesCardTitle: 'Active Watches',
    viewAllLabel: 'All',
    monitoredDeviceLabel: 'Watched device',
    sarDroppedLabel: 'SAR dropped',
    alertsThisMonthLabel: 'Alerts this month',
    categoriesTitle: 'Categories',

    // account.tsx
    accountTitle: 'My Account',
    cityLabel: 'City',
    priceDropNotificationsTitle: 'Price Drop Notifications',
    appliesToAllWatchesSubtitle: 'Applies to all watches',

    // (tabs)/_layout.tsx
    tabHomeTitle: 'Home',
    tabWatchlistTitle: 'Watchlist',
    tabNotificationsTitle: 'Alerts',
    tabAccountTitle: 'Account',
  },
} as const;

export type TranslationKey = keyof typeof translations.ar;