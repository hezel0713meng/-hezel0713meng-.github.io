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
      return '<button class="work-media video-poster" type="button" style="--ratio:' + escapeHtml(item.ratio) + '" data-video="' + index + '" aria-label="播放：' + escapeHtml(item.title) + '">' +
        '<img src="' + escapeHtml(item.poster) + '" alt="' + escapeHtml(item.alt || item.title) + '" loading="lazy" decoding="async">' +
        '<span class="play-icon" aria-hidden="true"></span>' +
      '</button>';
    }

    return '<button class="work-media image-button" type="button" style="--ratio:' + escapeHtml(item.ratio) + '" data-image="' + index + '" aria-label="查看：' + escapeHtml(item.title) + '">' +
      '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt || item.title) + '" loading="lazy" decoding="async">' +
    '</button>';
  }

  function playVideo(trigger, item) {
    if (!trigger || !item || !trigger.parentNode) return;
    var video = document.createElement('video');
    video.className = 'work-video';
    video.style.setProperty('--ratio', item.ratio);
    video.controls = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.preload = 'auto';
    video.poster = item.poster;
    video.src = item.src;
    video.setAttribute('aria-label', '播放：' + item.title);
    trigger.parentNode.replaceChild(video, trigger);
    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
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
    var imageTrigger = event.target.closest('[data-image]');
    if (imageTrigger) {
      openLightbox(Number(imageTrigger.dataset.image), imageTrigger);
      return;
    }

    var videoTrigger = event.target.closest('[data-video]');
    if (videoTrigger) {
      playVideo(videoTrigger, items[Number(videoTrigger.dataset.video)]);
    }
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
