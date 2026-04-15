/**
 * Popup Script - Handles branding setup and manual image processing
 * 
 * This script manages:
 * - Branding configuration UI
 * - Logo/frame upload and preview with delete functionality
 * - Settings persistence using Chrome Storage API
 * - Manual image upload and processing
 * - Canvas-based image branding
 */

// DOM Elements
const logoUpload = document.getElementById('logoUpload');
const templateUpload = document.getElementById('templateUpload');
const logoUploadArea = document.getElementById('logoUploadArea');
const templateUploadArea = document.getElementById('templateUploadArea');
const imageUploadArea = document.getElementById('imageUploadArea');
const logoPreview = document.getElementById('logoPreview');
const templatePreview = document.getElementById('templatePreview');
const logoPosition = document.getElementById('logoPosition');
const logoSize = document.getElementById('logoSize');
const logoSizeValue = document.getElementById('logoSizeValue');
const opacity = document.getElementById('opacity');
const opacityValue = document.getElementById('opacityValue');
const borderWidth = document.getElementById('borderWidth');
const borderWidthValue = document.getElementById('borderWidthValue');
const borderColor = document.getElementById('borderColor');
const footerText = document.getElementById('footerText');
const footerPosition = document.getElementById('footerPosition');
const footerFontSize = document.getElementById('footerFontSize');
const footerFontSizeValue = document.getElementById('footerFontSizeValue');
const footerColor = document.getElementById('footerColor');
const enableLogo = document.getElementById('enableLogo');
const enableTemplate = document.getElementById('enableTemplate');
const enableBorder = document.getElementById('enableBorder');
const enableFooter = document.getElementById('enableFooter');
const saveBranding = document.getElementById('saveBranding');
const imageUpload = document.getElementById('imageUpload');
const manualPreview = document.getElementById('manualPreview');
const processManual = document.getElementById('processManual');
const previewImage = document.getElementById('previewImage');
const exportFormat = document.getElementById('exportFormat');
const jpgQuality = document.getElementById('jpgQuality');
const jpgQualityValue = document.getElementById('jpgQualityValue');
const resizeImage = document.getElementById('resizeImage');
const customSizeSettings = document.getElementById('customSizeSettings');
const customWidth = document.getElementById('customWidth');
const customHeight = document.getElementById('customHeight');
const status = document.getElementById('status');
const loading = document.getElementById('loading');

// State
let logoDataUrl = null;
let templateDataUrl = null;
let currentImageDataUrl = null;
let processedImageDataUrl = null;

/**
 * Initialize popup - Load saved branding settings
 */
async function init() {
  try {
    const result = await chrome.storage.local.get([
      'logoDataUrl',
      'templateDataUrl',
      'logoPosition',
      'logoSize',
      'opacity',
      'borderWidth',
      'borderColor',
      'footerText',
      'footerPosition',
      'footerFontSize',
      'footerColor',
      'enableLogo',
      'enableTemplate',
      'enableBorder',
      'enableFooter'
    ]);

    // Load logo
    if (result.logoDataUrl) {
      logoDataUrl = result.logoDataUrl;
      showLogoPreview(logoDataUrl);
    } else {
      hideLogoPreview();
    }

    // Load template
    if (result.templateDataUrl) {
      templateDataUrl = result.templateDataUrl;
      showTemplatePreview(templateDataUrl);
    } else {
      hideTemplatePreview();
    }

    // Load settings
    if (result.logoPosition) logoPosition.value = result.logoPosition;
    if (result.logoSize) {
      logoSize.value = result.logoSize;
      logoSizeValue.textContent = `${result.logoSize}%`;
    }
    if (result.opacity !== undefined) {
      opacity.value = result.opacity;
      opacityValue.textContent = `${result.opacity}%`;
    }
    if (result.borderWidth !== undefined) {
      borderWidth.value = result.borderWidth;
      borderWidthValue.textContent = `${result.borderWidth}px`;
    }
    if (result.borderColor) borderColor.value = result.borderColor;
    if (result.footerText) footerText.value = result.footerText;
    if (result.footerPosition) footerPosition.value = result.footerPosition;
    if (result.footerFontSize !== undefined) {
      footerFontSize.value = result.footerFontSize;
      footerFontSizeValue.textContent = `${result.footerFontSize}px`;
    }
    if (result.footerColor) footerColor.value = result.footerColor;
    if (result.enableLogo !== undefined) enableLogo.checked = result.enableLogo;
    if (result.enableTemplate !== undefined) enableTemplate.checked = result.enableTemplate;
    if (result.enableBorder !== undefined) enableBorder.checked = result.enableBorder;
    if (result.enableFooter !== undefined) enableFooter.checked = result.enableFooter;
  } catch (error) {
    showStatus('Error loading settings: ' + error.message, 'error');
  }
}

/**
 * Show logo preview with delete button
 */
function showLogoPreview(dataUrl) {
  logoPreview.innerHTML = `
    <img src="${dataUrl}" alt="Logo Preview">
    <button class="delete-btn" id="deleteLogo" title="Delete Logo">✕</button>
  `;
  logoPreview.classList.add('active');
  logoUploadArea.style.display = 'none';
  
  // Add delete event listener
  document.getElementById('deleteLogo').addEventListener('click', deleteLogo);
}

/**
 * Hide logo preview
 */
function hideLogoPreview() {
  logoPreview.classList.remove('active');
  logoPreview.innerHTML = '';
  logoUploadArea.style.display = 'block';
  logoDataUrl = null;
}

/**
 * Show template preview with delete button
 */
function showTemplatePreview(dataUrl) {
  templatePreview.innerHTML = `
    <img src="${dataUrl}" alt="Template Preview">
    <button class="delete-btn" id="deleteTemplate" title="Delete Template">✕</button>
  `;
  templatePreview.classList.add('active');
  templateUploadArea.style.display = 'none';
  
  // Add delete event listener
  document.getElementById('deleteTemplate').addEventListener('click', deleteTemplate);
}

/**
 * Hide template preview
 */
function hideTemplatePreview() {
  templatePreview.classList.remove('active');
  templatePreview.innerHTML = '';
  templateUploadArea.style.display = 'block';
  templateDataUrl = null;
}

/**
 * Delete logo
 */
function deleteLogo() {
  logoDataUrl = null;
  hideLogoPreview();
  showStatus('Logo deleted successfully');
  
  // Clear from storage
  chrome.storage.local.set({ logoDataUrl: '' });
}

/**
 * Delete template
 */
function deleteTemplate() {
  templateDataUrl = null;
  hideTemplatePreview();
  showStatus('Template deleted successfully');
  
  // Clear from storage
  chrome.storage.local.set({ templateDataUrl: '' });
}

/**
 * Convert file to data URL
 */
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Show status message
 */
function showStatus(message, type = 'success') {
  status.textContent = message;
  status.className = `status ${type}`;
  setTimeout(() => {
    status.className = 'status';
    status.textContent = '';
  }, 3000);
}

/**
 * Show/hide loading indicator
 */
function setLoading(isLoading) {
  if (isLoading) {
    loading.classList.remove('hidden');
  } else {
    loading.classList.add('hidden');
  }
}

// Logo Upload Handler
logoUpload.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
    showStatus('Please upload a PNG or JPG image', 'error');
    return;
  }

  try {
    logoDataUrl = await fileToDataUrl(file);
    showLogoPreview(logoDataUrl);
    showStatus('Logo uploaded successfully');
    // Reset input
    logoUpload.value = '';
  } catch (error) {
    showStatus('Error uploading logo: ' + error.message, 'error');
  }
});

// Template Upload Handler
templateUpload.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
    showStatus('Please upload a PNG or JPG image', 'error');
    return;
  }

  try {
    templateDataUrl = await fileToDataUrl(file);
    showTemplatePreview(templateDataUrl);
    showStatus('Template uploaded successfully');
    // Reset input
    templateUpload.value = '';
  } catch (error) {
    showStatus('Error uploading template: ' + error.message, 'error');
  }
});

// Logo Size Slider
logoSize.addEventListener('input', (e) => {
  logoSizeValue.textContent = `${e.target.value}%`;
});

// Opacity Slider
opacity.addEventListener('input', (e) => {
  opacityValue.textContent = `${e.target.value}%`;
});

// Border Width Slider
borderWidth.addEventListener('input', (e) => {
  borderWidthValue.textContent = `${e.target.value}px`;
});

// Footer Font Size Slider
footerFontSize.addEventListener('input', (e) => {
  footerFontSizeValue.textContent = `${e.target.value}px`;
});

// JPG Quality Slider
jpgQuality.addEventListener('input', (e) => {
  jpgQualityValue.textContent = `${e.target.value}%`;
});

// Export Format Change
exportFormat.addEventListener('change', (e) => {
  const qualitySetting = document.getElementById('qualitySetting');
  if (e.target.value === 'jpg') {
    qualitySetting.style.display = 'block';
  } else {
    qualitySetting.style.display = 'none';
  }
});

// Resize Image Change
resizeImage.addEventListener('change', (e) => {
  if (e.target.value === 'custom') {
    customSizeSettings.style.display = 'block';
  } else {
    customSizeSettings.style.display = 'none';
  }
});

// Quick Presets
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const preset = btn.dataset.preset;
    applyPreset(preset);
    showStatus(`${preset.charAt(0).toUpperCase() + preset.slice(1)} preset applied!`);
  });
});

/**
 * Apply quick preset
 */
function applyPreset(preset) {
  switch (preset) {
    case 'social':
      // Social Media: Small logo, bottom-right, 50% opacity
      logoSize.value = 15;
      logoSizeValue.textContent = '15%';
      logoPosition.value = 'bottom-right';
      opacity.value = 50;
      opacityValue.textContent = '50%';
      enableLogo.checked = true;
      enableBorder.checked = false;
      enableFooter.checked = false;
      enableTemplate.checked = false;
      break;
    case 'print':
      // Print: Larger logo, center, full opacity, border
      logoSize.value = 25;
      logoSizeValue.textContent = '25%';
      logoPosition.value = 'center';
      opacity.value = 100;
      opacityValue.textContent = '100%';
      borderWidth.value = 3;
      borderWidthValue.textContent = '3px';
      borderColor.value = '#000000';
      enableLogo.checked = true;
      enableBorder.checked = true;
      enableFooter.checked = false;
      enableTemplate.checked = false;
      break;
    case 'web':
      // Web: Medium logo, bottom-left, 70% opacity
      logoSize.value = 20;
      logoSizeValue.textContent = '20%';
      logoPosition.value = 'bottom-left';
      opacity.value = 70;
      opacityValue.textContent = '70%';
      enableLogo.checked = true;
      enableBorder.checked = false;
      enableFooter.checked = false;
      enableTemplate.checked = false;
      break;
    case 'watermark':
      // Watermark: Large, center, low opacity
      logoSize.value = 40;
      logoSizeValue.textContent = '40%';
      logoPosition.value = 'center';
      opacity.value = 30;
      opacityValue.textContent = '30%';
      enableLogo.checked = true;
      enableBorder.checked = false;
      enableFooter.checked = false;
      enableTemplate.checked = false;
      break;
  }
}

// Save Branding Settings
saveBranding.addEventListener('click', async () => {
  if (!logoDataUrl && !templateDataUrl) {
    showStatus('Please upload at least a logo or template', 'error');
    return;
  }

  try {
    await chrome.storage.local.set({
      logoDataUrl: logoDataUrl || '',
      templateDataUrl: templateDataUrl || '',
      logoPosition: logoPosition.value,
      logoSize: parseInt(logoSize.value),
      opacity: parseInt(opacity.value),
      borderWidth: parseInt(borderWidth.value),
      borderColor: borderColor.value,
      footerText: footerText.value,
      footerPosition: footerPosition.value,
      footerFontSize: parseInt(footerFontSize.value),
      footerColor: footerColor.value,
      enableLogo: enableLogo.checked,
      enableTemplate: enableTemplate.checked,
      enableBorder: enableBorder.checked,
      enableFooter: enableFooter.checked
    });

    showStatus('Branding settings saved successfully!');
  } catch (error) {
    showStatus('Error saving settings: ' + error.message, 'error');
  }
});

// Manual Image Upload Handler (supports multiple files)
imageUpload.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files);
  if (files.length === 0) return;

  // For now, process first file (can extend to batch later)
  const file = files[0];
  if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
    showStatus('Please upload a PNG or JPG image', 'error');
    return;
  }

  try {
    currentImageDataUrl = await fileToDataUrl(file);
    manualPreview.innerHTML = `
      <img src="${currentImageDataUrl}" alt="Image Preview">
      <button class="delete-btn" id="deleteManualImage" title="Remove Image">✕</button>
      ${files.length > 1 ? `<div style="position: absolute; bottom: 8px; left: 8px; background: rgba(0,0,0,0.7); color: white; padding: 4px 8px; border-radius: 4px; font-size: 11px;">+${files.length - 1} more</div>` : ''}
    `;
    manualPreview.classList.add('active');
    imageUploadArea.style.display = 'none';
    processManual.disabled = false;
    previewImage.disabled = false;
    
    // Add delete event listener
    document.getElementById('deleteManualImage').addEventListener('click', () => {
      manualPreview.classList.remove('active');
      manualPreview.innerHTML = '';
      imageUploadArea.style.display = 'block';
      processManual.disabled = true;
      previewImage.disabled = true;
      imageUpload.value = '';
      currentImageDataUrl = null;
      processedImageDataUrl = null;
    });
    
    // Reset processed image
    processedImageDataUrl = null;
  } catch (error) {
    showStatus('Error uploading image: ' + error.message, 'error');
  }
});

// Preview Image Handler
previewImage.addEventListener('click', async () => {
  if (!currentImageDataUrl) {
    showStatus('Please upload an image first', 'error');
    return;
  }

  setLoading(true);
  try {
    const settings = await chrome.storage.local.get([
      'logoDataUrl', 'templateDataUrl', 'logoPosition', 'logoSize', 'opacity',
      'borderWidth', 'borderColor', 'footerText', 'footerPosition',
      'footerFontSize', 'footerColor', 'enableLogo', 'enableTemplate',
      'enableBorder', 'enableFooter'
    ]);

    processedImageDataUrl = await applyBranding(currentImageDataUrl, settings);
    
    // Show preview in new window
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    previewWindow.document.write(`
      <html>
        <head><title>Preview - Branded Image</title></head>
        <body style="margin:0; padding:20px; background:#f0f0f0; display:flex; justify-content:center; align-items:center; min-height:100vh;">
          <img src="${processedImageDataUrl}" style="max-width:100%; max-height:90vh; box-shadow:0 4px 20px rgba(0,0,0,0.3); border-radius:8px;">
        </body>
      </html>
    `);
    showStatus('Preview opened in new window');
  } catch (error) {
    showStatus('Error generating preview: ' + error.message, 'error');
  } finally {
    setLoading(false);
  }
});

// Process Manual Image
processManual.addEventListener('click', async () => {
  const imageDataUrl = currentImageDataUrl || processedImageDataUrl;
  if (!imageDataUrl) {
    showStatus('Please upload an image first', 'error');
    return;
  }

  // Load branding settings
  const settings = await chrome.storage.local.get([
    'logoDataUrl',
    'templateDataUrl',
    'logoPosition',
    'logoSize',
    'opacity',
    'borderWidth',
    'borderColor',
    'footerText',
    'footerPosition',
    'footerFontSize',
    'footerColor',
    'enableLogo',
    'enableTemplate',
    'enableBorder',
    'enableFooter'
  ]);

  if (!settings.enableLogo && !settings.enableTemplate && !settings.enableBorder && !settings.enableFooter) {
    showStatus('Please enable at least one branding feature', 'error');
    return;
  }

  setLoading(true);

  try {
    let brandedImage = await applyBranding(imageDataUrl, settings);
    
    // Apply resize if needed
    brandedImage = await resizeImageIfNeeded(brandedImage);
    
    // Get export format
    const format = exportFormat.value;
    const filename = `branded-image.${format}`;
    
    downloadImage(brandedImage, filename);
    showStatus('Image processed and downloaded!');
    processedImageDataUrl = brandedImage;
  } catch (error) {
    showStatus('Error processing image: ' + error.message, 'error');
  } finally {
    setLoading(false);
  }
});

/**
 * Resize image if needed
 */
async function resizeImageIfNeeded(imageDataUrl) {
  const resizeOption = resizeImage.value;
  if (resizeOption === 'none') {
    return imageDataUrl;
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      let targetWidth, targetHeight;
      
      if (resizeOption === 'custom') {
        targetWidth = parseInt(customWidth.value) || img.width;
        targetHeight = parseInt(customHeight.value) || img.height;
      } else {
        const maxSize = parseInt(resizeOption);
        // Maintain aspect ratio
        const ratio = Math.min(maxSize / img.width, maxSize / img.height);
        targetWidth = img.width * ratio;
        targetHeight = img.height * ratio;
      }
      
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      
      // Get format and quality
      const format = exportFormat.value;
      if (format === 'jpg') {
        const quality = parseInt(jpgQuality.value) / 100;
        resolve(canvas.toDataURL('image/jpeg', quality));
      } else {
        resolve(canvas.toDataURL('image/png'));
      }
    };
    img.onerror = reject;
    img.src = imageDataUrl;
  });
}

/**
 * Apply branding to an image using Canvas API
 * 
 * @param {string} imageDataUrl - Base64 data URL of the original image
 * @param {Object} settings - Branding settings object
 * @returns {Promise<string>} - Base64 data URL of branded image
 */
async function applyBranding(imageDataUrl, settings) {
  return new Promise((resolve, reject) => {
    // Create canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // Load original image
    const originalImage = new Image();
    originalImage.onload = () => {
      // Set canvas size to match original image (maintain resolution)
      canvas.width = originalImage.width;
      canvas.height = originalImage.height;

      // Draw original image first
      ctx.drawImage(originalImage, 0, 0);

      // Apply border if enabled (before other elements)
      if (settings.enableBorder && settings.borderWidth > 0) {
        drawBorder(ctx, canvas, settings);
      }

      // Apply logo directly on original image (if enabled)
      if (settings.enableLogo && settings.logoDataUrl) {
        applyLogo(ctx, canvas, settings, () => {
          // After logo, apply footer text if enabled
          if (settings.enableFooter && settings.footerText) {
            drawFooter(ctx, canvas, settings);
          }
          
              // Finally, apply template on top if enabled (template covers everything)
          if (settings.enableTemplate && settings.templateDataUrl) {
            applyTemplate(ctx, canvas, settings, () => {
              // After template, export based on format
              const format = exportFormat.value;
              if (format === 'jpg') {
                const quality = parseInt(jpgQuality.value) / 100;
                resolve(canvas.toDataURL('image/jpeg', quality));
              } else {
                resolve(canvas.toDataURL('image/png'));
              }
            }, reject);
          } else {
            // Export based on format
            const format = exportFormat.value;
            if (format === 'jpg') {
              const quality = parseInt(jpgQuality.value) / 100;
              resolve(canvas.toDataURL('image/jpeg', quality));
            } else {
              resolve(canvas.toDataURL('image/png'));
            }
          }
        }, reject);
      } else {
        // No logo, apply footer if enabled
        if (settings.enableFooter && settings.footerText) {
          drawFooter(ctx, canvas, settings);
        }
        
        // Apply template if enabled
        if (settings.enableTemplate && settings.templateDataUrl) {
          applyTemplate(ctx, canvas, settings, () => {
            const format = exportFormat.value;
            if (format === 'jpg') {
              const quality = parseInt(jpgQuality.value) / 100;
              resolve(canvas.toDataURL('image/jpeg', quality));
            } else {
              resolve(canvas.toDataURL('image/png'));
            }
          }, reject);
        } else {
          const format = exportFormat.value;
          if (format === 'jpg') {
            const quality = parseInt(jpgQuality.value) / 100;
            resolve(canvas.toDataURL('image/jpeg', quality));
          } else {
            resolve(canvas.toDataURL('image/png'));
          }
        }
      }
    };
    originalImage.onerror = reject;
    originalImage.src = imageDataUrl;
  });
}

/**
 * Apply logo overlay to canvas
 * Logo is always applied directly on the original image
 */
function applyLogo(ctx, canvas, settings, callback, reject) {
  if (!settings.enableLogo || !settings.logoDataUrl) {
    // No logo to apply, call callback
    callback();
    return;
  }

  const logoImage = new Image();
  logoImage.onload = () => {
    // Calculate logo size (percentage of image)
    const logoSizePercent = settings.logoSize || 20;
    const logoWidth = (canvas.width * logoSizePercent) / 100;
    const logoHeight = (logoImage.height * logoWidth) / logoImage.width;

    // Calculate position based on settings
    let x, y;
    const position = settings.logoPosition || 'center';

    switch (position) {
      case 'top-left':
        x = 10;
        y = 10;
        break;
      case 'top-right':
        x = canvas.width - logoWidth - 10;
        y = 10;
        break;
      case 'center':
        x = (canvas.width - logoWidth) / 2;
        y = (canvas.height - logoHeight) / 2;
        break;
      case 'bottom-left':
        x = 10;
        y = canvas.height - logoHeight - 10;
        break;
      case 'bottom-right':
        x = canvas.width - logoWidth - 10;
        y = canvas.height - logoHeight - 10;
        break;
      default:
        x = (canvas.width - logoWidth) / 2;
        y = (canvas.height - logoHeight) / 2;
    }

    // Set opacity
    const opacityValue = (settings.opacity || 100) / 100;
    ctx.globalAlpha = opacityValue;

    // Draw logo directly on original image
    ctx.drawImage(logoImage, x, y, logoWidth, logoHeight);

    // Reset alpha
    ctx.globalAlpha = 1.0;

    // Call callback to continue (frame will be applied after if enabled)
    callback();
  };
  logoImage.onerror = reject;
  logoImage.src = settings.logoDataUrl;
}

/**
 * Draw border around image
 */
function drawBorder(ctx, canvas, settings) {
  const width = parseInt(settings.borderWidth) || 0;
  const color = settings.borderColor || '#000000';
  
  if (width <= 0) return;
  
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.strokeRect(width / 2, width / 2, canvas.width - width, canvas.height - width);
}

/**
 * Draw footer text on canvas
 */
function drawFooter(ctx, canvas, settings) {
  const text = settings.footerText || '';
  const fontSize = parseInt(settings.footerFontSize) || 16;
  const color = settings.footerColor || '#ffffff';
  const position = settings.footerPosition || 'bottom-center';
  
  if (!text) return;
  
  ctx.font = `bold ${fontSize}px Arial, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // Add text shadow for better visibility
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  
  let x, y;
  const padding = 20;
  
  switch (position) {
    case 'bottom-center':
      x = canvas.width / 2;
      y = canvas.height - padding - fontSize / 2;
      break;
    case 'bottom-left':
      ctx.textAlign = 'left';
      x = padding;
      y = canvas.height - padding - fontSize / 2;
      break;
    case 'bottom-right':
      ctx.textAlign = 'right';
      x = canvas.width - padding;
      y = canvas.height - padding - fontSize / 2;
      break;
    case 'top-center':
      x = canvas.width / 2;
      y = padding + fontSize / 2;
      break;
    case 'top-left':
      ctx.textAlign = 'left';
      x = padding;
      y = padding + fontSize / 2;
      break;
    case 'top-right':
      ctx.textAlign = 'right';
      x = canvas.width - padding;
      y = padding + fontSize / 2;
      break;
    default:
      x = canvas.width / 2;
      y = canvas.height - padding - fontSize / 2;
  }
  
  ctx.fillText(text, x, y);
  
  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

/**
 * Apply template overlay (goes on top of everything)
 */
function applyTemplate(ctx, canvas, settings, callback, reject) {
  const templateImage = new Image();
  templateImage.onload = () => {
    // Draw template covering entire canvas
    ctx.drawImage(templateImage, 0, 0, canvas.width, canvas.height);
    callback();
  };
  templateImage.onerror = () => callback();
  templateImage.src = settings.templateDataUrl;
}

/**
 * Download image as file
 */
function downloadImage(dataUrl, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

// Initialize on load
init();
