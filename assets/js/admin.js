(function () {
  "use strict";

  /* Set to false for live Supabase PostgreSQL; set to true to test with local browser mock data. */
  const USE_MOCK_DATA = false;

  const SRI_LANKA_LOCATIONS = {
    "Ampara": ["Ampara", "Kalmunai", "Akkaraipattu", "Sainthamaruthu", "Sammanthurai", "Pottuvil", "Arugam Bay", "Uhana"],
    "Anuradhapura": ["Anuradhapura", "Kekirawa", "Thambuttegama", "Medawachchiya", "Eppawala", "Mihintale", "Habarana"],
    "Badulla": ["Badulla", "Bandarawela", "Ella", "Haputale", "Welimada", "Mahiyanganaya", "Passara", "Hali-Ela", "Diyatalawa"],
    "Batticaloa": ["Batticaloa", "Kattankudy", "Eravur", "Valaichchenai", "Chenkalady", "Kalkudah"],
    "Colombo": ["Colombo 01 (Fort)", "Colombo 03 (Kollupitiya)", "Colombo 04 (Bambalapitiya)", "Colombo 05 (Kirulapone)", "Colombo 06 (Wellawatte)", "Colombo 07 (Cinnamon Gardens)", "Dehiwala", "Mount Lavinia", "Nugegoda", "Maharagama", "Battaramulla", "Malabe", "Moratuwa"],
    "Galle": ["Galle", "Unawatuna", "Hikkaduwa", "Ambalangoda", "Ahangama", "Karapitiya", "Bentota", "Koggala"],
    "Gampaha": ["Gampaha", "Negombo", "Wattala", "Ja-Ela", "Kadawatha", "Kiribathgoda", "Kelaniya", "Katunayake"],
    "Hambantota": ["Hambantota", "Tangalle", "Tissamaharama", "Ambalantota", "Beliatta"],
    "Jaffna": ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Chunnakam", "Manipay"],
    "Kalutara": ["Kalutara", "Panadura", "Horana", "Beruwala", "Aluthgama", "Wadduwa", "Bandaragama"],
    "Kandy": ["Kandy", "Peradeniya", "Katugastota", "Gampola", "Nawalapitiya", "Kundasale", "Digana", "Kadugannawa"],
    "Kegalle": ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Ruwanwella"],
    "Kilinochchi": ["Kilinochchi", "Paranthan", "Pallai", "Pooneryn"],
    "Kurunegala": ["Kurunegala", "Kuliyapitiya", "Narammala", "Pannala", "Wariyapola", "Polgahawela"],
    "Mannar": ["Mannar", "Pesalai", "Talaimannar", "Murunkan"],
    "Matale": ["Matale", "Dambulla", "Sigiriya", "Galewela", "Ukuwela"],
    "Matara": ["Matara", "Weligama", "Mirissa", "Dikwella", "Akuressa", "Deniyaya"],
    "Monaragala": ["Monaragala", "Wellawaya", "Buttala", "Kataragama", "Bibile"],
    "Mullaitivu": ["Mullaitivu", "Puthukkudiyiruppu", "Oddusuddan", "Mankulam"],
    "Nuwara Eliya": ["Nuwara Eliya", "Hatton", "Talawakelle", "Maskeliya", "Ginigathena", "Nanu Oya"],
    "Polonnaruwa": ["Polonnaruwa", "Kaduruwela", "Hingurakgoda", "Medirigiriya", "Minneriya"],
    "Puttalam": ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Kalpitiya"],
    "Ratnapura": ["Ratnapura", "Balangoda", "Embilipitiya", "Pelmadulla", "Eheliyagoda", "Kuruwita"],
    "Trincomalee": ["Trincomalee", "Kinniya", "Kantale", "Mutur", "Nilaveli", "Uppuveli"],
    "Vavuniya": ["Vavuniya", "Nedunkeni", "Cheddikulam", "Omanthai"]
  };

  const VIEW_META = {
    overview: {
      panelId: "viewOverview",
      title: "Overview & Analytics",
      subtitle: "Live summary of Sri Lankan restaurants, accounts, dishes, and pending owner submissions."
    },
    restaurants: {
      panelId: "viewRestaurants",
      title: "Restaurants & Menus",
      subtitle: "Select a restaurant to manage its menu & dishes, or jump to linked hotel details."
    },
    accounts: {
      panelId: "viewAccounts",
      title: "Subscriptions",
      subtitle: "Manage restaurant subscription plans, billing cycles, and expiry dates."
    },
    approvals: {
      panelId: "viewApprovals",
      title: "Owners Approval",
      subtitle: "Inspect Before vs. After changes and approve or reject owner submissions."
    },
    settings: {
      panelId: "viewSettings",
      title: "Settings & Mock Controls",
      subtitle: "Manage admin appearance, session details, and local demo data."
    }
  };

  const PRIMARY_THEME_KEY = "ceylontable_theme";
  const THEME_KEYS = ["ceylontable_theme", "ceylontable-theme", "ct_theme", "theme"];

  const SUN_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
    "</svg>";

  const MOON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>' +
    "</svg>";

  function sb() {
    return window.CeylonTableSupabase;
  }

  function isSafeHttpUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return false;
    try {
      const parsed = new URL(raw);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (e) {
      return false;
    }
  }

  function isSafeImageSrc(url) {
    const raw = String(url || "").trim();
    if (!raw) return false;
    if (raw.startsWith("data:image/svg+xml") || raw.startsWith("data:image/png") || raw.startsWith("data:image/jpeg") || raw.startsWith("data:image/webp")) {
      return true;
    }
    return isSafeHttpUrl(raw);
  }

  function inferDistrictFromCity(city) {
    const target = String(city || "").trim().toLowerCase();
    if (!target) return "Colombo";
    const districts = Object.keys(SRI_LANKA_LOCATIONS);
    for (let i = 0; i < districts.length; i++) {
      const d = districts[i];
      if (d.toLowerCase() === target) return d;
      const towns = SRI_LANKA_LOCATIONS[d] || [];
      for (let j = 0; j < towns.length; j++) {
        if (towns[j].toLowerCase() === target) return d;
      }
    }
    return "Colombo";
  }

  function buildSupabaseIndexNumber(row, rowIdx) {
    if (row && /^\d{6}$/.test(String(row.index_number || "").trim())) {
      return String(row.index_number).trim();
    }
    const yearPrefix = String(new Date().getFullYear()).slice(-2);
    const numId = Number(row && row.id);
    if (Number.isInteger(numId) && numId > 0 && numId < 10000) {
      return yearPrefix + String(numId).padStart(4, "0");
    }
    return yearPrefix + String(rowIdx + 1).padStart(4, "0");
  }

  const DISH_SELECT_COLS =
    "id, restaurant_id, name, category, description, image_url, pricing_mode, price, portions, created_at";

  function normalizeDishPortions(rawPortions) {
    let list = rawPortions;
    if (typeof list === "string") {
      try {
        list = JSON.parse(list);
      } catch (e) {
        list = [];
      }
    }
    if (!Array.isArray(list)) return [];
    return list
      .filter(function (p) {
        return p && p.price !== null && p.price !== undefined && p.price !== "" && !Number.isNaN(Number(p.price));
      })
      .map(function (p, idx) {
        const defaultLabel = idx === 0 ? "Normal" : "Full";
        return {
          label: String(p.label || "").trim() || defaultLabel,
          price: Number(p.price)
        };
      });
  }

  function mapSupabaseDish(row) {
    const pricingMode = row.pricing_mode === "portions" ? "portions" : "single";
    const portions = pricingMode === "portions" ? normalizeDishPortions(row.portions) : [];
    const priceVal = row.price !== null && row.price !== undefined && row.price !== "" ? Number(row.price) : null;
    return {
      id: String(row.id),
      restaurantId: String(row.restaurant_id),
      name: row.name || "Dish",
      category: row.category || "Rice & Curry",
      description: row.description || "",
      image_url: row.image_url || "",
      image: row.image_url || "",
      pricing_mode: pricingMode,
      pricingMode: pricingMode,
      price: priceVal !== null && !Number.isNaN(priceVal) ? priceVal : null,
      portions: portions,
      created_at: row.created_at || null
    };
  }

  const RESTAURANT_SELECT_COLS =
    "id, index_number, name, slug, city, district, address, phone, opening_hours, closing_hours, rating, cover_image, description, budget_tier, maps_url, claim_status, status, owner_id, created_at, updated_at";

  function nullIfEmpty(val) {
    const s = String(val === null || val === undefined ? "" : val).trim();
    return s === "" ? null : s;
  }

  function normalizeRestaurantStatus(status) {
    const s = String(status || "").trim().toLowerCase();
    if (s === "approved" || s === "active" || s === "published") return "approved";
    if (s === "hidden") return "hidden";
    if (s === "suspended") return "suspended";
    return "pending";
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
      if (h24 >= 0 && h24 <= 23) {
        return String(h24).padStart(2, "0") + ":" + m24[2];
      }
    }
    return "";
  }

  function normalizeDisplayTimeText(valText) {
    const raw = String(valText || "").trim();
    if (!raw) return "";
    const as24 = parseTime12To24(raw);
    return as24 ? formatTime24To12(as24) : raw;
  }

  function formatCombinedHours(openingHours, closingHours, fallbackHours) {
    const open = String(openingHours || "").trim();
    const close = String(closingHours || "").trim();
    if (open && close) return open + " - " + close;
    if (open) return "Opens " + open;
    if (close) return "Closes " + close;
    return String(fallbackHours || "").trim() || "Hours not set";
  }

  function mapSupabaseRestaurant(row, dishesByShop, rowIdx) {
    const shopId = String(row.id);
    const status = normalizeRestaurantStatus(row.status);
    const claimStatus = row.claim_status === "claimed" ? "claimed" : "unclaimed";
    const ratingNum = row.rating !== null && row.rating !== undefined && row.rating !== "" ? Number(row.rating) : null;
    const openingHours = row.opening_hours || "";
    const closingHours = row.closing_hours || "";
    return {
      id: shopId,
      ownerId: row.owner_id || null,
      indexNumber: buildSupabaseIndexNumber(row, rowIdx),
      slug: row.slug || "",
      name: row.name || "Unnamed Restaurant",
      district: row.district || inferDistrictFromCity(row.city),
      town: row.city || "",
      address: row.address || "",
      phone: row.phone || "",
      openingHours: openingHours,
      closingHours: closingHours,
      hours: formatCombinedHours(openingHours, closingHours, ""),
      status: status,
      claimStatus: claimStatus,
      budgetTier: row.budget_tier || "budget",
      googleRating: ratingNum !== null && !Number.isNaN(ratingNum) ? ratingNum : null,
      mapsUrl: row.maps_url || "",
      image: row.cover_image || "",
      description: row.description || "",
      createdAt: row.created_at || null,
      updatedAt: row.updated_at || null,
      menu: dishesByShop[shopId] || []
    };
  }

  async function verifyAdminProfile(client, user) {
    const helper = sb();
    if (!user || !user.id) return null;
    const res = await client
      .from("profiles")
      .select("id, full_name, phone, role")
      .eq("id", user.id)
      .maybeSingle();

    if (res.error) {
      await client.auth.signOut();
      const msg = helper && typeof helper.formatRlsError === "function"
        ? helper.formatRlsError(res.error, "Unable to verify admin profile permissions.")
        : "Unable to verify admin profile permissions.";
      throw new Error(msg);
    }

    if (!res.data || res.data.role !== "admin") {
      await client.auth.signOut();
      throw new Error("Access denied. Only accounts with profiles.role = 'admin' can access this portal.");
    }

    return {
      id: user.id,
      email: user.email || "",
      fullName: res.data.full_name || "",
      phone: res.data.phone || "",
      role: res.data.role,
      mode: "supabase"
    };
  }

  const RemoteAdminRepository = {
    isMock: false,

    async getSession() {
      const helper = sb();
      if (!helper || helper.getStatusError()) return null;
      const client = helper.getClient();
      if (!client) return null;

      const sessionRes = await client.auth.getSession();
      if (sessionRes.error || !sessionRes.data || !sessionRes.data.session || !sessionRes.data.session.user) {
        return null;
      }

      try {
        return await verifyAdminProfile(client, sessionRes.data.session.user);
      } catch (e) {
        return null;
      }
    },

    async signIn(email, password) {
      const helper = sb();
      if (!helper) throw new Error("Supabase client helper is not loaded.");
      const client = helper.requireClient();

      const authRes = await client.auth.signInWithPassword({
        email: String(email || "").trim(),
        password: String(password || "")
      });

      if (authRes.error) {
        throw new Error(helper.formatRlsError(authRes.error, "Invalid admin credentials."));
      }

      const user = authRes.data && authRes.data.user;
      return await verifyAdminProfile(client, user);
    },

    async demoSignIn() {
      throw new Error("Demo mode is disabled when USE_MOCK_DATA is false.");
    },

    async signOut() {
      const helper = sb();
      const client = helper ? helper.getClient() : null;
      if (client) {
        await client.auth.signOut();
      }
    },

    async getShops() {
      const helper = sb();
      const client = helper.requireClient();

      const restRes = await client
        .from("restaurants")
        .select(RESTAURANT_SELECT_COLS)
        .order("id", { ascending: true });

      if (restRes.error) {
        throw new Error(helper.formatRlsError(restRes.error, "Failed to load restaurants from Supabase."));
      }

      const dishesByShop = {};
      const dishRes = await client
        .from("dishes")
        .select(DISH_SELECT_COLS)
        .order("created_at", { ascending: true });

      if (!dishRes.error && Array.isArray(dishRes.data)) {
        dishRes.data.forEach(function (row) {
          const rId = String(row.restaurant_id);
          if (!dishesByShop[rId]) dishesByShop[rId] = [];
          dishesByShop[rId].push(mapSupabaseDish(row));
        });
      }

      return (restRes.data || []).map(function (row, idx) {
        return mapSupabaseRestaurant(row, dishesByShop, idx);
      });
    },

    async saveShop(payload) {
      const helper = sb();
      const client = helper.requireClient();
      const id = String(payload.id || "").trim();
      const claimStatus = payload.claimStatus === "claimed" ? "claimed" : "unclaimed";
      const status = normalizeRestaurantStatus(payload.status);
      const parsedRating = payload.googleRating !== null && payload.googleRating !== undefined && payload.googleRating !== ""
        ? Number(payload.googleRating)
        : NaN;
      const ratingNum = !Number.isNaN(parsedRating) && parsedRating >= 0 && parsedRating <= 5
        ? parsedRating
        : 4.5;

      const cleanMapsUrl = isSafeHttpUrl(payload.mapsUrl) ? String(payload.mapsUrl).trim() : null;
      const cleanImage = isSafeImageSrc(payload.image) ? String(payload.image).trim() : null;

      const dbPayload = {
        name: String(payload.name || "").trim(),
        city: String(payload.town || "").trim(),
        district: String(payload.district || "").trim(),
        address: nullIfEmpty(payload.address),
        phone: nullIfEmpty(payload.phone),
        opening_hours: nullIfEmpty(payload.openingHours),
        closing_hours: nullIfEmpty(payload.closingHours),
        rating: ratingNum,
        cover_image: cleanImage,
        description: nullIfEmpty(payload.description),
        budget_tier: nullIfEmpty(payload.budgetTier) || "budget",
        maps_url: cleanMapsUrl,
        claim_status: claimStatus,
        status: status
      };

      if (id) {
        const existingShop = state.shops.find(function (s) { return s.id === id; });
        dbPayload.owner_id = claimStatus === "unclaimed"
          ? null
          : (existingShop && existingShop.ownerId ? String(existingShop.ownerId) : null);

        const res = await client
          .from("restaurants")
          .update(dbPayload)
          .eq("id", id)
          .select(RESTAURANT_SELECT_COLS)
          .single();

        if (res.error) {
          throw new Error(helper.formatRlsError(res.error, "Could not update restaurant."));
        }
        return mapSupabaseRestaurant(res.data, {}, 0);
      }

      dbPayload.owner_id = claimStatus === "claimed" && payload.ownerId ? String(payload.ownerId) : null;

      const insRes = await client
        .from("restaurants")
        .insert(dbPayload)
        .select(RESTAURANT_SELECT_COLS)
        .single();

      if (insRes.error) {
        throw new Error(helper.formatRlsError(insRes.error, "Could not insert restaurant."));
      }
      return mapSupabaseRestaurant(insRes.data, {}, 0);
    },

    async setShopStatus(shopId, nextStatus) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("restaurants")
        .update({ status: nextStatus })
        .eq("id", String(shopId))
        .select("id, status")
        .single();

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not update restaurant status."));
      }
    },

    async findOwnerByAccountNumber(accountNumber) {
      const helper = sb();
      const client = helper.requireClient();
      const raw = String(accountNumber || "").trim();
      if (!/^\d+$/.test(raw)) return null;

      const num = Number(raw);
      if (!Number.isSafeInteger(num) || num < 1) return null;

      const res = await client
        .from("owners")
        .select("id, full_name, account_number")
        .eq("account_number", num)
        .maybeSingle();

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not search owner accounts."));
      }

      if (!res.data) return null;

      return {
        id: String(res.data.id),
        accountNumber: String(res.data.account_number),
        ownerName: res.data.full_name || "Owner"
      };
    },

    async linkRestaurantOwner(shopId, ownerId) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("restaurants")
        .update({ owner_id: String(ownerId), claim_status: "claimed" })
        .eq("id", String(shopId))
        .select("id, owner_id, claim_status")
        .single();

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not link owner account."));
      }
    },

    async setShopClaimStatus(shopId, nextClaimStatus) {
      const helper = sb();
      const client = helper.requireClient();
      const patch = nextClaimStatus === "unclaimed"
        ? { claim_status: "unclaimed", owner_id: null }
        : { claim_status: "claimed" };

      const res = await client
        .from("restaurants")
        .update(patch)
        .eq("id", String(shopId));

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not update restaurant claim status."));
      }
    },

    async deleteShop(shopId) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("restaurants")
        .delete()
        .eq("id", String(shopId));

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not delete restaurant."));
      }
    },

    async saveDish(shopId, dishPayload) {
      const helper = sb();
      const client = helper.requireClient();
      const dishId = String(dishPayload.id || "").trim();
      const restaurantId = String(shopId || dishPayload.restaurant_id || "").trim();
      if (!restaurantId) {
        throw new Error("Missing restaurant_id for this dish.");
      }

      const pricingMode = dishPayload.pricing_mode === "portions" || dishPayload.pricingMode === "portions"
        ? "portions"
        : "single";

      const rawImg = dishPayload.image_url !== undefined ? dishPayload.image_url : dishPayload.image;
      const dbPayload = {
        restaurant_id: restaurantId,
        name: String(dishPayload.name || "").trim(),
        category: String(dishPayload.category || "").trim() || "Rice & Curry",
        description: nullIfEmpty(dishPayload.description),
        image_url: isSafeImageSrc(rawImg) ? String(rawImg).trim() : null,
        pricing_mode: pricingMode,
        price: pricingMode === "single" ? Number(dishPayload.price) : null,
        portions: pricingMode === "portions" ? normalizeDishPortions(dishPayload.portions) : []
      };

      if (dishId) {
        const res = await client
          .from("dishes")
          .update(dbPayload)
          .eq("id", dishId)
          .select(DISH_SELECT_COLS)
          .single();

        if (res.error) {
          throw new Error(helper.formatRlsError(res.error, "Could not update dish."));
        }
        return mapSupabaseDish(res.data);
      }

      const insRes = await client
        .from("dishes")
        .insert(dbPayload)
        .select(DISH_SELECT_COLS)
        .single();

      if (insRes.error) {
        throw new Error(helper.formatRlsError(insRes.error, "Could not add dish."));
      }
      return mapSupabaseDish(insRes.data);
    },

    async duplicateDish(shopId, dishId) {
      const helper = sb();
      const client = helper.requireClient();
      const getRes = await client
        .from("dishes")
        .select(DISH_SELECT_COLS)
        .eq("id", String(dishId))
        .single();

      if (getRes.error || !getRes.data) {
        throw new Error(helper.formatRlsError(getRes.error, "Dish not found."));
      }

      const src = getRes.data;
      const pricingMode = src.pricing_mode === "portions" ? "portions" : "single";
      const insRes = await client
        .from("dishes")
        .insert({
          restaurant_id: String(shopId),
          name: src.name + " (Copy)",
          category: src.category || "Rice & Curry",
          description: nullIfEmpty(src.description),
          image_url: isSafeImageSrc(src.image_url) ? String(src.image_url).trim() : null,
          pricing_mode: pricingMode,
          price: pricingMode === "single" && src.price !== null && src.price !== undefined ? Number(src.price) : null,
          portions: pricingMode === "portions" ? normalizeDishPortions(src.portions) : []
        })
        .select(DISH_SELECT_COLS)
        .single();

      if (insRes.error) {
        throw new Error(helper.formatRlsError(insRes.error, "Could not duplicate dish."));
      }
      return mapSupabaseDish(insRes.data);
    },

    async deleteDish(shopId, dishId) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("dishes")
        .delete()
        .eq("id", String(dishId));

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not delete dish."));
      }
    },

    async getAccounts() {
      const helper = sb();
      const client = helper.requireClient();

      const [restRes, subRes] = await Promise.all([
        client.from("restaurants").select(RESTAURANT_SELECT_COLS).order("id", { ascending: true }),
        client.from("subscriptions").select("*").order("created_at", { ascending: false })
      ]);

      if (restRes.error) {
        throw new Error(helper.formatRlsError(restRes.error, "Failed to load restaurants for subscriptions."));
      }

      const subsByRestaurant = {};
      if (!subRes.error && Array.isArray(subRes.data)) {
        subRes.data.forEach(function (sub) {
          if (!sub.restaurant_id) return;
          const rid = String(sub.restaurant_id);
          const existing = subsByRestaurant[rid];
          if (!existing || (sub.status === "active" && existing.status !== "active")) {
            subsByRestaurant[rid] = sub;
          }
        });
      }

      return (restRes.data || []).map(function (r, idx) {
        const rid = String(r.id);
        const sub = subsByRestaurant[rid] || null;
        const planCode = sub && sub.plan_code ? String(sub.plan_code).toLowerCase() : "none";
        const subStatus = sub && sub.status ? String(sub.status).toLowerCase() : "none";
        const billingCycle = sub && sub.billing_cycle ? String(sub.billing_cycle).toLowerCase() : "monthly";
        const claimStatus = r.claim_status === "claimed" ? "claimed" : "unclaimed";

        const isLifetime = Boolean(sub && sub.is_lifetime);
        const durationDays = sub && sub.duration_days !== null && sub.duration_days !== undefined
          ? Number(sub.duration_days)
          : null;

        return {
          id: rid,
          linkedShopId: rid,
          ownerId: r.owner_id ? String(r.owner_id) : null,
          indexNumber: buildSupabaseIndexNumber(r, idx),
          hotelName: r.name || "Unnamed Restaurant",
          district: r.district || inferDistrictFromCity(r.city),
          town: r.city || "",
          photo: r.cover_image || "",
          claimStatus: claimStatus,
          restaurantStatus: normalizeRestaurantStatus(r.status),
          plan: planCode !== "none" ? (planCode.charAt(0).toUpperCase() + planCode.slice(1)) : "None",
          packageId: planCode,
          billingCycle: isLifetime ? "lifetime" : billingCycle,
          durationDays: durationDays,
          isLifetime: isLifetime,
          dishLimit: sub && sub.dish_limit !== null && sub.dish_limit !== undefined ? Number(sub.dish_limit) : null,
          packageRowId: sub ? String(sub.id) : "",
          packageStatus: subStatus,
          packageExpiresAt: sub && sub.expires_at ? sub.expires_at : "",
          status: subStatus
        };
      });
    },

    async activatePackage(restaurantItem, packageId, billingCycle, customDays) {
      const helper = sb();
      const client = helper.requireClient();
      const restaurantId = String(restaurantItem.linkedShopId || restaurantItem.id || "").trim();
      if (!restaurantId) {
        throw new Error("Missing restaurant ID.");
      }

      const pkg = String(packageId || "basic").toLowerCase();
      const allowedCycles = ["monthly", "yearly", "custom", "lifetime"];
      const cycle = allowedCycles.indexOf(billingCycle) !== -1 ? billingCycle : "monthly";
      const planMap = {
        basic: { dishLimit: 10, amountLkr: 1000 },
        standard: { dishLimit: 20, amountLkr: 1800 },
        pro: { dishLimit: 30, amountLkr: 3000 }
      };
      const planMeta = planMap[pkg] || planMap.basic;

      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();

      let durationDays = null;
      let isLifetime = false;
      let expiresIso = null;

      if (cycle === "lifetime") {
        durationDays = null;
        isLifetime = true;
        expiresIso = null;
      } else if (cycle === "custom") {
        const parsedDays = parseInt(customDays, 10);
        if (!Number.isInteger(parsedDays) || parsedDays < 1) {
          throw new Error("Please enter a valid custom duration in days (minimum 1).");
        }
        durationDays = parsedDays;
        isLifetime = false;
        expiresIso = new Date(nowMs + parsedDays * 24 * 60 * 60 * 1000).toISOString();
      } else if (cycle === "yearly") {
        durationDays = 365;
        isLifetime = false;
        expiresIso = new Date(nowMs + 365 * 24 * 60 * 60 * 1000).toISOString();
      } else {
        durationDays = 30;
        isLifetime = false;
        expiresIso = new Date(nowMs + 30 * 24 * 60 * 60 * 1000).toISOString();
      }

      const approvedBy = (state.session && state.session.id) || null;
      const ownerId = restaurantItem.ownerId ? String(restaurantItem.ownerId) : null;

      const expRes = await client
        .from("subscriptions")
        .update({ status: "expired", expires_at: nowIso })
        .eq("restaurant_id", restaurantId)
        .eq("status", "active");

      if (expRes.error) {
        throw new Error(helper.formatRlsError(expRes.error, "Could not expire previous active subscription."));
      }

      const subPayload = {
        restaurant_id: restaurantId,
        owner_id: ownerId,
        plan_code: pkg,
        billing_cycle: cycle,
        duration_days: durationDays,
        is_lifetime: isLifetime,
        dish_limit: planMeta.dishLimit,
        amount_lkr: planMeta.amountLkr,
        status: "active",
        starts_at: nowIso,
        expires_at: expiresIso,
        approved_by: approvedBy,
        approved_at: nowIso
      };

      if (restaurantItem.packageRowId) {
        const updRes = await client
          .from("subscriptions")
          .update(subPayload)
          .eq("id", String(restaurantItem.packageRowId))
          .select("*")
          .single();

        if (updRes.error) {
          throw new Error(helper.formatRlsError(updRes.error, "Could not activate subscription."));
        }
      } else {
        const insRes = await client
          .from("subscriptions")
          .insert(subPayload)
          .select("*")
          .single();

        if (insRes.error) {
          throw new Error(helper.formatRlsError(insRes.error, "Could not activate subscription."));
        }
      }
    },

    async expirePackage(restaurantItem) {
      const helper = sb();
      const client = helper.requireClient();
      const restaurantId = String(restaurantItem.linkedShopId || restaurantItem.id || "").trim();
      if (!restaurantId) return;

      const expRes = await client
        .from("subscriptions")
        .update({ status: "expired", expires_at: new Date().toISOString() })
        .eq("restaurant_id", restaurantId)
        .eq("status", "active");

      if (expRes.error) {
        throw new Error(helper.formatRlsError(expRes.error, "Could not expire subscription."));
      }
    },

    async getApprovals() {
      const helper = sb();
      const client = helper.requireClient();

      const restRes = await client
        .from("restaurants")
        .select(RESTAURANT_SELECT_COLS)
        .eq("status", "pending")
        .order("id", { ascending: true });

      if (restRes.error) {
        throw new Error(helper.formatRlsError(restRes.error, "Failed to load pending approvals."));
      }

      const pendingRows = (restRes.data || []).filter(function (r) { return Boolean(r.owner_id); });
      if (pendingRows.length === 0) return [];

      const ownerIds = pendingRows.map(function (r) { return r.owner_id; });
      const profRes = await client
        .from("profiles")
        .select("id, full_name, phone, role")
        .in("id", ownerIds);

      const profilesById = {};
      if (!profRes.error && Array.isArray(profRes.data)) {
        profRes.data.forEach(function (p) { profilesById[p.id] = p; });
      }

      return pendingRows.map(function (r) {
        const owner = profilesById[r.owner_id] || {};
        return {
          id: String(r.id),
          type: "new_user",
          accountId: String(r.owner_id),
          shopId: String(r.id),
          shopName: r.name,
          ownerName: owner.full_name || "Owner Applicant",
          ownerEmail: "",
          phone: r.phone || owner.phone || "",
          district: r.district || inferDistrictFromCity(r.city),
          town: r.city || "-",
          plan: "Basic",
          submittedAt: "Pending Review",
          summary: "Pending restaurant & owner account verification.",
          payload: {
            account: {
              hotelName: r.name,
              ownerName: owner.full_name || "Owner Applicant",
              phone: r.phone || owner.phone || "",
              district: r.district || inferDistrictFromCity(r.city),
              town: r.city || "-",
              plan: "Basic"
            }
          }
        };
      });
    },

    async approveSubmission(approvalId) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("restaurants")
        .update({ status: "approved", claim_status: "claimed" })
        .eq("id", String(approvalId));

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not approve submission."));
      }
    },

    async rejectSubmission(approvalId) {
      const helper = sb();
      const client = helper.requireClient();
      const res = await client
        .from("restaurants")
        .update({ status: "suspended" })
        .eq("id", String(approvalId));

      if (res.error) {
        throw new Error(helper.formatRlsError(res.error, "Could not reject submission."));
      }
    },

    async resetDemoData() {}
  };

  function getRepository() {
    if (USE_MOCK_DATA && window.CeylonTableAdminMock) {
      return window.CeylonTableAdminMock;
    }
    return RemoteAdminRepository;
  }

  const state = {
    session: null,
    activeView: "overview",
    sidebarOpen: false,
    searchQuery: "",
    districtFilter: "all",
    statusFilter: "pending",
    claimFilter: "all",
    restaurantsView: (function () {
      try {
        return localStorage.getItem("admin_restaurants_view") === "list" ? "list" : "grid";
      } catch (e) {
        return "grid";
      }
    })(),
    accountSearchQuery: "",
    accountDistrictFilter: "all",
    accountStatusFilter: "expired_none",
    accountPlanFilter: "all",
    shops: [],
    accounts: [],
    approvals: [],
    editingShopId: null,
    editingAccountId: null,
    activeApprovalId: null,
    linkedOwnerCandidate: null,
    isShopDirty: false,
    isDishDirty: false,
    isAccountDirty: false,
    actionBusy: false,
    pendingConfirmAction: null
  };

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

  function createSvgFallback(title) {
    const safeTitle = String(title || "CeylonTable").replace(/[<>&"']/g, "");
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='220' viewBox='0 0 320 220'>" +
        "<rect width='320' height='220' fill='#141518'/>" +
        "<circle cx='160' cy='92' r='34' fill='rgba(249,115,22,0.16)'/>" +
        "<path d='M150 76v18a5 5 0 0 0 5 5v20M160 76v18a5 5 0 0 1-5 5M174 76c-5 4-6 10-6 16h6v18' fill='none' stroke='#f97316' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/>" +
        "<text x='160' y='162' fill='#f5f5f5' font-family='sans-serif' font-weight='700' font-size='14' text-anchor='middle'>" + safeTitle.slice(0, 26) + "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function bindImageFallbacks(root) {
    (root || document).querySelectorAll("img[data-svg-title]").forEach(function (img) {
      img.addEventListener("error", function handleImgErr() {
        img.removeEventListener("error", handleImgErr);
        img.src = createSvgFallback(img.getAttribute("data-svg-title"));
      });
    });
  }

  function showToast(message, variant) {
    const container = document.getElementById("adminToastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (variant ? " is-" + variant : "");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3200);
  }

  /* =========================================
     THEME SYNC (SHARED ACROSS CEYLONTABLE PAGES)
     ========================================= */
  function getSavedTheme() {
    try {
      for (let i = 0; i < THEME_KEYS.length; i++) {
        const val = localStorage.getItem(THEME_KEYS[i]);
        if (val === "dark" || val === "light") return val;
      }
    } catch (e) {}
    return "dark";
  }

  function applyTheme(theme, save) {
    const selected = theme === "light" ? "light" : "dark";
    const isDark = selected === "dark";

    document.documentElement.setAttribute("data-theme", selected);

    const iconEl = document.getElementById("themeIcon");
    const textEl = document.getElementById("themeText");
    const toggleBtn = document.getElementById("themeToggle");
    const darkChoiceBtn = document.getElementById("settingsDarkBtn");
    const lightChoiceBtn = document.getElementById("settingsLightBtn");

    if (iconEl) iconEl.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    if (textEl) textEl.textContent = isDark ? "Light Mode" : "Dark Mode";
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      toggleBtn.setAttribute("aria-pressed", String(!isDark));
    }
    if (darkChoiceBtn) darkChoiceBtn.classList.toggle("is-active-choice", isDark);
    if (lightChoiceBtn) lightChoiceBtn.classList.toggle("is-active-choice", !isDark);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#070707" : "#e8eaee");

    if (save !== false) {
      try {
        localStorage.setItem(PRIMARY_THEME_KEY, selected);
        localStorage.setItem("ceylontable-theme", selected);
      } catch (e) {}
    }
  }

  function initTheme() {
    applyTheme(getSavedTheme(), false);

    const toggleBtn = document.getElementById("themeToggle");
    const darkChoiceBtn = document.getElementById("settingsDarkBtn");
    const lightChoiceBtn = document.getElementById("settingsLightBtn");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    }
    if (darkChoiceBtn) darkChoiceBtn.addEventListener("click", function () { applyTheme("dark", true); });
    if (lightChoiceBtn) lightChoiceBtn.addEventListener("click", function () { applyTheme("light", true); });

    window.addEventListener("storage", function (e) {
      if (THEME_KEYS.indexOf(e.key) !== -1 && (e.newValue === "dark" || e.newValue === "light")) {
        applyTheme(e.newValue, false);
      }
    });
  }

  /* =========================================
     POS SIDEBAR DRAWER & VIEW ROUTING
     ========================================= */
  function syncScrollLock() {
    const overlays = document.querySelectorAll(".admin-modal-overlay");
    const anyModalOpen = Array.prototype.some.call(overlays, function (el) {
      return !el.hidden;
    });
    const isDesktop = window.matchMedia && window.matchMedia("(min-width: 920px)").matches;
    const sidebarBlocking = state.sidebarOpen && !isDesktop;
    document.documentElement.style.overflow = anyModalOpen || sidebarBlocking ? "hidden" : "";
  }

  function openSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const openBtn = document.getElementById("openSidebarBtn");
    state.sidebarOpen = true;
    if (sidebar) sidebar.classList.add("is-open");
    if (backdrop) {
      backdrop.hidden = false;
      window.requestAnimationFrame(function () {
        backdrop.classList.add("is-visible");
      });
    }
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    syncScrollLock();
  }

  function closeSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const openBtn = document.getElementById("openSidebarBtn");
    state.sidebarOpen = false;
    if (sidebar) sidebar.classList.remove("is-open");
    if (backdrop) {
      backdrop.classList.remove("is-visible");
      backdrop.hidden = true;
    }
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    syncScrollLock();
  }

  function switchAdminView(viewKey) {
    if (!VIEW_META[viewKey]) return;
    state.activeView = viewKey;
    const meta = VIEW_META[viewKey];

    const titleEl = document.getElementById("workspaceTitle");
    const subEl = document.getElementById("workspaceSubtitle");
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    document.querySelectorAll(".sidebar-nav-btn").forEach(function (btn) {
      const isActive = btn.getAttribute("data-admin-view") === viewKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    Object.keys(VIEW_META).forEach(function (key) {
      const panel = document.getElementById(VIEW_META[key].panelId);
      if (panel) panel.hidden = key !== viewKey;
    });

    closeSidebar();
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    syncScrollLock();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    syncScrollLock();
  }

  /* =========================================
     DROPDOWNS (DISTRICTS, TOWNS, RESTAURANTS)
     ========================================= */
  function populateDistrictSelects() {
    const districts = Object.keys(SRI_LANKA_LOCATIONS).sort();
    const filterOpts =
      "<option value='all'>All 25 Districts</option>" +
      districts.map(function (d) {
        return "<option value='" + escapeHtml(d) + "'>" + escapeHtml(d) + "</option>";
      }).join("");
    const formOpts = districts.map(function (d) {
      return "<option value='" + escapeHtml(d) + "'>" + escapeHtml(d) + "</option>";
    }).join("");

    ["adminDistrictFilter", "accountDistrictFilter"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = filterOpts;
    });

    ["shopDistrictInput", "accountDistrictInput", "addShopDistrictInput"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = formOpts;
    });

    const shopDistrictEl = document.getElementById("shopDistrictInput");
    if (shopDistrictEl) updateTownDatalist(shopDistrictEl.value);
  }

  function updateTownDatalist(district) {
    const datalist = document.getElementById("townSuggestionsList");
    if (!datalist) return;
    const towns = SRI_LANKA_LOCATIONS[district] || [];
    datalist.innerHTML = towns.map(function (t) {
      return "<option value='" + escapeHtml(t) + "'></option>";
    }).join("");
  }

  function hasUnsavedChanges() {
    return Boolean(state.isShopDirty || state.isDishDirty || state.isAccountDirty);
  }

  function clearDirtyFlags() {
    state.isShopDirty = false;
    state.isDishDirty = false;
    state.isAccountDirty = false;
    syncDirtyIndicators();
  }

  function syncDirtyIndicators() {
    const shopBadge = document.getElementById("shopDirtyBadge");
    const accountBadge = document.getElementById("accountDirtyBadge");
    if (shopBadge) shopBadge.hidden = !(state.isShopDirty || state.isDishDirty);
    if (accountBadge) accountBadge.hidden = !state.isAccountDirty;
  }

  function askConfirmation(title, message, confirmLabel, confirmVariant, onConfirm) {
    const titleEl = document.getElementById("confirmDeleteTitle");
    const msgEl = document.getElementById("confirmDeleteMessage");
    const btnEl = document.getElementById("confirmDeleteBtn");
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (btnEl) {
      btnEl.textContent = confirmLabel || "Confirm";
      btnEl.className = "btn " + (confirmVariant === "primary" ? "btn-primary" : "btn-danger");
    }
    state.pendingConfirmAction = onConfirm;
    openModal("confirmDeleteModal");
  }

  function confirmLeaveIfDirty(onProceed) {
    if (!hasUnsavedChanges()) {
      onProceed();
      return;
    }
    askConfirmation(
      "Unsaved Changes",
      "You have unsaved changes in the active editor. Discard your edits and continue?",
      "Discard & Continue",
      "danger",
      function () {
        clearDirtyFlags();
        onProceed();
      }
    );
  }

  /* =========================================
     AUTH & SESSION FLOW
     ========================================= */
  function showAuthError(msg) {
    const box = document.getElementById("authErrorBox");
    if (!box) return;
    box.textContent = msg;
    box.hidden = !msg;
  }

  function updateAuthUI() {
    const authView = document.getElementById("adminAuthView");
    const dashView = document.getElementById("adminDashboardView");
    const signOutBtn = document.getElementById("adminSignOutBtn");
    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const demoBadge = document.getElementById("demoModeBadge");
    const demoAuthActions = document.getElementById("demoAuthActions");
    const demoResetDashBtn = document.getElementById("demoResetDashBtn");
    const settingsMockCard = document.getElementById("settingsMockCard");

    const repo = getRepository();
    const isMock = Boolean(USE_MOCK_DATA && repo && repo.isMock);
    const isLoggedIn = Boolean(state.session);

    if (demoBadge) demoBadge.hidden = !isMock;
    if (demoAuthActions) demoAuthActions.hidden = !isMock;
    if (demoResetDashBtn) demoResetDashBtn.hidden = !isMock;
    if (settingsMockCard) settingsMockCard.hidden = !isMock;

    if (authView) authView.hidden = isLoggedIn;
    if (dashView) dashView.hidden = !isLoggedIn;
    if (signOutBtn) signOutBtn.hidden = !isLoggedIn;
    if (openSidebarBtn) openSidebarBtn.hidden = !isLoggedIn;

    const emailText = state.session && state.session.email ? state.session.email : "-";
    const modeText = isMock ? "Local Mock Data (USE_MOCK_DATA = true)" : "Live Backend Repository";

    const sbEmail = document.getElementById("sidebarSessionEmail");
    const sbMode = document.getElementById("sidebarSessionMode");
    const stEmail = document.getElementById("settingsSessionEmail");
    const stMode = document.getElementById("settingsRepoMode");

    if (sbEmail) sbEmail.textContent = emailText;
    if (sbMode) sbMode.textContent = isMock ? "Mock Testing Mode" : "Live Backend";
    if (stEmail) stEmail.textContent = emailText;
    if (stMode) stMode.textContent = modeText;
  }

  async function refreshDashboardData() {
    const repo = getRepository();
    const getAcc = typeof repo.getAccounts === "function" ? repo.getAccounts() : Promise.resolve([]);
    const results = await Promise.all([repo.getShops(), repo.getApprovals(), getAcc]);

    state.shops = Array.isArray(results[0]) ? results[0] : [];
    const rawApprovals = Array.isArray(results[1]) ? results[1] : [];
    state.approvals = rawApprovals.filter(function (item) {
      return item && (item.type === "new_user" || item.type === "new_account");
    });
    state.accounts = Array.isArray(results[2]) ? results[2] : [];

    renderStatsAndOverview();
    renderShopsList();
    renderAccountsList();
    renderApprovalsList();

    if (state.editingShopId) {
      const activeShop = state.shops.find(function (s) { return s.id === state.editingShopId; });
      if (activeShop) {
        renderRestaurantMenuSection(activeShop.id);
      } else {
        closeRestaurantDetail(true);
      }
    }

    if (state.editingAccountId) {
      const activeAcc = state.accounts.find(function (a) { return a.id === state.editingAccountId; });
      if (activeAcc) {
        const subModal = document.getElementById("subscriptionModal");
        if (subModal && !subModal.hidden) {
          openSubscriptionEditor(activeAcc.id);
        }
      } else {
        closeSubscriptionEditor();
      }
    }
  }

  async function handleSignInSuccess(session) {
    state.session = session;
    clearDirtyFlags();
    showAuthError("");
    const pwInput = document.getElementById("adminPasswordInput");
    if (pwInput) pwInput.value = "";
    updateAuthUI();
    switchAdminView("overview");
    await refreshDashboardData();
  }

  /* =========================================
     VIEW 1: OVERVIEW & ANALYTICS
     ========================================= */
  function isShopApproved(status) {
    return status === "approved" || status === "published";
  }

  function formatStatusLabel(status) {
    if (status === "approved") return "Approved";
    if (status === "published") return "Published";
    if (status === "pending") return "Pending";
    if (status === "pending_payment") return "Pending Payment";
    if (status === "active") return "Active";
    if (status === "expired") return "Expired";
    if (status === "suspended") return "Suspended";
    if (status === "none") return "None";
    return "Hidden";
  }

  function formatClaimLabel(claimStatus) {
    return claimStatus === "claimed" ? "Claimed" : "Unclaimed";
  }

  function getStatusBadgeClass(status) {
    if (isShopApproved(status) || status === "active") return "is-published";
    if (status === "pending") return "is-pending";
    if (status === "suspended") return "is-suspended";
    return "is-hidden";
  }

  function renderStatsAndOverview() {
    const totalShops = state.shops.length;
    const publishedShops = state.shops.filter(function (s) { return isShopApproved(s.status); }).length;
    const pendingApprovals = state.approvals.length;
    const totalDishes = state.shops.reduce(function (sum, s) {
      return sum + (Array.isArray(s.menu) ? s.menu.length : 0);
    }, 0);

    const elTotal = document.getElementById("statTotalShops");
    const elPub = document.getElementById("statPublishedShops");
    const elPend = document.getElementById("statPendingApprovals");
    const elDishes = document.getElementById("statTotalDishes");
    const navShops = document.getElementById("navRestaurantsCount");
    const navAccounts = document.getElementById("navAccountsCount");
    const navApprovals = document.getElementById("pendingTabCount");

    if (elTotal) elTotal.textContent = String(totalShops);
    if (elPub) elPub.textContent = String(publishedShops);
    if (elPend) elPend.textContent = String(pendingApprovals);
    if (elDishes) elDishes.textContent = String(totalDishes);
    if (navShops) navShops.textContent = String(totalShops);
    if (navAccounts) navAccounts.textContent = String(state.accounts.length);
    if (navApprovals) navApprovals.textContent = String(pendingApprovals);

    const topEl = document.getElementById("overviewTopShops");
    if (topEl) {
      const sorted = state.shops.slice().sort(function (a, b) {
        const viewDiff = (b.viewCount || 0) - (a.viewCount || 0);
        if (viewDiff !== 0) return viewDiff;
        return (b.menu ? b.menu.length : 0) - (a.menu ? a.menu.length : 0);
      }).slice(0, 5);

      if (sorted.length === 0) {
        topEl.innerHTML = "<p class='panel-desc'>No restaurants in directory yet.</p>";
      } else {
        topEl.innerHTML = sorted.map(function (shop) {
          const views = Number(shop.viewCount || 0);
          const dishesCount = Array.isArray(shop.menu) ? shop.menu.length : 0;
          const statText = views > 0 ? views.toLocaleString() + " views" : dishesCount + " dishes";
          return (
            "<button type='button' class='overview-item-row overview-item-btn' data-open-shop-id='" + escapeHtml(shop.id) + "'>" +
              "<div class='overview-item-main'>" +
                "<span class='overview-item-title'>" + escapeHtml(shop.name) + "</span>" +
                "<span class='overview-item-sub'>" + (shop.indexNumber ? escapeHtml(shop.indexNumber) + " • " : "") + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + " • " + formatStatusLabel(shop.status) + " (" + dishesCount + " dishes)</span>" +
              "</div>" +
              "<span class='overview-item-stat'>" + escapeHtml(statText) + "</span>" +
            "</button>"
          );
        }).join("");
      }
    }

    const districtEl = document.getElementById("overviewDistrictStats");
    if (districtEl) {
      const counts = {};
      state.shops.forEach(function (s) {
        const d = s.district || "Other";
        counts[d] = (counts[d] || 0) + 1;
      });
      const entries = Object.keys(counts).map(function (d) {
        return { district: d, count: counts[d] };
      }).sort(function (a, b) {
        return b.count - a.count || a.district.localeCompare(b.district);
      }).slice(0, 5);

      if (entries.length === 0) {
        districtEl.innerHTML = "<p class='panel-desc'>No district coverage data yet.</p>";
      } else {
        const maxCount = entries[0].count || 1;
        districtEl.innerHTML = entries.map(function (item) {
          const pct = Math.max(12, Math.round((item.count / maxCount) * 100));
          return (
            "<div class='district-bar-row'>" +
              "<div class='district-bar-head'>" +
                "<span>" + escapeHtml(item.district) + "</span>" +
                "<span>" + item.count + " spot" + (item.count === 1 ? "" : "s") + "</span>" +
              "</div>" +
              "<div class='district-bar-track'>" +
                "<div class='district-bar-fill' style='width:" + pct + "%'></div>" +
              "</div>" +
            "</div>"
          );
        }).join("");
      }
    }
  }

  /* =========================================
     VIEW 2: RESTAURANTS + UNIFIED MENU EDITOR
     ========================================= */
  function getFilteredShops() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.shops.filter(function (shop) {
      if (state.districtFilter !== "all" && shop.district !== state.districtFilter) return false;
      if (state.statusFilter !== "all") {
        if (state.statusFilter === "approved" && !isShopApproved(shop.status)) return false;
        if (state.statusFilter !== "approved" && shop.status !== state.statusFilter) return false;
      }
      if (state.claimFilter !== "all" && (shop.claimStatus || "unclaimed") !== state.claimFilter) return false;
      if (!q) return true;

      const shopText = [shop.indexNumber, shop.name, shop.town, shop.district, shop.address].join(" ").toLowerCase();
      if (shopText.indexOf(q) !== -1) return true;

      return (shop.menu || []).some(function (dish) {
        return (
          String(dish.name || "").toLowerCase().indexOf(q) !== -1 ||
          String(dish.category || "").toLowerCase().indexOf(q) !== -1
        );
      });
    });
  }

  function renderShopsList() {
    const listEl = document.getElementById("adminShopsList");
    const emptyEl = document.getElementById("adminShopsEmpty");
    const metaEl = document.getElementById("adminResultsMeta");
    if (!listEl || !emptyEl) return;

    const isListView = state.restaurantsView === "list";
    listEl.classList.toggle("is-list-view", isListView);
    listEl.classList.toggle("is-grid-view", !isListView);

    const filtered = getFilteredShops();

    if (metaEl) {
      metaEl.textContent =
        "Showing " + filtered.length + " of " + state.shops.length + " restaurant" + (state.shops.length === 1 ? "" : "s") + " — tap any card to edit details & menu.";
    }

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      const emptyH2 = emptyEl.querySelector("h2");
      const emptyP = emptyEl.querySelector("p");
      const resetBtn = document.getElementById("adminResetFiltersBtn");
      const isDefaultPending = state.statusFilter === "pending" && !state.searchQuery.trim() && state.districtFilter === "all";
      if (emptyH2) emptyH2.textContent = isDefaultPending ? "No pending restaurants right now" : "No matching restaurants found";
      if (emptyP) emptyP.textContent = isDefaultPending ? "All restaurant submissions have been reviewed." : "Try clearing your search or switching district and status filters.";
      if (resetBtn) resetBtn.textContent = isDefaultPending ? "View All" : "Reset Filters";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = filtered.map(function (shop) {
      const dishCount = Array.isArray(shop.menu) ? shop.menu.length : 0;
      const subInfo = state.accounts.find(function (a) {
        return String(a.linkedShopId || a.id) === String(shop.id);
      });
      const subStatus = subInfo && subInfo.packageStatus ? String(subInfo.packageStatus).toLowerCase() : "none";
      const subPlan = subInfo && subInfo.packageId ? String(subInfo.packageId).toLowerCase() : "none";

      let planPillHtml = "<span class='plan-badge is-rose'>Not Set</span>";
      if (subStatus === "active" && (subPlan === "basic" || subPlan === "standard" || subPlan === "pro")) {
        const planLabel = subPlan.charAt(0).toUpperCase() + subPlan.slice(1);
        planPillHtml = "<span class='plan-badge is-" + subPlan + "'>" + escapeHtml(planLabel) + "</span>";
      } else if (subStatus === "expired") {
        planPillHtml = "<span class='plan-badge is-rose'>Expired</span>";
      } else if (subStatus === "pending_payment") {
        planPillHtml = "<span class='status-badge is-pending'>Pending</span>";
      }

      const statusClass = getStatusBadgeClass(shop.status);
      const claimStatus = shop.claimStatus === "claimed" ? "claimed" : "unclaimed";
      const claimClass = claimStatus === "claimed" ? "is-claimed" : "is-unclaimed";

      return (
        "<article class='admin-shop-card is-clickable' data-open-shop='" + escapeHtml(shop.id) + "' tabindex='0'>" +
          "<div class='admin-shop-top'>" +
            "<img class='admin-shop-thumb' src='" + escapeHtml(shop.image || "") + "' alt='" + escapeHtml(shop.name) + "' loading='lazy' data-svg-title='" + escapeHtml(shop.name) + "' />" +
            "<div class='admin-shop-info'>" +
              "<div class='admin-shop-title-row'>" +
                "<h3 class='admin-shop-name'>" + escapeHtml(shop.name) + "</h3>" +
                (shop.indexNumber ? "<span class='index-badge' title='Permanent Index Number'>" + escapeHtml(shop.indexNumber) + "</span>" : "") +
              "</div>" +
              "<p class='admin-shop-meta'>" + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + (shop.phone ? " • " + escapeHtml(shop.phone) : "") + "</p>" +
              "<div class='admin-shop-badges'>" +
                "<span class='meta-pill'>" + dishCount + " dish" + (dishCount === 1 ? "" : "es") + "</span>" +
              "</div>" +
            "</div>" +
            "<div class='shop-card-pills-col'>" +
              planPillHtml +
              "<span class='status-badge " + statusClass + "'>" + formatStatusLabel(shop.status) + "</span>" +
              "<span class='claim-badge " + claimClass + "'>" + formatClaimLabel(claimStatus) + "</span>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    bindImageFallbacks(listEl);
  }

  function closeDishFormModal() {
    const err = document.getElementById("dishFormError");
    if (err) err.hidden = true;
    state.isDishDirty = false;
    syncDirtyIndicators();
    closeModal("dishFormModal");
  }

  function setDishPricingMode(mode, markDirty) {
    const activeMode = mode === "single" ? "single" : "portions";
    const modeInput = document.getElementById("dishPricingModeInput");
    const singleGroup = document.getElementById("dishSinglePriceGroup");
    const portionsGroup = document.getElementById("dishPortionsGroup");
    const errEl = document.getElementById("dishFormError");

    if (modeInput) modeInput.value = activeMode;
    if (singleGroup) singleGroup.hidden = activeMode !== "single";
    if (portionsGroup) portionsGroup.hidden = activeMode !== "portions";
    if (errEl) errEl.hidden = true;

    document.querySelectorAll("#dishPricingModeToggle .pricing-mode-btn").forEach(function (btn) {
      const isSelected = btn.getAttribute("data-pricing-mode") === activeMode;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (markDirty) {
      state.isDishDirty = true;
      syncDirtyIndicators();
    }
  }

  function resolveDishPricing(dish) {
    if (!dish) {
      return {
        mode: "portions",
        singlePrice: "",
        portions: [
          { label: "Normal", price: "" },
          { label: "Full", price: "" }
        ]
      };
    }

    const mode = dish.pricing_mode || dish.pricingMode;
    const savedPortions = normalizeDishPortions(dish.portions);

    if (mode === "single") {
      const singleVal = dish.price !== null && dish.price !== undefined ? dish.price : dish.normalPrice;
      return {
        mode: "single",
        singlePrice: singleVal !== null && singleVal !== undefined ? String(singleVal) : "",
        portions: [
          { label: "", price: "" },
          { label: "", price: "" }
        ]
      };
    }

    if (mode === "portions" || savedPortions.length > 0) {
      const p1 = savedPortions[0];
      const p2 = savedPortions[1];
      return {
        mode: "portions",
        singlePrice: "",
        portions: [
          { label: p1 ? p1.label : "", price: p1 ? String(p1.price) : "" },
          { label: p2 ? p2.label : "", price: p2 ? String(p2.price) : "" }
        ]
      };
    }

    const singleFallback = dish.price !== null && dish.price !== undefined ? String(dish.price) : "";
    return {
      mode: "single",
      singlePrice: singleFallback,
      portions: [
        { label: "", price: "" },
        { label: "", price: "" }
      ]
    };
  }

  function renderDishPricePillsHtml(dish) {
    const mode = dish.pricing_mode || dish.pricingMode;
    const portions = normalizeDishPortions(dish.portions);

    if (mode === "portions" && portions.length > 0) {
      return portions.map(function (p) {
        return "<span class='price-pill'>" + escapeHtml(p.label) + ": <strong>" + formatLKR(p.price) + "</strong></span>";
      }).join("");
    }

    if (dish.price !== null && dish.price !== undefined && dish.price !== "") {
      return "<span class='price-pill'>Price: <strong>" + formatLKR(dish.price) + "</strong></span>";
    }

    return "<span class='price-pill'>Price: <strong>-</strong></span>";
  }

  function openDishFormModal(shopId, dishId) {
    const heading = document.getElementById("dishFormModalTitle");
    const errEl = document.getElementById("dishFormError");
    const shopIdInput = document.getElementById("dishFormShopId");
    const dishIdInput = document.getElementById("dishFormId");
    const nameInput = document.getElementById("dishNameInput");
    const catInput = document.getElementById("dishCategoryInput");
    const singlePriceInput = document.getElementById("dishSinglePriceInput");
    const p1LabelInput = document.getElementById("dishPortion1LabelInput");
    const p2LabelInput = document.getElementById("dishPortion2LabelInput");
    const normalInput = document.getElementById("dishNormalPriceInput");
    const fullInput = document.getElementById("dishFullPriceInput");
    const imageInput = document.getElementById("dishImageInput");
    const descInput = document.getElementById("dishDescInput");

    const shop = state.shops.find(function (s) { return s.id === shopId; });
    const dish = shop && dishId ? (shop.menu || []).find(function (d) { return d.id === dishId; }) : null;
    const pricing = resolveDishPricing(dish);

    if (errEl) errEl.hidden = true;
    if (heading) heading.textContent = dish ? "Edit Dish" : "Add Dish";
    if (shopIdInput) shopIdInput.value = shopId;
    if (dishIdInput) dishIdInput.value = dish ? dish.id : "";
    if (nameInput) nameInput.value = dish ? (dish.name || "") : "";
    if (catInput) catInput.value = dish ? (dish.category || "Rice & Curry") : "Rice & Curry";
    if (singlePriceInput) singlePriceInput.value = pricing.singlePrice;
    if (p1LabelInput) p1LabelInput.value = pricing.portions[0].label;
    if (p2LabelInput) p2LabelInput.value = pricing.portions[1].label;
    if (normalInput) normalInput.value = pricing.portions[0].price;
    if (fullInput) fullInput.value = pricing.portions[1].price;
    if (imageInput) imageInput.value = dish ? (dish.image_url || dish.image || "") : "";
    if (descInput) descInput.value = dish ? (dish.description || "") : "";

    setDishPricingMode(pricing.mode, false);

    state.isDishDirty = false;
    syncDirtyIndicators();
    openModal("dishFormModal");
    if (nameInput) nameInput.focus();
  }

  function getRestaurantSlotStatus(shopId) {
    const shop = shopId ? state.shops.find(function (s) { return s.id === shopId; }) : null;
    const currentCount = shop && Array.isArray(shop.menu) ? shop.menu.length : 0;
    const acc = state.accounts.find(function (a) {
      return String(a.linkedShopId || a.id) === String(shopId);
    });

    const isActiveStatus = Boolean(acc && acc.packageStatus === "active");
    const isNotExpired = Boolean(
      !acc ||
      acc.isLifetime ||
      !acc.packageExpiresAt ||
      new Date(acc.packageExpiresAt).getTime() > Date.now()
    );
    const hasActivePlan = isActiveStatus && isNotExpired;

    if (!hasActivePlan) {
      return {
        hasActivePlan: false,
        currentCount: currentCount,
        limit: 0,
        isAtLimit: true,
        badgeText: currentCount + " / 0 slots used (No active plan)",
        badgeClass: "slot-usage-badge is-full",
        disabledTitle: "No active subscription plan for this restaurant"
      };
    }

    const planCode = String(acc.packageId || "").toLowerCase();
    let limit = acc.dishLimit !== null && acc.dishLimit !== undefined && !Number.isNaN(Number(acc.dishLimit))
      ? Number(acc.dishLimit)
      : (planCode === "pro" ? 30 : (planCode === "standard" ? 20 : (planCode === "basic" ? 10 : null)));

    if (limit === null) {
      return {
        hasActivePlan: true,
        currentCount: currentCount,
        limit: null,
        isAtLimit: false,
        badgeText: currentCount + (currentCount === 1 ? " dish" : " dishes") + " (Unlimited)",
        badgeClass: "slot-usage-badge is-ok",
        disabledTitle: ""
      };
    }

    const remaining = limit - currentCount;
    if (currentCount > limit) {
      return {
        hasActivePlan: true,
        currentCount: currentCount,
        limit: limit,
        isAtLimit: true,
        badgeText: currentCount + " / " + limit + " slots used • Limit reached",
        badgeClass: "slot-usage-badge is-full",
        disabledTitle: "Dish slot limit reached for this plan"
      };
    }
    if (currentCount === limit) {
      return {
        hasActivePlan: true,
        currentCount: currentCount,
        limit: limit,
        isAtLimit: true,
        badgeText: currentCount + " / " + limit + " slots used (Full)",
        badgeClass: "slot-usage-badge is-full",
        disabledTitle: "Dish slot limit reached for this plan"
      };
    }

    return {
      hasActivePlan: true,
      currentCount: currentCount,
      limit: limit,
      isAtLimit: false,
      badgeText: currentCount + " / " + limit + " slots used (" + remaining + " left)",
      badgeClass: remaining <= 2 ? "slot-usage-badge is-warn" : "slot-usage-badge is-ok",
      disabledTitle: ""
    };
  }

  function renderRestaurantMenuSection(shopId) {
    const shop = shopId ? state.shops.find(function (s) { return s.id === shopId; }) : null;
    const menuMetaEl = document.getElementById("shopMenuMeta");
    const slotBadgeEl = document.getElementById("shopDishSlotBadge");
    const saveHintEl = document.getElementById("shopMenuSaveHint");
    const addDishBtn = document.getElementById("openAddDishFormBtn");
    const listEl = document.getElementById("dishManagerList");
    const emptyEl = document.getElementById("dishManagerEmpty");
    if (!listEl || !emptyEl) return;

    if (!shop) {
      if (menuMetaEl) menuMetaEl.textContent = "0 dishes";
      if (slotBadgeEl) slotBadgeEl.hidden = true;
      if (saveHintEl) saveHintEl.hidden = false;
      if (addDishBtn) addDishBtn.disabled = true;
      listEl.innerHTML = "";
      emptyEl.hidden = true;
      return;
    }

    if (saveHintEl) saveHintEl.hidden = true;

    const slotStatus = getRestaurantSlotStatus(shop.id);
    if (slotBadgeEl) {
      slotBadgeEl.hidden = false;
      slotBadgeEl.textContent = slotStatus.badgeText;
      slotBadgeEl.className = slotStatus.badgeClass;
    }
    if (addDishBtn) {
      addDishBtn.disabled = slotStatus.isAtLimit;
      addDishBtn.title = slotStatus.isAtLimit ? slotStatus.disabledTitle : "Add a new dish";
    }

    const menu = shop.menu || [];
    if (menuMetaEl) {
      menuMetaEl.textContent = menu.length + " dish" + (menu.length === 1 ? "" : "es") + " on menu";
    }

    if (menu.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = menu.map(function (dish) {
      return (
        "<article class='dish-row-card' data-dish-id='" + escapeHtml(dish.id) + "'>" +
          "<div class='dish-row-top'>" +
            "<img class='dish-row-thumb' src='" + escapeHtml(dish.image_url || dish.image || "") + "' alt='" + escapeHtml(dish.name) + "' loading='lazy' data-svg-title='" + escapeHtml(dish.name) + "' />" +
            "<div class='dish-row-info'>" +
              "<div class='dish-row-title-row'>" +
                "<h4 class='dish-row-name'>" + escapeHtml(dish.name) + "</h4>" +
                "<span class='dish-row-cat'>" + escapeHtml(dish.category || "Dish") + "</span>" +
              "</div>" +
              (dish.description ? "<p class='dish-row-desc'>" + escapeHtml(dish.description) + "</p>" : "") +
              "<div class='dish-row-prices'>" +
                renderDishPricePillsHtml(dish) +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class='dish-row-actions'>" +
            "<button type='button' class='btn btn-outline btn-xs' data-dish-action='edit' data-shop-id='" + escapeHtml(shop.id) + "' data-dish-id='" + escapeHtml(dish.id) + "'>Edit</button>" +
            "<button type='button' class='btn btn-secondary btn-xs' data-dish-action='duplicate' data-shop-id='" + escapeHtml(shop.id) + "' data-dish-id='" + escapeHtml(dish.id) + "'>Duplicate</button>" +
            "<button type='button' class='btn btn-danger-outline btn-xs' data-dish-action='delete' data-shop-id='" + escapeHtml(shop.id) + "' data-dish-id='" + escapeHtml(dish.id) + "'>Delete</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    bindImageFallbacks(listEl);
  }

  function updateShopDescriptionCounter() {
    const descEl = document.getElementById("shopDescriptionInput");
    const counterEl = document.getElementById("shopDescriptionCounter");
    if (!descEl || !counterEl) return;
    const len = String(descEl.value || "").length;
    counterEl.textContent = len + " / 300";
    counterEl.classList.toggle("is-near-limit", len >= 260 && len < 300);
    counterEl.classList.toggle("is-at-limit", len >= 300);
  }

  function openRestaurantDetailsEditor(shopId) {
    const shop = shopId ? state.shops.find(function (s) { return s.id === shopId; }) : null;
    if (!shop) return;

    const errEl = document.getElementById("shopFormError");
    const headingEl = document.getElementById("shopFormHeading");
    const idInput = document.getElementById("shopFormId");
    const nameInput = document.getElementById("shopNameInput");
    const districtInput = document.getElementById("shopDistrictInput");
    const townInput = document.getElementById("shopTownInput");
    const addressInput = document.getElementById("shopAddressInput");
    const phoneInput = document.getElementById("shopPhoneInput");
    const openingHoursInput = document.getElementById("shopOpeningHoursInput");
    const closingHoursInput = document.getElementById("shopClosingHoursInput");
    const openingPicker = document.getElementById("shopOpeningTimePicker");
    const closingPicker = document.getElementById("shopClosingTimePicker");
    const statusInput = document.getElementById("shopStatusInput");
    const claimStatusInput = document.getElementById("shopClaimStatusInput");
    const budgetInput = document.getElementById("shopBudgetInput");
    const ratingInput = document.getElementById("shopRatingInput");
    const mapsInput = document.getElementById("shopMapsUrlInput");
    const imageInput = document.getElementById("shopImageInput");
    const descriptionInput = document.getElementById("shopDescriptionInput");

    if (errEl) errEl.hidden = true;
    if (headingEl) headingEl.textContent = "Edit Restaurant Details — " + shop.name;

    const shopClaim = shop.claimStatus === "claimed" ? "claimed" : "unclaimed";
    const defaultDistrict = shop.district || "Badulla";
    const legacyHoursParts = !shop.openingHours && !shop.closingHours && shop.hours
      ? String(shop.hours).split(/\s*-\s*/)
      : [];
    const openVal = shop.openingHours || legacyHoursParts[0] || "";
    const closeVal = shop.closingHours || legacyHoursParts[1] || "";

    if (idInput) idInput.value = shop.id;
    if (nameInput) nameInput.value = shop.name || "";
    if (districtInput) {
      districtInput.value = defaultDistrict;
      updateTownDatalist(defaultDistrict);
    }
    if (townInput) townInput.value = shop.town || "";
    if (addressInput) addressInput.value = shop.address || "";
    if (phoneInput) phoneInput.value = shop.phone || "";
    if (openingHoursInput) openingHoursInput.value = openVal;
    if (closingHoursInput) closingHoursInput.value = closeVal;
    if (openingPicker) openingPicker.value = parseTime12To24(openVal);
    if (closingPicker) closingPicker.value = parseTime12To24(closeVal);
    if (statusInput) statusInput.value = isShopApproved(shop.status) ? "approved" : (shop.status || "pending");
    if (claimStatusInput) claimStatusInput.value = shopClaim;
    if (budgetInput) budgetInput.value = shop.budgetTier || "budget";
    if (ratingInput) ratingInput.value = shop.googleRating ? String(shop.googleRating) : "";
    if (mapsInput) mapsInput.value = shop.mapsUrl || "";
    if (imageInput) imageInput.value = shop.image || "";
    if (descriptionInput) descriptionInput.value = String(shop.description || "").slice(0, 300);
    updateShopDescriptionCounter();

    state.isShopDirty = false;
    syncDirtyIndicators();
    openModal("editRestaurantModal");
    if (nameInput) nameInput.focus();
  }

  function closeRestaurantDetailsEditor() {
    const errEl = document.getElementById("shopFormError");
    if (errEl) errEl.hidden = true;
    state.isShopDirty = false;
    syncDirtyIndicators();
    closeModal("editRestaurantModal");
  }

  function openRestaurantDetail(shopId) {
    const listStage = document.getElementById("restaurantsListStage");
    const detailStage = document.getElementById("restaurantDetailStage");
    const summaryCard = document.getElementById("shopSummaryCard");
    const summaryThumb = document.getElementById("shopSummaryThumb");
    const summaryMeta = document.getElementById("shopSummaryMeta");
    const summaryMapsLink = document.getElementById("shopSummaryMapsLink");
    const headingEl = document.getElementById("shopEditorHeading");
    const indexBadgeEl = document.getElementById("shopIndexBadge");
    const claimBadgeEl = document.getElementById("shopEditorClaimBadge");
    const statusBadgeEl = document.getElementById("shopEditorStatusBadge");
    const linkOwnerBtn = document.getElementById("shopEditorLinkOwnerBtn");
    const toggleStatusBtn = document.getElementById("shopEditorToggleStatusBtn");
    const addShopTopBtn = document.getElementById("openAddShopBtn");

    const shop = shopId ? state.shops.find(function (s) { return s.id === shopId; }) : null;
    if (!shop) return;

    state.editingShopId = shop.id;
    closeDishFormModal();
    closeRestaurantDetailsEditor();

    if (summaryCard) summaryCard.hidden = false;
    if (headingEl) headingEl.textContent = shop.name;
    if (indexBadgeEl) {
      const hasIdx = Boolean(shop.indexNumber);
      indexBadgeEl.hidden = !hasIdx;
      indexBadgeEl.textContent = hasIdx ? String(shop.indexNumber) : "";
    }
    const shopClaim = shop.claimStatus === "claimed" ? "claimed" : "unclaimed";
    if (claimBadgeEl) {
      claimBadgeEl.hidden = false;
      claimBadgeEl.textContent = formatClaimLabel(shopClaim);
      claimBadgeEl.className = "claim-badge " + (shopClaim === "claimed" ? "is-claimed" : "is-unclaimed");
    }
    if (statusBadgeEl) {
      statusBadgeEl.textContent = formatStatusLabel(shop.status);
      statusBadgeEl.className = "status-badge " + getStatusBadgeClass(shop.status);
    }
    if (addShopTopBtn) addShopTopBtn.hidden = true;

    if (linkOwnerBtn) {
      linkOwnerBtn.hidden = false;
      linkOwnerBtn.textContent = shopClaim === "claimed" ? "Reassign Owner" : "Link Owner";
    }
    if (toggleStatusBtn) {
      toggleStatusBtn.hidden = false;
      toggleStatusBtn.textContent = isShopApproved(shop.status)
        ? "Suspend"
        : (shop.status === "suspended" ? "Unsuspend" : "Approve");
    }

    if (summaryThumb) {
      summaryThumb.setAttribute("data-svg-title", shop.name);
      summaryThumb.src = shop.image || createSvgFallback(shop.name);
      bindImageFallbacks(summaryCard);
    }
    if (summaryMeta) {
      const parts = [shop.town + ", " + shop.district];
      const combinedHours = formatCombinedHours(shop.openingHours, shop.closingHours, shop.hours);
      if (combinedHours && combinedHours !== "Hours not set") parts.push(combinedHours);
      if (shop.phone) parts.push(shop.phone);
      summaryMeta.textContent = parts.join(" • ");
    }
    if (summaryMapsLink) {
      const safeMaps = isSafeHttpUrl(shop.mapsUrl) ? String(shop.mapsUrl).trim() : "";
      summaryMapsLink.hidden = !safeMaps;
      if (safeMaps) summaryMapsLink.href = safeMaps;
    }

    renderRestaurantMenuSection(shop.id);

    state.isShopDirty = false;
    state.isDishDirty = false;
    syncDirtyIndicators();

    if (listStage) listStage.hidden = true;
    if (detailStage) detailStage.hidden = false;
  }

  function closeRestaurantDetail(skipDirtyFlag) {
    state.editingShopId = null;
    if (!skipDirtyFlag) {
      state.isShopDirty = false;
      state.isDishDirty = false;
      syncDirtyIndicators();
    }
    closeDishFormModal();
    closeRestaurantDetailsEditor();
    const addShopTopBtn = document.getElementById("openAddShopBtn");
    if (addShopTopBtn) addShopTopBtn.hidden = false;
    const listStage = document.getElementById("restaurantsListStage");
    const detailStage = document.getElementById("restaurantDetailStage");
    if (detailStage) detailStage.hidden = true;
    if (listStage) listStage.hidden = false;
  }

  /* =========================================
     VIEW 3: RESTAURANT SUBSCRIPTIONS
     ========================================= */
  function getFilteredAccounts() {
    const q = state.accountSearchQuery.trim().toLowerCase();
    return state.accounts.filter(function (acc) {
      if (state.accountDistrictFilter !== "all" && acc.district !== state.accountDistrictFilter) return false;
      if (state.accountStatusFilter !== "all") {
        if (state.accountStatusFilter === "expired_none") {
          if (acc.packageStatus !== "expired" && acc.packageStatus !== "none") return false;
        } else if (acc.packageStatus !== state.accountStatusFilter) {
          return false;
        }
      }
      if (state.accountPlanFilter !== "all" && String(acc.packageId || "none").toLowerCase() !== state.accountPlanFilter) return false;
      if (!q) return true;

      const text = [acc.indexNumber, acc.hotelName, acc.town, acc.district, acc.packageId, acc.packageStatus].join(" ").toLowerCase();
      return text.indexOf(q) !== -1;
    });
  }

  function renderAccountsList() {
    const listEl = document.getElementById("adminAccountsList");
    const emptyEl = document.getElementById("adminAccountsEmpty");
    const metaEl = document.getElementById("accountResultsMeta");
    if (!listEl || !emptyEl) return;

    const filtered = getFilteredAccounts();

    if (metaEl) {
      metaEl.textContent =
        "Showing " + filtered.length + " of " + state.accounts.length + " restaurant" + (state.accounts.length === 1 ? "" : "s") + " — tap any card to manage its subscription.";
    }

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      const emptyH2 = emptyEl.querySelector("h2");
      const emptyP = emptyEl.querySelector("p");
      const resetBtn = document.getElementById("accountResetFiltersBtn");
      const isDefaultExpiredNone = state.accountStatusFilter === "expired_none" && !state.accountSearchQuery.trim() && state.accountDistrictFilter === "all" && state.accountPlanFilter === "all";
      if (emptyH2) emptyH2.textContent = isDefaultExpiredNone ? "All restaurants have active subscriptions" : "No matching restaurants found";
      if (emptyP) emptyP.textContent = isDefaultExpiredNone ? "No expired or unsubscribed restaurants need attention right now." : "Try clearing your search or switching district, status, and plan filters.";
      if (resetBtn) resetBtn.textContent = isDefaultExpiredNone ? "View All" : "Reset Filters";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = filtered.map(function (acc) {
      const subStatus = acc.packageStatus || "none";
      const statusClass =
        subStatus === "active" ? "is-published" :
        subStatus === "pending_payment" ? "is-pending" :
        subStatus === "expired" ? "is-suspended" : "is-hidden";
      const claimClass = acc.claimStatus === "claimed" ? "is-claimed" : "is-unclaimed";
      const expiryStr = (acc.isLifetime || (subStatus === "active" && !acc.packageExpiresAt))
        ? "Never Expires"
        : (acc.packageExpiresAt ? "Exp: " + String(acc.packageExpiresAt).slice(0, 10) : "No expiry");

      return (
        "<article class='admin-shop-card is-clickable' data-open-account='" + escapeHtml(acc.id) + "' tabindex='0'>" +
          "<div class='admin-shop-top'>" +
            "<img class='admin-shop-thumb' src='" + escapeHtml(acc.photo || "") + "' alt='" + escapeHtml(acc.hotelName) + "' loading='lazy' data-svg-title='" + escapeHtml(acc.hotelName) + "' />" +
            "<div class='admin-shop-info'>" +
              "<div class='admin-shop-title-row'>" +
                "<h3 class='admin-shop-name'>" + escapeHtml(acc.hotelName) + "</h3>" +
                (acc.indexNumber ? "<span class='index-badge' title='Permanent Index Number'>" + escapeHtml(acc.indexNumber) + "</span>" : "") +
                "<span class='claim-badge " + claimClass + "'>" + formatClaimLabel(acc.claimStatus) + "</span>" +
                "<span class='status-badge " + statusClass + "'>" + formatStatusLabel(subStatus) + "</span>" +
              "</div>" +
              "<p class='admin-shop-meta'>" + escapeHtml((acc.town ? acc.town + ", " : "") + acc.district) + "</p>" +
              "<div class='admin-shop-badges'>" +
                "<span class='" + ((acc.packageId === "basic" || acc.packageId === "standard" || acc.packageId === "pro") ? ("plan-badge is-" + acc.packageId) : "meta-pill") + "'>Plan: " + escapeHtml(acc.plan) + "</span>" +
                "<span class='meta-pill'>" + escapeHtml(expiryStr) + "</span>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    bindImageFallbacks(listEl);
  }

  function normalizeAccountPlan(rawPlan) {
    const val = String(rawPlan || "").trim().toLowerCase();
    if (val === "pro") return "Pro";
    if (val === "standard") return "Standard";
    return "Basic";
  }

  function openSubscriptionEditor(restaurantId) {
    const acc = state.accounts.find(function (a) { return a.id === restaurantId; });
    if (!acc) return;

    state.editingAccountId = acc.id;
    const titleEl = document.getElementById("subscriptionModalTitle");
    const locationMetaEl = document.getElementById("subscriptionLocationMeta");
    const indexBadgeEl = document.getElementById("subscriptionIndexBadge");
    const claimBadgeEl = document.getElementById("subscriptionClaimBadge");
    const statusBadgeEl = document.getElementById("subscriptionStatusBadge");
    const pkgMetaEl = document.getElementById("subscriptionPkgMeta");
    const pkgSelectEl = document.getElementById("subscriptionPkgSelect");
    const cycleSelectEl = document.getElementById("subscriptionBillingCycleSelect");
    const expireBtn = document.getElementById("subscriptionExpireBtn");

    if (titleEl) titleEl.textContent = acc.hotelName + " — Subscription";
    if (locationMetaEl) {
      locationMetaEl.textContent = (acc.town ? acc.town + ", " : "") + acc.district;
    }
    if (indexBadgeEl) {
      const hasIdx = Boolean(acc.indexNumber);
      indexBadgeEl.hidden = !hasIdx;
      indexBadgeEl.textContent = hasIdx ? String(acc.indexNumber) : "";
    }
    if (claimBadgeEl) {
      claimBadgeEl.textContent = formatClaimLabel(acc.claimStatus);
      claimBadgeEl.className = "claim-badge " + (acc.claimStatus === "claimed" ? "is-claimed" : "is-unclaimed");
    }

    const subStatus = acc.packageStatus || "none";
    const badgeCls =
      subStatus === "active" ? "is-published" :
      subStatus === "pending_payment" ? "is-pending" :
      subStatus === "expired" ? "is-suspended" : "is-hidden";

    if (statusBadgeEl) {
      statusBadgeEl.textContent = formatStatusLabel(subStatus);
      statusBadgeEl.className = "status-badge " + badgeCls;
    }

    const expStr = (acc.isLifetime || (subStatus === "active" && !acc.packageExpiresAt))
      ? " • Never Expires"
      : (acc.packageExpiresAt ? " • Expires: " + String(acc.packageExpiresAt).slice(0, 10) : "");
    if (pkgMetaEl) {
      pkgMetaEl.textContent = "Current plan: " + acc.plan + (acc.packageId !== "none" ? " (" + acc.billingCycle + ")" : "") + expStr;
    }
    if (pkgSelectEl) {
      pkgSelectEl.value = acc.packageId && acc.packageId !== "none" ? acc.packageId : "basic";
    }
    const allowedCycles = ["monthly", "yearly", "custom", "lifetime"];
    const resolvedCycle = acc.isLifetime
      ? "lifetime"
      : (allowedCycles.indexOf(acc.billingCycle) !== -1 ? acc.billingCycle : "monthly");
    if (cycleSelectEl) {
      cycleSelectEl.value = resolvedCycle;
    }
    const daysInputEl = document.getElementById("subscriptionDurationDaysInput");
    if (daysInputEl) {
      daysInputEl.value = acc.durationDays && acc.durationDays > 0
        ? String(acc.durationDays)
        : (resolvedCycle === "yearly" ? "365" : (resolvedCycle === "custom" ? "60" : "30"));
    }
    if (expireBtn) {
      expireBtn.hidden = subStatus !== "active";
    }

    syncSubscriptionCycleUI();
    openModal("subscriptionModal");
  }

  function syncSubscriptionCycleUI() {
    const cycleEl = document.getElementById("subscriptionBillingCycleSelect");
    const customGroup = document.getElementById("subscriptionCustomDaysGroup");
    const daysInput = document.getElementById("subscriptionDurationDaysInput");
    const previewVal = document.getElementById("subscriptionExpiryPreviewValue");
    if (!cycleEl || !previewVal) return;

    const cycle = cycleEl.value;
    if (customGroup) customGroup.hidden = cycle !== "custom";

    if (cycle === "lifetime") {
      previewVal.innerHTML = "<span class='status-badge is-published'>Never Expires</span>";
      return;
    }

    let days = 30;
    if (cycle === "yearly") {
      days = 365;
    } else if (cycle === "custom") {
      const parsed = parseInt((daysInput || {}).value || "", 10);
      if (!Number.isInteger(parsed) || parsed < 1) {
        previewVal.textContent = "Enter valid days (1+)";
        return;
      }
      days = parsed;
    }

    const targetDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    previewVal.textContent = targetDate + " (" + days + " days)";
  }

  function openSubscriptionModalForRestaurant(restaurantInfo, options) {
    const rid = restaurantInfo && restaurantInfo.id ? String(restaurantInfo.id) : "";
    if (!rid) return;

    const fromHotelSave = Boolean(options && options.fromHotelSave);
    const handoffBadge = document.getElementById("subscriptionHandoffBadge");
    const skipBtn = document.getElementById("subscriptionSkipBtn");
    if (handoffBadge) handoffBadge.hidden = !fromHotelSave;
    if (skipBtn) skipBtn.hidden = !fromHotelSave;

    let acc = state.accounts.find(function (a) {
      return String(a.linkedShopId || a.id) === rid;
    });

    if (!acc) {
      const shop = state.shops.find(function (s) { return String(s.id) === rid; });
      acc = {
        id: rid,
        linkedShopId: rid,
        ownerId: shop && shop.ownerId ? String(shop.ownerId) : null,
        indexNumber: (restaurantInfo && restaurantInfo.index_number) || (shop && shop.indexNumber) || "",
        hotelName: (restaurantInfo && restaurantInfo.name) || (shop && shop.name) || "Restaurant",
        district: (shop && shop.district) || "",
        town: (shop && shop.town) || "",
        claimStatus: (shop && shop.claimStatus) || "unclaimed",
        plan: "None",
        packageId: "none",
        billingCycle: "monthly",
        durationDays: 30,
        isLifetime: false,
        packageRowId: "",
        packageStatus: "none",
        packageExpiresAt: ""
      };
      state.accounts.push(acc);
    }

    openSubscriptionEditor(acc.id);
  }

  function closeSubscriptionEditor() {
    state.editingAccountId = null;
    const handoffBadge = document.getElementById("subscriptionHandoffBadge");
    const skipBtn = document.getElementById("subscriptionSkipBtn");
    if (handoffBadge) handoffBadge.hidden = true;
    if (skipBtn) skipBtn.hidden = true;
    closeModal("subscriptionModal");
  }

  function closeAccountDetail() {
    closeSubscriptionEditor();
  }

  /* =========================================
     VIEW 4: NEW USER APPROVALS & DETAIL MODAL
     ========================================= */
  function buildApprovalDiffRows(item) {
    const payload = item.payload || {};
    const applicant = payload.account || {};
    const existingAcc = state.accounts.find(function (a) {
      return (
        (item.accountId && a.id === item.accountId) ||
        (applicant.email && a.email && a.email.toLowerCase() === applicant.email.toLowerCase())
      );
    });
    const rows = [];

    rows.push({
      label: "Index Number",
      before: existingAcc && existingAcc.indexNumber ? existingAcc.indexNumber : "Not assigned yet",
      after: existingAcc && existingAcc.indexNumber ? existingAcc.indexNumber + " (Permanent)" : "Auto-assigned YYNNNN on approval"
    });
    rows.push({
      label: "Account Status",
      before: existingAcc ? formatStatusLabel(existingAcc.status) : "Unregistered / Pending Verification",
      after: "Active Partner Account"
    });
    rows.push({
      label: "Hotel / Shop Name",
      before: existingAcc ? existingAcc.hotelName : "-",
      after: applicant.hotelName || item.shopName || "-"
    });
    rows.push({
      label: "Owner & Email",
      before: existingAcc ? ((existingAcc.ownerName || "-") + " • " + (existingAcc.email || "-")) : "-",
      after: (applicant.ownerName || item.ownerName || "Applicant") + " • " + (applicant.email || item.ownerEmail || "-")
    });
    rows.push({
      label: "Phone / WhatsApp",
      before: existingAcc ? (existingAcc.phone || "-") : "-",
      after: applicant.phone || item.phone || "-"
    });
    rows.push({
      label: "District & Town",
      before: existingAcc ? ((existingAcc.town || "-") + ", " + (existingAcc.district || "-")) : "-",
      after: (applicant.town || item.town || "-") + ", " + (applicant.district || item.district || "-")
    });
    rows.push({
      label: "Selected Plan",
      before: existingAcc ? normalizeAccountPlan(existingAcc.plan) : "None",
      after: normalizeAccountPlan(applicant.plan || item.plan)
    });
    rows.push({
      label: "Google Maps / Profile Link",
      before: existingAcc ? (existingAcc.googleUrl || "-") : "-",
      after: applicant.googleUrl || item.googleUrl || "Not provided"
    });

    return rows;
  }

  function renderApprovalsList() {
    const listEl = document.getElementById("adminApprovalsList");
    const emptyEl = document.getElementById("adminApprovalsEmpty");
    const metaEl = document.getElementById("approvalsMeta");
    if (!listEl || !emptyEl) return;

    if (metaEl) {
      metaEl.textContent =
        state.approvals.length === 0
          ? "No pending new user approvals."
          : state.approvals.length + " pending new user" + (state.approvals.length === 1 ? "" : "s") + " — click any item to inspect details.";
    }

    if (state.approvals.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = state.approvals.map(function (item) {
      const applicant = (item.payload && item.payload.account) || {};
      const planLabel = normalizeAccountPlan(applicant.plan || item.plan);
      const displayName = applicant.hotelName || item.shopName || "New Partner";
      const displayOwner = applicant.ownerName || item.ownerName || "Applicant";
      const displayEmail = applicant.email || item.ownerEmail || "-";

      return (
        "<article class='approval-card is-clickable' data-open-approval='" + escapeHtml(item.id) + "' tabindex='0'>" +
          "<div class='approval-header'>" +
            "<span class='approval-type-badge'>New User</span>" +
            "<span class='approval-time'>" + escapeHtml(item.submittedAt || "Just now") + "</span>" +
          "</div>" +
          "<div>" +
            "<h3 class='approval-title'>" + escapeHtml(displayName) + "</h3>" +
            "<p class='approval-meta'>" + escapeHtml(displayOwner) + " (" + escapeHtml(displayEmail) + ") • " + escapeHtml(item.town) + ", " + escapeHtml(item.district) + "</p>" +
          "</div>" +
          "<div class='approval-diff'><strong>Plan: " + escapeHtml(planLabel) + "</strong> — " + escapeHtml(item.summary) + "</div>" +
          "<div class='approval-actions' data-stop-card='true'>" +
            "<button type='button' class='btn btn-secondary btn-xs' data-action='inspect-approval' data-approval-id='" + escapeHtml(item.id) + "'>Review Details</button>" +
            "<button type='button' class='btn btn-emerald btn-xs' data-action='approve-item' data-approval-id='" + escapeHtml(item.id) + "'>Approve</button>" +
            "<button type='button' class='btn btn-danger-outline btn-xs' data-action='reject-item' data-approval-id='" + escapeHtml(item.id) + "'>Reject</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function openApprovalDetailModal(approvalId) {
    const item = state.approvals.find(function (a) { return a.id === approvalId; });
    if (!item) return;

    state.activeApprovalId = item.id;

    const badgeEl = document.getElementById("approvalModalTypeBadge");
    const titleEl = document.getElementById("approvalModalTitle");
    const metaEl = document.getElementById("approvalModalMeta");
    const diffEl = document.getElementById("approvalDiffList");
    const reasonEl = document.getElementById("approvalRejectReasonInput");
    const applicant = (item.payload && item.payload.account) || {};

    if (badgeEl) badgeEl.textContent = "New User";
    if (titleEl) titleEl.textContent = applicant.hotelName || item.shopName || "New User Verification";
    if (metaEl) {
      metaEl.textContent =
        (applicant.ownerName || item.ownerName || "Applicant") + " • " +
        (applicant.email || item.ownerEmail || "-") + " • " +
        (item.town || "-") + ", " + (item.district || "-") + " • " + (item.submittedAt || "Just now");
    }
    if (reasonEl) reasonEl.value = "";

    if (diffEl) {
      const diffRows = buildApprovalDiffRows(item);
      diffEl.innerHTML = diffRows.map(function (row) {
        return (
          "<div class='approval-detail-row'>" +
            "<span class='diff-field-label'>" + escapeHtml(row.label) + "</span>" +
            "<p class='approval-detail-value'>" + escapeHtml(row.after) + "</p>" +
          "</div>"
        );
      }).join("");
    }

    openModal("approvalDetailModal");
  }

  /* =========================================
     EVENT BINDINGS
     ========================================= */
  function bindEvents() {
    const repo = getRepository();

    function navigateToView(viewKey) {
      confirmLeaveIfDirty(function () {
        if (viewKey === "restaurants" && state.activeView === "restaurants" && state.editingShopId) {
          closeRestaurantDetail(false);
        }
        if (viewKey === "accounts" && state.activeView === "accounts" && state.editingAccountId) {
          closeAccountDetail();
        }
        switchAdminView(viewKey);
      });
    }

    async function runAdminAction(fn) {
      if (state.actionBusy) return;
      state.actionBusy = true;
      try {
        await fn();
      } catch (err) {
        showToast(err && err.message ? err.message : "Action failed.", "danger");
      } finally {
        state.actionBusy = false;
      }
    }

    /* Browser Tab Close / Refresh Unsaved Warning */
    window.addEventListener("beforeunload", function (e) {
      if (!hasUnsavedChanges()) return;
      e.preventDefault();
      e.returnValue = "";
    });

    /* Login & Session Controls */
    const loginForm = document.getElementById("adminLoginForm");
    const togglePwBtn = document.getElementById("toggleAdminPwBtn");
    const pwInput = document.getElementById("adminPasswordInput");
    const demoLoginBtn = document.getElementById("demoQuickLoginBtn");
    const demoResetAuthBtn = document.getElementById("demoResetAuthBtn");
    const demoResetDashBtn = document.getElementById("demoResetDashBtn");
    const demoResetSettingsBtn = document.getElementById("demoResetSettingsBtn");
    const signOutBtn = document.getElementById("adminSignOutBtn");
    const sidebarSignOutBtn = document.getElementById("sidebarSignOutBtn");

    if (togglePwBtn && pwInput) {
      togglePwBtn.addEventListener("click", function () {
        const isHidden = pwInput.type === "password";
        pwInput.type = isHidden ? "text" : "password";
        togglePwBtn.setAttribute("aria-pressed", String(isHidden));
        togglePwBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
      });
    }

    if (loginForm) {
      loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const email = String((document.getElementById("adminEmailInput") || {}).value || "").trim();
        const password = String((pwInput || {}).value || "");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showAuthError("Please enter a valid admin email address.");
          return;
        }
        if (password.length < 4) {
          showAuthError("Please enter your password.");
          return;
        }

        try {
          const session = await repo.signIn(email, password);
          await handleSignInSuccess(session);
          showToast("Signed in to CeylonTable Admin.", "success");
        } catch (err) {
          showAuthError(err && err.message ? err.message : "Unable to sign in.");
        }
      });
    }

    if (demoLoginBtn) {
      demoLoginBtn.addEventListener("click", async function () {
        if (!USE_MOCK_DATA || !repo.isMock) return;
        try {
          const session = await repo.demoSignIn();
          await handleSignInSuccess(session);
          showToast("Demo Mode active — testing with local mock data.", "success");
        } catch (err) {
          showAuthError(err && err.message ? err.message : "Demo login failed.");
        }
      });
    }

    async function handleResetDemo() {
      if (!USE_MOCK_DATA || !repo.isMock) return;
      confirmLeaveIfDirty(async function () {
        await repo.resetDemoData();
        closeDishFormModal();
        closeRestaurantDetail(true);
        closeAccountDetail();
        closeModal("approvalDetailModal");
        if (state.session) {
          await refreshDashboardData();
        }
        showToast("Demo data reset to initial Sri Lankan sample dataset.", "success");
      });
    }

    if (demoResetAuthBtn) demoResetAuthBtn.addEventListener("click", handleResetDemo);
    if (demoResetDashBtn) demoResetDashBtn.addEventListener("click", handleResetDemo);
    if (demoResetSettingsBtn) demoResetSettingsBtn.addEventListener("click", handleResetDemo);

    function handleSignOut() {
      confirmLeaveIfDirty(async function () {
        await repo.signOut();
        state.session = null;
        clearDirtyFlags();
        closeSidebar();
        closeDishFormModal();
        closeRestaurantDetail(true);
        closeAccountDetail();
        closeModal("approvalDetailModal");
        closeModal("confirmDeleteModal");
        updateAuthUI();
        showToast("Signed out.");
      });
    }

    if (signOutBtn) signOutBtn.addEventListener("click", handleSignOut);
    if (sidebarSignOutBtn) sidebarSignOutBtn.addEventListener("click", handleSignOut);

    /* POS Sidebar Drawer & View Routing */
    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const sidebarBackdrop = document.getElementById("sidebarBackdrop");

    if (openSidebarBtn) {
      openSidebarBtn.addEventListener("click", function () {
        if (state.sidebarOpen) closeSidebar();
        else openSidebar();
      });
    }
    if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeSidebar);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeSidebar);

    if (window.matchMedia) {
      const desktopMq = window.matchMedia("(min-width: 920px)");
      const onDesktopChange = function (e) {
        if (e.matches && state.sidebarOpen) closeSidebar();
      };
      if (typeof desktopMq.addEventListener === "function") desktopMq.addEventListener("change", onDesktopChange);
      else if (typeof desktopMq.addListener === "function") desktopMq.addListener(onDesktopChange);
    }

    document.querySelectorAll(".sidebar-nav-btn[data-admin-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigateToView(btn.getAttribute("data-admin-view"));
      });
    });

    document.querySelectorAll("[data-jump-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigateToView(btn.getAttribute("data-jump-view"));
      });
    });

    const ovApprovalsBtn = document.getElementById("overviewGoApprovalsBtn");
    const ovAccountsBtn = document.getElementById("overviewGoAccountsBtn");
    const ovTopShopsEl = document.getElementById("overviewTopShops");
    if (ovApprovalsBtn) ovApprovalsBtn.addEventListener("click", function () { navigateToView("approvals"); });
    if (ovAccountsBtn) ovAccountsBtn.addEventListener("click", function () { navigateToView("accounts"); });
    if (ovTopShopsEl) {
      ovTopShopsEl.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-open-shop-id]");
        if (!btn) return;
        const shopId = btn.getAttribute("data-open-shop-id");
        confirmLeaveIfDirty(function () {
          switchAdminView("restaurants");
          openRestaurantDetail(shopId);
        });
      });
    }

    /* Restaurants Search & Filters */
    const searchInput = document.getElementById("adminSearchInput");
    const clearSearchBtn = document.getElementById("clearAdminSearchBtn");
    const districtFilter = document.getElementById("adminDistrictFilter");
    const resetFiltersBtn = document.getElementById("adminResetFiltersBtn");

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.searchQuery = searchInput.value;
        if (clearSearchBtn) clearSearchBtn.hidden = searchInput.value.trim() === "";
        renderShopsList();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.searchQuery = "";
        clearSearchBtn.hidden = true;
        renderShopsList();
        searchInput.focus();
      });
    }

    if (districtFilter) {
      districtFilter.addEventListener("change", function () {
        state.districtFilter = districtFilter.value;
        renderShopsList();
      });
    }

    document.querySelectorAll("#adminStatusFilters .status-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.statusFilter = chip.getAttribute("data-status-filter") || "all";
        document.querySelectorAll("#adminStatusFilters .status-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderShopsList();
      });
    });

    document.querySelectorAll("#adminRestaurantsViewToggle [data-restaurants-view]").forEach(function (btn) {
      const initialActive = btn.getAttribute("data-restaurants-view") === state.restaurantsView;
      btn.classList.toggle("active", initialActive);
      btn.setAttribute("aria-pressed", String(initialActive));

      btn.addEventListener("click", function () {
        const nextView = btn.getAttribute("data-restaurants-view") === "list" ? "list" : "grid";
        state.restaurantsView = nextView;
        try {
          localStorage.setItem("admin_restaurants_view", nextView);
        } catch (e) {}
        document.querySelectorAll("#adminRestaurantsViewToggle [data-restaurants-view]").forEach(function (b) {
          const isActive = b.getAttribute("data-restaurants-view") === nextView;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", String(isActive));
        });
        renderShopsList();
      });
    });

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        state.searchQuery = "";
        state.districtFilter = "all";
        state.statusFilter = "all";
        state.claimFilter = "all";
        if (searchInput) searchInput.value = "";
        if (clearSearchBtn) clearSearchBtn.hidden = true;
        if (districtFilter) districtFilter.value = "all";
        document.querySelectorAll("#adminStatusFilters .status-chip").forEach(function (c) {
          c.classList.toggle("active", c.getAttribute("data-status-filter") === "all");
        });
        document.querySelectorAll("#adminClaimFilters .claim-filter-chip").forEach(function (c) {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        renderShopsList();
      });
    }

    /* Unified Restaurant Detail + Menu Editor */
    const openAddShopBtn = document.getElementById("openAddShopBtn");
    const addRestaurantModal = document.getElementById("addRestaurantModal");
    const closeAddRestaurantModalBtn = document.getElementById("closeAddRestaurantModal");
    const cancelAddRestaurantBtn = document.getElementById("cancelAddRestaurantBtn");
    const addRestaurantForm = document.getElementById("addRestaurantForm");
    const addShopClaimModeInput = document.getElementById("addShopClaimModeInput");
    const addRestaurantFormError = document.getElementById("addRestaurantFormError");
    const backToRestaurantsBtn = document.getElementById("backToRestaurantsBtn");
    const cancelShopFormBtn = document.getElementById("cancelShopFormBtn");
    const shopEditHotelBtn = document.getElementById("shopEditHotelDetailsBtn");
    const shopEditorLinkOwnerBtn = document.getElementById("shopEditorLinkOwnerBtn");
    const shopEditorToggleStatusBtn = document.getElementById("shopEditorToggleStatusBtn");
    const shopDistrictInput = document.getElementById("shopDistrictInput");
    const shopOpeningHoursInput = document.getElementById("shopOpeningHoursInput");
    const shopClosingHoursInput = document.getElementById("shopClosingHoursInput");
    const shopOpeningTimePicker = document.getElementById("shopOpeningTimePicker");
    const shopClosingTimePicker = document.getElementById("shopClosingTimePicker");
    const shopDescriptionInput = document.getElementById("shopDescriptionInput");
    const shopForm = document.getElementById("shopForm");
    const shopsList = document.getElementById("adminShopsList");

    function bindTimePair(textEl, pickerEl) {
      if (!textEl || !pickerEl) return;
      pickerEl.addEventListener("change", function () {
        const formatted = formatTime24To12(pickerEl.value);
        textEl.value = formatted;
        state.isShopDirty = true;
        syncDirtyIndicators();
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
        const normalized = normalizeDisplayTimeText(textEl.value);
        if (normalized !== textEl.value) textEl.value = normalized;
        pickerEl.value = parseTime12To24(textEl.value);
      });
    }

    bindTimePair(shopOpeningHoursInput, shopOpeningTimePicker);
    bindTimePair(shopClosingHoursInput, shopClosingTimePicker);

    if (shopDescriptionInput) {
      shopDescriptionInput.addEventListener("input", updateShopDescriptionCounter);
    }

    function closeAddRestaurantModal() {
      if (addRestaurantForm) addRestaurantForm.reset();
      if (addShopClaimModeInput) addShopClaimModeInput.value = "unclaimed";
      const statusSelect = document.getElementById("addShopStatusInput");
      if (statusSelect) statusSelect.value = "pending";
      if (addRestaurantFormError) addRestaurantFormError.hidden = true;
      closeModal("addRestaurantModal");
    }

    if (openAddShopBtn) {
      openAddShopBtn.addEventListener("click", function () {
        confirmLeaveIfDirty(function () {
          closeAddRestaurantModal();
          const distEl = document.getElementById("addShopDistrictInput");
          if (distEl && !distEl.value) distEl.value = "Badulla";
          if (distEl) updateTownDatalist(distEl.value);
          openModal("addRestaurantModal");
          const nameInput = document.getElementById("addShopNameInput");
          if (nameInput) nameInput.focus();
        });
      });
    }

    if (closeAddRestaurantModalBtn) closeAddRestaurantModalBtn.addEventListener("click", closeAddRestaurantModal);
    if (cancelAddRestaurantBtn) cancelAddRestaurantBtn.addEventListener("click", closeAddRestaurantModal);
    if (addRestaurantModal) {
      addRestaurantModal.addEventListener("click", function (e) {
        if (e.target === addRestaurantModal) closeAddRestaurantModal();
      });
    }

    const addShopDistrictInput = document.getElementById("addShopDistrictInput");
    if (addShopDistrictInput) {
      addShopDistrictInput.addEventListener("change", function () {
        updateTownDatalist(addShopDistrictInput.value);
      });
    }

    if (addRestaurantForm) {
      addRestaurantForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const name = String((document.getElementById("addShopNameInput") || {}).value || "").trim();
        const district = String((document.getElementById("addShopDistrictInput") || {}).value || "").trim();
        const town = String((document.getElementById("addShopTownInput") || {}).value || "").trim();
        const rawStatus = String((document.getElementById("addShopStatusInput") || {}).value || "pending").trim().toLowerCase();
        const validStatus = ["pending", "approved", "suspended"].indexOf(rawStatus) !== -1 ? rawStatus : "pending";

        if (!name || !district || !town) {
          if (addRestaurantFormError) {
            addRestaurantFormError.textContent = "Restaurant Name, District, and Town are required.";
            addRestaurantFormError.hidden = false;
          }
          return;
        }

        const payload = {
          id: "",
          name: name,
          district: district,
          town: town,
          address: String((document.getElementById("addShopAddressInput") || {}).value || "").trim(),
          phone: String((document.getElementById("addShopPhoneInput") || {}).value || "").trim(),
          status: normalizeRestaurantStatus(validStatus),
          claimStatus: "unclaimed",
          ownerId: null,
          budgetTier: "budget"
        };

        await runAdminAction(async function () {
          try {
            await repo.saveShop(payload);
            closeAddRestaurantModal();
            await refreshDashboardData();
            switchAdminView("restaurants");
            closeRestaurantDetail(false);
            showToast("Unclaimed restaurant created (" + formatStatusLabel(validStatus) + ").", "success");
          } catch (err) {
            const msg = err && err.message ? err.message : "Could not create restaurant.";
            if (addRestaurantFormError) {
              addRestaurantFormError.textContent = msg;
              addRestaurantFormError.hidden = false;
            }
            throw err;
          }
        });
      });
    }

    function leaveRestaurantDetail() {
      confirmLeaveIfDirty(function () {
        closeRestaurantDetail(false);
      });
    }

    if (backToRestaurantsBtn) backToRestaurantsBtn.addEventListener("click", leaveRestaurantDetail);

    const editRestaurantModal = document.getElementById("editRestaurantModal");
    const closeEditRestaurantModalBtn = document.getElementById("closeEditRestaurantModal");

    function attemptCloseEditRestaurantModal() {
      if (state.isShopDirty) {
        askConfirmation(
          "Unsaved Restaurant Changes",
          "Discard unsaved edits to this restaurant?",
          "Discard",
          "danger",
          closeRestaurantDetailsEditor
        );
        return;
      }
      closeRestaurantDetailsEditor();
    }

    if (shopEditHotelBtn) {
      shopEditHotelBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!state.editingShopId || state.editingShopId === "__new__") return;
        openRestaurantDetailsEditor(state.editingShopId);
      });
    }
    if (closeEditRestaurantModalBtn) closeEditRestaurantModalBtn.addEventListener("click", attemptCloseEditRestaurantModal);
    if (cancelShopFormBtn) cancelShopFormBtn.addEventListener("click", attemptCloseEditRestaurantModal);
    if (editRestaurantModal) {
      editRestaurantModal.addEventListener("click", function (e) {
        if (e.target === editRestaurantModal) attemptCloseEditRestaurantModal();
      });
    }

    if (shopDistrictInput) {
      shopDistrictInput.addEventListener("change", function () {
        updateTownDatalist(shopDistrictInput.value);
      });
    }

    if (shopForm) {
      shopForm.addEventListener("input", function () {
        state.isShopDirty = true;
        syncDirtyIndicators();
      });
      shopForm.addEventListener("change", function () {
        state.isShopDirty = true;
        syncDirtyIndicators();
      });
      shopForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const errEl = document.getElementById("shopFormError");
        const name = String(document.getElementById("shopNameInput").value || "").trim();
        const district = String(document.getElementById("shopDistrictInput").value || "").trim();
        const town = String(document.getElementById("shopTownInput").value || "").trim();

        if (!name || !district || !town) {
          if (errEl) {
            errEl.textContent = "Restaurant Name, District, and Town are required.";
            errEl.hidden = false;
          }
          showToast("Please fill in Restaurant Name, District, and Town.", "danger");
          return;
        }

        const ratingVal = parseFloat(document.getElementById("shopRatingInput").value);
        const claimVal = String((document.getElementById("shopClaimStatusInput") || {}).value || "unclaimed");
        const openText = normalizeDisplayTimeText((document.getElementById("shopOpeningHoursInput") || {}).value);
        const closeText = normalizeDisplayTimeText((document.getElementById("shopClosingHoursInput") || {}).value);
        const descText = String((document.getElementById("shopDescriptionInput") || {}).value || "").trim().slice(0, 300);

        const payload = {
          id: String(document.getElementById("shopFormId").value || "").trim(),
          name: name,
          district: district,
          town: town,
          address: String(document.getElementById("shopAddressInput").value || "").trim(),
          phone: String(document.getElementById("shopPhoneInput").value || "").trim(),
          openingHours: openText || null,
          closingHours: closeText || null,
          hours: formatCombinedHours(openText, closeText, ""),
          status: normalizeRestaurantStatus(document.getElementById("shopStatusInput").value || "approved"),
          claimStatus: claimVal,
          budgetTier: String(document.getElementById("shopBudgetInput").value || "budget"),
          googleRating: !Number.isNaN(ratingVal) && ratingVal >= 0 && ratingVal <= 5 ? ratingVal : null,
          mapsUrl: String(document.getElementById("shopMapsUrlInput").value || "").trim(),
          image: String(document.getElementById("shopImageInput").value || "").trim(),
          description: descText || null
        };

        await runAdminAction(async function () {
          try {
            const savedShop = await repo.saveShop(payload);
            closeRestaurantDetailsEditor();
            await refreshDashboardData();
            const targetId = payload.id || (savedShop && savedShop.id) || "";
            if (targetId) {
              openRestaurantDetail(targetId);
              const refreshedShop = state.shops.find(function (s) { return s.id === targetId; }) || savedShop;
              openSubscriptionModalForRestaurant(
                {
                  id: targetId,
                  index_number: (refreshedShop && refreshedShop.indexNumber) || "",
                  name: (refreshedShop && refreshedShop.name) || payload.name
                },
                { fromHotelSave: true }
              );
            }
            showToast(payload.id ? "Restaurant details saved." : "Restaurant created — you can now add dishes below.", "success");
          } catch (err) {
            const msg = err && err.message ? err.message : "Could not save restaurant.";
            if (errEl) {
              errEl.textContent = msg;
              errEl.hidden = false;
            }
            throw err;
          }
        });
      });
    }

    const linkOwnerModal = document.getElementById("linkOwnerModal");
    const closeLinkOwnerModalBtn = document.getElementById("closeLinkOwnerModal");
    const cancelLinkOwnerBtn = document.getElementById("cancelLinkOwnerBtn");
    const linkOwnerAccountInput = document.getElementById("linkOwnerAccountInput");
    const linkOwnerLookupBtn = document.getElementById("linkOwnerLookupBtn");
    const linkOwnerLookupResult = document.getElementById("linkOwnerLookupResult");
    const linkOwnerConfirmBtn = document.getElementById("linkOwnerConfirmBtn");

    function closeLinkOwnerModal() {
      state.linkedOwnerCandidate = null;
      if (linkOwnerAccountInput) linkOwnerAccountInput.value = "";
      if (linkOwnerLookupResult) {
        linkOwnerLookupResult.textContent = "";
        linkOwnerLookupResult.className = "alert-box";
        linkOwnerLookupResult.hidden = true;
      }
      if (linkOwnerConfirmBtn) linkOwnerConfirmBtn.disabled = true;
      closeModal("linkOwnerModal");
    }

    async function runLinkOwnerLookup() {
      if (!linkOwnerAccountInput || !linkOwnerLookupResult || !linkOwnerConfirmBtn) return;
      const val = String(linkOwnerAccountInput.value || "").trim();
      state.linkedOwnerCandidate = null;
      linkOwnerConfirmBtn.disabled = true;

      if (!/^\d+$/.test(val)) {
        linkOwnerLookupResult.textContent = "Please enter a numeric account number.";
        linkOwnerLookupResult.className = "alert-box alert-danger";
        linkOwnerLookupResult.hidden = false;
        return;
      }

      try {
        const found = await repo.findOwnerByAccountNumber(val);
        if (!found) {
          linkOwnerLookupResult.textContent = "No owner account found for #" + val + ".";
          linkOwnerLookupResult.className = "alert-box alert-danger";
          linkOwnerLookupResult.hidden = false;
          return;
        }
        state.linkedOwnerCandidate = found;
        linkOwnerLookupResult.textContent = "#" + found.accountNumber + " \u2014 " + found.ownerName;
        linkOwnerLookupResult.className = "alert-box";
        linkOwnerLookupResult.hidden = false;
        linkOwnerConfirmBtn.disabled = false;
      } catch (err) {
        linkOwnerLookupResult.textContent = err && err.message ? err.message : "Lookup failed.";
        linkOwnerLookupResult.className = "alert-box alert-danger";
        linkOwnerLookupResult.hidden = false;
      }
    }

    if (shopEditorLinkOwnerBtn) {
      shopEditorLinkOwnerBtn.addEventListener("click", function () {
        if (!state.editingShopId || state.editingShopId === "__new__") return;
        closeLinkOwnerModal();
        openModal("linkOwnerModal");
        if (linkOwnerAccountInput) linkOwnerAccountInput.focus();
      });
    }
    if (closeLinkOwnerModalBtn) closeLinkOwnerModalBtn.addEventListener("click", closeLinkOwnerModal);
    if (cancelLinkOwnerBtn) cancelLinkOwnerBtn.addEventListener("click", closeLinkOwnerModal);
    if (linkOwnerModal) {
      linkOwnerModal.addEventListener("click", function (e) {
        if (e.target === linkOwnerModal) closeLinkOwnerModal();
      });
    }
    if (linkOwnerLookupBtn) linkOwnerLookupBtn.addEventListener("click", runLinkOwnerLookup);
    if (linkOwnerAccountInput) {
      linkOwnerAccountInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runLinkOwnerLookup();
        }
      });
    }
    if (linkOwnerConfirmBtn) {
      linkOwnerConfirmBtn.addEventListener("click", async function () {
        if (state.actionBusy) return;
        if (!state.editingShopId || state.editingShopId === "__new__" || !state.linkedOwnerCandidate) return;
        const shopId = String(state.editingShopId);
        const shop = state.shops.find(function (s) { return s.id === shopId; });
        const candidate = state.linkedOwnerCandidate;

        async function executeLinkOwner() {
          linkOwnerConfirmBtn.disabled = true;
          await runAdminAction(async function () {
            try {
              await repo.linkRestaurantOwner(shopId, candidate.id);
              closeLinkOwnerModal();
              await refreshDashboardData();
              openRestaurantDetail(shopId);
              showToast("Linked to #" + candidate.accountNumber + " \u2014 " + candidate.ownerName + ".", "success");
            } catch (err) {
              linkOwnerConfirmBtn.disabled = false;
              throw err;
            }
          });
        }

        if (shop && shop.claimStatus === "claimed") {
          askConfirmation(
            "Reassign Owner",
            "Reassign \"" + shop.name + "\" to #" + candidate.accountNumber + " \u2014 " + candidate.ownerName + "? The previous owner will immediately lose management access to this restaurant. All existing dishes will remain intact.",
            "Reassign Owner",
            "danger",
            executeLinkOwner
          );
          return;
        }

        await executeLinkOwner();
      });
    }

    if (shopEditorToggleStatusBtn) {
      shopEditorToggleStatusBtn.addEventListener("click", async function () {
        if (state.actionBusy) return;
        if (!state.editingShopId || state.editingShopId === "__new__") return;
        const shop = state.shops.find(function (s) { return s.id === state.editingShopId; });
        if (!shop) return;
        const nextStatus = isShopApproved(shop.status) ? "suspended" : "approved";

        async function executeStatusUpdate() {
          await runAdminAction(async function () {
            await repo.setShopStatus(shop.id, nextStatus);
            await refreshDashboardData();
            openRestaurantDetail(shop.id);
            showToast(shop.name + " marked as " + formatStatusLabel(nextStatus) + ".", "success");
          });
        }

        if (nextStatus === "suspended") {
          askConfirmation(
            "Suspend Restaurant",
            "Suspend \"" + shop.name + "\"? This will immediately hide it from the public homepage.",
            "Suspend",
            "danger",
            executeStatusUpdate
          );
          return;
        }

        await executeStatusUpdate();
      });
    }

    if (shopsList) {
      shopsList.addEventListener("click", async function (e) {
        const btn = e.target.closest("[data-action]");
        if (btn) {
          const action = btn.getAttribute("data-action");
          const shopId = btn.getAttribute("data-shop-id");
          const shop = state.shops.find(function (s) { return s.id === shopId; });
          if (!shop) return;

          if (action === "open-shop") {
            openRestaurantDetail(shopId);
          } else if (action === "toggle-status") {
            const nextStatus = btn.getAttribute("data-next-status");
            await runAdminAction(async function () {
              await repo.setShopStatus(shopId, nextStatus);
              await refreshDashboardData();
              showToast(shop.name + " marked as " + formatStatusLabel(nextStatus) + ".", "success");
            });
          } else if (action === "toggle-claim") {
            const nextClaim = btn.getAttribute("data-next-claim");
            await runAdminAction(async function () {
              if (typeof repo.setShopClaimStatus === "function") {
                await repo.setShopClaimStatus(shopId, nextClaim);
              }
              await refreshDashboardData();
              showToast(shop.name + " marked as " + formatClaimLabel(nextClaim) + ".", "success");
            });
          } else if (action === "delete-shop") {
            askConfirmation(
              "Delete Restaurant",
              "Remove \"" + shop.name + "\" and all of its dishes from the directory?",
              "Delete",
              "danger",
              async function () {
                await runAdminAction(async function () {
                  await repo.deleteShop(shopId);
                  await refreshDashboardData();
                  showToast("Restaurant deleted.", "danger");
                });
              }
            );
          }
          return;
        }

        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-shop]");
        if (card) openRestaurantDetail(card.getAttribute("data-open-shop"));
      });

      shopsList.addEventListener("keydown", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-shop]");
        if (card && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          openRestaurantDetail(card.getAttribute("data-open-shop"));
        }
      });
    }

    /* Popup Modal Dish Editor Inside Restaurant Detail */
    const dishFormModal = document.getElementById("dishFormModal");
    const closeDishFormModalBtn = document.getElementById("closeDishFormModal");
    const openAddDishFormBtn = document.getElementById("openAddDishFormBtn");
    const cancelDishFormBtn = document.getElementById("cancelDishFormBtn");
    const dishForm = document.getElementById("dishForm");
    const dishListEl = document.getElementById("dishManagerList");

    function attemptCloseDishModal() {
      if (state.isDishDirty) {
        askConfirmation(
          "Unsaved Dish Changes",
          "Discard unsaved edits to this dish?",
          "Discard",
          "danger",
          closeDishFormModal
        );
        return;
      }
      closeDishFormModal();
    }

    if (openAddDishFormBtn) {
      openAddDishFormBtn.addEventListener("click", function () {
        if (!state.editingShopId || state.editingShopId === "__new__") {
          showToast("Save restaurant details first before adding dishes.", "danger");
          return;
        }
        const slotStatus = getRestaurantSlotStatus(state.editingShopId);
        if (slotStatus.isAtLimit) {
          showToast("Cannot add dish: this restaurant has reached its plan limit (" + slotStatus.currentCount + "/" + slotStatus.limit + ").", "danger");
          return;
        }
        openDishFormModal(state.editingShopId, "");
      });
    }

    if (closeDishFormModalBtn) closeDishFormModalBtn.addEventListener("click", attemptCloseDishModal);
    if (cancelDishFormBtn) cancelDishFormBtn.addEventListener("click", attemptCloseDishModal);
    if (dishFormModal) {
      dishFormModal.addEventListener("click", function (e) {
        if (e.target === dishFormModal) attemptCloseDishModal();
      });
    }

    document.querySelectorAll("#dishPricingModeToggle .pricing-mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setDishPricingMode(btn.getAttribute("data-pricing-mode"), true);
      });
    });

    if (dishForm) {
      dishForm.addEventListener("input", function () {
        state.isDishDirty = true;
        syncDirtyIndicators();
      });
      dishForm.addEventListener("change", function () {
        state.isDishDirty = true;
        syncDirtyIndicators();
      });
      dishForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const errEl = document.getElementById("dishFormError");
        const shopId = String(document.getElementById("dishFormShopId").value || "").trim();
        const name = String(document.getElementById("dishNameInput").value || "").trim();
        const category = String(document.getElementById("dishCategoryInput").value || "").trim() || "Rice & Curry";
        const pricingMode = String((document.getElementById("dishPricingModeInput") || {}).value || "portions") === "single"
          ? "single"
          : "portions";

        if (!shopId) {
          if (errEl) {
            errEl.textContent = "Please save or select a restaurant first.";
            errEl.hidden = false;
          }
          showToast("Please select a restaurant first.", "danger");
          return;
        }

        if (!name) {
          if (errEl) {
            errEl.textContent = "Please enter a Dish Name.";
            errEl.hidden = false;
          }
          showToast("Please enter a Dish Name.", "danger");
          return;
        }

        const editingDishId = String(document.getElementById("dishFormId").value || "").trim();
        if (!editingDishId) {
          const slotStatus = getRestaurantSlotStatus(shopId);
          if (slotStatus.isAtLimit) {
            const limitMsg = "Cannot add dish: this restaurant has reached its plan limit (" + slotStatus.currentCount + "/" + slotStatus.limit + ").";
            if (errEl) {
              errEl.textContent = limitMsg;
              errEl.hidden = false;
            }
            showToast(limitMsg, "danger");
            return;
          }
        }

        const payload = {
          id: String(document.getElementById("dishFormId").value || "").trim(),
          restaurant_id: shopId,
          name: name,
          category: category,
          description: nullIfEmpty(document.getElementById("dishDescInput").value),
          image_url: nullIfEmpty(document.getElementById("dishImageInput").value),
          pricing_mode: pricingMode,
          price: null,
          portions: []
        };

        if (pricingMode === "single") {
          const singleRaw = String((document.getElementById("dishSinglePriceInput") || {}).value || "").trim();
          const singlePrice = Number(singleRaw);
          if (singleRaw === "" || Number.isNaN(singlePrice) || singlePrice < 0) {
            if (errEl) {
              errEl.textContent = "Please enter a valid Single Price (LKR).";
              errEl.hidden = false;
            }
            showToast("Enter a valid Single Price (LKR).", "danger");
            return;
          }
          payload.price = singlePrice;
        } else {
          const rows = [
            {
              rawLabel: String((document.getElementById("dishPortion1LabelInput") || {}).value || ""),
              rawPrice: String((document.getElementById("dishNormalPriceInput") || {}).value || "").trim(),
              defaultLabel: "Normal"
            },
            {
              rawLabel: String((document.getElementById("dishPortion2LabelInput") || {}).value || ""),
              rawPrice: String((document.getElementById("dishFullPriceInput") || {}).value || "").trim(),
              defaultLabel: "Full"
            }
          ];

          const builtPortions = [];
          for (let i = 0; i < rows.length; i++) {
            const r = rows[i];
            if (r.rawPrice === "") continue;
            const numPrice = Number(r.rawPrice);
            if (Number.isNaN(numPrice) || numPrice < 0) {
              if (errEl) {
                errEl.textContent = "Please enter a valid price (LKR) >= 0 for Portion " + (i + 1) + ".";
                errEl.hidden = false;
              }
              showToast("Invalid price in Portion " + (i + 1) + ".", "danger");
              return;
            }
            builtPortions.push({
              label: r.rawLabel.trim() || r.defaultLabel,
              price: numPrice
            });
          }

          if (builtPortions.length === 0) {
            if (errEl) {
              errEl.textContent = "Please enter at least 1 valid portion price (LKR).";
              errEl.hidden = false;
            }
            showToast("Enter at least 1 valid portion price.", "danger");
            return;
          }

          payload.portions = builtPortions;
        }

        await runAdminAction(async function () {
          try {
            await repo.saveDish(shopId, payload);
            closeDishFormModal();
            await refreshDashboardData();
            showToast(payload.id ? "Dish updated." : "Dish added to menu.", "success");
          } catch (err) {
            const msg = err && err.message ? err.message : "Could not save dish.";
            if (errEl) {
              errEl.textContent = msg;
              errEl.hidden = false;
            }
            throw err;
          }
        });
      });
    }

    if (dishListEl) {
      dishListEl.addEventListener("click", async function (e) {
        const btn = e.target.closest("[data-dish-action]");
        if (!btn) return;
        const action = btn.getAttribute("data-dish-action");
        const shopId = btn.getAttribute("data-shop-id");
        const dishId = btn.getAttribute("data-dish-id");
        const shop = state.shops.find(function (s) { return s.id === shopId; });
        const dish = shop && (shop.menu || []).find(function (d) { return d.id === dishId; });
        if (!shop || !dish) return;

        if (action === "edit") {
          openDishFormModal(shopId, dishId);
        } else if (action === "duplicate") {
          const slotStatus = getRestaurantSlotStatus(shopId);
          if (slotStatus.isAtLimit) {
            showToast("Cannot add dish: this restaurant has reached its plan limit (" + slotStatus.currentCount + "/" + slotStatus.limit + ").", "danger");
            return;
          }
          await runAdminAction(async function () {
            if (typeof repo.duplicateDish === "function") {
              await repo.duplicateDish(shopId, dishId);
            } else {
              const pricing = resolveDishPricing(dish);
              const dupPortions = pricing.mode === "portions"
                ? pricing.portions
                    .filter(function (p) { return p.price !== ""; })
                    .map(function (p, idx) {
                      return { label: p.label || (idx === 0 ? "Normal" : "Full"), price: Number(p.price) };
                    })
                : [];
              await repo.saveDish(shopId, {
                id: "",
                restaurant_id: shopId,
                name: dish.name + " (Copy)",
                category: dish.category || "Rice & Curry",
                description: nullIfEmpty(dish.description),
                image_url: nullIfEmpty(dish.image_url || dish.image),
                pricing_mode: pricing.mode,
                price: pricing.mode === "single" ? Number(pricing.singlePrice) : null,
                portions: dupPortions
              });
            }
            await refreshDashboardData();
            showToast("Duplicated \"" + dish.name + "\".", "success");
          });
        } else if (action === "delete") {
          askConfirmation(
            "Delete Dish",
            "Remove \"" + dish.name + "\" from " + shop.name + "?",
            "Delete",
            "danger",
            async function () {
              await runAdminAction(async function () {
                await repo.deleteDish(shopId, dishId);
                if (String((document.getElementById("dishFormId") || {}).value || "") === dishId) {
                  closeDishFormModal();
                }
                await refreshDashboardData();
                showToast("Dish deleted.", "danger");
              });
            }
          );
        }
      });
    }

    /* Accounts Search, Filters & Detail Editor */
    const accSearchInput = document.getElementById("accountSearchInput");
    const clearAccSearchBtn = document.getElementById("clearAccountSearchBtn");
    const accDistrictFilter = document.getElementById("accountDistrictFilter");
    const accResetFiltersBtn = document.getElementById("accountResetFiltersBtn");
    const accountsList = document.getElementById("adminAccountsList");
    const subscriptionModal = document.getElementById("subscriptionModal");
    const closeSubscriptionModalBtn = document.getElementById("closeSubscriptionModal");

    if (accSearchInput) {
      accSearchInput.addEventListener("input", function () {
        state.accountSearchQuery = accSearchInput.value;
        if (clearAccSearchBtn) clearAccSearchBtn.hidden = accSearchInput.value.trim() === "";
        renderAccountsList();
      });
    }

    if (clearAccSearchBtn && accSearchInput) {
      clearAccSearchBtn.addEventListener("click", function () {
        accSearchInput.value = "";
        state.accountSearchQuery = "";
        clearAccSearchBtn.hidden = true;
        renderAccountsList();
        accSearchInput.focus();
      });
    }

    if (accDistrictFilter) {
      accDistrictFilter.addEventListener("change", function () {
        state.accountDistrictFilter = accDistrictFilter.value;
        renderAccountsList();
      });
    }

    document.querySelectorAll("#accountStatusFilters .status-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.accountStatusFilter = chip.getAttribute("data-account-status") || "all";
        document.querySelectorAll("#accountStatusFilters .status-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderAccountsList();
      });
    });

    document.querySelectorAll("#accountPlanFilters .plan-filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const chosenPlan = chip.getAttribute("data-account-plan") || "all";
        state.accountPlanFilter = state.accountPlanFilter === chosenPlan ? "all" : chosenPlan;
        document.querySelectorAll("#accountPlanFilters .plan-filter-chip").forEach(function (c) {
          const isActive = c.getAttribute("data-account-plan") === state.accountPlanFilter;
          c.classList.toggle("active", isActive);
          c.setAttribute("aria-pressed", String(isActive));
        });
        renderAccountsList();
      });
    });

    if (accResetFiltersBtn) {
      accResetFiltersBtn.addEventListener("click", function () {
        state.accountSearchQuery = "";
        state.accountDistrictFilter = "all";
        state.accountStatusFilter = "all";
        state.accountPlanFilter = "all";
        if (accSearchInput) accSearchInput.value = "";
        if (clearAccSearchBtn) clearAccSearchBtn.hidden = true;
        if (accDistrictFilter) accDistrictFilter.value = "all";
        document.querySelectorAll("#accountStatusFilters .status-chip").forEach(function (c) {
          c.classList.toggle("active", c.getAttribute("data-account-status") === "all");
        });
        document.querySelectorAll("#accountPlanFilters .plan-filter-chip").forEach(function (c) {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        renderAccountsList();
      });
    }

    const subscriptionSkipBtn = document.getElementById("subscriptionSkipBtn");
    if (subscriptionSkipBtn) subscriptionSkipBtn.addEventListener("click", closeSubscriptionEditor);
    if (closeSubscriptionModalBtn) closeSubscriptionModalBtn.addEventListener("click", closeSubscriptionEditor);
    if (subscriptionModal) {
      subscriptionModal.addEventListener("click", function (e) {
        if (e.target === subscriptionModal) closeSubscriptionEditor();
      });
    }

    const cycleSelectEl = document.getElementById("subscriptionBillingCycleSelect");
    const daysInputEl = document.getElementById("subscriptionDurationDaysInput");
    if (cycleSelectEl) cycleSelectEl.addEventListener("change", syncSubscriptionCycleUI);
    if (daysInputEl) daysInputEl.addEventListener("input", syncSubscriptionCycleUI);

    const activatePkgBtn = document.getElementById("subscriptionActivateBtn");
    const expirePkgBtn = document.getElementById("subscriptionExpireBtn");

    if (activatePkgBtn) {
      activatePkgBtn.addEventListener("click", function () {
        if (!state.editingAccountId || state.actionBusy) return;
        const acc = state.accounts.find(function (a) { return a.id === state.editingAccountId; });
        const pkg = String((document.getElementById("subscriptionPkgSelect") || {}).value || "basic").toLowerCase();
        const cycle = String((document.getElementById("subscriptionBillingCycleSelect") || {}).value || "monthly");
        const customDays = (document.getElementById("subscriptionDurationDaysInput") || {}).value;
        if (!acc) return;

        if (cycle === "custom") {
          const parsed = parseInt(customDays, 10);
          if (!Number.isInteger(parsed) || parsed < 1) {
            showToast("Please enter a valid number of days (minimum 1).", "danger");
            if (daysInputEl) daysInputEl.focus();
            return;
          }
        }

        runAdminAction(async function () {
          activatePkgBtn.disabled = true;
          activatePkgBtn.textContent = "Activating...";
          try {
            await repo.activatePackage(acc, pkg, cycle, customDays);
            await refreshDashboardData();
            openSubscriptionEditor(acc.id);
            showToast(pkg.toUpperCase() + " (" + cycle + ") subscription activated.", "success");
          } finally {
            activatePkgBtn.disabled = false;
            activatePkgBtn.textContent = "Activate Subscription";
          }
        });
      });
    }

    if (expirePkgBtn) {
      expirePkgBtn.addEventListener("click", function () {
        if (!state.editingAccountId) return;
        const acc = state.accounts.find(function (a) { return a.id === state.editingAccountId; });
        if (!acc) return;
        askConfirmation(
          "Expire Subscription",
          "Expire the active subscription for \"" + acc.hotelName + "\" immediately?",
          "Expire Subscription",
          "danger",
          async function () {
            await runAdminAction(async function () {
              await repo.expirePackage(acc);
              await refreshDashboardData();
              openSubscriptionEditor(acc.id);
              showToast("Subscription expired.", "danger");
            });
          }
        );
      });
    }

    if (accountsList) {
      accountsList.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-account]");
        if (card) {
          e.stopPropagation();
          openSubscriptionModalForRestaurant({ id: card.getAttribute("data-open-account") }, { fromHotelSave: false });
        }
      });

      accountsList.addEventListener("keydown", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-account]");
        if (card && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          e.stopPropagation();
          openSubscriptionModalForRestaurant({ id: card.getAttribute("data-open-account") }, { fromHotelSave: false });
        }
      });
    }

    /* Owners Approval List & Before/After Detail Modal */
    const approvalsList = document.getElementById("adminApprovalsList");
    const approvalModal = document.getElementById("approvalDetailModal");
    const closeApprovalModalBtn = document.getElementById("closeApprovalDetailModal");
    const approvalApproveBtn = document.getElementById("approvalApproveBtn");
    const approvalRejectBtn = document.getElementById("approvalRejectBtn");

    function closeApprovalModal() {
      state.activeApprovalId = null;
      closeModal("approvalDetailModal");
    }

    if (closeApprovalModalBtn) closeApprovalModalBtn.addEventListener("click", closeApprovalModal);
    if (approvalModal) {
      approvalModal.addEventListener("click", function (e) {
        if (e.target === approvalModal) closeApprovalModal();
      });
    }

    if (approvalsList) {
      approvalsList.addEventListener("click", async function (e) {
        const btn = e.target.closest("[data-action]");
        if (btn) {
          const action = btn.getAttribute("data-action");
          const approvalId = btn.getAttribute("data-approval-id");

          if (action === "inspect-approval") {
            openApprovalDetailModal(approvalId);
          } else if (action === "approve-item") {
            await runAdminAction(async function () {
              await repo.approveSubmission(approvalId);
              await refreshDashboardData();
              showToast("Submission approved and applied.", "success");
            });
          } else if (action === "reject-item") {
            await runAdminAction(async function () {
              await repo.rejectSubmission(approvalId);
              await refreshDashboardData();
              showToast("Submission rejected.", "danger");
            });
          }
          return;
        }

        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-approval]");
        if (card) openApprovalDetailModal(card.getAttribute("data-open-approval"));
      });

      approvalsList.addEventListener("keydown", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-open-approval]");
        if (card && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          openApprovalDetailModal(card.getAttribute("data-open-approval"));
        }
      });
    }

    if (approvalApproveBtn) {
      approvalApproveBtn.addEventListener("click", async function () {
        if (!state.activeApprovalId) return;
        await runAdminAction(async function () {
          await repo.approveSubmission(state.activeApprovalId);
          closeApprovalModal();
          await refreshDashboardData();
          showToast("Submission approved and applied.", "success");
        });
      });
    }

    if (approvalRejectBtn) {
      approvalRejectBtn.addEventListener("click", async function () {
        if (!state.activeApprovalId) return;
        const reason = String((document.getElementById("approvalRejectReasonInput") || {}).value || "").trim();
        await runAdminAction(async function () {
          await repo.rejectSubmission(state.activeApprovalId);
          closeApprovalModal();
          await refreshDashboardData();
          showToast(reason ? "Submission rejected (note is UI-only until DB persistence is wired)." : "Submission rejected.", "danger");
        });
      });
    }

    /* Confirm Modal */
    const confirmModal = document.getElementById("confirmDeleteModal");
    const closeConfirmBtn = document.getElementById("closeConfirmDeleteModal");
    const cancelConfirmBtn = document.getElementById("cancelDeleteBtn");
    const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

    function closeConfirm() {
      state.pendingConfirmAction = null;
      closeModal("confirmDeleteModal");
    }

    if (closeConfirmBtn) closeConfirmBtn.addEventListener("click", closeConfirm);
    if (cancelConfirmBtn) cancelConfirmBtn.addEventListener("click", closeConfirm);
    if (confirmModal) {
      confirmModal.addEventListener("click", function (e) {
        if (e.target === confirmModal) closeConfirm();
      });
    }
    if (confirmDeleteBtn) {
      confirmDeleteBtn.addEventListener("click", async function () {
        const fn = state.pendingConfirmAction;
        closeConfirm();
        if (typeof fn === "function") {
          try {
            await fn();
          } catch (err) {
            showToast(err && err.message ? err.message : "Action blocked by permissions.", "danger");
          }
        }
      });
    }

    /* Escape Key Handling */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (confirmModal && !confirmModal.hidden) { closeConfirm(); return; }
      if (subscriptionModal && !subscriptionModal.hidden) { closeSubscriptionEditor(); return; }
      if (editRestaurantModal && !editRestaurantModal.hidden) { attemptCloseEditRestaurantModal(); return; }
      if (linkOwnerModal && !linkOwnerModal.hidden) { closeLinkOwnerModal(); return; }
      if (addRestaurantModal && !addRestaurantModal.hidden) { closeAddRestaurantModal(); return; }
      if (dishFormModal && !dishFormModal.hidden) { attemptCloseDishModal(); return; }
      if (approvalModal && !approvalModal.hidden) { closeApprovalModal(); return; }
      if (state.sidebarOpen) { closeSidebar(); }
    });
  }

  async function init() {
    initTheme();
    populateDistrictSelects();
    bindEvents();

    const repo = getRepository();
    try {
      state.session = await repo.getSession();
    } catch (err) {
      state.session = null;
      showAuthError(err && err.message ? err.message : "Unable to restore session.");
    }
    updateAuthUI();

    if (state.session) {
      try {
        switchAdminView("overview");
        await refreshDashboardData();
      } catch (loadErr) {
        showToast(loadErr && loadErr.message ? loadErr.message : "Failed to load live Supabase data.", "danger");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
