/* ============================================
   UI MANAGER
   Handles all UI interactions and rendering
   ============================================ */

const UI = {
    currentPage: 'home',
    theme: 'auto',

    /**
     * Initialize UI
     */
    initialize: function () {
        this.applyTheme();
        this.bindNavigation();
        this.bindSidebar();
        this.bindThemeToggle();
        this.updateStats();
        this.renderRecentSurahs();
        this.renderVerseOfDay();
        this.renderContinueCard();
        this.populateSurahSelector();
        this.applySettings();
        this.bindSettings();
    },

    /**
     * Show page
     */
    showPage: function (pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const page = document.getElementById(pageId + 'Page');
        if (page) {
            page.classList.add('active');
            this.currentPage = pageId;
        }
        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === pageId);
        });
        this.closeSidebar();
    },

    /**
     * Bind navigation
     */
    bindNavigation: function () {
        document.querySelectorAll('[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const page = el.dataset.page;
                this.showPage(page);
                if (page === 'reader') Reader.loadSurah(Reader.currentSurah);
                if (page === 'bookmarks') this.renderBookmarks();
            });
        });

        document.getElementById('backFromReader')?.addEventListener('click', () => {
            this.showPage('home');
        });

        document.getElementById('startFromBeginning')?.addEventListener('click', () => {
            Reader.currentSurah = 1;
            this.showPage('reader');
            Reader.loadSurah(1);
        });

        document.getElementById('randomSurah')?.addEventListener('click', () => {
            const surah = QuranData.getRandomSurah();
            this.showPage('reader');
            Reader.loadSurah(surah.number);
        });

        document.getElementById('openSettings')?.addEventListener('click', () => {
            this.showPage('settings');
        });

        document.getElementById('viewAllRecent')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('reader');
            Reader.loadSurah(1);
        });

        document.getElementById('continueReadingBtn')?.addEventListener('click', () => {
            const pos = StorageManager.getLastReadingPosition();
            this.showPage('reader');
            Reader.loadSurah(pos.surah, pos.ayah);
        });
    },

    /**
     * Bind sidebar
     */
    bindSidebar: function () {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.id = 'sidebarOverlay';
        document.body.appendChild(overlay);

        document.getElementById('menuBtn')?.addEventListener('click', () => {
            sidebar.classList.add('open');
            overlay.classList.add('open');
        });

        document.getElementById('closeSidebar')?.addEventListener('click', () => this.closeSidebar());
        overlay.addEventListener('click', () => this.closeSidebar());
    },

    closeSidebar: function () {
        document.getElementById('sidebar')?.classList.remove('open');
        document.getElementById('sidebarOverlay')?.classList.remove('open');
    },

    /**
     * Theme toggle
     */
    bindThemeToggle: function () {
        const btn = document.getElementById('themeToggle');
        const settings = StorageManager.getSettings();
        this.theme = settings.theme || 'auto';
        this.applyTheme();

        btn?.addEventListener('click', () => {
            const themes = ['light', 'dark', 'auto'];
            const idx = themes.indexOf(this.theme);
            this.theme = themes[(idx + 1) % themes.length];
            this.applyTheme();
            StorageManager.updateSettings({ theme: this.theme });
        });
    },

    applyTheme: function () {
        const html = document.documentElement;
        const btn = document.getElementById('themeToggle');
        const icons = { light: '☀️', dark: '🌙', auto: '🌗' };

        if (this.theme === 'auto') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', this.theme);
        }
        if (btn) btn.querySelector('.icon').textContent = icons[this.theme] || '🌙';
    },

    /**
     * Update stats
     */
    updateStats: async function () {
        try {
            const stats = await StorageManager.getReadingStats();
            const favorites = StorageManager.getFavoriteSurahs();

            document.getElementById('readingStreak').textContent = stats.streak;
            document.getElementById('timeSpent').textContent = Utils.formatTime(Math.floor(stats.totalTime / 1000));
            document.getElementById('ayahsRead').textContent = stats.totalAyahs;
            document.getElementById('favorited').textContent = favorites.length;
        } catch (e) {
            console.error('Stats error:', e);
        }
    },

    /**
     * Render recent surahs (show first 8)
     */
    renderRecentSurahs: function () {
        const container = document.getElementById('recentSurahs');
        if (!container) return;
        const surahs = QuranData.surahs.slice(0, 8);
        container.innerHTML = surahs.map(s => `
            <div class="surah-item" data-surah="${s.number}">
                <div class="surah-number">${s.number}</div>
                <div class="surah-name">${s.name}</div>
                <div class="surah-name-en">${s.englishName}</div>
                <div class="surah-info-small">${s.ayahCount} Ayahs · ${s.type}</div>
            </div>
        `).join('');

        container.querySelectorAll('.surah-item').forEach(item => {
            item.addEventListener('click', () => {
                const num = parseInt(item.dataset.surah);
                this.showPage('reader');
                Reader.loadSurah(num);
            });
        });
    },

    /**
     * Verse of the day
     */
    renderVerseOfDay: function () {
        const v = QuranData.getVerseOfDay();
        const ayahs = [
            { ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', en: 'In the name of Allah, the Most Gracious, the Most Merciful' },
            { ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', en: 'All praise is due to Allah, Lord of the Worlds' },
            { ar: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', en: 'Indeed, with hardship comes ease' },
            { ar: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', en: 'And whoever relies upon Allah – then He is sufficient for him' },
        ];
        const idx = new Date().getDate() % ayahs.length;
        const ayah = ayahs[idx];

        const dateEl = document.getElementById('verseDate');
        const textEl = document.getElementById('verseText');
        const transEl = document.getElementById('verseTranslation');
        const srcEl = document.getElementById('verseSource');

        if (dateEl) dateEl.textContent = typeof getHijriDate === 'function' ? getHijriDate() : new Date().toLocaleDateString('ar-EG');
        if (textEl) textEl.textContent = ayah.ar;
        if (transEl) transEl.textContent = ayah.en;
        if (srcEl) srcEl.textContent = `${v.surahEnglish} — Surah ${v.surah}`;

        document.getElementById('shareVerseBtn')?.addEventListener('click', async () => {
            const text = `${ayah.ar}\n\n${ayah.en}\n— ${v.surahEnglish}`;
            const shared = await Utils.share({ title: 'Verse of the Day', text });
            if (!shared) {
                await Utils.copyToClipboard(text);
                this.showToast('Verse copied to clipboard!', 'success');
            }
        });
    },

    /**
     * Continue card
     */
    renderContinueCard: function () {
        const pos = StorageManager.getLastReadingPosition();
        const card = document.getElementById('continueCard');
        if (!card) return;

        if (pos && pos.surah > 1 || (pos && pos.ayah > 1)) {
            const surah = QuranData.getSurahByNumber(pos.surah);
            if (surah) {
                card.style.display = 'block';
                const el = document.getElementById('continueSurah');
                const ayahEl = document.getElementById('continueAyah');
                if (el) el.textContent = `${surah.name} — ${surah.englishName}`;
                if (ayahEl) ayahEl.textContent = `Ayah ${pos.ayah}`;
            }
        }
    },

    /**
     * Populate surah dropdown
     */
    populateSurahSelector: function () {
        const sel = document.getElementById('surahSelect');
        if (!sel) return;
        sel.innerHTML = QuranData.surahs.map(s =>
            `<option value="${s.number}">${s.number}. ${s.name} — ${s.englishName}</option>`
        ).join('');
        sel.addEventListener('change', () => {
            Reader.loadSurah(parseInt(sel.value));
        });
    },

    /**
     * Render bookmarks
     */
    renderBookmarks: async function () {
        const container = document.getElementById('bookmarksList');
        if (!container) return;
        const bookmarks = await StorageManager.getBookmarks();
        if (bookmarks.length === 0) {
            container.innerHTML = `
                <div class="card" style="text-align:center; padding:60px;">
                    <div style="font-size:60px; margin-bottom:16px;">🔖</div>
                    <h3 style="margin-bottom:8px;">No Bookmarks Yet</h3>
                    <p style="color:var(--text-secondary);">Tap the bookmark icon while reading to save ayahs.</p>
                </div>`;
            return;
        }
        container.innerHTML = bookmarks.map(b => {
            const surah = QuranData.getSurahByNumber(b.surah);
            return `
                <div class="bookmark-item" data-id="${b.id}">
                    <div class="bookmark-header">
                        <span class="bookmark-surah">${surah?.name || ''} — Ayah ${b.ayah}</span>
                        <span class="bookmark-date">${new Date(b.timestamp).toLocaleDateString('ar-EG')}</span>
                    </div>
                    <p class="bookmark-text-ar">${b.text}</p>
                    <p class="bookmark-translation">${b.translation}</p>
                    <div style="display:flex; gap:8px; margin-top:12px;">
                        <button class="ayah-action-btn goto-bookmark" data-surah="${b.surah}" data-ayah="${b.ayah}">📖 Read</button>
                        <button class="ayah-action-btn remove-bookmark" data-id="${b.id}">🗑️ Remove</button>
                    </div>
                </div>`;
        }).join('');

        container.querySelectorAll('.goto-bookmark').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showPage('reader');
                Reader.loadSurah(parseInt(btn.dataset.surah), parseInt(btn.dataset.ayah));
            });
        });

        container.querySelectorAll('.remove-bookmark').forEach(btn => {
            btn.addEventListener('click', async () => {
                await StorageManager.removeBookmark(parseInt(btn.dataset.id));
                this.renderBookmarks();
                this.showToast('Bookmark removed', 'success');
            });
        });
    },

    /**
     * Apply saved settings to UI
     */
    applySettings: function () {
        const s = StorageManager.getSettings();
        const showTransEl = document.getElementById('showTranslation');
        const showTafsirEl = document.getElementById('showTafsir');
        const autoSaveEl = document.getElementById('autoSave');
        const notifEl = document.getElementById('enableNotifications');
        const fontFamilyEl = document.getElementById('fontFamily');
        const transLangEl = document.getElementById('translationLang');

        if (showTransEl) showTransEl.checked = s.showTranslation;
        if (showTafsirEl) showTafsirEl.checked = s.showTafsir;
        if (autoSaveEl) autoSaveEl.checked = s.autoSave;
        if (notifEl) notifEl.checked = s.enableNotifications;
        if (fontFamilyEl) fontFamilyEl.value = s.fontFamily;
        if (transLangEl) transLangEl.value = 'en';

        // Theme buttons
        document.querySelectorAll('.theme-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === s.theme);
        });
    },

    /**
     * Bind settings interactions
     */
    bindSettings: function () {
        document.querySelectorAll('.theme-option').forEach(btn => {
            btn.addEventListener('click', () => {
                this.theme = btn.dataset.theme;
                this.applyTheme();
                StorageManager.updateSettings({ theme: this.theme });
                document.querySelectorAll('.theme-option').forEach(b => b.classList.toggle('active', b === btn));
            });
        });

        ['showTranslation', 'showTafsir', 'autoSave', 'enableNotifications'].forEach(id => {
            document.getElementById(id)?.addEventListener('change', (e) => {
                StorageManager.updateSettings({ [id]: e.target.checked });
                if (id === 'showTranslation' || id === 'showTafsir') Reader.refreshAyahs();
            });
        });

        document.getElementById('clearCache')?.addEventListener('click', async () => {
            if (confirm('Clear all cached data? This will remove offline content.')) {
                await StorageManager.clearAllData();
                this.showToast('Cache cleared successfully', 'success');
            }
        });
    },

    /**
     * Toast notifications
     */
    showToast: function (message, type = 'info', duration = 3000) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('removing');
            toast.addEventListener('animationend', () => toast.remove());
        }, duration);
    },

    /**
     * Hide loading screen
     */
    hideLoadingScreen: function () {
        const screen = document.getElementById('loadingScreen');
        if (screen) {
            screen.classList.add('hidden');
            setTimeout(() => screen.remove(), 600);
        }
    }
};