/**
 * CeylonTable Public Pricing Page (pricing.js)
 *
 * Live Supabase `public.plans` schema:
 * - plan_code: 'basic' | 'standard' | 'pro'
 * - billing_cycle: 'monthly' | 'yearly'
 * - name: text
 * - price_lkr: numeric
 * - offer_price_lkr: numeric | null
 * - offer_label: text | null
 * - offer_starts_at: timestamptz | null
 * - offer_ends_at: timestamptz | null
 * - promo_note: text | null
 * - dish_limit: integer
 * - qr_unlocked: boolean
 * - features: jsonb array of strings
 * - sort_order: integer
 * - is_active: boolean
 */
(function () {
  "use strict";

  const THEME_KEY = "ct_pricing_theme";
  const LANG_KEY = "ct_pricing_lang";
  // TODO: Replace 94712345678 with real CeylonTable admin WhatsApp number
  const ADMIN_WA_NUMBER = "94712345678";

  const FALLBACK_PLANS = [
    {
      plan_code: "basic",
      name: "Basic",
      billing_cycle: "monthly",
      price_lkr: 1000,
      dish_limit: 10,
      features: ["25-District Directory Listing", "First 10 Menu Slots", "Google Maps & Hours Display"],
      sort_order: 1
    },
    {
      plan_code: "standard",
      name: "Standard",
      billing_cycle: "monthly",
      price_lkr: 1800,
      dish_limit: 20,
      features: ["Everything in Basic", "20 Menu Slots (Basic + Standard)", "Digital QR Menu Page & Print Card", "Priority Town Search Placement"],
      sort_order: 2
    },
    {
      plan_code: "pro",
      name: "Pro",
      billing_cycle: "monthly",
      price_lkr: 3000,
      dish_limit: 30,
      features: ["Everything in Standard", "All 30 Menu Slots Unlocked", "Digital QR Menu Page & Print Card", "Priority Partner Support"],
      sort_order: 3
    },
    {
      plan_code: "basic",
      name: "Basic",
      billing_cycle: "yearly",
      price_lkr: 10000,
      dish_limit: 10,
      features: ["25-District Directory Listing", "First 10 Menu Slots", "Google Maps & Hours Display"],
      sort_order: 4
    },
    {
      plan_code: "standard",
      name: "Standard",
      billing_cycle: "yearly",
      price_lkr: 18000,
      dish_limit: 20,
      features: ["Everything in Basic", "20 Menu Slots (Basic + Standard)", "Digital QR Menu Page & Print Card", "Priority Town Search Placement"],
      sort_order: 5
    },
    {
      plan_code: "pro",
      name: "Pro",
      billing_cycle: "yearly",
      price_lkr: 30000,
      dish_limit: 30,
      features: ["Everything in Standard", "All 30 Menu Slots Unlocked", "Digital QR Menu Page & Print Card", "Priority Partner Support"],
      sort_order: 6
    }
  ];

  const I18N = {
    en: {
      backToHome: "Back to Home",
      themeLightLabel: "Light",
      themeDarkLabel: "Dark",
      pricingEyebrow: "CEYLONTABLE / PARTNER PRICING",
      pricingTitle: "Simple Packages for Sri Lankan Restaurants",
      pricingSubtitle: "List your restaurant across all 25 districts, unlock menu slots, and share your Digital QR Menu with diners.",
      monthlyBadge: "Monthly Billing",
      monthlyHeading: "Monthly Packages",
      monthlyDesc: "Flexible month-to-month plans. Activate or upgrade anytime via WhatsApp.",
      yearlyBadge: "Annual Billing",
      yearlyHeading: "Yearly Packages",
      yearlyDesc: "Lock in a full year of island-wide discovery and save compared to monthly billing.",
      ctaHeading: "Ready to list your restaurant?",
      ctaDesc: "Create your free Owner Portal account first, submit your shop details, and request your preferred package.",
      ctaBtn: "Go to Owner Portal",
      popularBadge: "Popular",
      slotsUnit: "Menu Slots",
      qrIncluded: "QR Menu Included",
      qrExcluded: "Directory Listing Only",
      requestPkgBtn: "Request via WhatsApp",
      fallbackNotice: "Showing standard package rates (live plan sync unavailable).",
      footerTagline: "Discover authentic Sri Lankan dishes & local dining spots across 25 districts.",
      footerExplore: "Explore",
      footerHome: "Home",
      footerSearch: "Search Dishes",
      footerRestaurants: "Top Restaurants",
      footerPricing: "Pricing",
      footerOwners: "Owner Portal",
      footerLegal: "Legal & Info",
      footerPrivacy: "Privacy Policy",
      footerTerms: "Terms & Conditions",
      footerDisclaimerLink: "Listing Disclaimer",
      footerContact: "Report / Contact Us",
      footerDisclaimerText: "For discovery purposes only. Menu prices and availability may change and can vary by restaurant. Please confirm current details directly with the restaurant. CeylonTable does not process direct orders or payments.",
      footerMadeFor: "Made for Sri Lanka"
    },
    si: {
      backToHome: "මුල් පිටුවට",
      themeLightLabel: "ආලෝකය",
      themeDarkLabel: "අඳුරු",
      pricingEyebrow: "CEYLONTABLE / හවුල්කරු මිල ගණන්",
      pricingTitle: "ශ්‍රී ලාංකික අවන්හල් සඳහා සරල පැකේජ",
      pricingSubtitle: "දිස්ත්‍රික්ක 25 පුරා ඔබේ අවන්හල ලැයිස්තුගත කර, මෙනු slots සහ Digital QR Menu පහසුකම ලබා ගන්න.",
      monthlyBadge: "මාසික ගෙවීම්",
      monthlyHeading: "මාසික පැකේජ",
      monthlyDesc: "නම්‍යශීලී මාසික සැලසුම්. WhatsApp හරහා ඕනෑම වේලාවක සක්‍රීය හෝ upgrade කරන්න.",
      yearlyBadge: "වාර්ෂික ගෙවීම්",
      yearlyHeading: "වාර්ෂික පැකේජ",
      yearlyDesc: "සම්පූර්ණ වසරක් සඳහා ලියාපදිංචි වී මාසික ගෙවීම්වලට වඩා ඉතිරි කරන්න.",
      ctaHeading: "ඔබේ අවන්හල ලැයිස්තුගත කිරීමට සූදානම්ද?",
      ctaDesc: "පළමුව Owner Portal හි ගිණුමක් සාදා, ඔබේ අවන්හල් තොරතුරු ඇතුළත් කර, කැමති පැකේජය ඉල්ලන්න.",
      ctaBtn: "Owner Portal වෙත යන්න",
      popularBadge: "ජනප්‍රියයි",
      slotsUnit: "මෙනු Slots",
      qrIncluded: "QR Menu ඇතුළත්",
      qrExcluded: "නාමාවලි ලැයිස්තුව පමණි",
      requestPkgBtn: "WhatsApp මගින් ඉල්ලන්න",
      fallbackNotice: "සම්මත පැකේජ ගාස්තු පෙන්වයි (සජීවී දත්ත ලබා ගැනීමට නොහැකි විය).",
      footerTagline: "දිස්ත්‍රික්ක 25 පුරා අව්‍යාජ ශ්‍රී ලාංකික ආහාර සහ දේශීය අවන්හල් සොයා ගන්න.",
      footerExplore: "ගවේෂණය කරන්න",
      footerHome: "මුල් පිටුව",
      footerSearch: "ආහාර සොයන්න",
      footerRestaurants: "ප්‍රමුඛ අවන්හල්",
      footerPricing: "මිල ගණන්",
      footerOwners: "හිමිකරු ද්වාරය",
      footerLegal: "නීතිමය සහ තොරතුරු",
      footerPrivacy: "රහස්‍යතා ප්‍රතිපත්තිය",
      footerTerms: "නියමයන් සහ කොන්දේසි",
      footerDisclaimerLink: "ලැයිස්තුගත කිරීමේ වගකීම් නිවේදනය",
      footerContact: "වාර්තා කරන්න / අමතන්න",
      footerDisclaimerText: "තොරතුරු සොයා ගැනීමේ අරමුණු සඳහා පමණි. මෙනු මිල ගණන් සහ ලබා ගැනීමේ හැකියාව අවන්හල අනුව වෙනස් විය හැක. කරුණාකර වත්මන් තොරතුරු අවන්හලෙන් සෘජුවම තහවුරු කර ගන්න. CeylonTable සෘජු ඇණවුම් හෝ ගෙවීම් සිදු නොකරයි.",
      footerMadeFor: "ශ්‍රී ලංකාව වෙනුවෙන් නිමවන ලදී"
    }
  };

  const state = {
    theme: "dark",
    lang: "en",
    monthlyPlans: [],
    yearlyPlans: [],
    usedFallback: false
  };

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || "";
  }

  function getSupabaseClient() {
    const bridge = window.CeylonTableSupabase || window.ctSupabase || null;
    if (!bridge || typeof bridge.getClient !== "function") return null;
    return bridge.getClient();
  }

  function formatLKR(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-LK");
  }

  function normalizeCycle(raw) {
    const s = String(raw || "").trim().toLowerCase();
    if (s === "yearly" || s === "yr" || s === "annual") return "yearly";
    return "monthly";
  }

  function isOfferActive(plan) {
    if (plan.offer_price_lkr === null || plan.offer_price_lkr === undefined || plan.offer_price_lkr === "") {
      return false;
    }
    const offerNum = Number(plan.offer_price_lkr);
    if (!Number.isFinite(offerNum) || offerNum < 0) return false;

    const nowMs = Date.now();
    if (plan.offer_starts_at) {
      const startMs = new Date(plan.offer_starts_at).getTime();
      if (Number.isFinite(startMs) && nowMs < startMs) return false;
    }
    if (plan.offer_ends_at) {
      const endMs = new Date(plan.offer_ends_at).getTime();
      if (Number.isFinite(endMs) && nowMs > endMs) return false;
    }
    return true;
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "light" ? "light" : "dark";
    const isDark = state.theme === "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#070707" : "#e8eaef");
    const labelEl = document.getElementById("pricingThemeToggleLabel");
    if (labelEl) labelEl.textContent = t(isDark ? "themeLightLabel" : "themeDarkLabel");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
    }
  }

  function applyLanguage(lang, persist) {
    state.lang = lang === "si" ? "si" : "en";
    document.documentElement.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const selected = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });

    applyTheme(state.theme, false);
    renderAllPlans();

    if (persist) {
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {}
    }
  }

  function openWhatsAppPlanRequest(plan) {
    const cycleLabel = plan.billing_cycle === "yearly" ? "Yearly" : "Monthly";
    const planName = plan.name || (plan.plan_code ? plan.plan_code.toUpperCase() : "Package");
    const effectivePrice = isOfferActive(plan) ? Number(plan.offer_price_lkr) : Number(plan.price_lkr);
    const msg =
      "Hi CeylonTable Admin, I would like to request the " +
      planName + " (" + cycleLabel + " — " + formatLKR(effectivePrice) + ") package for my restaurant.";
    window.open("https://wa.me/" + ADMIN_WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function renderPlanGrid(gridId, plans) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    while (grid.firstChild) grid.removeChild(grid.firstChild);

    plans.forEach(function (plan) {
      const code = String(plan.plan_code || "").toLowerCase();
      const isPopular = code === "standard";
      const isQrEligible = typeof plan.qr_unlocked === "boolean"
        ? plan.qr_unlocked
        : (code === "standard" || code === "pro");
      const unitSuffix = plan.billing_cycle === "yearly" ? "/ yr" : "/ mo";
      const hasOffer = isOfferActive(plan);

      const card = document.createElement("article");
      card.className = "package-card" + (isPopular ? " is-popular" : "") + (hasOffer ? " is-offer" : "");

      if (hasOffer) {
        const ribbon = document.createElement("div");
        ribbon.className = "package-offer-ribbon";
        ribbon.textContent = plan.offer_label ? String(plan.offer_label) : "OFFER";
        card.appendChild(ribbon);
      }

      const head = document.createElement("div");
      head.className = "package-card-head";

      const nameWrap = document.createElement("div");
      nameWrap.className = "package-name-wrap";

      const nameEl = document.createElement("h3");
      nameEl.className = "package-name";
      nameEl.textContent = plan.name || (code.charAt(0).toUpperCase() + code.slice(1));
      nameWrap.appendChild(nameEl);

      if (isPopular && !hasOffer) {
        const pop = document.createElement("span");
        pop.className = "package-popular-pill";
        pop.textContent = t("popularBadge");
        nameWrap.appendChild(pop);
      }

      const priceWrap = document.createElement("div");
      priceWrap.className = "package-price-wrap";

      if (hasOffer) {
        const strikeEl = document.createElement("s");
        strikeEl.className = "package-price-strike";
        strikeEl.textContent = formatLKR(plan.price_lkr);
        priceWrap.appendChild(strikeEl);
      }

      const priceEl = document.createElement("span");
      priceEl.className = "package-price" + (hasOffer ? " is-offer" : "");
      priceEl.textContent = formatLKR(hasOffer ? plan.offer_price_lkr : plan.price_lkr) + " ";
      const unitEl = document.createElement("small");
      unitEl.textContent = unitSuffix;
      priceEl.appendChild(unitEl);
      priceWrap.appendChild(priceEl);

      head.appendChild(nameWrap);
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
      qrPill.className = "pkg-qr-pill" + (isQrEligible ? " is-included" : "");
      qrPill.textContent = isQrEligible ? t("qrIncluded") : t("qrExcluded");
      metaPills.appendChild(qrPill);

      card.appendChild(metaPills);

      const ul = document.createElement("ul");
      ul.className = "package-features";
      const features = Array.isArray(plan.features) ? plan.features : [];
      features.forEach(function (f) {
        const li = document.createElement("li");
        li.textContent = String(f);
        ul.appendChild(li);
      });
      card.appendChild(ul);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-block " + (isPopular ? "btn-primary" : "btn-outline");
      btn.textContent = t("requestPkgBtn");
      btn.addEventListener("click", function () {
        openWhatsAppPlanRequest(plan);
      });
      card.appendChild(btn);

      grid.appendChild(card);
    });
  }

  function renderAllPlans() {
    const noticeEl = document.getElementById("pricingFallbackNotice");
    if (noticeEl) {
      noticeEl.textContent = t("fallbackNotice");
      noticeEl.hidden = !state.usedFallback;
    }
    renderPlanGrid("monthlyPlansGrid", state.monthlyPlans);
    renderPlanGrid("yearlyPlansGrid", state.yearlyPlans);
  }

  function applyFallbackPlans() {
    state.usedFallback = true;
    state.monthlyPlans = FALLBACK_PLANS.filter(function (p) { return p.billing_cycle === "monthly"; });
    state.yearlyPlans = FALLBACK_PLANS.filter(function (p) { return p.billing_cycle === "yearly"; });
    renderAllPlans();
  }

  async function loadPlansFromSupabase() {
    const client = getSupabaseClient();
    if (!client) {
      applyFallbackPlans();
      return;
    }

    try {
      const res = await client
        .from("plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (res.error || !Array.isArray(res.data) || res.data.length === 0) {
        applyFallbackPlans();
        return;
      }

      const normalized = res.data.map(function (row) {
        return {
          plan_code: String(row.plan_code || "basic").toLowerCase(),
          name: row.name || String(row.plan_code || "Plan"),
          billing_cycle: normalizeCycle(row.billing_cycle),
          price_lkr: Number(row.price_lkr || 0),
          offer_price_lkr: row.offer_price_lkr != null ? Number(row.offer_price_lkr) : null,
          offer_label: row.offer_label || null,
          offer_starts_at: row.offer_starts_at || null,
          offer_ends_at: row.offer_ends_at || null,
          promo_note: row.promo_note || null,
          dish_limit: Number(row.dish_limit || 10),
          qr_unlocked: typeof row.qr_unlocked === "boolean" ? row.qr_unlocked : null,
          features: Array.isArray(row.features) ? row.features : [],
          sort_order: Number(row.sort_order || 0)
        };
      });

      const monthly = normalized.filter(function (p) { return p.billing_cycle === "monthly"; });
      let yearly = normalized.filter(function (p) { return p.billing_cycle === "yearly"; });

      // Derive yearly rows if public.plans uses single-row-per-tier schema
      if (yearly.length === 0 && monthly.length > 0) {
        yearly = monthly.map(function (m) {
          return {
            plan_code: m.plan_code,
            name: m.name,
            billing_cycle: "yearly",
            price_lkr: m.yearly_price_lkr != null ? m.yearly_price_lkr : (m.price_lkr * 10),
            dish_limit: m.dish_limit,
            features: m.features,
            sort_order: m.sort_order
          };
        });
      }

      state.usedFallback = false;
      state.monthlyPlans = monthly.length > 0 ? monthly : FALLBACK_PLANS.filter(function (p) { return p.billing_cycle === "monthly"; });
      state.yearlyPlans = yearly.length > 0 ? yearly : FALLBACK_PLANS.filter(function (p) { return p.billing_cycle === "yearly"; });
      renderAllPlans();
    } catch (e) {
      applyFallbackPlans();
    }
  }

  function bindEvents() {
    const themeBtn = document.getElementById("pricingThemeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) applyLanguage(nextLang, true);
      });
    });
  }

  function init() {
    let savedTheme = "dark";
    let savedLang = "en";
    try {
      const tVal = localStorage.getItem(THEME_KEY);
      if (tVal === "light" || tVal === "dark") savedTheme = tVal;
      const lVal = localStorage.getItem(LANG_KEY);
      if (lVal === "si" || lVal === "en") savedLang = lVal;
    } catch (e) {}

    state.theme = savedTheme;
    state.lang = savedLang;
    applyTheme(state.theme, false);
    applyLanguage(state.lang, false);
    bindEvents();
    loadPlansFromSupabase();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();