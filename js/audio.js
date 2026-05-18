/* ============================================
   AUDIO MANAGER
   Handles Quran recitation audio
   ============================================ */

const Audio = {
    player: null,
    currentSurah: 1,
    currentAyah: 1,
    isPlaying: false,
    speed: 1.0,
    reciter: 'ar.alafasy', // Mishary Al-Afasy on alquran.cloud

    /**
     * Initialize
     */
    initialize: function () {
        this.player = new window.Audio();
        this.bindPlayerControls();
        this.player.addEventListener('timeupdate', () => this.updateProgress());
        this.player.addEventListener('ended', () => this.onEnded());
        this.player.addEventListener('error', () => UI.showToast('Audio not available', 'error'));

        if ('mediaSession' in navigator) {
            navigator.mediaSession.setActionHandler('play', () => this.play());
            navigator.mediaSession.setActionHandler('pause', () => this.pause());
            navigator.mediaSession.setActionHandler('nexttrack', () => this.playNext());
        }
    },

    /**
     * Play specific ayah
     */
    playAyah: function (surahNumber, ayahNumber) {
        this.currentSurah = surahNumber;
        this.currentAyah = ayahNumber;
        // Format: https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3
        // (surah ayah global number needed, approximate)
        const surah = QuranData.getSurahByNumber(surahNumber);
        const ayahGlobal = this.getGlobalAyahNumber(surahNumber, ayahNumber);
        const url = `https://cdn.islamic.network/quran/audio/128/${this.reciter}/${ayahGlobal}.mp3`;

        this.player.src = url;
        this.player.playbackRate = this.speed;
        this.player.play().catch(() => {
            UI.showToast('Audio playback failed', 'error');
        });
        this.isPlaying = true;
        this.updatePlayBtn();

        const nameEl = document.getElementById('audioReciterName');
        if (nameEl) nameEl.textContent = `${surah?.name || ''} — Ayah ${ayahNumber}`;

        if ('mediaSession' in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: `Ayah ${ayahNumber}`,
                artist: 'Mishary Al-Afasy',
                album: surah?.englishName || 'Quran',
            });
        }
    },

    /**
     * Play current
     */
    play: function () {
        this.player.play();
        this.isPlaying = true;
        this.updatePlayBtn();
    },

    /**
     * Pause current
     */
    pause: function () {
        this.player.pause();
        this.isPlaying = false;
        this.updatePlayBtn();
    },

    /**
     * Play next ayah
     */
    playNext: function () {
        const surah = QuranData.getSurahByNumber(this.currentSurah);
        if (surah && this.currentAyah < surah.ayahCount) {
            this.playAyah(this.currentSurah, this.currentAyah + 1);
        } else if (this.currentSurah < 114) {
            this.playAyah(this.currentSurah + 1, 1);
        }
    },

    onEnded: function () {
        this.isPlaying = false;
        this.updatePlayBtn();
    },

    /**
     * Update progress bar
     */
    updateProgress: function () {
        if (!this.player.duration) return;
        const pct = (this.player.currentTime / this.player.duration) * 100;
        const bar = document.getElementById('audioProgressBar');
        if (bar) bar.style.width = `${pct}%`;

        const timeEl = document.getElementById('audioTime');
        if (timeEl) {
            const cur = this.formatTime(this.player.currentTime);
            const dur = this.formatTime(this.player.duration);
            timeEl.textContent = `${cur} / ${dur}`;
        }
    },

    formatTime: function (secs) {
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    },

    updatePlayBtn: function () {
        const btn = document.getElementById('audioPlay');
        if (btn) btn.textContent = this.isPlaying ? '⏸️' : '▶️';
    },

    /**
     * Bind controls
     */
    bindPlayerControls: function () {
        document.getElementById('audioPlay')?.addEventListener('click', () => {
            if (this.isPlaying) this.pause(); else this.play();
        });

        document.getElementById('audioNext')?.addEventListener('click', () => this.playNext());

        document.getElementById('audioSpeed')?.addEventListener('click', (e) => {
            const speeds = [0.75, 1.0, 1.25, 1.5];
            const idx = speeds.indexOf(this.speed);
            this.speed = speeds[(idx + 1) % speeds.length];
            this.player.playbackRate = this.speed;
            e.target.textContent = `${this.speed}x`;
        });

        document.getElementById('audioProgressBar')?.parentElement?.addEventListener('click', (e) => {
            if (!this.player.duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            this.player.currentTime = pct * this.player.duration;
        });
    },

    /**
     * Get global ayah number (1-6236)
     */
    getGlobalAyahNumber: function (surahNumber, ayahNumber) {
        let global = 0;
        for (let i = 1; i < surahNumber; i++) {
            const s = QuranData.getSurahByNumber(i);
            if (s) global += s.ayahCount;
        }
        return global + ayahNumber;
    }
};

// Override window.Audio to avoid collision
window.AudioManager = Audio;