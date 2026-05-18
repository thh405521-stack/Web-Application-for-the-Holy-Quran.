/* ============================================
   STORAGE MANAGER
   LocalStorage & IndexedDB for offline support
   ============================================ */

const StorageManager = {
    // Database configuration
    dbName: 'QuranDB',
    dbVersion: 1,
    db: null,

    /**
     * Initialize IndexedDB
     */
    initDB: async function() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Create object stores
                if (!db.objectStoreNames.contains('bookmarks')) {
                    db.createObjectStore('bookmarks', { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('history')) {
                    db.createObjectStore('history', { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('readingSession')) {
                    db.createObjectStore('readingSession', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('cache')) {
                    db.createObjectStore('cache', { keyPath: 'url' });
                }
            };
        });
    },

    /**
     * LocalStorage methods
     */
    local: {
        get: (key, defaultValue = null) => {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        },

        set: (key, value) => {
            localStorage.setItem(key, JSON.stringify(value));
        },

        remove: (key) => {
            localStorage.removeItem(key);
        },

        clear: () => {
            localStorage.clear();
        },

        keys: () => {
            return Object.keys(localStorage);
        }
    },

    /**
     * Get from IndexedDB
     */
    get: async function(store, key) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readonly');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.get(key);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    },

    /**
     * Get all from IndexedDB store
     */
    getAll: async function(store) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readonly');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.getAll();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    },

    /**
     * Add to IndexedDB
     */
    add: async function(store, value) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readwrite');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.add(value);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    },

    /**
     * Put to IndexedDB
     */
    put: async function(store, value) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readwrite');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.put(value);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    },

    /**
     * Delete from IndexedDB
     */
    delete: async function(store, key) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readwrite');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.delete(key);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve();
        });
    },

    /**
     * Clear store
     */
    clearStore: async function(store) {
        const db = this.db || await this.initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([store], 'readwrite');
            const objectStore = transaction.objectStore(store);
            const request = objectStore.clear();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve();
        });
    },

    /**
     * READING SESSION MANAGEMENT
     */
    
    /**
     * Save current reading position
     */
    saveReadingPosition: async function(surah, ayah, timestamp = Date.now()) {
        this.local.set('lastReadingPosition', {
            surah,
            ayah,
            timestamp
        });
    },

    /**
     * Get last reading position
     */
    getLastReadingPosition: function() {
        return this.local.get('lastReadingPosition', { surah: 1, ayah: 1 });
    },

    /**
     * BOOKMARKS MANAGEMENT
     */

    /**
     * Add bookmark
     */
    addBookmark: async function(surah, ayah, text, translation) {
        const bookmark = {
            surah,
            ayah,
            text,
            translation,
            timestamp: Date.now(),
            color: 'yellow' // default color
        };
        return await this.add('bookmarks', bookmark);
    },

    /**
     * Get all bookmarks
     */
    getBookmarks: async function() {
        return await this.getAll('bookmarks');
    },

    /**
     * Remove bookmark
     */
    removeBookmark: async function(id) {
        await this.delete('bookmarks', id);
    },

    /**
     * READING HISTORY
     */

    /**
     * Add to history
     */
    addToHistory: async function(surah, ayah, duration) {
        const entry = {
            surah,
            ayah,
            duration,
            timestamp: Date.now()
        };
        return await this.add('history', entry);
    },

    /**
     * Get history
     */
    getHistory: async function(limit = 50) {
        const all = await this.getAll('history');
        return all.slice(-limit).reverse();
    },

    /**
     * Get reading statistics
     */
    getReadingStats: async function() {
        const history = await this.getHistory(1000);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const stats = {
            totalTime: 0,
            totalAyahs: 0,
            todayTime: 0,
            todayAyahs: 0,
            streak: 0,
            lastReadDate: null
        };

        history.forEach(entry => {
            stats.totalTime += entry.duration;
            stats.totalAyahs++;

            const entryDate = new Date(entry.timestamp);
            if (entryDate >= today) {
                stats.todayTime += entry.duration;
                stats.todayAyahs++;
            }
        });

        // Calculate streak
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        let streak = 0;

        while (true) {
            const dayStart = currentDate.getTime();
            const dayEnd = dayStart + 86400000;
            
            const dayEntries = history.filter(e => e.timestamp >= dayStart && e.timestamp < dayEnd);
            if (dayEntries.length === 0 && streak > 0) break;
            if (dayEntries.length > 0) streak++;

            currentDate.setDate(currentDate.getDate() - 1);
        }

        stats.streak = streak;
        if (history.length > 0) {
            stats.lastReadDate = new Date(history[0].timestamp);
        }

        return stats;
    },

    /**
     * FAVORITES MANAGEMENT
     */

    /**
     * Add favorite surah
     */
    addFavoriteSurah: function(surahNumber) {
        const favorites = this.local.get('favoriteSurahs', []);
        if (!favorites.includes(surahNumber)) {
            favorites.push(surahNumber);
            this.local.set('favoriteSurahs', favorites);
        }
    },

    /**
     * Remove favorite surah
     */
    removeFavoriteSurah: function(surahNumber) {
        const favorites = this.local.get('favoriteSurahs', []);
        const index = favorites.indexOf(surahNumber);
        if (index > -1) {
            favorites.splice(index, 1);
            this.local.set('favoriteSurahs', favorites);
        }
    },

    /**
     * Get favorite surahs
     */
    getFavoriteSurahs: function() {
        return this.local.get('favoriteSurahs', []);
    },

    /**
     * SETTINGS MANAGEMENT
     */

    /**
     * Get settings
     */
    getSettings: function() {
        const defaults = {
            theme: 'auto',
            fontSize: 16,
            lineSpace: 1.5,
            showTranslation: true,
            showTafsir: false,
            autoSave: true,
            enableNotifications: true,
            selectedReciter: 1,
            selectedTranslation: 1,
            fontFamily: 'cairo'
        };
        return Utils.mergeObjects(defaults, this.local.get('settings', {}));
    },

    /**
     * Update settings
     */
    updateSettings: function(updates) {
        const current = this.getSettings();
        const updated = Utils.mergeObjects(current, updates);
        this.local.set('settings', updated);
        return updated;
    },

    /**
     * CACHE MANAGEMENT
     */

    /**
     * Cache response
     */
    cacheResponse: async function(url, response) {
        const cacheData = {
            url,
            data: response,
            timestamp: Date.now()
        };
        await this.put('cache', cacheData);
    },

    /**
     * Get cached response
     */
    getCachedResponse: async function(url, maxAge = 86400000) {
        const cached = await this.get('cache', url);
        if (cached && (Date.now() - cached.timestamp) < maxAge) {
            return cached.data;
        }
        return null;
    },

    /**
     * Clear old cache
     */
    clearOldCache: async function(maxAge = 604800000) {
        const all = await this.getAll('cache');
        const now = Date.now();
        
        for (const item of all) {
            if ((now - item.timestamp) > maxAge) {
                await this.delete('cache', item.url);
            }
        }
    },

    /**
     * Get storage usage
     */
    getStorageUsage: async function() {
        if (navigator.storage && navigator.storage.estimate) {
            return await navigator.storage.estimate();
        }
        return null;
    },

    /**
     * Clear all data
     */
    clearAllData: async function() {
        this.local.clear();
        await this.clearStore('bookmarks');
        await this.clearStore('history');
        await this.clearStore('readingSession');
        await this.clearStore('cache');
    }
};

// Initialize database on page load
window.addEventListener('load', async () => {
    try {
        await StorageManager.initDB();
        console.log('Storage manager initialized');
    } catch (err) {
        console.error('Storage initialization error:', err);
    }
});