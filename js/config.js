/* ============================================
   CONFIG & UTILITIES
   Global configuration and helper functions
   ============================================ */

// Configuration
const CONFIG = {
    APP_NAME: 'Quran',
    APP_VERSION: '1.0.0',
    API_BASE: '/api',
    CACHE_VERSION: 'quran-v1',
    RESOURCES: [
        '/',
        '/index.html',
        '/styles/main.css',
        '/styles/animations.css',
        '/styles/responsive.css',
        '/js/config.js',
        '/js/utils.js',
        '/js/quran-data.js',
        '/js/storage.js',
        '/js/pwa.js',
        '/js/ui.js',
        '/js/reader.js',
        '/js/search.js',
        '/js/audio.js',
        '/js/app.js',
        '/manifest.json'
    ],
    DEFAULTS: {
        FONT_SIZE: 16,
        LINE_SPACE: 1.5,
        THEME: 'auto',
        SHOW_TRANSLATION: true,
        SHOW_TAFSIR: false,
        AUTO_SAVE: true,
        ENABLE_NOTIFICATIONS: true,
    }
};

// Utility Functions
const Utils = {
    /**
     * Format date to readable string
     */
    formatDate: (date = new Date()) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('ar-EG', options);
    },

    /**
     * Format time duration
     */
    formatTime: (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (hours === 0) return `${minutes}m`;
        return `${hours}h ${minutes}m`;
    },

    /**
     * Get device type
     */
    getDeviceType: () => {
        const ua = navigator.userAgent;
        if (/mobile|android|iPhone|iPad|iPod/i.test(ua)) return 'mobile';
        return 'desktop';
    },

    /**
     * Check if app is installed
     */
    isAppInstalled: async () => {
        if ('getInstalledRelatedApps' in navigator) {
            const relatedApps = await navigator.getInstalledRelatedApps();
            return relatedApps.length > 0;
        }
        return false;
    },

    /**
     * Request notification permission
     */
    requestNotificationPermission: async () => {
        if ('Notification' in window && Notification.permission === 'default') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return Notification.permission === 'granted';
    },

    /**
     * Send notification
     */
    sendNotification: (title, options = {}) => {
        if ('Notification' in window && Notification.permission === 'granted') {
            return new Notification(title, {
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect fill="%230a0e27" width="180" height="180"/><path d="M90 30 L120 60 L90 90 L60 60 Z" fill="%2310b981"/></svg>',
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><path d="M90 30 L120 60 L90 90 L60 60 Z" fill="%2310b981"/></svg>',
                ...options
            });
        }
    },

    /**
     * Generate unique ID
     */
    generateId: (prefix = 'id') => {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    },

    /**
     * Debounce function
     */
    debounce: (func, delay = 300) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    },

    /**
     * Throttle function
     */
    throttle: (func, limit = 300) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Deep clone object
     */
    deepClone: (obj) => {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => Utils.deepClone(item));
        if (obj instanceof Object) {
            const clonedObj = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    clonedObj[key] = Utils.deepClone(obj[key]);
                }
            }
            return clonedObj;
        }
    },

    /**
     * Merge objects
     */
    mergeObjects: (target, ...sources) => {
        if (!sources.length) return target;
        const source = sources.shift();
        if (typeof target === 'object' && typeof source === 'object') {
            for (const key in source) {
                if (typeof source[key] === 'object') {
                    if (!(key in target)) Object.assign(target, { [key]: {} });
                    Utils.mergeObjects(target[key], source[key]);
                } else {
                    Object.assign(target, { [key]: source[key] });
                }
            }
        }
        return Utils.mergeObjects(target, ...sources);
    },

    /**
     * Check network connection
     */
    isOnline: () => navigator.onLine,

    /**
     * Wait for network
     */
    waitForNetwork: async (timeout = 5000) => {
        if (navigator.onLine) return true;
        return new Promise((resolve) => {
            const handler = () => {
                window.removeEventListener('online', handler);
                resolve(true);
            };
            window.addEventListener('online', handler);
            setTimeout(() => {
                window.removeEventListener('online', handler);
                resolve(navigator.onLine);
            }, timeout);
        });
    },

    /**
     * Convert array to indexed object
     */
    arrayToObject: (arr, keyField = 'id') => {
        return arr.reduce((obj, item) => {
            obj[item[keyField]] = item;
            return obj;
        }, {});
    },

    /**
     * Group array by property
     */
    groupBy: (arr, key) => {
        return arr.reduce((grouped, item) => {
            const group = item[key];
            if (!grouped[group]) grouped[group] = [];
            grouped[group].push(item);
            return grouped;
        }, {});
    },

    /**
     * Performance measurement
     */
    measurePerformance: async (name, func) => {
        const start = performance.now();
        const result = await func();
        const end = performance.now();
        console.log(`[Performance] ${name}: ${(end - start).toFixed(2)}ms`);
        return result;
    },

    /**
     * Get browser capabilities
     */
    getCapabilities: () => ({
        serviceWorker: 'serviceWorker' in navigator,
        indexedDB: typeof indexedDB !== 'undefined',
        localStorage: typeof localStorage !== 'undefined',
        notificationAPI: 'Notification' in window,
        vibration: 'vibrate' in navigator,
        clipboard: 'clipboard' in navigator,
        mediaSession: 'mediaSession' in navigator,
        speechRecognition: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,
        webWorker: typeof Worker !== 'undefined',
        webGL: (() => {
            try {
                const canvas = document.createElement('canvas');
                return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
            } catch { return false; }
        })(),
    }),

    /**
     * Request persistent storage
     */
    requestPersistentStorage: async () => {
        if (navigator.storage && navigator.storage.persist) {
            return await navigator.storage.persist();
        }
        return false;
    },

    /**
     * Check if storage is persistent
     */
    isPersistentStorage: async () => {
        if (navigator.storage && navigator.storage.persisted) {
            return await navigator.storage.persisted();
        }
        return false;
    },

    /**
     * Get available storage quota
     */
    getStorageQuota: async () => {
        if (navigator.storage && navigator.storage.estimate) {
            return await navigator.storage.estimate();
        }
        return null;
    },

    /**
     * Vibrate device
     */
    vibrate: (pattern = 100) => {
        if ('vibrate' in navigator) {
            navigator.vibrate(pattern);
        }
    },

    /**
     * Copy to clipboard
     */
    copyToClipboard: async (text) => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            }
        } catch (err) {
            console.error('Failed to copy:', err);
            return false;
        }
    },

    /**
     * Share via Web Share API
     */
    share: async (data) => {
        if (navigator.share) {
            try {
                await navigator.share(data);
                return true;
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Share failed:', err);
                }
                return false;
            }
        }
        return false;
    },

    /**
     * Request full screen
     */
    requestFullscreen: async (element = document.documentElement) => {
        if (element.requestFullscreen) {
            await element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) {
            await element.webkitRequestFullscreen();
        } else if (element.mozRequestFullScreen) {
            await element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
            await element.msRequestFullscreen();
        }
    },

    /**
     * Exit full screen
     */
    exitFullscreen: async () => {
        if (document.fullscreenElement) {
            if (document.exitFullscreen) {
                await document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                await document.webkitExitFullscreen();
            } else if (document.mozCancelFullScreen) {
                await document.mozCancelFullScreen();
            } else if (document.msExitFullscreen) {
                await document.msExitFullscreen();
            }
        }
    },

    /**
     * Detect if in fullscreen
     */
    isFullscreen: () => {
        return !!(document.fullscreenElement || 
                 document.webkitFullscreenElement || 
                 document.mozFullScreenElement || 
                 document.msFullscreenElement);
    },

    /**
     * Request wake lock
     */
    requestWakeLock: async () => {
        if ('wakeLock' in navigator) {
            try {
                return await navigator.wakeLock.request('screen');
            } catch (err) {
                console.error('Wake lock request failed:', err);
            }
        }
        return null;
    },

    /**
     * Check battery status
     */
    getBatteryStatus: async () => {
        if ('getBattery' in navigator) {
            try {
                return await navigator.getBattery();
            } catch (err) {
                console.error('Battery status error:', err);
            }
        }
        return null;
    },

    /**
     * Scroll to element smoothly
     */
    scrollToElement: (element, offset = 60) => {
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
            top,
            behavior: 'smooth'
        });
    },

    /**
     * Get element position
     */
    getElementPosition: (element) => {
        const rect = element.getBoundingClientRect();
        return {
            top: rect.top + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            height: rect.height
        };
    },

    /**
     * Intersection Observer wrapper
     */
    observeElement: (element, callback, options = {}) => {
        const observer = new IntersectionObserver(callback, {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
            ...options
        });
        observer.observe(element);
        return observer;
    },

    /**
     * Mutation Observer wrapper
     */
    observeMutations: (element, callback, options = {}) => {
        const observer = new MutationObserver(callback);
        observer.observe(element, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true,
            ...options
        });
        return observer;
    },

    /**
     * Resize Observer wrapper
     */
    observeResize: (element, callback) => {
        const observer = new ResizeObserver(callback);
        observer.observe(element);
        return observer;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, Utils };
}