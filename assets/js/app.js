
(function () {
  "use strict";

  const SRI_LANKA_LOCATIONS = {
    "Ampara": ["Ampara", "Kalmunai", "Akkaraipattu", "Sainthamaruthu", "Sammanthurai", "Pottuvil", "Arugam Bay", "Uhana", "Mahaoya", "Dehiattakandiya"],
    "Anuradhapura": ["Anuradhapura", "Kekirawa", "Thambuttegama", "Medawachchiya", "Eppawala", "Mihintale", "Talawa", "Galenbindunuwewa", "Nochchiyagama", "Habarana"],
    "Badulla": ["Badulla", "Bandarawela", "Ella", "Haputale", "Welimada", "Mahiyanganaya", "Passara", "Hali-Ela", "Diyatalawa", "Demodara"],
    "Batticaloa": ["Batticaloa", "Kattankudy", "Eravur", "Valaichchenai", "Chenkalady", "Kalkudah", "Oddamavadi", "Kaluwanchikudy"],
    "Colombo": ["Colombo 01 (Fort)", "Colombo 02 (Slave Island)", "Colombo 03 (Kollupitiya)", "Colombo 04 (Bambalapitiya)", "Colombo 05 (Kirulapone)", "Colombo 06 (Wellawatte)", "Colombo 07 (Cinnamon Gardens)", "Colombo 08 (Borella)", "Colombo 09 (Dematagoda)", "Colombo 10 (Maradana)", "Dehiwala", "Mount Lavinia", "Nugegoda", "Maharagama", "Kottawa", "Pannipitiya", "Rajagiriya", "Battaramulla", "Malabe", "Moratuwa", "Piliyandala", "Homagama", "Avissawella"],
    "Galle": ["Galle", "Unawatuna", "Hikkaduwa", "Ambalangoda", "Ahangama", "Karapitiya", "Bentota", "Elpitiya", "Baddegama", "Koggala", "Habaraduwa"],
    "Gampaha": ["Gampaha", "Negombo", "Wattala", "Ja-Ela", "Kandana", "Ragama", "Kelaniya", "Kiribathgoda", "Kadawatha", "Minuwangoda", "Nittambuwa", "Veyangoda", "Katunayake", "Seeduwa", "Mirigama"],
    "Hambantota": ["Hambantota", "Tangalle", "Tissamaharama", "Ambalantota", "Beliatta", "Walasmulla", "Weeraketiya", "Suriyawewa"],
    "Jaffna": ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Chunnakam", "Manipay", "Tellippalai", "Kopay", "Kayts", "Kodikamam"],
    "Kalutara": ["Kalutara", "Panadura", "Horana", "Beruwala", "Aluthgama", "Wadduwa", "Bandaragama", "Matugama", "Ingiriya", "Payagala"],
    "Kandy": ["Kandy", "Peradeniya", "Katugastota", "Gampola", "Nawalapitiya", "Kundasale", "Digana", "Kadugannawa", "Pilimatalawa", "Akurana", "Wattegama"],
    "Kegalle": ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Ruwanwella", "Deraniyagala", "Dehiowita", "Yatiyantota"],
    "Kilinochchi": ["Kilinochchi", "Paranthan", "Pallai", "Pooneryn", "Karachchi", "Mulankavil"],
    "Kurunegala": ["Kurunegala", "Kuliyapitiya", "Narammala", "Pannala", "Wariyapola", "Mawathagama", "Polgahawela", "Alawwa", "Nikaweratiya", "Galgamuwa", "Giriulla"],
    "Mannar": ["Mannar", "Pesalai", "Talaimannar", "Murunkan", "Nanattan", "Adampan", "Madhu"],
    "Matale": ["Matale", "Dambulla", "Sigiriya", "Galewela", "Ukuwela", "Rattota", "Naula", "Pallepola"],
    "Matara": ["Matara", "Weligama", "Mirissa", "Dikwella", "Akuressa", "Hakmana", "Kamburupitiya", "Deniyaya", "Devinuwara"],
    "Monaragala": ["Monaragala", "Wellawaya", "Buttala", "Kataragama", "Bibile", "Siyambalanduwa", "Thanamalwila"],
    "Mullaitivu": ["Mullaitivu", "Puthukkudiyiruppu", "Oddusuddan", "Mankulam", "Mallavi", "Thunukkai"],
    "Nuwara Eliya": ["Nuwara Eliya", "Hatton", "Talawakelle", "Maskeliya", "Ginigathena", "Ragala", "Walapane", "Kandapola", "Nanu Oya"],
    "Polonnaruwa": ["Polonnaruwa", "Kaduruwela", "Hingurakgoda", "Medirigiriya", "Minneriya", "Bakamoona", "Aralaganwila"],
    "Puttalam": ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Nattandiya", "Dankotuwa", "Anamaduwa", "Kalpitiya", "Madampe"],
    "Ratnapura": ["Ratnapura", "Balangoda", "Embilipitiya", "Pelmadulla", "Eheliyagoda", "Kuruwita", "Kahawatta", "Rakwana", "Godakawela"],
    "Trincomalee": ["Trincomalee", "Kinniya", "Kantale", "Mutur", "Nilaveli", "Uppuveli", "Kuchchaveli"],
    "Vavuniya": ["Vavuniya", "Nedunkeni", "Cheddikulam", "Omanthai", "Settikulam", "Puliyankulam"]
  };
  
  
  const DISTRICT_COORDS = {
    "Ampara": { lat: 7.2975, lng: 81.6820 },
    "Anuradhapura": { lat: 8.3114, lng: 80.4037 },
    "Badulla": { lat: 6.9934, lng: 81.0550 },
    "Batticaloa": { lat: 7.7170, lng: 81.7006 },
    "Colombo": { lat: 6.9271, lng: 79.8612 },
    "Galle": { lat: 6.0535, lng: 80.2210 },
    "Gampaha": { lat: 7.0840, lng: 80.0098 },
    "Hambantota": { lat: 6.1246, lng: 81.1185 },
    "Jaffna": { lat: 9.6615, lng: 80.0255 },
    "Kalutara": { lat: 6.5854, lng: 79.9607 },
    "Kandy": { lat: 7.2906, lng: 80.6337 },
    "Kegalle": { lat: 7.2513, lng: 80.3464 },
    "Kilinochchi": { lat: 9.3803, lng: 80.3770 },
    "Kurunegala": { lat: 7.4863, lng: 80.3623 },
    "Mannar": { lat: 8.9810, lng: 79.9044 },
    "Matale": { lat: 7.4675, lng: 80.6234 },
    "Matara": { lat: 5.9549, lng: 80.5550 },
    "Monaragala": { lat: 6.8728, lng: 81.3507 },
    "Mullaitivu": { lat: 9.2671, lng: 80.8142 },
    "Nuwara Eliya": { lat: 6.9497, lng: 80.7891 },
    "Polonnaruwa": { lat: 7.9403, lng: 81.0188 },
    "Puttalam": { lat: 8.0408, lng: 79.8394 },
    "Ratnapura": { lat: 6.7056, lng: 80.3847 },
    "Trincomalee": { lat: 8.5874, lng: 81.2152 },
    "Vavuniya": { lat: 8.7514, lng: 80.4971 }
  };

  const TOWN_COORDS = {
    "Colombo 04 (Bambalapitiya)": { lat: 6.8935, lng: 79.8554 },
    "Colombo 03 (Kollupitiya)": { lat: 6.9061, lng: 79.8522 },
    "Ella": { lat: 6.8667, lng: 81.0466 },
    "Passara": { lat: 6.9436, lng: 81.1536 },
    "Bandarawela": { lat: 6.8329, lng: 80.9849 },
    "Negombo": { lat: 7.2345, lng: 79.8414 },
    "Nallur": { lat: 9.6746, lng: 80.0294 },
    "Mirissa": { lat: 5.9483, lng: 80.4716 },
    "Uppuveli": { lat: 8.6013, lng: 81.2133 },
    "Peradeniya": { lat: 7.2699, lng: 80.5938 },
    "Unawatuna": { lat: 6.0174, lng: 80.2489 },
    "Hikkaduwa": { lat: 6.1395, lng: 80.1063 }
  };

  

  const DISH_SUGGESTION_CONCEPTS = [
    { id: "Kottu", label: "Kottu", icon: "flame", aliases: ["kottu roti", "kotthu", "kott", "cheese kottu", "කොත්තු"] },
    { id: "Rice & Curry", label: "Rice & Curry", icon: "soup", aliases: ["rice and curry", "bath", "bath kade", "බත්", "රයිස් ඇන්ඩ් කරි"] },
    { id: "Seafood", label: "Seafood & Crab", icon: "fish", aliases: ["crab", "prawns", "cuttlefish", "fish", "කකුළු", "ඉස්සෝ"] },
    { id: "Biriyani", label: "Biriyani", icon: "chef-hat", aliases: ["biryani", "buriyani", "බිරියානි"] },
    { id: "Hoppers & Breakfast", label: "Hoppers & Kiribath", icon: "sunrise", aliases: ["appa", "hoppers", "string hoppers", "kiribath", "ආප්ප", "කිරිබත්", "ඉඳිආප්ප"] },
    { id: "Pol Roti", label: "Pol Roti & Dosai", icon: "disc", aliases: ["pol roti", "roti", "dosai", "parotta", "පොල් රොටි", "තෝසේ"] },
    { id: "Tea & Short Eats", label: "Tea & Short Eats", icon: "coffee", aliases: ["tea", "cutlet", "rolls", "short eats", "තේ"] }
  ];

  const TIME_OF_DAY_SHOWCASE_DISHES = {
    morning: [
      {
        alt: "Sri Lankan Milk Rice Kiribath",
        image: "./assets/images/menu-kiribath.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Steamed String Hoppers",
        image: "./assets/images/menu-stringhoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Crispy Sri Lankan Hoppers",
        image: "./assets/images/menu-hoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Coconut Pol Roti",
        image: "./assets/images/menu-polroti.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Ceylon Morning Tea and Coffee",
        image: "./assets/images/menu-morning-tea.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80"
      }
    ],
    lunch: [
      {
        alt: "Sri Lankan Rice and Curry",
        image: "./assets/images/menu-rice.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Spiced Biriyani",
        image: "./assets/images/menu-biriyani.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Traditional Lamprais",
        image: "./assets/images/menu-lamprais.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Wok Tossed Fried Rice",
        image: "./assets/images/menu-friedrice.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Pol Sambol and Curry Dish",
        image: "./assets/images/menu-curry.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=500&q=80"
      }
    ],
    evening: [
      {
        alt: "Hot Sri Lankan Kottu",
        image: "./assets/images/menu-kottu.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Crispy Egg Hoppers",
        image: "./assets/images/menu-egghoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Evening Biriyani",
        image: "./assets/images/menu-biriyani.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "String Hoppers and Parotta",
        image: "./assets/images/menu-parotta.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Samosas and Short Eats",
        image: "./assets/images/menu-snacks.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80"
      }
    ]
  };

  const DEFAULT_INITIAL_LIMIT = 5;

  const STORAGE_KEYS = {
    THEME: "ceylontable_theme",
    VIEW_MODE: "ceylontable_view_mode",
    VIEWED_SHOPS: "ceylontable_session_viewed"
  };

  const state = {
    locationMode: "all",        // "all" | "gps" | "district" | "town"
    selectedDistrict: "",
    selectedTown: "",
    referenceCoords: null,
    searchTab: "all",           // "all" | "dishes" | "restaurants"
    activeFilter: "",           // empty = initial Top 5 highest-rated view (no chip pre-selected)
    activeDishFilter: "all",
    budgetFilter: { active: false, min: null, max: null, sort: "asc" },
    viewMode: "large",          // "list" | "compact" | "large"
    keyword: "",
    searchVisibleLimit: 10,
    isLoading: true,
    activeSuggestionIdx: -1,
    currentSuggestions: [],
    shops: [],
    sessionViewedIds: new Set()
  };

  let preloaderStarted = false;

  /* Two decorative food loops share one engine:
       - mobile/tablet (< 920px): horizontal, in the hero content column
       - desktop (>= 920px): vertical arc along the hero's right edge
     Only the loop that matches the current viewport runs. */
  const DESKTOP_MQ = "(min-width: 920px)";

  const showcaseLoops = {
    mobile: {
      boxId: "heroMobileShowcase",
      trackId: "heroMobileTrack",
      axis: "x",
      arc: false,
      pauseMs: 1000,
      stepMs: 520,
      built: false,
      itemCount: 0,
      currentIdx: 0,
      phase: "pause",
      elapsedMs: 0
    },
    desktop: {
      boxId: "heroDesktopOrbit",
      trackId: "heroDesktopTrack",
      axis: "y",
      arc: true,
      pauseMs: 1200,
      stepMs: 640,
      built: false,
      itemCount: 0,
      currentIdx: 0,
      phase: "pause",
      elapsedMs: 0
    }
  };

  const showcaseRuntime = {
    rafId: null,
    lastFrameTs: 0,
    heroVisible: true,
    reducedMotion: false
  };

  /* MediaQueryList.addEventListener is missing on Safari < 14 (addListener is the old name). */
  function onMediaChange(mql, handler) {
    if (typeof mql.addEventListener === "function") mql.addEventListener("change", handler);
    else if (typeof mql.addListener === "function") mql.addListener(handler);
  }

  function lucideIcon(name, extraClass) {
    return "<i data-lucide='" + escapeHtml(name) + "' class='icon " + escapeHtml(extraClass || "icon-xs") + "' aria-hidden='true'></i>";
  }

  const LUCIDE_FALLBACK_PATHS = {
    "search": "<circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/>",
    "map-pin": "<path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z'/><circle cx='12' cy='10' r='3'/>",
    "star": "<polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/>",
    "clock": "<circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/>",
    "utensils": "<path d='M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2'/><path d='M7 2v20'/><path d='M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'/>",
    "utensils-crossed": "<path d='m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8'/><path d='M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7'/><path d='m2.1 21.8 6.4-6.3'/>",
    "store": "<path d='m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7'/><path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/><path d='M2 7h20'/>",
    "phone": "<path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'/>",
    "x": "<path d='M18 6 6 18'/><path d='m6 6 12 12'/>",
    "plus": "<path d='M5 12h14'/><path d='M12 5v14'/>",
    "check": "<path d='M20 6 9 17l-5-5'/>",
    "chevron-right": "<path d='m9 18 6-6-6-6'/>",
    "arrow-up": "<path d='m5 12 7-7 7 7'/><path d='M12 19V5'/>",
    "arrow-right": "<path d='M5 12h14'/><path d='m12 5 7 7-7 7'/>",
    "arrow-down": "<path d='M12 5v14'/><path d='m19 12-7 7-7-7'/>",
    "sun": "<circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'/>",
    "moon": "<path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'/>",
    "flame": "<path d='M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'/>",
    "wallet": "<path d='M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1'/><path d='M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4'/>",
    "map": "<polygon points='3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21'/>",
    "external-link": "<path d='M15 3h6v6'/><path d='M10 14 21 3'/><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/>",
    "navigation": "<polygon points='3 11 22 2 13 21 11 13 3 11'/>",
    "list": "<path d='M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'/>",
    "grid-3x3": "<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 9h18M3 15h18M9 3v18M15 3v18'/>",
    "layout-grid": "<rect width='7' height='7' x='3' y='3' rx='1'/><rect width='7' height='7' x='14' y='3' rx='1'/><rect width='7' height='7' x='14' y='14' rx='1'/><rect width='7' height='7' x='3' y='14' rx='1'/>",
    "arrow-left-right": "<path d='M8 3 4 7l4 4'/><path d='M4 7h16'/><path d='m16 21 4-4-4-4'/><path d='M20 17H4'/>",
    "trash-2": "<path d='M3 6h18'/><path d='M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6'/><path d='M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2'/>",
    "globe": "<circle cx='12' cy='12' r='10'/><path d='M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'/><path d='M2 12h20'/>"
  };

  let lucideRetryCount = 0;
  let lucideRetryTimer = null;

  function renderFallbackIcons() {
    document.querySelectorAll("i[data-lucide]").forEach(function (el) {
      const name = el.getAttribute("data-lucide") || "";
      const paths = LUCIDE_FALLBACK_PATHS[name];
      if (!paths) return;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("class", el.className || "icon icon-xs");
      svg.innerHTML = paths;
      if (el.parentNode) el.parentNode.replaceChild(svg, el);
    });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
      return;
    }
    if (!lucideRetryTimer && lucideRetryCount < 6) {
      lucideRetryTimer = setTimeout(function () {
        lucideRetryTimer = null;
        lucideRetryCount += 1;
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons();
        } else if (lucideRetryCount >= 6) {
          renderFallbackIcons();
        } else {
          refreshIcons();
        }
      }, 350);
    } else if (lucideRetryCount >= 6) {
      renderFallbackIcons();
    }
  }

  function trackGA4Event(eventName, params) {
    if (typeof window.gtag === "function") {
      const payload = Object.assign({}, params || {});
      if (window.GA4_MEASUREMENT_ID) payload.send_to = window.GA4_MEASUREMENT_ID;
      window.gtag("event", eventName, payload);
    }
  }

  function normalizeSriLankanPhone(rawInput) {
    const cleaned = String(rawInput || "").replace(/[\s\-()]/g, "");
    const match = cleaned.match(/^(?:\+94|94|0)?(7[01245678][0-9]{7})$/);
    return match ? "+94" + match[1] : null;
  }

  function formatDisplayPhone(rawInput) {
    const norm = normalizeSriLankanPhone(rawInput);
    if (!norm) return rawInput || "";
    return norm.slice(0, 3) + " " + norm.slice(3, 5) + " " + norm.slice(5, 8) + " " + norm.slice(8);
  }

  function isValidGmail(email) {
    return /^[^\s@]+@gmail\.com$/i.test(String(email || "").trim());
  }

  function isStrongPassword(pw) {
    return /.{8,}/.test(pw) && /[A-Z]/.test(pw) && /[a-z]/.test(pw) && /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw);
  }

  function getDishPortionsList(dish) {
    if (!dish) return [];
    const mode = dish.pricing_mode || dish.pricingMode;
    if (mode === "single") return [];

    let raw = dish.portions;
    if (typeof raw === "string") {
      try {
        raw = JSON.parse(raw);
      } catch (e) {
        raw = [];
      }
    }
    if (Array.isArray(raw) && raw.length > 0) {
      return raw
        .filter(function (p) {
          return p && p.price !== null && p.price !== undefined && p.price !== "" && !Number.isNaN(Number(p.price));
        })
        .map(function (p, idx) {
          return {
            label: String(p.label || "").trim() || (idx === 0 ? "Normal" : "Full"),
            price: Number(p.price)
          };
        });
    }

    const list = [];
    if (dish.normalPrice !== null && dish.normalPrice !== undefined && !Number.isNaN(Number(dish.normalPrice))) {
      list.push({ label: "Normal", price: Number(dish.normalPrice) });
    }
    if (dish.fullPrice !== null && dish.fullPrice !== undefined && !Number.isNaN(Number(dish.fullPrice))) {
      list.push({ label: "Full", price: Number(dish.fullPrice) });
    }
    return list;
  }

  function getDishPrimaryPrice(dish) {
    if (!dish) return 0;
    const mode = dish.pricing_mode || dish.pricingMode;
    if (mode === "single" && dish.price !== null && dish.price !== undefined && !Number.isNaN(Number(dish.price))) {
      return Number(dish.price);
    }
    const portions = getDishPortionsList(dish);
    if (portions.length > 0) return portions[0].price;
    if (dish.price !== null && dish.price !== undefined && !Number.isNaN(Number(dish.price))) {
      return Number(dish.price);
    }
    return Number(dish.normalPrice || 0);
  }

  function getDishImage(dish) {
    if (!dish) return "";
    return dish.image_url || dish.image || "";
  }

  function isSafeUrl(rawUrl, allowDataSvg) {
    const val = String(rawUrl || "").trim();
    if (!val) return false;
    if (allowDataSvg && /^data:image\/svg\+xml(;charset=UTF-8)?,/i.test(val)) {
      return true;
    }
    if (/^(\.\/|\/)(?!\/)/.test(val)) {
      return true;
    }
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (e) {
      return false;
    }
  }

  function getSafeUrl(rawUrl, fallbackUrl, allowDataSvg) {
    if (isSafeUrl(rawUrl, allowDataSvg)) return String(rawUrl).trim();
    if (fallbackUrl && isSafeUrl(fallbackUrl, allowDataSvg)) return String(fallbackUrl).trim();
    return allowDataSvg ? createSvgFallback("CeylonTable") : "";
  }

  function getSafeTelHref(rawPhone) {
    const norm = normalizeSriLankanPhone(rawPhone);
    if (!norm) return "";
    return "tel:" + norm;
  }

  function formatClockPart(rawTime) {
    const str = String(rawTime || "").trim();
    if (!str) return "";
    const match = str.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
    if (!match) return str;
    let hour = Number(match[1]);
    const minute = match[2];
    if (Number.isNaN(hour) || hour < 0 || hour > 23) return str;
    const period = hour >= 12 ? "PM" : "AM";
    hour = hour % 12;
    if (hour === 0) hour = 12;
    return String(hour).padStart(2, "0") + ":" + minute + " " + period;
  }

  function formatRestaurantHours(shop) {
    if (!shop) return "Opening hours not listed";
    const openStr = formatClockPart(shop.opening_hours || shop.openingHours || shop.open_time || shop.openTime);
    const closeStr = formatClockPart(shop.closing_hours || shop.closingHours || shop.close_time || shop.closeTime);
    if (openStr && closeStr) return openStr + " \u2013 " + closeStr;
    if (openStr) return "Opens " + openStr;
    if (closeStr) return "Closes " + closeStr;
    return shop.hours || "Opening hours not listed";
  }

  function parseMinutesFromClock(raw) {
    const str = String(raw || "").trim();
    if (!str) return null;
    const m12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (m12) {
      let h = parseInt(m12[1], 10);
      const min = parseInt(m12[2], 10);
      const period = m12[3].toUpperCase();
      if (h < 1 || h > 12 || min < 0 || min > 59) return null;
      if (period === "AM" && h === 12) h = 0;
      if (period === "PM" && h < 12) h += 12;
      return h * 60 + min;
    }
    const m24 = str.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
    if (m24) {
      const h = parseInt(m24[1], 10);
      const min = parseInt(m24[2], 10);
      if (h < 0 || h > 23 || min < 0 || min > 59) return null;
      return h * 60 + min;
    }
    return null;
  }

  function getColomboMinutesNow() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      const h = parseInt(parts.find(function (p) { return p.type === "hour"; }).value, 10);
      const m = parseInt(parts.find(function (p) { return p.type === "minute"; }).value, 10);
      return (h % 24) * 60 + m;
    } catch (e) {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const colombo = new Date(utcMs + 330 * 60000);
      return colombo.getHours() * 60 + colombo.getMinutes();
    }
  }

  function isRestaurantOpenNow(shop) {
    if (!shop) return false;
    const openMin = parseMinutesFromClock(shop.opening_hours);
    const closeMin = parseMinutesFromClock(shop.closing_hours);
    if (openMin === null || closeMin === null) return false;
    const nowMin = getColomboMinutesNow();
    if (closeMin >= openMin) {
      return nowMin >= openMin && nowMin <= closeMin;
    }
    return nowMin >= openMin || nowMin <= closeMin;
  }

  function getShopMinMenuPrice(shop) {
    if (!shop || !Array.isArray(shop.menu) || shop.menu.length === 0) return null;
    let minPrice = null;
    shop.menu.forEach(function (dish) {
      const portions = getDishPortionsList(dish);
      if (portions.length > 0) {
        portions.forEach(function (p) {
          if (p && typeof p.price === "number" && !Number.isNaN(p.price) && p.price >= 0) {
            if (minPrice === null || p.price < minPrice) minPrice = p.price;
          }
        });
      } else if (dish.price !== null && dish.price !== undefined && !Number.isNaN(Number(dish.price))) {
        const val = Number(dish.price);
        if (val >= 0 && (minPrice === null || val < minPrice)) minPrice = val;
      }
    });
    return minPrice;
  }

 function isRestaurantApproved(status) {
    return String(status || "").toLowerCase() === "approved";
  }
  function normalizeShopRecord(raw) {
    const r = raw || {};
    const latNum = Number(r.lat);
    const lngNum = Number(r.lng);
    const rawRating = r.rating !== null && r.rating !== undefined && r.rating !== ""
      ? r.rating
      : (r.google_rating !== null && r.google_rating !== undefined && r.google_rating !== "" ? r.google_rating : r.googleRating);
    const ratingNum = rawRating !== null && rawRating !== undefined && rawRating !== "" ? Number(rawRating) : NaN;
    const viewsNum = Number(r.view_count != null ? r.view_count : r.viewCount);
    const menuItems = Array.isArray(r.menu) ? r.menu.map(function (dish, idx) {
      const hasPrice = dish.price !== null && dish.price !== undefined && dish.price !== "";
      return Object.assign({}, dish, {
        id: String(dish.id || "dish-" + idx),
        name: String(dish.name || "Dish"),
        category: String(dish.category || "Menu"),
        description: String(dish.description || ""),
        pricing_mode: dish.pricing_mode || dish.pricingMode || "portions",
        portions: dish.portions || null,
        price: hasPrice && !Number.isNaN(Number(dish.price)) ? Number(dish.price) : null,
        image: getSafeUrl(dish.image_url || dish.image, "", false),
        remoteFallback: isSafeUrl(dish.remoteFallback, false) ? String(dish.remoteFallback).trim() : "",
        aliases: Array.isArray(dish.aliases) ? dish.aliases : []
      });
    }) : [];

    return {
      id: String(r.id || ""),
      name: String(r.name || "Restaurant"),
      district: String(r.district || "").trim(),
      town: String(r.city || r.town || "").trim(),
      address: String(r.address || "").trim(),
      phone: String(r.phone || "").trim(),
      mapsUrl: getSafeUrl(r.maps_url || r.mapsUrl, "", false),
      lat: Number.isFinite(latNum) ? latNum : null,
      lng: Number.isFinite(lngNum) ? lngNum : null,
      googleRating: Number.isFinite(ratingNum) && ratingNum > 0 ? ratingNum : null,
      opening_hours: String(r.opening_hours || r.openingHours || r.open_time || r.openTime || "").trim(),
      closing_hours: String(r.closing_hours || r.closingHours || r.close_time || r.closeTime || "").trim(),
      hours: String(r.hours || ""),
      budgetTier: String(r.budget_tier || r.budgetTier || "budget"),
      viewCount: Number.isFinite(viewsNum) ? viewsNum : 0,
      image: getSafeUrl(r.cover_image || r.image_url || r.image, "", false),
      remoteFallback: isSafeUrl(r.remoteFallback, false) ? String(r.remoteFallback).trim() : "",
      status: String(r.status || "pending"),
      isHiddenByOwner: Boolean(r.is_hidden_by_owner),
      menu: menuItems
    };
  }

  function renderDishPricePillsHtml(dish) {
    const portions = getDishPortionsList(dish);
    if (portions.length > 0) {
      return portions.map(function (p) {
        return "<span class='price-pill'>" + escapeHtml(p.label) + ": <strong>" + formatLKR(p.price) + "</strong></span>";
      }).join("");
    }
    return "<span class='price-pill'>Price: <strong>" + formatLKR(getDishPrimaryPrice(dish)) + "</strong></span>";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatLKR(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-LK");
  }

  function phoneticKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\bcol\b/g, "colombo")
      .replace(/ph/g, "f")
      .replace(/th/g, "t")
      .replace(/dh/g, "d")
      .replace(/bh/g, "b")
      .replace(/kh/g, "k")
      .replace(/sh/g, "s")
      .replace(/w/g, "v")
      .replace(/y/g, "i")
      .replace(/c(?=[aouk\s]|$)/g, "k")
      .replace(/oo/g, "u")
      .replace(/ee/g, "i")
      .replace(/aa/g, "a")
      .replace(/([a-z])\1+/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function editDistance(a, b) {
    const la = a.length;
    const lb = b.length;
    if (la === 0) return lb;
    if (lb === 0) return la;
    const dp = [];
    for (let i = 0; i <= la; i++) dp[i] = [i];
    for (let j = 0; j <= lb; j++) dp[0][j] = j;
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[la][lb];
  }

  function scoreMatch(rawQuery, targetText, extraAliases) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const t = String(targetText || "").trim().toLowerCase();
    if (!q) return 0;

    if (t) {
      if (t === q) return 120;
      if (t.indexOf(q) === 0) return 105;

      const words = t.split(/[\s()\-&,]+/).filter(Boolean);
      for (let i = 0; i < words.length; i++) {
        if (words[i].indexOf(q) === 0) return 92;
      }
      if (t.indexOf(q) !== -1) return 80;

      const pq = phoneticKey(q).replace(/\s+/g, "");
      const pt = phoneticKey(t).replace(/\s+/g, "");
      if (pq.length >= 2) {
        if (pt.indexOf(pq) === 0) return 76;
        const pWords = phoneticKey(t).split(" ").filter(Boolean);
        for (let i = 0; i < pWords.length; i++) {
          if (pWords[i].indexOf(pq) === 0) return 72;
        }
        if (pq.length >= 3 && pt.indexOf(pq) !== -1) return 66;
      }

      if (pq.length >= 3) {
        const pWords = phoneticKey(t).split(" ").filter(Boolean);
        const maxEdits = pq.length >= 6 ? 2 : 1;
        for (let i = 0; i < pWords.length; i++) {
          const w = pWords[i];
          if (w.length >= pq.length - 1) {
            const prefixSlice = w.slice(0, Math.min(w.length, pq.length));
            const dist = editDistance(pq, prefixSlice);
            if (dist <= maxEdits && pq[0] === w[0]) return 62 - dist * 6;
            if (w.length <= pq.length + 2) {
              const fullDist = editDistance(pq, w);
              if (fullDist <= maxEdits && pq[0] === w[0]) return 58 - fullDist * 6;
            }
          }
        }
      }
    }

    if (Array.isArray(extraAliases)) {
      for (let i = 0; i < extraAliases.length; i++) {
        const aliasScore = scoreMatch(q, extraAliases[i]);
        if (aliasScore > 0) return Math.max(aliasScore - 8, 45);
      }
    }

    return 0;
  }

  function highlightMatchedText(text, rawQuery) {
    const safeText = String(text || "");
    const q = String(rawQuery || "").trim();
    if (!q) return escapeHtml(safeText);

    const idx = safeText.toLowerCase().indexOf(q.toLowerCase());
    if (idx !== -1) {
      return (
        escapeHtml(safeText.slice(0, idx)) +
        "<span class='suggestion-match'>" + escapeHtml(safeText.slice(idx, idx + q.length)) + "</span>" +
        escapeHtml(safeText.slice(idx + q.length))
      );
    }

    const prefixLen = Math.min(q.length, safeText.length);
    if (safeText.toLowerCase().slice(0, 2) === q.toLowerCase().slice(0, 2)) {
      return (
        "<span class='suggestion-match'>" + escapeHtml(safeText.slice(0, prefixLen)) + "</span>" +
        escapeHtml(safeText.slice(prefixLen))
      );
    }
    return escapeHtml(safeText);
  }

  function createSvgFallback(title) {
    const safeTitle = String(title || "CeylonTable").replace(/[<>&"']/g, "");
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'>" +
        "<rect width='800' height='500' fill='#141820'/>" +
        "<circle cx='400' cy='200' r='68' fill='rgba(249,115,22,0.16)'/>" +
        "<g transform='translate(376,176) scale(2)' fill='none' stroke='#f97316' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>" +
          "<path d='M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2'/>" +
          "<path d='M7 2v20'/>" +
          "<path d='M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'/>" +
        "</g>" +
        "<text x='400' y='324' fill='#f8fafc' font-family='sans-serif' font-weight='700' font-size='26' text-anchor='middle'>" + safeTitle + "</text>" +
        "<text x='400' y='360' fill='#94a3b8' font-family='sans-serif' font-size='16' text-anchor='middle'>CeylonTable • Sri Lanka</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function bindImageFallbacks(root) {
    (root || document).querySelectorAll("img[data-svg-title]").forEach(function (img) {
      let stage = 0;
      img.addEventListener("error", function handleImgError() {
        const remote = img.getAttribute("data-remote-fallback");
        if (stage === 0 && remote && img.src !== remote) {
          stage = 1;
          img.src = remote;
          return;
        }
        img.removeEventListener("error", handleImgError);
        img.src = createSvgFallback(img.getAttribute("data-svg-title"));
      });
    });
  }

  function loadSessionViews() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.VIEWED_SHOPS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) state.sessionViewedIds = new Set(parsed);
      }
    } catch (e) {
      state.sessionViewedIds = new Set();
    }
  }

  function saveSessionViews() {
    try {
      sessionStorage.setItem(STORAGE_KEYS.VIEWED_SHOPS, JSON.stringify(Array.from(state.sessionViewedIds)));
    } catch (e) {}
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = function (deg) { return (deg * Math.PI) / 180; };
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3400);
  }

  let suppressSeamBumpUntil = 0;
  let isPastSearchSeam = false;

  function syncScrollToSearchBtn() {
    const btn = document.getElementById("scrollToSearchBtn");
    if (!btn) return;
    const compareFab = document.getElementById("compareFabBtn");
    const hasCompare = Boolean(compareFab && compareFab.classList.contains("is-visible"));
    const blockingIds = ["compareModal", "nearModal", "budgetModal", "menuModal", "itemModal"];
    const blockingOpen = blockingIds.some(function (id) {
      const el = document.getElementById(id);
      return el && !el.hidden;
    });
    const visible = isPastSearchSeam && !state.isLoading && state.shops.length > 0 && !blockingOpen;
    if (!visible && (document.activeElement === btn || btn.contains(document.activeElement))) {
      btn.blur();
    }
    btn.inert = !visible;
    btn.classList.toggle("is-visible", visible);
    btn.classList.toggle("has-compare", visible && hasCompare);
    btn.setAttribute("aria-hidden", String(!visible));
    btn.setAttribute("tabindex", visible ? "0" : "-1");
  }

  function scrollToSearchSection(shouldFocus) {
    const searchSec = document.getElementById("searchSection");
    const kInput = document.getElementById("keywordSearch");
    if (searchSec) {
      const marginTop = parseFloat(window.getComputedStyle(searchSec).scrollMarginTop) || 0;
      const rectTop = searchSec.getBoundingClientRect().top;
      const currentY = window.scrollY || window.pageYOffset || 0;
      const desiredY = Math.max(0, Math.round(currentY + rectTop - marginTop));
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.scrollTo({
        top: desiredY,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
    if (shouldFocus && kInput) {
      setTimeout(function () {
        try {
          kInput.focus({ preventScroll: true });
        } catch (e) {
          kInput.focus();
        }
      }, 420);
    }
  }

  /* Upward seam catch-and-release (touch + wheel/trackpad, cached offsets, passive) + back-to-search shortcut. */
  function initSearchSeamBump() {
    const seam = document.getElementById("searchSection");
    if (!seam) return;

    const passive = { passive: true };
    const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const heroSection = document.querySelector(".hero-section");
    const scrollBtn = document.getElementById("scrollToSearchBtn");

    let seamY = 0;
    let rearmY = 48;
    let showShortcutY = 72;
    let halfScreenPx = 280;
    let reducedMotion = motionQuery ? motionQuery.matches : false;

    let armed = false;
    let seamCaught = false;
    let touchActive = false;
    let pointerActive = false;
    let touchStartClientY = 0;
    let prevY = window.scrollY || window.pageYOffset || 0;
    let lastUserInputTs = 0;
    let lastCatchTs = 0;
    let lastWheelTs = 0;
    let wheelGestureReleaseReady = false;
    let caughtWheelAccum = 0;
    let scrollRafPending = false;
    let scrollRafId = 0;
    let measureRafPending = false;

    function getDocTop(el) {
      let y = 0;
      let cur = el;
      while (cur) {
        y += cur.offsetTop || 0;
        cur = cur.offsetParent;
      }
      return y;
    }

    function measureSeam() {
      measureRafPending = false;
      const vh = window.innerHeight || 600;
      const marginTop = parseFloat(window.getComputedStyle(seam).scrollMarginTop) || 0;
      const seamDocTop = getDocTop(seam);
      seamY = Math.max(0, Math.round(seamDocTop - marginTop));
      rearmY = seamY + 48;
      showShortcutY = Math.max(seamY + 56, Math.round(seamDocTop + 44));
      halfScreenPx = Math.max(200, Math.round(vh * 0.48));
      reducedMotion = motionQuery ? motionQuery.matches : false;

      const y = window.scrollY || window.pageYOffset || 0;
      const nextPast = seamY > 0 && y > showShortcutY;
      if (nextPast !== isPastSearchSeam) {
        isPastSearchSeam = nextPast;
        syncScrollToSearchBtn();
      }
    }

    function scheduleMeasure() {
      if (measureRafPending) return;
      measureRafPending = true;
      window.requestAnimationFrame(measureSeam);
    }

    function clearPendingCatch() {
      if (scrollRafId) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = 0;
      }
      scrollRafPending = false;
    }

    function clampToSeam() {
      try {
        window.scrollTo({ top: seamY, behavior: "instant" });
      } catch (e) {
        window.scrollTo(0, seamY);
      }
      prevY = seamY;
    }

    function catchAtSeam(now) {
      armed = false;
      seamCaught = true;
      lastCatchTs = now;
      wheelGestureReleaseReady = false;
      caughtWheelAccum = 0;
      clampToSeam();
    }

    function jumpToHero(now) {
      clearPendingCatch();
      suppressSeamBumpUntil = now + 1200;
      armed = false;
      seamCaught = false;
      wheelGestureReleaseReady = false;
      caughtWheelAccum = 0;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    }

    function handleScrollFrame() {
      scrollRafPending = false;
      scrollRafId = 0;
      if (seamY <= 0) return;

      const y = window.scrollY || window.pageYOffset || 0;
      const now = performance.now();

      const nextPast = y > showShortcutY;
      if (nextPast !== isPastSearchSeam) {
        isPastSearchSeam = nextPast;
        syncScrollToSearchBtn();
      }

      if (now < suppressSeamBumpUntil) {
        armed = false;
        seamCaught = false;
        wheelGestureReleaseReady = false;
        caughtWheelAccum = 0;
        prevY = y;
        return;
      }

      if (y >= rearmY) {
        armed = true;
        seamCaught = false;
        wheelGestureReleaseReady = false;
        caughtWheelAccum = 0;
        prevY = y;
        return;
      }

      if (!touchActive && !pointerActive && y < seamY - 1) {
        if (seamCaught) {
          clampToSeam();
          return;
        }
        if (armed && prevY >= seamY - 1 && now - lastUserInputTs <= 1500) {
          catchAtSeam(now);
          return;
        }
        if (armed) {
          armed = false;
        }
      }

      prevY = y;
    }

    function onScroll() {
      if (scrollRafPending) return;
      scrollRafPending = true;
      scrollRafId = window.requestAnimationFrame(handleScrollFrame);
    }

    function onWheel(e) {
      const now = performance.now();
      if (e.deltaY < 0) {
        const gap = now - lastWheelTs;
        lastWheelTs = now;
        lastUserInputTs = now;

        if (seamCaught) {
          if (gap >= 240 && now - lastCatchTs >= 240) {
            wheelGestureReleaseReady = true;
            caughtWheelAccum = 0;
          }
          if (wheelGestureReleaseReady) {
            const stepPx = e.deltaMode === 1
              ? -e.deltaY * 32
              : (e.deltaMode === 2 ? -e.deltaY * halfScreenPx : -e.deltaY);
            caughtWheelAccum += stepPx;
            if (caughtWheelAccum >= halfScreenPx) {
              jumpToHero(now);
            }
          }
        }
      } else if (e.deltaY > 0) {
        lastWheelTs = now;
        wheelGestureReleaseReady = false;
        caughtWheelAccum = 0;
      }
    }

    function onPointerDown(e) {
      clearPendingCatch();
      wheelGestureReleaseReady = false;
      caughtWheelAccum = 0;
      if (e.pointerType !== "touch") {
        pointerActive = true;
      }
    }

    function onPointerEnd(e) {
      if (e.pointerType !== "touch") {
        pointerActive = false;
      }
    }

    function onTouchStart(e) {
      if (e.touches.length !== 1) return;
      clearPendingCatch();
      touchActive = true;
      touchStartClientY = e.touches[0].clientY;
      wheelGestureReleaseReady = false;
      caughtWheelAccum = 0;
      lastUserInputTs = performance.now();
      const y = window.scrollY || window.pageYOffset || 0;
      prevY = y;
      if (y >= rearmY) {
        armed = true;
        seamCaught = false;
      }
    }

    function onTouchEnd(e) {
      if (e.touches.length > 0) return;
      touchActive = false;
      const now = performance.now();
      lastUserInputTs = now;

      if (seamY <= 0 || now < suppressSeamBumpUntil) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const pullPx = (e.changedTouches && e.changedTouches[0])
        ? (e.changedTouches[0].clientY - touchStartClientY)
        : 0;

      if (seamCaught) {
        if ((pullPx >= halfScreenPx || seamY - y >= halfScreenPx) && now - lastCatchTs >= 180) {
          jumpToHero(now);
        } else if (y < seamY - 1) {
          clampToSeam();
        }
        return;
      }

      if (armed && y < seamY - 1) {
        catchAtSeam(now);
      }
    }

    if (scrollBtn) {
      scrollBtn.addEventListener("click", function () {
        clearPendingCatch();
        suppressSeamBumpUntil = performance.now() + 1400;
        armed = false;
        seamCaught = false;
        wheelGestureReleaseReady = false;
        caughtWheelAccum = 0;
        scrollToSearchSection(false);
        trackGA4Event("scroll_to_search_click", {});
      });
    }

    measureSeam();
    if (prevY >= rearmY) armed = true;
    isPastSearchSeam = seamY > 0 && prevY > showShortcutY;
    syncScrollToSearchBtn();

    window.addEventListener("scroll", onScroll, passive);
    window.addEventListener("wheel", onWheel, passive);
    window.addEventListener("pointerdown", onPointerDown, passive);
    window.addEventListener("pointerup", onPointerEnd, passive);
    window.addEventListener("pointercancel", onPointerEnd, passive);
    window.addEventListener("touchstart", onTouchStart, passive);
    window.addEventListener("touchend", onTouchEnd, passive);
    window.addEventListener("touchcancel", onTouchEnd, passive);
    window.addEventListener("resize", scheduleMeasure, passive);
    window.addEventListener("keydown", function (e) {
      if (e.key === "Home") {
        clearPendingCatch();
        suppressSeamBumpUntil = performance.now() + 1400;
        armed = false;
        seamCaught = false;
        wheelGestureReleaseReady = false;
        caughtWheelAccum = 0;
      }
    }, passive);

    if (typeof window.ResizeObserver === "function" && heroSection) {
      new window.ResizeObserver(scheduleMeasure).observe(heroSection);
    }
    if (motionQuery) {
      onMediaChange(motionQuery, function (e) { reducedMotion = e.matches; });
    }
  }

  /* Lock page scroll while any modal overlay is open (menu, item, near picker, owner portal). */
  function initModalScrollLock() {
    const overlays = Array.prototype.slice.call(document.querySelectorAll(".modal-overlay"));
    if (overlays.length === 0 || typeof window.MutationObserver !== "function") return;

    function sync() {
      const anyOpen = overlays.some(function (el) { return !el.hidden; });
      document.documentElement.style.overflow = anyOpen ? "hidden" : "";
    }
    const observer = new window.MutationObserver(sync);
    overlays.forEach(function (el) {
      observer.observe(el, { attributes: true, attributeFilter: ["hidden"] });
    });
    sync();
  }

  function renderThemeButtonIcon(theme) {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.innerHTML = lucideIcon(theme === "dark" ? "sun" : "moon", "icon-sm theme-icon");
    refreshIcons();
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.THEME);
    } catch (e) {}
    const theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    renderThemeButtonIcon(theme);

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(STORAGE_KEYS.THEME, next);
        } catch (err) {}
        renderThemeButtonIcon(next);
      });
    }
  }

  const MOBILE_VIEW_MQ = "(max-width: 767px)";

  function getSavedViewMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VIEW_MODE);
      if (saved === "list" || saved === "compact" || saved === "large") {
        return saved;
      }
    } catch (e) {}
    return null;
  }

  function initViewMode() {
    const mobileQuery = window.matchMedia(MOBILE_VIEW_MQ);
    const saved = getSavedViewMode();
    state.viewMode = saved || (mobileQuery.matches ? "list" : "large");
    applyViewModeUI();

    onMediaChange(mobileQuery, function (e) {
      if (getSavedViewMode()) return;
      state.viewMode = e.matches ? "list" : "large";
      applyViewModeUI();
    });
  }

  function setViewMode(mode) {
    if (mode !== "list" && mode !== "compact" && mode !== "large") return;
    state.viewMode = mode;
    try {
      localStorage.setItem(STORAGE_KEYS.VIEW_MODE, mode);
    } catch (e) {}
    applyViewModeUI();
    trackGA4Event("switch_view_mode", { view_mode: mode });
  }

  function applyViewModeUI() {
    const grid = document.getElementById("discoveryGrid");
    if (grid) {
      grid.classList.remove("view-list", "view-compact", "view-large");
      grid.classList.add("view-" + state.viewMode);
    }
    document.querySelectorAll(".view-mode-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-view-mode") === state.viewMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function getTimeMoodConfig() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) {
      return {
        period: "morning",
        icon: "sunrise",
        pill: "Morning • Kiribath, Hoppers & Pol Roti",
        tags: ["Hoppers", "Kandy", "Tea"],
        heroBg: "./assets/images/hero-morning.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1600&q=85"
      };
    }
    if (hour >= 11 && hour < 16) {
      return {
        period: "lunch",
        icon: "sun",
        pill: "Lunch • Rice & Curry, Biriyani & Lamprais",
        tags: ["Rice & Curry", "Passara", "Tea"],
        heroBg: "./assets/images/hero-afternoon.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=85"
      };
    }
    if (hour >= 16 && hour < 19) {
      return {
        period: "evening",
        icon: "clock",
        pill: "Evening • Kottu, Hoppers & Ceylon Tea",
        tags: ["Pol Roti", "Ella", "Tea"],
        heroBg: "./assets/images/hero-evening-night.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85"
      };
    }
    return {
      period: "evening",
      icon: "moon",
      pill: "Night • Kottu, Biriyani & Short Eats",
      tags: ["Kottu", "Colombo", "Tea"],
      heroBg: "./assets/images/hero-evening-night.jpg",
      heroBgFallback: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85"
    };
  }

  function applyTimeOfDayContext() {
    const mood = getTimeMoodConfig();
    const heroBgImg = document.getElementById("heroBgImage");
    const pill = document.getElementById("timeMoodPill");
    const tagsWrap = document.getElementById("timeMoodTags");

    if (heroBgImg) {
      let fallbackStage = 0;
      heroBgImg.onerror = function () {
        if (fallbackStage === 0 && mood.heroBgFallback) {
          fallbackStage = 1;
          heroBgImg.src = mood.heroBgFallback;
          return;
        }
        heroBgImg.hidden = true;
      };
      heroBgImg.hidden = false;
      heroBgImg.src = mood.heroBg;
    }

    if (pill) {
      pill.innerHTML = lucideIcon(mood.icon, "icon-xs") + "<span>" + escapeHtml(mood.pill) + "</span>";
    }

    if (tagsWrap) {
      tagsWrap.innerHTML = mood.tags.map(function (tag) {
        return "<button type='button' class='mood-tag' data-mood-query='" + escapeHtml(tag) + "'>" + lucideIcon("search", "icon-xs") + "<span>" + escapeHtml(tag) + "</span></button>";
      }).join("");

      tagsWrap.querySelectorAll(".mood-tag").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const q = btn.getAttribute("data-mood-query") || "";
          state.keyword = q;
          state.searchVisibleLimit = 10;
          dropSuggestionReference();
          state.searchTab = "all";
          const input = document.getElementById("keywordSearch");
          if (input) input.value = q;
          updateClearKeywordBtn();
          closeSearchSuggestions();
          setUnifiedSearchTab("all");
          scrollToSearchSection(false);
        });
      });
    }
    refreshIcons();
  }

  /* =========================================================
     Pure Circular Time-of-Day Food Showcases (Decorative Only)
     No Text Labels, No Click-to-Search, Strictly 1:1 Circles
     ========================================================= */
  function buildShowcaseDishHtml(dish) {
    return (
      "<div class='showcase-dish'>" +
        "<div class='showcase-dish-circle'>" +
          "<span class='dish-orbit-ring'></span>" +
          "<img class='showcase-dish-img' src='" + escapeHtml(dish.image) + "' alt='" + escapeHtml(dish.alt) + "' width='96' height='96' decoding='async' data-remote-fallback='" + escapeHtml(dish.remoteFallback) + "' data-svg-title='" + escapeHtml(dish.alt) + "' />" +
        "</div>" +
      "</div>"
    );
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function isDesktopViewport() {
    return window.matchMedia(DESKTOP_MQ).matches;
  }

  function getActiveLoop() {
    return isDesktopViewport() ? showcaseLoops.desktop : showcaseLoops.mobile;
  }

  function loopEls(loop) {
    return {
      box: document.getElementById(loop.boxId),
      track: document.getElementById(loop.trackId)
    };
  }

  /* Layout is read once per build/resize, never inside the animation frame. */
  function getLoopGeometry(loop, box, children) {
    if (loop.geo) return loop.geo;
    const isY = loop.axis === "y";
    const geo = {
      half: (isY ? box.clientHeight : box.clientWidth) / 2,
      items: Array.prototype.map.call(children, function (el) {
        const size = isY ? el.offsetHeight : el.offsetWidth;
        return { size: size, mid: (isY ? el.offsetTop : el.offsetLeft) + size / 2 };
      })
    };
    if (geo.half > 0) loop.geo = geo;
    return geo;
  }

  /* Offset (px) that centres children[idx] inside the box along the loop's axis. */
  function getCenteredOffsetForIndex(loop, box, children, idx) {
    if (!box || !children[idx]) return 0;
    const geo = getLoopGeometry(loop, box, children);
    return geo.half - geo.items[idx].mid;
  }

  function setTrackOffset(loop, track, offset) {
    track.style.transform = loop.axis === "y"
      ? "translate3d(0, " + offset.toFixed(2) + "px, 0)"
      : "translate3d(" + offset.toFixed(2) + "px, 0, 0)";
  }

  /* Marks the item closest to the box centre as focused. On the desktop loop it also bends
     the column into an arc (items drift right the further they are from the centre). */
  function applyTrackFocus(loop, box, children, offset) {
    const geo = getLoopGeometry(loop, box, children);
    const ARC_RADIUS = 640;
    let closestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const signed = offset + geo.items[i].mid - geo.half;
      const dist = Math.abs(signed);

      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }

      if (loop.arc) {
        const d = Math.min(dist, ARC_RADIUS * 0.9);
        // Capped so dishes far from the centre never slide past the edge of the orbit box.
        const sag = Math.min(ARC_RADIUS - Math.sqrt(ARC_RADIUS * ARC_RADIUS - d * d), 100);
        el.style.transform = "translate3d(" + sag.toFixed(1) + "px, 0, 0)";
      }
    }

    for (let i = 0; i < children.length; i++) {
      children[i].classList.toggle("is-focused", i === closestIdx);
    }
  }

  function holdLoopAt(loop, box, track, idx) {
    const children = track.children;
    const offset = getCenteredOffsetForIndex(loop, box, children, idx);
    setTrackOffset(loop, track, offset);
    applyTrackFocus(loop, box, children, offset);
  }

  function updateLoopGeometry() {
    const loop = getActiveLoop();
    const els = loopEls(loop);
    loop.geo = null;
    if (!els.box || !els.track || !loop.built || els.track.children.length < 2) return;
    holdLoopAt(loop, els.box, els.track, loop.currentIdx);
  }

  function updateLoopFrame(loop, dt) {
    const els = loopEls(loop);
    const box = els.box;
    const track = els.track;
    if (!box || !track || !loop.built) return;

    const children = track.children;
    const count = loop.itemCount;
    if (children.length === 0 || count === 0) return;

    if (showcaseRuntime.reducedMotion) {
      holdLoopAt(loop, box, track, count);
      return;
    }

    loop.elapsedMs += dt * 1000;

    if (loop.phase === "pause") {
      if (loop.elapsedMs >= loop.pauseMs) {
        loop.elapsedMs -= loop.pauseMs;
        loop.phase = "step";
      } else {
        return;
      }
    }

    if (loop.phase === "step") {
      const progress = Math.min(loop.elapsedMs / loop.stepMs, 1);
      const eased = easeInOutCubic(progress);
      const fromOffset = getCenteredOffsetForIndex(loop, box, children, loop.currentIdx);
      const toOffset = getCenteredOffsetForIndex(loop, box, children, loop.currentIdx + 1);
      const currentOffset = fromOffset + (toOffset - fromOffset) * eased;

      setTrackOffset(loop, track, currentOffset);
      applyTrackFocus(loop, box, children, currentOffset);

      if (progress >= 1) {
        loop.currentIdx += 1;
        if (loop.currentIdx >= count * 2) {
          // Jump back one set (visually identical) so the loop never runs out of items.
          loop.currentIdx -= count;
          holdLoopAt(loop, box, track, loop.currentIdx);
        }
        loop.elapsedMs = 0;
        loop.phase = "pause";
      }
    }
  }

  function buildLoopIfNeeded(loop, dishes) {
    if (loop.built) return;
    const track = document.getElementById(loop.trackId);
    if (!track) return;

    // Three copies of the dish list so the loop can wrap seamlessly.
    track.innerHTML = [dishes, dishes, dishes].map(function (group) {
      return group.map(buildShowcaseDishHtml).join("");
    }).join("");
    bindImageFallbacks(track);

    loop.itemCount = dishes.length;
    loop.currentIdx = dishes.length;
    loop.phase = "pause";
    loop.elapsedMs = 0;
    loop.built = true;
  }

  function initHeroWordRotator() {
    const rotator = document.getElementById("heroRotator");
    if (!rotator) return;

    const WORDS = ["Favourite_", "Spicy_", "Crispy_", "Smoky_", "Tasty_", "Fresh_", "Local_", "Hot_"];
    const INTERVAL_MS = 3000;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let deck = [];
    let currentWord = "Favourite";
    let timerId = null;

    function refillDeck(lastWord) {
      const pool = WORDS.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      if (lastWord && pool[0] === lastWord && pool.length > 1) {
        const swapIdx = 1 + Math.floor(Math.random() * (pool.length - 1));
        const tmp = pool[0];
        pool[0] = pool[swapIdx];
        pool[swapIdx] = tmp;
      }
      return pool;
    }

    function measureWordWidth(wordText) {
      const probe = document.createElement("span");
      probe.className = "hero-rotator-word";
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.style.whiteSpace = "nowrap";
      probe.style.pointerEvents = "none";
      probe.textContent = wordText;
      rotator.appendChild(probe);
      const width = Math.ceil(probe.getBoundingClientRect().width);
      rotator.removeChild(probe);
      return width;
    }

    function syncStaticWidth() {
      if (motionQuery.matches) {
        rotator.style.width = "";
        return;
      }
      const w = measureWordWidth(currentWord);
      if (w > 0) rotator.style.width = w + "px";
    }

    function swapToNextWord() {
      if (motionQuery.matches || document.hidden || !showcaseRuntime.heroVisible) return;
      if (deck.length === 0) deck = refillDeck(currentWord);

      const nextWord = deck.shift();
      if (!nextWord || nextWord === currentWord) return;
      currentWord = nextWord;

      const oldWords = rotator.querySelectorAll(".hero-rotator-word");
      const nextWidth = measureWordWidth(nextWord);
      if (nextWidth > 0) rotator.style.width = nextWidth + "px";

      const incoming = document.createElement("span");
      incoming.className = "hero-rotator-word is-entering";
      incoming.textContent = nextWord;
      rotator.appendChild(incoming);

      oldWords.forEach(function (el) {
        el.classList.remove("is-active", "is-entering");
        el.classList.add("is-exiting");
        setTimeout(function () {
          if (el.parentNode === rotator) rotator.removeChild(el);
        }, 420);
      });

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (incoming.parentNode === rotator) {
            incoming.classList.remove("is-entering");
            incoming.classList.add("is-active");
          }
        });
      });
    }

    function startTimer() {
      if (timerId || motionQuery.matches) return;
      timerId = setInterval(swapToNextWord, INTERVAL_MS);
    }

    function stopTimer() {
      if (!timerId) return;
      clearInterval(timerId);
      timerId = null;
    }

    function handleMotionPrefChange() {
      if (motionQuery.matches) {
        stopTimer();
        currentWord = "Favourite";
        rotator.innerHTML = "<span class='hero-rotator-word is-active'>Favourite</span>";
        rotator.style.width = "";
      } else {
        syncStaticWidth();
        startTimer();
      }
    }

    deck = refillDeck("Favourite");
    syncStaticWidth();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncStaticWidth);
    }
    window.addEventListener("resize", syncStaticWidth, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopTimer();
      else if (!motionQuery.matches) startTimer();
    });
    onMediaChange(motionQuery, handleMotionPrefChange);

    if (!motionQuery.matches) startTimer();
  }

  function initHeroShowcase() {
    const hasAnyTrack = document.getElementById("heroMobileTrack") || document.getElementById("heroDesktopTrack");
    if (!hasAnyTrack) return;

    const mood = getTimeMoodConfig();
    const activeDishes = TIME_OF_DAY_SHOWCASE_DISHES[mood.period] || TIME_OF_DAY_SHOWCASE_DISHES.evening;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    showcaseRuntime.reducedMotion = motionQuery.matches;
    onMediaChange(motionQuery, function (e) {
      showcaseRuntime.reducedMotion = e.matches;
      updateLoopGeometry();
      syncLoop();
    });

    // Build only the loop for the current viewport (the other one stays empty, so its images are never fetched).
    function activateForViewport() {
      buildLoopIfNeeded(getActiveLoop(), activeDishes);
      updateLoopGeometry();
    }
    activateForViewport();

    if (typeof window.ResizeObserver === "function") {
      const boxObserver = new window.ResizeObserver(updateLoopGeometry);
      [showcaseLoops.mobile, showcaseLoops.desktop].forEach(function (loop) {
        const box = loopEls(loop).box;
        if (box) boxObserver.observe(box);
      });
    } else {
      window.addEventListener("resize", updateLoopGeometry, { passive: true });
    }
    onMediaChange(window.matchMedia(DESKTOP_MQ), activateForViewport);

    // Pause the loop and the CSS hero animations while the hero is scrolled out of view.
    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      let retreatRafPending = false;
      let heroH = 1;
      let lastProgress = "";
      const layers = heroSection.querySelectorAll(".hero-bg-layer, .hero-container, .hero-desktop-orbit, .hero-scroll-cue-desktop");
      function measureHero() {
        heroH = Math.max(heroSection.offsetHeight || window.innerHeight || 600, 1);
        updateHeroRetreat();
      }
      function updateHeroRetreat() {
        retreatRafPending = false;
        const scrollY = Math.max(window.scrollY || window.pageYOffset || 0, 0);
        const progress = Math.min(Math.max(scrollY / heroH, 0), 1);
        const value = showcaseRuntime.reducedMotion ? "0" : progress.toFixed(3);
        if (value !== lastProgress) {
          lastProgress = value;
          layers.forEach(function (el) { el.style.setProperty("--hero-progress", value); });
          heroSection.classList.toggle("is-retreating", value > 0 && value < 0.98);
        }
        const visible = progress < 0.98;
        showcaseRuntime.heroVisible = visible;
        heroSection.classList.toggle("is-offscreen", !visible);
        syncLoop();
      }

      window.addEventListener("scroll", function () {
        if (retreatRafPending) return;
        retreatRafPending = true;
        window.requestAnimationFrame(updateHeroRetreat);
      }, { passive: true });
      window.addEventListener("resize", measureHero, { passive: true });
      if (typeof window.ResizeObserver === "function") {
        new window.ResizeObserver(measureHero).observe(heroSection);
      }
      onMediaChange(motionQuery, updateHeroRetreat);
      measureHero();
    }

    function tick(ts) {
      if (!showcaseRuntime.lastFrameTs) showcaseRuntime.lastFrameTs = ts;
      const dt = Math.min((ts - showcaseRuntime.lastFrameTs) / 1000, 0.05);
      showcaseRuntime.lastFrameTs = ts;

      updateLoopFrame(getActiveLoop(), dt);

      showcaseRuntime.rafId = window.requestAnimationFrame(tick);
    }

    /* Run the frame loop only while the showcase can actually be seen moving. */
    function syncLoop() {
      const run = showcaseRuntime.heroVisible && !document.hidden && !showcaseRuntime.reducedMotion;
      if (run && !showcaseRuntime.rafId) {
        showcaseRuntime.lastFrameTs = 0;
        showcaseRuntime.rafId = window.requestAnimationFrame(tick);
      } else if (!run && showcaseRuntime.rafId) {
        window.cancelAnimationFrame(showcaseRuntime.rafId);
        showcaseRuntime.rafId = null;
      }
    }

    document.addEventListener("visibilitychange", syncLoop);
    syncLoop();
  }

  /* =========================================================
     Live Autocomplete Suggestions Engine
     ========================================================= */
  let suggestionCatalogCache = null;

  function buildSuggestionCatalog() {
    if (suggestionCatalogCache) return suggestionCatalogCache;
    const catalog = [];
    const seen = new Set();

    function addItem(item) {
      const key = item.type + "::" + item.value.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      catalog.push(item);
    }

    DISH_SUGGESTION_CONCEPTS.forEach(function (cat) {
      addItem({
        type: "dish",
        badge: "Dish",
        icon: cat.icon,
        title: cat.label,
        subtitle: "Explore all " + cat.label + " across Sri Lanka",
        value: cat.id,
        aliases: cat.aliases
      });
    });

    state.shops.filter(function (s) { return isRestaurantApproved(s.status); }).forEach(function (shop) {
      (shop.menu || []).forEach(function (dish) {
        addItem({
          type: "dish",
          badge: "Dish",
          icon: "utensils-crossed",
          title: dish.name,
          subtitle: shop.name + " • " + formatLKR(getDishPrimaryPrice(dish)),
          value: dish.name,
          aliases: [dish.category].concat(dish.aliases || [])
        });
      });

      addItem({
        type: "restaurant",
        badge: "Restaurant",
        icon: "store",
        title: shop.name,
        subtitle: shop.town + ", " + shop.district + " • Google " + (shop.googleRating ? shop.googleRating.toFixed(1) : "N/A"),
        value: shop.name,
        aliases: [shop.town, shop.district]
      });
    });

    Object.keys(SRI_LANKA_LOCATIONS).sort().forEach(function (district) {
      addItem({
        type: "location",
        locKind: "district",
        district: district,
        town: "",
        badge: "District",
        icon: "globe",
        title: district,
        subtitle: "Sri Lanka District • " + SRI_LANKA_LOCATIONS[district].length + " towns",
        value: district,
        aliases: []
      });

      SRI_LANKA_LOCATIONS[district].forEach(function (town) {
        addItem({
          type: "location",
          locKind: "town",
          district: district,
          town: town,
          badge: "Town",
          icon: "map-pin",
          title: town,
          subtitle: district + " District",
          value: town,
          aliases: []
        });
      });
    });

    suggestionCatalogCache = catalog;
    return catalog;
  }

  function getLiveSuggestions(rawQuery) {
    const q = String(rawQuery || "").trim();
    if (!q) return [];

    const catalog = buildSuggestionCatalog();
    const scored = [];

    catalog.forEach(function (item) {
      const s = scoreMatch(q, item.title, item.aliases);
      if (s > 0) {
        const priorityBoost = item.type === "dish" ? 5 : (item.locKind === "district" ? 2 : 0);
        scored.push({ item: item, score: s + priorityBoost });
      }
    });

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.title.localeCompare(b.item.title);
    });

    return scored.slice(0, 9).map(function (entry) { return entry.item; });
  }

  function renderSearchSuggestions(rawQuery) {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (!list || !input) return;

    const q = String(rawQuery || "").trim();
    if (!q) {
      closeSearchSuggestions();
      return;
    }

    const suggestions = getLiveSuggestions(q);
    state.currentSuggestions = suggestions;
    state.activeSuggestionIdx = -1;

    if (suggestions.length === 0) {
      closeSearchSuggestions();
      return;
    }

    list.innerHTML = suggestions.map(function (item, idx) {
      const badgeClass =
        item.type === "dish" ? "is-dish" :
        item.type === "location" ? "is-location" : "is-restaurant";

      return (
        "<li id='search-sug-" + idx + "' class='suggestion-item' role='option' aria-selected='false' data-sug-idx='" + idx + "' data-sug-type='" + escapeHtml(item.type) + "'>" +
          "<div class='suggestion-main'>" +
            "<span class='suggestion-icon'>" + lucideIcon(item.icon, "icon-sm") + "</span>" +
            "<div class='suggestion-text'>" +
              "<span class='suggestion-title'>" + highlightMatchedText(item.title, q) + "</span>" +
              "<span class='suggestion-sub'>" + escapeHtml(item.subtitle) + "</span>" +
            "</div>" +
          "</div>" +
          "<span class='suggestion-type-badge " + badgeClass + "'>" + escapeHtml(item.badge) + "</span>" +
        "</li>"
      );
    }).join("");

    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");

    list.querySelectorAll(".suggestion-item").forEach(function (el) {
      el.addEventListener("mousedown", function (e) {
        e.preventDefault();
        const idx = Number(el.getAttribute("data-sug-idx"));
        applySearchSuggestion(state.currentSuggestions[idx]);
      });
    });

    refreshIcons();
  }

  function closeSearchSuggestions() {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (list) {
      list.hidden = true;
      list.innerHTML = "";
    }
    if (input) {
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
    }
    state.activeSuggestionIdx = -1;
    state.currentSuggestions = [];
  }

  function highlightActiveSuggestion(nextIdx) {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (!list || state.currentSuggestions.length === 0) return;

    const total = state.currentSuggestions.length;
    state.activeSuggestionIdx = ((nextIdx % total) + total) % total;

    list.querySelectorAll(".suggestion-item").forEach(function (el, idx) {
      const isActive = idx === state.activeSuggestionIdx;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        if (input) input.setAttribute("aria-activedescendant", el.id);
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function applySearchSuggestion(item) {
    if (!item) return;
    state.searchVisibleLimit = 10;
    const input = document.getElementById("keywordSearch");

    if (item.type === "location") {
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();

      state.referenceCoords = item.locKind === "town"
        ? (TOWN_COORDS[item.town] || DISTRICT_COORDS[item.district] || null)
        : (DISTRICT_COORDS[item.district] || null);

      setUnifiedSearchTab("all");
      trackGA4Event("select_autocomplete_location", { value: item.value, kind: item.locKind });
    } else if (item.type === "dish") {
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();
      setUnifiedSearchTab("all");
      trackGA4Event("select_autocomplete_dish", { value: item.value });
    } else {
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();
      setUnifiedSearchTab("restaurants");
      trackGA4Event("select_autocomplete_restaurant", { value: item.value });
    }

    scrollToSearchSection(false);
  }

  function getActiveLocationShortLabel() {
    if (state.locationMode === "gps") return "GPS";
    if (state.locationMode === "town" && state.selectedTown) return state.selectedTown;
    if (state.locationMode === "district" && state.selectedDistrict) return state.selectedDistrict;
    return "";
  }

  function updateLocationUI() {
    const gpsBtn = document.getElementById("gpsBtn");
    const hasLoc = state.locationMode !== "all";
    const shortLabel = getActiveLocationShortLabel();

    if (gpsBtn) {
      gpsBtn.classList.toggle("active", state.locationMode === "gps");
    }

    document.querySelectorAll(".near-filter-chip").forEach(function (chip) {
      chip.classList.toggle("location-set", hasLoc);
      const labelSpan = chip.querySelector(".near-chip-label");
      if (labelSpan) {
        labelSpan.textContent = shortLabel ? "Near: " + shortLabel : "Near";
      }
    });

    ["clearNearRestChip", "clearNearDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.hidden = !hasLoc;
    });

    refreshIcons();
  }

  /* =========================================================
     "Near" Location Picker: GPS First + Single Combined Combobox
     ========================================================= */
  function openNearModal() {
    const modal = document.getElementById("nearModal");
    const input = document.getElementById("nearLocationSearch");
    const clearSearchBtn = document.getElementById("clearNearSearchBtn");
    if (!modal) return;

    if (input) input.value = "";
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    renderNearComboboxOptions("");
    modal.hidden = false;
    refreshIcons();
    if (input) {
      setTimeout(function () { input.focus(); }, 40);
    }
  }

  function closeNearModal() {
    const modal = document.getElementById("nearModal");
    if (modal) modal.hidden = true;
  }

  function renderNearComboboxOptions(rawQuery) {
    const list = document.getElementById("nearLocationOptions");
    const hint = document.getElementById("nearComboboxHint");
    if (!list) return;

    const q = String(rawQuery || "").trim();
    const districts = Object.keys(SRI_LANKA_LOCATIONS).sort();

    if (!q) {
      if (hint) {
        hint.textContent = "Showing all 25 districts — start typing to also match towns & cities.";
      }
      list.innerHTML = districts.map(function (district) {
        const isSelected = state.locationMode === "district" && state.selectedDistrict === district;
        return (
          "<li class='near-option-item " + (isSelected ? "selected" : "") + "' role='option' aria-selected='" + String(isSelected) + "' data-loc-type='district' data-district='" + escapeHtml(district) + "' tabindex='0'>" +
            "<span class='near-option-main'>" +
              lucideIcon("map-pin", "icon-xs") +
              "<span class='near-option-title'>" + escapeHtml(district) + "</span>" +
            "</span>" +
            "<span class='near-option-meta'>District • " + SRI_LANKA_LOCATIONS[district].length + " towns</span>" +
          "</li>"
        );
      }).join("");
      bindNearOptionClicks(list);
      refreshIcons();
      return;
    }

    const matches = [];
    districts.forEach(function (district) {
      const dScore = scoreMatch(q, district);
      if (dScore > 0) {
        matches.push({
          type: "district",
          district: district,
          town: "",
          title: district,
          meta: "District (" + SRI_LANKA_LOCATIONS[district].length + " towns)",
          score: dScore + 5
        });
      }
      SRI_LANKA_LOCATIONS[district].forEach(function (town) {
        const tScore = scoreMatch(q, town);
        if (tScore > 0) {
          matches.push({
            type: "town",
            district: district,
            town: town,
            title: town,
            meta: district + " District",
            score: tScore
          });
        }
      });
    });

    matches.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.title.localeCompare(b.title);
    });

    if (hint) {
      hint.textContent = matches.length + " matching district" + (matches.length === 1 ? "" : "s") + " & town" + (matches.length === 1 ? "" : "s") + " found.";
    }

    if (matches.length === 0) {
      list.innerHTML = "<li class='dropdown-empty'>No matching district or town found for \"" + escapeHtml(q) + "\"</li>";
      return;
    }

    list.innerHTML = matches.map(function (item) {
      const isSelected =
        (item.type === "district" && state.locationMode === "district" && state.selectedDistrict === item.district) ||
        (item.type === "town" && state.locationMode === "town" && state.selectedTown === item.town && state.selectedDistrict === item.district);

      return (
        "<li class='near-option-item " + (isSelected ? "selected" : "") + "' role='option' aria-selected='" + String(isSelected) + "' data-loc-type='" + item.type + "' data-district='" + escapeHtml(item.district) + "' data-town='" + escapeHtml(item.town) + "' tabindex='0'>" +
          "<span class='near-option-main'>" +
            lucideIcon(item.type === "district" ? "globe" : "map-pin", "icon-xs") +
            "<span class='near-option-title'>" + highlightMatchedText(item.title, q) + "</span>" +
          "</span>" +
          "<span class='near-option-meta'>" + escapeHtml(item.meta) + "</span>" +
        "</li>"
      );
    }).join("");

    bindNearOptionClicks(list);
    refreshIcons();
  }

  function bindNearOptionClicks(list) {
    list.querySelectorAll(".near-option-item").forEach(function (li) {
      function selectItem() {
        const type = li.getAttribute("data-loc-type");
        const district = li.getAttribute("data-district") || "";
        const town = li.getAttribute("data-town") || "";
        applyManualNearLocation(type, district, town);
      }
      li.addEventListener("click", selectItem);
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem();
        }
      });
    });
  }

  function applyManualNearLocation(type, district, town) {
    const gpsStatus = document.getElementById("gpsStatusText");
    if (gpsStatus) gpsStatus.textContent = "";

    if (type === "town" && town) {
      state.locationMode = "town";
      state.selectedDistrict = district;
      state.selectedTown = town;
      state.referenceCoords = TOWN_COORDS[town] || DISTRICT_COORDS[district] || { lat: 6.9271, lng: 79.8612 };
      showToast("Showing nearest spots for " + town + ", " + district + ".");
      trackGA4Event("near_select_town", { district: district, town: town });
    } else if (district) {
      state.locationMode = "district";
      state.selectedDistrict = district;
      state.selectedTown = "";
      state.referenceCoords = DISTRICT_COORDS[district] || { lat: 6.9271, lng: 79.8612 };
      showToast("Showing nearest spots in " + district + " District.");
      trackGA4Event("near_select_district", { district: district });
    }

    state.activeFilter = "nearest";
    state.activeDishFilter = "nearest";
    syncFilterChipActiveStates(true);
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
  }

  function updateBudgetUI() {
    const bf = state.budgetFilter;
    const isActive = Boolean(bf && bf.active);
    let label = "Budget";
    if (isActive) {
      if (bf.min !== null && bf.max !== null) label = "Budget (" + bf.min + "–" + bf.max + ")";
      else if (bf.max !== null) label = "Budget (≤" + bf.max + ")";
      else if (bf.min !== null) label = "Budget (≥" + bf.min + ")";
      else label = bf.sort === "desc" ? "Budget (High→Low)" : "Budget (Low→High)";
    }

    document.querySelectorAll(".budget-filter-chip").forEach(function (chip) {
      chip.classList.toggle("location-set", isActive);
      const lbl = chip.querySelector(".budget-chip-label");
      if (lbl) lbl.textContent = label;
    });

    ["clearBudgetRestChip", "clearBudgetDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.hidden = !isActive;
    });

    refreshIcons();
  }

  function openBudgetModal() {
    const modal = document.getElementById("budgetModal");
    if (!modal) return;
    const minEl = document.getElementById("budgetMinInput");
    const maxEl = document.getElementById("budgetMaxInput");
    if (minEl) minEl.value = state.budgetFilter.min !== null ? String(state.budgetFilter.min) : "";
    if (maxEl) maxEl.value = state.budgetFilter.max !== null ? String(state.budgetFilter.max) : "";
    document.querySelectorAll("[data-budget-sort]").forEach(function (btn) {
      const active = btn.getAttribute("data-budget-sort") === state.budgetFilter.sort;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    modal.hidden = false;
    refreshIcons();
    if (minEl) setTimeout(function () { minEl.focus(); }, 40);
  }

  function closeBudgetModal() {
    const modal = document.getElementById("budgetModal");
    if (modal) modal.hidden = true;
  }

  function clearBudgetFilter(silent) {
    state.budgetFilter = { active: false, min: null, max: null, sort: "asc" };
    if (state.activeFilter === "budget") state.activeFilter = "";
    if (state.activeDishFilter === "budget") state.activeDishFilter = "all";
    state.searchVisibleLimit = 10;
    syncFilterChipActiveStates(false);
    updateBudgetUI();
    closeBudgetModal();
    renderDiscovery();
    if (!silent) showToast("Budget filter cleared.");
  }

  function clearNearLocation(silent) {
    state.locationMode = "all";
    state.selectedDistrict = "";
    state.selectedTown = "";
    state.referenceCoords = null;
    if (state.activeFilter === "nearest") {
      state.activeFilter = state.keyword.trim() ? "all" : "";
    }
    if (state.activeDishFilter === "nearest") {
      state.activeDishFilter = "all";
    }

    const gpsStatus = document.getElementById("gpsStatusText");
    if (gpsStatus) gpsStatus.textContent = "";

    syncFilterChipActiveStates(true);
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
    if (!silent) showToast("Near filter cleared.");
  }

  function requestUserLocation() {
    const statusEl = document.getElementById("gpsStatusText");
    const gpsBtn = document.getElementById("gpsBtn");
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = "GPS is not supported by this browser.";
      return;
    }
    if (statusEl) statusEl.textContent = "Detecting your current GPS location...";
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.locationMode = "gps";
        state.selectedDistrict = "";
        state.selectedTown = "";
        state.referenceCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (gpsBtn) gpsBtn.classList.add("active");
        if (statusEl) {
          statusEl.textContent = "GPS active (" + state.referenceCoords.lat.toFixed(3) + ", " + state.referenceCoords.lng.toFixed(3) + ") — Nearest sorting enabled.";
        }
        state.activeFilter = "nearest";
        state.activeDishFilter = "nearest";
        syncFilterChipActiveStates(true);
        updateLocationUI();
        closeNearModal();
        renderDiscovery();
        showToast("GPS active! Sorted by nearest to your location.");
        trackGA4Event("gps_enabled", {});
      },
      function () {
        state.locationMode = "gps";
        state.selectedDistrict = "";
        state.selectedTown = "";
        state.referenceCoords = { lat: 6.9061, lng: 79.8522 };
        if (gpsBtn) gpsBtn.classList.add("active");
        if (statusEl) {
          statusEl.textContent = "GPS permission blocked — previewing Nearest from Colombo 03.";
        }
        state.activeFilter = "nearest";
        state.activeDishFilter = "nearest";
        syncFilterChipActiveStates(true);
        updateLocationUI();
        closeNearModal();
        renderDiscovery();
        showToast("GPS blocked — previewing Nearest from Colombo 03.");
      },
      { enableHighAccuracy: false, timeout: 7000 }
    );
  }

  function centerActiveFilterChip(containerSelector, smooth) {
    const row = document.querySelector(containerSelector);
    if (!row || row.hidden) return;
    const isNarrow = window.matchMedia("(max-width: 768px)").matches;
    const isOverflowing = row.scrollWidth > row.clientWidth + 2;
    if (!isNarrow && !isOverflowing) return;

    const activeChip = row.querySelector(".active");
    if (!activeChip) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = smooth && !reduceMotion ? "smooth" : "auto";
    activeChip.scrollIntoView({ behavior: behavior, inline: "center", block: "nearest" });
  }

  function syncFilterChipActiveStates(shouldScroll) {
    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-filter") === state.activeFilter);
    });
    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-dish-filter") === state.activeDishFilter);
    });

    if (shouldScroll !== false) {
      centerActiveFilterChip("#restaurantFilterRow", true);
      centerActiveFilterChip("#dishFilterRow", true);
    }
  }

  function setFilter(filterKey) {
    state.activeFilter = state.activeFilter === filterKey ? "" : filterKey;
    state.searchVisibleLimit = 10;
    syncFilterChipActiveStates(Boolean(state.activeFilter));
    renderDiscovery();
  }

  function setDishFilter(filterKey) {
    state.activeDishFilter = state.activeDishFilter === filterKey ? "all" : filterKey;
    state.searchVisibleLimit = 10;
    syncFilterChipActiveStates(state.activeDishFilter !== "all");
    renderDiscovery();
  }

  function setUnifiedSearchTab(tabKey) {
    state.searchTab = tabKey;
    state.searchVisibleLimit = 10;
    const scopeBtn = document.getElementById("searchScopeCycleBtn");
    if (scopeBtn) scopeBtn.setAttribute("data-scope", tabKey);
    renderDiscovery();
  }

  /* A town/district chosen from the search suggestions sets a temporary distance reference.
     Drop it as soon as the keyword changes, unless the person set a real "Near" location. */
  function dropSuggestionReference() {
    if (state.locationMode === "all") state.referenceCoords = null;
  }

  function updateClearKeywordBtn() {
    const btn = document.getElementById("clearKeywordBtn");
    if (btn) btn.hidden = state.keyword.trim() === "";
  }

  function getScopedShopsWithDistance() {
    const activeShops = state.shops.filter(function (s) { return isRestaurantApproved(s.status) && !s.isHiddenByOwner; }).map(function (s) {
      const copy = Object.assign({}, s);
      if (state.referenceCoords && typeof s.lat === "number" && typeof s.lng === "number") {
        copy.distanceKm = haversineKm(state.referenceCoords.lat, state.referenceCoords.lng, s.lat, s.lng);
      } else {
        copy.distanceKm = null;
      }
      return copy;
    });

    if (state.locationMode === "town" && state.selectedTown) {
      const exactTown = activeShops.filter(function (s) { return s.town === state.selectedTown; });
      if (exactTown.length > 0) {
        return { shops: exactTown, scopeNote: "in " + state.selectedTown + ", " + state.selectedDistrict };
      }
      const sameDistrict = activeShops.filter(function (s) { return s.district === state.selectedDistrict; });
      if (sameDistrict.length > 0) {
        return {
          shops: sameDistrict,
          scopeNote: "nearest spots near " + state.selectedTown + " (" + state.selectedDistrict + " District)"
        };
      }
      return {
        shops: activeShops,
        scopeNote: "nearest spots across Sri Lanka to " + state.selectedTown + ", " + state.selectedDistrict
      };
    }

    if (state.locationMode === "district" && state.selectedDistrict) {
      const exactDistrict = activeShops.filter(function (s) { return s.district === state.selectedDistrict; });
      if (exactDistrict.length > 0) {
        return { shops: exactDistrict, scopeNote: "in " + state.selectedDistrict + " District" };
      }
      return {
        shops: activeShops,
        scopeNote: "nearest spots across Sri Lanka to " + state.selectedDistrict + " District"
      };
    }

    if (state.locationMode === "gps") {
      return { shops: activeShops, scopeNote: "nearest to your GPS location" };
    }

    return { shops: activeShops, scopeNote: "across all 25 Districts in Sri Lanka" };
  }

  function applyRestaurantFilters(list, keywordQuery) {
    let filtered = list.slice();
    if (keywordQuery) {
      filtered = filtered.filter(function (s) {
        const shopScore = Math.max(
          scoreMatch(keywordQuery, s.name),
          scoreMatch(keywordQuery, s.district),
          scoreMatch(keywordQuery, s.town),
          scoreMatch(keywordQuery, s.address)
        );
        const menuScore = (s.menu || []).reduce(function (best, m) {
          return Math.max(best, scoreMatch(keywordQuery, m.name, m.aliases), scoreMatch(keywordQuery, m.category));
        }, 0);
        return Math.max(shopScore, menuScore) > 0;
      });
    }

    if (state.activeFilter === "open_now") {
      filtered = filtered.filter(isRestaurantOpenNow);
    }

    if (state.budgetFilter && state.budgetFilter.active) {
      const minB = state.budgetFilter.min;
      const maxB = state.budgetFilter.max;
      const hasRange = minB !== null || maxB !== null;
      if (hasRange) {
        filtered = filtered.filter(function (s) {
          const minMenu = getShopMinMenuPrice(s);
          if (minMenu === null) return false;
          if (minB !== null && minMenu < minB) return false;
          if (maxB !== null && minMenu > maxB) return false;
          return true;
        });
      }
      filtered.sort(function (a, b) {
        const pa = getShopMinMenuPrice(a);
        const pb = getShopMinMenuPrice(b);
        const va = pa !== null ? pa : (state.budgetFilter.sort === "desc" ? -1 : Number.MAX_SAFE_INTEGER);
        const vb = pb !== null ? pb : (state.budgetFilter.sort === "desc" ? -1 : Number.MAX_SAFE_INTEGER);
        return state.budgetFilter.sort === "desc" ? (vb - va) : (va - vb);
      });
    } else if (state.activeFilter === "top_rated") {
      filtered.sort(function (a, b) { return (b.googleRating || 0) - (a.googleRating || 0); });
    } else if (state.activeFilter === "nearest" && state.referenceCoords) {
      filtered.sort(function (a, b) {
        return (a.distanceKm !== null ? a.distanceKm : 9999) - (b.distanceKm !== null ? b.distanceKm : 9999);
      });
    }
    return filtered;
  }

  function collectDishItems(shopsList, keywordQuery) {
    let items = [];
    shopsList.forEach(function (shop) {
      (shop.menu || []).forEach(function (dish) {
        if (keywordQuery) {
          const matchScore = Math.max(
            scoreMatch(keywordQuery, dish.name, dish.aliases),
            scoreMatch(keywordQuery, dish.category),
            scoreMatch(keywordQuery, dish.description),
            scoreMatch(keywordQuery, shop.name),
            scoreMatch(keywordQuery, shop.district),
            scoreMatch(keywordQuery, shop.town)
          );
          if (matchScore <= 0) return;
        }
        items.push({
          dish: dish,
          shop: shop
        });
      });
    });

    if (state.activeDishFilter === "open_now") {
      items = items.filter(function (entry) { return isRestaurantOpenNow(entry.shop); });
    }

    if (state.budgetFilter && state.budgetFilter.active) {
      const minB = state.budgetFilter.min;
      const maxB = state.budgetFilter.max;
      const hasRange = minB !== null || maxB !== null;
      if (hasRange) {
        items = items.filter(function (entry) {
          const p = getDishPrimaryPrice(entry.dish);
          if (p === null || p === undefined || Number.isNaN(Number(p))) return false;
          if (minB !== null && p < minB) return false;
          if (maxB !== null && p > maxB) return false;
          return true;
        });
      }
      items.sort(function (a, b) {
        const pa = getDishPrimaryPrice(a.dish);
        const pb = getDishPrimaryPrice(b.dish);
        return state.budgetFilter.sort === "desc" ? (pb - pa) : (pa - pb);
      });
    } else if (state.activeDishFilter === "top_rated") {
      items.sort(function (a, b) { return (b.shop.googleRating || 0) - (a.shop.googleRating || 0); });
    } else if (state.activeDishFilter === "nearest" && state.referenceCoords) {
      items.sort(function (a, b) {
        return (a.shop.distanceKm !== null ? a.shop.distanceKm : 9999) - (b.shop.distanceKm !== null ? b.shop.distanceKm : 9999);
      });
    }
    return items;
  }

  function renderRestaurantCardHtml(shop) {
    const distanceBadge = shop.distanceKm !== null
      ? "<span class='badge badge-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km away</span></span>"
      : "";
    const budgetBadge = shop.budgetTier === "budget"
      ? "<span class='badge badge-budget'>" + lucideIcon("wallet", "icon-xs") + "<span>Budget-Friendly</span></span>"
      : "";
    const ratingBadge = shop.googleRating
      ? "<span class='badge badge-google' title='Google Rating (non-binding reference)'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>Google " + shop.googleRating.toFixed(1) + "</span></span>"
      : "";

    let listCueHtml = "";
    if (shop.distanceKm !== null) {
      listCueHtml = "<span class='list-highlight-tag is-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km</span></span>";
    } else if (shop.googleRating) {
      listCueHtml = "<span class='list-highlight-tag is-rating'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>" + shop.googleRating.toFixed(1) + "</span></span>";
    }

    const locTown = shop.town || shop.district || "Sri Lanka";
    const locExtraParts = [];
    if (shop.district && shop.district !== locTown) locExtraParts.push(shop.district);
    if (shop.address) locExtraParts.push(shop.address);
    const locExtraHtml = locExtraParts.length > 0
      ? "<span class='loc-extra'>, " + escapeHtml(locExtraParts.join(" \u2022 ")) + "</span>"
      : "";
    const shopImgSrc = shop.image || shop.remoteFallback || createSvgFallback(shop.name);

    return (
      "<article class='shop-card glass-surface' data-shop-id='" + escapeHtml(shop.id) + "' tabindex='0'>" +
        "<div class='shop-img-wrap'>" +
          "<img class='shop-img' src='" + escapeHtml(shopImgSrc) + "' alt='" + escapeHtml(shop.name) + "' loading='lazy' decoding='async' data-remote-fallback='" + escapeHtml(shop.remoteFallback || "") + "' data-svg-title='" + escapeHtml(shop.name) + "' />" +
          "<div class='card-badges-top'>" + ratingBadge + budgetBadge + "</div>" +
          distanceBadge +
        "</div>" +
        "<div class='shop-body'>" +
          "<h3 class='shop-name'>" + escapeHtml(shop.name) + "</h3>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span><span class='loc-town'>" + escapeHtml(locTown) + "</span>" + locExtraHtml + "</span></p>" +
          "<p class='shop-hours'>" + lucideIcon("clock", "icon-xs") + "<span>" + escapeHtml(formatRestaurantHours(shop)) + "<span class='poya-note'>* Special / Poya day hours follow Terms &amp; Conditions</span></span></p>" +
          "<div class='shop-footer'>" +
            "<span class='view-count-pill'>" + lucideIcon("utensils", "icon-xs") + "<span>" + (Array.isArray(shop.menu) ? shop.menu.length : 0) + " dishes</span></span>" +
            (shop.mapsUrl ? "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip' data-stop-card='true'>" + lucideIcon("map", "icon-xs") + "<span>Google Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" : "") +
          "</div>" +
        "</div>" +
        "<div class='list-right-col'>" +
          listCueHtml +
          "<span class='list-tap-cue' aria-hidden='true'><span>Menu</span>" + lucideIcon("chevron-right", "icon-xs") + "</span>" +
        "</div>" +
      "</article>"
    );
  }

  function renderDishCardHtml(entry) {
    const dish = entry.dish;
    const shop = entry.shop;
    const distanceBadge = shop.distanceKm !== null
      ? "<span class='badge badge-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km away</span></span>"
      : "";
    const ratingBadge = shop.googleRating
      ? "<span class='badge badge-google' title='Google Rating (non-binding reference)'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>Google " + shop.googleRating.toFixed(1) + "</span></span>"
      : "";
    const catBadge = "<span class='badge badge-category'>" + escapeHtml(dish.category) + "</span>";
    const dishNote = dish.description || dish.category;

    const defaultPortionKey = getDishPortionsList(dish).length > 0 ? "normal" : "single";
    const dishImgSrc = getDishImage(dish) || dish.remoteFallback || createSvgFallback(dish.name);
    const dishLocText = [shop.town, shop.district].filter(Boolean).join(", ") || "Sri Lanka";

    return (
      "<article class='dish-result-card glass-surface' data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(dish.id) + "' tabindex='0'>" +
        "<div class='shop-img-wrap'>" +
          "<img class='shop-img' src='" + escapeHtml(dishImgSrc) + "' alt='" + escapeHtml(dish.name) + "' loading='lazy' decoding='async' data-remote-fallback='" + escapeHtml(dish.remoteFallback || "") + "' data-svg-title='" + escapeHtml(dish.name) + "' />" +
          "<div class='card-badges-top'>" + catBadge + ratingBadge + "</div>" +
          distanceBadge +
        "</div>" +
        "<div class='shop-body'>" +
          "<h3 class='shop-name'>" + escapeHtml(dish.name) + "</h3>" +
          "<p class='dish-shop-subtitle'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shop.name) + "</span></p>" +
          "<p class='dish-list-desc'>" + escapeHtml(dishNote) + "</p>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(dishLocText) + "</span></p>" +
          "<div class='price-variants'>" +
            renderDishPricePillsHtml(dish) +
          "</div>" +
          "<div class='shop-footer'>" +
            "<span class='view-count-pill'>View menu</span>" +
            (shop.mapsUrl ? "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip' data-stop-card='true'>" + lucideIcon("map", "icon-xs") + "<span>Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" : "") +
          "</div>" +
        "</div>" +
        "<div class='list-right-col'>" +
          "<span class='list-price-main'>" + formatLKR(getDishPrimaryPrice(dish)) + "</span>" +
          "<span class='list-tap-cue is-muted' aria-hidden='true'>" + lucideIcon("chevron-right", "icon-xs") + "</span>" +
        "</div>" +
        /* === COMPARE FEATURE HOOK === */
        (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, dish, defaultPortionKey) : "") +
      "</article>"
    );
  }

  let lastGridHtml = "";

  /* Returns false when the grid already shows exactly this markup (e.g. typing "ko" -> "kot" with the same results). */
  function setGridHtml(grid, html) {
    if (html === lastGridHtml && grid.children.length > 0) return false;
    lastGridHtml = html;
    grid.innerHTML = html;
    return true;
  }

  let scrollRevealObserver = null;

  function getScrollRevealObserver() {
    if (scrollRevealObserver) return scrollRevealObserver;
    if (typeof window.IntersectionObserver !== "function") return null;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

    scrollRevealObserver = new window.IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-revealed");
        observer.unobserve(el);

        const delay = parseFloat(el.style.transitionDelay) || 0;
        setTimeout(function () {
          el.classList.remove("scroll-reveal", "is-revealed");
          el.style.transitionDelay = "";
        }, delay + 560);
      });
    }, {
      threshold: 0.03,
      rootMargin: "0px 0px -16px 0px"
    });

    return scrollRevealObserver;
  }

  function observeScrollReveal(elements, stagger) {
    const observer = getScrollRevealObserver();
    if (!observer || !elements) return;

    Array.prototype.forEach.call(elements, function (el, idx) {
      if (!el || el.classList.contains("scroll-reveal")) return;
      if (stagger) {
        el.style.transitionDelay = Math.min((idx % 6) * 55, 220) + "ms";
      }
      el.classList.add("scroll-reveal");
      observer.observe(el);
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(
      ".below-hero-search-card, .filter-toolbar, .results-header-row, .empty-state"
    );
    observeScrollReveal(targets, false);
  }

  function bindGridCardEvents(grid) {
    grid.querySelectorAll(".shop-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openRestaurantMenu(card.getAttribute("data-shop-id"));
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openRestaurantMenu(card.getAttribute("data-shop-id"));
        }
      });
    });

    grid.querySelectorAll(".dish-result-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openItemBlurModal(card.getAttribute("data-shop-id"), card.getAttribute("data-item-id"), true);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItemBlurModal(card.getAttribute("data-shop-id"), card.getAttribute("data-item-id"), true);
        }
      });
    });

    observeScrollReveal(
      grid.querySelectorAll(".shop-card, .dish-result-card, .discovery-group-header"),
      true
    );
  }

  function renderSkeletonCardsHtml(count) {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push(
        "<article class='shop-card skeleton-card glass-surface' aria-hidden='true'>" +
          "<div class='shop-img-wrap skeleton-shimmer'></div>" +
          "<div class='shop-body'>" +
            "<div class='skeleton-line is-title skeleton-shimmer'></div>" +
            "<div class='skeleton-line is-sub skeleton-shimmer'></div>" +
            "<div class='skeleton-line is-short skeleton-shimmer'></div>" +
          "</div>" +
        "</article>"
      );
    }
    return items.join("");
  }

  function renderDiscovery() {
    const grid = document.getElementById("discoveryGrid");
    const empty = document.getElementById("emptyState");
    const countEl = document.getElementById("resultsCount");
    const summaryEl = document.getElementById("activeLocationSummary");
    const scopeBtn = document.getElementById("searchScopeCycleBtn");
    const scopeLabel = document.getElementById("searchScopeLabel");
    const scopeDishIcon = document.getElementById("searchScopeDishIcon");
    const scopeRestIcon = document.getElementById("searchScopeRestIcon");
    const allSpotsBtn = document.querySelector(".filter-chip[data-filter='all']");
    const restFilterRow = document.getElementById("restaurantFilterRow");
    const dishFilterRow = document.getElementById("dishFilterRow");
    if (!grid || !empty) return;

    if (state.isLoading && state.shops.length === 0) {
      empty.hidden = true;
      if (scopeBtn) scopeBtn.hidden = true;
      if (allSpotsBtn) allSpotsBtn.hidden = false;
      if (countEl) countEl.textContent = "Loading restaurants...";
      if (summaryEl) summaryEl.textContent = "Fetching live spots and menus across Sri Lanka...";
      setGridHtml(grid, renderSkeletonCardsHtml(3));
      return;
    }

    const q = state.keyword.trim().toLowerCase();
    const isSearching = q.length > 0;
    const scoped = getScopedShopsWithDistance();
    const scopedShops = scoped.shops;
    const scopeNote = scoped.scopeNote;

    const isDefaultInitialState = !isSearching && state.locationMode === "all" && !state.activeFilter && !state.budgetFilter.active;

    // 1. Unified Smart Search Results (Dishes FIRST, Shops/Restaurants/Locations BELOW)
    if (isSearching) {
      if (allSpotsBtn) allSpotsBtn.hidden = true;
      const matchingDishes = collectDishItems(scopedShops, q);
      const matchingShops = applyRestaurantFilters(scopedShops, q);
      const totalAll = matchingDishes.length + matchingShops.length;

      if (scopeBtn) {
        scopeBtn.hidden = false;
        scopeBtn.setAttribute("data-scope", state.searchTab);
      }
      if (scopeLabel) {
        scopeLabel.textContent = "All (" + totalAll + ")";
      }
      if (scopeBtn) {
        const scopeName = { all: "All (" + totalAll + ")", dishes: "Dishes only", restaurants: "Restaurants only" }[state.searchTab];
        scopeBtn.setAttribute("aria-label", "Search scope: " + scopeName + ". Tap to switch.");
      }

      if (restFilterRow) restFilterRow.hidden = state.searchTab === "dishes";
      if (dishFilterRow) dishFilterRow.hidden = state.searchTab !== "dishes";

      let html = "";
      let totalAvailable = 0;
      let totalShown = 0;
      const limit = Math.max(10, state.searchVisibleLimit || 10);

      if (state.searchTab === "all") {
        totalAvailable = matchingDishes.length + matchingShops.length;
        const visibleDishes = matchingDishes.slice(0, limit);
        const remainingLimit = Math.max(0, limit - visibleDishes.length);
        const visibleShops = matchingShops.slice(0, remainingLimit);

        if (visibleDishes.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("utensils-crossed", "icon-sm") + "<span>Matching Dishes</span></h3><span>" + matchingDishes.length + " dishes</span></div>";
          html += visibleDishes.map(renderDishCardHtml).join("");
          totalShown += visibleDishes.length;
        }
        if (visibleShops.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("store", "icon-sm") + "<span>Matching Restaurants &amp; Locations</span></h3><span>" + matchingShops.length + " spots</span></div>";
          html += visibleShops.map(renderRestaurantCardHtml).join("");
          totalShown += visibleShops.length;
        }
      } else if (state.searchTab === "dishes") {
        totalAvailable = matchingDishes.length;
        const visibleDishes = matchingDishes.slice(0, limit);
        html = visibleDishes.map(renderDishCardHtml).join("");
        totalShown = visibleDishes.length;
      } else {
        totalAvailable = matchingShops.length;
        const visibleShops = matchingShops.slice(0, limit);
        html = visibleShops.map(renderRestaurantCardHtml).join("");
        totalShown = visibleShops.length;
      }

      if (totalAvailable > totalShown) {
        const remainingCount = totalAvailable - totalShown;
        html += "<div class='load-more-wrap'><button type='button' id='searchLoadMoreBtn' class='btn btn-outline'>Load More (" + remainingCount + " more)</button></div>";
      }

      if (countEl) {
        countEl.textContent = totalAvailable + " search match" + (totalAvailable === 1 ? "" : "es") + " for \"" + state.keyword.trim() + "\"";
      }
      if (summaryEl) summaryEl.textContent = "Showing " + totalShown + " of " + totalAvailable + " matches " + scopeNote;

      if (totalAvailable === 0) {
        grid.innerHTML = "";
        lastGridHtml = "";
        empty.hidden = false;
        refreshIcons();
        return;
      }

      empty.hidden = true;
      if (setGridHtml(grid, html)) {
        bindImageFallbacks(grid);
        bindGridCardEvents(grid);
        const loadMoreBtn = document.getElementById("searchLoadMoreBtn");
        if (loadMoreBtn) {
          loadMoreBtn.addEventListener("click", function () {
            state.searchVisibleLimit += 10;
            renderDiscovery();
          });
        }
        refreshIcons();
      }
      return;
    }

    // 2. Non-search View: Default Initial State shows ONLY the Most-Viewed Restaurant(s)
    if (scopeBtn) scopeBtn.hidden = true;
    if (allSpotsBtn) allSpotsBtn.hidden = false;
    if (restFilterRow) restFilterRow.hidden = false;
    if (dishFilterRow) dishFilterRow.hidden = true;

    let list = applyRestaurantFilters(scopedShops, "");

    if (isDefaultInitialState) {
      list.sort(function (a, b) { return (b.googleRating || 0) - (a.googleRating || 0); });
      list = list.slice(0, DEFAULT_INITIAL_LIMIT);
      if (countEl) {
        countEl.textContent = "Top " + list.length + " Highest-Rated Restaurants";
      }
      if (summaryEl) {
        summaryEl.textContent = "Showing top-rated spots across Sri Lanka — search above or tap All Spots to see all.";
      }
    } else {
      if (countEl) {
        countEl.textContent = list.length + (list.length === 1 ? " restaurant found" : " restaurants found");
      }
      if (summaryEl) {
        summaryEl.textContent = "Showing restaurants " + scopeNote;
      }
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      lastGridHtml = "";
      empty.hidden = false;
      refreshIcons();
      return;
    }

    empty.hidden = true;
    if (setGridHtml(grid, list.map(renderRestaurantCardHtml).join(""))) {
      bindImageFallbacks(grid);
      bindGridCardEvents(grid);
      refreshIcons();
    }
  }

  function trackRestaurantView(shopId) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    if (!state.sessionViewedIds.has(shopId)) {
      state.sessionViewedIds.add(shopId);
      saveSessionViews();
      shop.viewCount = (shop.viewCount || 0) + 1;
      trackGA4Event("view_restaurant", {
        shop_id: shopId,
        shop_name: shop.name,
        district: shop.district
      });
      
    }
  }

  function openRestaurantMenu(shopId) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    trackRestaurantView(shopId);

    const modal = document.getElementById("menuModal");
    const body = document.getElementById("menuModalBody");
    if (!modal || !body) return;

    const normalizedPhone = normalizeSriLankanPhone(shop.phone);
    const phoneDisplay = formatDisplayPhone(shop.phone);

    const menuItems = shop.menu || [];
    const itemsHtml = menuItems.length > 0
      ? menuItems.map(function (item) {
          const defaultPortionKey = getDishPortionsList(item).length > 0 ? "normal" : "single";
          return (
            "<div class='menu-item-card' data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(item.id) + "' role='button' tabindex='0'>" +
              "<img class='menu-item-thumb' src='" + escapeHtml(getDishImage(item)) + "' alt='" + escapeHtml(item.name) + "' loading='lazy' decoding='async' data-remote-fallback='" + escapeHtml(item.remoteFallback || "") + "' data-svg-title='" + escapeHtml(item.name) + "' />" +
              "<div class='menu-item-info'>" +
                "<div>" +
                  "<h4 class='menu-item-name'>" + escapeHtml(item.name) + "</h4>" +
                  "<p class='menu-item-desc'>" + escapeHtml(item.description || "") + "</p>" +
                "</div>" +
                "<div class='price-variants'>" +
                  renderDishPricePillsHtml(item) +
                "</div>" +
              "</div>" +
              /* === COMPARE FEATURE HOOK === */
              (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, defaultPortionKey, "compare-menu-btn") : "") +
            "</div>"
          );
        }).join("")
      : "<div class='empty-state glass-surface' style='grid-column: 1 / -1; padding: 24px 16px;'><p style='margin:0;color:var(--text-muted);'>No menu dishes listed yet for this restaurant.</p></div>";

    const modalCoverSrc = shop.image || shop.remoteFallback || createSvgFallback(shop.name);
    const modalLocParts = [shop.address, shop.town, shop.district].filter(Boolean);
    const modalLocText = modalLocParts.length > 0 ? modalLocParts.join(", ") : "Sri Lanka";
    const modalRatingText = shop.googleRating
      ? "Google " + shop.googleRating.toFixed(1) + " (Ref)"
      : "Rating N/A";

    body.innerHTML =
      "<div class='menu-shop-hero'>" +
        "<img class='menu-shop-cover' src='" + escapeHtml(modalCoverSrc) + "' alt='" + escapeHtml(shop.name) + "' decoding='async' data-remote-fallback='" + escapeHtml(shop.remoteFallback || "") + "' data-svg-title='" + escapeHtml(shop.name) + "' />" +
        "<div>" +
          "<h2 id='menuModalTitle' style='margin:0 0 6px;font-family:var(--font-display);'>" + escapeHtml(shop.name) + "</h2>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(modalLocText) + "</span></p>" +
          "<div class='menu-shop-meta'>" +
            "<span class='badge badge-google' title='Google Rating (non-binding reference)'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>" + escapeHtml(modalRatingText) + "</span></span>" +
            (shop.mapsUrl ? "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip'>" + lucideIcon("map", "icon-xs") + "<span>Google Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" : "") +
            (normalizedPhone ? "<a href='tel:" + escapeHtml(normalizedPhone) + "' class='maps-chip'>" + lucideIcon("phone", "icon-xs") + "<span>" + escapeHtml(phoneDisplay) + "</span></a>" : "") +
          "</div>" +
          "<p class='shop-hours'>" + lucideIcon("clock", "icon-xs") + "<span>Operating Hours: " + escapeHtml(formatRestaurantHours(shop)) + " — <em>Special / Poya day hours follow Terms &amp; Conditions.</em></span></p>" +
        "</div>" +
      "</div>" +
      "<h3 style='margin:0 0 12px;font-family:var(--font-display);font-size:1.05rem;'>Menu Items (Tap a dish for details)</h3>" +
      "<div class='menu-list'>" + itemsHtml + "</div>";

    bindImageFallbacks(body);

    body.querySelectorAll(".menu-item-card").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openItemBlurModal(el.getAttribute("data-shop-id"), el.getAttribute("data-item-id"), false);
      });
      el.addEventListener("keydown", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItemBlurModal(el.getAttribute("data-shop-id"), el.getAttribute("data-item-id"), false);
        }
      });
    });

    modal.hidden = false;
    refreshIcons();
  }

  function openItemBlurModal(shopId, itemId, includeShopLink) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    const item = (shop.menu || []).find(function (m) { return m.id === itemId; });
    if (!item) return;

    const modal = document.getElementById("itemModal");
    const body = document.getElementById("itemModalBody");
    if (!modal || !body) return;

    const normalizedPhone = normalizeSriLankanPhone(shop.phone);
    trackGA4Event("view_menu_item", { shop_id: shopId, item_name: item.name });

    const shopSummaryHtml = includeShopLink
      ? "<div class='item-shop-summary'>" +
          "<strong class='item-shop-title'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shop.name) + "</span></strong>" +
          "<div class='item-shop-submeta'>" +
            "<span>" + lucideIcon("map-pin", "icon-xs") + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + "</span>" +
            "<span>" + lucideIcon("clock", "icon-xs") + escapeHtml(formatRestaurantHours(shop)) + "</span>" +
          "</div>" +
          "<button type='button' id='itemViewShopMenuBtn' class='link-btn' style='margin-top:6px;padding:0;'><span>View Full Restaurant Menu</span>" + lucideIcon("arrow-right", "icon-xs") + "</button>" +
        "</div>"
      : "";

    const itemPortions = getDishPortionsList(item);
    const variantBoxesHtml = itemPortions.length > 0
      ? itemPortions.map(function (p, idx) {
          const portionKey = idx === 0 ? "normal" : "full";
          return (
            "<div class='variant-option-wrap'>" +
              "<button type='button' class='variant-box " + (idx === 0 ? "selected" : "") + "' data-size='" + portionKey + "'>" +
                "<small>" + escapeHtml(p.label) + "</small>" +
                "<strong>" + formatLKR(p.price) + "</strong>" +
              "</button>" +
              /* === COMPARE FEATURE HOOK === */
              (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, portionKey, "compare-portion-btn") : "") +
            "</div>"
          );
        }).join("")
      : (
          "<div class='variant-option-wrap'>" +
            "<button type='button' class='variant-box selected' data-size='single'>" +
              "<small>Price</small>" +
              "<strong>" + formatLKR(getDishPrimaryPrice(item)) + "</strong>" +
            "</button>" +
            /* === COMPARE FEATURE HOOK === */
            (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, "single", "compare-portion-btn") : "") +
          "</div>"
        );
    const isSingleVariant = itemPortions.length <= 1;

    const itemImgSrc = getDishImage(item) || item.remoteFallback || createSvgFallback(item.name);

    body.innerHTML =
      "<img class='item-popup-img' src='" + escapeHtml(itemImgSrc) + "' alt='" + escapeHtml(item.name) + "' decoding='async' data-remote-fallback='" + escapeHtml(item.remoteFallback || "") + "' data-svg-title='" + escapeHtml(item.name) + "' />" +
      "<div class='item-popup-body'>" +
        "<span class='time-mood-pill' style='margin-bottom:8px;'>" + lucideIcon("utensils", "icon-xs") + "<span>" + escapeHtml(item.category) + "</span></span>" +
        "<h3 id='itemModalTitle' style='margin:0 0 6px;font-family:var(--font-display);font-size:1.25rem;'>" + escapeHtml(item.name) + "</h3>" +
        "<p style='margin:0;color:var(--text-secondary);font-size:0.9rem;'>" + escapeHtml(item.description || "") + "</p>" +
        shopSummaryHtml +
        "<div class='variant-selector" + (isSingleVariant ? " is-single" : "") + "'>" +
          variantBoxesHtml +
        "</div>" +
        "<div style='display:flex;gap:10px;flex-wrap:wrap;'>" +
          (shop.mapsUrl ? "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='btn btn-primary' style='flex:1;'>" + lucideIcon("navigation", "icon-sm") + "<span>Directions</span></a>" : "") +
          (normalizedPhone ? "<a href='tel:" + escapeHtml(normalizedPhone) + "' class='btn btn-glass'>" + lucideIcon("phone", "icon-sm") + "<span>Call Shop</span></a>" : "") +
          "<button type='button' id='itemPopupDoneBtn' class='btn btn-outline'>Close</button>" +
        "</div>" +
      "</div>";

    bindImageFallbacks(body);

    body.querySelectorAll(".variant-box").forEach(function (box) {
      box.addEventListener("click", function () {
        body.querySelectorAll(".variant-box").forEach(function (b) { b.classList.remove("selected"); });
        box.classList.add("selected");
        trackGA4Event("select_portion", { item_name: item.name, size: box.getAttribute("data-size") });
      });
    });

    const viewShopBtn = document.getElementById("itemViewShopMenuBtn");
    if (viewShopBtn) {
      viewShopBtn.addEventListener("click", function () {
        modal.hidden = true;
        openRestaurantMenu(shop.id);
      });
    }

    const doneBtn = document.getElementById("itemPopupDoneBtn");
    if (doneBtn) doneBtn.addEventListener("click", function () { modal.hidden = true; });

    modal.hidden = false;
    refreshIcons();
  }

  function resetAllFilters() {
    state.keyword = "";
    state.searchTab = "all";
    state.activeFilter = "";
    state.activeDishFilter = "all";
    state.budgetFilter = { active: false, min: null, max: null, sort: "asc" };

    const kInput = document.getElementById("keywordSearch");
    if (kInput) kInput.value = "";
    updateClearKeywordBtn();
    updateBudgetUI();
    closeSearchSuggestions();
    clearNearLocation(true);
    setUnifiedSearchTab("all");
  }

  function bindGlobalEvents() {
    const heroFindMealBtn = document.getElementById("heroFindMealBtn");
    if (heroFindMealBtn) {
      heroFindMealBtn.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToSearchSection(true);
        trackGA4Event("hero_find_meal_click", {});
      });
    }

    document.querySelectorAll(".hero-scroll-cue").forEach(function (cue) {
      cue.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToSearchSection(true);
      });
    });

    const kInput = document.getElementById("keywordSearch");
    const kClear = document.getElementById("clearKeywordBtn");
    const searchWrap = document.getElementById("searchAutocompleteWrap");

    if (kInput) {
      kInput.addEventListener("input", function () {
        state.keyword = kInput.value;
        state.searchVisibleLimit = 10;
        dropSuggestionReference();
        updateClearKeywordBtn();
        renderSearchSuggestions(kInput.value);
        renderDiscovery();
      });

      kInput.addEventListener("focus", function () {
        const searchSec = document.getElementById("searchSection");
        if (searchSec && searchSec.getBoundingClientRect().top > 40) {
          scrollToSearchSection(false);
        }
        if (kInput.value.trim()) {
          renderSearchSuggestions(kInput.value);
        }
      });

      kInput.addEventListener("keydown", function (e) {
        const list = document.getElementById("searchSuggestions");
        const isOpen = list && !list.hidden && state.currentSuggestions.length > 0;

        if (e.key === "ArrowDown" && isOpen) {
          e.preventDefault();
          highlightActiveSuggestion(state.activeSuggestionIdx + 1);
          return;
        }
        if (e.key === "ArrowUp" && isOpen) {
          e.preventDefault();
          highlightActiveSuggestion(
            state.activeSuggestionIdx <= 0 ? state.currentSuggestions.length - 1 : state.activeSuggestionIdx - 1
          );
          return;
        }
        if (e.key === "Enter") {
          if (isOpen && state.activeSuggestionIdx >= 0) {
            e.preventDefault();
            applySearchSuggestion(state.currentSuggestions[state.activeSuggestionIdx]);
            return;
          }
          closeSearchSuggestions();
          if (kInput.value.trim()) {
            scrollToSearchSection(false);
          }
          return;
        }
        if (e.key === "Escape" && isOpen) {
          e.stopPropagation();
          closeSearchSuggestions();
        }
      });
    }

    if (kClear) {
      kClear.addEventListener("click", function () {
        state.keyword = "";
        state.searchVisibleLimit = 10;
        dropSuggestionReference();
        if (kInput) {
          kInput.value = "";
          kInput.focus();
        }
        updateClearKeywordBtn();
        closeSearchSuggestions();
        renderDiscovery();
      });
    }

    document.addEventListener("click", function (e) {
      if (searchWrap && !searchWrap.contains(e.target)) {
        closeSearchSuggestions();
      }
    });

    const scopeCycleBtn = document.getElementById("searchScopeCycleBtn");
    if (scopeCycleBtn) {
      scopeCycleBtn.addEventListener("click", function () {
        const order = ["all", "dishes", "restaurants"];
        const idx = order.indexOf(state.searchTab);
        const nextTab = order[(idx + 1) % order.length];
        setUnifiedSearchTab(nextTab);
      });
    }

    document.querySelectorAll(".view-mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setViewMode(btn.getAttribute("data-view-mode"));
      });
    });

    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function (e) {
        if (e.target.closest(".near-clear-inline")) return;
        const key = chip.getAttribute("data-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        if (key === "budget") {
          openBudgetModal();
          return;
        }
        setFilter(key);
      });
    });

    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function (e) {
        if (e.target.closest(".near-clear-inline")) return;
        const key = chip.getAttribute("data-dish-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        if (key === "budget") {
          openBudgetModal();
          return;
        }
        setDishFilter(key);
      });
    });

    ["clearBudgetRestChip", "clearBudgetDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          clearBudgetFilter(false);
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            clearBudgetFilter(false);
          }
        });
      }
    });

    const budgetModal = document.getElementById("budgetModal");
    const closeBudgetBtn = document.getElementById("closeBudgetModal");
    const applyBudgetBtn = document.getElementById("applyBudgetBtn");
    const clearBudgetBtn = document.getElementById("clearBudgetBtn");
    if (closeBudgetBtn) closeBudgetBtn.addEventListener("click", closeBudgetModal);
    if (budgetModal) {
      budgetModal.addEventListener("click", function (e) {
        if (e.target === budgetModal) closeBudgetModal();
      });
    }
    document.querySelectorAll("[data-budget-sort]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-budget-sort") === "desc" ? "desc" : "asc";
        document.querySelectorAll("[data-budget-sort]").forEach(function (b) {
          const active = b.getAttribute("data-budget-sort") === chosen;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
    if (applyBudgetBtn) {
      applyBudgetBtn.addEventListener("click", function () {
        const minRaw = String((document.getElementById("budgetMinInput") || {}).value || "").trim();
        const maxRaw = String((document.getElementById("budgetMaxInput") || {}).value || "").trim();
        const activeSortBtn = document.querySelector("[data-budget-sort].active");
        const sortDir = activeSortBtn && activeSortBtn.getAttribute("data-budget-sort") === "desc" ? "desc" : "asc";
        const minNum = minRaw !== "" && !Number.isNaN(Number(minRaw)) && Number(minRaw) >= 0 ? Number(minRaw) : null;
        const maxNum = maxRaw !== "" && !Number.isNaN(Number(maxRaw)) && Number(maxRaw) >= 0 ? Number(maxRaw) : null;
        if (minNum !== null && maxNum !== null && minNum > maxNum) {
          showToast("Min Price cannot be greater than Max Price.");
          return;
        }
        state.budgetFilter = { active: true, min: minNum, max: maxNum, sort: sortDir };
        state.activeFilter = "budget";
        state.activeDishFilter = "budget";
        state.searchVisibleLimit = 10;
        syncFilterChipActiveStates(true);
        updateBudgetUI();
        closeBudgetModal();
        renderDiscovery();
      });
    }
    if (clearBudgetBtn) {
      clearBudgetBtn.addEventListener("click", function () { clearBudgetFilter(false); });
    }

    ["clearNearRestChip", "clearNearDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          clearNearLocation(false);
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            clearNearLocation(false);
          }
        });
      }
    });

    const nearModal = document.getElementById("nearModal");
    const closeNearBtn = document.getElementById("closeNearModal");
    const gpsBtn = document.getElementById("gpsBtn");
    const nearSearchInput = document.getElementById("nearLocationSearch");
    const clearNearSearchBtn = document.getElementById("clearNearSearchBtn");
    const clearNearLocBtn = document.getElementById("clearNearLocationBtn");

    if (closeNearBtn) closeNearBtn.addEventListener("click", closeNearModal);
    if (nearModal) {
      nearModal.addEventListener("click", function (e) {
        if (e.target === nearModal) closeNearModal();
      });
    }
    if (gpsBtn) gpsBtn.addEventListener("click", requestUserLocation);

    if (nearSearchInput) {
      nearSearchInput.addEventListener("input", function () {
        if (clearNearSearchBtn) clearNearSearchBtn.hidden = nearSearchInput.value.trim() === "";
        renderNearComboboxOptions(nearSearchInput.value);
      });
    }
    if (clearNearSearchBtn && nearSearchInput) {
      clearNearSearchBtn.addEventListener("click", function () {
        nearSearchInput.value = "";
        clearNearSearchBtn.hidden = true;
        renderNearComboboxOptions("");
        nearSearchInput.focus();
      });
    }
    if (clearNearLocBtn) {
      clearNearLocBtn.addEventListener("click", function () { clearNearLocation(false); });
    }

    document.querySelectorAll("[data-open-owner]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = "./owners.html";
      });
    });

    const emptyResetBtn = document.getElementById("emptyResetBtn");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

    const closeMenu = document.getElementById("closeMenuModal");
    const menuModal = document.getElementById("menuModal");
    if (closeMenu && menuModal) closeMenu.addEventListener("click", function () { menuModal.hidden = true; });
    if (menuModal) menuModal.addEventListener("click", function (e) { if (e.target === menuModal) menuModal.hidden = true; });

    const closeItem = document.getElementById("closeItemModal");
    const itemModal = document.getElementById("itemModal");
    if (closeItem && itemModal) closeItem.addEventListener("click", function () { itemModal.hidden = true; });
    if (itemModal) itemModal.addEventListener("click", function (e) { if (e.target === itemModal) itemModal.hidden = true; });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (itemModal && !itemModal.hidden) { itemModal.hidden = true; return; }
        if (budgetModal && !budgetModal.hidden) { closeBudgetModal(); return; }
        if (nearModal && !nearModal.hidden) { closeNearModal(); return; }
        if (menuModal && !menuModal.hidden) { menuModal.hidden = true; return; }
        closeSearchSuggestions();
      }
    });
  }

  function initPreloader() {
    if (preloaderStarted) return;
    preloaderStarted = true;

    const preloader = document.getElementById("ct-preloader");
    if (!preloader) {
      document.body.classList.remove("ct-is-loading");
      return;
    }

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsProperty = typeof window.CSS !== "undefined" && typeof window.CSS.registerProperty === "function";

    const INTRO_DURATION_MS = 1450;
    const MAX_INTRO_WAIT_MS = 1800;
    const REVEAL_DURATION_MS = 1350;
    const HARD_FALLBACK_MS = 3200;

    let introDone = false;
    let pageLoaded = document.readyState === "complete";
    let revealStarted = false;
    let finished = false;
    let introTimer = null;
    let maxWaitTimer = null;
    let doneTimer = null;
    let fallbackTimer = null;

    function finishPreloader() {
      if (finished) return;
      finished = true;
      clearTimeout(introTimer);
      clearTimeout(maxWaitTimer);
      clearTimeout(doneTimer);
      clearTimeout(fallbackTimer);
      preloader.classList.add("is-done");
      preloader.setAttribute("aria-hidden", "true");
      document.body.classList.remove("ct-is-loading");
    }

    function startReveal() {
      if (revealStarted || finished) return;
      revealStarted = true;
      clearTimeout(introTimer);
      clearTimeout(maxWaitTimer);

      if (reduceMotion) {
        finishPreloader();
        return;
      }

      if (!supportsProperty) {
        preloader.classList.add("is-fade-exit");
        doneTimer = setTimeout(finishPreloader, 680);
        return;
      }

      preloader.classList.add("is-masking");
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (finished) return;
          preloader.classList.add("is-revealing");
          doneTimer = setTimeout(finishPreloader, REVEAL_DURATION_MS);
        });
      });
    }

    function tryStartReveal() {
      if (revealStarted || finished) return;
      if (introDone && pageLoaded) startReveal();
    }

    if (reduceMotion) {
      fallbackTimer = setTimeout(finishPreloader, 450);
      return;
    }

    void preloader.offsetWidth;
    preloader.classList.add("is-running");

    introTimer = setTimeout(function () {
      introDone = true;
      tryStartReveal();
    }, INTRO_DURATION_MS);

    if (!pageLoaded) {
      window.addEventListener("load", function () {
        pageLoaded = true;
        tryStartReveal();
      }, { once: true });
      maxWaitTimer = setTimeout(startReveal, MAX_INTRO_WAIT_MS);
    }

    fallbackTimer = setTimeout(finishPreloader, HARD_FALLBACK_MS);
  }

  /* === COMPARE FEATURE START === */
  const COMPARE_STORAGE_KEY = "ceylontable_compare_items";
  let compareItems = [];

  function normalizeComparePortion(portion) {
    if (portion === "full") return "full";
    if (portion === "single") return "single";
    return "normal";
  }

  function getComparePortionMeta(dish, portion) {
    const p = normalizeComparePortion(portion);
    const portions = getDishPortionsList(dish);
    if (p === "single" || portions.length === 0) {
      return {
        key: "single",
        label: "Single",
        price: getDishPrimaryPrice(dish)
      };
    }
    if (p === "full" && portions[1]) {
      return { key: "full", label: portions[1].label, price: portions[1].price };
    }
    return { key: "normal", label: portions[0].label, price: portions[0].price };
  }

  function compareKey(shopId, itemId, portion) {
    return String(shopId || "") + "::" + String(itemId || "") + "::" + normalizeComparePortion(portion);
  }

  function loadCompareItems() {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          compareItems = parsed
            .filter(function (it) { return it && it.shopId && it.itemId; })
            .map(function (it) {
              return Object.assign({}, it, { portion: normalizeComparePortion(it.portion) });
            });
          return;
        }
      }
    } catch (e) {}
    compareItems = [];
  }

  function saveCompareItems() {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareItems));
    } catch (e) {}
  }

  function isDishCompared(shopId, itemId, portion) {
    const key = compareKey(shopId, itemId, portion);
    return compareItems.some(function (it) {
      return compareKey(it.shopId, it.itemId, it.portion) === key;
    });
  }

  function renderCompareCardButtonHtml(shop, dish, portion, extraClass) {
    const meta = getComparePortionMeta(dish, portion);
    const p = meta.key;
    const pLabel = meta.label;
    const active = isDishCompared(shop.id, dish.id, p);
    const label = active
      ? "Remove " + dish.name + " (" + pLabel + ") from compare"
      : "Add " + dish.name + " (" + pLabel + ") to compare";
    const cls = "compare-toggle-btn" + (extraClass ? " " + extraClass : "") + (active ? " is-compared" : "");
    return (
      "<button type='button' class='" + escapeHtml(cls) + "'" +
        " data-compare-toggle='true' data-stop-card='true'" +
        " data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(dish.id) + "' data-portion='" + p + "'" +
        " aria-pressed='" + String(active) + "' aria-label='" + escapeHtml(label) + "'" +
        " title='" + (active ? "Added to Compare (" + pLabel + ")" : "Add " + pLabel + " to Compare") + "'>" +
        lucideIcon(active ? "check" : "plus", "icon-xs") +
      "</button>"
    );
  }

  function syncCompareFab() {
    const fab = document.getElementById("compareFabBtn");
    const label = document.getElementById("compareFabLabel");
    if (!fab || !label) return;
    const count = compareItems.length;
    label.textContent = "Compare (" + count + ")";
    const compareModal = document.getElementById("compareModal");
    const nearModal = document.getElementById("nearModal");
    const blockingOpen =
      (compareModal && !compareModal.hidden) ||
      (nearModal && !nearModal.hidden);
    const visible = count > 0 && !blockingOpen;
    if (!visible && (document.activeElement === fab || fab.contains(document.activeElement))) {
      fab.blur();
    }
    fab.inert = !visible;
    fab.classList.toggle("is-visible", visible);
    fab.setAttribute("aria-hidden", String(!visible));
    fab.setAttribute("tabindex", visible ? "0" : "-1");
    syncScrollToSearchBtn();
  }

  function syncCompareCardButtons() {
    document.querySelectorAll("[data-compare-toggle='true']").forEach(function (btn) {
      const shopId = btn.getAttribute("data-shop-id");
      const itemId = btn.getAttribute("data-item-id");
      const p = normalizeComparePortion(btn.getAttribute("data-portion"));
      const shop = state.shops.find(function (s) { return s.id === shopId; });
      const dish = shop && (shop.menu || []).find(function (m) { return m.id === itemId; });
      const savedEntry = compareItems.find(function (it) {
        return compareKey(it.shopId, it.itemId, it.portion) === compareKey(shopId, itemId, p);
      });
      const meta = dish ? getComparePortionMeta(dish, p) : null;
      const pLabel = (meta && meta.label) || (savedEntry && savedEntry.portionLabel) || (p === "single" ? "Single" : (p === "full" ? "Full" : "Normal"));
      const dishName = (dish && dish.name) || (savedEntry && savedEntry.dishName) || "dish";
      const active = isDishCompared(shopId, itemId, p);
      const wasActive = btn.classList.contains("is-compared");
      if (active !== wasActive) {
        btn.classList.toggle("is-compared", active);
        btn.setAttribute("aria-pressed", String(active));
        btn.setAttribute("aria-label", active ? "Remove " + dishName + " (" + pLabel + ") from compare" : "Add " + dishName + " (" + pLabel + ") to compare");
        btn.setAttribute("title", active ? "Added to Compare (" + pLabel + ")" : "Add " + pLabel + " to Compare");
        btn.innerHTML = lucideIcon(active ? "check" : "plus", "icon-xs");
      }
    });
    lastGridHtml = "";
    refreshIcons();
  }

  function toggleCompareDish(shopId, itemId, portion) {
    const p = normalizeComparePortion(portion);
    const pLabel = p === "full" ? "Full" : "Normal";
    const key = compareKey(shopId, itemId, p);
    const existingIdx = compareItems.findIndex(function (it) {
      return compareKey(it.shopId, it.itemId, it.portion) === key;
    });

    if (existingIdx !== -1) {
      compareItems.splice(existingIdx, 1);
      saveCompareItems();
      syncCompareCardButtons();
      syncCompareFab();
      trackGA4Event("compare_remove_item", { shop_id: shopId, item_id: itemId, portion: p });
      return;
    }

    const shop = state.shops.find(function (s) { return s.id === shopId; });
    const dish = shop && (shop.menu || []).find(function (m) { return m.id === itemId; });
    if (!shop || !dish) return;

    const meta = getComparePortionMeta(dish, p);
    compareItems.push({
      shopId: shop.id,
      itemId: dish.id,
      portion: meta.key,
      portionLabel: meta.label,
      dishName: dish.name,
      price: meta.price,
      shopName: shop.name,
      town: shop.town,
      image: getDishImage(dish),
      remoteFallback: dish.remoteFallback || ""
    });

    saveCompareItems();
    syncCompareCardButtons();
    syncCompareFab();
    trackGA4Event("compare_add_item", { shop_id: shop.id, item_name: dish.name, portion: p });
  }

  function clearCompareList() {
    compareItems = [];
    saveCompareItems();
    syncCompareCardButtons();
    syncCompareFab();
    closeCompareModal();
    showToast("Compare list cleared.");
    trackGA4Event("compare_clear_all", {});
  }

  function closeCompareModal() {
    const modal = document.getElementById("compareModal");
    if (modal) modal.hidden = true;
    syncCompareFab();
  }

  function renderCompareModal() {
    const body = document.getElementById("compareModalBody");
    if (!body) return;

    if (compareItems.length === 0) {
      closeCompareModal();
      return;
    }

    const rowsHtml = compareItems.map(function (entry) {
      const p = normalizeComparePortion(entry.portion);
      const shop = state.shops.find(function (s) { return s.id === entry.shopId; });
      const dish = shop && (shop.menu || []).find(function (m) { return m.id === entry.itemId; });
      const meta = dish ? getComparePortionMeta(dish, p) : null;
      const pLabel = (meta && meta.label) || entry.portionLabel || (p === "full" ? "Full" : p === "single" ? "Single" : "Normal");
      const dishName = dish ? dish.name : entry.dishName;
      const itemPrice = meta ? meta.price : (entry.price || entry.normalPrice);
      const shopName = shop ? shop.name : entry.shopName;
      const town = shop ? shop.town : entry.town;
      const image = dish ? getDishImage(dish) : entry.image;
      const remoteFallback = dish ? (dish.remoteFallback || "") : (entry.remoteFallback || "");

      return (
        "<div class='compare-item-row'>" +
          "<img class='compare-item-thumb' src='" + escapeHtml(image) + "' alt='" + escapeHtml(dishName) + "' loading='lazy' decoding='async' data-remote-fallback='" + escapeHtml(remoteFallback) + "' data-svg-title='" + escapeHtml(dishName) + "' />" +
          "<div class='compare-item-info'>" +
            "<div class='compare-item-title-row'>" +
              "<h3 class='compare-item-name'>" + escapeHtml(dishName) + "</h3>" +
              "<span class='compare-portion-pill'>" + escapeHtml(pLabel) + "</span>" +
            "</div>" +
            "<p class='compare-item-meta'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shopName) + "</span></p>" +
            "<p class='compare-item-meta'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(town) + "</span></p>" +
          "</div>" +
          "<div class='compare-item-actions'>" +
            "<span class='compare-item-price'>" + formatLKR(itemPrice) + "</span>" +
            "<button type='button' class='compare-remove-btn' data-compare-remove='true' data-shop-id='" + escapeHtml(entry.shopId) + "' data-item-id='" + escapeHtml(entry.itemId) + "' data-portion='" + p + "'>" +
              lucideIcon("x", "icon-xs") + "<span>Remove</span>" +
            "</button>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    body.innerHTML =
      "<div class='compare-modal-header'>" +
        "<div>" +
          "<h2 id='compareModalTitle'>Compare Dishes (" + compareItems.length + ")</h2>" +
          "<p>Compare individual dish &amp; portion prices across restaurants &amp; towns.</p>" +
        "</div>" +
        "<button type='button' id='compareClearAllBtn' class='btn btn-outline btn-sm'>" +
          lucideIcon("trash-2", "icon-xs") + "<span>Clear All</span>" +
        "</button>" +
      "</div>" +
      "<div class='compare-items-list'>" + rowsHtml + "</div>";

    bindImageFallbacks(body);

    const clearAllBtn = document.getElementById("compareClearAllBtn");
    if (clearAllBtn) clearAllBtn.addEventListener("click", clearCompareList);

    body.querySelectorAll("[data-compare-remove='true']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleCompareDish(
          btn.getAttribute("data-shop-id"),
          btn.getAttribute("data-item-id"),
          btn.getAttribute("data-portion")
        );
        renderCompareModal();
      });
    });

    refreshIcons();
  }

  function openCompareModal() {
    const modal = document.getElementById("compareModal");
    if (!modal || compareItems.length === 0) return;
    renderCompareModal();
    modal.hidden = false;
    syncCompareFab();
    trackGA4Event("compare_open_modal", { item_count: compareItems.length });
  }

  function initCompareFeature() {
    loadCompareItems();
    syncCompareFab();

    const fab = document.getElementById("compareFabBtn");
    const closeBtn = document.getElementById("closeCompareModal");
    const modal = document.getElementById("compareModal");

    if (fab) fab.addEventListener("click", openCompareModal);
    if (closeBtn) closeBtn.addEventListener("click", closeCompareModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeCompareModal();
      });
    }

    if (typeof window.MutationObserver === "function") {
      const fabObserver = new window.MutationObserver(syncCompareFab);
      ["compareModal", "nearModal", "budgetModal", "menuModal", "itemModal"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) fabObserver.observe(el, { attributes: true, attributeFilter: ["hidden"] });
      });
    }

    document.addEventListener("click", function (e) {
      const toggleBtn = e.target.closest("[data-compare-toggle='true']");
      if (!toggleBtn) return;
      e.preventDefault();
      e.stopPropagation();
      toggleCompareDish(
        toggleBtn.getAttribute("data-shop-id"),
        toggleBtn.getAttribute("data-item-id"),
        toggleBtn.getAttribute("data-portion") || "normal"
      );
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal && !modal.hidden) {
        e.stopImmediatePropagation();
        closeCompareModal();
      }
    }, true);
  }
  /* === COMPARE FEATURE END === */

  /* === CEYLONTABLE FOOTER START === */
  function initCeylonFooter() {
    document.querySelectorAll("[data-ct-footer-nav]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        const action = el.getAttribute("data-ct-footer-nav");
        const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (action === "home") {
          e.preventDefault();
          suppressSeamBumpUntil = performance.now() + 1400;
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        } else if (action === "search") {
          e.preventDefault();
          scrollToSearchSection(true);
        } else if (action === "restaurants") {
          e.preventDefault();
          const target = document.getElementById("discoverySection");
          if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        } else if (action === "compare") {
          e.preventDefault();
          if (typeof openCompareModal === "function" && Array.isArray(compareItems) && compareItems.length > 0) {
            openCompareModal();
          } else {
            showToast("Your compare shortlist is empty — tap + on any dish to add it.");
          }
        }
      });
    });

    const revealItems = document.querySelectorAll(".ct-footer-reveal");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (revealItems.length > 0 && !reduceMotion && typeof window.IntersectionObserver === "function") {
      revealItems.forEach(function (el) { el.classList.add("is-pending"); });
      const footerObserver = new window.IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.remove("is-pending");
          el.classList.add("is-visible");
          observer.unobserve(el);
          setTimeout(function () {
            el.style.willChange = "auto";
          }, 600);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      revealItems.forEach(function (el) { footerObserver.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
  /* === CEYLONTABLE FOOTER END === */

  async function loadShopsFromSupabase() {
    const bridge = window.ctSupabase || window.CeylonTableSupabase;
    if (!bridge || typeof bridge.getClient !== "function") {
      console.error("[CeylonTable] Supabase client bridge is not available.");
      return [];
    }

    const client = bridge.getClient({ ephemeral: true });
    if (!client) {
      console.error("[CeylonTable] Supabase client could not be initialized.");
      return [];
    }

    try {
      const [restRes, dishResInitial] = await Promise.all([
        client.from("restaurants").select("*").eq("status", "approved").neq("is_hidden_by_owner", true),
        client.from("dishes").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true }).order("id", { ascending: true })
      ]);

      let dishRes = dishResInitial;
      if (dishRes.error) {
        dishRes = await client.from("dishes").select("*").order("created_at", { ascending: true }).order("id", { ascending: true });
      }

      if (restRes.error) {
        console.error("[CeylonTable] Failed to load restaurants from Supabase:", restRes.error);
        showToast("Unable to load restaurants right now. Please try again.");
        return [];
      }

      if (!Array.isArray(restRes.data) || restRes.data.length === 0) {
        return [];
      }

      const dishesByShop = Object.create(null);
      if (dishRes.error) {
        console.error("[CeylonTable] Failed to load dishes from Supabase:", dishRes.error);
      } else if (Array.isArray(dishRes.data)) {
        dishRes.data.forEach(function (dish) {
          const rid = String(dish.restaurant_id || "");
          if (!rid) return;
          if (!dishesByShop[rid]) dishesByShop[rid] = [];
          dishesByShop[rid].push(dish);
        });
      }

      return restRes.data.map(function (row) {
        const merged = Object.assign({}, row, {
          menu: dishesByShop[String(row.id || "")] || []
        });
        return normalizeShopRecord(merged);
      });
    } catch (e) {
      console.error("[CeylonTable] Unexpected error loading Supabase data:", e);
      showToast("Unable to load restaurants right now. Please try again.");
      return [];
    }
  }

  async function init() {
    initPreloader();
    state.shops = [];
    loadSessionViews();
    initTheme();
    initViewMode();
    initSearchSeamBump();
    initModalScrollLock();
    bindImageFallbacks(document);
    applyTimeOfDayContext();
    initHeroWordRotator();
    initHeroShowcase();
    syncFilterChipActiveStates(false);
    updateLocationUI();
    bindGlobalEvents();
    /* === COMPARE FEATURE HOOK === */
    if (typeof initCompareFeature === "function") initCompareFeature();
    /* === CEYLONTABLE FOOTER HOOK === */
    if (typeof initCeylonFooter === "function") initCeylonFooter();
    updateBudgetUI();
    renderDiscovery();
    initScrollReveal();
    refreshIcons();
    trackGA4Event("page_view", { page_title: "CeylonTable Home" });

    const dbShops = await loadShopsFromSupabase();
    state.isLoading = false;
    state.shops = Array.isArray(dbShops) ? dbShops : [];
    suggestionCatalogCache = null;
    lastGridHtml = "";
    renderDiscovery();
    syncScrollToSearchBtn();
    refreshIcons();
  }

  window.CeylonTable = {
    getShops: function () { return state.shops.slice(); },
    SRI_LANKA_LOCATIONS: SRI_LANKA_LOCATIONS,
    normalizeSriLankanPhone: normalizeSriLankanPhone,
    formatDisplayPhone: formatDisplayPhone,
    isValidGmail: isValidGmail,
    isStrongPassword: isStrongPassword,
    escapeHtml: escapeHtml,
    formatLKR: formatLKR,
    showToast: showToast,
    trackGA4Event: trackGA4Event,
    lucideIcon: lucideIcon,
    refreshIcons: refreshIcons
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();