# Savor Chrome Extension - Installation Guide

## Prerequisites

First, you'll need Node.js installed on your system:

### Install Node.js
**Option 1: Download from official site**
- Visit [nodejs.org](https://nodejs.org/)
- Download the LTS version for macOS
- Run the installer

**Option 2: Using Homebrew (if installed)**
```bash
brew install node
```

**Verify installation:**
```bash
node --version
npm --version
```

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the extension:**
   ```bash
   npm run build
   ```

3. **Load in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist/` folder from this project

## Development

- **Start dev server:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview build:** `npm run preview`

## Testing the Extension

### Onboarding Flow
- The onboarding automatically opens when you first install the extension
- Or manually navigate to: `chrome-extension://[EXTENSION-ID]/onboarding.html`

### Popup Interface
- Click the Savor icon in your Chrome toolbar
- The popup will show your current tabs for management

### Badge Functionality
- Open 20+ tabs to see the tab count badge appear
- The badge shows your current tab count when >= 20 tabs

### Tab Management
- Use the three action buttons: Keep, Savor, Release
- "Savor" saves tabs to local storage
- "Release" closes tabs permanently
- "Keep" leaves tabs open

## File Structure

```
dist/                    # Built extension files
├── manifest.json       # Extension manifest
├── background.js       # Service worker
├── onboarding.html     # Onboarding entry point
├── popup.html         # Popup entry point
├── onboarding.js      # Onboarding bundle
└── popup.js           # Popup bundle
```

## Chrome Extension APIs Used

- `chrome.tabs` - Tab management and monitoring
- `chrome.storage` - Local storage for saved tabs
- `chrome.action` - Badge updates and popup
- `chrome.runtime` - Extension lifecycle events

## Troubleshooting

### Extension won't load
- Make sure you're selecting the `dist/` folder, not the root project folder
- Check that all files were built successfully with `npm run build`

### Onboarding doesn't open
- Check the browser console for errors
- Try manually navigating to the onboarding URL

### Popup doesn't work
- Ensure you have the required permissions in manifest.json
- Check that tabs are being detected properly

### Build errors
- Make sure all dependencies are installed: `npm install`
- Check TypeScript errors: `npx tsc --noEmit`
