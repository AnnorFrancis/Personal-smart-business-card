# Smart Card Deployment & Locking Notes

## Current Setup (Updated Feb 25, 2026)

### Public Deployment (Hosted Version)
- **Default Mode**: Delivery (locked, cannot be changed)
- **Hidden Buttons**:
  - Builder/Delivery Mode toggle (`modeBtn`) - HIDDEN
  - Theme toggle (`themeBtn`) - HIDDEN
  - Edit button (`editToggleBtn`) - HIDDEN
  - Lock button (`lockBtn`) - HIDDEN
- **Visible Buttons**:
  - Share button (for sharing the card)
  - Save Contact button (for saving contact info)
- **Editing**: Completely disabled for public users
- **Theme Switching**: Blocked with lock message

### Local Development (localhost)
- **Default Mode**: Builder ✓
- **All Controls Visible**: 
  - Mode switching enabled
  - Theme cycling enabled
  - Edit functionality full
  - Lock/Unlock available
- **Full Editing Suite**: Accessible in the editor panel

## Technical Implementation

### Environment Detection
```javascript
const IS_LOCAL_DEV = window.location.hostname === "localhost" || 
                     window.location.hostname === "127.0.0.1";
```

### Key Functions Protected
1. `getMode()` - Forces "delivery" for public, allows "builder" locally
2. `toggleMode()` - Blocked on public deployments
3. `cycleThemePack()` - Blocked on public deployments
4. `toggleEditor()` - Blocked on public deployments
5. `applyModeUI()` - Shows/hides buttons based on environment

## Making Changes

### For Future Edits (Local Workflow)
1. Open the card on `localhost` or local file
2. All builder controls will be available
3. Use the Edit panel to make changes
4. Changes are saved to localStorage
5. Export as JSON (`data.json`) for deployment

### To Update Public Version
1. Export your local edits as JSON
2. Replace the hosted `data.json` with your exported version
3. Public version will auto-load the new data in delivery mode

## Important Notes
- ✅ Local editing capabilities remain fully functional
- ✅ Public version is completely locked (users cannot edit, theme switch, or toggle modes)
- ✅ Share and Save Contact buttons remain available on both versions
- ✅ Clean separation between development and production environments
- ⚠️ Do NOT modify the `IS_LOCAL_DEV` check without careful consideration

## Safeguards in Place
- `mode` is forced to "delivery" on non-localhost domains
- All UI buttons for builder controls are hidden on public
- Functions that modify the card check `IS_LOCAL_DEV` internally
- Messages appear if users try to interact with locked features
