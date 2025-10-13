// Service worker for tab monitoring and badge updates
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Open onboarding on first install
    chrome.tabs.create({ url: 'onboarding.html' });
  }
});

// Monitor tab count and update badge
async function updateBadge() {
  try {
    const tabs = await chrome.tabs.query({});
    const tabCount = tabs.length;
    
    if (tabCount >= 20) {
      chrome.action.setBadgeText({ text: tabCount.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#A4D0E6' });
    } else {
      chrome.action.setBadgeText({ text: '' });
    }
  } catch (error) {
    console.error('Error updating badge:', error);
  }
}

// Listen for tab changes
chrome.tabs.onCreated.addListener(updateBadge);
chrome.tabs.onRemoved.addListener(updateBadge);
chrome.tabs.onUpdated.addListener(updateBadge);
chrome.windows.onCreated.addListener(updateBadge);
chrome.windows.onRemoved.addListener(updateBadge);

// Initial badge update
updateBadge();

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabs') {
    chrome.tabs.query({}, (tabs) => {
      sendResponse({ tabs });
    });
    return true; // Will respond asynchronously
  }
  
  if (request.action === 'closeTab') {
    chrome.tabs.remove(request.tabId, () => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'saveTab') {
    chrome.storage.local.get(['savedTabs'], (result) => {
      const savedTabs = result.savedTabs || [];
      savedTabs.push({
        id: Date.now(),
        title: request.tab.title,
        url: request.tab.url,
        favicon: request.tab.favIconUrl,
        timestamp: Date.now()
      });
      chrome.storage.local.set({ savedTabs }, () => {
        sendResponse({ success: true });
      });
    });
    return true;
  }
});
