/**
 * Fluid Grids - Interactive Engine
 * Handles responsive navigation, live Flex/Grid playground, and clipboard interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHighContrastToggle();
  initMobileNav();
  initDemoSwitcher();
  initViewportSimulator();
  initLayoutInspector();
  initCopyCss();
  initLayoutSharing();
  initExportModal();
  initDecisionWizard();
  initShortcutsModal();
  initScrollNav();
  initScrollEnhancements();
  initSubscribeForm();
  registerServiceWorker();
});

/* Service Worker Registration */
function registerServiceWorker() {
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(() => console.log('Fluid Grids Service Worker registered'))
        .catch(err => console.warn('Service Worker registration skipped:', err));
    });
  }
}

/* Toast Notification Utility */
function showToast(message, icon = '✓') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 250);
  }, 2600);
}

/* 0. Theme Toggle with LocalStorage & System Sync */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('fluid-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 
        (prefersDark.matches ? 'dark' : 'light');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('fluid-theme', nextTheme);
      showToast(`Switched to ${nextTheme} theme`, nextTheme === 'dark' ? '🌙' : '☀️');
    });
  }

  prefersDark.addEventListener('change', () => {
    if (!localStorage.getItem('fluid-theme')) {
      document.documentElement.removeAttribute('data-theme');
    }
  });
}

/* 0b. High-Contrast Accessibility Mode Toggle */
function initHighContrastToggle() {
  const contrastBtn = document.getElementById('btnHighContrast');
  const savedContrast = localStorage.getItem('fluid-contrast');

  if (savedContrast === 'high') {
    document.documentElement.setAttribute('data-contrast', 'high');
    if (contrastBtn) contrastBtn.setAttribute('aria-pressed', 'true');
  }

  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      const isHigh = document.documentElement.getAttribute('data-contrast') === 'high';
      if (isHigh) {
        document.documentElement.removeAttribute('data-contrast');
        localStorage.removeItem('fluid-contrast');
        contrastBtn.setAttribute('aria-pressed', 'false');
        showToast('Standard Contrast restored', '👁️');
      } else {
        document.documentElement.setAttribute('data-contrast', 'high');
        localStorage.setItem('fluid-contrast', 'high');
        contrastBtn.setAttribute('aria-pressed', 'true');
        showToast('High Contrast Mode enabled (WCAG AAA)', '👁️');
      }
    });
  }
}

/* 1. Mobile Navigation Toggle & Keyboard Accessibility */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = navLinks.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });

    // Close when clicking any nav item
    navLinks.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when pressing Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus();
      }
    });
  }
}

/* 2. Interactive Flex / Grid Demo Switcher & Dynamic Controls */
function initDemoSwitcher() {
  const btnFlex = document.getElementById('btnFlex');
  const btnGrid = document.getElementById('btnGrid');
  const stage = document.getElementById('demoStage');
  const cssOutput = document.getElementById('cssOutput');
  const gapSelect = document.getElementById('demoGap');
  const flexAlignSelect = document.getElementById('demoFlexAlign');
  const gridColsSelect = document.getElementById('demoGridCols');
  const flexAlignWrap = document.getElementById('flexAlignWrap');
  const gridColsWrap = document.getElementById('gridColsWrap');
  const btnAddItem = document.getElementById('btnAddItem');
  const btnRemoveItem = document.getElementById('btnRemoveItem');
  const btnResetPlayground = document.getElementById('btnResetPlayground');

  if (!btnFlex || !btnGrid || !stage || !cssOutput) return;

  let isGrid = false;

  function updateStage() {
    const gap = gapSelect ? gapSelect.value : '16px';
    stage.style.gap = gap;

    if (isGrid) {
      stage.classList.remove('flex-mode');
      stage.classList.add('grid-mode');
      stage.style.display = 'grid';
      stage.style.justifyContent = '';

      const cols = gridColsSelect ? gridColsSelect.value : 'repeat(3, 1fr)';
      stage.style.gridTemplateColumns = cols;
      cssOutput.textContent = `display: grid; grid-template-columns: ${cols}; gap: ${gap};`;
    } else {
      stage.classList.remove('grid-mode');
      stage.classList.add('flex-mode');
      stage.style.display = 'flex';
      stage.style.gridTemplateColumns = '';

      const align = flexAlignSelect ? flexAlignSelect.value : 'space-between';
      stage.style.justifyContent = align;
      cssOutput.textContent = `display: flex; flex-wrap: wrap; justify-content: ${align}; gap: ${gap};`;
    }
  }

  const presetSelect = document.getElementById('demoPreset');
  const defaultStageHtml = stage.innerHTML;

  function clearPresetClasses() {
    stage.classList.remove(
      'preset-holy-grail',
      'preset-bento',
      'preset-navbar',
      'preset-media'
    );
  }

  function applyPreset(presetKey) {
    clearPresetClasses();
    if (presetKey === 'holy-grail') {
      setGridMode(false);
      stage.classList.add('preset-holy-grail');
      stage.innerHTML = `
        <div class="stage-item preset-hg-header"><div class="stage-num">01</div><h4>&lt;header&gt;</h4><p>grid-area: hg-head</p></div>
        <div class="stage-item preset-hg-nav"><div class="stage-num">02</div><h4>&lt;nav&gt;</h4><p>grid-area: hg-nav</p></div>
        <div class="stage-item preset-hg-main"><div class="stage-num">03</div><h4>&lt;main&gt; Article</h4><p>grid-area: hg-main</p></div>
        <div class="stage-item preset-hg-aside"><div class="stage-num">04</div><h4>&lt;aside&gt;</h4><p>grid-area: hg-aside</p></div>
        <div class="stage-item preset-hg-footer"><div class="stage-num">05</div><h4>&lt;footer&gt;</h4><p>grid-area: hg-foot</p></div>
      `;
      cssOutput.textContent = 'display: grid; grid-template-areas: "header header header" "nav main aside" "footer footer footer"; grid-template-columns: 140px 1fr 140px;';
      showToast('Loaded Holy Grail Grid Preset', '🏛️');
    } else if (presetKey === 'bento-grid') {
      setGridMode(false);
      stage.classList.add('preset-bento');
      stage.innerHTML = `
        <div class="stage-item preset-bento-hero"><div class="stage-num">01</div><h4>Hero Bento Feature</h4><p>grid-column: span 2; grid-row: span 2;</p></div>
        <div class="stage-item"><div class="stage-num">02</div><h4>Live Metrics</h4><p>Analytics cell</p></div>
        <div class="stage-item"><div class="stage-num">03</div><h4>Activity Feed</h4><p>Real-time stream</p></div>
        <div class="stage-item preset-bento-banner"><div class="stage-num">04</div><h4>Full Width Bento Banner</h4><p>grid-column: span 3;</p></div>
      `;
      cssOutput.textContent = 'display: grid; grid-template-columns: repeat(3, 1fr); /* With span 2 and span 3 cells */';
      showToast('Loaded Bento 2D Grid Preset', '🍱');
    } else if (presetKey === 'product-grid') {
      setGridMode(false);
      if (gridColsSelect) gridColsSelect.value = 'repeat(auto-fit, minmax(140px, 1fr))';
      stage.innerHTML = defaultStageHtml;
      updateStage();
      showToast('Loaded Auto-Fit Product Cards Preset', '🛍️');
    } else if (presetKey === 'navbar-flex') {
      setFlexMode(false);
      stage.classList.add('preset-navbar');
      stage.innerHTML = `
        <div class="stage-item preset-nav-brand"><div class="stage-num">01</div><h4>FluidGrids™</h4><p>flex-shrink: 0</p></div>
        <div class="stage-item preset-nav-links"><div class="stage-num">02</div><h4>Features · Docs · Pricing</h4><p>flex: 1; center</p></div>
        <div class="stage-item preset-nav-cta"><div class="stage-num">03</div><h4>Get Started →</h4><p>flex-shrink: 0</p></div>
      `;
      cssOutput.textContent = 'display: flex; justify-content: space-between; align-items: center; flex-wrap: nowrap;';
      showToast('Loaded Flexbox Navbar Preset', '🧭');
    } else if (presetKey === 'media-object') {
      setFlexMode(false);
      stage.classList.add('preset-media');
      stage.innerHTML = `
        <div class="preset-media-avatar">FG</div>
        <div class="stage-item preset-media-body"><div class="stage-num">01</div><h4>Media Object Container</h4><p>flex: 1; Dynamic alignment alongside media avatar icon.</p></div>
      `;
      cssOutput.textContent = 'display: flex; align-items: flex-start; gap: 18px;';
      showToast('Loaded Media Object Preset', '🖼️');
    } else {
      clearPresetClasses();
      stage.innerHTML = defaultStageHtml;
      updateStage();
      showToast('Restored Custom Playground', '⚙️');
    }
  }

  function setFlexMode(resetPreset = true) {
    isGrid = false;
    btnFlex.classList.add('active');
    btnFlex.setAttribute('aria-pressed', 'true');
    btnGrid.classList.remove('active');
    btnGrid.setAttribute('aria-pressed', 'false');

    if (flexAlignWrap) flexAlignWrap.style.display = 'flex';
    if (gridColsWrap) gridColsWrap.style.display = 'none';

    if (resetPreset && presetSelect && presetSelect.value !== 'custom') {
      presetSelect.value = 'custom';
      clearPresetClasses();
      stage.innerHTML = defaultStageHtml;
    }

    updateStage();
  }

  function setGridMode(resetPreset = true) {
    isGrid = true;
    btnGrid.classList.add('active');
    btnGrid.setAttribute('aria-pressed', 'true');
    btnFlex.classList.remove('active');
    btnFlex.setAttribute('aria-pressed', 'false');

    if (flexAlignWrap) flexAlignWrap.style.display = 'none';
    if (gridColsWrap) gridColsWrap.style.display = 'flex';

    if (resetPreset && presetSelect && presetSelect.value !== 'custom') {
      presetSelect.value = 'custom';
      clearPresetClasses();
      stage.innerHTML = defaultStageHtml;
    }

    updateStage();
  }

  btnFlex.addEventListener('click', () => setFlexMode(true));
  btnGrid.addEventListener('click', () => setGridMode(true));

  if (presetSelect) {
    presetSelect.addEventListener('change', (e) => {
      applyPreset(e.target.value);
    });
  }

  if (gapSelect) gapSelect.addEventListener('change', () => {
    if (presetSelect && presetSelect.value !== 'custom') {
      presetSelect.value = 'custom';
      clearPresetClasses();
    }
    updateStage();
  });
  if (flexAlignSelect) flexAlignSelect.addEventListener('change', () => {
    if (presetSelect && presetSelect.value !== 'custom') {
      presetSelect.value = 'custom';
      clearPresetClasses();
    }
    updateStage();
  });
  if (gridColsSelect) gridColsSelect.addEventListener('change', () => {
    if (presetSelect && presetSelect.value !== 'custom') {
      presetSelect.value = 'custom';
      clearPresetClasses();
    }
    updateStage();
  });

  // Dynamic Add Item
  if (btnAddItem) {
    btnAddItem.addEventListener('click', () => {
      const currentItems = stage.querySelectorAll('.stage-item');
      const nextNum = String(currentItems.length + 1).padStart(2, '0');
      const titles = ['Component Box', 'Flex Item', 'Grid Cell', 'Widget Block', 'Sub-grid Column'];
      const randomTitle = titles[currentItems.length % titles.length];

      const newItem = document.createElement('div');
      newItem.className = 'stage-item';
      newItem.innerHTML = `
        <div class="stage-num">${nextNum}</div>
        <h4>${randomTitle}</h4>
        <p>Dynamic node</p>
      `;
      stage.appendChild(newItem);
      showToast(`Added card item #${nextNum}`, '➕');
    });
  }

  // Dynamic Remove Item
  if (btnRemoveItem) {
    btnRemoveItem.addEventListener('click', () => {
      const items = stage.querySelectorAll('.stage-item');
      if (items.length > 2) {
        stage.removeChild(items[items.length - 1]);
        showToast('Removed layout item card', '➖');
      } else {
        showToast('Minimum 2 cards required', 'ℹ️');
      }
    });
  }

  // Reset Playground to Default Configuration
  if (btnResetPlayground) {
    btnResetPlayground.addEventListener('click', () => {
      if (gapSelect) gapSelect.value = '16px';
      if (flexAlignSelect) flexAlignSelect.value = 'space-between';
      if (gridColsSelect) gridColsSelect.value = 'repeat(3, 1fr)';
      if (presetSelect) presetSelect.value = 'custom';

      clearPresetClasses();
      stage.innerHTML = defaultStageHtml;
      stage.classList.remove('viewport-tablet', 'viewport-mobile', 'inspector-active');

      document.querySelectorAll('.viewport-btn[data-viewport]').forEach(btn => {
        const isDesktop = btn.dataset.viewport === 'desktop';
        btn.classList.toggle('active', isDesktop);
        btn.setAttribute('aria-pressed', isDesktop ? 'true' : 'false');
      });

      const indicator = document.getElementById('viewportIndicator');
      if (indicator) indicator.textContent = 'Width: 100% (Fluid)';

      const inspectorBtn = document.getElementById('btnToggleInspector');
      if (inspectorBtn) {
        inspectorBtn.classList.remove('active');
        inspectorBtn.setAttribute('aria-pressed', 'false');
      }

      setFlexMode(false);

      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      showToast('Playground reset to defaults', '🔄');
    });
  }

  // Initial stage configuration
  updateStage();
}

/* 2b. Device Viewport Simulation Controls */
function initViewportSimulator() {
  const viewportBtns = document.querySelectorAll('.viewport-btn[data-viewport]');
  const stage = document.getElementById('demoStage');
  const indicator = document.getElementById('viewportIndicator');

  if (!viewportBtns.length || !stage) return;

  viewportBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.viewport;
      viewportBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      stage.classList.remove('viewport-tablet', 'viewport-mobile');

      if (mode === 'tablet') {
        stage.classList.add('viewport-tablet');
        if (indicator) indicator.textContent = 'Width: 768px (Tablet)';
        showToast('Viewport set to Tablet (768px)', '📱');
      } else if (mode === 'mobile') {
        stage.classList.add('viewport-mobile');
        if (indicator) indicator.textContent = 'Width: 375px (Mobile)';
        showToast('Viewport set to Mobile (375px)', '📱');
      } else {
        if (indicator) indicator.textContent = 'Width: 100% (Fluid)';
        showToast('Viewport set to Fluid Desktop (100%)', '💻');
      }
    });
  });
}

/* 2c. Layout Alignment Inspector Overlay */
function initLayoutInspector() {
  const inspectorBtn = document.getElementById('btnToggleInspector');
  const stage = document.getElementById('demoStage');

  if (!inspectorBtn || !stage) return;

  function updateTrackBadges() {
    const isGrid = stage.classList.contains('grid-mode');
    const items = stage.querySelectorAll('.stage-item');
    items.forEach((item, idx) => {
      if (isGrid) {
        item.setAttribute('data-track', `Cell ${idx + 1}`);
      } else {
        item.setAttribute('data-track', `Item ${idx + 1}`);
      }
    });
  }

  function toggleInspector() {
    const isActive = stage.classList.toggle('inspector-active');
    inspectorBtn.classList.toggle('active', isActive);
    inspectorBtn.setAttribute('aria-pressed', isActive ? 'true' : 'false');

    if (isActive) {
      updateTrackBadges();
      showToast('Layout Inspector enabled 📐', '🔍');
    } else {
      showToast('Layout Inspector disabled', 'ℹ️');
    }
  }

  inspectorBtn.addEventListener('click', toggleInspector);

  // Re-calculate track badges when items change or stage updates
  const observer = new MutationObserver(() => {
    if (stage.classList.contains('inspector-active')) {
      updateTrackBadges();
    }
  });
  observer.observe(stage, { childList: true, attributes: true, attributeFilter: ['class'] });
}

/* 3. Copy CSS to Clipboard */
function initCopyCss() {
  const btnCopy = document.getElementById('btnCopyCss');
  const copyBtnText = document.getElementById('copyBtnText');
  const cssOutput = document.getElementById('cssOutput');

  if (!btnCopy || !copyBtnText || !cssOutput) return;

  btnCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(cssOutput.textContent.trim());
      copyBtnText.textContent = 'Copied!';
      btnCopy.classList.add('btn-primary');
      btnCopy.classList.remove('btn-secondary');
      showToast('Active CSS rule copied to clipboard!', '📋');

      setTimeout(() => {
        copyBtnText.textContent = 'Copy CSS';
        btnCopy.classList.remove('btn-primary');
        btnCopy.classList.add('btn-secondary');
      }, 2000);
    } catch {
      copyBtnText.textContent = 'Selected';
    }
  });
}

/* 3b. Layout Deep-Linking & Web Share API */
function initLayoutSharing() {
  const btnShare = document.getElementById('btnShareLayout');
  const stage = document.getElementById('demoStage');
  const btnFlex = document.getElementById('btnFlex');
  const btnGrid = document.getElementById('btnGrid');
  const gapSelect = document.getElementById('demoGap');
  const flexAlignSelect = document.getElementById('demoFlexAlign');
  const gridColsSelect = document.getElementById('demoGridCols');
  const presetSelect = document.getElementById('demoPreset');

  if (!btnShare || !stage) return;

  function buildHashUrl() {
    const isGrid = stage.classList.contains('grid-mode');
    const params = new URLSearchParams();
    params.set('engine', isGrid ? 'grid' : 'flex');
    if (gapSelect) params.set('gap', gapSelect.value);
    if (isGrid && gridColsSelect) {
      params.set('cols', gridColsSelect.value);
    } else if (!isGrid && flexAlignSelect) {
      params.set('align', flexAlignSelect.value);
    }
    if (presetSelect && presetSelect.value !== 'custom') {
      params.set('preset', presetSelect.value);
    }
    return '#' + params.toString();
  }

  function restoreFromHash() {
    if (!window.location.hash || window.location.hash.length < 2) return;
    try {
      const hash = window.location.hash.replace(/^#/, '');
      const params = new URLSearchParams(hash);
      const preset = params.get('preset');
      const engine = params.get('engine');
      const gap = params.get('gap');
      const align = params.get('align');
      const cols = params.get('cols');

      if (preset && presetSelect && preset !== 'custom') {
        presetSelect.value = preset;
        presetSelect.dispatchEvent(new Event('change'));
        showToast(`Loaded shared '${preset}' layout!`, '🔗');
        return;
      }

      if (gap && gapSelect) {
        gapSelect.value = gap;
      }

      if (engine === 'grid') {
        if (cols && gridColsSelect) gridColsSelect.value = cols;
        if (btnGrid) btnGrid.click();
      } else if (engine === 'flex') {
        if (align && flexAlignSelect) flexAlignSelect.value = align;
        if (btnFlex) btnFlex.click();
      }

      if (gapSelect) gapSelect.dispatchEvent(new Event('change'));
      showToast('Loaded shared layout from URL! 🔗', '✨');
    } catch {
      // Ignore malformed hash
    }
  }

  async function handleShare() {
    const hash = buildHashUrl();
    const shareUrl = window.location.origin + window.location.pathname + hash;
    history.replaceState(null, '', hash);

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Fluid Grids - Responsive Layout Architecture',
          text: 'Check out this interactive CSS Flexbox and Grid layout on Fluid Grids!',
          url: shareUrl,
        });
        showToast('Layout shared successfully!', '🔗');
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable layout URL copied to clipboard!', '🔗');
    } catch {
      showToast('URL updated in address bar', 'ℹ️');
    }
  }

  btnShare.addEventListener('click', handleShare);

  restoreFromHash();
}

/* 4. Active Link Highlight on Scroll */
function initScrollNav() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  });
}

/* 5. Scroll Progress & Back to Top */
function initScrollEnhancements() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* 6. Newsletter Subscription Form */
function initSubscribeForm() {
  const form = document.getElementById('subscribeForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you for subscribing to Fluid Grids!', '🎉');
      form.reset();
    });
  }
}

/* 7. Interactive Code Export Modal */
function initExportModal() {
  const exportBtn = document.getElementById('btnExportCode');
  const modal = document.getElementById('exportModal');
  const modalClose = document.getElementById('modalClose');
  const modalCode = document.getElementById('modalCodeSnippet');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const copySnippetBtn = document.getElementById('btnCopySnippet');
  const downloadBtn = document.getElementById('btnDownloadTemplate');
  const downloadBtnText = document.getElementById('downloadBtnText');
  const stage = document.getElementById('demoStage');
  const cssOutput = document.getElementById('cssOutput');

  if (!exportBtn || !modal || !modalCode) return;

  let activeTab = 'boilerplate';

  function generateCode() {
    const isGrid = stage.classList.contains('grid-mode');
    const stageItems = stage.querySelectorAll('.stage-item');
    const activeCss = cssOutput ? cssOutput.textContent.trim() : '';

    const itemsHtml = Array.from(stageItems).map((item, idx) => {
      const num = item.querySelector('.stage-num')?.textContent || String(idx + 1).padStart(2, '0');
      const title = item.querySelector('h4')?.textContent || 'Card Item';
      const desc = item.querySelector('p')?.textContent || 'Responsive block';
      return `  <div class="layout-card">\n    <span class="card-num">${num}</span>\n    <h3>${title}</h3>\n    <p>${desc}</p>\n  </div>`;
    }).join('\n');

    const htmlOnly = `<div class="${isGrid ? 'grid-container' : 'flex-container'}">\n${itemsHtml}\n</div>`;

    const cssOnly = `/* Layout Container */\n.${isGrid ? 'grid-container' : 'flex-container'} {\n  ${activeCss.split('; ').join(';\n  ')}\n}\n\n/* Card Styles */\n.layout-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 16px;\n  box-shadow: 0 1px 3px rgba(0,0,0,0.05);\n}\n\n.card-num {\n  font-weight: 800;\n  color: #2563eb;\n  font-size: 0.75rem;\n}\n\n.layout-card h3 {\n  margin: 4px 0 2px;\n  font-size: 1rem;\n}\n\n.layout-card p {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}`;

    const boilerplate = `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Fluid Grids Layout Export</title>\n  <style>\n    body {\n      font-family: system-ui, -apple-system, sans-serif;\n      padding: 32px;\n      background: #f8fafc;\n      color: #0f172a;\n      line-height: 1.5;\n    }\n\n${cssOnly.split('\n').map(line => '    ' + line).join('\n')}\n  </style>\n</head>\n<body>\n\n${htmlOnly.split('\n').map(line => '  ' + line).join('\n')}\n\n</body>\n</html>`;

    if (activeTab === 'html') {
      modalCode.textContent = htmlOnly;
    } else if (activeTab === 'css') {
      modalCode.textContent = cssOnly;
    } else {
      modalCode.textContent = boilerplate;
    }

    if (downloadBtnText) {
      downloadBtnText.textContent = activeTab === 'css' ? 'Download .css' : 'Download .html';
    }
  }

  function openModal() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    generateCode();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  exportBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  modalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modalTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeTab = tab.dataset.tab;
      generateCode();
    });
  });

  if (copySnippetBtn) {
    copySnippetBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(modalCode.textContent);
        showToast('Code snippet copied to clipboard!', '📋');
      } catch {
        showToast('Snippet selected', 'ℹ️');
      }
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const mimeType = activeTab === 'css' ? 'text/css' : 'text/html';
      const blob = new Blob([modalCode.textContent], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fluid-${activeTab === 'css' ? 'styles.css' : 'layout.html'}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('File downloaded successfully!', '💾');
    });
  }
}

/* 7b. Interactive 'Flex or Grid?' Decision Assistant Wizard */
function initDecisionWizard() {
  const launchBtn = document.getElementById('btnLaunchWizard');
  const modal = document.getElementById('wizardModal');
  const closeBtn = document.getElementById('wizardClose');
  const resetBtn = document.getElementById('btnWizardReset');
  const applyBtn = document.getElementById('btnWizardApply');
  const resultBox = document.getElementById('wizardResult');
  const form = document.getElementById('wizardForm');

  if (!modal || !resultBox || !form) return;

  let currentRecommendation = 'flex';

  function calculateRecommendation() {
    const q1 = form.elements['w_q1'] ? form.elements['w_q1'].value : 'flex';
    const q2 = form.elements['w_q2'] ? form.elements['w_q2'].value : 'flex';
    const q3 = form.elements['w_q3'] ? form.elements['w_q3'].value : 'flex';

    let gridScore = 0;
    if (q1 === 'grid') gridScore++;
    if (q2 === 'grid') gridScore++;
    if (q3 === 'grid') gridScore++;

    if (gridScore >= 2) {
      currentRecommendation = 'grid';
      resultBox.innerHTML = `
        <div class="wizard-recommendation-title">📐 Recommended Engine: CSS Grid</div>
        <p class="wizard-recommendation-desc">
          Your component requires structured 2-dimensional alignment, container-first track control, or multi-slot spanning. CSS Grid is engineered for precise matrix layouts without hacky wrapper divs.
        </p>
      `;
    } else {
      currentRecommendation = 'flex';
      resultBox.innerHTML = `
        <div class="wizard-recommendation-title">⚡ Recommended Engine: CSS Flexbox</div>
        <p class="wizard-recommendation-desc">
          Your component operates on 1-dimensional linear flow, content-first sizing, or sequential wrapping. Flexbox excels at dynamic space distribution and element centering.
        </p>
      `;
    }
  }

  function openWizard() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    calculateRecommendation();
    document.body.style.overflow = 'hidden';
  }

  function closeWizard() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (launchBtn) launchBtn.addEventListener('click', openWizard);
  if (closeBtn) closeBtn.addEventListener('click', closeWizard);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeWizard();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeWizard();
    }
  });

  form.addEventListener('change', calculateRecommendation);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      calculateRecommendation();
      showToast('Wizard answers reset', '🔄');
    });
  }

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      closeWizard();
      if (currentRecommendation === 'grid') {
        const gridBtn = document.getElementById('btnGrid');
        if (gridBtn) gridBtn.click();
        showToast('Applied CSS Grid recommendation to playground!', '📐');
      } else {
        const flexBtn = document.getElementById('btnFlex');
        if (flexBtn) flexBtn.click();
        showToast('Applied CSS Flexbox recommendation to playground!', '⚡');
      }
    });
  }

  calculateRecommendation();
}

/* 7. Keyboard Shortcuts System & Global Hotkeys Navigation */
function initShortcutsModal() {
  const btnShortcuts = document.getElementById('btnShortcuts');
  const modal = document.getElementById('shortcutsModal');
  const closeBtn = document.getElementById('shortcutsClose');

  if (!modal) return;

  function openShortcuts() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeShortcuts() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function toggleShortcuts() {
    if (modal.classList.contains('active')) {
      closeShortcuts();
    } else {
      openShortcuts();
    }
  }

  if (btnShortcuts) {
    btnShortcuts.addEventListener('click', toggleShortcuts);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeShortcuts);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeShortcuts();
    }
  });

  // Global Hotkey Navigation Listener
  document.addEventListener('keydown', (e) => {
    const activeEl = document.activeElement;
    const isTyping = activeEl && (
      activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      activeEl.tagName === 'SELECT' ||
      activeEl.isContentEditable
    );

    // Escape always closes shortcuts modal if open
    if (e.key === 'Escape') {
      if (modal.classList.contains('active')) {
        closeShortcuts();
      }
      return;
    }

    // Ignore single-key shortcuts while typing or when browser modifier keys are held
    if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      e.preventDefault();
      toggleShortcuts();
    } else if (e.key === 't' || e.key === 'T') {
      const themeBtn = document.getElementById('themeToggle');
      if (themeBtn) themeBtn.click();
    } else if (e.key === 'f' || e.key === 'F') {
      const flexBtn = document.getElementById('btnFlex');
      if (flexBtn) flexBtn.click();
    } else if (e.key === 'g' || e.key === 'G') {
      const gridBtn = document.getElementById('btnGrid');
      if (gridBtn) gridBtn.click();
    } else if (e.key === 'e' || e.key === 'E') {
      const exportBtn = document.getElementById('btnExportCode');
      if (exportBtn) exportBtn.click();
    } else if (e.key === 'i' || e.key === 'I') {
      const inspectorBtn = document.getElementById('btnToggleInspector');
      if (inspectorBtn) inspectorBtn.click();
    } else if (e.key === 'w' || e.key === 'W') {
      const wizardBtn = document.getElementById('btnLaunchWizard');
      if (wizardBtn) wizardBtn.click();
    } else if (e.key === 's' || e.key === 'S') {
      const shareBtn = document.getElementById('btnShareLayout');
      if (shareBtn) shareBtn.click();
    } else if (e.key === 'h' || e.key === 'H') {
      const contrastBtn = document.getElementById('btnHighContrast');
      if (contrastBtn) contrastBtn.click();
    }
  });
}
