/* ==========================================================================
   MASALA MANOR — Shared Interactive Logic
   Navigation, Scroll Reveals, Menu Filtering, Shortlist & Table Booking
   ========================================================================== */

(function () {
  const STORAGE_PLATE = "masala_manor_plate_v1";
  const STORAGE_BOOKINGS = "masala_manor_bookings_v1";

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("mm-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "mm-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // 1. Navbar scroll state & Mobile Drawer
  function initNavigation() {
    const header = document.querySelector(".site-header");
    if (header && !header.classList.contains("solid")) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 36);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const toggle = document.querySelector(".nav-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const closeBtn = document.querySelector(".drawer-close");
    const backdrop = document.querySelector(".mobile-drawer-backdrop");

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("open");
      document.body.style.overflow = "";
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        drawer.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    if (drawer) {
      drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    }

    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link, .mobile-drawer-links a").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === current || (current === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  // 2. Scroll Reveal
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  // 3. Tasting Plate Shortlist Drawer
  function getPlate() {
    return readStore(STORAGE_PLATE, []);
  }

  function savePlate(items) {
    writeStore(STORAGE_PLATE, items);
    updatePlateBadges();
    renderPlateDrawer();
  }

  function updatePlateBadges() {
    const count = getPlate().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".shortlist-count").forEach((el) => {
      el.textContent = count;
    });
  }

  function addToPlate(dish) {
    const plate = getPlate();
    const existing = plate.find((p) => p.id === dish.id);
    if (existing) {
      existing.qty += 1;
    } else {
      plate.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
    }
    savePlate(plate);
    showToast(`Added ${dish.name} to your tasting plate`);
  }

  function changePlateQty(id, delta) {
    let plate = getPlate();
    const item = plate.find((p) => p.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      plate = plate.filter((p) => p.id !== id);
    }
    savePlate(plate);
  }

  function renderPlateDrawer() {
    const body = document.getElementById("plate-drawer-body");
    const totalEl = document.getElementById("plate-drawer-total");
    if (!body || !totalEl) return;

    const plate = getPlate();
    if (!plate.length) {
      body.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; color: var(--text-muted);">
          <p class="font-serif" style="font-size:1.5rem; color: var(--text-ink); margin-bottom:0.5rem;">Your plate is empty</p>
          <p style="font-size:0.9rem;">Shortlist favorite dishes from our menu to bring along when booking your table.</p>
          <a href="menu.html" class="btn btn-outline btn-sm" style="margin-top:1.25rem;">Explore Menu</a>
        </div>`;
      totalEl.textContent = formatINR(0);
      return;
    }

    let total = 0;
    body.innerHTML = plate
      .map((item) => {
        total += item.price * item.qty;
        return `
          <div class="plate-list-item">
            <div>
              <h4>${item.name}</h4>
              <span>${formatINR(item.price)} each</span>
            </div>
            <div class="plate-qty">
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <strong style="min-width:18px; text-align:center; font-size:0.9rem;">${item.qty}</strong>
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>`;
      })
      .join("");

    totalEl.textContent = formatINR(total);

    body.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        changePlateQty(btn.dataset.qtyId, Number(btn.dataset.delta));
        if (typeof window.__refreshMenuButtons === "function") window.__refreshMenuButtons();
        if (typeof window.__refreshBookingShortlist === "function") window.__refreshBookingShortlist();
      });
    });
  }

  function initPlateDrawer() {
    updatePlateBadges();
    renderPlateDrawer();

    const drawer = document.getElementById("plate-drawer");
    if (!drawer) return;

    const close = () => {
      drawer.classList.remove("open");
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-open-plate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderPlateDrawer();
        drawer.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    drawer.querySelector(".plate-drawer-close")?.addEventListener("click", close);
    drawer.querySelector(".plate-drawer-backdrop")?.addEventListener("click", close);

    document.getElementById("plate-clear-btn")?.addEventListener("click", () => {
      savePlate([]);
      if (typeof window.__refreshMenuButtons === "function") window.__refreshMenuButtons();
      if (typeof window.__refreshBookingShortlist === "function") window.__refreshBookingShortlist();
      showToast("Cleared your tasting plate");
    });
  }

  // 4. Interactive Menu Page
  function initMenuPage() {
    const container = document.getElementById("menu-catalog");
    if (!container || typeof MENU_ITEMS === "undefined") return;

    let activeCategory = "all";
    let activeDiet = "all";
    let searchQuery = "";

    const tabs = document.querySelectorAll(".tab-btn[data-category]");
    const dietPills = document.querySelectorAll(".diet-pill[data-diet]");
    const searchInput = document.getElementById("menu-search");
    const countLabel = document.getElementById("menu-results-count");

    function renderSpice(level) {
      if (!level) return "";
      const dots = Array.from({ length: 3 }, (_, idx) => (idx < level ? "●" : "○")).join("");
      const titles = ["Mild", "Gentle Warmth", "Medium Spice", "Fiery Chettinad"];
      return `<span class="spice-meter" title="${titles[level] || "Medium"}" aria-label="Spice level ${level} of 3">${dots}</span>`;
    }

    function renderBadges(item) {
      const badges = [];
      if (item.signature) badges.push(`<span class="badge badge-sig">Chef's Pick</span>`);
      if (item.tags.includes("vg")) badges.push(`<span class="badge badge-vg">Vegan</span>`);
      else if (item.tags.includes("v")) badges.push(`<span class="badge badge-v">Veg</span>`);
      if (item.tags.includes("gf")) badges.push(`<span class="badge badge-gf">GF</span>`);
      return badges.join("");
    }

    function renderMenu() {
      const q = searchQuery.trim().toLowerCase();
      const plateIds = new Set(getPlate().map((p) => p.id));

      const filtered = MENU_ITEMS.filter((item) => {
        if (activeCategory !== "all" && item.category !== activeCategory) return false;
        if (activeDiet === "v" && !item.tags.includes("v") && !item.tags.includes("vg")) return false;
        if (activeDiet === "vg" && !item.tags.includes("vg")) return false;
        if (activeDiet === "gf" && !item.tags.includes("gf")) return false;
        if (activeDiet === "sig" && !item.signature) return false;
        if (q && !`${item.name} ${item.description}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} dish${filtered.length === 1 ? "" : "es"}`;
      }

      if (!filtered.length) {
        container.innerHTML = `
          <div class="empty-state">
            <h3>No dishes match your filter</h3>
            <p>Try clearing your search or switching dietary preferences to view our full South Indian repertoire.</p>
            <button type="button" class="btn btn-outline btn-sm" id="reset-menu-filters">Reset Filters</button>
          </div>`;
        document.getElementById("reset-menu-filters")?.addEventListener("click", () => {
          activeCategory = "all";
          activeDiet = "all";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          tabs.forEach((t) => t.classList.toggle("active", t.dataset.category === "all"));
          dietPills.forEach((p) => p.classList.toggle("active", p.dataset.diet === "all"));
          renderMenu();
        });
        return;
      }

      const catsToShow = MENU_CATEGORIES.filter((cat) => activeCategory === "all" || cat.id === activeCategory);

      container.innerHTML = catsToShow
        .map((cat) => {
          const items = filtered.filter((i) => i.category === cat.id);
          if (!items.length) return "";
          return `
            <section class="menu-section-block" aria-labelledby="cat-${cat.id}">
              <div class="menu-section-heading">
                <h2 id="cat-${cat.id}">${cat.name}</h2>
                <span>${cat.note}</span>
              </div>
              <div class="menu-grid">
                ${items
                  .map((item) => {
                    const isSaved = plateIds.has(item.id);
                    return `
                      <article class="menu-item-card">
                        <div>
                          <div class="menu-item-top">
                            <div class="menu-item-title-wrap">
                              <h3>${item.name}</h3>
                              ${renderSpice(item.spice)}
                            </div>
                            <span class="menu-item-price">${formatINR(item.price)}</span>
                          </div>
                          <p class="menu-item-desc">${item.description}</p>
                        </div>
                        <div class="menu-item-bottom">
                          <div class="badges-row">${renderBadges(item)}</div>
                          <button type="button" class="add-plate-btn ${isSaved ? "saved" : ""}" data-add-dish="${item.id}">
                            ${isSaved ? "✓ On Plate" : "+ Add to Plate"}
                          </button>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>
            </section>`;
        })
        .join("");

      container.querySelectorAll("[data-add-dish]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dish = MENU_ITEMS.find((i) => i.id === btn.dataset.addDish);
          if (!dish) return;
          addToPlate(dish);
          btn.classList.add("saved");
          btn.textContent = "✓ On Plate";
        });
      });
    }

    window.__refreshMenuButtons = renderMenu;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCategory = tab.dataset.category;
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderMenu();
      });
    });

    dietPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeDiet = pill.dataset.diet;
        dietPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderMenu();
      });
    });

    searchInput?.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderMenu();
    });

    renderMenu();
  }

  // 5. Interactive Table Booking Page (simplified — no seating area picker)
  function initBookingPage() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    const dateInput = document.getElementById("res-date");
    const guestsInput = document.getElementById("res-guests");
    const nameInput = document.getElementById("res-name");
    const phoneInput = document.getElementById("res-phone");
    const emailInput = document.getElementById("res-email");
    const occasionInput = document.getElementById("res-occasion");
    const notesInput = document.getElementById("res-notes");
    const lunchSlotsEl = document.getElementById("lunch-slots");
    const dinnerSlotsEl = document.getElementById("dinner-slots");

    const sumDate = document.getElementById("sum-date");
    const sumTime = document.getElementById("sum-time");
    const sumGuests = document.getElementById("sum-guests");
    const sumOccasion = document.getElementById("sum-occasion");
    const sumShortlistWrap = document.getElementById("sum-shortlist-wrap");
    const sumShortlist = document.getElementById("sum-shortlist");
    const confirmationPanel = document.getElementById("booking-confirmation");
    const bookingFormWrap = document.getElementById("booking-form-wrap");
    const savedListEl = document.getElementById("saved-bookings-list");

    const LUNCH_SLOTS = ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM"];
    const DINNER_SLOTS = ["6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"];

    let selectedTime = "7:30 PM";

    const today = new Date();
    const toISO = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const tomorrow = new Date(today.getTime() + 86400000);
    if (dateInput) {
      dateInput.min = toISO(today);
      dateInput.value = toISO(tomorrow);
    }

    function formatDisplayDate(iso) {
      if (!iso) return "—";
      const [y, m, d] = iso.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      return dt.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    }

    function isSlotUnavailable(dateStr, slot) {
      if (!dateStr) return false;
      const hash = (dateStr + slot).split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      return hash % 11 === 0;
    }

    function renderSlots() {
      const dateStr = dateInput?.value || "";
      const makeBtn = (slot) => {
        const disabled = isSlotUnavailable(dateStr, slot);
        if (disabled && selectedTime === slot) selectedTime = "";
        const cls = `slot-btn${selectedTime === slot ? " selected" : ""}`;
        return `<button type="button" class="${cls}" data-slot="${slot}" ${disabled ? "disabled" : ""}>${slot}</button>`;
      };

      if (lunchSlotsEl) lunchSlotsEl.innerHTML = LUNCH_SLOTS.map(makeBtn).join("");
      if (dinnerSlotsEl) dinnerSlotsEl.innerHTML = DINNER_SLOTS.map(makeBtn).join("");

      form.querySelectorAll(".slot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTime = btn.dataset.slot;
          form.querySelectorAll(".slot-btn").forEach((b) => b.classList.toggle("selected", b === btn));
          setError("err-time", "");
          updateSummary();
        });
      });
    }

    function renderBookingShortlist() {
      if (!sumShortlistWrap || !sumShortlist) return;
      const plate = getPlate();
      if (!plate.length) {
        sumShortlistWrap.style.display = "none";
        return;
      }
      sumShortlistWrap.style.display = "block";
      sumShortlist.innerHTML = plate
        .map((p) => `<li><span>${p.qty}× ${p.name}</span><span>${formatINR(p.price * p.qty)}</span></li>`)
        .join("");
    }
    window.__refreshBookingShortlist = renderBookingShortlist;

    function updateSummary() {
      if (sumDate) sumDate.textContent = formatDisplayDate(dateInput?.value);
      if (sumTime) sumTime.textContent = selectedTime || "Select a time";
      if (sumGuests) {
        const g = Number(guestsInput?.value || 2);
        sumGuests.textContent = `${g} Guest${g === 1 ? "" : "s"}`;
      }
      if (sumOccasion) sumOccasion.textContent = occasionInput?.value || "Casual Dining";
    }

    function setError(id, msg) {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    }

    [dateInput, guestsInput, occasionInput].forEach((el) => {
      el?.addEventListener("change", () => {
        if (el === dateInput) renderSlots();
        updateSummary();
      });
    });

    function renderSavedBookings() {
      if (!savedListEl) return;
      const bookings = readStore(STORAGE_BOOKINGS, []);
      if (!bookings.length) {
        savedListEl.innerHTML = `<p style="font-size:0.88rem; color:var(--text-soft);">You have no upcoming reservations saved on this device.</p>`;
        return;
      }
      savedListEl.innerHTML = bookings
        .map(
          (b) => `
          <div class="saved-booking-item">
            <div>
              <strong>${b.ref} — ${b.name}</strong>
              <div class="saved-booking-meta">${formatDisplayDate(b.date)} · ${b.time} · ${b.guests} guest${b.guests > 1 ? "s" : ""} · ${b.occasion || "Casual Dining"}</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-cancel-ref="${b.ref}">Cancel</button>
          </div>`
        )
        .join("");

      savedListEl.querySelectorAll("[data-cancel-ref]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ref = btn.dataset.cancelRef;
          const remaining = readStore(STORAGE_BOOKINGS, []).filter((b) => b.ref !== ref);
          writeStore(STORAGE_BOOKINGS, remaining);
          renderSavedBookings();
          showToast(`Reservation ${ref} cancelled`);
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = nameInput?.value.trim() || "";
      const phone = phoneInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const date = dateInput?.value || "";

      if (name.length < 2) {
        setError("err-name", "Please enter your full name.");
        valid = false;
      } else setError("err-name", "");

      if (!/^[\d+\-\s()]{7,18}$/.test(phone)) {
        setError("err-phone", "Please enter a valid phone number.");
        valid = false;
      } else setError("err-phone", "");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("err-email", "Please enter a valid email address.");
        valid = false;
      } else setError("err-email", "");

      if (!date) {
        setError("err-date", "Please choose a dining date.");
        valid = false;
      } else setError("err-date", "");

      if (!selectedTime) {
        setError("err-time", "Please select an available time slot.");
        valid = false;
      } else setError("err-time", "");

      if (!valid) {
        showToast("Please check the highlighted reservation fields.");
        return;
      }

      const ref = "MM-" + Math.random().toString(36).substring(2, 6).toUpperCase();
      const reservation = {
        ref,
        name,
        phone,
        email,
        date,
        time: selectedTime,
        guests: Number(guestsInput?.value || 2),
        occasion: occasionInput?.value || "Casual Dining",
        notes: notesInput?.value.trim() || "",
        plate: getPlate()
      };

      const existing = readStore(STORAGE_BOOKINGS, []);
      existing.unshift(reservation);
      writeStore(STORAGE_BOOKINGS, existing);

      if (bookingFormWrap && confirmationPanel) {
        bookingFormWrap.style.display = "none";
        confirmationPanel.style.display = "block";
        document.getElementById("conf-ref").textContent = ref;
        document.getElementById("conf-name").textContent = name;
        document.getElementById("conf-datetime").textContent = `${formatDisplayDate(date)} at ${selectedTime}`;
        document.getElementById("conf-guests").textContent = `${reservation.guests} Guest${reservation.guests > 1 ? "s" : ""}`;
        document.getElementById("conf-occasion").textContent = reservation.occasion;
        confirmationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      renderSavedBookings();
      showToast(`Table confirmed! Ref: ${ref}`);
    });

    document.getElementById("book-another-btn")?.addEventListener("click", () => {
      form.reset();
      if (dateInput) dateInput.value = toISO(tomorrow);
      selectedTime = "7:30 PM";
      renderSlots();
      updateSummary();
      if (bookingFormWrap && confirmationPanel) {
        confirmationPanel.style.display = "none";
        bookingFormWrap.style.display = "block";
      }
    });

    renderSlots();
    updateSummary();
    renderBookingShortlist();
    renderSavedBookings();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollReveal();
    initPlateDrawer();
    initMenuPage();
    initBookingPage();
  });
})();
