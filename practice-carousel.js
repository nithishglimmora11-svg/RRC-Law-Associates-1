/**
 * RRC Law Associates — Homepage Practice Areas Automatic Carousel Controller
 * Features:
 * - Responsive cards per view: Desktop (3), Tablet (2), Mobile (1)
 * - Smooth automatic sliding every 4.5s with clean hover/focus/tab pause
 * - Previous / Next buttons, pagination indicators, keyboard arrows, and mobile touch swipe
 * - Respects prefers-reduced-motion, prevents overlapping intervals or duplicate listeners
 * - Works cleanly across resize and browser reload / bfcache restoration
 */
(function () {
  'use strict';

  function initPracticeAreasCarousel() {
    var root = document.getElementById('practiceAreasCarousel');
    if (!root || root.dataset.paCarouselInit === 'true') return;

    var viewport = root.querySelector('.pa-carousel-viewport');
    var track = root.querySelector('.pa-carousel-track');
    var slides = Array.prototype.slice.call(root.querySelectorAll('.pa-carousel-slide'));
    var prevBtn = document.getElementById('paCarouselPrev');
    var nextBtn = document.getElementById('paCarouselNext');
    var dotsContainer = document.getElementById('paCarouselDots');
    var counterEl = document.getElementById('paCarouselCounter');

    if (!viewport || !track || !slides.length) return;
    root.dataset.paCarouselInit = 'true';

    // Ensure Lucide SVG icons inside carousel cards render even if this script runs independently
    if (root.querySelector('.pa-home-card-icon i[data-lucide]') &&
        window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    var AUTOPLAY_MS = 4500;
    var currentPage = 0;
    var perView = getPerView();
    var totalPages = Math.max(1, Math.ceil(slides.length / perView));
    var autoplayTimer = null;
    var isHoverPaused = false;
    var isFocusPaused = false;
    var isDestroyed = false;

    var reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var prefersReducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;

    // Touch swipe state
    var touchStartX = 0;
    var touchStartY = 0;
    var touchCurrentX = 0;
    var isTouching = false;
    var isHorizontalSwipe = false;

    function getPerView() {
      var w = window.innerWidth || document.documentElement.clientWidth;
      if (w >= 1024) return 3;
      if (w >= 640) return 2;
      return 1;
    }

    function getPageOffsetPx(pageIndex) {
      var clampedPage = Math.max(0, Math.min(pageIndex, totalPages - 1));
      var firstCardIndex = clampedPage * perView;
      var maxStartIndex = Math.max(0, slides.length - perView);
      var targetCardIndex = Math.min(firstCardIndex, maxStartIndex);
      return slides[targetCardIndex].offsetLeft;
    }

    function buildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (var i = 0; i < totalPages; i++) {
        (function (pageIdx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'pa-carousel-dot' + (pageIdx === currentPage ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Go to practice areas slide ' + (pageIdx + 1) + ' of ' + totalPages);
          dot.setAttribute('aria-current', pageIdx === currentPage ? 'true' : 'false');
          dot.addEventListener('click', function () {
            goToPage(pageIdx, true);
          });
          dotsContainer.appendChild(dot);
        })(i);
      }
    }

    function syncIndicators() {
      if (dotsContainer) {
        var dots = dotsContainer.querySelectorAll('.pa-carousel-dot');
        dots.forEach(function (dot, idx) {
          var active = idx === currentPage;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-current', active ? 'true' : 'false');
        });
      }
      if (counterEl) {
        counterEl.textContent = (currentPage + 1) + ' / ' + totalPages;
      }
    }

    function applyTransform(extraDragPx) {
      var offset = getPageOffsetPx(currentPage) - (extraDragPx || 0);
      track.style.transform = 'translate3d(' + (-Math.round(offset)) + 'px, 0, 0)';
    }

    function goToPage(pageIndex, userInitiated) {
      var wrapped = ((pageIndex % totalPages) + totalPages) % totalPages;
      currentPage = wrapped;
      applyTransform(0);
      syncIndicators();
      if (userInitiated) {
        restartAutoplay();
      }
    }

    function nextPage(userInitiated) {
      goToPage(currentPage + 1, userInitiated);
    }

    function prevPage(userInitiated) {
      goToPage(currentPage - 1, userInitiated);
    }

    function canAutoplay() {
      return !isDestroyed && !prefersReducedMotion && !document.hidden && !isHoverPaused && !isFocusPaused && totalPages > 1;
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (!canAutoplay()) return;
      autoplayTimer = setInterval(function () {
        if (canAutoplay()) {
          nextPage(false);
        }
      }, AUTOPLAY_MS);
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    function handleResize() {
      var nextPerView = getPerView();
      var nextTotalPages = Math.max(1, Math.ceil(slides.length / nextPerView));
      if (nextPerView !== perView || nextTotalPages !== totalPages) {
        var firstVisibleCard = currentPage * perView;
        perView = nextPerView;
        totalPages = nextTotalPages;
        currentPage = Math.min(totalPages - 1, Math.floor(firstVisibleCard / perView));
        buildDots();
      }
      applyTransform(0);
      syncIndicators();
    }

    // Button Controls
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevPage(true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextPage(true);
      });
    }

    // Hover & Focus Pause
    var sectionEl = document.getElementById('practice-areas') || root;
    sectionEl.addEventListener('mouseenter', function () {
      isHoverPaused = true;
      stopAutoplay();
    });
    sectionEl.addEventListener('mouseleave', function () {
      isHoverPaused = false;
      startAutoplay();
    });
    sectionEl.addEventListener('focusin', function () {
      isFocusPaused = true;
      stopAutoplay();
    });
    sectionEl.addEventListener('focusout', function (e) {
      if (!sectionEl.contains(e.relatedTarget)) {
        isFocusPaused = false;
        startAutoplay();
      }
    });

    // Keyboard Support
    sectionEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevPage(true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextPage(true);
      }
    });

    // Mobile Touch Swipe Support (Preserves vertical page scrolling)
    viewport.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      isTouching = true;
      isHorizontalSwipe = false;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchCurrentX = touchStartX;
      stopAutoplay();
    }, { passive: true });

    viewport.addEventListener('touchmove', function (e) {
      if (!isTouching || !e.touches || e.touches.length !== 1) return;
      var x = e.touches[0].clientX;
      var y = e.touches[0].clientY;
      var dx = x - touchStartX;
      var dy = y - touchStartY;

      if (!isHorizontalSwipe) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
          isHorizontalSwipe = true;
          track.classList.add('is-dragging');
        } else if (Math.abs(dy) > 10) {
          isTouching = false;
          return;
        }
      }

      if (isHorizontalSwipe) {
        touchCurrentX = x;
        applyTransform(dx * 0.45);
      }
    }, { passive: true });

    function finishTouch() {
      if (!isTouching) return;
      isTouching = false;
      track.classList.remove('is-dragging');
      if (isHorizontalSwipe) {
        var deltaX = touchStartX - touchCurrentX;
        if (Math.abs(deltaX) > 40) {
          if (deltaX > 0) {
            nextPage(true);
          } else {
            prevPage(true);
          }
        } else {
          applyTransform(0);
          startAutoplay();
        }
      } else {
        startAutoplay();
      }
      isHorizontalSwipe = false;
    }

    viewport.addEventListener('touchend', finishTouch, { passive: true });
    viewport.addEventListener('touchcancel', finishTouch, { passive: true });

    // Resize, Visibility, Reduced Motion, Reload / Cleanup Lifecycle
    var resizeRaf = null;
    function onResize() {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(function () {
        resizeRaf = null;
        handleResize();
      });
    }

    function onVisibilityChange() {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    }

    function onPageHide() {
      stopAutoplay();
    }

    function onPageShow() {
      handleResize();
      startAutoplay();
    }

    function onMotionChange(e) {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    }

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    if (reducedMotionQuery) {
      if (typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', onMotionChange);
      } else if (typeof reducedMotionQuery.addListener === 'function') {
        reducedMotionQuery.addListener(onMotionChange);
      }
    }

    window.addEventListener('beforeunload', function () {
      isDestroyed = true;
      stopAutoplay();
    }, { once: true });

    // Expose clean test/debug hook
    window.__rrcPracticeCarousel = {
      getState: function () {
        return {
          currentPage: currentPage,
          totalPages: totalPages,
          perView: perView,
          totalCards: slides.length,
          autoplayActive: autoplayTimer !== null
        };
      },
      next: function () { nextPage(true); },
      prev: function () { prevPage(true); },
      goTo: function (idx) { goToPage(idx, true); }
    };

    // Initial render
    buildDots();
    handleResize();
    startAutoplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPracticeAreasCarousel, { once: true });
  } else {
    initPracticeAreasCarousel();
  }
})();
