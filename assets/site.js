(() => {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
        toggle.focus();
      }
    });
  }

  // Filterable grids and lists (Projects & Publications)
  const filterBars = document.querySelectorAll("[data-filter-root]");
  filterBars.forEach((root) => {
    const buttons = root.querySelectorAll(".filter-btn");
    const items = root.querySelectorAll("[data-category]");
    const countEl = root.querySelector(".filter-count");
    const groups = root.querySelectorAll("[data-pub-group]");

    const applyFilter = (selected) => {
      let visible = 0;
      items.forEach((item) => {
        const cats = (item.getAttribute("data-category") || "").split(/\s+/);
        const match = selected === "all" || cats.includes(selected);
        item.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });

      groups.forEach((group) => {
        const hasVisible = group.querySelector("[data-category]:not(.is-hidden)") !== null;
        group.classList.toggle("is-hidden", !hasVisible);
      });

      if (countEl) {
        const noun = countEl.getAttribute("data-noun") || "items";
        countEl.textContent = `Showing ${visible} ${noun}`;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    applyFilter("all");
  });

  // One-click copy citation with subtle toast notification
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copied";
        showToast("Citation copied to clipboard.");
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch (_err) {
        showToast("Copy unavailable in this browser. Select the text manually.");
      }
    });
  });
})();
