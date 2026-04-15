/**
 * Content Script - Auto-detects and intercepts file uploads
 * 
 * This script:
 * - Monitors file input elements on the page
 * - Intercepts image uploads
 * - Applies branding automatically
 * - Replaces uploaded file with branded version
 * - Gracefully handles sites that block DOM manipulation
 */

(function() {
  'use strict';

  // Track processed inputs to avoid duplicate processing
  const processedInputs = new WeakSet();

  /**
   * Check if branding is enabled
   */
  async function isBrandingEnabled() {
    try {
      const result = await chrome.storage.local.get(['enableLogo', 'logoDataUrl']);
      return result.enableLogo && result.logoDataUrl;
    } catch (error) {
      console.error('Error checking branding settings:', error);
      return false;
    }
  }

  /**
   * Process image file and apply branding
   */
  async function processImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const imageDataUrl = e.target.result;
          
          // Get branding settings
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

          // Apply branding via background script (uses OffscreenCanvas for better performance)
          const response = await chrome.runtime.sendMessage({
            action: 'applyBranding',
            imageDataUrl: imageDataUrl,
            settings: settings
          });

          if (response && response.success) {
            const brandedFile = dataUrlToFile(response.dataUrl, file.name);
            resolve(brandedFile);
          } else {
            reject(new Error(response?.error || 'Failed to apply branding'));
          }
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Convert data URL to File object
   */
  function dataUrlToFile(dataUrl, filename) {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }

  /**
   * Intercept file input change event
   */
  function interceptFileInput(input) {
    if (processedInputs.has(input)) {
      return; // Already processed
    }

    processedInputs.add(input);

    input.addEventListener('change', async function(e) {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;

      // Check if branding is enabled
      const brandingEnabled = await isBrandingEnabled();
      if (!brandingEnabled) {
        return; // Branding not configured, skip processing
      }

      // Filter image files only
      const imageFiles = files.filter(file => 
        file.type.match(/^image\/(png|jpeg|jpg)$/i)
      );

      if (imageFiles.length === 0) return;

      try {
        // Process each image file
        const processedFiles = await Promise.all(
          imageFiles.map(file => processImageFile(file))
        );

        // Replace files in input
        // Create a new FileList-like object
        const dataTransfer = new DataTransfer();
        processedFiles.forEach(file => dataTransfer.items.add(file));
        
        // Add non-image files back
        files.filter(file => 
          !file.type.match(/^image\/(png|jpeg|jpg)$/i)
        ).forEach(file => dataTransfer.items.add(file));

        // Replace files
        input.files = dataTransfer.files;

        // Trigger change event for compatibility
        const changeEvent = new Event('change', { bubbles: true });
        input.dispatchEvent(changeEvent);

        console.log('Image branding applied automatically');
      } catch (error) {
        console.error('Error applying branding:', error);
        // Gracefully fail - don't break the upload
      }
    }, { once: false });
  }

  /**
   * Find and intercept existing file inputs
   */
  function findAndInterceptInputs() {
    const inputs = document.querySelectorAll('input[type="file"]');
    inputs.forEach(input => {
      if (!processedInputs.has(input)) {
        interceptFileInput(input);
      }
    });
  }

  /**
   * Observe DOM for new file inputs (dynamic content)
   */
  function observeForNewInputs() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            // Check if the added node is a file input
            if (node.tagName === 'INPUT' && node.type === 'file') {
              interceptFileInput(node);
            }
            // Check for file inputs within the added node
            const inputs = node.querySelectorAll?.('input[type="file"]');
            if (inputs) {
              inputs.forEach(input => interceptFileInput(input));
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Initialize content script
   */
  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        findAndInterceptInputs();
        observeForNewInputs();
      });
    } else {
      findAndInterceptInputs();
      observeForNewInputs();
    }
  }

  // Start interception
  init();

  // Also intercept on form submissions as fallback
  document.addEventListener('submit', async function(e) {
    const form = e.target;
    if (!form.tagName || form.tagName !== 'FORM') return;

    const fileInputs = form.querySelectorAll('input[type="file"]');
    if (fileInputs.length === 0) return;

    const brandingEnabled = await isBrandingEnabled();
    if (!brandingEnabled) return;

    for (const input of fileInputs) {
      if (input.files.length === 0) continue;

      const files = Array.from(input.files);
      const imageFiles = files.filter(file => 
        file.type.match(/^image\/(png|jpeg|jpg)$/i)
      );

      if (imageFiles.length === 0) continue;

      try {
        const processedFiles = await Promise.all(
          imageFiles.map(file => processImageFile(file))
        );

        const dataTransfer = new DataTransfer();
        processedFiles.forEach(file => dataTransfer.items.add(file));
        files.filter(file => 
          !file.type.match(/^image\/(png|jpeg|jpg)$/i)
        ).forEach(file => dataTransfer.items.add(file));

        input.files = dataTransfer.files;
      } catch (error) {
        console.error('Error processing files on form submit:', error);
        // Continue without branding if processing fails
      }
    }
  }, true);

})();
