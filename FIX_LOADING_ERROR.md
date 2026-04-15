# Fix: "Manifest file is missing or unreadable" Error

## Problem
Chrome is trying to load from a `.git` folder instead of your extension folder.

## Solution 1: Select the Correct Folder

When clicking "Load unpacked", make sure you select:

**Correct Path:**
```
C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension
```

**NOT:**
- ❌ `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension\.git`
- ❌ Any subfolder
- ❌ The parent folder

### Steps:
1. Open File Explorer
2. Navigate to: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
3. You should see these files:
   - ✅ manifest.json
   - ✅ popup.html
   - ✅ popup.js
   - ✅ popup.css
   - ✅ background.js
   - ✅ contentScript.js
4. In Chrome, go to `chrome://extensions/`
5. Click "Load unpacked"
6. **Select the folder that contains manifest.json** (the main folder, not .git)

## Solution 2: Verify manifest.json Location

1. Open File Explorer
2. Go to: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
3. Check if `manifest.json` is visible in this folder
4. If not, it might be in a subfolder - move it to the main folder

## Solution 3: Check File Permissions

1. Right-click on `manifest.json`
2. Select "Properties"
3. Make sure "Read-only" is NOT checked
4. Click "OK"

## Solution 4: Verify manifest.json Format

1. Open `manifest.json` in Notepad
2. Make sure it's valid JSON (no syntax errors)
3. The file should start with `{` and end with `}`
4. Save the file if you made any changes

## Solution 5: Remove .git Folder (If Present)

If there's a `.git` folder causing issues:

1. In File Explorer, go to: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
2. Enable "Show hidden files" (View → Show → Hidden items)
3. If you see a `.git` folder, you can:
   - Ignore it (don't select it when loading)
   - Or delete it if you don't need version control

## Quick Checklist

Before loading extension, verify:

- [ ] You're in the correct folder: `Chrome Extension` (not `.git`)
- [ ] `manifest.json` is in the root of this folder
- [ ] All required files are present:
  - [ ] manifest.json
  - [ ] popup.html
  - [ ] popup.js
  - [ ] popup.css
  - [ ] background.js
  - [ ] contentScript.js
- [ ] manifest.json is not read-only
- [ ] manifest.json is valid JSON

## Still Not Working?

1. **Try this exact path:**
   - Open File Explorer
   - Type in address bar: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
   - Press Enter
   - Verify manifest.json is there
   - In Chrome, click "Load unpacked" and select THIS folder

2. **Check Chrome Console:**
   - Go to `chrome://extensions/`
   - Enable Developer mode
   - Look for any red error messages
   - Click "Errors" button if available

3. **Try reloading:**
   - If extension partially loaded, click the reload icon (🔄)
   - Or remove and reload completely

## Correct Folder Structure

Your folder should look like this:

```
Chrome Extension/
├── manifest.json          ← Must be here!
├── popup.html
├── popup.js
├── popup.css
├── background.js
├── contentScript.js
├── README.md
└── (other files...)
```

**NOT like this:**
```
Chrome Extension/
├── .git/                  ← Don't select this!
│   └── (git files)
└── manifest.json          ← Should be here, not in .git
```

## Success Indicators

✅ Extension loads successfully when:
- No error messages appear
- Extension shows in the list with name "Image Branding Extension"
- You can click the extension icon
- Popup opens when clicking the icon
