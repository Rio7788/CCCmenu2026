
(function () {
  "use strict";

  const THEME_KEY = "ct_owners_theme";
  const LANG_KEY = "ct_owners_lang";
  const VERIFY_POLL_MS = 12000;
  // Verify exact .jpg filename in ./assets/images/
  const QR_CARD_LAYOUT = {
    templateSrc: "./assets/images/qr-table-card-template.jpg",
    canvasWidth: 1200,
    canvasHeight: 1600,
    title: {
      x: 600,
      y: 290,
      maxWidth: 1020,
      fontSize: 54,
      align: "center",
      color: "#ffffff"
    },
    city: {
      x: 600,
      y: 350,
      maxWidth: 960,
      fontSize: 30,
      align: "center",
      color: "rgba(248, 250, 252, 0.9)"
    },
    qrBox: {
      x: 300,
      y: 585,
      size: 600,
      padding: 48,
      radius: 32,
      bgColor: "#ffffff"
    },
    caption: {
      text: "",
      x: 600,
      y: 1210,
      fontSize: 28,
      color: "#f8fafc"
    }
  };

  let verifyPollTimer = null;
  let authSubBound = false;
  let pendingConfirmFn = null;

  function getSupabaseBridge() {
    return window.CeylonTableSupabase || window.ctSupabase || null;
  }

  function getSupabaseClient() {
    const bridge = getSupabaseBridge();
    if (!bridge || typeof bridge.getClient !== "function") return null;
    return bridge.getClient();
  }

  function getSupabaseUnavailableMessage() {
    const bridge = getSupabaseBridge();
    if (!bridge) return t("errSupabaseNotLoaded");
    if (typeof bridge.getStatusError === "function") {
      const statusErr = bridge.getStatusError();
      if (statusErr) return statusErr;
    }
    return t("errSupabaseConfig");
  }

  function formatSupabaseError(err, fallback) {
    const bridge = getSupabaseBridge();
    if (bridge && typeof bridge.formatRlsError === "function") {
      return bridge.formatRlsError(err, fallback);
    }
    return (err && err.message) ? err.message : fallback;
  }

  const I18N = {
    en: {
      backToHome: "Back to Home",
      portalEyebrow: "CEYLONTABLE / OWNER PORTAL",
      portalTitle: "Manage Your Restaurant on CeylonTable",
      portalSubtitle: "Sign in to your owner account or register your restaurant or hotel for island-wide discovery.",
      signInHeading: "Owner Sign In",
      signInDesc: "Fast access for existing shop and hotel owners.",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      tabLogin: "Login",
      tabRegister: "Registration",
      seeStepsLink: "See registration steps",
      newPasswordLabel: "Strong Password (8+ characters)",
      confirmPasswordLabel: "Confirm Password",
      pwRuleLen: "8+ characters",
      pwRuleUpper: "1 uppercase (A-Z)",
      pwRuleLower: "1 lowercase (a-z)",
      pwRuleNum: "1 number (0-9)",
      pwRuleSym: "1 special (!@#$%)",
      agreeAge18Label: "I confirm that I am 18 years of age or older.",
      agreeTermsPrefix: "I agree to the ",
      agreeTermsAnd: " and ",
      agreeTermsSuffix: ".",
      loginBtn: "Login",
      forgotPwLink: "Forgot Password?",
      forgotPwTitle: "Reset Password",
      forgotPwDesc: "Enter your account email address and we'll send you a password reset link.",
      sendResetLinkBtn: "Send Reset Link",
      sendingResetBtn: "Sending...",
      resetLinkSentMsg: "If an account exists for that email, a password reset link has been sent. Please check your inbox and spam folder.",
      guideBadge: "New Partner",
      guideHeading: "How Owner Registration Works",
      guideDesc: "Create your account first, verify your email, then set up your restaurant & menu inside the Owner Portal.",
      step1Title: "Step 1 — Email & Consents",
      step1Text: "Enter your email address, confirm you are 18+, and agree to our Terms & Privacy Policy.",
      step2Title: "Step 2 — Strong Password",
      step2Text: "Create and confirm a strong password (8+ characters with upper, lower, number & symbol).",
      step3Title: "Step 3 — Verify Email & Owner Portal",
      step3Text: "Click the verification link sent to your email. Once verified, your Owner Panel unlocks automatically.",
      stepOf: "Step {n} of 3",
      backBtn: "Back",
      nextBtn: "Next",
      editEmailBtn: "Edit Email",
      sendVerifyLinkBtn: "Send Verification Link",
      step3ConfirmTitle: "Confirm Your Email Address",
      step3ConfirmDesc: "Please check that your email address is spelled correctly before we send your verification link.",
      step3SentTitle: "Verification Email Sent!",
      step3SentDesc: "We have sent a verification link to your email. Please check your inbox and spam folder to activate your account.",
      createAccountBtn: "Create Account",
      registerNowBtn: "Register Now",
      signUpHeading: "Create Owner Account",
      signUpSub: "Complete the 3 steps below to create and verify your Owner Portal account.",
      footerTagline: "Discover authentic Sri Lankan dishes & local dining spots across 25 districts.",
      footerExplore: "Explore",
      footerHome: "Home",
      footerSearch: "Search Dishes",
      footerRestaurants: "Top Restaurants",
      footerOwners: "Owner Portal",
      footerLegal: "Legal & Info",
      footerPrivacy: "Privacy Policy",
      footerTerms: "Terms & Conditions",
      footerDisclaimerLink: "Listing Disclaimer",
      footerContact: "Report / Contact Us",
      footerDisclaimerText: "For discovery purposes only. Menu prices and availability may change and can vary by restaurant. Please confirm current details directly with the restaurant. CeylonTable does not process direct orders or payments.",
      footerMadeFor: "Made for Sri Lanka",
      themeLightLabel: "Light",
      themeDarkLabel: "Dark",
      showPwAria: "Show password",
      hidePwAria: "Hide password",
      shopVisibilityLabel: "Shop Visibility",
      shopLiveBadge: "Live",
      shopHiddenBadge: "Hidden",
      hideShopBtn: "Hide Shop",
      unhideShopBtn: "Unhide Shop",
      confirmHideTitle: "Hide Shop from Public?",
      confirmHideMsg: "Hide your restaurant from public CeylonTable listings? Visitors will not see your shop until you unhide it.",
      confirmUnhideTitle: "Unhide Shop?",
      confirmUnhideMsg: "Make your restaurant visible on public CeylonTable listings again?",
      toastShopHidden: "Your restaurant is now hidden from public listings.",
      toastShopLive: "Your restaurant is now live on public listings.",
      errHideRequiresApproval: "Your restaurant must be approved by Admin before toggling public visibility.",
      errVisibilitySave: "Could not update shop visibility.",
      errInvalidEmail: "Please enter a valid email address.",
      errEmptyPassword: "Please enter your password.",
      errStrongPassword: "Password must be 8+ characters and include uppercase, lowercase, and a number.",
      errPasswordMismatch: "Password and Confirm Password do not match.",
      errConsentRequired: "Please confirm you are 18+ and agree to the Terms & Conditions and Privacy Policy.",
      errSupabaseNotLoaded: "Supabase bridge (supabase-client.js) was not loaded before owners.js.",
      errSupabaseConfig: "Supabase client could not be initialized.",
      errAuthFailed: "Sign-in failed. Please check your email and password and try again.",
      errSignUpFailed: "Could not create account. Please try again or sign in if you already registered.",
      errOwnerSyncFailed: "Owner record not found or could not be synced yet. Please verify your email or contact support.",
      errOwnerRls: "Access restricted by security policy (403).",
      signUpSuccessUnverified: "Verification email sent! Your owner status is Unverified. Checking automatically until you click the link...",
      portalAccountHeading: "Owner Account Status",
      resendVerifyBtn: "Resend Verification Email",
      resendVerifySuccess: "Verification email resent! Please check your inbox and spam folder.",
      resendVerifyErr: "Could not resend verification email. Please wait a moment and try again.",
      refreshStatusBtn: "Refresh",
      signOutBtn: "Sign Out",
      statusUnverifiedBadge: "Unverified",
      statusUnverifiedDesc: "Please click the verification link sent to your email address.",
      statusUnverifiedNotice: "Status: Unverified — Session refreshes automatically. Once verified, your Owner Panel unlocks here.",
      statusVerifiedBadge: "Verified",
      statusApprovedBadge: "Approved",
      statusSuspendedBadge: "Suspended",
      statusSuspendedDesc: "Your owner account is currently suspended.",
      statusSuspendedNotice: "Status: Suspended — Please contact CeylonTable Support via WhatsApp (071 234 5678).",
      navOverview: "Overview",
      navAccount: "Account",
      navRestaurant: "Restaurant",
      navMenu: "Menu",
      navPackages: "Packages",
      navSupport: "Help & Support",
      navSettings: "Settings",
      supportHeading: "Help & Support",
      supportDesc: "Describe your issue below and send it directly to CeylonTable Admin via WhatsApp with your Index Number attached.",
      supportIndexLabel: "Your Index Number",
      supportTopicLabel: "Topic",
      supportMessageLabel: "Describe Your Problem *",
      supportSendBtn: "Send via WhatsApp",
      errSupportEmpty: "Please type your problem or message before sending.",
      supportSentNotice: "WhatsApp opened with your support message and Index Number.",
      overviewHeading: "Overview Dashboard",
      overviewDesc: "Manage your restaurant listing, active subscription, and dish slots.",
      overviewSubStatusLabel: "Subscription Status",
      overviewAccountLabel: "Account Status",
      overviewPreviewBadge: "Listing Preview",
      overviewTemplateBadge: "Template Preview",
      lockedProfileBadge: "Locked profile",
      overviewAddrLabel: "Address",
      overviewHoursLabel: "Hours",
      overviewCityLabel: "City",
      overviewPhoneLabel: "Phone",
      overviewIndexLabel: "Index Num",
      overviewWebLinkLabel: "Web Link",
      toastCopied: "Copied to clipboard!",
      overviewMenuWidgetTitle: "Menu & Dish Slots",
      goToMenuBtn: "Go to Menu \u203a",
      quickGoAccount: "Go to Account",
      quickUpdateRest: "Update Restaurant",
      quickViewPkgs: "View Packages",
      onboardingStep1Text: "Step 1 of 2: Complete your Account details to unlock Restaurant setup.",
      onboardingStep1Btn: "Complete Account \u2192",
      onboardingStep2Text: "Step 2 of 2: Submit your Restaurant profile for Admin approval.",
      onboardingStep2Btn: "Add Restaurant \u2192",
      accountDetailsHeading: "Owner Account",
      accountDetailsDesc: "Your verified email is pinned. Enter your name and WhatsApp/phone once.",
      accountNumberLabel: "Account Number",
      fullNameLabel: "Full Name *",
      saveAccountBtn: "Save Account Details",
      accountSavedMsg: "Owner account details saved and locked. You can now submit your Shop Profile.",
      accountLockNote: "Your account details are locked. Only Admin can change them later.",
      errAccountRequired: "Full Name and WhatsApp/Phone Number are required.",
      errAccountSave: "Could not save owner account details.",
      shopProfileHeading: "Shop Profile",
      shopProfileDesc: "Submit your restaurant details once. Only Admin can edit after saving.",
      shopNameLabel: "Restaurant / Shop Name *",
      shopDistrictLabel: "District *",
      shopDistrictPlaceholder: "Select District",
      shopCityLabel: "Town / City *",
      shopPhoneLabel: "WhatsApp / Phone Number *",
      shopPhoneFieldLabel: "Shop WhatsApp / Phone",
      shopOpenTimeLabel: "Opening Time",
      shopCloseTimeLabel: "Closing Time",
      shopAddressLabel: "Full Street Address *",
      shopMapsLabel: "Google Maps URL (https:// only)",
      shopDescLabel: "Short Description",
      shopLockNote: "Your shop profile is saved and locked. Contact Admin via WhatsApp to request changes.",
      shopTabIndexLabel: "Restaurant Index Number",
      shopTabWebLinkLabel: "Restaurant Website Link",
      shopTabMapsBtn: "Google Maps",
      waRequestApprovalBtn: "Request Approval via WhatsApp",
      waRequestEditBtn: "Request Edit via WhatsApp",
      waRestaurantBtn: "Request Approval / Edit via WhatsApp",
      waRestaurantNotice: "WhatsApp opened — Admin will review and update your restaurant listing.",
      toastLinkShared: "Website link copied to share!",
      saveShopBtn: "Save Shop Profile",
      menuItemsHeading: "Menu Slots",
      menuSectionDesc: "Tap an unlocked slot to add or edit a dish on your menu.",
      addDishBtn: "+ Add Dish",
      refreshMenuBtn: "Refresh Plan & Menu",
      menuNeedShopHint: "Save your Shop Profile in Restaurant first, then request a package to unlock menu slots.",
      menuNeedShopApproval: "Your Shop Profile is pending Admin approval. You can request a package once approved.",
      menuNeedActivePkg: "Your menu slots are locked until an Admin activates your package (status: active).",
      menuExpiredNotice: "Your subscription is expired — existing dishes are read-only. Renew via WhatsApp in Packages.",
      menuExpiredToast: "Package expired — renew via WhatsApp",
      menuLimitReached: "You have reached your active plan dish limit. Upgrade your package to add more dishes.",
      errAccountIncomplete: "Please save your Full Name and WhatsApp/Phone in Account first.",
      errSessionRequired: "Please verify your email and sign in again to continue.",
      tierBasicTitle: "Basic Plan Slots (1–10)",
      tierStandardTitle: "Standard Plan Slots (11–20)",
      tierProTitle: "Pro Plan Slots (21–30)",
      addDishModalTitle: "Add Dish",
      editDishModalTitle: "Edit Dish",
      pricingModeLabel: "Pricing Mode",
      singlePriceBtn: "Single Price",
      portionsBtn: "Portions",
      portion1Label: "Portion 1 Label & Price (LKR) *",
      portion2Label: "Portion 2 Label & Price (LKR)",
      itemNameLabel: "Dish Name *",
      itemCategoryLabel: "Category",
      itemPriceLabel: "Price (LKR) *",
      itemDescLabel: "Short Description",
      cancelBtn: "Cancel",
      saveDishBtn: "Save Dish",
      errShopRequired: "Restaurant Name, District, Town/City, and Full Street Address are required.",
      errHttpsOnly: "URL must start with https://",
      errShopSave: "Could not save restaurant profile.",
      shopSavedMsg: "Shop profile saved and locked.",
      errItemRequired: "Dish Name and a valid Price (LKR >= 0) are required.",
      errPortionRequired: "Please enter at least 1 valid portion price (LKR >= 0).",
      errItemSave: "Could not save dish.",
      itemSavedMsg: "Dish saved.",
      packagesHeading: "Listing Packages",
      packagesDesc: "Select a package to request via WhatsApp. Admin activates your package after payment confirmation.",
      activePlanLabel: "Active Package",
      remainingDaysLabel: "Remaining Days",
      pkgStatusActive: "Active",
      pkgStatusExpired: "Expired",
      pkgStatusNone: "No Active Plan",
      pkgBasicF1: "25-District Directory Listing",
      pkgBasicF2: "First 10 Menu Slots",
      pkgBasicF3: "Google Maps & Hours Display",
      pkgStdF1: "Everything in Basic",
      pkgStdF2: "20 Menu Slots (Basic + Standard)",
      pkgStdF3: "Priority Town Search Placement",
      pkgProF1: "Everything in Standard",
      pkgProF2: "All 30 Menu Slots Unlocked",
      pkgProF3: "Priority Partner Support",
      monthlyBadge: "Monthly Billing",
      monthlyHeading: "Monthly Packages",
      yearlyBadge: "Annual Billing",
      yearlyHeading: "Yearly Packages",
      slotsUnit: "Menu Slots",
      qrIncluded: "QR Menu Included",
      qrExcluded: "Directory Listing Only",
      pkgSelectBtn: "Request Package",
      pkgCurrentBtn: "Current Package",
      pkgSelectNotice: "WhatsApp opened for \"{pkg}\". Admin activates packages after payment confirmation.",
      pkgNeedApprovedShop: "Your restaurant must be approved by Admin before you can request a package.",
      pkgPendingNotice: "Admin activates packages after payment confirmation.",
      settingsHeading: "Portal Settings",
      settingsDesc: "Customize your Owner Portal language and appearance.",
      settingsLangLabel: "Language",
      settingsLangDesc: "Switch between English and Sinhala.",
      settingsThemeLabel: "Appearance",
      settingsThemeDesc: "Choose Dark or Light mode.",
      settingsPrefsHeading: "Owner Preferences",
      settingsPrefsDesc: "Notification and listing preferences will appear here in a future update.",
      settingsPrefsPlaceholder: "More owner preferences coming soon."
    },
    si: {
      backToHome: "මුල් පිටුවට",
      portalEyebrow: "CEYLONTABLE / හිමිකරු ද්වාරය",
      portalTitle: "CeylonTable හි ඔබේ අවන්හල කළමනාකරණය කරන්න",
      portalSubtitle: "ඔබේ හිමිකරු ගිණුමට පිවිසෙන්න නැතහොත් දිවයින පුරා පාරිභෝගිකයින් වෙත ළඟා වීමට ඔබේ අවන්හල හෝ හෝටලය ලියාපදිංචි කරන්න.",
      signInHeading: "හිමිකරු පිවිසුම",
      signInDesc: "දැනටමත් ලියාපදිංචි අවන්හල් සහ හෝටල් හිමිකරුවන් සඳහා ඉක්මන් පිවිසුම.",
      emailLabel: "විද්‍යුත් තැපෑල (Email)",
      passwordLabel: "මුරපදය (Password)",
      tabLogin: "පිවිසීම",
      tabRegister: "ලියාපදිංචිය",
      seeStepsLink: "ලියාපදිංචි පියවර බලන්න",
      newPasswordLabel: "ශක්තිමත් මුරපදය (අකුරු 8+)",
      confirmPasswordLabel: "මුරපදය තහවුරු කරන්න",
      pwRuleLen: "අකුරු 8ක් හෝ වැඩි",
      pwRuleUpper: "ලොකු අකුරක් (A-Z)",
      pwRuleLower: "පොඩි අකුරක් (a-z)",
      pwRuleNum: "අංකයක් (0-9)",
      pwRuleSym: "විශේෂ සලකුණක් (!@#$%)",
      agreeAge18Label: "මට වයස අවුරුදු 18 හෝ ඊට වැඩි බව තහවුරු කරමි.",
      agreeTermsPrefix: "මම ",
      agreeTermsAnd: " සහ ",
      agreeTermsSuffix: " සමඟ එකඟ වෙමි.",
      loginBtn: "පිවිසෙන්න",
      forgotPwLink: "මුරපදය අමතකද?",
      forgotPwTitle: "මුරපදය යළි සකසන්න",
      forgotPwDesc: "ඔබේ ගිණුමේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න. අපි ඔබට මුරපදය යළි සැකසීමේ link එකක් එවන්නෙමු.",
      sendResetLinkBtn: "Reset Link යවන්න",
      sendingResetBtn: "යවමින් පවතී...",
      resetLinkSentMsg: "එම email ලිපිනය සඳහා ගිණුමක් තිබේ නම්, මුරපදය යළි සැකසීමේ link එක යවා ඇත. කරුණාකර inbox සහ spam පරීක්ෂා කරන්න.",
      guideBadge: "නව හවුල්කරු",
      guideHeading: "හිමිකරු ලියාපදිංචිය ක්‍රියාත්මක වන ආකාරය",
      guideDesc: "පළමුව ගිණුම සාදා email verify කරන්න, ඉන්පසු Owner Portal තුළ ඔබේ අවන්හල සහ මෙනුව සකසන්න.",
      step1Title: "පියවර 1 — විද්‍යුත් තැපෑල සහ එකඟතා",
      step1Text: "ඔබේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කර, වයස 18+ බව තහවුරු කර, නියමයන් සහ රහස්‍යතා ප්‍රතිපත්තියට එකඟ වන්න.",
      step2Title: "පියවර 2 — ශක්තිමත් මුරපදය",
      step2Text: "ශක්තිමත් මුරපදයක් (අකුරු 8+, ලොකු/පොඩි අකුරු, අංකයක් සහ විශේෂ සලකුණක්) සාදා තහවුරු කරන්න.",
      step3Title: "පියවර 3 — Email Verify සහ Owner Portal",
      step3Text: "Email එකට එන link එක click කරන්න. Verify වූ පසු Owner Panel එක ස්වයංක්‍රීයව විවෘත වේ.",
      stepOf: "පියවර {n} / 3",
      backBtn: "ආපසු",
      nextBtn: "ඊළඟ",
      editEmailBtn: "Email වෙනස් කරන්න",
      sendVerifyLinkBtn: "Verification Link යවන්න",
      step3ConfirmTitle: "ඔබේ Email ලිපිනය තහවුරු කරන්න",
      step3ConfirmDesc: "Verification link එක යැවීමට පෙර ඔබේ email ලිපිනය නිවැරදිදැයි පරීක්ෂා කරන්න.",
      step3SentTitle: "Verification Email යවන ලදී!",
      step3SentDesc: "ඔබේ email ලිපිනයට verification link එක යවා ඇත. කරුණාකර inbox සහ spam පරීක්ෂා කරන්න.",
      createAccountBtn: "ගිණුම සාදන්න",
      registerNowBtn: "දැන්ම ලියාපදිංචි වන්න",
      signUpHeading: "හිමිකරු ගිණුමක් සාදන්න",
      signUpSub: "ඔබේ Owner Portal ගිණුම සාදා තහවුරු කිරීමට පහත පියවර 3 සම්පූර්ණ කරන්න.",
      footerTagline: "දිස්ත්‍රික්ක 25 පුරා අව්‍යාජ ශ්‍රී ලාංකික ආහාර සහ දේශීය අවන්හල් සොයා ගන්න.",
      footerExplore: "ගවේෂණය කරන්න",
      footerHome: "මුල් පිටුව",
      footerSearch: "ආහාර සොයන්න",
      footerRestaurants: "ප්‍රමුඛ අවන්හල්",
      footerOwners: "හිමිකරු ද්වාරය",
      footerLegal: "නීතිමය සහ තොරතුරු",
      footerPrivacy: "රහස්‍යතා ප්‍රතිපත්තිය",
      footerTerms: "නියමයන් සහ කොන්දේසි",
      footerDisclaimerLink: "ලැයිස්තුගත කිරීමේ වගකීම් නිවේදනය",
      footerContact: "වාර්තා කරන්න / අමතන්න",
      footerDisclaimerText: "තොරතුරු සොයා ගැනීමේ අරමුණු සඳහා පමණි. මෙනු මිල ගණන් සහ ලබා ගැනීමේ හැකියාව අවන්හල අනුව වෙනස් විය හැක. කරුණාකර වත්මන් තොරතුරු අවන්හලෙන් සෘජුවම තහවුරු කර ගන්න. CeylonTable සෘජු ඇණවුම් හෝ ගෙවීම් සිදු නොකරයි.",
      footerMadeFor: "ශ්‍රී ලංකාව වෙනුවෙන් නිමවන ලදී",
      themeLightLabel: "ආලෝකය",
      themeDarkLabel: "අඳුරු",
      showPwAria: "මුරපදය පෙන්වන්න",
      hidePwAria: "මුරපදය සඟවන්න",
      shopVisibilityLabel: "අවන්හල පෙන්වීම",
      shopLiveBadge: "සක්‍රීයයි",
      shopHiddenBadge: "සඟවා ඇත",
      hideShopBtn: "අවන්හල සඟවන්න",
      unhideShopBtn: "නැවත පෙන්වන්න",
      confirmHideTitle: "අවන්හල සඟවන්නද?",
      confirmHideMsg: "ඔබේ අවන්හල පාරිභෝගිකයින්ගෙන් සඟවන්නද? නැවත පෙන්වන තුරු එය මුල් පිටුවේ නොපෙනේ.",
      confirmUnhideTitle: "නැවත පෙන්වන්නද?",
      confirmUnhideMsg: "ඔබේ අවන්හල නැවතත් CeylonTable හි ප්‍රදර්ශනය කරන්නද?",
      toastShopHidden: "ඔබේ අවන්හල පොදු ලැයිස්තුවෙන් සඟවන ලදී.",
      toastShopLive: "ඔබේ අවන්හල නැවත පොදු ලැයිස්තුවේ පෙන්වයි.",
      errHideRequiresApproval: "පෙන්වීම හෝ සැඟවීම වෙනස් කිරීමට පෙර ඔබේ අවන්හල Admin විසින් අනුමත කළ යුතුය.",
      errVisibilitySave: "අවන්හලේ දෘශ්‍යතාව යාවත්කාලීන කිරීමට නොහැකි විය.",
      errInvalidEmail: "කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.",
      errEmptyPassword: "කරුණාකර ඔබේ මුරපදය ඇතුළත් කරන්න.",
      errStrongPassword: "මුරපදය අකුරු 8+ ක් විය යුතු අතර ලොකු අකුරක්, පොඩි අකුරක් සහ අංකයක් ඇතුළත් විය යුතුය.",
      errPasswordMismatch: "මුරපදය සහ තහවුරු කිරීමේ මුරපදය නොගැලපේ.",
      errConsentRequired: "කරුණාකර ඔබට වයස 18+ බව තහවුරු කර නියමයන් සහ රහස්‍යතා ප්‍රතිපත්තියට එකඟ වන්න.",
      errSupabaseNotLoaded: "owners.js වෙත පෙර supabase-client.js පූරණය වී නොමැත.",
      errSupabaseConfig: "Supabase සම්බන්ධතාවය ආරම්භ කළ නොහැකි විය.",
      errAuthFailed: "පිවිසීම අසාර්ථකයි. කරුණාකර ඔබේ විද්‍යුත් තැපෑල සහ මුරපදය පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
      errSignUpFailed: "ගිණුම සෑදීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.",
      errOwnerSyncFailed: "Owner record එක හමු නොවුණි හෝ sync වී නැත. Email verify කරන්න හෝ සහාය අමතන්න.",
      errOwnerRls: "ආරක්ෂක ප්‍රතිපත්තිය මගින් ප්‍රවේශය සීමා කර ඇත (403).",
      signUpSuccessUnverified: "Verification email යවන ලදී! ඔබේ status එක Unverified. Link එක click කරනකම් ස්වයංක්‍රීයව check වේ...",
      portalAccountHeading: "හිමිකරු ගිණුම් තත්ත්වය",
      resendVerifyBtn: "Verification Email නැවත යවන්න",
      resendVerifySuccess: "Verification email නැවත යවන ලදී! කරුණාකර inbox සහ spam පරීක්ෂා කරන්න.",
      resendVerifyErr: "Verification email නැවත යැවීමට නොහැකි විය. මඳ වේලාවකින් නැවත උත්සාහ කරන්න.",
      refreshStatusBtn: "යාවත්කාලීන කරන්න",
      signOutBtn: "පිටවන්න",
      statusUnverifiedBadge: "Unverified",
      statusUnverifiedDesc: "කරුණාකර ඔබේ email එකට එවූ verification link එක click කරන්න.",
      statusUnverifiedNotice: "තත්ත්වය: Unverified — Session එක ස්වයංක්‍රීයව refresh වේ. Verify වූ පසු Owner Panel එක විවෘත වේ.",
      statusVerifiedBadge: "Verified",
      statusApprovedBadge: "අනුමතයි",
      statusSuspendedBadge: "Suspended",
      statusSuspendedDesc: "ඔබේ හිමිකරු ගිණුම දැනට අත්හිටුවා ඇත.",
      statusSuspendedNotice: "තත්ත්වය: Suspended — සහාය සඳහා WhatsApp (071 234 5678) අමතන්න.",
      navOverview: "සාරාංශය",
      navAccount: "ගිණුම",
      navRestaurant: "අවන්හල",
      navMenu: "මෙනුව",
      navPackages: "පැකේජ",
      navSupport: "උදව් සහ සහාය",
      navSettings: "සැකසුම්",
      supportHeading: "උදව් සහ සහාය",
      supportDesc: "ඔබේ ගැටලුව පහතින් සඳහන් කර ඔබේ Index අංකය සමඟ WhatsApp හරහා CeylonTable Admin වෙත යවන්න.",
      supportIndexLabel: "ඔබේ Index අංකය",
      supportTopicLabel: "විෂය",
      supportMessageLabel: "ඔබේ ගැටලුව විස්තර කරන්න *",
      supportSendBtn: "WhatsApp මගින් යවන්න",
      errSupportEmpty: "යැවීමට පෙර කරුණාකර ඔබේ ගැටලුව ටයිප් කරන්න.",
      supportSentNotice: "ඔබේ Index අංකය සහ පණිවිඩය සමඟ WhatsApp විවෘත කරන ලදී.",
      overviewHeading: "සාරාංශ පුවරුව",
      overviewDesc: "ඔබේ අවන්හල, පැකේජය සහ මෙනු කොටස් පිළිබඳ සාරාංශය.",
      overviewSubStatusLabel: "දායකත්ව තත්ත්වය",
      overviewAccountLabel: "ගිණුම් තත්ත්වය",
      overviewPreviewBadge: "ලැයිස්තු පෙරදසුන",
      overviewTemplateBadge: "ආකෘති පෙරදසුන",
      lockedProfileBadge: "අගුළු දැමූ පැතිකඩ",
      overviewAddrLabel: "ලිපිනය",
      overviewHoursLabel: "වේලාවන්",
      overviewCityLabel: "නගරය",
      overviewPhoneLabel: "දුරකථන",
      overviewIndexLabel: "අංකය (Index)",
      overviewWebLinkLabel: "වෙබ් සබැඳිය",
      toastCopied: "පිටපත් කරන ලදී!",
      overviewMenuWidgetTitle: "මෙනු සහ ආහාර Slots",
      goToMenuBtn: "මෙනුව වෙත යන්න \u203a",
      quickGoAccount: "ගිණුමට යන්න",
      quickUpdateRest: "අවන්හල බලන්න",
      quickViewPkgs: "පැකේජ බලන්න",
      onboardingStep1Text: "පියවර 1 / 2: අවන්හල් පැතිකඩ විවෘත කිරීමට ඔබේ ගිණුම් තොරතුරු සම්පූර්ණ කරන්න.",
      onboardingStep1Btn: "ගිණුම සම්පූර්ණ කරන්න \u2192",
      onboardingStep2Text: "පියවර 2 / 2: Admin අනුමැතිය සඳහා ඔබේ අවන්හල් පැතිකඩ ඉදිරිපත් කරන්න.",
      onboardingStep2Btn: "අවන්හල එක් කරන්න \u2192",
      accountDetailsHeading: "හිමිකරු ගිණුම",
      accountDetailsDesc: "ඔබේ සත්‍යාපිත email ලිපිනය වෙනස් කළ නොහැක. නම සහ WhatsApp/දුරකථන අංකය එක් වරක් ඇතුළත් කරන්න.",
      accountNumberLabel: "ගිණුම් අංකය",
      fullNameLabel: "සම්පූර්ණ නම *",
      saveAccountBtn: "ගිණුම් තොරතුරු සුරකින්න",
      accountSavedMsg: "හිමිකරු ගිණුම් තොරතුරු සුරකින ලද අතර අගුළු දමන ලදී. දැන් අවන්හල් පැතිකඩ පුරවන්න.",
      accountLockNote: "ඔබේ ගිණුම් තොරතුරු අගුළු දමා ඇත. පසුව වෙනස් කළ හැක්කේ Admin ට පමණි.",
      errAccountRequired: "සම්පූර්ණ නම සහ WhatsApp/දුරකථන අංකය අත්‍යවශ්‍ය වේ.",
      errAccountSave: "හිමිකරු ගිණුම් තොරතුරු සුරැකීමට නොහැකි විය.",
      shopProfileHeading: "අවන්හල් පැතිකඩ",
      shopProfileDesc: "ඔබේ අවන්හල් තොරතුරු එක් වරක් ඉදිරිපත් කරන්න. සුරැකීමෙන් පසු වෙනස් කළ හැක්කේ Admin ට පමණි.",
      shopNameLabel: "අවන්හලේ / හෝටලයේ නම *",
      shopDistrictLabel: "දිස්ත්‍රික්කය *",
      shopDistrictPlaceholder: "දිස්ත්‍රික්කය තෝරන්න",
      shopCityLabel: "නගරය / ගම *",
      shopPhoneLabel: "WhatsApp / දුරකථන අංකය *",
      shopPhoneFieldLabel: "අවන්හලේ WhatsApp / දුරකථන",
      shopOpenTimeLabel: "විවෘත වන වේලාව",
      shopCloseTimeLabel: "වසන වේලාව",
      shopAddressLabel: "සම්පූර්ණ ලිපිනය *",
      shopMapsLabel: "Google Maps සබැඳිය (https:// පමණි)",
      shopDescLabel: "කෙටි විස්තරය",
      shopLockNote: "ඔබේ අවන්හල් පැතිකඩ සුරකින ලද අතර අගුළු දමා ඇත. වෙනස්කම් සඳහා WhatsApp හරහා Admin අමතන්න.",
      shopTabIndexLabel: "අවන්හල් Index අංකය",
      shopTabWebLinkLabel: "අවන්හල් වෙබ් සබැඳිය",
      shopTabMapsBtn: "Google Maps",
      waRequestApprovalBtn: "WhatsApp මගින් අනුමැතිය ඉල්ලන්න",
      waRequestEditBtn: "WhatsApp මගින් වෙනස්කම් ඉල්ලන්න",
      waRestaurantBtn: "WhatsApp මගින් අනුමැතිය / වෙනස්කම් ඉල්ලන්න",
      waRestaurantNotice: "WhatsApp විවෘත කරන ලදී — Admin ඔබේ ඉල්ලීම පරීක්ෂා කරනු ඇත.",
      toastLinkShared: "වෙබ් සබැඳිය පිටපත් කරන ලදී!",
      saveShopBtn: "අවන්හල් පැතිකඩ සුරකින්න",
      menuItemsHeading: "මෙනු කොටස් (Slots)",
      menuSectionDesc: "ආහාරයක් එක් කිරීමට හෝ සංස්කරණය කිරීමට විවෘත slot එකක් click කරන්න.",
      addDishBtn: "+ ආහාරයක් එක් කරන්න",
      refreshMenuBtn: "පැකේජය සහ මෙනුව යාවත්කාලීන කරන්න",
      menuNeedShopHint: "මෙනු slots විවෘත කිරීමට පළමුව අවන්හල් පැතිකඩ සුරකා පැකේජයක් ඉල්ලන්න.",
      menuNeedShopApproval: "ඔබේ අවන්හල් පැතිකඩ Admin අනුමැතිය බලාපොරොත්තුවෙන් පවතී. අනුමත වූ පසු පැකේජයක් ඉල්ලිය හැක.",
      menuNeedActivePkg: "Admin විසින් ඔබේ පැකේජය සක්‍රීය (active) කරන තෙක් මෙනු slots අගුළු දමා ඇත.",
      menuExpiredNotice: "ඔබේ පැකේජය කල් ඉකුත් වී ඇත — දැනට ඇති ආහාර කියවීමට පමණි. WhatsApp හරහා අලුත් කරන්න.",
      menuExpiredToast: "පැකේජය කල් ඉකුත් වී ඇත — WhatsApp හරහා අලුත් කරන්න",
      menuLimitReached: "ඔබේ සක්‍රීය පැකේජයේ ආහාර සීමාව සම්පූර්ණයි. තවත් ආහාර එක් කිරීමට පැකේජය upgrade කරන්න.",
      errAccountIncomplete: "කරුණාකර පළමුව ගිණුම කොටසේ ඔබේ නම සහ දුරකථන අංකය සුරකින්න.",
      errSessionRequired: "ඉදිරියට යාමට කරුණාකර නැවත පිවිසෙන්න.",
      tierBasicTitle: "Basic පැකේජ Slots (1–10)",
      tierStandardTitle: "Standard පැකේජ Slots (11–20)",
      tierProTitle: "Pro පැකේජ Slots (21–30)",
      addDishModalTitle: "ආහාරයක් එක් කරන්න",
      editDishModalTitle: "ආහාරය සංස්කරණය කරන්න",
      pricingModeLabel: "මිල ක්‍රමය",
      singlePriceBtn: "තනි මිල (Single Price)",
      portionsBtn: "කොටස් (Portions)",
      portion1Label: "Portion 1 නම සහ මිල (රු.) *",
      portion2Label: "Portion 2 නම සහ මිල (රු.)",
      itemNameLabel: "ආහාරයේ නම *",
      itemCategoryLabel: "වර්ගය",
      itemPriceLabel: "මිල (රු.) *",
      itemDescLabel: "කෙටි විස්තරය",
      cancelBtn: "අවලංගු කරන්න",
      saveDishBtn: "ආහාරය සුරකින්න",
      errShopRequired: "අවන්හලේ නම, දිස්ත්‍රික්කය, නගරය සහ ලිපිනය අත්‍යවශ්‍ය වේ.",
      errHttpsOnly: "සබැඳිය https:// වලින් ආරම්භ විය යුතුය.",
      errShopSave: "අවන්හල් පැතිකඩ සුරැකීමට නොහැකි විය.",
      shopSavedMsg: "අවන්හල් පැතිකඩ සුරකින ලද අතර අගුළු දමන ලදී.",
      errItemRequired: "ආහාරයේ නම සහ වලංගු මිලක් (LKR >= 0) අත්‍යවශ්‍ය වේ.",
      errPortionRequired: "කරුණාකර අවම වශයෙන් එක් වලංගු portion මිලක් වත් ඇතුළත් කරන්න.",
      errItemSave: "ආහාරය සුරැකීමට නොහැකි විය.",
      itemSavedMsg: "ආහාරය සුරකින ලදී.",
      packagesHeading: "ලැයිස්තුගත කිරීමේ පැකේජ",
      packagesDesc: "WhatsApp හරහා පැකේජයක් ඉල්ලීමට තෝරන්න. ගෙවීම තහවුරු කළ පසු Admin සක්‍රීය කරනු ඇත.",
      activePlanLabel: "සක්‍රීය පැකේජය",
      remainingDaysLabel: "ඉතිරි දින",
      pkgStatusActive: "සක්‍රීයයි (Active)",
      pkgStatusExpired: "කල් ඉකුත් වී ඇත (Expired)",
      pkgStatusNone: "සක්‍රීය පැකේජයක් නැත",
      pkgBasicF1: "දිස්ත්‍රික්ක 25 නාමාවලියේ ලැයිස්තුගත කිරීම",
      pkgBasicF2: "පළමු මෙනු slots 10",
      pkgBasicF3: "Google Maps සහ වේලාවන් ප්‍රදර්ශනය",
      pkgStdF1: "Basic හි සියලුම පහසුකම්",
      pkgStdF2: "මෙනු slots 20 (Basic + Standard)",
      pkgStdF3: "නගර සෙවුම් ප්‍රමුඛතාවය",
      pkgProF1: "Standard හි සියලුම පහසුකම්",
      pkgProF2: "සියලුම මෙනු slots 30 විවෘතයි",
      pkgProF3: "ප්‍රමුඛ හවුල්කරු සහාය",
      monthlyBadge: "මාසික ගෙවීම්",
      monthlyHeading: "මාසික පැකේජ",
      yearlyBadge: "වාර්ෂික ගෙවීම්",
      yearlyHeading: "වාර්ෂික පැකේජ",
      slotsUnit: "මෙනු Slots",
      qrIncluded: "QR Menu ඇතුළත්",
      qrExcluded: "නාමාවලි ලැයිස්තුව පමණි",
      pkgSelectBtn: "පැකේජය ඉල්ලන්න",
      pkgCurrentBtn: "වත්මන් පැකේජය",
      pkgSelectNotice: "\"{pkg}\" සඳහා WhatsApp විවෘත කරන ලදී. ගෙවීම තහවුරු කළ පසු Admin පැකේජය සක්‍රීය කරනු ඇත.",
      pkgNeedApprovedShop: "පැකේජයක් ඉල්ලීමට පෙර Admin විසින් ඔබේ අවන්හල අනුමත කළ යුතුය.",
      pkgPendingNotice: "ගෙවීම තහවුරු කළ පසු Admin පැකේජය සක්‍රීය කරනු ඇත.",
      settingsHeading: "ද්වාර සැකසුම්",
      settingsDesc: "ඔබේ Owner Portal භාෂාව සහ පෙනුම සකසන්න.",
      settingsLangLabel: "භාෂාව",
      settingsLangDesc: "ඉංග්‍රීසි සහ සිංහල අතර මාරු වන්න.",
      settingsThemeLabel: "පෙනුම",
      settingsThemeDesc: "Dark හෝ Light ප්‍රකාරය තෝරන්න.",
      settingsPrefsHeading: "හිමිකරු මනාපයන්",
      settingsPrefsDesc: "දැනුම්දීම් සහ ලැයිස්තු සැකසුම් ඉදිරි යාවත්කාලීනයකින් මෙහි දිස්වනු ඇත.",
      settingsPrefsPlaceholder: "තවත් හිමිකරු සැකසුම් ළඟදීම පැමිණේ."
    }
  };

  const state = {
    theme: "dark",
    lang: "en",
    activeTab: "login",
    wizardStep: 1,
    activeSection: "overview",
    selectedPackage: "none",
    subscription: null,
    plans: [],
    user: null,
    owner: null,
    restaurant: null,
    dishes: [],
    editingDishId: null,
    busy: false
  };

  function createPlaceholderCoverSvg(title) {
    const safeTitle = String(title || "CeylonTable Listing").replace(/[<>&"']/g, "").slice(0, 32);
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'>" +
        "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#141518'/><stop offset='100%' stop-color='#0a0a0c'/></linearGradient></defs>" +
        "<rect width='800' height='450' fill='url(#g)'/>" +
        "<circle cx='400' cy='190' r='56' fill='rgba(249,115,22,0.16)'/>" +
        "<path d='M384 164v28a8 8 0 0 0 8 8v28M400 164v28a8 8 0 0 1-8 8M420 164c-8 6-10 16-10 26h10v28' fill='none' stroke='#f97316' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/>" +
        "<text x='400' y='296' fill='#f8fafc' font-family='sans-serif' font-weight='700' font-size='22' text-anchor='middle'>" + safeTitle + "</text>" +
        "<text x='400' y='328' fill='#94a3b8' font-family='sans-serif' font-size='14' text-anchor='middle'>CeylonTable • Sri Lanka</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function showToast(message, variant) {
    const container = document.getElementById("ownerToastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (variant ? " is-" + variant : "");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3400);
  }

  function openConfirmModal(title, message, confirmLabel, onConfirm) {
    const modal = document.getElementById("ownerConfirmModal");
    const titleEl = document.getElementById("ownerConfirmTitle");
    const msgEl = document.getElementById("ownerConfirmMessage");
    const btnEl = document.getElementById("confirmOwnerActionBtn");
    if (!modal) return;
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (btnEl) btnEl.textContent = confirmLabel || "Confirm";
    pendingConfirmFn = onConfirm;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeConfirmModal() {
    const modal = document.getElementById("ownerConfirmModal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
    pendingConfirmFn = null;
  }

  function formatTime24To12(val24) {
    const m = String(val24 || "").trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return "";
    let h = parseInt(m[1], 10);
    const min = m[2];
    if (Number.isNaN(h) || h < 0 || h > 23) return "";
    const meridiem = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return String(h).padStart(2, "0") + ":" + min + " " + meridiem;
  }

  function parseTime12To24(valText) {
    const raw = String(valText || "").trim();
    if (!raw) return "";
    const m12 = raw.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (m12) {
      let h = parseInt(m12[1], 10);
      const min = m12[2];
      const period = m12[3].toUpperCase();
      if (h < 1 || h > 12) return "";
      if (period === "AM" && h === 12) h = 0;
      if (period === "PM" && h < 12) h += 12;
      return String(h).padStart(2, "0") + ":" + min;
    }
    const m24 = raw.match(/^(\d{1,2}):(\d{2})$/);
    if (m24) {
      const h24 = parseInt(m24[1], 10);
      if (h24 >= 0 && h24 <= 23) return String(h24).padStart(2, "0") + ":" + m24[2];
    }
    return "";
  }

  function normalizeDisplayTimeText(valText) {
    const raw = String(valText || "").trim();
    if (!raw) return "";
    const as24 = parseTime12To24(raw);
    return as24 ? formatTime24To12(as24) : raw;
  }

  function updateShopDescCounter() {
    const descEl = document.getElementById("panelShopDescription");
    const counterEl = document.getElementById("panelShopDescCounter");
    if (!descEl || !counterEl) return;
    const len = String(descEl.value || "").length;
    counterEl.textContent = len + " / 300";
    counterEl.classList.toggle("is-near-limit", len >= 260 && len < 300);
    counterEl.classList.toggle("is-at-limit", len >= 300);
  }

  function normalizeOwnerStatus(raw) {
    const s = String(raw || "unverified").toLowerCase();
    if (s === "verified" || s === "approved" || s === "active") return "verified";
    if (s === "suspended") return "suspended";
    return "unverified";
  }

  function getSavedPreference(key, allowedValues, fallback) {
    try {
      const val = localStorage.getItem(key);
      if (allowedValues.indexOf(val) !== -1) return val;
    } catch (e) {}
    return fallback;
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function getDraftKey(kind) {
    const uid = (state.user && state.user.id) || (state.owner && state.owner.id) || "";
    return uid ? ("ct_owner_draft_" + kind + "_" + uid) : "";
  }

  function loadFormDraft(kind) {
    const key = getDraftKey(kind);
    if (!key) return null;
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveFormDraft(kind, data) {
    const key = getDraftKey(kind);
    if (!key) return;
    try {
      localStorage.setItem(key, JSON.stringify(data || {}));
    } catch (e) {}
  }

  function clearFormDraft(kind) {
    const key = getDraftKey(kind);
    if (!key) return;
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  function getRestaurantSlug(rest) {
    if (!rest) return "";
    if (rest.slug && String(rest.slug).trim()) return String(rest.slug).trim();
    const base = [rest.name, rest.city].filter(Boolean).join("-").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return base || (rest.index_number ? String(rest.index_number) : "");
  }

  function getQrMenuUrl(rest) {
    const slug = getRestaurantSlug(rest);
    if (!slug) return "";
    return window.location.origin + "/restaurant.html?slug=" + encodeURIComponent(slug);
  }

  function getQrShortUrl(rest) {
    const slug = getRestaurantSlug(rest);
    if (!slug) return "";
    return "restaurant.html?slug=" + slug;
  }

  function getOrGenerateQrSvg(slug, fullUrl) {
    if (!slug || !fullUrl) return "";
    const cacheKey = "ct_qr_svg_v2_" + slug;
    try {
      const cachedRaw = localStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.url === fullUrl && parsed.svg) return parsed.svg;
      }
    } catch (e) {}

    if (typeof window.qrcode !== "function") return "";
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(fullUrl);
      qr.make();
      const count = qr.getModuleCount();
      let pathData = "";
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            pathData += "M" + c + "," + r + "h1v1h-1z";
          }
        }
      }
      const svgStr =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + count + " " + count + '" shape-rendering="crispEdges">' +
        '<rect width="100%" height="100%" fill="#ffffff"/>' +
        '<path d="' + pathData + '" fill="#0f172a"/>' +
        "</svg>";
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ url: fullUrl, svg: svgStr }));
      } catch (e) {}
      return svgStr;
    } catch (e) {
      return "";
    }
  }

  function downloadQrSvgFile(svgStr, slug) {
    if (!svgStr) return;
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (slug || "ceylontable") + "-qr-menu.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function triggerCanvasPngDownload(canvas, filename) {
    canvas.toBlob(function (pngBlob) {
      if (!pngBlob) return;
      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(pngUrl);
    }, "image/png");
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth, maxLines) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = current + " " + words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) break;
      }
    }
    if (lines.length < maxLines) lines.push(current);
    const lastIdx = lines.length - 1;
    while (ctx.measureText(lines[lastIdx]).width > maxWidth && lines[lastIdx].length > 3) {
      lines[lastIdx] = lines[lastIdx].slice(0, -4).trimEnd() + "...";
    }
    return lines;
  }

  function downloadQrPngFile(svgStr, slug, rest) {
    if (!svgStr) return;
    const qrImg = new Image();
    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);

    qrImg.onload = function () {
      const tplImg = new Image();
      tplImg.onload = function () {
        const cfg = QR_CARD_LAYOUT;
        const W = cfg.canvasWidth;
        const H = cfg.canvasHeight;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        // Cover-fit 3:4 template without stretching
        const scale = Math.max(W / tplImg.width, H / tplImg.height);
        const drawW = tplImg.width * scale;
        const drawH = tplImg.height * scale;
        ctx.drawImage(tplImg, (W - drawW) / 2, (H - drawH) / 2, drawW, drawH);

        // Restaurant Name + City Only (No District)
        const restName = (rest && rest.name) ? String(rest.name).trim() : "Digital Menu";
        const restCity = (rest && rest.city) ? String(rest.city).trim() : "";

        ctx.save();
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
        ctx.shadowBlur = 12;

        ctx.textAlign = cfg.title.align || "center";
        ctx.fillStyle = cfg.title.color;
        ctx.font = "800 " + cfg.title.fontSize + "px 'Plus Jakarta Sans', Inter, sans-serif";
        const titleLines = wrapCanvasText(ctx, restName, cfg.title.maxWidth, 2);
        const lineHeight = Math.round(cfg.title.fontSize * 1.15);
        const firstLineY = titleLines.length > 1 ? (cfg.title.y - Math.round(lineHeight / 2)) : cfg.title.y;
        titleLines.forEach(function (line, idx) {
          ctx.fillText(line, cfg.title.x, firstLineY + idx * lineHeight);
        });

        if (restCity) {
          ctx.textAlign = cfg.city.align || "center";
          ctx.fillStyle = cfg.city.color;
          ctx.font = "600 " + cfg.city.fontSize + "px Inter, sans-serif";
          const cityLines = wrapCanvasText(ctx, restCity, cfg.city.maxWidth, 1);
          if (cityLines[0]) ctx.fillText(cityLines[0], cfg.city.x, cfg.city.y);
        }

        if (cfg.caption && cfg.caption.text) {
          ctx.textAlign = "center";
          ctx.fillStyle = cfg.caption.color;
          ctx.font = "600 " + cfg.caption.fontSize + "px Inter, sans-serif";
          ctx.fillText(cfg.caption.text, cfg.caption.x, cfg.caption.y);
        }
        ctx.restore();

        // Crisp white rounded quiet-zone box from QR_CARD_LAYOUT.qrBox
        const qb = cfg.qrBox;
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
        ctx.shadowBlur = 24;
        drawRoundedRectPath(ctx, qb.x, qb.y, qb.size, qb.size, qb.radius);
        ctx.fillStyle = qb.bgColor || "#ffffff";
        ctx.fill();
        ctx.restore();

        ctx.drawImage(qrImg, qb.x + qb.padding, qb.y + qb.padding, qb.size - qb.padding * 2, qb.size - qb.padding * 2);
        URL.revokeObjectURL(svgUrl);
        triggerCanvasPngDownload(canvas, (slug || "ceylontable") + "-qr-table-card.png");
      };

      // Safe fallback to plain white-card export if template fails to load
      tplImg.onerror = function () {
        const size = 600;
        const pad = 48;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(qrImg, pad, pad, size - pad * 2, size - pad * 2);
        URL.revokeObjectURL(svgUrl);
        triggerCanvasPngDownload(canvas, (slug || "ceylontable") + "-qr-menu.png");
      };

      tplImg.src = QR_CARD_LAYOUT.templateSrc;
    };

    qrImg.src = svgUrl;
  }

  function printQrTableCard(rest, svgStr) {
    const sheet = document.getElementById("qrPrintSheet");
    if (!sheet || !rest || !svgStr) return;
    while (sheet.firstChild) sheet.removeChild(sheet.firstChild);

    const card = document.createElement("div");
    card.className = "qr-print-card";

    const bgImg = document.createElement("img");
    bgImg.className = "qr-print-bg";
    bgImg.alt = "";
    bgImg.src = QR_CARD_LAYOUT.templateSrc;
    bgImg.onerror = function () {
      card.classList.add("is-plain-fallback");
      if (bgImg.parentNode) bgImg.parentNode.removeChild(bgImg);
    };
    card.appendChild(bgImg);

    const header = document.createElement("div");
    header.className = "qr-print-header";

    const title = document.createElement("h1");
    title.className = "qr-print-title";
    title.textContent = (rest.name && String(rest.name).trim()) || "Digital Menu";
    header.appendChild(title);

    const cityOnly = (rest.city && String(rest.city).trim()) || "";
    if (cityOnly) {
      const sub = document.createElement("p");
      sub.className = "qr-print-sub";
      sub.textContent = cityOnly;
      header.appendChild(sub);
    }
    card.appendChild(header);

    const box = document.createElement("div");
    box.className = "qr-print-box";
    box.innerHTML = svgStr;
    card.appendChild(box);

    if (QR_CARD_LAYOUT.caption && QR_CARD_LAYOUT.caption.text) {
      const cap = document.createElement("p");
      cap.className = "qr-print-caption";
      cap.textContent = QR_CARD_LAYOUT.caption.text;
      card.appendChild(cap);
    }

    sheet.appendChild(card);

    if (bgImg.complete) {
      window.print();
    } else {
      let printed = false;
      const runPrint = function () {
        if (printed) return;
        printed = true;
        window.print();
      };
      bgImg.addEventListener("load", runPrint, { once: true });
      bgImg.addEventListener("error", runPrint, { once: true });
      setTimeout(runPrint, 600);
    }
  }

  function renderQrCardUI(opts) {
    const rest = state.restaurant;
    const summary = getSubscriptionSummary();
    const panel = document.getElementById(opts.panelId);
    if (!panel) return;

    const hasShop = Boolean(rest && rest.id);
    panel.hidden = !hasShop;
    if (!hasShop) return;

    const slug = getRestaurantSlug(rest);
    const fullUrl = getQrMenuUrl(rest);
    const svgStr = getOrGenerateQrSvg(slug, fullUrl);

    const svgBox = document.getElementById(opts.svgBoxId);
    const frameWrap = svgBox ? svgBox.parentElement : null;
    const lockOverlay = document.getElementById(opts.lockOverlayId);
    const lockText = document.getElementById(opts.lockTextId);
    const upgradeBtn = document.getElementById(opts.upgradeBtnId);

    const isApproved = rest.status === "approved";
    const isHidden = Boolean(rest.is_hidden_by_owner);
    const isPlanEligible = summary.status === "active" && (summary.planCode === "standard" || summary.planCode === "pro");
    const isUnlocked = isApproved && !isHidden && isPlanEligible;

    if (svgBox && svgStr) {
      svgBox.innerHTML = svgStr;
    }
    if (frameWrap) {
      frameWrap.classList.toggle("is-locked", !isUnlocked);
    }
    if (lockOverlay) {
      lockOverlay.hidden = isUnlocked;
    }
    if (lockText) {
      if (!isApproved) lockText.textContent = "Pending Approval";
      else if (isHidden) lockText.textContent = "Shop Hidden";
      else lockText.textContent = "For Standard & Pro users only";
    }
    if (upgradeBtn) {
      upgradeBtn.hidden = !isApproved || isHidden || isPlanEligible;
    }

    [opts.pngBtnId, opts.svgBtnId, opts.printBtnId].forEach(function (id) {
      if (!id) return;
      const b = document.getElementById(id);
      if (b) {
        b.disabled = !isUnlocked || !svgStr;
        b.setAttribute("data-qr-slug", slug);
        b.setAttribute("data-qr-url", fullUrl);
      }
    });
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || "";
  }

  function formatLKR(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-LK");
  }

  function isValidEmailFormat(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  function isHttpsUrl(rawUrl) {
    const val = String(rawUrl || "").trim();
    if (!val) return false;
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function nullIfEmpty(val) {
    const s = String(val === null || val === undefined ? "" : val).trim();
    return s === "" ? null : s;
  }

  function getDishDisplayPrice(dish) {
    if (!dish) return 0;
    if (dish.price !== null && dish.price !== undefined && dish.price !== "" && !Number.isNaN(Number(dish.price))) {
      return Number(dish.price);
    }
    if (Array.isArray(dish.portions) && dish.portions.length > 0 && dish.portions[0] && dish.portions[0].price != null) {
      return Number(dish.portions[0].price) || 0;
    }
    return 0;
  }

  function getPasswordChecks(pw) {
    const val = String(pw || "");
    return {
      len: val.length >= 8,
      upper: /[A-Z]/.test(val),
      lower: /[a-z]/.test(val),
      num: /[0-9]/.test(val)
    };
  }

  function isStrongPassword(pw) {
    const c = getPasswordChecks(pw);
    return c.len && c.upper && c.lower && c.num;
  }

  function updatePasswordChecklist(pw) {
    const checks = getPasswordChecks(pw);
    Object.keys(checks).forEach(function (ruleKey) {
      const ruleEl = document.querySelector("#pwChecklist [data-rule='" + ruleKey + "']");
      if (ruleEl) ruleEl.classList.toggle("is-valid", checks[ruleKey]);
    });
  }

  function stopVerifyPolling() {
    if (verifyPollTimer) {
      clearInterval(verifyPollTimer);
      verifyPollTimer = null;
    }
  }

  function startVerifyPolling() {
    stopVerifyPolling();
    verifyPollTimer = setInterval(async function () {
      if (document.hidden || state.busy || !state.user) return;
      const client = getSupabaseClient();
      if (!client) return;

      try {
        const refreshed = await client.auth.refreshSession();
        const user = (refreshed.data && refreshed.data.session && refreshed.data.session.user) || state.user;
        state.user = user;
        const ownerRes = await fetchOwnerRecord(client, user.id);
        if (ownerRes.row) {
          state.owner = ownerRes.row;
          await applyAuthenticatedOwnerView(client);
        }
      } catch (e) {}
    }, VERIFY_POLL_MS);
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "light" ? "light" : "dark";
    const isDark = state.theme === "dark";

    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#070707" : "#e8eaef");

    const darkChoiceBtn = document.getElementById("settingsThemeDarkBtn");
    const lightChoiceBtn = document.getElementById("settingsThemeLightBtn");
    const headerThemeLabel = document.getElementById("headerThemeToggleLabel");
    if (darkChoiceBtn) darkChoiceBtn.classList.toggle("is-active-choice", isDark);
    if (lightChoiceBtn) lightChoiceBtn.classList.toggle("is-active-choice", !isDark);
    if (headerThemeLabel) headerThemeLabel.textContent = t(isDark ? "themeLightLabel" : "themeDarkLabel");

    if (persist) savePreference(THEME_KEY, state.theme);
  }

  function applyLanguage(lang, persist) {
    state.lang = lang === "si" ? "si" : "en";
    document.documentElement.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    updateWizardStepLabel();
    renderHeaderVisibilityControl();

    if (state.owner) {
      if (normalizeOwnerStatus(state.owner.status) === "verified") {
        renderVerifiedPanel();
      } else {
        renderStatusGateView();
      }
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const isSelected = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    applyTheme(state.theme, false);
    if (persist) savePreference(LANG_KEY, state.lang);
  }

  function showStatus(elementId, message, variant) {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (!message) {
      el.textContent = "";
      el.className = "status-notice";
      el.hidden = true;
      return;
    }
    el.textContent = message;
    el.className = "status-notice is-" + (variant || "info");
    el.hidden = false;
  }

  function updateWizardStepLabel() {
    const labelEl = document.getElementById("wizardStepLabel");
    if (labelEl) labelEl.textContent = t("stepOf").replace("{n}", String(state.wizardStep));
  }

  function setWizardStep(step, shouldFocus) {
    state.wizardStep = step === 3 ? 3 : (step === 2 ? 2 : 1);
    updateWizardStepLabel();

    [1, 2, 3].forEach(function (num) {
      const stepEl = document.getElementById("wizardStep" + num);
      if (stepEl) stepEl.hidden = num !== state.wizardStep;
    });

    if (state.wizardStep === 3) {
      const emailPreview = document.getElementById("wizardStep3EmailValue");
      const confirmBox = document.getElementById("wizardStep3ConfirmBox");
      const sentBox = document.getElementById("wizardStep3SentBox");
      if (emailPreview) {
        emailPreview.textContent = String((document.getElementById("signUpEmail") || {}).value || "").trim() || "—";
      }
      if (confirmBox) confirmBox.hidden = false;
      if (sentBox) sentBox.hidden = true;
    }

    document.querySelectorAll("[data-step-pill]").forEach(function (pill) {
      const pillNum = Number(pill.getAttribute("data-step-pill"));
      pill.classList.toggle("is-active", pillNum <= state.wizardStep);
    });

    showStatus("signUpStatus", "", "info");

    if (shouldFocus) {
      const targetId = state.wizardStep === 1 ? "signUpEmail" : (state.wizardStep === 2 ? "signUpPassword" : "step3SendVerifyBtn");
      const focusEl = document.getElementById(targetId);
      if (focusEl) {
        try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); }
      }
    }
  }

  function switchAuthTab(tab, shouldFocus) {
    state.activeTab = tab === "register" ? "register" : "login";
    const isReg = state.activeTab === "register";

    const authCard = document.getElementById("authCard");
    const loginPanel = document.getElementById("loginTabPanel");
    const regPanel = document.getElementById("registrationTabPanel");

    if (loginPanel) loginPanel.hidden = isReg;
    if (regPanel) regPanel.hidden = !isReg;

    document.querySelectorAll("[data-auth-tab]").forEach(function (btn) {
      const active = btn.getAttribute("data-auth-tab") === state.activeTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (isReg && shouldFocus && authCard && typeof authCard.scrollIntoView === "function") {
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      authCard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    if (shouldFocus) {
      const targetId = isReg ? (state.wizardStep === 1 ? "signUpEmail" : "signUpPassword") : "signInEmail";
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        try { targetEl.focus({ preventScroll: true }); } catch (e) { targetEl.focus(); }
      }
    }
  }

  function hasVerifiedSession() {
    return Boolean(
      state.user &&
      state.user.id &&
      state.user.email_confirmed_at &&
      state.owner &&
      normalizeOwnerStatus(state.owner.status) === "verified"
    );
  }

  function isAccountComplete() {
    return Boolean(
      state.owner &&
      String(state.owner.full_name || "").trim() &&
      String(state.owner.phone || "").trim()
    );
  }

  function openWhatsAppRequest(action, extraLabel) {
    // TODO: Replace 94712345678 and placeholder text with real CeylonTable admin WhatsApp number/copy.
    const adminWaNumber = "94712345678";
    const shopName = (state.restaurant && state.restaurant.name) || "My Restaurant";
    const idx = (state.restaurant && state.restaurant.index_number) || (state.owner && state.owner.index_number) || "N/A";
    let msg = "Hi CeylonTable Admin, requesting support for " + shopName + " (Index: " + idx + ").";
    if (action === "restaurant-request") {
      const isApproved = Boolean(state.restaurant && state.restaurant.status === "approved");
      msg = isApproved
        ? ("Hi CeylonTable Admin, I would like to request an edit for my restaurant: " + shopName + " (Index: " + idx + ").")
        : ("Hi CeylonTable Admin, please review and approve my restaurant: " + shopName + " (Index: " + idx + ").");
    } else if (action === "package-request") {
      msg = "Hi CeylonTable Admin, I want to activate/renew the " + (extraLabel || "Basic") + " package for " + shopName + " (Index: " + idx + ").";
    }
    window.open("https://wa.me/" + adminWaNumber + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function switchPanelSection(sectionKey) {
    const valid = ["overview", "account", "restaurant", "menu", "packages", "support", "settings"];
    if (valid.indexOf(sectionKey) === -1) sectionKey = "overview";
    if (sectionKey === "restaurant" && !isAccountComplete()) {
      showStatus("panelAccountAlert", t("errAccountIncomplete"), "error");
      sectionKey = "account";
    }
    state.activeSection = sectionKey;

    const sections = {
      overview: document.getElementById("panelSectionOverview"),
      account: document.getElementById("panelSectionAccount"),
      restaurant: document.getElementById("panelSectionRestaurant"),
      menu: document.getElementById("panelSectionMenu"),
      packages: document.getElementById("panelSectionPackages"),
      support: document.getElementById("panelSectionSupport"),
      settings: document.getElementById("panelSectionSettings")
    };

    Object.keys(sections).forEach(function (k) {
      if (sections[k]) sections[k].hidden = k !== sectionKey;
    });

    document.querySelectorAll("[data-panel-section]").forEach(function (btn) {
      const active = btn.getAttribute("data-panel-section") === sectionKey;
      btn.classList.toggle("is-active", active);
      if (btn.hasAttribute("aria-selected")) btn.setAttribute("aria-selected", String(active));
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", String(active));
    });
  }

  function bindPasswordToggles() {
    document.querySelectorAll("[data-toggle-pw]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-toggle-pw");
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;

        const willShow = input.type === "password";
        input.type = willShow ? "text" : "password";
        btn.setAttribute("aria-pressed", String(willShow));
        btn.setAttribute("aria-label", willShow ? t("hidePwAria") : t("showPwAria"));

        const eyeIcon = btn.querySelector(".icon-eye");
        const eyeOffIcon = btn.querySelector(".icon-eye-off");
        if (eyeIcon) eyeIcon.hidden = willShow;
        if (eyeOffIcon) eyeOffIcon.hidden = !willShow;
      });
    });
  }

  function isRlsOrForbiddenError(err) {
    return Boolean(err && (err.status === 403 || err.code === "42501"));
  }

  // Read-only lookup: NEVER auto-inserts deleted rows from client side
  async function fetchOwnerRecord(client, userId) {
    if (!client || !userId) return { row: null, errorKey: "errOwnerSyncFailed" };

    const existingRes = await client
      .from("owners")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    if (existingRes.error && existingRes.error.code !== "PGRST116") {
      return {
        row: null,
        errorKey: isRlsOrForbiddenError(existingRes.error) ? "errOwnerRls" : "errOwnerSyncFailed"
      };
    }

    if (!existingRes.data) {
      return { row: null, errorKey: "errOwnerSyncFailed" };
    }

    return { row: existingRes.data, errorKey: null };
  }

  async function loadDashboardData(client) {
    if (!client || !state.owner) return;

    const [restRes, plansRes] = await Promise.all([
      client
        .from("restaurants")
        .select("*")
        .eq("owner_id", state.owner.id)
        .maybeSingle(),
      client
        .from("plans")
        .select("plan_code, billing_cycle, name, price_lkr, offer_price_lkr, offer_label, offer_starts_at, offer_ends_at, promo_note, dish_limit, features, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
    ]);

    if (!plansRes.error && Array.isArray(plansRes.data)) {
      state.plans = plansRes.data;
    }

    state.restaurant = restRes.data || null;
    state.subscription = null;
    state.dishes = [];

    if (state.restaurant && state.restaurant.id) {
      const [subRes, dishRes] = await Promise.all([
        client
          .from("subscriptions")
          .select("*")
          .eq("restaurant_id", state.restaurant.id)
          .order("created_at", { ascending: false })
          .limit(5),
        client
          .from("dishes")
          .select("*")
          .eq("restaurant_id", state.restaurant.id)
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: true })
      ]);

      if (!subRes.error && Array.isArray(subRes.data) && subRes.data.length > 0) {
        const nowMs = Date.now();
        const activeSub = subRes.data.find(function (s) {
          return s.status === "active" && (!s.expires_at || new Date(s.expires_at).getTime() > nowMs);
        });
        const nonPendingSub = subRes.data.find(function (s) {
          return s.status !== "pending_payment";
        });
        state.subscription = activeSub || nonPendingSub || null;
      }

      if (!dishRes.error && Array.isArray(dishRes.data)) {
        state.dishes = dishRes.data;
      }
    }
  }

  function renderHeaderVisibilityControl() {
    const wrap = document.getElementById("headerVisibilityControls");
    const badge = document.getElementById("headerShopVisibilityBadge");
    const btn = document.getElementById("headerHideShopBtn");
    const mobileRow = document.getElementById("mobileDrawerVisibilityRow");
    const mobileBadge = document.getElementById("mobileDrawerVisBadge");
    const mobileBtn = document.getElementById("mobileDrawerHideShopBtn");
    if (!wrap || !badge || !btn) return;

    const hasShop = Boolean(hasVerifiedSession() && state.restaurant && state.restaurant.id);
    if (!hasShop) {
      wrap.hidden = true;
      if (mobileRow) mobileRow.hidden = true;
      return;
    }

    wrap.hidden = false;
    if (mobileRow) mobileRow.hidden = false;

    const isHidden = Boolean(state.restaurant.is_hidden_by_owner);
    const isApproved = state.restaurant.status === "approved";
    const badgeText = isHidden ? t("shopHiddenBadge") : t("shopLiveBadge");
    const badgeClass = "guide-badge " + (isHidden ? "badge-unavail" : "badge-avail");
    const actionLabel = isHidden ? t("unhideShopBtn") : t("hideShopBtn");

    [badge, mobileBadge].forEach(function (b) {
      if (!b) return;
      b.textContent = badgeText;
      b.className = badgeClass;
    });

    [btn, mobileBtn].forEach(function (b) {
      if (!b) return;
      b.classList.toggle("is-hidden-shop", isHidden);
      b.setAttribute("aria-checked", String(!isHidden));
      b.setAttribute("aria-label", actionLabel);
      b.title = actionLabel;
      b.disabled = !isApproved;
    });
  }

  function setFieldLocked(el, locked) {
    if (!el) return;
    el.readOnly = locked;
    el.disabled = locked;
    el.classList.toggle("is-locked", locked);
  }

  function renderAccountAndShopForms() {
    const owner = state.owner || {};
    const restaurant = state.restaurant;

    const titleText = (restaurant && restaurant.name) || "Owner Panel";
    const titleEl = document.getElementById("panelShopTitle");
    const mobileTitleEl = document.getElementById("panelMobileShopTitle");
    const emailSideEl = document.getElementById("panelOwnerEmail");
    if (titleEl) titleEl.textContent = titleText;
    if (mobileTitleEl) mobileTitleEl.textContent = titleText;
    if (emailSideEl) emailSideEl.textContent = owner.email || (state.user && state.user.email) || "";

    const setVal = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.value = val || "";
    };

    const rawAccNum =
      (owner.account_number !== null && owner.account_number !== undefined && owner.account_number !== "")
        ? owner.account_number
        : ((owner.index_number !== null && owner.index_number !== undefined && owner.index_number !== "") ? owner.index_number : "");
    const formattedAccNum = rawAccNum !== "" ? ("Acc-" + String(rawAccNum)) : "";
    setVal("panelAccountNumber", formattedAccNum || "—");
    const copyAccBtn = document.getElementById("copyOwnerAccNumBtn");
    if (copyAccBtn) {
      copyAccBtn.disabled = !formattedAccNum;
      copyAccBtn.setAttribute("data-copy-value", formattedAccNum);
    }

    const isAccountLocked = isAccountComplete();
    const accDraft = !isAccountLocked ? loadFormDraft("account") : null;
    setVal("panelAccountEmail", owner.email || (state.user && state.user.email) || "");
    setVal("panelOwnerName", isAccountLocked ? (owner.full_name || "") : ((accDraft && accDraft.full_name) || owner.full_name || ""));
    setVal("panelOwnerPhone", isAccountLocked ? (owner.phone || "") : ((accDraft && accDraft.phone) || owner.phone || ""));

    setFieldLocked(document.getElementById("panelOwnerName"), isAccountLocked);
    setFieldLocked(document.getElementById("panelOwnerPhone"), isAccountLocked);

    const saveAccBtn = document.getElementById("panelSaveAccountBtn");
    const accLockNote = document.getElementById("panelAccountLockNote");
    if (saveAccBtn) saveAccBtn.hidden = isAccountLocked;
    if (accLockNote) accLockNote.hidden = !isAccountLocked;

    document.querySelectorAll("[data-panel-section='restaurant'], [data-jump-section='restaurant']").forEach(function (btn) {
      btn.disabled = !isAccountLocked;
      btn.setAttribute("aria-disabled", String(!isAccountLocked));
    });

    const isShopLocked = Boolean(restaurant && restaurant.id);
    const shopDraft = !isShopLocked ? loadFormDraft("shop") : null;
    const pickShop = function (dbVal, draftKey, fallback) {
      if (isShopLocked) return dbVal || "";
      if (shopDraft && shopDraft[draftKey] !== undefined && shopDraft[draftKey] !== "") return shopDraft[draftKey];
      return dbVal || fallback || "";
    };

    setVal("panelShopName", pickShop(restaurant && restaurant.name, "name", ""));
    setVal("panelShopDistrict", pickShop(restaurant && restaurant.district, "district", ""));
    setVal("panelShopCity", pickShop(restaurant && restaurant.city, "city", ""));
    setVal("panelShopPhone", pickShop(restaurant && restaurant.phone, "phone", owner.phone));
    const openVal = pickShop(restaurant && restaurant.opening_hours, "opening_hours", "");
    const closeVal = pickShop(restaurant && restaurant.closing_hours, "closing_hours", "");
    setVal("panelShopOpeningHours", openVal);
    setVal("panelShopClosingHours", closeVal);
    setVal("panelShopOpeningTimePicker", parseTime12To24(openVal));
    setVal("panelShopClosingTimePicker", parseTime12To24(closeVal));
    setVal("panelShopAddress", pickShop(restaurant && restaurant.address, "address", ""));
    setVal("panelShopMaps", pickShop(restaurant && restaurant.maps_url, "maps_url", ""));
    setVal("panelShopDescription", String(pickShop(restaurant && restaurant.description, "description", "")).slice(0, 300));
    updateShopDescCounter();

    [
      "panelShopName",
      "panelShopDistrict",
      "panelShopCity",
      "panelShopPhone",
      "panelShopOpeningHours",
      "panelShopOpeningTimePicker",
      "panelShopClosingHours",
      "panelShopClosingTimePicker",
      "panelShopAddress",
      "panelShopMaps",
      "panelShopDescription"
    ].forEach(function (id) {
      setFieldLocked(document.getElementById(id), isShopLocked);
    });

    const isApprovedShop = Boolean(restaurant && restaurant.status === "approved");
    const shopBadge = document.getElementById("panelShopStatusBadge");
    if (shopBadge) {
      shopBadge.textContent = restaurant ? String(restaurant.status || "pending").toUpperCase() : "NEW";
      shopBadge.className = "guide-badge " + (isApprovedShop ? "badge-avail" : (restaurant && restaurant.status === "suspended" ? "badge-unavail" : (restaurant ? "badge-amber" : "")));
    }

    const summaryWrap = document.getElementById("shopProfileSummaryHeader");
    if (summaryWrap) {
      summaryWrap.hidden = !isShopLocked;
      if (isShopLocked) {
        const coverEl = document.getElementById("shopSummaryCover");
        const nameEl = document.getElementById("shopSummaryName");
        const idxEl = document.getElementById("shopSummaryIndexNum");
        const copyIdxBtn = document.getElementById("copyShopIndexBtn");
        const webEl = document.getElementById("shopSummaryWebLink");
        const copyWebBtn = document.getElementById("copyShopWebLinkBtn");
        const shareWebBtn = document.getElementById("shareShopWebLinkBtn");
        const ratingPill = document.getElementById("shopSummaryRatingPill");
        const mapsPill = document.getElementById("shopSummaryMapsPill");
        const phonePill = document.getElementById("shopSummaryPhonePill");
        const phoneText = document.getElementById("shopSummaryPhoneText");

        const fallbackSvg = createPlaceholderCoverSvg(restaurant.name || "Restaurant");
        if (coverEl) {
          coverEl.onerror = function () {
            coverEl.onerror = null;
            coverEl.src = fallbackSvg;
          };
          coverEl.src = (isApprovedShop && restaurant.cover_image) ? restaurant.cover_image : fallbackSvg;
        }
        if (nameEl) nameEl.textContent = restaurant.name || "—";

        const idxStr = restaurant.index_number ? String(restaurant.index_number) : "";
        if (idxEl) idxEl.textContent = idxStr || "—";
        if (copyIdxBtn) {
          copyIdxBtn.disabled = !idxStr;
          copyIdxBtn.setAttribute("data-copy-value", idxStr);
        }

        const subSummary = getSubscriptionSummary();
        const isQrPlan = subSummary.status === "active" && (subSummary.planCode === "standard" || subSummary.planCode === "pro");
        const isQrActive = isApprovedShop && !restaurant.is_hidden_by_owner && isQrPlan;
        const fullQrUrl = getQrMenuUrl(restaurant);
        const shortQrUrl = getQrShortUrl(restaurant);

        if (webEl) {
          webEl.textContent = isQrActive ? shortQrUrl : (isApprovedShop && !isQrPlan ? "Standard & Pro only" : (shortQrUrl || "—"));
          webEl.href = isQrActive ? fullQrUrl : "#";
          webEl.classList.toggle("is-disabled", !isQrActive);
        }
        if (copyWebBtn) {
          copyWebBtn.disabled = !isQrActive;
          copyWebBtn.setAttribute("data-copy-value", isQrActive ? fullQrUrl : "");
        }
        if (shareWebBtn) {
          shareWebBtn.disabled = !isQrActive;
          shareWebBtn.setAttribute("data-share-url", isQrActive ? fullQrUrl : "");
          shareWebBtn.setAttribute("data-share-title", restaurant.name || "CeylonTable");
        }

        renderQrCardUI({
          panelId: "shopQrPanel",
          svgBoxId: "shopQrSvgBox",
          lockOverlayId: "shopQrLockOverlay",
          lockTextId: "shopQrLockText",
          upgradeBtnId: "shopQrUpgradeBtn",
          pngBtnId: "shopQrPngBtn",
          svgBtnId: "shopQrSvgBtn",
          printBtnId: "shopQrPrintBtn"
        });

        if (ratingPill) {
          const ratingVal = Number(restaurant.rating);
          if (Number.isFinite(ratingVal) && ratingVal > 0) {
            ratingPill.textContent = "\u2605 " + ratingVal.toFixed(1) + " (Google)";
            ratingPill.hidden = false;
          } else {
            ratingPill.hidden = true;
          }
        }
        if (mapsPill) {
          const hasMaps = isHttpsUrl(restaurant.maps_url);
          mapsPill.hidden = !hasMaps;
          mapsPill.href = hasMaps ? restaurant.maps_url : "#";
        }
        if (phonePill && phoneText) {
          const ph = String(restaurant.phone || "").trim();
          phonePill.hidden = !ph;
          phoneText.textContent = ph;
          phonePill.href = ph ? ("tel:" + ph.replace(/\s+/g, "")) : "#";
        }
      }
    }

    const saveShopBtn = document.getElementById("panelSaveShopBtn");
    const shopLockNote = document.getElementById("panelShopLockNote");
    const waReqBtn = document.getElementById("panelShopWaRequestBtn");
    if (saveShopBtn) saveShopBtn.hidden = isShopLocked;
    if (shopLockNote) shopLockNote.hidden = !isShopLocked;
    if (waReqBtn) {
      waReqBtn.hidden = !isShopLocked;
      waReqBtn.textContent = isApprovedShop ? t("waRequestEditBtn") : t("waRequestApprovalBtn");
    }
  }

  function setDishPricingMode(mode) {
    const activeMode = mode === "single" ? "single" : "portions";
    const modeInput = document.getElementById("ownerDishPricingModeInput");
    const singleGroup = document.getElementById("ownerDishSinglePriceGroup");
    const portionsGroup = document.getElementById("ownerDishPortionsGroup");
    if (modeInput) modeInput.value = activeMode;
    if (singleGroup) singleGroup.hidden = activeMode !== "single";
    if (portionsGroup) portionsGroup.hidden = activeMode !== "portions";

    document.querySelectorAll("#ownerDishPricingModeToggle .pricing-mode-btn").forEach(function (btn) {
      const selected = btn.getAttribute("data-pricing-mode") === activeMode;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
  }

  function openOwnerDishModal(dishId) {
    const modal = document.getElementById("ownerDishModal");
    if (!modal) return;
    if (!hasVerifiedSession()) {
      showStatus("panelMenuAlert", t("errSessionRequired"), "error");
      return;
    }
    const limit = getUnlockedSlotLimit();
    if (limit === 0) {
      showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
      return;
    }
    const dish = dishId ? state.dishes.find(function (d) { return String(d.id) === String(dishId); }) : null;
    if (!dish && state.dishes.length >= limit) {
      showStatus("panelMenuAlert", t("menuLimitReached"), "error");
      return;
    }
    state.editingDishId = dish ? dish.id : null;

    const titleEl = document.getElementById("ownerDishModalTitle");
    if (titleEl) titleEl.textContent = dish ? t("editDishModalTitle") : t("addDishModalTitle");

    const setVal = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };

    setVal("ownerDishIdInput", dish ? String(dish.id) : "");
    setVal("ownerDishNameInput", dish ? (dish.name || "") : "");
    setVal("ownerDishCategoryInput", dish && dish.category ? dish.category : "Rice & Curry");
    setVal("ownerDishDescInput", dish ? (dish.description || "") : "");

    const portions = dish && Array.isArray(dish.portions) ? dish.portions : [];
    const mode = dish && dish.pricing_mode === "single" ? "single" : "portions";
    setDishPricingMode(mode);

    setVal("ownerDishSinglePriceInput", dish && dish.price != null ? String(dish.price) : "");
    setVal("ownerDishPortion1LabelInput", portions[0] && portions[0].label ? portions[0].label : "Normal");
    setVal("ownerDishNormalPriceInput", portions[0] && portions[0].price != null ? String(portions[0].price) : "");
    setVal("ownerDishPortion2LabelInput", portions[1] && portions[1].label ? portions[1].label : "Full");
    setVal("ownerDishFullPriceInput", portions[1] && portions[1].price != null ? String(portions[1].price) : "");

    showStatus("ownerDishFormAlert", "", "info");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const nameInput = document.getElementById("ownerDishNameInput");
    if (nameInput) nameInput.focus();
  }

  function closeOwnerDishModal() {
    const modal = document.getElementById("ownerDishModal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
    state.editingDishId = null;
  }

  function getUnlockedSlotLimit() {
    const sub = state.subscription;
    if (!sub || sub.status !== "active") return 0;
    if (sub.expires_at && new Date(sub.expires_at).getTime() <= Date.now()) return 0;
    const limit = Number(sub.dish_limit);
    if (Number.isFinite(limit) && limit > 0) return limit;
    const tier = String(sub.plan_code || "").toLowerCase();
    if (tier === "pro") return 30;
    if (tier === "standard") return 20;
    if (tier === "basic") return 10;
    return 0;
  }

  function renderMenuItemsList() {
    const navBadge = document.getElementById("panelMenuCountBadge");
    const totalBadge = document.getElementById("panelMenuTotalBadge");
    const addDishBtn = document.getElementById("panelMenuAddDishBtn");
    const lockedNotice = document.getElementById("panelMenuLockedNotice");
    const slotsWrap = document.getElementById("panelMenuSlotsContainer");

    const hasShop = Boolean(state.restaurant && state.restaurant.id);
    const shopApproved = Boolean(hasShop && state.restaurant.status === "approved");
    const unlockedLimit = getUnlockedSlotLimit();

    if (navBadge) navBadge.textContent = String(state.dishes.length);
    if (totalBadge) totalBadge.textContent = state.dishes.length + " / " + unlockedLimit;
    if (addDishBtn) addDishBtn.disabled = !shopApproved || unlockedLimit === 0 || state.dishes.length >= unlockedLimit;

    if (!hasShop) {
      if (lockedNotice) {
        lockedNotice.textContent = t("menuNeedShopHint");
        lockedNotice.hidden = false;
      }
      if (slotsWrap) slotsWrap.hidden = true;
      return;
    }

    if (!shopApproved) {
      if (lockedNotice) {
        lockedNotice.textContent = t("menuNeedShopApproval");
        lockedNotice.hidden = false;
      }
      if (slotsWrap) slotsWrap.hidden = true;
      return;
    }

    const isPlanExpired = Boolean(
      state.subscription &&
      (state.subscription.status === "expired" ||
        (state.subscription.status === "active" && state.subscription.expires_at && new Date(state.subscription.expires_at).getTime() <= Date.now()))
    );

    if (unlockedLimit === 0) {
      if (lockedNotice) {
        lockedNotice.textContent = isPlanExpired ? t("menuExpiredNotice") : t("menuNeedActivePkg");
        lockedNotice.hidden = false;
      }
      if (slotsWrap) slotsWrap.hidden = state.dishes.length === 0;
      if (state.dishes.length === 0) return;
    } else {
      if (lockedNotice) lockedNotice.hidden = true;
      if (slotsWrap) slotsWrap.hidden = false;
    }

    const tiers = [
      { gridId: "slotsGridBasic", badgeId: "tierBasicBadge", start: 0, end: 10 },
      { gridId: "slotsGridStandard", badgeId: "tierStandardBadge", start: 10, end: 20 },
      { gridId: "slotsGridPro", badgeId: "tierProBadge", start: 20, end: 30 }
    ];

    tiers.forEach(function (tier) {
      const grid = document.getElementById(tier.gridId);
      const badge = document.getElementById(tier.badgeId);
      if (!grid) return;

      while (grid.firstChild) grid.removeChild(grid.firstChild);
      let filledCount = 0;
      const tierUnlocked = unlockedLimit >= tier.end;

      for (let idx = tier.start; idx < tier.end; idx++) {
        const dish = state.dishes[idx] || null;
        if (dish) filledCount += 1;

        const card = document.createElement("article");
        const slotNum = idx + 1;

        if (!tierUnlocked && !dish) {
          card.className = "menu-slot-card is-locked";
          const top = document.createElement("div");
          top.className = "slot-card-top";
          const numSpan = document.createElement("span");
          numSpan.className = "slot-number";
          numSpan.textContent = "Slot #" + slotNum;
          top.appendChild(numSpan);
          card.appendChild(top);

          const msg = document.createElement("span");
          msg.className = "slot-locked-text";
          msg.textContent = "Locked — Upgrade package to unlock";
          card.appendChild(msg);
          card.addEventListener("click", function () {
            if (unlockedLimit === 0) {
              showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
            }
          });
          grid.appendChild(card);
          continue;
        }

        if (!dish) {
          card.className = "menu-slot-card is-empty";
          card.setAttribute("role", "button");
          card.setAttribute("tabindex", "0");
          const top = document.createElement("div");
          top.className = "slot-card-top";
          const numSpan = document.createElement("span");
          numSpan.className = "slot-number";
          numSpan.textContent = "Slot #" + slotNum;
          top.appendChild(numSpan);
          card.appendChild(top);

          const cta = document.createElement("span");
          cta.className = "slot-empty-cta";
          cta.textContent = "+ Add Dish";
          card.appendChild(cta);

          card.addEventListener("click", function () {
            if (unlockedLimit === 0) {
              showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
              return;
            }
            openOwnerDishModal("");
          });
          card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (unlockedLimit === 0) {
                showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
                return;
              }
              openOwnerDishModal("");
            }
          });
          grid.appendChild(card);
          continue;
        }

        const hasDishImg = Boolean(dish.image_url && String(dish.image_url).trim());
        card.className = "menu-slot-card is-filled" + (unlockedLimit === 0 ? " is-locked" : "") + (hasDishImg ? " has-bg-image" : "");

        if (hasDishImg) {
          const bgImg = document.createElement("img");
          bgImg.className = "slot-bg-img";
          bgImg.loading = "lazy";
          bgImg.alt = "";
          bgImg.src = dish.image_url;

          const bgOverlay = document.createElement("div");
          bgOverlay.className = "slot-bg-overlay";
          bgOverlay.setAttribute("aria-hidden", "true");

          bgImg.onerror = function () {
            bgImg.onerror = null;
            card.classList.remove("has-bg-image");
            if (bgImg.parentNode) bgImg.parentNode.removeChild(bgImg);
            if (bgOverlay.parentNode) bgOverlay.parentNode.removeChild(bgOverlay);
          };

          card.appendChild(bgImg);
          card.appendChild(bgOverlay);
        }

        const top = document.createElement("div");
        top.className = "slot-card-top";

        const numSpan = document.createElement("span");
        numSpan.className = "slot-number";
        numSpan.textContent = "Slot #" + slotNum + " \u2022 " + (dish.category || "Dish");
        top.appendChild(numSpan);

        card.appendChild(top);

        const title = document.createElement("h4");
        title.className = "menu-item-name";
        title.textContent = dish.name || "Dish";
        card.appendChild(title);

        if (dish.description) {
          const desc = document.createElement("p");
          desc.className = "menu-item-meta";
          desc.textContent = dish.description;
          card.appendChild(desc);
        }

        const pills = document.createElement("div");
        pills.className = "slot-price-pills";
        if (dish.pricing_mode === "portions" && Array.isArray(dish.portions) && dish.portions.length > 0) {
          dish.portions.forEach(function (p) {
            const pill = document.createElement("span");
            pill.className = "slot-price-pill";
            pill.textContent = (p.label || "Portion") + ": " + formatLKR(p.price || 0);
            pills.appendChild(pill);
          });
        } else {
          const pill = document.createElement("span");
          pill.className = "slot-price-pill";
          pill.textContent = formatLKR(getDishDisplayPrice(dish));
          pills.appendChild(pill);
        }
        card.appendChild(pills);

        const actions = document.createElement("div");
        actions.className = "menu-item-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-outline btn-sm";
        editBtn.textContent = "Edit";
        editBtn.disabled = unlockedLimit === 0;
        editBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          if (unlockedLimit === 0) {
            showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
            return;
          }
          openOwnerDishModal(dish.id);
        });
        actions.appendChild(editBtn);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger-outline btn-sm";
        delBtn.textContent = "Delete";
        delBtn.disabled = unlockedLimit === 0;
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          if (unlockedLimit === 0) {
            showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
            return;
          }
          deleteDish(dish);
        });
        actions.appendChild(delBtn);

        if (unlockedLimit === 0) {
          card.addEventListener("click", function () {
            showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
          });
        }

        card.appendChild(actions);
        grid.appendChild(card);
      }

      if (badge) {
        badge.textContent = tierUnlocked ? (filledCount + " / 10") : "Locked";
      }
    });
  }

  function getSubscriptionSummary() {
    const sub = state.subscription;
    const isExpired = Boolean(
      sub &&
      (sub.status === "expired" ||
        (sub.status === "active" && sub.expires_at && new Date(sub.expires_at).getTime() <= Date.now()))
    );
    const status = !sub ? "none" : (isExpired ? "expired" : (sub.status === "active" ? "active" : "none"));
    const planCode = sub && sub.plan_code ? String(sub.plan_code).toLowerCase() : "none";
    const planName = planCode === "none" ? "None" : (planCode.charAt(0).toUpperCase() + planCode.slice(1));
    const totalDays = sub && sub.billing_cycle === "yearly" ? 365 : 30;

    let remainingDays = 0;
    let progressPct = 0;
    if (status === "active") {
      if (sub && sub.expires_at) {
        remainingDays = Math.max(Math.ceil((new Date(sub.expires_at).getTime() - Date.now()) / 86400000), 0);
      } else {
        remainingDays = totalDays;
      }
      progressPct = Math.min(100, Math.max(6, Math.round((remainingDays / totalDays) * 100)));
    } else if (status === "expired") {
      progressPct = 100;
    }

    return {
      sub: sub,
      status: status,
      planCode: planCode,
      planName: planName,
      remainingDays: remainingDays,
      progressPct: progressPct,
      expiresDate: sub && sub.expires_at ? String(sub.expires_at).slice(0, 10) : "—",
      dishLimit: getUnlockedSlotLimit()
    };
  }

  function renderPackagesSection() {
    const summary = getSubscriptionSummary();
    state.selectedPackage = summary.planCode;

    const shopApproved = Boolean(state.restaurant && state.restaurant.id && state.restaurant.status === "approved");
    const dishLimitLabel = summary.sub && summary.sub.dish_limit ? " (" + summary.sub.dish_limit + " slots)" : "";

    let daysLabel = "—";
    if (summary.status === "active") {
      daysLabel = summary.remainingDays + " days (Exp: " + summary.expiresDate + ")";
    } else if (summary.status === "expired") {
      daysLabel = "Expired (" + summary.expiresDate + ")";
    }

    const nameEl = document.getElementById("activePackageName");
    const daysEl = document.getElementById("activePackageDays");
    const statusBadge = document.getElementById("activePackageStatus");
    const progressEl = document.getElementById("packageProgressBar");

    if (nameEl) {
      nameEl.textContent = summary.planCode === "none" ? "None" : (summary.planName + dishLimitLabel);
    }
    if (daysEl) daysEl.textContent = daysLabel;
    if (statusBadge) {
      statusBadge.textContent =
        summary.status === "active" ? t("pkgStatusActive") :
        summary.status === "expired" ? t("pkgStatusExpired") : t("pkgStatusNone");
      statusBadge.className = "guide-badge " + (summary.status === "active" ? "badge-avail" : (summary.status === "expired" ? "badge-unavail" : ""));
    }
    if (progressEl) {
      progressEl.style.width = summary.progressPct + "%";
      progressEl.classList.toggle("is-expired", summary.status === "expired");
    }

    if (!shopApproved) {
      showStatus("panelPackageNotice", t("pkgNeedApprovedShop"), "info");
    } else {
      showStatus("panelPackageNotice", t("pkgPendingNotice"), "info");
    }

    const FALLBACK_OWNER_PLANS = [
      { plan_code: "basic", billing_cycle: "monthly", name: "Basic", price_lkr: 1000, dish_limit: 10, qr_unlocked: false, features: [t("pkgBasicF1"), t("pkgBasicF2"), t("pkgBasicF3")] },
      { plan_code: "standard", billing_cycle: "monthly", name: "Standard", price_lkr: 1800, dish_limit: 20, qr_unlocked: true, features: [t("pkgStdF1"), t("pkgStdF2"), t("pkgStdF3")] },
      { plan_code: "pro", billing_cycle: "monthly", name: "Pro", price_lkr: 3000, dish_limit: 30, qr_unlocked: true, features: [t("pkgProF1"), t("pkgProF2"), t("pkgProF3")] },
      { plan_code: "basic", billing_cycle: "yearly", name: "Basic", price_lkr: 10000, dish_limit: 10, qr_unlocked: false, features: [t("pkgBasicF1"), t("pkgBasicF2"), t("pkgBasicF3")] },
      { plan_code: "standard", billing_cycle: "yearly", name: "Standard", price_lkr: 18000, dish_limit: 20, qr_unlocked: true, features: [t("pkgStdF1"), t("pkgStdF2"), t("pkgStdF3")] },
      { plan_code: "pro", billing_cycle: "yearly", name: "Pro", price_lkr: 30000, dish_limit: 30, qr_unlocked: true, features: [t("pkgProF1"), t("pkgProF2"), t("pkgProF3")] }
    ];

    const sourcePlans = (Array.isArray(state.plans) && state.plans.length > 0) ? state.plans : FALLBACK_OWNER_PLANS;

    function isOwnerPlanOfferActive(plan) {
      if (plan.offer_price_lkr === null || plan.offer_price_lkr === undefined || plan.offer_price_lkr === "") return false;
      const offerNum = Number(plan.offer_price_lkr);
      if (!Number.isFinite(offerNum) || offerNum < 0) return false;
      const nowMs = Date.now();
      if (plan.offer_starts_at && nowMs < new Date(plan.offer_starts_at).getTime()) return false;
      if (plan.offer_ends_at && nowMs > new Date(plan.offer_ends_at).getTime()) return false;
      return true;
    }

    function renderOwnerPlanGrid(gridId, cycle) {
      const grid = document.getElementById(gridId);
      if (!grid) return;
      while (grid.firstChild) grid.removeChild(grid.firstChild);

      const filtered = sourcePlans.filter(function (p) {
        const c = String(p.billing_cycle || "monthly").toLowerCase();
        return cycle === "yearly" ? (c === "yearly" || c === "yr") : (c !== "yearly" && c !== "yr");
      });

      filtered.forEach(function (plan) {
        const code = String(plan.plan_code || "basic").toLowerCase();
        const isCurrent = code === summary.planCode && summary.status === "active" &&
          String((summary.sub && summary.sub.billing_cycle) || "monthly").toLowerCase() === cycle;
        const hasOffer = isOwnerPlanOfferActive(plan);
        const isQr = typeof plan.qr_unlocked === "boolean" ? plan.qr_unlocked : (code === "standard" || code === "pro");
        const unitSuffix = cycle === "yearly" ? "/ yr" : "/ mo";

        const card = document.createElement("article");
        card.className = "package-card" + (isCurrent ? " is-current" : "") + (hasOffer ? " is-offer" : "");

        if (hasOffer) {
          const ribbon = document.createElement("div");
          ribbon.className = "package-offer-ribbon";
          ribbon.textContent = plan.offer_label ? String(plan.offer_label) : "OFFER";
          card.appendChild(ribbon);
        }

        const head = document.createElement("div");
        head.className = "package-card-head";

        const nameEl = document.createElement("h3");
        nameEl.className = "package-name";
        nameEl.textContent = plan.name || (code.charAt(0).toUpperCase() + code.slice(1));

        const priceWrap = document.createElement("div");
        priceWrap.className = "package-price-wrap";
        if (hasOffer) {
          const strike = document.createElement("s");
          strike.className = "package-price-strike";
          strike.textContent = formatLKR(plan.price_lkr);
          priceWrap.appendChild(strike);
        }
        const priceEl = document.createElement("span");
        priceEl.className = "package-price" + (hasOffer ? " is-offer" : "");
        priceEl.textContent = formatLKR(hasOffer ? plan.offer_price_lkr : plan.price_lkr) + " ";
        const unitEl = document.createElement("small");
        unitEl.textContent = unitSuffix;
        priceEl.appendChild(unitEl);
        priceWrap.appendChild(priceEl);

        head.appendChild(nameEl);
        head.appendChild(priceWrap);
        card.appendChild(head);

        if (hasOffer && plan.promo_note) {
          const promoEl = document.createElement("p");
          promoEl.className = "package-promo-note";
          promoEl.textContent = String(plan.promo_note);
          card.appendChild(promoEl);
        }

        const metaPills = document.createElement("div");
        metaPills.className = "package-meta-pills";
        const slotPill = document.createElement("span");
        slotPill.className = "pkg-slot-pill";
        slotPill.textContent = Number(plan.dish_limit || 0) + " " + t("slotsUnit");
        metaPills.appendChild(slotPill);

        const qrPill = document.createElement("span");
        qrPill.className = "pkg-qr-pill" + (isQr ? " is-included" : "");
        qrPill.textContent = isQr ? t("qrIncluded") : t("qrExcluded");
        metaPills.appendChild(qrPill);
        card.appendChild(metaPills);

        const ul = document.createElement("ul");
        ul.className = "package-features";
        (Array.isArray(plan.features) ? plan.features : []).forEach(function (f) {
          const li = document.createElement("li");
          li.textContent = String(f);
          ul.appendChild(li);
        });
        card.appendChild(ul);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-block " + (code === "standard" && !hasOffer ? "btn-primary" : "btn-outline");
        if (!shopApproved) {
          btn.textContent = t("pkgSelectBtn");
          btn.disabled = true;
        } else if (isCurrent) {
          btn.textContent = t("pkgCurrentBtn");
          btn.disabled = true;
        } else {
          btn.textContent = t("pkgSelectBtn");
          btn.disabled = false;
        }

        btn.addEventListener("click", function () {
          if (state.busy || !hasVerifiedSession() || !shopApproved) return;
          const cycleTitle = cycle === "yearly" ? "Yearly" : "Monthly";
          const effectivePrice = hasOffer ? Number(plan.offer_price_lkr) : Number(plan.price_lkr);
          const pkgLabel = (plan.name || code) + " (" + cycleTitle + " — " + formatLKR(effectivePrice) + ")";
          openWhatsAppRequest("package-request", pkgLabel);
          showStatus("panelPackageNotice", t("pkgSelectNotice").replace("{pkg}", pkgLabel), "info");
        });

        card.appendChild(btn);
        grid.appendChild(card);
      });
    }

    renderOwnerPlanGrid("ownerMonthlyPlansGrid", "monthly");
    renderOwnerPlanGrid("ownerYearlyPlansGrid", "yearly");
  }

  function renderOverviewSection() {
    const owner = state.owner || {};
    const rest = state.restaurant;
    const summary = getSubscriptionSummary();
    const isApproved = Boolean(rest && rest.status === "approved");
    const isLocked = Boolean(rest && rest.id);

    // 1. Restaurant Card (Top/Primary Position, No Google Rating)
    const appBadge = document.getElementById("overviewApprovalBadge");
    const coverImg = document.getElementById("overviewRestaurantCover");
    const coverChip = document.getElementById("overviewCoverPlaceholderBadge");
    const prevName = document.getElementById("overviewPreviewName");
    const prevAddr = document.getElementById("overviewPreviewAddress");
    const prevHours = document.getElementById("overviewPreviewHours");
    const prevCity = document.getElementById("overviewPreviewCity");
    const prevPhone = document.getElementById("overviewPreviewPhone");
    const prevIndex = document.getElementById("overviewPreviewIndexNum");
    const copyIndexBtn = document.getElementById("copyIndexNumBtn");
    const prevWebLink = document.getElementById("overviewPreviewWebLink");
    const copyWebLinkBtn = document.getElementById("copyWebLinkBtn");

    if (appBadge) {
      const st = rest ? String(rest.status || "pending").toUpperCase() : "NEW";
      appBadge.textContent = st;
      appBadge.className = "guide-badge " + (isApproved ? "badge-avail" : (rest && rest.status === "suspended" ? "badge-unavail" : "badge-amber"));
    }

    const fallbackSvg = createPlaceholderCoverSvg((rest && rest.name) || "Your Restaurant Listing");
    if (coverImg) {
      coverImg.onerror = function () {
        coverImg.onerror = null;
        coverImg.src = fallbackSvg;
      };
      coverImg.src = (isApproved && rest && rest.cover_image) ? rest.cover_image : fallbackSvg;
    }
    if (coverChip) {
      coverChip.textContent = (isApproved && rest && rest.cover_image) ? t("overviewPreviewBadge") : t("overviewTemplateBadge");
    }

    if (prevName) prevName.textContent = (rest && rest.name) || "Not set";
    if (prevAddr) prevAddr.textContent = (rest && rest.address) || "Not set";
    if (prevHours) {
      const openStr = rest && rest.opening_hours ? rest.opening_hours : "";
      const closeStr = rest && rest.closing_hours ? rest.closing_hours : "";
      prevHours.textContent = (openStr && closeStr) ? (openStr + " – " + closeStr) : (openStr || closeStr || "Not set");
    }
    if (prevCity) {
      const locParts = [rest && rest.city, rest && rest.district].filter(Boolean);
      prevCity.textContent = locParts.length > 0 ? locParts.join(", ") : "Not set";
    }

    const phoneVal = (rest && rest.phone) || "";
    if (prevPhone) {
      prevPhone.textContent = phoneVal || "Not set";
      prevPhone.href = phoneVal ? ("tel:" + phoneVal.replace(/\s+/g, "")) : "#";
      prevPhone.classList.toggle("is-disabled", !phoneVal);
    }

    const indexVal = (rest && rest.index_number) ? String(rest.index_number) : "";
    if (prevIndex) prevIndex.textContent = indexVal || "—";
    if (copyIndexBtn) {
      copyIndexBtn.disabled = !indexVal;
      copyIndexBtn.setAttribute("data-copy-value", indexVal);
    }

    const isQrEligiblePlan = summary.status === "active" && (summary.planCode === "standard" || summary.planCode === "pro");
    const isQrActive = isApproved && !(rest && rest.is_hidden_by_owner) && isQrEligiblePlan;
    const fullQrUrl = getQrMenuUrl(rest);
    const shortQrUrl = getQrShortUrl(rest);
    const shareOverviewBtn = document.getElementById("shareOverviewWebLinkBtn");

    if (prevWebLink) {
      prevWebLink.textContent = isQrActive ? shortQrUrl : (isApproved && !isQrEligiblePlan ? "Standard & Pro only" : (shortQrUrl || "—"));
      prevWebLink.href = isQrActive ? fullQrUrl : "#";
      prevWebLink.classList.toggle("is-disabled", !isQrActive);
    }
    if (copyWebLinkBtn) {
      copyWebLinkBtn.disabled = !isQrActive;
      copyWebLinkBtn.setAttribute("data-copy-value", isQrActive ? fullQrUrl : "");
    }
    if (shareOverviewBtn) {
      shareOverviewBtn.disabled = !isQrActive;
      shareOverviewBtn.setAttribute("data-share-url", isQrActive ? fullQrUrl : "");
      shareOverviewBtn.setAttribute("data-share-title", (rest && rest.name) || "CeylonTable");
    }

    renderQrCardUI({
      panelId: "overviewQrPanel",
      svgBoxId: "overviewQrSvgBox",
      lockOverlayId: "overviewQrLockOverlay",
      lockTextId: "overviewQrLockText",
      upgradeBtnId: "overviewQrUpgradeBtn",
      pngBtnId: "overviewQrPngBtn",
      svgBtnId: null,
      printBtnId: "overviewQrPrintBtn"
    });

    // 2. Subscription Status Card
    const pkgBadge = document.getElementById("overviewPackageBadge");
    const slotsSumEl = document.getElementById("overviewSlotsSummary");
    const subBadge = document.getElementById("overviewPackageStatusBadge");
    const subDaysEl = document.getElementById("overviewSubProgressText");
    const subBarEl = document.getElementById("overviewSubProgressBar");
    const expEl = document.getElementById("overviewPackageExpiry");

    if (pkgBadge) {
      pkgBadge.textContent = summary.planCode === "none" ? "None" : summary.planName;
    }
    if (slotsSumEl) {
      slotsSumEl.textContent = state.dishes.length + " / " + summary.dishLimit + " Slots";
    }
    if (subBadge) {
      subBadge.textContent =
        summary.status === "active" ? t("pkgStatusActive") :
        summary.status === "expired" ? t("pkgStatusExpired") : t("pkgStatusNone");
      subBadge.className = "guide-badge " + (summary.status === "active" ? "badge-avail" : (summary.status === "expired" ? "badge-unavail" : ""));
    }
    if (subDaysEl) {
      subDaysEl.textContent =
        summary.status === "active" ? ("Active \u2022 " + summary.remainingDays + " Days Remaining") :
        summary.status === "expired" ? t("pkgStatusExpired") : t("pkgStatusNone");
      subDaysEl.className = "overview-sub-kpi-days " + (summary.status === "expired" ? "is-expired" : (summary.status === "none" ? "is-none" : ""));
    }
    if (subBarEl) {
      subBarEl.style.width = summary.progressPct + "%";
      subBarEl.classList.toggle("is-expired", summary.status === "expired");
    }
    if (expEl) {
      expEl.textContent = "Expires: " + summary.expiresDate;
    }

    // 3. Account Status Card
    const accBadge = document.getElementById("overviewAccountStateBadge");
    const accNameEl = document.getElementById("overviewAccountName");
    const accEmailEl = document.getElementById("overviewAccountEmail");
    const accPhoneEl = document.getElementById("overviewAccountPhone");
    const accDone = isAccountComplete();

    if (accBadge) {
      accBadge.textContent = accDone ? "Locked" : "Incomplete";
      accBadge.className = "guide-badge " + (accDone ? "badge-avail" : "badge-amber");
    }
    if (accNameEl) accNameEl.textContent = owner.full_name || "Not set";
    if (accEmailEl) accEmailEl.textContent = owner.email || (state.user && state.user.email) || "—";
    if (accPhoneEl) accPhoneEl.textContent = "Phone: " + (owner.phone || "Not set");

    // 4. Menu & Dish Slots 4x2 Thumbnail Grid (8 Tiles)
    const widgetBadge = document.getElementById("overviewMenuWidgetBadge");
    const previewWrap = document.getElementById("overviewMenuSlotsPreview");
    const upgradeBanner = document.getElementById("overviewMenuUpgradeBanner");

    if (widgetBadge) widgetBadge.textContent = state.dishes.length + " / " + summary.dishLimit;

    if (previewWrap) {
      while (previewWrap.firstChild) previewWrap.removeChild(previewWrap.firstChild);
      const maxTiles = 8;
      const totalDishes = state.dishes.length;

      function buildTilePlaceholder(dish) {
        const box = document.createElement("div");
        box.className = "overview-dish-tile-placeholder";
        const titleEl = document.createElement("span");
        titleEl.className = "overview-dish-tile-title";
        titleEl.textContent = dish.name || "Dish";
        const priceEl = document.createElement("span");
        priceEl.className = "overview-dish-tile-price";
        priceEl.textContent = formatLKR(getDishDisplayPrice(dish));
        box.appendChild(titleEl);
        box.appendChild(priceEl);
        return box;
      }

      for (let i = 0; i < maxTiles; i++) {
        const tile = document.createElement("div");
        const dish = state.dishes[i] || null;

        if (dish) {
          tile.className = "overview-dish-tile";
          tile.title = dish.name || "Dish";
          if (dish.image_url) {
            const img = document.createElement("img");
            img.src = dish.image_url;
            img.alt = dish.name || "Dish";
            img.onerror = function () {
              img.onerror = null;
              if (img.parentNode) img.parentNode.replaceChild(buildTilePlaceholder(dish), img);
            };
            tile.appendChild(img);
          } else {
            tile.appendChild(buildTilePlaceholder(dish));
          }

          if (i === maxTiles - 1 && totalDishes > maxTiles) {
            const moreOverlay = document.createElement("span");
            moreOverlay.className = "overview-dish-tile-more";
            moreOverlay.textContent = "+" + (totalDishes - (maxTiles - 1));
            tile.appendChild(moreOverlay);
          }
        } else if (i < summary.dishLimit) {
          tile.className = "overview-dish-tile is-empty";
          tile.textContent = "+";
          tile.title = "Slot #" + (i + 1);
        } else {
          tile.className = "overview-dish-tile is-locked";
          tile.textContent = "#" + (i + 1);
          tile.title = "Locked Slot #" + (i + 1);
        }

        previewWrap.appendChild(tile);
      }
    }

    if (upgradeBanner) {
      if (summary.status === "expired") {
        upgradeBanner.textContent = t("menuExpiredToast");
        upgradeBanner.hidden = false;
      } else if (summary.dishLimit === 0) {
        upgradeBanner.textContent = isApproved ? t("menuNeedActivePkg") : t("menuNeedShopApproval");
        upgradeBanner.hidden = false;
      } else {
        upgradeBanner.hidden = true;
      }
    }
  }

  function syncOnboardingIndicators() {
    const accountDone = isAccountComplete();
    const shopDone = Boolean(state.restaurant && state.restaurant.id);
    const targetSection = !accountDone ? "account" : (!shopDone ? "restaurant" : null);

    document.querySelectorAll("[data-panel-section]").forEach(function (btn) {
      const sec = btn.getAttribute("data-panel-section");
      btn.classList.toggle("is-onboarding-target", Boolean(targetSection && sec === targetSection));
    });

    const goAccBtn = document.querySelector(".overview-account-card [data-jump-section='account']");
    if (goAccBtn) {
      goAccBtn.classList.toggle("is-onboarding-target", targetSection === "account");
    }

    const banner = document.getElementById("overviewOnboardingBanner");
    const bannerText = document.getElementById("overviewOnboardingText");
    const bannerBtn = document.getElementById("overviewOnboardingBtn");
    if (banner && bannerText && bannerBtn) {
      if (!targetSection) {
        banner.hidden = true;
      } else if (targetSection === "account") {
        bannerText.textContent = t("onboardingStep1Text");
        bannerBtn.textContent = t("onboardingStep1Btn");
        bannerBtn.setAttribute("data-jump-section", "account");
        banner.hidden = false;
      } else {
        bannerText.textContent = t("onboardingStep2Text");
        bannerBtn.textContent = t("onboardingStep2Btn");
        bannerBtn.setAttribute("data-jump-section", "restaurant");
        banner.hidden = false;
      }
    }
  }

  function renderSupportSection() {
    const indexInput = document.getElementById("panelSupportIndexNum");
    if (!indexInput) return;
    const idx = (state.restaurant && state.restaurant.index_number) || (state.owner && state.owner.index_number) || "";
    indexInput.value = idx ? String(idx) : "Not assigned";
  }

  function renderVerifiedPanel() {
    renderHeaderVisibilityControl();
    renderOverviewSection();
    renderAccountAndShopForms();
    renderMenuItemsList();
    renderPackagesSection();
    renderSupportSection();
    syncOnboardingIndicators();
    switchPanelSection(state.activeSection);
  }

  function renderStatusGateView() {
    const status = state.owner ? normalizeOwnerStatus(state.owner.status) : "unverified";
    const badgeEl = document.getElementById("portalStatusBadge");
    const descEl = document.getElementById("portalStatusDesc");
    const noticeEl = document.getElementById("portalStatusNotice");

    let badgeKey = "statusUnverifiedBadge";
    let descKey = "statusUnverifiedDesc";
    let noticeKey = "statusUnverifiedNotice";
    let noticeClass = "status-notice is-info";

    if (status === "suspended") {
      badgeKey = "statusSuspendedBadge";
      descKey = "statusSuspendedDesc";
      noticeKey = "statusSuspendedNotice";
      noticeClass = "status-notice is-error";
    }

    const resendBtn = document.getElementById("ownerResendVerifyBtn");
    if (resendBtn) resendBtn.hidden = status === "suspended";

    if (badgeEl) badgeEl.textContent = t(badgeKey);
    if (descEl) descEl.textContent = t(descKey);
    if (noticeEl) {
      noticeEl.textContent = t(noticeKey);
      noticeEl.className = noticeClass;
      noticeEl.hidden = false;
    }
  }

  async function applyAuthenticatedOwnerView(client) {
    const authShell = document.getElementById("ownersAuthShell");
    const adminShell = document.getElementById("ownerAdminShell");
    const tablist = document.getElementById("authTablist");
    const loginPanel = document.getElementById("loginTabPanel");
    const regPanel = document.getElementById("registrationTabPanel");
    const portalView = document.getElementById("ownerPortalView");

    const emailVerified = Boolean(state.user && state.user.email_confirmed_at);
    const ownerStatus = state.owner ? normalizeOwnerStatus(state.owner.status) : "unverified";
    const isVerifiedOwner = emailVerified && ownerStatus === "verified";

    if (isVerifiedOwner) {
      stopVerifyPolling();
      document.body.classList.add("is-owner-panel-open");
      if (authShell) authShell.hidden = true;
      if (adminShell) adminShell.hidden = false;
      await loadDashboardData(client);
      renderVerifiedPanel();
      return;
    }

    document.body.classList.remove("is-owner-panel-open");
    if (adminShell) adminShell.hidden = true;
    if (authShell) authShell.hidden = false;
    if (tablist) tablist.hidden = true;
    if (loginPanel) loginPanel.hidden = true;
    if (regPanel) regPanel.hidden = true;
    if (portalView) portalView.hidden = false;
    renderHeaderVisibilityControl();
    renderStatusGateView();
    startVerifyPolling();
  }

  function resetToLoggedOutView() {
    stopVerifyPolling();
    document.body.classList.remove("is-owner-panel-open");
    state.user = null;
    state.owner = null;
    state.restaurant = null;
    state.subscription = null;
    state.dishes = [];
    state.editingDishId = null;

    const authShell = document.getElementById("ownersAuthShell");
    const adminShell = document.getElementById("ownerAdminShell");
    const tablist = document.getElementById("authTablist");
    const portalView = document.getElementById("ownerPortalView");

    if (adminShell) adminShell.hidden = true;
    if (authShell) authShell.hidden = false;
    if (portalView) portalView.hidden = true;
    if (tablist) tablist.hidden = false;
    renderHeaderVisibilityControl();
    switchAuthTab("login", false);
  }

  async function deleteDish(dish) {
    const client = getSupabaseClient();
    if (!client || !hasVerifiedSession() || !state.restaurant || state.busy) return;
    if (getUnlockedSlotLimit() === 0) {
      showStatus("panelMenuAlert", t("menuExpiredToast"), "error");
      return;
    }
    state.busy = true;
    try {
      const res = await client
        .from("dishes")
        .delete()
        .eq("id", dish.id)
        .eq("restaurant_id", state.restaurant.id);

      if (res.error) {
        showStatus("panelMenuAlert", formatSupabaseError(res.error, t("errItemSave")), "error");
        return;
      }
      if (String(state.editingDishId) === String(dish.id)) state.editingDishId = null;
      await loadDashboardData(client);
      renderOverviewSection();
      renderMenuItemsList();
    } finally {
      state.busy = false;
    }
  }

  async function restoreSession() {
    const client = getSupabaseClient();
    if (!client) return;

    if (!authSubBound && client.auth && typeof client.auth.onAuthStateChange === "function") {
      authSubBound = true;
      client.auth.onAuthStateChange(async function (event, session) {
        if (event === "SIGNED_OUT" || !session || !session.user) {
          resetToLoggedOutView();
          return;
        }
        const sameVerifiedUser = Boolean(
          hasVerifiedSession() &&
          state.user &&
          state.user.id === session.user.id &&
          document.body.classList.contains("is-owner-panel-open")
        );
        state.user = session.user;
        if (event === "TOKEN_REFRESHED" || sameVerifiedUser) {
          return;
        }
        const ownerRes = await fetchOwnerRecord(client, state.user.id);
        state.owner = ownerRes.row || { status: "unverified", email: state.user.email };
        await applyAuthenticatedOwnerView(client);
      });
    }

    try {
      const sessionRes = await client.auth.getSession();
      const user = sessionRes.data && sessionRes.data.session ? sessionRes.data.session.user : null;
      if (!user) return;

      state.user = user;
      const ownerRes = await fetchOwnerRecord(client, user.id);
      if (ownerRes.row) {
        state.owner = ownerRes.row;
        await applyAuthenticatedOwnerView(client);
      } else {
        state.owner = { status: "unverified", email: user.email };
        await applyAuthenticatedOwnerView(client);
        if (ownerRes.errorKey) showStatus("portalStatusNotice", t(ownerRes.errorKey), "error");
      }
    } catch (err) {
      showStatus("signInStatus", formatSupabaseError(err, t("errAuthFailed")), "error");
    }
  }

  async function handleSignOut() {
    const client = getSupabaseClient();
    if (client) await client.auth.signOut();
    resetToLoggedOutView();
  }

  function bindEvents() {
    const headerThemeBtn = document.getElementById("headerThemeToggleBtn");
    if (headerThemeBtn) {
      headerThemeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-set-theme"), true);
      });
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) applyLanguage(nextLang, true);
      });
    });

    function closeMobileDrawer() {
      const drawer = document.getElementById("headerMobileDrawer");
      const menuBtn = document.getElementById("headerMobileMenuBtn");
      if (drawer) drawer.hidden = true;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    const mobileMenuBtn = document.getElementById("headerMobileMenuBtn");
    const mobileDrawer = document.getElementById("headerMobileDrawer");
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const willOpen = mobileDrawer.hidden;
        mobileDrawer.hidden = !willOpen;
        mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
      });
      document.addEventListener("click", function (e) {
        if (!mobileDrawer.hidden && !mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
          closeMobileDrawer();
        }
      });
    }

    function handleVisibilityToggleClick() {
      closeMobileDrawer();
      if (state.busy || !hasVerifiedSession() || !state.restaurant || !state.restaurant.id) return;
      if (state.restaurant.status !== "approved") {
        showToast(t("errHideRequiresApproval"), "error");
        return;
      }
      const currentlyHidden = Boolean(state.restaurant.is_hidden_by_owner);
      const nextHidden = !currentlyHidden;
      openConfirmModal(
        nextHidden ? t("confirmHideTitle") : t("confirmUnhideTitle"),
        nextHidden ? t("confirmHideMsg") : t("confirmUnhideMsg"),
        nextHidden ? t("hideShopBtn") : t("unhideShopBtn"),
        async function () {
          const client = getSupabaseClient();
          if (!client || state.busy) return;
          state.busy = true;
          try {
            const res = await client
              .from("restaurants")
              .update({ is_hidden_by_owner: nextHidden })
              .eq("id", state.restaurant.id)
              .eq("owner_id", state.owner.id)
              .select("*")
              .single();

            if (res.error) {
              showToast(formatSupabaseError(res.error, t("errVisibilitySave")), "error");
              return;
            }
            state.restaurant = res.data;
            renderHeaderVisibilityControl();
            renderOverviewSection();
            showToast(nextHidden ? t("toastShopHidden") : t("toastShopLive"), "success");
          } catch (err) {
            showToast(formatSupabaseError(err, t("errVisibilitySave")), "error");
          } finally {
            state.busy = false;
            renderHeaderVisibilityControl();
          }
        }
      );
    }

    ["headerHideShopBtn", "mobileDrawerHideShopBtn"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", handleVisibilityToggleClick);
    });

    const supportForm = document.getElementById("panelSupportForm");
    if (supportForm) {
      supportForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!hasVerifiedSession()) return;
        const msgEl = document.getElementById("panelSupportMessage");
        const topicEl = document.getElementById("panelSupportTopic");
        const messageText = String((msgEl || {}).value || "").trim();
        if (!messageText) {
          showStatus("panelSupportAlert", t("errSupportEmpty"), "error");
          if (msgEl) msgEl.focus();
          return;
        }
        const topic = String((topicEl || {}).value || "General Support");
        const idx = (state.restaurant && state.restaurant.index_number) || (state.owner && state.owner.index_number) || "Not assigned";
        const shopName = (state.restaurant && state.restaurant.name) || (state.owner && state.owner.full_name) || "Owner";
        // TODO: Replace 94712345678 with real CeylonTable admin WhatsApp number.
        const adminWaNumber = "94712345678";
        const fullWaMsg =
          "Hi CeylonTable Admin,\n" +
          "Index Number: " + idx + "\n" +
          "Restaurant/Owner: " + shopName + "\n" +
          "Topic: " + topic + "\n" +
          "Problem: " + messageText;
        window.open("https://wa.me/" + adminWaNumber + "?text=" + encodeURIComponent(fullWaMsg), "_blank", "noopener,noreferrer");
        showStatus("panelSupportAlert", t("supportSentNotice"), "success");
      });
    }

    const confirmModal = document.getElementById("ownerConfirmModal");
    const closeConfirmBtn = document.getElementById("closeOwnerConfirmModal");
    const cancelConfirmBtn = document.getElementById("cancelOwnerConfirmBtn");
    const confirmActionBtn = document.getElementById("confirmOwnerActionBtn");
    if (closeConfirmBtn) closeConfirmBtn.addEventListener("click", closeConfirmModal);
    if (cancelConfirmBtn) cancelConfirmBtn.addEventListener("click", closeConfirmModal);
    if (confirmModal) {
      confirmModal.addEventListener("click", function (e) {
        if (e.target === confirmModal) closeConfirmModal();
      });
    }
    if (confirmActionBtn) {
      confirmActionBtn.addEventListener("click", async function () {
        const fn = pendingConfirmFn;
        closeConfirmModal();
        if (typeof fn === "function") await fn();
      });
    }

    document.querySelectorAll("[data-auth-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchAuthTab(btn.getAttribute("data-auth-tab"), true);
      });
    });

    document.querySelectorAll("[data-panel-section]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeMobileDrawer();
        switchPanelSection(btn.getAttribute("data-panel-section"));
      });
    });

    document.querySelectorAll("[data-jump-section]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPanelSection(btn.getAttribute("data-jump-section"));
      });
    });

    document.querySelectorAll("[data-wa-action='restaurant-request']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openWhatsAppRequest("restaurant-request");
        showStatus("panelShopAlert", t("waRestaurantNotice"), "info");
      });
    });

    const guideRegisterBtn = document.getElementById("guideRegisterBtn");
    if (guideRegisterBtn) {
      guideRegisterBtn.addEventListener("click", function () {
        switchAuthTab("register", true);
      });
    }

    const signUpPwInput = document.getElementById("signUpPassword");
    if (signUpPwInput) {
      signUpPwInput.addEventListener("input", function () {
        updatePasswordChecklist(signUpPwInput.value);
      });
    }

    const step1NextBtn = document.getElementById("step1NextBtn");
    const step2BackBtn = document.getElementById("step2BackBtn");
    const step2NextBtn = document.getElementById("step2NextBtn");
    const step3BackBtn = document.getElementById("step3BackBtn");
    const step3ResendBtn = document.getElementById("step3ResendBtn");

    if (step1NextBtn) {
      step1NextBtn.addEventListener("click", function () {
        const emailVal = String((document.getElementById("signUpEmail") || {}).value || "").trim();
        const ageChecked = Boolean((document.getElementById("agreeAge18") || {}).checked);
        const termsChecked = Boolean((document.getElementById("agreeTerms") || {}).checked);

        if (!isValidEmailFormat(emailVal)) {
          showStatus("signUpStatus", t("errInvalidEmail"), "error");
          return;
        }
        if (!ageChecked || !termsChecked) {
          showStatus("signUpStatus", t("errConsentRequired"), "error");
          return;
        }
        setWizardStep(2, true);
      });
    }

    if (step2BackBtn) {
      step2BackBtn.addEventListener("click", function () {
        setWizardStep(1, true);
      });
    }

    if (step2NextBtn) {
      step2NextBtn.addEventListener("click", function () {
        const pwVal = String((document.getElementById("signUpPassword") || {}).value || "");
        const confirmPwVal = String((document.getElementById("signUpConfirmPassword") || {}).value || "");
        if (!isStrongPassword(pwVal)) {
          showStatus("signUpStatus", t("errStrongPassword"), "error");
          return;
        }
        if (pwVal !== confirmPwVal) {
          showStatus("signUpStatus", t("errPasswordMismatch"), "error");
          return;
        }
        setWizardStep(3, true);
      });
    }

    if (step3BackBtn) {
      step3BackBtn.addEventListener("click", function () {
        setWizardStep(1, true);
      });
    }

    if (step3ResendBtn) {
      step3ResendBtn.addEventListener("click", async function () {
        const client = getSupabaseClient();
        const targetEmail = String((document.getElementById("signUpEmail") || {}).value || "").trim();
        if (!client || !targetEmail || state.busy) return;
        state.busy = true;
        step3ResendBtn.disabled = true;
        try {
          const res = await client.auth.resend({
            type: "signup",
            email: targetEmail,
            options: { emailRedirectTo: window.location.origin + "/owners.html" }
          });
          if (res.error) {
            showStatus("signUpStatus", formatSupabaseError(res.error, t("resendVerifyErr")), "error");
            return;
          }
          showStatus("signUpStatus", t("resendVerifySuccess"), "success");
        } catch (err) {
          showStatus("signUpStatus", formatSupabaseError(err, t("resendVerifyErr")), "error");
        } finally {
          state.busy = false;
          step3ResendBtn.disabled = false;
        }
      });
    }

    const signInForm = document.getElementById("ownerSignInForm");
    if (signInForm) {
      signInForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy) return;

        const emailVal = String((document.getElementById("signInEmail") || {}).value || "").trim();
        const pwVal = String((document.getElementById("signInPassword") || {}).value || "");

        if (!isValidEmailFormat(emailVal)) {
          showStatus("signInStatus", t("errInvalidEmail"), "error");
          return;
        }
        if (!pwVal) {
          showStatus("signInStatus", t("errEmptyPassword"), "error");
          return;
        }

        const client = getSupabaseClient();
        if (!client) {
          showStatus("signInStatus", getSupabaseUnavailableMessage(), "error");
          return;
        }

        const submitBtn = signInForm.querySelector('button[type="submit"]');
        state.busy = true;
        if (submitBtn) submitBtn.disabled = true;
        showStatus("signInStatus", "", "info");

        try {
          const authRes = await client.auth.signInWithPassword({ email: emailVal, password: pwVal });
          if (authRes.error || !authRes.data || !authRes.data.user) {
            showStatus("signInStatus", formatSupabaseError(authRes.error, t("errAuthFailed")), "error");
            return;
          }

          state.user = authRes.data.user;
          const ownerRes = await fetchOwnerRecord(client, state.user.id);
          state.owner = ownerRes.row || { status: "unverified", email: state.user.email };

          const pwEl = document.getElementById("signInPassword");
          if (pwEl) pwEl.value = "";
          await applyAuthenticatedOwnerView(client);
          if (ownerRes.errorKey) showStatus("portalStatusNotice", t(ownerRes.errorKey), "error");
        } catch (err) {
          showStatus("signInStatus", formatSupabaseError(err, t("errAuthFailed")), "error");
        } finally {
          state.busy = false;
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    const signUpForm = document.getElementById("ownerSignUpForm");
    if (signUpForm) {
      signUpForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy) return;
        if (state.wizardStep === 1) {
          if (step1NextBtn) step1NextBtn.click();
          return;
        }
        if (state.wizardStep === 2) {
          if (step2NextBtn) step2NextBtn.click();
          return;
        }

        const emailVal = String((document.getElementById("signUpEmail") || {}).value || "").trim();
        const pwVal = String((document.getElementById("signUpPassword") || {}).value || "");
        const confirmPwVal = String((document.getElementById("signUpConfirmPassword") || {}).value || "");

        if (!isStrongPassword(pwVal)) {
          showStatus("signUpStatus", t("errStrongPassword"), "error");
          return;
        }
        if (pwVal !== confirmPwVal) {
          showStatus("signUpStatus", t("errPasswordMismatch"), "error");
          return;
        }

        const client = getSupabaseClient();
        if (!client) {
          showStatus("signUpStatus", getSupabaseUnavailableMessage(), "error");
          return;
        }

        const submitBtn = signUpForm.querySelector('button[type="submit"]');
        state.busy = true;
        if (submitBtn) submitBtn.disabled = true;

        try {
          const signUpRes = await client.auth.signUp({
            email: emailVal,
            password: pwVal,
            options: {
              emailRedirectTo: `${window.location.origin}/owners.html`,
              data: { is_18_plus: true, accepted_terms: true, terms_version: "v1" }
            }
          });

          const user = signUpRes.data ? signUpRes.data.user : null;
          const identities = user ? user.identities : null;
          if (signUpRes.error || !user || (Array.isArray(identities) && identities.length === 0)) {
            showStatus("signUpStatus", formatSupabaseError(signUpRes.error, t("errSignUpFailed")), "error");
            return;
          }

          const pwEl = document.getElementById("signUpPassword");
          const confirmEl = document.getElementById("signUpConfirmPassword");
          if (pwEl) pwEl.value = "";
          if (confirmEl) confirmEl.value = "";

          state.user = user;
          const ownerRes = await fetchOwnerRecord(client, user.id);
          state.owner = ownerRes.row || { status: "unverified", email: user.email };

          if (signUpRes.data.session || normalizeOwnerStatus(state.owner.status) === "verified") {
            await applyAuthenticatedOwnerView(client);
            return;
          }

          const confirmBox = document.getElementById("wizardStep3ConfirmBox");
          const sentBox = document.getElementById("wizardStep3SentBox");
          if (confirmBox) confirmBox.hidden = true;
          if (sentBox) sentBox.hidden = false;
          showStatus("signUpStatus", "", "info");
          startVerifyPolling();
        } catch (err) {
          showStatus("signUpStatus", formatSupabaseError(err, t("errSignUpFailed")), "error");
        } finally {
          state.busy = false;
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    const resendBtn = document.getElementById("ownerResendVerifyBtn");
    if (resendBtn) {
      resendBtn.addEventListener("click", async function () {
        const client = getSupabaseClient();
        const targetEmail = (state.user && state.user.email) || (state.owner && state.owner.email) || "";
        if (!client || !targetEmail || state.busy) return;
        state.busy = true;
        resendBtn.disabled = true;
        try {
          const res = await client.auth.resend({
            type: "signup",
            email: targetEmail,
            options: { emailRedirectTo: window.location.origin + "/owners.html" }
          });
          if (res.error) {
            showStatus("portalStatusNotice", formatSupabaseError(res.error, t("resendVerifyErr")), "error");
            return;
          }
          showStatus("portalStatusNotice", t("resendVerifySuccess"), "success");
        } catch (err) {
          showStatus("portalStatusNotice", formatSupabaseError(err, t("resendVerifyErr")), "error");
        } finally {
          state.busy = false;
          resendBtn.disabled = false;
        }
      });
    }

    const menuAddBtn = document.getElementById("panelMenuAddDishBtn");
    if (menuAddBtn) {
      menuAddBtn.addEventListener("click", function () {
        openOwnerDishModal("");
      });
    }

    const menuRefreshBtn = document.getElementById("panelMenuRefreshBtn");
    if (menuRefreshBtn) {
      menuRefreshBtn.addEventListener("click", async function () {
        const client = getSupabaseClient();
        if (!client || state.busy) return;
        state.busy = true;
        menuRefreshBtn.disabled = true;
        try {
          await loadDashboardData(client);
          renderVerifiedPanel();
        } finally {
          state.busy = false;
          menuRefreshBtn.disabled = false;
        }
      });
    }

    const refreshBtn = document.getElementById("ownerRefreshStatusBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", async function () {
        const client = getSupabaseClient();
        if (!client || state.busy) return;
        state.busy = true;
        try {
          const refreshed = await client.auth.refreshSession();
          const user = (refreshed.data && refreshed.data.session && refreshed.data.session.user) || state.user;
          if (!user) {
            resetToLoggedOutView();
            return;
          }
          state.user = user;
          const ownerRes = await fetchOwnerRecord(client, user.id);
          if (ownerRes.row) {
            state.owner = ownerRes.row;
          }
          await applyAuthenticatedOwnerView(client);
        } finally {
          state.busy = false;
        }
      });
    }

    ["ownerSignOutBtn", "panelSignOutBtn", "panelMobileSignOutBtn", "mobileDrawerSignOutBtn"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", function () {
        closeMobileDrawer();
        handleSignOut();
      });
    });

    function bindTimePair(textId, pickerId) {
      const textEl = document.getElementById(textId);
      const pickerEl = document.getElementById(pickerId);
      if (!textEl || !pickerEl) return;
      pickerEl.addEventListener("change", function () {
        textEl.value = formatTime24To12(pickerEl.value);
      });
      pickerEl.addEventListener("click", function () {
        if (typeof pickerEl.showPicker === "function") {
          try { pickerEl.showPicker(); } catch (e) {}
        }
      });
      textEl.addEventListener("input", function () {
        pickerEl.value = parseTime12To24(textEl.value);
      });
      textEl.addEventListener("blur", function () {
        const norm = normalizeDisplayTimeText(textEl.value);
        if (norm !== textEl.value) textEl.value = norm;
        pickerEl.value = parseTime12To24(textEl.value);
      });
    }

    bindTimePair("panelShopOpeningHours", "panelShopOpeningTimePicker");
    bindTimePair("panelShopClosingHours", "panelShopClosingTimePicker");

    const shopDescEl = document.getElementById("panelShopDescription");
    if (shopDescEl) shopDescEl.addEventListener("input", updateShopDescCounter);

    function collectAccountDraft() {
      if (isAccountComplete()) return;
      saveFormDraft("account", {
        full_name: String((document.getElementById("panelOwnerName") || {}).value || ""),
        phone: String((document.getElementById("panelOwnerPhone") || {}).value || "")
      });
    }

    function collectShopDraft() {
      if (state.restaurant && state.restaurant.id) return;
      saveFormDraft("shop", {
        name: String((document.getElementById("panelShopName") || {}).value || ""),
        district: String((document.getElementById("panelShopDistrict") || {}).value || ""),
        city: String((document.getElementById("panelShopCity") || {}).value || ""),
        phone: String((document.getElementById("panelShopPhone") || {}).value || ""),
        opening_hours: String((document.getElementById("panelShopOpeningHours") || {}).value || ""),
        closing_hours: String((document.getElementById("panelShopClosingHours") || {}).value || ""),
        address: String((document.getElementById("panelShopAddress") || {}).value || ""),
        maps_url: String((document.getElementById("panelShopMaps") || {}).value || ""),
        description: String((document.getElementById("panelShopDescription") || {}).value || "")
      });
    }

    const accountForm = document.getElementById("panelAccountForm");
    if (accountForm) {
      accountForm.addEventListener("input", collectAccountDraft);
      accountForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy || !hasVerifiedSession()) return;
        if (isAccountComplete()) return;

        const fullName = String((document.getElementById("panelOwnerName") || {}).value || "").trim();
        const phone = String((document.getElementById("panelOwnerPhone") || {}).value || "").trim();
        if (!fullName || !phone) {
          showStatus("panelAccountAlert", t("errAccountRequired"), "error");
          return;
        }

        const client = getSupabaseClient();
        if (!client) {
          showStatus("panelAccountAlert", getSupabaseUnavailableMessage(), "error");
          return;
        }

        const saveBtn = document.getElementById("panelSaveAccountBtn");
        state.busy = true;
        if (saveBtn) saveBtn.disabled = true;

        try {
          const res = await client
            .from("owners")
            .update({
              full_name: fullName,
              phone: phone,
              updated_at: new Date().toISOString()
            })
            .eq("id", state.owner.id)
            .select("*")
            .single();

          if (res.error) {
            showStatus("panelAccountAlert", formatSupabaseError(res.error, t("errAccountSave")), "error");
            return;
          }
          clearFormDraft("account");
          state.owner = res.data;
          renderAccountAndShopForms();
          renderOverviewSection();
          syncOnboardingIndicators();
          switchPanelSection("restaurant");
          showStatus("panelShopAlert", t("accountSavedMsg"), "success");
        } catch (err) {
          showStatus("panelAccountAlert", formatSupabaseError(err, t("errAccountSave")), "error");
        } finally {
          state.busy = false;
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }

    const shopForm = document.getElementById("panelShopForm");
    if (shopForm) {
      shopForm.addEventListener("input", collectShopDraft);
      shopForm.addEventListener("change", collectShopDraft);
      shopForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy || !hasVerifiedSession() || !isAccountComplete()) return;
        if (state.restaurant && state.restaurant.id) return;

        const name = String((document.getElementById("panelShopName") || {}).value || "").trim();
        const district = String((document.getElementById("panelShopDistrict") || {}).value || "").trim();
        const city = String((document.getElementById("panelShopCity") || {}).value || "").trim();
        const phone = String((document.getElementById("panelShopPhone") || {}).value || "").trim();
        const openTime = normalizeDisplayTimeText((document.getElementById("panelShopOpeningHours") || {}).value);
        const closeTime = normalizeDisplayTimeText((document.getElementById("panelShopClosingHours") || {}).value);
        const address = String((document.getElementById("panelShopAddress") || {}).value || "").trim();
        const mapsRaw = String((document.getElementById("panelShopMaps") || {}).value || "").trim();
        const description = String((document.getElementById("panelShopDescription") || {}).value || "").trim().slice(0, 300);

        if (!name || !district || !city || !address) {
          showStatus("panelShopAlert", t("errShopRequired"), "error");
          return;
        }
        if (mapsRaw && !isHttpsUrl(mapsRaw)) {
          showStatus("panelShopAlert", t("errHttpsOnly"), "error");
          return;
        }

        const client = getSupabaseClient();
        if (!client) {
          showStatus("panelShopAlert", getSupabaseUnavailableMessage(), "error");
          return;
        }

        const saveBtn = document.getElementById("panelSaveShopBtn");
        state.busy = true;
        if (saveBtn) saveBtn.disabled = true;

        try {
          const insRes = await client
            .from("restaurants")
            .insert({
              owner_id: state.owner.id,
              name: name,
              district: district,
              city: city,
              address: address,
              phone: nullIfEmpty(phone),
              opening_hours: nullIfEmpty(openTime),
              closing_hours: nullIfEmpty(closeTime),
              maps_url: mapsRaw ? mapsRaw : null,
              description: nullIfEmpty(description),
              claim_status: "claimed",
              status: "pending"
            })
            .select("*")
            .single();

          if (insRes.error) {
            showStatus("panelShopAlert", formatSupabaseError(insRes.error, t("errShopSave")), "error");
            return;
          }
          clearFormDraft("shop");
          state.restaurant = insRes.data;
          showStatus("panelShopAlert", t("shopSavedMsg"), "success");
          renderHeaderVisibilityControl();
          renderOverviewSection();
          renderAccountAndShopForms();
          renderMenuItemsList();
          syncOnboardingIndicators();
        } catch (err) {
          showStatus("panelShopAlert", formatSupabaseError(err, t("errShopSave")), "error");
        } finally {
          state.busy = false;
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }

    const dishModal = document.getElementById("ownerDishModal");
    const closeDishBtn = document.getElementById("closeOwnerDishModal");
    const cancelDishBtn = document.getElementById("cancelOwnerDishBtn");
    if (closeDishBtn) closeDishBtn.addEventListener("click", closeOwnerDishModal);
    if (cancelDishBtn) cancelDishBtn.addEventListener("click", closeOwnerDishModal);
    if (dishModal) {
      dishModal.addEventListener("click", function (e) {
        if (e.target === dishModal) closeOwnerDishModal();
      });
    }
    const forgotPwModal = document.getElementById("ownerForgotPwModal");
    const forgotPwBtn = document.getElementById("forgotPasswordBtn");
    const closeForgotPwBtn = document.getElementById("closeForgotPwModal");
    const cancelForgotPwBtn = document.getElementById("cancelForgotPwBtn");
    const forgotPwForm = document.getElementById("ownerForgotPwForm");

    function openForgotPwModal() {
      if (!forgotPwModal) return;
      const signInEmailEl = document.getElementById("signInEmail");
      const forgotEmailEl = document.getElementById("forgotPwEmailInput");
      if (forgotEmailEl && signInEmailEl && signInEmailEl.value.trim()) {
        forgotEmailEl.value = signInEmailEl.value.trim();
      }
      showStatus("forgotPwStatus", "", "info");
      forgotPwModal.hidden = false;
      document.body.style.overflow = "hidden";
      if (forgotEmailEl) forgotEmailEl.focus();
    }

    function closeForgotPwModal() {
      if (forgotPwModal) forgotPwModal.hidden = true;
      document.body.style.overflow = "";
    }

    if (forgotPwBtn) forgotPwBtn.addEventListener("click", openForgotPwModal);
    if (closeForgotPwBtn) closeForgotPwBtn.addEventListener("click", closeForgotPwModal);
    if (cancelForgotPwBtn) cancelForgotPwBtn.addEventListener("click", closeForgotPwModal);
    if (forgotPwModal) {
      forgotPwModal.addEventListener("click", function (e) {
        if (e.target === forgotPwModal) closeForgotPwModal();
      });
    }

    if (forgotPwForm) {
      forgotPwForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy) return;

        const emailEl = document.getElementById("forgotPwEmailInput");
        const emailVal = String((emailEl || {}).value || "").trim();
        if (!isValidEmailFormat(emailVal)) {
          showStatus("forgotPwStatus", t("errInvalidEmail"), "error");
          if (emailEl) emailEl.focus();
          return;
        }

        const client = getSupabaseClient();
        if (!client) {
          showStatus("forgotPwStatus", getSupabaseUnavailableMessage(), "error");
          return;
        }

        const submitBtn = document.getElementById("sendResetLinkBtn");
        state.busy = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t("sendingResetBtn");
        }
        showStatus("forgotPwStatus", "", "info");

        try {
          await client.auth.resetPasswordForEmail(emailVal, {
            redirectTo: `${window.location.origin}/reset-password.html`
          });
          // Always show generic confirmation without revealing account existence
          showStatus("forgotPwStatus", t("resetLinkSentMsg"), "success");
        } catch (err) {
          showStatus("forgotPwStatus", t("resetLinkSentMsg"), "success");
        } finally {
          state.busy = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t("sendResetLinkBtn");
          }
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (forgotPwModal && !forgotPwModal.hidden) { closeForgotPwModal(); return; }
      if (confirmModal && !confirmModal.hidden) { closeConfirmModal(); return; }
      if (dishModal && !dishModal.hidden) closeOwnerDishModal();
    });

    document.querySelectorAll("#ownerDishPricingModeToggle .pricing-mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setDishPricingMode(btn.getAttribute("data-pricing-mode"));
      });
    });

    const dishForm = document.getElementById("ownerDishForm");
    if (dishForm) {
      dishForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (state.busy || !hasVerifiedSession() || !state.restaurant || !state.restaurant.id) return;
        if (getUnlockedSlotLimit() === 0) {
          showStatus("ownerDishFormAlert", t("menuExpiredToast"), "error");
          return;
        }

        const name = String((document.getElementById("ownerDishNameInput") || {}).value || "").trim();
        const category = String((document.getElementById("ownerDishCategoryInput") || {}).value || "Rice & Curry").trim();
        const pricingMode = String((document.getElementById("ownerDishPricingModeInput") || {}).value || "portions") === "single" ? "single" : "portions";
        const description = String((document.getElementById("ownerDishDescInput") || {}).value || "").trim();

        if (!name) {
          showStatus("ownerDishFormAlert", t("errItemRequired"), "error");
          return;
        }

        const payload = {
          restaurant_id: state.restaurant.id,
          name: name,
          category: category,
          pricing_mode: pricingMode,
          price: null,
          portions: [],
          description: nullIfEmpty(description)
        };

        if (pricingMode === "single") {
          const singleRaw = String((document.getElementById("ownerDishSinglePriceInput") || {}).value || "").trim();
          const singleNum = Number(singleRaw);
          if (singleRaw === "" || Number.isNaN(singleNum) || singleNum < 0) {
            showStatus("ownerDishFormAlert", t("errItemRequired"), "error");
            return;
          }
          payload.price = singleNum;
        } else {
          const rows = [
            {
              label: String((document.getElementById("ownerDishPortion1LabelInput") || {}).value || "").trim() || "Normal",
              rawPrice: String((document.getElementById("ownerDishNormalPriceInput") || {}).value || "").trim()
            },
            {
              label: String((document.getElementById("ownerDishPortion2LabelInput") || {}).value || "").trim() || "Full",
              rawPrice: String((document.getElementById("ownerDishFullPriceInput") || {}).value || "").trim()
            }
          ];
          const built = [];
          for (let i = 0; i < rows.length; i++) {
            if (rows[i].rawPrice === "") continue;
            const num = Number(rows[i].rawPrice);
            if (Number.isNaN(num) || num < 0) {
              showStatus("ownerDishFormAlert", t("errPortionRequired"), "error");
              return;
            }
            built.push({ label: rows[i].label, price: num });
          }
          if (built.length === 0) {
            showStatus("ownerDishFormAlert", t("errPortionRequired"), "error");
            return;
          }
          payload.portions = built;
        }

        const client = getSupabaseClient();
        if (!client) return;

        const saveBtn = document.getElementById("saveOwnerDishBtn");
        state.busy = true;
        if (saveBtn) saveBtn.disabled = true;

        try {
          if (state.editingDishId) {
            const existingDish = state.dishes.find(function (d) { return String(d.id) === String(state.editingDishId); });
            payload.sort_order = existingDish && existingDish.sort_order != null ? existingDish.sort_order : 0;
            const updRes = await client
              .from("dishes")
              .update(payload)
              .eq("id", state.editingDishId)
              .eq("restaurant_id", state.restaurant.id);
            if (updRes.error) {
              showStatus("ownerDishFormAlert", formatSupabaseError(updRes.error, t("errItemSave")), "error");
              return;
            }
          } else {
            if (state.dishes.length >= getUnlockedSlotLimit()) {
              showStatus("ownerDishFormAlert", t("menuLimitReached"), "error");
              return;
            }
            payload.sort_order = state.dishes.length;
            const insRes = await client.from("dishes").insert(payload);
            if (insRes.error) {
              showStatus("ownerDishFormAlert", formatSupabaseError(insRes.error, t("errItemSave")), "error");
              return;
            }
          }

          closeOwnerDishModal();
          await loadDashboardData(client);
          renderOverviewSection();
          renderMenuItemsList();
          showStatus("panelMenuAlert", t("itemSavedMsg"), "success");
        } catch (err) {
          showStatus("ownerDishFormAlert", formatSupabaseError(err, t("errItemSave")), "error");
        } finally {
          state.busy = false;
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }

    

    ["copyIndexNumBtn", "copyWebLinkBtn", "copyShopIndexBtn", "copyShopWebLinkBtn", "copyOwnerAccNumBtn"].forEach(function (btnId) {
      const copyBtn = document.getElementById(btnId);
      if (!copyBtn) return;
      copyBtn.addEventListener("click", async function () {
        const val = copyBtn.getAttribute("data-copy-value") || "";
        if (!val) return;
        try {
          await navigator.clipboard.writeText(val);
          showToast(t("toastCopied"), "success");
        } catch (e) {}
      });
    });

    ["shareShopWebLinkBtn", "shareOverviewWebLinkBtn"].forEach(function (btnId) {
      const shareBtn = document.getElementById(btnId);
      if (!shareBtn) return;
      shareBtn.addEventListener("click", async function () {
        const shareUrl = shareBtn.getAttribute("data-share-url") || "";
        const shareTitle = shareBtn.getAttribute("data-share-title") || "CeylonTable";
        if (!shareUrl) return;
        if (navigator.share) {
          try {
            await navigator.share({ title: shareTitle, url: shareUrl });
            return;
          } catch (e) {
            if (e && e.name === "AbortError") return;
          }
        }
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast(t("toastLinkShared"), "success");
        } catch (e) {}
      });
    });

    ["overviewQrPngBtn", "shopQrPngBtn"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        const slug = btn.getAttribute("data-qr-slug") || "";
        const url = btn.getAttribute("data-qr-url") || "";
        const svgStr = getOrGenerateQrSvg(slug, url);
        downloadQrPngFile(svgStr, slug, state.restaurant);
      });
    });

    const shopSvgBtn = document.getElementById("shopQrSvgBtn");
    if (shopSvgBtn) {
      shopSvgBtn.addEventListener("click", function () {
        const slug = shopSvgBtn.getAttribute("data-qr-slug") || "";
        const url = shopSvgBtn.getAttribute("data-qr-url") || "";
        const svgStr = getOrGenerateQrSvg(slug, url);
        downloadQrSvgFile(svgStr, slug);
      });
    }

    ["overviewQrPrintBtn", "shopQrPrintBtn"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        const slug = btn.getAttribute("data-qr-slug") || "";
        const url = btn.getAttribute("data-qr-url") || "";
        const svgStr = getOrGenerateQrSvg(slug, url);
        printQrTableCard(state.restaurant, svgStr);
      });
    });

    bindPasswordToggles();
  }

  function init() {
    state.theme = getSavedPreference(THEME_KEY, ["dark", "light"], "dark");
    state.lang = getSavedPreference(LANG_KEY, ["en", "si"], "en");

    applyTheme(state.theme, false);
    applyLanguage(state.lang, false);
    setWizardStep(1, false);
    switchAuthTab("login", false);
    bindEvents();
    restoreSession();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();