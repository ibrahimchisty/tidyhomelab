/**
 * TidyHomeLab — Client-side interactivity
 * - Renders curated finds & guide cards from data/products.js
 * - Filters by category, budget tier, and live search
 * - Safely appends Amazon Associates tag from data/config.js
 * - Powers guide inline product cards, mobile menu, newsletter & email copy
 */
(function () {
  const config = window.SITE_CONFIG || {};
  const products = window.PRODUCTS || [];
  const guides = window.GUIDES || [];

  // Determine relative asset prefix for pages inside /guides/
  const basePrefix = document.body.dataset.base || "";

  function resolvePath(relPath) {
    if (!relPath) return "";
    if (/^https?:\/\//i.test(relPath)) return relPath;
    return basePrefix + relPath;
  }

  function buildAffiliateUrl(rawUrl) {
    if (!rawUrl) return "#";
    try {
      const url = new URL(rawUrl);
      const host = url.hostname.toLowerCase();
      // Short links (amzn.to, link.amazon) already embed your Associates tag
      if (host === "amzn.to" || host === "link.amazon") {
        return rawUrl;
      }
      const tag = config.amazonTag;
      if (tag && tag !== "" && !url.searchParams.has("tag")) {
        url.searchParams.set("tag", tag);
      }
      return url.toString();
    } catch {
      return rawUrl;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Hydrate disclosure text placeholders if present
  document.querySelectorAll("[data-disclosure-short]").forEach((el) => {
    el.textContent = config.shortDisclosure || "";
  });
  document.querySelectorAll("[data-disclosure-full]").forEach((el) => {
    el.textContent = config.fullDisclosure || "";
  });
  document.querySelectorAll("[data-price-note]").forEach((el) => {
    el.textContent = config.priceNote || "";
  });
  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    const email = config.contactEmail || "hello@tidyhomelab.com";
    if (el.tagName === "A") {
      el.href = "mailto:" + email;
    }
    el.textContent = email;
  });

  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "Close" : "Menu";
    });
  }

  // Render Editorial Guides Grid (Home page)
  const guidesGrid = document.getElementById("guides-grid");
  if (guidesGrid && guides.length) {
    guidesGrid.innerHTML = guides
      .map(
        (g, idx) => `
      <article class="guide-card${idx === 0 && guides.length >= 3 && guides.length % 2 === 1 ? " guide-card-featured" : ""}">
        <a href="${resolvePath(g.slug)}" class="guide-media" aria-label="Read ${escapeHtml(g.title)}">
          <img src="${resolvePath(g.image)}" alt="${escapeHtml(g.imageAlt)}" loading="${idx === 0 ? "eager" : "lazy"}" />
        </a>
        <div class="guide-body">
          <span class="eyebrow">${escapeHtml(g.eyebrow)}</span>
          <h3><a href="${resolvePath(g.slug)}">${escapeHtml(g.title)}</a></h3>
          <p>${escapeHtml(g.excerpt)}</p>
          <div class="guide-footer">
            <span>${escapeHtml(g.readTime)}</span>
            <a href="${resolvePath(g.slug)}" class="read-cta">Read guide →</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // Render Filterable Curated Finds Grid (Home page)
  const productsGrid = document.getElementById("products-grid");
  const categoryTabs = document.getElementById("category-tabs");
  const budgetSelect = document.getElementById("budget-filter");
  const searchInput = document.getElementById("search-input");
  const countLabel = document.getElementById("finds-count");

  let state = {
    category: "All",
    budget: "all",
    query: ""
  };

  function renderProducts() {
    if (!productsGrid) return;

    const q = state.query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const catMatch = state.category === "All" || p.category === state.category;
      const budgetMatch = state.budget === "all" || p.budgetTier === state.budget;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.whyPicked.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && budgetMatch && queryMatch;
    });

    if (countLabel) {
      countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "find" : "finds"}`;
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state">
          <p><strong>No matching finds yet.</strong></p>
          <p>Try clearing your search or choosing a different category.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset filters</button>
        </div>`;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state = { category: "All", budget: "all", query: "" };
          if (searchInput) searchInput.value = "";
          if (budgetSelect) budgetSelect.value = "all";
          updateActiveTab("All");
          renderProducts();
        });
      }
      return;
    }

    productsGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" id="product-${escapeHtml(p.id)}">
        <div class="product-media">
          <img src="${resolvePath(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="eyebrow">${escapeHtml(p.category)}</span>
            <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="product-why">${escapeHtml(p.whyPicked)}</p>
          <p class="product-best"><strong>Best for:</strong> ${escapeHtml(p.bestFor)}</p>
          <div class="product-actions">
            <a
              href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
              class="btn btn-primary btn-sm btn-full"
              target="_blank"
              rel="nofollow sponsored noopener"
            >Check Live Price on Amazon ↗</a>
            <button
              type="button"
              class="btn-ghost-link"
              data-quickview="${escapeHtml(p.id)}"
            >Quick details</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function updateActiveTab(cat) {
    if (!categoryTabs) return;
    categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const isMatch = btn.dataset.category === cat;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  if (categoryTabs) {
    const categories = ["All", ...new Set(products.map((p) => p.category))];
    categoryTabs.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="tab-btn ${cat === "All" ? "active" : ""}"
        data-category="${escapeHtml(cat)}"
        aria-pressed="${cat === "All"}"
      >${cat === "All" ? "All Finds" : escapeHtml(cat)}</button>`
      )
      .join("");

    categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      updateActiveTab(state.category);
      renderProducts();
    });
  }

  // Deep-link category links in header/footer
  document.querySelectorAll("[data-jump-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.jumpCategory;
      if (cat && productsGrid) {
        state.category = cat;
        updateActiveTab(cat);
        renderProducts();
      }
    });
  });

  if (budgetSelect) {
    budgetSelect.addEventListener("change", (e) => {
      state.budget = e.target.value;
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProducts();
    });
  }

  renderProducts();

  // Render Inline Product Cards inside guide pages
  document.querySelectorAll("[data-embed-product]").forEach((slot) => {
    const id = slot.dataset.embedProduct;
    const p = products.find((item) => item.id === id);
    if (!p) return;

    const bullets = (p.features || [])
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join("");

    slot.innerHTML = `
      <aside class="inline-product" aria-label="${escapeHtml(p.title)}">
        <div class="inline-product-img">
          <img src="${resolvePath(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
        </div>
        <div>
          <div class="product-meta-row">
            <span class="eyebrow">${escapeHtml(p.category)}</span>
            <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.whyPicked)}</p>
          <ul>${bullets}</ul>
          <a
            href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
            class="btn btn-primary btn-sm"
            target="_blank"
            rel="nofollow sponsored noopener"
          >Check Live Price on Amazon ↗</a>
        </div>
      </aside>`;
  });

  // Newsletter form (static site preview handler)
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const status = document.getElementById("newsletter-status");
      if (!emailInput || !status) return;
      const value = emailInput.value.trim();
      if (!value || !value.includes("@")) {
        status.textContent = "Please enter a valid email address.";
        return;
      }
      status.textContent =
        "Thanks! This static preview saved no data — connect MailerLite or Buttondown when you launch.";
      emailInput.value = "";
    });
  }

  // Copy email button on Contact page
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = config.contactEmail || "hello@tidyhomelab.com";
      try {
        await navigator.clipboard.writeText(email);
        const old = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = old), 1800);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  // Interactive article checklists (saved locally in browser)
  document.querySelectorAll("[data-checklist]").forEach((listEl) => {
    const key = "tidyhomelab_check_" + listEl.dataset.checklist;
    const boxes = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
    const progressEl = document.getElementById("checklist-progress");

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      saved = [];
    }

    function syncProgress() {
      let done = 0;
      boxes.forEach((box, i) => {
        const row = box.closest(".check-row");
        if (box.checked) {
          done += 1;
          if (row) row.classList.add("done");
        } else if (row) {
          row.classList.remove("done");
        }
        saved[i] = box.checked;
      });
      if (progressEl) {
        progressEl.textContent =
          done === boxes.length
            ? `All ${done} done — you're ready to shop smart!`
            : `${done} of ${boxes.length} checked`;
      }
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // Ignore storage errors in private browsing
      }
    }

    boxes.forEach((box, i) => {
      if (saved[i]) box.checked = true;
      box.addEventListener("change", syncProgress);
    });
    syncProgress();
  });

  // Dynamic hero counts
  const statGuides = document.getElementById("stat-guides");
  const statProducts = document.getElementById("stat-products");
  if (statGuides) statGuides.textContent = String(guides.length);
  if (statProducts) statProducts.textContent = String(products.length);

  // Quick View Product Modal (Homepage)
  const qvBackdrop = document.getElementById("quickview-backdrop");
  const qvContent = document.getElementById("qv-content");
  const qvClose = document.getElementById("qv-close");

  function closeQuickView() {
    if (!qvBackdrop) return;
    qvBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function openQuickView(prodId) {
    if (!qvBackdrop || !qvContent) return;
    const p = products.find((item) => item.id === prodId);
    if (!p) return;
    const bullets = (p.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    const guideSlug = p.guides && p.guides[0] ? `guides/${p.guides[0]}` : "";
    const guideBtn = guideSlug
      ? `<a href="${escapeHtml(resolvePath(guideSlug))}" class="btn btn-secondary btn-sm">Read Full Guide</a>`
      : "";

    qvContent.innerHTML = `
      <div class="qv-media">
        <img src="${escapeHtml(resolvePath(p.image))}" alt="${escapeHtml(p.imageAlt)}" />
      </div>
      <div class="qv-body">
        <div class="product-meta-row">
          <span class="eyebrow">${escapeHtml(p.category)}</span>
          <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
        </div>
        <h3 id="qv-title">${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.whyPicked)}</p>
        <ul>${bullets}</ul>
        <p class="product-best" style="border:none;padding:0;margin-bottom:1.1rem;"><strong>Best for:</strong> ${escapeHtml(p.bestFor)}</p>
        <div class="qv-buttons">
          <a
            href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
            class="btn btn-primary btn-sm"
            target="_blank"
            rel="nofollow sponsored noopener"
          >Check Live Price on Amazon ↗</a>
          ${guideBtn}
        </div>
      </div>`;
    qvBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (qvClose) qvClose.focus();
  }

  if (productsGrid && qvBackdrop) {
    productsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quickview]");
      if (btn) openQuickView(btn.dataset.quickview);
    });
    if (qvClose) qvClose.addEventListener("click", closeQuickView);
    qvBackdrop.addEventListener("click", (e) => {
      if (e.target === qvBackdrop) closeQuickView();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !qvBackdrop.hidden) closeQuickView();
    });
  }

  // Smooth scroll-reveal for editorial sections (threshold: 0 prevents tall sections from staying hidden on mobile)
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    function revealVisible() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 60) {
          el.classList.add("is-visible");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 60) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px 40px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
      window.addEventListener("scroll", revealVisible, { passive: true });
      revealVisible();
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Reading progress bar on guide/article pages
  if (document.querySelector(".article-cover")) {
    const bar = document.createElement("div");
    bar.className = "read-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    function updateBar() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct + "%";
    }
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
  }
})();
