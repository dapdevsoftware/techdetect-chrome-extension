// TechDetect Background Service Worker

// Set default API key on install for testing
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    chrome.storage.sync.get("apiKey", ({ apiKey }) => {
      if (!apiKey) {
        chrome.storage.sync.set({
          apiKey: "a0162c7c8c38e21ef78362f59951a7454d0b413ee96f291e"
        });
      }
    });
  }
});
