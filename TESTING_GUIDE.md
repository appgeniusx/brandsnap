# Testing Guide - Image Branding Chrome Extension

## Quick Start: Load Extension in Chrome

### Step 1: Create Icon Files (Required)

Before loading, you need to create 3 icon files. Here's the easiest way:

**Option A: Use Online Tool (Recommended)**
1. Go to https://www.favicon-generator.org/
2. Upload any image or create a simple logo
3. Download the generated icons
4. Rename them to: `icon16.png`, `icon48.png`, `icon128.png`
5. Place them in the extension folder

**Option B: Create Simple Placeholders**
1. Open any image editor (Paint, Photoshop, GIMP, etc.)
2. Create a 16x16 pixel colored square → save as `icon16.png`
3. Create a 48x48 pixel colored square → save as `icon48.png`
4. Create a 128x128 pixel colored square → save as `icon128.png`
5. Place all three files in the extension folder

**Option C: Skip Icons (For Quick Testing)**
- The extension will work without icons, Chrome will just show a default icon
- You can add icons later

### Step 2: Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in the address bar
   - OR: Click the three dots menu → More tools → Extensions

2. **Enable Developer Mode**
   - Toggle the switch in the top-right corner that says "Developer mode"

3. **Load the Extension**
   - Click the **"Load unpacked"** button
   - Navigate to your extension folder: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
   - Select the folder and click "Select Folder"

4. **Verify Installation**
   - You should see "Image Branding Extension" in your extensions list
   - The extension icon should appear in your Chrome toolbar (or click the puzzle piece icon to find it)

### Step 3: Pin Extension (Optional but Recommended)

1. Click the puzzle piece icon (🧩) in Chrome toolbar
2. Find "Image Branding Extension"
3. Click the pin icon 📌 to keep it visible

---

## Testing: Manual Upload Mode

### Test 1: Configure Branding Settings

1. **Open Extension Popup**
   - Click the extension icon in your toolbar

2. **Upload a Logo**
   - Click "Choose File" under "Company Logo"
   - Select any PNG or JPG image (your company logo or any test image)
   - You should see a preview of the logo

3. **Configure Settings**
   - **Logo Position**: Try different positions (e.g., "Bottom Right")
   - **Logo Size**: Move slider to 15% (you'll see the percentage update)
   - **Opacity**: Set to 80% (for a subtle watermark effect)
   - Make sure "Enable Logo" checkbox is checked ✅

4. **Save Settings**
   - Click the purple "Save Branding Settings" button
   - You should see a green success message: "Branding settings saved successfully!"

### Test 2: Process Manual Image

1. **Upload Test Image**
   - Scroll down to "Manual Image Upload" section
   - Click "Choose File" under "Upload Image"
   - Select any image file (PNG or JPG)
   - You should see a preview of the image

2. **Apply Branding**
   - Click the green "Apply Branding & Download" button
   - A loading spinner should appear: "Processing image..."
   - After a few seconds, the branded image should automatically download

3. **Verify Result**
   - Check your Downloads folder
   - Open the downloaded `branded-image.png`
   - Verify that your logo appears on the image at the position and size you configured

### Test 3: Test Different Settings

Try different configurations:
- **Position**: Test all 5 positions (top-left, top-right, center, bottom-left, bottom-right)
- **Size**: Try small (10%) and large (40%) logos
- **Opacity**: Test 50% (subtle) and 100% (opaque)
- **Toggle**: Uncheck "Enable Logo" and verify no logo appears

---

## Testing: Automatic Mode (Advanced)

### Test 1: Simple File Upload Site

1. **Prepare**
   - Make sure branding is configured (logo uploaded and enabled)
   - Open a new tab

2. **Test on Imgur**
   - Go to https://imgur.com/upload
   - Click "Choose Photo" or drag an image
   - **Before uploading**, open Chrome DevTools (F12) → Console tab
   - Upload an image
   - Check the console - you should see: "Image branding applied automatically"
   - The uploaded image should have your branding applied

3. **Verify**
   - The image that gets uploaded should have your logo/watermark
   - Check the uploaded image on the site

### Test 2: Google Drive Upload

1. **Go to Google Drive**
   - Visit https://drive.google.com
   - Click "New" → "File upload"

2. **Upload Image**
   - Select an image file
   - Open DevTools Console (F12) to see extension logs
   - Upload the file
   - Check that branding was applied

### Test 3: Form with File Input

1. **Create Test Page** (or use any site with file upload)
   - Create a simple HTML file:
   ```html
   <!DOCTYPE html>
   <html>
   <body>
     <form>
       <input type="file" accept="image/*">
       <button type="submit">Upload</button>
     </form>
   </body>
   </html>
   ```
   - Open it in Chrome
   - Select an image file
   - Check DevTools Console for extension activity

---

## Debugging & Troubleshooting

### Check Extension Status

1. **Go to Extensions Page**
   - `chrome://extensions/`
   - Find "Image Branding Extension"
   - Check for any errors (red text)

2. **Check Service Worker**
   - Click "Inspect views: service worker" link
   - This opens DevTools for the background script
   - Check Console for any errors

3. **Check Popup Console**
   - Right-click extension icon → "Inspect popup"
   - Check Console tab for errors

### Common Issues

**Issue: Extension not loading**
- ✅ Check that all files are in the same folder
- ✅ Verify manifest.json is valid JSON
- ✅ Check for errors on `chrome://extensions/` page

**Issue: Icons missing**
- ✅ Extension will work without icons (Chrome shows default icon)
- ✅ Create icon files if you want custom icons

**Issue: Branding not applying**
- ✅ Verify branding settings are saved (check popup)
- ✅ Ensure logo/frame is uploaded
- ✅ Check that "Enable Logo" or "Enable Frame" is checked
- ✅ Check browser console for errors

**Issue: Auto-mode not working on a website**
- ✅ Some sites use advanced upload mechanisms
- ✅ Extension gracefully fails - upload still works
- ✅ Check DevTools Console for extension logs
- ✅ Try manual mode instead

**Issue: Large images slow to process**
- ✅ This is normal - extension maintains original resolution
- ✅ Wait for loading indicator to finish
- ✅ Consider resizing very large images first

### Verify Storage

Check if settings are saved:
1. Open extension popup
2. Open DevTools (right-click popup → Inspect)
3. Go to Console tab
4. Type: `chrome.storage.local.get(null, console.log)`
5. Press Enter
6. You should see your saved branding settings

---

## Expected Behavior

### ✅ What Should Work:

- Logo uploads and previews correctly
- Settings save and persist between sessions
- Manual image processing works
- Branded images download automatically
- Logo appears at correct position
- Opacity and size settings work
- Auto-detection works on most websites
- Extension doesn't break normal file uploads

### ⚠️ Limitations:

- Some websites may block DOM manipulation (extension gracefully handles this)
- Very large images (>10MB) may take longer to process
- Only PNG/JPG images are supported
- Frame must cover entire image (no partial frames)

---

## Quick Test Checklist

- [ ] Extension loads without errors
- [ ] Popup opens when clicking extension icon
- [ ] Logo uploads and shows preview
- [ ] Settings save successfully
- [ ] Manual image upload works
- [ ] Branded image downloads
- [ ] Logo appears at correct position
- [ ] Size and opacity controls work
- [ ] Auto-mode works on test website
- [ ] No console errors

---

## Performance Testing

Test with different image sizes:
- Small images (< 1MB): Should process instantly
- Medium images (1-5MB): Should process in 1-3 seconds
- Large images (5-10MB): May take 5-10 seconds
- Very large images (>10MB): May take longer, but should complete

All processing happens locally - no network calls.

---

## Success Indicators

✅ **Extension is working correctly if:**
1. No errors in Chrome Extensions page
2. Popup opens and displays correctly
3. Logo upload shows preview
4. Settings save shows success message
5. Manual upload processes and downloads image
6. Downloaded image has logo/watermark applied
7. Console shows "Image branding applied automatically" on auto-mode sites

---

## Need Help?

1. Check browser console (F12) for error messages
2. Verify all files are present in extension folder
3. Check `chrome://extensions/` for extension errors
4. Try reloading the extension (click reload icon on extensions page)
5. Test with a simple image first before using complex images
