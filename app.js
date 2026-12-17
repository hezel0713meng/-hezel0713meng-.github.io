(function () {
  'use strict';

  var items = window.PORTFOLIO_ITEMS || [];
  var works = document.getElementById('works');
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightboxImage');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lastTrigger = null;

  if (!works) return;

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMedia(item, index) {
    if (item.type === 'video') {
      return '<div class="work-media" style="--ratio:' + escapeHtml(item.ratio) + '">' +
        '<video controls playsinline webkit-playsinline preload="metadata" poster="' + escapeHtml(item.poster) + '" src="' + escapeHtml(item.src) + '" aria-label="播放：' + escapeHtml(item.title) + '">' +
          '您的浏览器不支持视频播放。' +
        '</video>' +
      '</div>';
    }

    return '<button class="work-media image-button" type="button" style="--ratio:' + escapeHtml(item.ratio) + '" data-image="' + index + '" aria-label="查看：' + escapeHtml(item.title) + '">' +
      '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt || item.title) + '" loading="lazy">' +
    '</button>';
  }

  function renderWorks() {
    var columns = [0, 1, 2].map(function () {
      var column = document.createElement('div');
      column.className = 'masonry-col';
      return column;
    });

    items.forEach(function (item, index) {
      var card = document.createElement('article');
      card.className = 'work';
      card.style.setProperty('--order', index);
      card.innerHTML = renderMedia(item, index) +
        '<h2 class="work-title">' + escapeHtml(item.title) + '</h2>';
      columns[index % 3].appendChild(card);
    });

    columns.forEach(function (column) {
      works.appendChild(column);
    });
  }

  function openLightbox(index, trigger) {
    var item = items[index];
    if (!item || !lightbox || !lightboxImage) return;
    lastTrigger = trigger || null;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.title;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    var closeButton = lightbox.querySelector('[data-lightbox-close]');
    if (closeButton) closeButton.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  renderWorks();

  works.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-image]');
    if (trigger) openLightbox(Number(trigger.dataset.image), trigger);
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox || event.target.closest('[data-lightbox-close]')) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeLightbox();
  });
})();
