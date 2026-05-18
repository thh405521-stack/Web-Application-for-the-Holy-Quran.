/* ============================================
   READER MANAGER
   Handles Quran reading experience
   ============================================ */

const Reader = {
  currentSurah: 1,
  currentAyah: 1,
  fontSize: 20,
  lineSpace: 1.8,
  focusMode: false,
  readingStartTime: null,

  /**
   * Initialize reader
   */
  initialize: function () {
    const settings = StorageManager.getSettings();
    this.fontSize = settings.fontSize || 20;
    this.lineSpace = settings.lineSpace || 1.8;
    this.bindControls();
  },

  /**
   * Load surah
   */
  loadSurah: async function (surahNumber, scrollToAyah = null) {
    this.currentSurah = surahNumber;
    this.readingStartTime = Date.now();

    // Update selector
    const sel = document.getElementById("surahSelect");
    if (sel) sel.value = surahNumber;

    // Update header
    const surah = QuranData.getSurahByNumber(surahNumber);
    if (surah) {
      document.getElementById("surahName").textContent = surah.name;
      document.getElementById("surahInfo").textContent =
        `${surah.type} · ${surah.ayahCount} آية`;
    }

    // Fetch and render ayahs
    try {
      const ayahs = await this.fetchAyahs(surahNumber);
      this.renderAyahs(ayahs, surahNumber);

      if (scrollToAyah) {
        setTimeout(() => this.scrollToAyah(scrollToAyah), 300);
      }

      // Save position
      await StorageManager.saveReadingPosition(surahNumber, scrollToAyah || 1);
    } catch (err) {
      console.error("Failed to load surah:", err);
      UI.showToast("Failed to load surah. Check connection.", "error");
    }
  },

  /**
   * Fetch ayahs from API
   */
  fetchAyahs: async function (surahNumber) {
    // Check cache first
    const cacheKey = `surah_${surahNumber}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);

    try {
      const res = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-simple,en.asad`,
      );
      const data = await res.json();

      if (data.status === "OK") {
        const arabic = data.data[0].ayahs;
        const english = data.data[1].ayahs;
        const ayahs = arabic.map((a, i) => ({
          number: a.numberInSurah,
          text: a.text,
          translation: english[i]?.text || "",
          surah: surahNumber,
        }));
        localStorage.setItem(cacheKey, JSON.stringify(ayahs));
        return ayahs;
      }
    } catch (e) {
      console.warn("API failed, using mock data");
    }

    // Fallback mock data
    return QuranData.getSurahAyahs
      ? await QuranData.getSurahAyahs(surahNumber)
      : [];
  },

  /**
   * Render ayahs
   */
  renderAyahs: function (ayahs, surahNumber) {
    const container = document.getElementById("ayahsContainer");
    if (!container) return;
    const settings = StorageManager.getSettings();

    // Basmala (except At-Tawbah surah 9 and Al-Fatiha surah 1 which starts with it)
    let basmala = "";
    if (surahNumber !== 9 && surahNumber !== 1) {
      basmala = `<div class="basmala" style="text-align:center; font-family:var(--font-arabic); font-size:${this.fontSize + 4}px; color:var(--accent-secondary); margin:20px 0 32px; letter-spacing:2px;">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>`;
    }

    container.innerHTML =
      basmala +
      ayahs
        .map(
          (a) => `
            <div class="ayah" id="ayah-${a.number}" data-number="${a.number}" data-surah="${surahNumber}" 
                 style="font-size:${this.fontSize}px; line-height:${this.lineSpace};">
                <div class="ayah-number">${a.number}</div>
                <div class="ayah-text-ar" style="font-size:${this.fontSize + 2}px; line-height:${this.lineSpace};">${a.text}</div>
                ${settings.showTranslation ? `<div class="ayah-translation">${a.translation}</div>` : ""}
                <div class="ayah-actions">
                    <button class="ayah-action-btn" data-action="bookmark" data-num="${a.number}" data-text="${encodeURIComponent(a.text)}" data-trans="${encodeURIComponent(a.translation)}">🔖 Bookmark</button>
                    <button class="ayah-action-btn" data-action="copy" data-num="${a.number}" data-text="${encodeURIComponent(a.text)}" data-trans="${encodeURIComponent(a.translation)}">📋 Copy</button>
                    <button class="ayah-action-btn" data-action="share" data-num="${a.number}" data-text="${encodeURIComponent(a.text)}" data-trans="${encodeURIComponent(a.translation)}">📤 Share</button>
                    <button class="ayah-action-btn" data-action="play" data-num="${a.number}">🔊 Play</button>
                </div>
            </div>
        `,
        )
        .join("");

    this.bindAyahActions(surahNumber);
    this.trackReading(ayahs);
  },

  /**
   * Refresh ayahs (re-render with updated settings)
   */
  refreshAyahs: async function () {
    await this.loadSurah(this.currentSurah);
  },

  /**
   * Bind ayah action buttons
   */
  bindAyahActions: function (surahNumber) {
    const container = document.getElementById("ayahsContainer");
    container?.querySelectorAll(".ayah-action-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const { action, num, text, trans } = btn.dataset;
        const decodedText = decodeURIComponent(text || "");
        const decodedTrans = decodeURIComponent(trans || "");

        if (action === "bookmark") {
          await StorageManager.addBookmark(
            surahNumber,
            parseInt(num),
            decodedText,
            decodedTrans,
          );
          UI.showToast("Ayah bookmarked! 🔖", "success");
        } else if (action === "copy") {
          await Utils.copyToClipboard(`${decodedText}\n\n${decodedTrans}`);
          UI.showToast("Copied to clipboard! 📋", "success");
        } else if (action === "share") {
          const surah = QuranData.getSurahByNumber(surahNumber);
          await Utils.share({
            title: `${surah?.name} — Ayah ${num}`,
            text: `${decodedText}\n\n${decodedTrans}\n— ${surah?.englishName} ${surahNumber}:${num}`,
          });
        } else if (action === "play") {
          Audio.playAyah(surahNumber, parseInt(num));
        }
      });
    });

    // Ayah click highlights
    container?.querySelectorAll(".ayah").forEach((ayah) => {
      ayah.addEventListener("click", () => {
        container
          .querySelectorAll(".ayah")
          .forEach((a) => a.classList.remove("active"));
        ayah.classList.add("active");
        this.currentAyah = parseInt(ayah.dataset.number);
        StorageManager.saveReadingPosition(surahNumber, this.currentAyah);
      });
    });
  },

  /**
   * Scroll to specific ayah
   */
  scrollToAyah: function (ayahNumber) {
    const el = document.getElementById(`ayah-${ayahNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("active");
      this.currentAyah = ayahNumber;
    }
  },

  /**
   * Track reading time per ayah using IntersectionObserver
   */
  trackReading: function (ayahs) {
    const observer = new IntersectionObserver(
      async (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const num = parseInt(entry.target.dataset.number);
            const surah = parseInt(entry.target.dataset.surah);
            this.currentAyah = num;
            await StorageManager.addToHistory(surah, num, 3000);
          }
        }
      },
      { threshold: 0.6 },
    );

    document.querySelectorAll(".ayah").forEach((a) => observer.observe(a));
  },

  /**
   * Bind reader controls
   */
  bindControls: function () {
    // Font size
    document.getElementById("fontIncrease")?.addEventListener("click", () => {
      this.fontSize = Math.min(this.fontSize + 2, 36);
      this.updateFontDisplay();
      this.applyFontSettings();
    });
    document.getElementById("fontDecrease")?.addEventListener("click", () => {
      this.fontSize = Math.max(this.fontSize - 2, 14);
      this.updateFontDisplay();
      this.applyFontSettings();
    });

    // Line space
    document
      .getElementById("lineSpaceIncrease")
      ?.addEventListener("click", () => {
        this.lineSpace = Math.min(+(this.lineSpace + 0.1).toFixed(1), 3.0);
        this.updateLineSpaceDisplay();
        this.applyFontSettings();
      });
    document
      .getElementById("lineSpaceDecrease")
      ?.addEventListener("click", () => {
        this.lineSpace = Math.max(+(this.lineSpace - 0.1).toFixed(1), 1.2);
        this.updateLineSpaceDisplay();
        this.applyFontSettings();
      });

    // Focus mode
    document.getElementById("focusMode")?.addEventListener("click", () => {
      this.focusMode = !this.focusMode;
      document
        .getElementById("readerPage")
        ?.classList.toggle("focus-mode", this.focusMode);
      UI.showToast(
        this.focusMode ? "Focus mode on 👁️" : "Focus mode off",
        "info",
        1500,
      );
    });

    // Audio toggle
    document.getElementById("audioToggle")?.addEventListener("click", () => {
      const player = document.getElementById("audioPlayer");
      if (player) {
        const isVisible = player.style.display !== "none";
        player.style.display = isVisible ? "none" : "flex";
        player.style.flexDirection = "column";
      }
    });

    this.updateFontDisplay();
    this.updateLineSpaceDisplay();
  },

  updateFontDisplay: function () {
    const el = document.getElementById("fontSizeDisplay");
    if (el) el.textContent = `${this.fontSize}px`;
    StorageManager.updateSettings({ fontSize: this.fontSize });
  },

  updateLineSpaceDisplay: function () {
    const el = document.getElementById("lineSpaceDisplay");
    if (el) el.textContent = this.lineSpace.toFixed(1);
    StorageManager.updateSettings({ lineSpace: this.lineSpace });
  },

  applyFontSettings: function () {
    document.querySelectorAll(".ayah").forEach((a) => {
      a.style.fontSize = `${this.fontSize}px`;
      a.style.lineHeight = `${this.lineSpace}`;
    });
    document.querySelectorAll(".ayah-text-ar").forEach((a) => {
      a.style.fontSize = `${this.fontSize + 2}px`;
      a.style.lineHeight = `${this.lineSpace}`;
    });
  },
};
