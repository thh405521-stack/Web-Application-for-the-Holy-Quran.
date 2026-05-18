/* ============================================
   SEARCH MANAGER
   Handles search functionality
   ============================================ */

const Search = {
  isOpen: false,
  debounceTimer: null,

  /**
   * Initialize search
   */
  initialize: function () {
    this.bindSearch();
  },

  /**
   * Bind search events
   */
  bindSearch: function () {
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");

    document
      .getElementById("searchBtn")
      ?.addEventListener("click", () => this.open());
    document
      .getElementById("closeSearch")
      ?.addEventListener("click", () => this.close());

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.close();
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        this.open();
      }
    });

    input?.addEventListener("input", () => {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = setTimeout(() => {
        this.performSearch(input.value.trim());
      }, 300);
    });
  },

  open: function () {
    const modal = document.getElementById("searchModal");
    if (modal) {
      modal.classList.add("open");
      this.isOpen = true;
      document.getElementById("searchInput")?.focus();
    }
  },

  close: function () {
    const modal = document.getElementById("searchModal");
    if (modal) {
      modal.classList.remove("open");
      this.isOpen = false;
      document.getElementById("searchInput").value = "";
      document.getElementById("searchResults").innerHTML = "";
    }
  },

  /**
   * Perform search
   */
  performSearch: async function (query) {
    const container = document.getElementById("searchResults");
    if (!container) return;

    if (!query || query.length < 2) {
      container.innerHTML =
        '<p style="color:var(--text-tertiary); text-align:center; padding:20px;">Type to search surahs...</p>';
      return;
    }

    container.innerHTML =
      '<p style="color:var(--text-tertiary); text-align:center; padding:20px;">Searching...</p>';

    try {
      const results = await QuranData.search(query);

      if (results.length === 0) {
        container.innerHTML = `<p style="color:var(--text-tertiary); text-align:center; padding:20px;">No results found for "${query}"</p>`;
        return;
      }

      container.innerHTML = results
        .map((r) => {
          if (r.type === "surah") {
            return `
                        <div class="search-result" data-surah="${r.surah.number}">
                            <div class="search-result-title">${r.surah.name} — ${r.surah.englishName}</div>
                            <div class="search-result-text">Surah ${r.surah.number} · ${r.surah.ayahCount} Ayahs · ${r.surah.type}</div>
                        </div>`;
          }
          return "";
        })
        .join("");

      container.querySelectorAll(".search-result[data-surah]").forEach((el) => {
        el.addEventListener("click", () => {
          const num = parseInt(el.dataset.surah);
          this.close();
          UI.showPage("reader");
          Reader.loadSurah(num);
        });
      });
    } catch (e) {
      container.innerHTML =
        '<p style="color:var(--accent-warm); text-align:center; padding:20px;">Search failed. Try again.</p>';
    }
  },
};
