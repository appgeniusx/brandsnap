/**
 * Background Service Worker - Handles image processing requests
 * 
 * Uses OffscreenCanvas API for better performance when processing large images
 * Falls back to regular canvas if OffscreenCanvas is not available
 */

/**
 * Apply branding to image using OffscreenCanvas (preferred) or regular Canvas
 * 
 * @param {string} imageDataUrl - Base64 data URL of original image
 * @param {Object} settings - Branding settings
 * @returns {Promise<string>} - Base64 data URL of branded image
 */
async function applyBranding(imageDataUrl, settings) {
  // Check if OffscreenCanvas is available (better performance)
  if (typeof OffscreenCanvas !== 'undefined') {
    return applyBrandingWithOffscreenCanvas(imageDataUrl, settings);
  } else {
    // Fallback to regular canvas (used in popup)
    return applyBrandingWithCanvas(imageDataUrl, settings);
  }
}

/**
 * Apply branding using OffscreenCanvas (runs off main thread)
 */
async function applyBrandingWithOffscreenCanvas(imageDataUrl, settings) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = async () => {
      try {
        // Create OffscreenCanvas
        const canvas = new OffscreenCanvas(image.width, image.height);
        const ctx = canvas.getContext('2d');

        // Draw original image first
        ctx.drawImage(image, 0, 0);

        // Apply border if enabled
        if (settings.enableBorder && settings.borderWidth > 0) {
          drawBorderOnCanvas(ctx, canvas, settings);
        }

        // Apply logo directly on original image (if enabled)
        if (settings.enableLogo && settings.logoDataUrl) {
          await drawLogoOnCanvas(ctx, canvas, settings);
        }

        // Apply footer text if enabled
        if (settings.enableFooter && settings.footerText) {
          drawFooterOnCanvas(ctx, canvas, settings);
        }

        // Apply template on top if enabled (template covers everything)
        if (settings.enableTemplate && settings.templateDataUrl) {
          await drawImageOnCanvas(ctx, settings.templateDataUrl, 0, 0, canvas.width, canvas.height);
        }

        // Convert to blob then to data URL
        const blob = await canvas.convertToBlob({ type: 'image/png' });
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = reject;
    image.src = imageDataUrl;
  });
}

/**
 * Apply branding using regular Canvas (fallback)
 */
async function applyBrandingWithCanvas(imageDataUrl, settings) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const image = new Image();
    image.onload = async () => {
      try {
        canvas.width = image.width;
        canvas.height = image.height;

        // Draw original image first
        ctx.drawImage(image, 0, 0);

        // Apply border if enabled
        if (settings.enableBorder && settings.borderWidth > 0) {
          drawBorderOnCanvas(ctx, canvas, settings);
        }

        // Apply logo directly on original image (if enabled)
        if (settings.enableLogo && settings.logoDataUrl) {
          await drawLogoOnCanvas(ctx, canvas, settings);
        }

        // Apply footer text if enabled
        if (settings.enableFooter && settings.footerText) {
          drawFooterOnCanvas(ctx, canvas, settings);
        }

        // Apply template on top if enabled (template covers everything)
        if (settings.enableTemplate && settings.templateDataUrl) {
          await drawImageOnCanvas(ctx, settings.templateDataUrl, 0, 0, canvas.width, canvas.height);
        }

        resolve(canvas.toDataURL('image/png'));
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = reject;
    image.src = imageDataUrl;
  });
}

/**
 * Draw image on canvas (helper function)
 */
function drawImageOnCanvas(ctx, imageDataUrl, x, y, width, height) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, x, y, width, height);
      resolve();
    };
    img.onerror = reject;
    img.src = imageDataUrl;
  });
}

/**
 * Draw border on canvas
 */
function drawBorderOnCanvas(ctx, canvas, settings) {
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
function drawFooterOnCanvas(ctx, canvas, settings) {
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
 * Draw logo on canvas with position and opacity
 */
function drawLogoOnCanvas(ctx, canvas, settings) {
  return new Promise((resolve, reject) => {
    const logoImage = new Image();
    logoImage.onload = () => {
      const logoSizePercent = settings.logoSize || 20;
      const logoWidth = (canvas.width * logoSizePercent) / 100;
      const logoHeight = (logoImage.height * logoWidth) / logoImage.width;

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

      const opacityValue = (settings.opacity || 100) / 100;
      ctx.globalAlpha = opacityValue;
      ctx.drawImage(logoImage, x, y, logoWidth, logoHeight);
      ctx.globalAlpha = 1.0;

      resolve();
    };
    logoImage.onerror = reject;
    logoImage.src = settings.logoDataUrl;
  });
}

/**
 * Message handler for background service worker
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'applyBranding') {
    applyBranding(request.imageDataUrl, request.settings)
      .then(result => sendResponse({ success: true, dataUrl: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));

    // Return true to indicate we will send a response asynchronously
    return true;
  }
});

// Log when service worker starts
console.log('Image Branding Extension: Background service worker loaded');
