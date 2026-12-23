/**
 * RRC Law Associates — Consumer Protection & Disputes Interactive Controller
 * Handles: Lucide icons, header clearance sync, reduced-motion-safe scroll reveals,
 * mobile drawer integration, interactive common disputes accordion, interactive
 * document checklist with review pre-fill, keyboard-accessible FAQ accordion,
 * service pre-fill, and Web3Forms consultation enquiry submission.
 */
(function () {
  'use strict';

  function initConsumerProtectionPage() {
    if (document.body.dataset.cpdInit === 'true') return;
    document.body.dataset.cpdInit = 'true';

    // 1. Render Lucide vector icons
    function renderLucideIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }
    renderLucideIcons();
    window.addEventListener('load', renderLucideIcons, { once: true });

    // 2. Sync Breadcrumb Top Clearance With Fixed Topbar + Header
    function syncHeaderClearance() {
      var headerEl = document.querySelector('header.header');
      if (!headerEl) return;
      var rect = headerEl.getBoundingClientRect();
      if (rect.bottom > 0) {
        document.body.style.setProperty('--cpd-header-offset', Math.ceil(rect.bottom) + 'px');
      }
    }
    syncHeaderClearance();
    window.addEventListener('resize', function () {
      window.requestAnimationFrame(syncHeaderClearance);
    }, { passive: true });
    window.addEventListener('load', syncHeaderClearance, { once: true });

    if ('ResizeObserver' in window) {
      var headerObs = new ResizeObserver(function () {
        syncHeaderClearance();
      });
      var topbarEl = document.querySelector('.rrc-topbar');
      var headerEl = document.querySelector('header.header');
      if (topbarEl) headerObs.observe(topbarEl);
      if (headerEl) headerObs.observe(headerEl);
    }

    // 3. Reduced-Motion-Safe Scroll Reveals & Timeline Progression
    (function initScrollReveals() {
      var revealEls = Array.prototype.slice.call(document.querySelectorAll('.cpd-reveal'));
      if (!revealEls.length) return;

      var prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(function (el) {
          el.classList.add('is-visible');
        });
        return;
      }

      document.body.classList.add('cpd-anim-ready');

      function revealInOrAboveViewport() {
        var vh = window.innerHeight || document.documentElement.clientHeight;
        revealEls.forEach(function (el) {
          if (el.classList.contains('is-visible')) return;
          var rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.96) {
            el.classList.add('is-visible');
          }
        });
      }

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.06,
        rootMargin: '0px 0px -20px 0px'
      });

      revealInOrAboveViewport();
      revealEls.forEach(function (el) {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });

      var ticking = false;
      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(function () {
            revealInOrAboveViewport();
            ticking = false;
          });
        }
      }, { passive: true });
    })();

    // 4. Mobile Menu Drawer Safeguard (Compatible With mega-menu.js)
    (function initMobileDrawer() {
      var menuToggle = document.getElementById('menuToggle');
      var mobileMenu = document.getElementById('mobileMenu');
      var closeMenu = document.getElementById('closeMenu');

      if (!mobileMenu || mobileMenu.dataset.cpdDrawerInit === 'true') return;
      mobileMenu.dataset.cpdDrawerInit = 'true';

      function closeDrawer() {
        mobileMenu.classList.remove('open', 'active');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }

      if (menuToggle) {
        menuToggle.addEventListener('click', function (e) {
          e.preventDefault();
          mobileMenu.classList.add('open', 'active');
          menuToggle.setAttribute('aria-expanded', 'true');
          document.body.style.overflow = 'hidden';
        });
      }

      if (closeMenu) {
        closeMenu.addEventListener('click', closeDrawer);
      }

      document.addEventListener('click', function (e) {
        if (mobileMenu.classList.contains('open') || mobileMenu.classList.contains('active')) {
          if (!mobileMenu.contains(e.target) && menuToggle && !menuToggle.contains(e.target)) {
            closeDrawer();
          }
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && (mobileMenu.classList.contains('open') || mobileMenu.classList.contains('active'))) {
          closeDrawer();
        }
      });
    })();

    // 5. Generic Accessible Single-Open Accordion Helper
    function initAccordion(containerId, itemSelector, triggerSelector, panelSelector) {
      var container = document.getElementById(containerId);
      if (!container) return;

      var items = Array.prototype.slice.call(container.querySelectorAll(itemSelector));
      var triggers = items.map(function (item) {
        return item.querySelector(triggerSelector);
      }).filter(Boolean);

      function setState(item, open) {
        var btn = item.querySelector(triggerSelector);
        var panel = item.querySelector(panelSelector);
        if (!btn || !panel) return;
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      }

      triggers.forEach(function (btn, index) {
        btn.addEventListener('click', function () {
          var parentItem = btn.closest(itemSelector);
          var isOpen = parentItem.classList.contains('is-open');

          items.forEach(function (it) {
            setState(it, false);
          });

          if (!isOpen) {
            setState(parentItem, true);
          }
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            triggers[(index + 1) % triggers.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            triggers[(index - 1 + triggers.length) % triggers.length].focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            triggers[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            triggers[triggers.length - 1].focus();
          }
        });
      });
    }

    initAccordion('cpdDisputesAccordion', '.cpd-dispute-item', '.cpd-dispute-trigger', '.cpd-dispute-panel');
    initAccordion('cpdFaqAccordion', '.cpd-faq-item', '.cpd-faq-trigger', '.cpd-faq-panel');

    // 6. Interactive Document Checklist (Non-File-Upload Guidance Tool)
    var matterSelect = document.getElementById('cpdMatterType');
    var messageBox = document.getElementById('cpdMessage');

    (function initDocumentChecklist() {
      var checklist = document.getElementById('cpdDocChecklist');
      var countEl = document.getElementById('cpdDocCount');
      var barEl = document.getElementById('cpdDocProgressBar');
      var resetBtn = document.getElementById('cpdDocResetBtn');
      var requestReviewBtn = document.getElementById('cpdRequestDocReviewBtn');

      if (!checklist) return;

      var checkboxes = Array.prototype.slice.call(checklist.querySelectorAll('.cpd-check-input'));
      var total = checkboxes.length;

      function updateProgress() {
        var checkedCount = 0;
        checkboxes.forEach(function (cb) {
          var item = cb.closest('.cpd-check-item');
          if (cb.checked) {
            checkedCount++;
            if (item) item.classList.add('is-checked');
          } else {
            if (item) item.classList.remove('is-checked');
          }
        });
        if (countEl) {
          countEl.textContent = checkedCount + ' of ' + total + ' documents marked ready';
        }
        if (barEl) {
          var pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
          barEl.style.width = pct + '%';
        }
      }

      checkboxes.forEach(function (cb) {
        cb.addEventListener('change', updateProgress);
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          checkboxes.forEach(function (cb) {
            cb.checked = false;
          });
          updateProgress();
        });
      }

      if (requestReviewBtn) {
        requestReviewBtn.addEventListener('click', function () {
          var selectedLabels = checkboxes
            .filter(function (cb) { return cb.checked; })
            .map(function (cb) { return cb.getAttribute('data-doc-label'); })
            .filter(Boolean);

          if (matterSelect) {
            matterSelect.value = 'Document Review & Pre-Complaint Assessment';
          }

          if (messageBox) {
            var currentVal = messageBox.value.trim();
            if (!currentVal && selectedLabels.length > 0) {
              messageBox.value = 'Requesting a preliminary document review for a consumer dispute. Documents currently available: ' + selectedLabels.join(', ') + '.';
            } else if (!currentVal) {
              messageBox.value = 'Requesting guidance on the documents required and legal options for my consumer dispute.';
            }
          }
        });
      }

      updateProgress();
    })();

    // 7. Service Card Pre-Fill & Confidential Web3Forms Enquiry Submission
    document.querySelectorAll('[data-cpd-service]').forEach(function (link) {
      link.addEventListener('click', function () {
        var value = this.getAttribute('data-cpd-service');
        if (matterSelect && value) {
          Array.prototype.slice.call(matterSelect.options).forEach(function (opt) {
            if (opt.value === value) {
              matterSelect.value = value;
            }
          });
        }
      });
    });

    var form = document.getElementById('cpdEnquiryForm');
    var submitBtn = document.getElementById('cpdSubmitBtn');
    var alertBox = document.getElementById('cpdFormAlert');

    if (form && submitBtn && alertBox) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        alertBox.className = 'alert d-none mb-3';

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        submitBtn.disabled = true;
        var originalHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Submitting Request...';

        try {
          var response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: new FormData(form)
          });
          var data = await response.json();

          if (response.ok && data.success) {
            alertBox.className = 'alert alert-success mb-3';
            alertBox.innerHTML = '<i class="fa-solid fa-circle-check me-2" aria-hidden="true"></i>Thank you. Your consumer dispute consultation request has been received. Our legal team will respond shortly.';
            form.reset();
          } else {
            throw new Error(data.message || 'Unable to submit online. Please call +91 97511 82452 directly.');
          }
        } catch (err) {
          alertBox.className = 'alert alert-danger mb-3';
          alertBox.textContent = '';
          var warnIcon = document.createElement('i');
          warnIcon.className = 'fa-solid fa-triangle-exclamation me-2';
          warnIcon.setAttribute('aria-hidden', 'true');
          alertBox.appendChild(warnIcon);
          alertBox.appendChild(document.createTextNode(err.message || 'Please contact +91 97511 82452 or dr.kumar@rrclawassociates.com directly.'));
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      });
    }

    // 8. Dynamic Footer Year Safeguard
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConsumerProtectionPage, { once: true });
  } else {
    initConsumerProtectionPage();
  }
})();
