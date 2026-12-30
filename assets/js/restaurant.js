/**
 * CeylonTable Digital QR Menu (restaurant.js)
 *
 * Assumed Supabase Tables & Columns:
 * - public.restaurants:
 *     id, index_number, name, slug, city, district, address, phone,
 *     opening_hours, closing_hours, rating, cover_image, description,
 *     maps_url, status ('approved' | 'pending' | 'suspended'),
 *     is_hidden_by_owner (boolean)
 * - public.subscriptions:
 *     id, restaurant_id, plan_code ('basic' | 'standard' | 'pro'),
 *     dish_limit, status ('pending_payment' | 'active' | 'expired' | 'cancelled'),
 *     expires_at, created_at
 * - public.dishes:
 *     id, restaurant_id, name, category, description, image_url,
 *     pricing_mode ('single' | 'portions'), price, portions (jsonb),
 *     sort_order, created_at
 */
(function () {
  "use strict";

  const THEME_KEY = "ct_qr_theme";
  const VIEW_KEY = "ct_qr_menu_view";
  const ELIGIBLE_PLANS = ["standard", "pro"];

  const state = {
    theme: "dark",
    viewMode: "grid",
    restaurant: null,
    subscription: null,
    dishes: [],
    activeCategory: "All",
    searchQuery: ""
  };

  function getSupabaseClient() {
    const bridge = window.CeylonTableSupabase || window.ctSupabase || null;
    if (!bridge || typeof bridge.getClient !== "function") return null;
    return bridge.getClient();
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "light" ? "light" : "dark";
    const isDark = state.theme === "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0c1118" : "#f1f4f8");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
    }
  }

  function isHttpsUrl(rawUrl) {
    const val = String(rawUrl || "").trim();
    if (!val) return false;
    try {
      return new URL(val).protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function formatLKR(amount) {
    return "LKR " + Number(amount || 0).toLocaleString("en-LK");
  }

  function parseMinutesFromTimeStr(raw) {
    const str = String(raw || "").trim();
    const m12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (m12) {
      let h = parseInt(m12[1], 10);
      const m = parseInt(m12[2], 10);
      const p = m12[3].toUpperCase();
      if (p === "AM" && h === 12) h = 0;
      if (p === "PM" && h < 12) h += 12;
      return h * 60 + m;
    }
    const m24 = str.match(/^(\d{1,2}):(\d{2})$/);
    if (m24) {
      return parseInt(m24[1], 10) * 60 + parseInt(m24[2], 10);
    }
    return null;
  }

  function getOpenStatus(openStr, closeStr) {
    const openMin = parseMinutesFromTimeStr(openStr);
    const closeMin = parseMinutesFromTimeStr(closeStr);
    if (openMin === null || closeMin === null) return null;

    let nowMin = null;
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      const h = parseInt(parts.find(function (p) { return p.type === "hour"; }).value, 10);
      const m = parseInt(parts.find(function (p) { return p.type === "minute"; }).value, 10);
      nowMin = h * 60 + m;
    } catch (e) {
      const d = new Date();
      nowMin = d.getHours() * 60 + d.getMinutes();
    }

    if (closeMin >= openMin) {
      return nowMin >= openMin && nowMin <= closeMin;
    }
    return nowMin >= openMin || nowMin <= closeMin;
  }

  function createFallbackSvg(title, subtitle) {
    const safeTitle = String(title || "CeylonTable").replace(/[<>&"']/g, "").slice(0, 32);
    const safeSub = String(subtitle || "Sri Lanka").replace(/[<>&"']/g, "").slice(0, 32);
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'>" +
        "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#141c27'/><stop offset='100%' stop-color='#0a0e14'/></linearGradient></defs>" +
        "<rect width='800' height='500' fill='url(#g)'/>" +
        "<circle cx='400' cy='210' r='56' fill='rgba(224,169,109,0.14)'/>" +
        "<path d='M384 184v28a8 8 0 0 0 8 8v28M400 184v28a8 8 0 0 1-8 8M420 184c-8 6-10 16-10 26h10v28' fill='none' stroke='#e0a96d' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/>" +
        "<text x='400' y='314' fill='#f8fafc' font-family='sans-serif' font-weight='700' font-size='22' text-anchor='middle'>" + safeTitle + "</text>" +
        "<text x='400' y='346' fill='#8b9bb0' font-family='sans-serif' font-size='14' text-anchor='middle'>" + safeSub + "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function showToast(msg) {
    const wrap = document.getElementById("qrToastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3000);
  }

  function resolveLookupFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const slugParam = String(params.get("slug") || "").trim();
    const idParam = String(params.get("id") || "").trim();
    if (slugParam) return { type: "slug", value: slugParam };
    if (idParam) return { type: "id", value: idParam };

    const path = String(window.location.pathname || "").replace(/^\/+|\/+$/g, "");
    if (path && path !== "restaurant.html" && path !== "restaurant" && path !== "index.html") {
      const seg = path.split("/").pop();
      if (seg && seg !== "restaurant.html") {
        return { type: "slug", value: decodeURIComponent(seg) };
      }
    }
    return null;
  }

  function showUnavailable(title, desc, showUpgradeNote) {
    const loadEl = document.getElementById("qrLoadingState");
    const unavailEl = document.getElementById("qrUnavailableState");
    const contentEl = document.getElementById("qrMenuContent");
    const bottomBar = document.getElementById("qrBottomBar");
    const titleEl = document.getElementById("qrUnavailableTitle");
    const descEl = document.getElementById("qrUnavailableDesc");
    const upgEl = document.getElementById("qrUpgradeNote");

    if (loadEl) loadEl.hidden = true;
    if (contentEl) contentEl.hidden = true;
    if (bottomBar) bottomBar.hidden = true;
    if (titleEl && title) titleEl.textContent = title;
    if (descEl && desc) descEl.textContent = desc;
    if (upgEl) upgEl.hidden = !showUpgradeNote;
    if (unavailEl) unavailEl.hidden = false;
  }

  function renderHeroAndFooter() {
    const rest = state.restaurant;
    if (!rest) return;

    document.title = (rest.name || "Digital Menu") + " | CeylonTable";

    const coverEl = document.getElementById("qrCoverImg");
    const fallbackSvg = createFallbackSvg(rest.name || "CeylonTable", rest.city || "Sri Lanka");
    if (coverEl) {
      coverEl.onerror = function () {
        coverEl.onerror = null;
        coverEl.src = fallbackSvg;
      };
      coverEl.src = rest.cover_image || fallbackSvg;
    }

    const nameEl = document.getElementById("qrRestName");
    if (nameEl) nameEl.textContent = rest.name || "Restaurant";

    const locText = [rest.city || rest.district, "Sri Lanka"].filter(Boolean).join(", ");
    const locEl = document.getElementById("qrRestLocation");
    if (locEl) locEl.textContent = locText;

    const statusPill = document.getElementById("qrStatusPill");
    const statusText = document.getElementById("qrStatusText");
    if (statusPill && statusText) {
      const isOpen = getOpenStatus(rest.opening_hours, rest.closing_hours);
      if (isOpen === true) {
        statusText.textContent = "Open Now";
        statusPill.classList.remove("is-closed");
        statusPill.hidden = false;
      } else if (isOpen === false) {
        statusText.textContent = "Closed";
        statusPill.classList.add("is-closed");
        statusPill.hidden = false;
      } else if (rest.opening_hours || rest.closing_hours) {
        statusText.textContent = [rest.opening_hours, rest.closing_hours].filter(Boolean).join(" – ");
        statusPill.classList.remove("is-closed");
        statusPill.hidden = false;
      } else {
        statusPill.hidden = true;
      }
    }

    const ratingEl = document.getElementById("qrRatingBadge");
    const ratingVal = Number(rest.rating);
    if (ratingEl) {
      if (Number.isFinite(ratingVal) && ratingVal > 0) {
        ratingEl.textContent = "\u2605 " + ratingVal.toFixed(1) + " Google";
        ratingEl.hidden = false;
      } else {
        ratingEl.hidden = true;
      }
    }

    const shareBtn = document.getElementById("qrShareBtn");
    if (shareBtn) shareBtn.hidden = false;

    const bottomBar = document.getElementById("qrBottomBar");
    const footerNameEl = document.getElementById("qrFooterRestName");
    const footerLocText = document.getElementById("qrFooterLocationText");
    const footerMapsLink = document.getElementById("qrFooterMapsLink");
    const footerPhoneLink = document.getElementById("qrFooterPhoneLink");
    const footerPhoneText = document.getElementById("qrFooterPhoneText");
    const footerContactCol = document.getElementById("qrFooterContactCol");

    if (bottomBar) bottomBar.hidden = false;
    if (footerNameEl) footerNameEl.textContent = rest.name || "Restaurant";
    if (footerLocText) footerLocText.textContent = locText;

    const hasMaps = isHttpsUrl(rest.maps_url);
    if (footerMapsLink) {
      footerMapsLink.hidden = !hasMaps;
      footerMapsLink.href = hasMaps ? rest.maps_url : "#";
    }

    const phone = String(rest.phone || "").trim();
    if (footerPhoneLink && footerPhoneText) {
      footerPhoneLink.hidden = !phone;
      footerPhoneText.textContent = phone;
      footerPhoneLink.href = phone ? ("tel:" + phone.replace(/\s+/g, "")) : "#";
    }

    if (footerContactCol) {
      footerContactCol.hidden = !hasMaps && !phone;
    }

    const footerHoursWrap = document.getElementById("qrFooterHours");
    const footerHoursText = document.getElementById("qrFooterHoursText");
    const hoursSummary = [rest.opening_hours, rest.closing_hours].filter(Boolean).join(" – ");
    if (footerHoursWrap && footerHoursText) {
      footerHoursWrap.hidden = !hoursSummary;
      footerHoursText.textContent = hoursSummary ? ("Daily: " + hoursSummary) : "";
    }
  }

  function renderCategoryPills() {
    const wrap = document.getElementById("qrCategoryPills");
    if (!wrap) return;
    while (wrap.firstChild) wrap.removeChild(wrap.firstChild);

    const cats = ["All"];
    state.dishes.forEach(function (d) {
      const c = String(d.category || "").trim();
      if (c && cats.indexOf(c) === -1) cats.push(c);
    });

    cats.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qr-cat-pill" + (state.activeCategory === cat ? " is-active" : "");
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeCategory === cat));
      btn.addEventListener("click", function () {
        state.activeCategory = cat;
        renderCategoryPills();
        renderDishes();
      });
      wrap.appendChild(btn);
    });
  }

  function applyViewMode(mode, persist) {
    state.viewMode = mode === "list" ? "list" : "compact";

    const grid = document.getElementById("qrDishesGrid");
    if (grid) {
      grid.classList.remove("is-list-view", "is-compact-view");
      grid.classList.add("is-" + state.viewMode + "-view");
    }

    document.querySelectorAll("[data-qr-view]").forEach(function (btn) {
      const active = btn.getAttribute("data-qr-view") === state.viewMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try { localStorage.setItem(VIEW_KEY, state.viewMode); } catch (e) {}
    }
  }

  function renderDishes() {
    const grid = document.getElementById("qrDishesGrid");
    const countEl = document.getElementById("qrDishCountLabel");
    const emptyEl = document.getElementById("qrNoDishesMsg");
    if (!grid) return;

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = state.dishes.filter(function (d) {
      if (state.activeCategory !== "All" && String(d.category || "").trim() !== state.activeCategory) {
        return false;
      }
      if (query) {
        const hay = (String(d.name || "") + " " + String(d.description || "") + " " + String(d.category || "")).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = filtered.length + (filtered.length === 1 ? " dish" : " dishes");
    }
    if (emptyEl) emptyEl.hidden = filtered.length > 0;

    filtered.forEach(function (dish) {
      const card = document.createElement("article");
      card.className = "qr-dish-card";

      const imgWrap = document.createElement("div");
      imgWrap.className = "qr-dish-img-wrap";

      const img = document.createElement("img");
      img.className = "qr-dish-img";
      img.loading = "lazy";
      img.alt = dish.name || "Dish";
      const fallbackSvg = createFallbackSvg(dish.name || "Dish", dish.category || "CeylonTable");
      img.onerror = function () {
        img.onerror = null;
        img.src = fallbackSvg;
      };
      img.src = dish.image_url || fallbackSvg;
      imgWrap.appendChild(img);
      card.appendChild(imgWrap);

      const body = document.createElement("div");
      body.className = "qr-dish-body";

      const title = document.createElement("h3");
      title.className = "qr-dish-name";
      title.textContent = dish.name || "Dish";
      body.appendChild(title);

      if (dish.description) {
        const desc = document.createElement("p");
        desc.className = "qr-dish-desc";
        desc.textContent = dish.description;
        body.appendChild(desc);
      }

      const footer = document.createElement("div");
      footer.className = "qr-dish-footer";

      const priceGroup = document.createElement("div");
      priceGroup.className = "qr-price-group";

      if (dish.pricing_mode === "portions" && Array.isArray(dish.portions) && dish.portions.length > 0) {
        dish.portions.forEach(function (p) {
          const chip = document.createElement("span");
          chip.className = "qr-portion-chip";
          const lbl = document.createTextNode((p.label || "Portion") + " ");
          const amt = document.createElement("strong");
          amt.textContent = formatLKR(p.price || 0);
          chip.appendChild(lbl);
          chip.appendChild(amt);
          priceGroup.appendChild(chip);
        });
      } else {
        const chip = document.createElement("span");
        chip.className = "qr-portion-chip";
        const amt = document.createElement("strong");
        amt.textContent = formatLKR(dish.price || 0);
        chip.appendChild(amt);
        priceGroup.appendChild(chip);
      }

      footer.appendChild(priceGroup);
      body.appendChild(footer);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  async function loadDigitalMenu() {
    const lookup = resolveLookupFromUrl();
    if (!lookup) {
      showUnavailable("Restaurant Not Found", "No restaurant link or ID was provided.", false);
      return;
    }

    const client = getSupabaseClient();
    if (!client) {
      showUnavailable("Connection Error", "Could not connect to CeylonTable menu service.", false);
      return;
    }

    try {
      let query = client
        .from("restaurants")
        .select("id, index_number, name, slug, city, district, address, phone, opening_hours, closing_hours, rating, cover_image, description, maps_url, status, is_hidden_by_owner")
        .eq("status", "approved")
        .neq("is_hidden_by_owner", true);

      if (lookup.type === "id") {
        query = query.eq("index_number", lookup.value);
      } else {
        query = query.eq("slug", lookup.value);
      }

      const restRes = await query.maybeSingle();
      if (restRes.error || !restRes.data) {
        showUnavailable(
          "Restaurant Unavailable",
          "This restaurant listing is either hidden, pending approval, or does not exist.",
          false
        );
        return;
      }

      const restaurant = restRes.data;

      // Enforce active Standard or Pro subscription gate via public RPC (works for anonymous/Incognito diners)
      const { data: rpcData, error: rpcError } = await client.rpc("get_restaurant_plan_status", {
        p_restaurant_id: restaurant.id
      });

      const sub = Array.isArray(rpcData) ? rpcData[0] : rpcData;
      const planCode = sub && sub.plan_code ? String(sub.plan_code).toLowerCase() : "";
      const isEligible = Boolean(!rpcError && sub && sub.is_active === true && ELIGIBLE_PLANS.indexOf(planCode) !== -1);

      if (!isEligible) {
        showUnavailable(
          "Digital QR Menu Unavailable",
          "This restaurant's Digital QR Menu is currently inactive or not included in its plan.",
          true
        );
        return;
      }

      const dishRes = await client
        .from("dishes")
        .select("id, name, category, description, image_url, pricing_mode, price, portions, sort_order")
        .eq("restaurant_id", restaurant.id)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      let fetchedDishes = (!dishRes.error && Array.isArray(dishRes.data)) ? dishRes.data : [];
      const dishLimit = Number(sub && sub.dish_limit);
      if (Number.isFinite(dishLimit) && dishLimit > 0 && fetchedDishes.length > dishLimit) {
        fetchedDishes = fetchedDishes.slice(0, dishLimit);
      }

      state.restaurant = restaurant;
      state.subscription = sub;
      state.dishes = fetchedDishes;

      const loadEl = document.getElementById("qrLoadingState");
      const contentEl = document.getElementById("qrMenuContent");
      if (loadEl) loadEl.hidden = true;
      if (contentEl) contentEl.hidden = false;

      renderHeroAndFooter();
      renderCategoryPills();
      renderDishes();
    } catch (err) {
      showUnavailable("Unable to Load Menu", "Please try again in a moment.", false);
    }
  }

  function bindEvents() {
    const themeBtn = document.getElementById("qrThemeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    
    const searchInput = document.getElementById("qrMenuSearchInput");
    const clearBtn = document.getElementById("qrSearchClearBtn");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.searchQuery = searchInput.value || "";
        if (clearBtn) clearBtn.hidden = !state.searchQuery;
        renderDishes();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.searchQuery = "";
        clearBtn.hidden = true;
        renderDishes();
        searchInput.focus();
      });
    }

    document.querySelectorAll("[data-qr-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyViewMode(btn.getAttribute("data-qr-view"), true);
      });
    });

    const backToTopBtn = document.getElementById("qrBackToTopBtn");
    if (backToTopBtn) {
      window.addEventListener("scroll", function () {
        backToTopBtn.hidden = window.scrollY < 320;
      }, { passive: true });
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const shareBtn = document.getElementById("qrShareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async function () {
        const shareUrl = window.location.href;
        const shareTitle = (state.restaurant && state.restaurant.name) ? (state.restaurant.name + " — CeylonTable Menu") : "CeylonTable Menu";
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
          showToast("Menu link copied to clipboard!");
        } catch (e) {}
      });
    }
  }

  function init() {
    let savedTheme = "dark";
    let savedView = "compact";
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "light" || t === "dark") savedTheme = t;
      const v = localStorage.getItem(VIEW_KEY);
      if (v === "list" || v === "compact") savedView = v;
    } catch (e) {}
    applyTheme(savedTheme, false);
    applyViewMode(savedView, false);
    bindEvents();
    loadDigitalMenu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();