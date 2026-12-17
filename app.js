(function () {
  'use strict';

  var cfg = window.PORTFOLIO_CONFIG;
  var root = document.documentElement;
  var body = document.body;
  if (!cfg) return;

  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); };
  var pad2 = function (num) { return String(num).padStart(2, '0'); };
  var escapeHtml = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  var playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6.5 8 5.5-8 5.5Z"></path></svg>';
  var arrowIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>';

  var currentTheme = root.dataset.theme === 'light' ? 'light' : 'dark';
  var currentLayout = ['masonry', 'grid', 'list'].indexOf(root.dataset.layout) >= 0 ? root.dataset.layout : 'masonry';

  function applyTheme(theme, persist) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = currentTheme;
    var toggle = $('#themeToggle');
    if (toggle) {
      var label = currentTheme === 'dark' ? '切换到浅色主题' : '切换到深色主题';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', currentTheme === 'dark' ? '#08090d' : '#f2eee7');
    if (persist) {
      try { localStorage.setItem('yhm-theme', currentTheme); } catch (e) {}
    }
  }

  function applyLayout(layout, persist) {
    currentLayout = ['masonry', 'grid', 'list'].indexOf(layout) >= 0 ? layout : 'masonry';
    root.dataset.layout = currentLayout;
    $$('.layout-btn').forEach(function (btn) {
      var active = btn.dataset.layoutBtn === currentLayout;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (persist) {
      try { localStorage.setItem('yhm-layout', currentLayout); } catch (e) {}
    }
  }

  function renderStaticContent() {
    var heroDesc = $('#heroDesc');
    if (heroDesc) heroDesc.textContent = cfg.intro;

    var heroStats = $('#heroStats');
    if (heroStats) {
      heroStats.innerHTML = cfg.stats.map(function (stat) {
        return '<div class="stat"><strong class="stat-value">' + escapeHtml(stat.value) + '</strong><span class="stat-label">' + escapeHtml(stat.label) + '</span></div>';
      }).join('<span class="stat-divider" aria-hidden="true"></span>');
    }

    var aboutTitle = $('#aboutTitle');
    if (aboutTitle) aboutTitle.textContent = cfg.aboutTitle;

    var aboutCopy = $('#aboutCopy');
    if (aboutCopy) {
      aboutCopy.innerHTML = cfg.aboutText.map(function (paragraph) {
        return '<p>' + escapeHtml(paragraph) + '</p>';
      }).join('');
    }

    var directionGrid = $('#directionGrid');
    if (directionGrid) {
      directionGrid.innerHTML = cfg.directions.map(function (item) {
        return '<article class="direction-card">' +
          '<div class="direction-top"><span class="direction-number">' + escapeHtml(item.number) + '</span><span class="direction-en">' + escapeHtml(item.en) + '</span></div>' +
          '<h3>' + escapeHtml(item.title) + '</h3>' +
          '<p>' + escapeHtml(item.desc) + '</p>' +
        '</article>';
      }).join('');
    }
  }

  function renderVideos() {
    var collection = $('#videoCollection');
    if (!collection) return;
    var cards = cfg.videos.map(function (item, index) {
      var ratio = item.orientation === 'portrait' ? '9 / 16' : '16 / 9';
      return '<article class="work-card video-card' + (item.featured ? ' is-featured' : '') + '" data-video-id="' + escapeHtml(item.id) + '" data-orient="' + escapeHtml(item.orientation) + '" tabindex="0" role="button" aria-label="播放视频：' + escapeHtml(item.title) + '" data-reveal style="--delay:' + (index * 70) + 'ms">' +
        '<div class="card-media" style="--ratio:' + ratio + '">' +
          '<img src="' + escapeHtml(item.poster) + '" alt="' + escapeHtml(item.alt) + '" loading="' + (index < 2 ? 'eager' : 'lazy') + '">' +
          '<div class="card-shade" aria-hidden="true"></div>' +
          '<div class="card-topline">' +
            '<span class="card-tag">' + escapeHtml(item.category) + '</span>' +
            (item.featured ? '<span class="card-featured">精选推荐</span>' : '') +
          '</div>' +
          '<span class="card-duration">' + escapeHtml(item.duration) + '</span>' +
          '<span class="play-orb" aria-hidden="true">' + playIcon + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-kicker">' + escapeHtml(item.en) + '</div>' +
          '<h3 class="card-title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="card-desc">' + escapeHtml(item.desc) + '</p>' +
          '<div class="card-foot"><span>点击播放</span><span class="card-arrow" aria-hidden="true">↗</span></div>' +
        '</div>' +
      '</article>';
    }).join('');

    var infoCard = '<article class="info-card" data-reveal style="--delay:' + (cfg.videos.length * 70) + 'ms">' +
      '<div class="info-card-glow" aria-hidden="true"></div>' +
      '<div class="info-card-kicker">LOCAL VIDEO · DIRECT PLAY</div>' +
      '<h3>本地视频<br>直接播放</h3>' +
      '<p>所有视频均已压缩并保存在本站内。点击任意作品卡片，即可在当前页面直接播放，不跳转外部链接。</p>' +
      '<button class="btn btn-primary btn-small js-featured" type="button">' + playIcon + '播放精选短片</button>' +
    '</article>';

    collection.innerHTML = cards + infoCard;
  }

  function renderMaterials() {
    var collection = $('#materialCollection');
    if (!collection) return;
    collection.innerHTML = cfg.materials.map(function (item, index) {
      return '<article class="material-card" data-image-id="' + escapeHtml(item.id) + '" tabindex="0" role="button" aria-label="查看物料：' + escapeHtml(item.title) + '" data-reveal style="--delay:' + (index * 70) + 'ms">' +
        '<div class="material-media" style="--ratio: 3 / 4">' +
          '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt) + '" loading="lazy">' +
          '<div class="card-shade" aria-hidden="true"></div>' +
          '<span class="card-tag material-tag">' + escapeHtml(item.category) + '</span>' +
          '<span class="material-zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5M3 8l5-5M21 8l-5-5M3 16l5 5M21 16l-5 5"></path></svg></span>' +
        '</div>' +
        '<div class="material-body">' +
          '<div class="card-kicker">' + escapeHtml(item.en) + '</div>' +
          '<h3 class="card-title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="card-desc">' + escapeHtml(item.desc) + '</p>' +
          '<div class="card-foot"><span>' + escapeHtml(item.category) + '</span><span class="card-arrow" aria-hidden="true">↗</span></div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function setupReveal() {
    var elements = $$('[data-reveal]');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
    elements.forEach(function (el) { observer.observe(el); });
  }

  function setupHeader() {
    var header = $('#siteHeader');
    var progress = $('#scrollProgress');
    var navLinks = $$('.nav-link');
    var sections = ['top', 'videos', 'materials', 'about'].map(function (id) { return document.getElementById(id); }).filter(Boolean);

    function updateScrollUi() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      var probe = y + window.innerHeight * 0.34;
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.offsetTop <= probe) current = section;
      });
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', current && link.getAttribute('href') === '#' + current.id);
      });
    }

    window.addEventListener('scroll', updateScrollUi, { passive: true });
    window.addEventListener('resize', updateScrollUi);
    updateScrollUi();

    var menuBtn = $('#menuBtn');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        var open = body.classList.toggle('nav-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
      });
    }
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        body.classList.remove('nav-open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.setAttribute('aria-label', '打开导航');
        }
      });
    });
    document.addEventListener('click', function (event) {
      if (body.classList.contains('nav-open') && !event.target.closest('.site-header')) {
        body.classList.remove('nav-open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.setAttribute('aria-label', '打开导航');
        }
      }
    });
  }

  function setupHeroSpotlight() {
    var hero = $('.hero');
    if (!hero) return;
    hero.addEventListener('pointermove', function (event) {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (event.clientX - rect.left).toFixed(1) + 'px');
      hero.style.setProperty('--my', (event.clientY - rect.top).toFixed(1) + 'px');
    });
  }

  var videoModal = $('#videoModal');
  var imageModal = $('#imageModal');
  var modalVideo = $('#modalVideo');
  var playerFrame = $('#playerFrame');
  var currentVideoIndex = -1;
  var currentImageIndex = -1;
  var videoOpener = null;
  var imageOpener = null;

  function closeVideoModal() {
    if (!videoModal || !videoModal.classList.contains('is-open')) return;
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.removeAttribute('poster');
      modalVideo.load();
    }
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    currentVideoIndex = -1;
    if (!imageModal || !imageModal.classList.contains('is-open')) body.classList.remove('modal-open');
    if (videoOpener && document.contains(videoOpener)) {
      try { videoOpener.focus({ preventScroll: true }); } catch (e) {}
    }
    videoOpener = null;
  }

  function showVideo(index, opener) {
    if (!videoModal || !modalVideo || !cfg.videos.length) return;
    if (opener) videoOpener = opener;
    if (imageModal && imageModal.classList.contains('is-open')) closeImageModal();
    currentVideoIndex = (index + cfg.videos.length) % cfg.videos.length;
    var item = cfg.videos[currentVideoIndex];
    $('#videoModalKicker').textContent = item.category + ' · ' + item.en + ' · ' + item.duration;
    $('#videoModalTitle').textContent = item.title;
    $('#videoModalDesc').textContent = item.desc;
    $('#videoCounter').textContent = pad2(currentVideoIndex + 1) + ' / ' + pad2(cfg.videos.length);
    if (playerFrame) {
      playerFrame.classList.remove('is-portrait', 'is-wide');
      playerFrame.classList.add(item.orientation === 'portrait' ? 'is-portrait' : 'is-wide');
    }
    modalVideo.poster = item.poster;
    modalVideo.src = item.src;
    modalVideo.load();
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    var closeBtn = $('.modal-close', videoModal);
    if (closeBtn) {
      try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    }
    window.requestAnimationFrame(function () {
      var playPromise = modalVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
    });
  }

  function openVideo(id, opener) {
    var index = cfg.videos.findIndex(function (item) { return item.id === id; });
    if (index >= 0) showVideo(index, opener);
  }

  function stepVideo(delta) {
    if (currentVideoIndex < 0) return;
    showVideo(currentVideoIndex + delta, null);
  }

  function closeImageModal() {
    if (!imageModal || !imageModal.classList.contains('is-open')) return;
    imageModal.classList.remove('is-open');
    imageModal.setAttribute('aria-hidden', 'true');
    currentImageIndex = -1;
    var image = $('#modalImage');
    if (image) {
      image.removeAttribute('src');
      image.alt = '';
    }
    if (!videoModal || !videoModal.classList.contains('is-open')) body.classList.remove('modal-open');
    if (imageOpener && document.contains(imageOpener)) {
      try { imageOpener.focus({ preventScroll: true }); } catch (e) {}
    }
    imageOpener = null;
  }

  function showImage(index, opener) {
    if (!imageModal || !cfg.materials.length) return;
    if (opener) imageOpener = opener;
    if (videoModal && videoModal.classList.contains('is-open')) closeVideoModal();
    currentImageIndex = (index + cfg.materials.length) % cfg.materials.length;
    var item = cfg.materials[currentImageIndex];
    var image = $('#modalImage');
    if (image) {
      image.src = item.src;
      image.alt = item.alt;
    }
    $('#imageModalKicker').textContent = item.category + ' · ' + item.en;
    $('#imageModalTitle').textContent = item.title;
    $('#imageModalDesc').textContent = item.desc;
    $('#imageCounter').textContent = pad2(currentImageIndex + 1) + ' / ' + pad2(cfg.materials.length);
    imageModal.classList.add('is-open');
    imageModal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    var closeBtn = $('.modal-close', imageModal);
    if (closeBtn) {
      try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function openImage(id, opener) {
    var index = cfg.materials.findIndex(function (item) { return item.id === id; });
    if (index >= 0) showImage(index, opener);
  }

  function stepImage(delta) {
    if (currentImageIndex < 0) return;
    showImage(currentImageIndex + delta, null);
  }

  function setupModals() {
    if (!videoModal || !imageModal) return;

    var featured = cfg.videos.find(function (item) { return item.featured; }) || cfg.videos[0];
    ['headerPlayBtn', 'heroPlayBtn'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn && featured) {
        btn.addEventListener('click', function () { openVideo(featured.id, btn); });
      }
    });

    document.addEventListener('click', function (event) {
      var closeTrigger = event.target.closest('[data-modal-close]');
      if (closeTrigger) {
        if (videoModal.classList.contains('is-open')) closeVideoModal();
        if (imageModal.classList.contains('is-open')) closeImageModal();
        return;
      }

      var videoTrigger = event.target.closest('[data-video-open], .video-card');
      if (videoTrigger) {
        event.preventDefault();
        var videoId = videoTrigger.dataset.videoOpen || videoTrigger.dataset.videoId;
        openVideo(videoId, videoTrigger);
        return;
      }

      var imageTrigger = event.target.closest('[data-image-open], .material-card');
      if (imageTrigger) {
        event.preventDefault();
        var imageId = imageTrigger.dataset.imageOpen || imageTrigger.dataset.imageId;
        openImage(imageId, imageTrigger);
        return;
      }

      var featuredTrigger = event.target.closest('.js-featured');
      if (featuredTrigger && featured) {
        event.preventDefault();
        openVideo(featured.id, featuredTrigger);
      }
    });

    $('#prevVideoBtn').addEventListener('click', function () { stepVideo(-1); });
    $('#nextVideoBtn').addEventListener('click', function () { stepVideo(1); });
    $('#prevImageBtn').addEventListener('click', function () { stepImage(-1); });
    $('#nextImageBtn').addEventListener('click', function () { stepImage(1); });

    document.addEventListener('keydown', function (event) {
      var videoOpen = videoModal.classList.contains('is-open');
      var imageOpen = imageModal.classList.contains('is-open');

      if (videoOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeVideoModal();
        } else if (event.key === 'ArrowLeft' && event.target !== modalVideo) {
          event.preventDefault();
          stepVideo(-1);
        } else if (event.key === 'ArrowRight' && event.target !== modalVideo) {
          event.preventDefault();
          stepVideo(1);
        }
        return;
      }

      if (imageOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeImageModal();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepImage(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepImage(1);
        }
        return;
      }

      if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.work-card, .material-card, .stage-card')) {
        event.preventDefault();
        event.target.click();
      }
    });
  }

  function init() {
    applyTheme(currentTheme, false);
    applyLayout(currentLayout, false);
    renderStaticContent();
    renderVideos();
    renderMaterials();
    setupHeader();
    setupHeroSpotlight();
    setupModals();
    setupReveal();

    var themeToggle = $('#themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
      });
    }

    $$('.layout-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLayout(btn.dataset.layoutBtn, true);
      });
    });
  }

  init();
})();
