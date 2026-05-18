/* ============================================
   PWA MANAGER
   Service Worker, installation, and offline support
   ============================================ */

const PWAManager = {
  registration: null,
  deferredPrompt: null,

  /**
   * Initialize PWA
   */
  initialize: async function () {
    try {
      // Register service worker
      if ("serviceWorker" in navigator) {
        this.registration = await navigator.serviceWorker.register(
          "service-worker.js",
          {
            scope: "/",
          },
        );
        console.log("Service Worker registered:", this.registration);

        // Listen for updates
        this.registration.addEventListener("updatefound", () => {
          const newWorker = this.registration.installing;
          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // New service worker available
              this.showUpdatePrompt();
            }
          });
        });
      }

      // Request persistent storage
      if (navigator.storage && navigator.storage.persist) {
        const isPersistent = await navigator.storage.persist();
        console.log("Persistent storage:", isPersistent);
      }

      // Request notification permission
      if ("Notification" in window && Notification.permission === "default") {
        const settings = StorageManager.getSettings();
        if (settings.enableNotifications) {
          Notification.requestPermission();
        }
      }

      // Handle install prompt
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        this.deferredPrompt = e;
        this.showInstallPrompt();
      });

      window.addEventListener("appinstalled", () => {
        console.log("App installed");
        this.hideInstallPrompt();
        this.sendEvent("app-installed");
      });

      // Handle app launch
      if (navigator.launchQueue) {
        navigator.launchQueue.setConsumer((launchParams) => {
          console.log("App launched with params:", launchParams);
          this.handleLaunchParams(launchParams);
        });
      }

      // Request wake lock
      this.requestWakeLock();
    } catch (err) {
      console.error("PWA initialization error:", err);
    }
  },

  /**
   * Show install prompt
   */
  showInstallPrompt: function () {
    const prompt = document.getElementById("installPrompt");
    const confirmBtn = document.getElementById("installConfirm");
    const dismissBtn = document.getElementById("installDismiss");

    if (prompt && this.deferredPrompt) {
      prompt.style.display = "block";

      confirmBtn.addEventListener("click", async () => {
        this.deferredPrompt.prompt();
        const { outcome } = await this.deferredPrompt.userChoice;
        console.log(`User response to install prompt: ${outcome}`);
        this.hideInstallPrompt();
      });

      dismissBtn.addEventListener("click", () => {
        this.hideInstallPrompt();
      });
    }
  },

  /**
   * Hide install prompt
   */
  hideInstallPrompt: function () {
    const prompt = document.getElementById("installPrompt");
    if (prompt) {
      prompt.style.display = "none";
    }
  },

  /**
   * Show update prompt
   */
  showUpdatePrompt: function () {
    UI.showToast(
      "New version available. Please refresh to update.",
      "info",
      10000,
    );
  },

  /**
   * Request wake lock
   */
  requestWakeLock: async function () {
    if ("wakeLock" in navigator) {
      try {
        const wakeLock = await navigator.wakeLock.request("screen");
        console.log("Wake lock acquired");

        // Release wake lock on visibility change
        document.addEventListener("visibilitychange", async () => {
          if (document.hidden) {
            wakeLock.release();
          } else {
            try {
              await navigator.wakeLock.request("screen");
            } catch (err) {
              console.error("Wake lock reacquire error:", err);
            }
          }
        });
      } catch (err) {
        console.error("Wake lock error:", err);
      }
    }
  },

  /**
   * Check online status
   */
  checkConnectivity: function () {
    window.addEventListener("online", () => {
      console.log("Online");
      this.syncData();
      UI.showToast("Connection restored", "success");
    });

    window.addEventListener("offline", () => {
      console.log("Offline");
      UI.showToast("You are offline. Reading from cache.", "info");
    });
  },

  /**
   * Sync data with server
   */
  syncData: async function () {
    try {
      // In production, sync bookmarks and history with server
      console.log("Syncing data...");
    } catch (err) {
      console.error("Sync error:", err);
    }
  },

  /**
   * Handle app launch parameters
   */
  handleLaunchParams: function (launchParams) {
    if (launchParams.files && launchParams.files.length > 0) {
      // Handle file launch
      console.log("Launched with files:", launchParams.files);
    }
  },

  /**
   * Send custom event
   */
  sendEvent: function (eventName, detail = {}) {
    window.dispatchEvent(new CustomEvent(eventName, { detail }));
  },

  /**
   * Unregister service worker
   */
  unregister: async function () {
    if (this.registration) {
      const success = await this.registration.unregister();
      if (success) {
        console.log("Service Worker unregistered");
      }
    }
  },
};

// Initialize PWA on page load
window.addEventListener("load", () => {
  PWAManager.initialize();
  PWAManager.checkConnectivity();
});
