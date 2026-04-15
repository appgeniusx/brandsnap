# 🚀 Quick Start Guide

## Step-by-Step: Run Your Extension

### 1️⃣ Create Icon Files (2 minutes)

**Easiest Method:**
1. Go to https://www.favicon-generator.org/
2. Upload any image (or use their generator)
3. Download the package
4. Extract and rename files to:
   - `icon16.png`
   - `icon48.png` 
   - `icon128.png`
5. Copy these 3 files to: `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`

**OR Skip for Now:** Extension works without icons (Chrome shows default icon)

---

### 2️⃣ Load Extension in Chrome (1 minute)

1. **Open Chrome**
2. **Type in address bar:** `chrome://extensions/`
3. **Enable Developer Mode** (toggle switch top-right)
4. **Click "Load unpacked"**
5. **Select folder:** `C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension`
6. **Done!** ✅ Extension should appear in your list

---

### 3️⃣ Test Manual Mode (3 minutes)

1. **Click extension icon** in Chrome toolbar (or puzzle piece 🧩)
2. **Upload Logo:**
   - Click "Choose File" under "Company Logo"
   - Select any PNG/JPG image
   - See preview appear ✅
3. **Adjust Settings:**
   - Position: Choose "Bottom Right"
   - Size: Set to 15%
   - Opacity: Set to 80%
   - ✅ Check "Enable Logo"
4. **Click "Save Branding Settings"** → See success message ✅
5. **Test Manual Upload:**
   - Scroll down to "Manual Image Upload"
   - Click "Choose File" → Select any image
   - Click "Apply Branding & Download"
   - Wait for processing... ✅
   - Image downloads automatically!
   - **Open downloaded image** → Logo should be visible! 🎉

---

### 4️⃣ Test Automatic Mode (2 minutes)

1. **Make sure branding is saved** (from step 3)
2. **Open new tab** → Go to https://imgur.com/upload
3. **Open DevTools:** Press `F12` → Click "Console" tab
4. **Upload an image:**
   - Click "Choose Photo"
   - Select any image
   - Watch console → Should see: "Image branding applied automatically" ✅
5. **Check uploaded image** → Should have your logo! 🎉

---

## ✅ Success Checklist

- [ ] Extension loads without errors
- [ ] Popup opens when clicking icon
- [ ] Logo uploads and previews
- [ ] Settings save successfully
- [ ] Manual image processes and downloads
- [ ] Downloaded image has logo
- [ ] Auto-mode works on imgur.com

---

## 🐛 Troubleshooting

**Extension won't load?**
- Check `chrome://extensions/` for red error messages
- Make sure all files are in the same folder
- Verify manifest.json exists

**Icons missing?**
- Extension works fine without icons
- Chrome will show default icon
- Add icons later if needed

**Branding not working?**
- Make sure logo is uploaded
- Check "Enable Logo" is checked ✅
- Click "Save Branding Settings" again
- Check browser console (F12) for errors

**Need more help?**
- See `TESTING_GUIDE.md` for detailed instructions
- Check browser console (F12) for error messages

---

## 📁 Your Extension Folder

```
C:\Users\HAFIZ AHSAN ARSHAD\Desktop\Chrome Extension\
├── manifest.json          ✅
├── popup.html            ✅
├── popup.css             ✅
├── popup.js              ✅
├── contentScript.js      ✅
├── background.js         ✅
├── icon16.png            ⚠️ (create this)
├── icon48.png            ⚠️ (create this)
├── icon128.png           ⚠️ (create this)
├── README.md             ✅
└── TESTING_GUIDE.md      ✅
```

---

## 🎯 What to Test

1. **Manual Mode:** Upload image → Download branded version
2. **Auto Mode:** Upload to imgur.com → Check if branding applied
3. **Settings:** Try different positions, sizes, opacity
4. **Toggle:** Turn logo on/off → Verify it works

---

**Ready? Start with Step 1!** 🚀
