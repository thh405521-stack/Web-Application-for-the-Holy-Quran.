/* ============================================
   APP MAIN
   Entry point — bootstraps all modules
   ============================================ */

const App = {
    initialized: false,

    /**
     * Bootstrap the app
     */
    initialize: async function () {
        if (this.initialized) return;
        this.initialized = true;

        try {
            // Initialize storage
            await StorageManager.initDB();

            // Initialize all modules
            UI.initialize();
            Reader.initialize();
            Search.initialize();

            // Use AudioManager to avoid Audio constructor conflict
            window.Audio = window.Audio; // keep native
            AudioManager.initialize();

            // Show app, hide loader
            setTimeout(() => UI.hideLoadingScreen(), 800);

        } catch (err) {
            console.error('App initialization failed:', err);
            UI.hideLoadingScreen();
            UI.showToast('App failed to start properly', 'error');
        }
    }
};

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.initialize());
} else {
    App.initialize();
}