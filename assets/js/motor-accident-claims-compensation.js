/**
 * RRC Law Associates — Motor Accident Claims & Compensation Interactive Controller
 * Features: Lucide icons, header offset clearance, progressive-enhancement scroll
 * motion, mobile drawer support, accessible accident-matters & FAQ accordions,
 * interactive 14-item document checklist, service pre-fill, and Web3Forms submission.
 */
(function () {
  'use strict';

  function initMotorAccidentPage() {
    if (document.body.dataset.mactInit === 'true') return;
    document.body.dataset.mactInit = 'true';

    // 1. Render Lucide SVG Icons
    function renderIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }
    renderIcons();
    window.addEventListener('load', renderIcons, { once: true });

    // 2. Sync Fixed Topbar + Header Clearance on Hero
    function syncHeaderClearance() {
      var headerEl = document.querySelector('header.header');
      if (!headerEl) return;
      var rect = headerEl.getBoundingClientRect();
      if (rect.bottom > 0) {
        document.body.style.setProperty('--mact-header-offset', Math.ceil(rect.bottom) + 'px');
      }
    }
    syncHeaderClearance();
    window.addEventListener('resize', function () {
      window.requestAnimationFrame(syncHeaderClearance);
    }, { passive: true });
    window.addEventListener('load', syncHeaderClearance, { once: true });

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(syncHeaderClearance);
      var topbar = document.querySelector('.rrc-topbar');
      var header = document.querySelector('header.header');
      if (topbar) ro.observe(topbar);
      if (header) ro.observe(header);
    }

    // 3. Progressive-Enhancement Scroll Motion (all text always visible by default)
    (function initReveals() {
      var els = Array.prototype.slice.call(document.querySelectorAll('.mact-reveal'));
      if (!els.length) return;

      var prefersReduced = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || !('IntersectionObserver' in window)) {
        return;
      }

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-animated-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -16px 0px' });

      els.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top > (window.innerHeight || document.documentElement.clientHeight)) {
          observer.observe(el);
        }
      });
    })();

    // 4. Mobile Navigation Drawer Controller
    (function initMobileDrawer() {
      var toggle = document.getElementById('menuToggle');
      var drawer = document.getElementById('mobileMenu');
      var closeBtn = document.getElementById('closeMenu');
      if (!drawer || drawer.dataset.mactDrawerInit === 'true') return;
      drawer.dataset.mactDrawerInit = 'true';

      function closeDrawer() {
        drawer.classList.remove('open', 'active');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }

      if (toggle) {
        toggle.addEventListener('click', function (e) {
          e.preventDefault();
          drawer.classList.add('open', 'active');
          toggle.setAttribute('aria-expanded', 'true');
          document.body.style.overflow = 'hidden';
        });
      }
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

      document.addEventListener('click', function (e) {
        if (drawer.classList.contains('open') || drawer.classList.contains('active')) {
          if (!drawer.contains(e.target) && toggle && !toggle.contains(e.target)) {
            closeDrawer();
          }
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && (drawer.classList.contains('open') || drawer.classList.contains('active'))) {
          closeDrawer();
        }
      });
    })();

    // 5. Accessible Accordion Builder (Accident Types + 14 FAQs)
    function initAccordion(containerId, itemSel, triggerSel, panelSel) {
      var container = document.getElementById(containerId);
      if (!container) return;

      var items = Array.prototype.slice.call(container.querySelectorAll(itemSel));
      var triggers = items.map(function (it) { return it.querySelector(triggerSel); }).filter(Boolean);

      function setOpen(item, open) {
        var btn = item.querySelector(triggerSel);
        var panel = item.querySelector(panelSel);
        if (!btn || !panel) return;
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      }

      triggers.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var item = btn.closest(itemSel);
          var wasOpen = item.classList.contains('is-open');
          items.forEach(function (it) { setOpen(it, false); });
          if (!wasOpen) setOpen(item, true);
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            triggers[(idx + 1) % triggers.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            triggers[(idx - 1 + triggers.length) % triggers.length].focus();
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

    initAccordion('mactSituationsAccordion', '.mact-acc-item', '.mact-acc-trigger', '.mact-acc-panel');
    initAccordion('mactFaqAccordion', '.mact-faq-item', '.mact-faq-trigger', '.mact-faq-panel');

    // 6. Interactive 14-Item Document Checklist
    var matterSelect = document.getElementById('mactMatterType');
    var messageInput = document.getElementById('mactMessage');

    (function initChecklist() {
      var checklist = document.getElementById('mactDocChecklist');
      var countEl = document.getElementById('mactDocCount');
      var barEl = document.getElementById('mactDocProgressBar');
      var resetBtn = document.getElementById('mactDocResetBtn');
      var requestReviewBtn = document.getElementById('mactRequestDocReviewBtn');

      if (!checklist) return;

      var checkboxes = Array.prototype.slice.call(checklist.querySelectorAll('.mact-check-input'));
      var total = checkboxes.length;

      function updateChecklist() {
        var checked = 0;
        checkboxes.forEach(function (cb) {
          var row = cb.closest('.mact-check-item');
          if (cb.checked) {
            checked++;
            if (row) row.classList.add('is-checked');
          } else {
            if (row) row.classList.remove('is-checked');
          }
        });
        var pct = total > 0 ? Math.round((checked / total) * 100) : 0;
        if (countEl) {
          countEl.textContent = checked + ' of ' + total + ' documents marked ready (' + pct + '%)';
        }
        if (barEl) {
          barEl.style.width = pct + '%';
        }
      }

      checkboxes.forEach(function (cb) {
        cb.addEventListener('change', updateChecklist);
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          checkboxes.forEach(function (cb) { cb.checked = false; });
          updateChecklist();
        });
      }

      if (requestReviewBtn) {
        requestReviewBtn.addEventListener('click', function () {
          var readyDocs = checkboxes
            .filter(function (cb) { return cb.checked; })
            .map(function (cb) { return cb.getAttribute('data-doc-label'); })
            .filter(Boolean);

          if (matterSelect) {
            matterSelect.value = 'Settlement and Legal Documentation Assistance';
          }
          if (messageInput && !messageInput.value.trim()) {
            messageInput.value = readyDocs.length
              ? 'Requesting a preliminary document review for a motor accident claim. Records currently available: ' + readyDocs.join(', ') + '.'
              : 'Requesting legal guidance on required documents and claim options for a motor accident matter.';
          }
        });
      }

      updateChecklist();
    })();

    // 7. Service Card Pre-Fill on Enquiry Form
    document.querySelectorAll('[data-mact-service]').forEach(function (link) {
      link.addEventListener('click', function () {
        var val = this.getAttribute('data-mact-service');
        if (matterSelect && val) {
          Array.prototype.slice.call(matterSelect.options).forEach(function (opt) {
            if (opt.value === val) matterSelect.value = val;
          });
        }
      });
    });

    // 8. Web3Forms Consultation Submission
    var form = document.getElementById('mactEnquiryForm');
    var submitBtn = document.getElementById('mactSubmitBtn');
    var alertBox = document.getElementById('mactFormAlert');

    if (form && submitBtn && alertBox) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        alertBox.className = 'alert d-none mb-3';

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        submitBtn.disabled = true;
        var origHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Submitting Request...';

        try {
          var res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: new FormData(form)
          });
          var data = await res.json();

          if (res.ok && data.success) {
            alertBox.className = 'alert alert-success mb-3';
            alertBox.innerHTML = '<i class="fa-solid fa-circle-check me-2" aria-hidden="true"></i>Thank you. Your motor accident consultation request has been received. Our legal team will respond shortly.';
            form.reset();
          } else {
            throw new Error(data.message || 'Unable to submit online. Please call +91 97511 82452 directly.');
          }
        } catch (err) {
          alertBox.className = 'alert alert-danger mb-3';
          alertBox.textContent = '';
          var icon = document.createElement('i');
          icon.className = 'fa-solid fa-triangle-exclamation me-2';
          icon.setAttribute('aria-hidden', 'true');
          alertBox.appendChild(icon);
          alertBox.appendChild(document.createTextNode(err.message || 'Please contact +91 97511 82452 or dr.kumar@rrclawassociates.com directly.'));
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origHtml;
        }
      });
    }

    // 9. Footer Year Safeguard
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotorAccidentPage, { once: true });
  } else {
    initMotorAccidentPage();
  }
})();
