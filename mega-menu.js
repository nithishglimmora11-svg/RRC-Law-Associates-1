/**
 * RRC Law Associates - Premium Unified Navigation Mega-Menu Controller
 * Version: 20261211-1
 * Unified Black & Gold System for NRI Services, Practice Areas, and Legal Partners (featuring International Professional Associates)
 * Split Navigation Trigger: Practice Areas text link navigates; down arrow button toggles dropdown
 */
(function () {
    let activeMenu = null; // 'nri-services' | 'practice-areas' | 'partners' | null

    const NRI_CATEGORIES = [
        {
            id: 'property-civil',
            mobilePanelId: 'mNriCatProperty',
            title: 'Property & Civil Matters',
            column: 'left',
            items: [
                { label: 'Wills, Probate & Estate Administration', href: '/wills-probate-estate-administration' },
                { label: 'Landlord–Tenant & Eviction', href: '/nri-landlord-tenant-eviction/' },
                { label: 'RERA & Builder Disputes', href: '/nri-rera-builder-disputes/' },
                { label: 'Property Disputes', href: '/nri-property-disputes' },
                { label: 'Power of Attorney', href: '/nri-power-of-attorney' }
            ]
        },
        {
            id: 'immigration-docs',
            mobilePanelId: 'mNriCatImmigration',
            title: 'Immigration & Documentation',
            column: 'left',
            items: [
                { label: 'OCI Card & Ancestry Assistance', href: '/oci-card-assistance' },
                { label: 'U.S.–India Documentation', href: '/us-india-documentation-services/' },
                { label: 'Immigration & Visa Advisory', href: '/immigration-services/' },
                { label: 'Certified Legal Translations', href: '/translation-services/' },
                { label: 'Notary Services', href: '/notary-services/' }
            ]
        },
        {
            id: 'tax-business',
            mobilePanelId: 'mNriCatTaxBusiness',
            title: 'Tax & Business Services',
            column: 'right',
            items: [
                { label: 'NRI Tax Return Filing', href: '/nri-tax-return-filing/' },
                { label: 'NRI Tax Dispute Resolution', href: '/nri-tax-dispute-resolution/' },
                { label: 'Business & Commercial Advisory', href: '/nri-business-commercial-advisory/' },
                { label: 'GST Registration & Compliance', href: '/gst-registration-services/' },
                { label: 'MSME / Udyam Registration', href: '/msme-udyam-registration/' },
                { label: 'Startup India / DPIIT Recognition', href: '/startup-india-dpiit-recognition/' }
            ]
        },
        {
            id: 'intellectual-property',
            mobilePanelId: 'mNriCatIP',
            title: 'Intellectual Property',
            column: 'right',
            items: [
                { label: 'Trademark Filing & Registration', href: '/trademark-filing-registration/' },
                { label: 'Copyright Filing & Registration', href: '/copyright-filing-registration/' },
                { label: 'Patent Filing & Registration', href: '/patent-filing-registration/' },
                { label: 'Industrial Design Filing & Registration', href: '/industrial-design-registration/' }
            ]
        }
    ];

    const EXPECTED_NRI_ITEMS = NRI_CATEGORIES.flatMap(cat => cat.items);

    const PRACTICE_CATEGORIES = [
        {
            id: 'civil-property-commercial',
            title: 'CIVIL, PROPERTY & COMMERCIAL',
            items: [
                { label: 'Property Law & Due Diligence', href: '/property-law.html' },
                { label: 'Litigation & Dispute Resolution', href: '/litigation-dispute-resolution.html' },
                { label: 'Company Corporate Law', href: '/company-incorporation/' },
                { label: 'Insolvency & Bankruptcy Law', href: '/insolvency-bankruptcy-law/' },
                { label: 'SARFAESI Proceedings & Debt Recovery', href: '/practice-areas/sarfaesi-proceedings/' },
                { label: 'Cheque Bounce Lawyer', href: '/cheque-bounce-lawyer.html' },
                { label: 'Consumer Protection & Disputes', href: '/consumer-protection-disputes/' },
                { label: 'Insurance Law & Claim Disputes', href: '/insurance-law-claim-disputes/' }
            ]
        },
        {
            id: 'family-rights-personal',
            title: 'FAMILY, RIGHTS & PERSONAL MATTERS',
            items: [
                { label: 'Family Law Workspace', href: '/family-law.html' },
                { label: 'Family & Matrimonial', href: '/nri-family-matrimonial' },
                { label: 'Guardianship & Wards (GWOP)', href: '/guardianship-and-wards/' },
                { label: 'Domestic Violence Cases (DVC)', href: '/domestic-violence-cases/' },
                { label: 'Protection of Civil Rights (PCR)', href: '/protection-of-civil-rights/' },
                { label: 'Labour & Employment Protection', href: '/employment-law.html' },
                { label: 'Medical Negligence & Healthcare Law', href: '/medical-negligence-healthcare-law/' },
                { label: 'Motor Accident Claims & Compensation', href: '/motor-accident-claims-compensation/' }
            ]
        },
        {
            id: 'specialised-legal-services',
            title: 'SPECIALISED LEGAL SERVICES',
            items: [
                { label: 'Customs Law Advisory & Litigation', href: '/practice-areas/customs-law/' },
                { label: 'Intellectual Property Advisory', href: '/intellectual-property.html' },
                { label: 'Cyber Law Desk', href: '/cyber-law.html' },
                { label: 'Criminal Cases', href: '/nri-criminal-case' },
                { label: 'White Collar Crime Defense', href: '/white-collar-crime.html' },
                { label: 'Goondas Act Defense', href: '/goondas-act-defense.html' },
                { label: 'NDPS Defense', href: '/ndps-defense/' },
                { label: 'POCSO Cases', href: '/pocso-cases/' }
            ]
        }
    ];

    const PRACTICE_ITEMS = PRACTICE_CATEGORIES.flatMap(cat => cat.items);

    const NEW_PRACTICE_ITEMS = [
        { label: 'POCSO Cases', footerLabel: 'POCSO Cases', href: '/pocso-cases/' },
        { label: 'Domestic Violence Cases (DVC)', footerLabel: 'Domestic Violence Cases', href: '/domestic-violence-cases/' },
        { label: 'Protection of Civil Rights (PCR)', footerLabel: 'Protection of Civil Rights', href: '/protection-of-civil-rights/' },
        { label: 'Guardianship & Wards (GWOP)', footerLabel: 'Guardianship & Wards', href: '/guardianship-and-wards/' },
        { label: 'Consumer Protection & Disputes', footerLabel: 'Consumer Protection & Disputes', href: '/consumer-protection-disputes/' },
        { label: 'Medical Negligence & Healthcare Law', footerLabel: 'Medical Negligence & Healthcare Law', href: '/medical-negligence-healthcare-law/' },
        { label: 'Motor Accident Claims & Compensation', footerLabel: 'Motor Accident Claims & Compensation', href: '/motor-accident-claims-compensation/' },
        { label: 'Insolvency & Bankruptcy Law', footerLabel: 'Insolvency & Bankruptcy Law', href: '/insolvency-bankruptcy-law/' },
        { label: 'Insurance Law & Claim Disputes', footerLabel: 'Insurance Law & Claim Disputes', href: '/insurance-law-claim-disputes/' }
    ];

    function doesLinksListMatch(container, selector, expectedItems) {
        if (!container) return false;
        const links = Array.from(container.querySelectorAll(selector));
        if (links.length !== expectedItems.length) return false;
        return expectedItems.every((item, idx) => {
            const link = links[idx];
            return normalizePath(link.getAttribute('href')) === normalizePath(item.href) &&
                link.textContent.replace(/\s+/g, ' ').trim() === item.label;
        });
    }

    function buildDesktopPracticeMenuHtml(activeHref, currentPath) {
        return PRACTICE_CATEGORIES.map((cat, idx) => {
            const linksHtml = cat.items.map(item => {
                const activeClass = isItemActive(item.href, activeHref, currentPath) ? ' active' : '';
                return `<a class="dropdown-item${activeClass}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
            }).join('');
            return `
                <li class="practice-column-wrap" data-practice-col="${idx + 1}">
                    <div class="practice-category-group" data-practice-category="${escapeHtml(cat.id)}">
                        <div class="practice-category-heading" role="presentation">${escapeHtml(cat.title)}</div>
                        <div class="practice-category-links">${linksHtml}</div>
                    </div>
                </li>`;
        }).join('');
    }

    function buildMobilePracticeMenuHtml(activeHref, currentPath) {
        return PRACTICE_CATEGORIES.map(cat => {
            const linksHtml = cat.items.map(item => {
                const activeClass = isItemActive(item.href, activeHref, currentPath) ? ' active' : '';
                return `<a class="m-sub-item${activeClass}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
            }).join('');
            return `
                <div class="m-practice-group" data-practice-category="${escapeHtml(cat.id)}">
                    <div class="m-practice-heading">${escapeHtml(cat.title)}</div>
                    ${linksHtml}
                </div>`;
        }).join('');
    }

    function syncPracticeAreaLinks(desktopMenu, mobileMenu, currentPath) {
        if (desktopMenu) {
            const activeItem = desktopMenu.querySelector('.dropdown-item.active, .dropdown-item.active-item, .dropdown-item.text-gold');
            const activeHref = activeItem ? activeItem.getAttribute('href') : null;
            if (!desktopMenu.querySelector('.practice-category-group') || !doesLinksListMatch(desktopMenu, 'a.dropdown-item', PRACTICE_ITEMS)) {
                desktopMenu.innerHTML = buildDesktopPracticeMenuHtml(activeHref, currentPath);
            }
        }

        if (mobileMenu) {
            const activeMobItem = mobileMenu.querySelector('.m-sub-item.active, .m-sub-item.text-gold');
            const activeMobHref = activeMobItem ? activeMobItem.getAttribute('href') : null;
            if (!mobileMenu.querySelector('.m-practice-group') || !doesLinksListMatch(mobileMenu, 'a.m-sub-item', PRACTICE_ITEMS)) {
                mobileMenu.innerHTML = buildMobilePracticeMenuHtml(activeMobHref, currentPath);
            }
        }

        const footerPracticeHeading = Array.from(document.querySelectorAll('footer.footer h4')).find(
            h => h.textContent.trim().toLowerCase() === 'practice areas'
        );
        const footerList = footerPracticeHeading?.nextElementSibling;
        if (footerList && footerList.tagName === 'UL') {
            const existingFooterHrefs = new Set(
                Array.from(footerList.querySelectorAll('a')).map(a => normalizePath(a.getAttribute('href')))
            );
            NEW_PRACTICE_ITEMS.forEach(item => {
                if (!existingFooterHrefs.has(normalizePath(item.href))) {
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = item.href;
                    a.textContent = item.footerLabel;
                    li.appendChild(a);
                    footerList.appendChild(li);
                }
            });
        }
    }

    function normalizePath(value) {
        return (value || '').replace(/\/$/, '').replace(/\.html$/, '');
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function isItemActive(href, activeHref, currentPath) {
        const normHref = normalizePath(href);
        const normActive = normalizePath(activeHref);
        return (normActive && normHref === normActive) ||
            (normHref && normHref === currentPath && currentPath !== '');
    }

    function buildDesktopColumnHtml(columnKey, activeHref, currentPath) {
        const categories = NRI_CATEGORIES.filter(cat => cat.column === columnKey);
        const groupsHtml = categories.map(cat => {
            const linksHtml = cat.items.map(item => {
                const activeClass = isItemActive(item.href, activeHref, currentPath) ? ' active' : '';
                return `<a class="dropdown-item${activeClass}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
            }).join('');
            return `
                <div class="nri-category-group" data-nri-category="${escapeHtml(cat.id)}">
                    <div class="nri-category-heading" role="presentation">${escapeHtml(cat.title)}</div>
                    <div class="nri-category-links">${linksHtml}</div>
                </div>`;
        }).join('');
        return `<li class="nri-column-wrap">${groupsHtml}</li>`;
    }

    function buildDesktopNriMenuHtml(activeHref, currentPath) {
        return buildDesktopColumnHtml('left', activeHref, currentPath) +
            buildDesktopColumnHtml('right', activeHref, currentPath);
    }

    function buildMobileNriCategoriesHtml(activeHref, currentPath) {
        return NRI_CATEGORIES.map(cat => {
            const linksHtml = cat.items.map(item => {
                const activeClass = isItemActive(item.href, activeHref, currentPath) ? ' active' : '';
                return `<a class="m-sub-item${activeClass}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
            }).join('');
            return `
                <div class="m-nri-category" data-nri-category="${escapeHtml(cat.id)}">
                    <button type="button" class="m-nri-cat-trigger" aria-expanded="false" aria-controls="${escapeHtml(cat.mobilePanelId)}">
                        <span>${escapeHtml(cat.title)}</span>
                        <i class="fa fa-chevron-down" aria-hidden="true"></i>
                    </button>
                    <div class="m-nri-cat-panel" id="${escapeHtml(cat.mobilePanelId)}">
                        ${linksHtml}
                    </div>
                </div>`;
        }).join('');
    }

    function collapseNestedNriCategories(nriSubmenu) {
        if (!nriSubmenu) return;
        nriSubmenu.querySelectorAll('.m-nri-cat-panel').forEach(panel => {
            panel.classList.remove('is-open', 'active');
        });
        nriSubmenu.querySelectorAll('.m-nri-cat-trigger').forEach(btn => {
            btn.setAttribute('aria-expanded', 'false');
        });
    }

    function bindMobileAccordionHandler(mobileDrawer) {
        if (!mobileDrawer || mobileDrawer.dataset.megaMenuAccordionInit === 'true') return;
        mobileDrawer.dataset.megaMenuAccordionInit = 'true';

        mobileDrawer.querySelectorAll('.m-trigger i').forEach(ic => {
            ic.style.transition = 'transform 0.25s ease';
        });

        mobileDrawer.addEventListener('click', function (e) {
            const catTrigger = e.target.closest('.m-nri-cat-trigger');
            if (catTrigger && mobileDrawer.contains(catTrigger)) {
                const panel = catTrigger.nextElementSibling;
                if (!panel || !panel.classList.contains('m-nri-cat-panel')) return;

                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                const container = catTrigger.closest('#mNriMenu') || mobileDrawer;
                const wasOpen = panel.classList.contains('is-open') || panel.classList.contains('active');

                collapseNestedNriCategories(container);

                if (!wasOpen) {
                    panel.classList.add('is-open', 'active');
                    catTrigger.setAttribute('aria-expanded', 'true');
                }
                return;
            }

            const trigger = e.target.closest('.m-trigger');
            if (!trigger || !mobileDrawer.contains(trigger)) return;

            const submenu = trigger.nextElementSibling;
            if (!submenu || !submenu.classList.contains('m-submenu')) return;

            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            const icon = trigger.querySelector('i');
            const wasActive = submenu.classList.contains('active') || submenu.classList.contains('show');

            // Collapse all top-level accordions in mobile drawer
            mobileDrawer.querySelectorAll('.m-submenu').forEach(sub => {
                sub.classList.remove('active', 'show');
            });
            mobileDrawer.querySelectorAll('.m-trigger').forEach(tr => {
                tr.classList.remove('active');
                tr.setAttribute('aria-expanded', 'false');
            });
            mobileDrawer.querySelectorAll('.m-trigger i').forEach(ic => {
                ic.style.transition = 'transform 0.25s ease';
                ic.style.transform = 'rotate(0deg)';
            });
            collapseNestedNriCategories(mobileDrawer.querySelector('#mNriMenu'));

            // Toggle selected top-level accordion
            if (!wasActive) {
                submenu.classList.add('active', 'show');
                trigger.setAttribute('aria-expanded', 'true');
                if (icon) icon.style.transform = 'rotate(180deg)';
            }
        }, true);
    }

    function initMegaMenuController() {
        const header = document.querySelector('header.header');
        if (!header || header.dataset.rrcMegaMenuInit === 'true') return;
        header.dataset.rrcMegaMenuInit = 'true';

        // 1. Locate NRI dropdown elements
        const nriContainer = header.querySelector('.dropdown:has(.dropdown-menu-nri)') ||
            document.querySelector('.dropdown-menu-nri')?.closest('.dropdown');
        const nriToggle = nriContainer?.querySelector('.dropdown-toggle');
        const nriMenu = header.querySelector('.dropdown-menu-nri');

        if (nriToggle) {
            if (!nriToggle.id) nriToggle.id = 'nriDropdown';
            nriToggle.setAttribute('role', 'button');
            nriToggle.setAttribute('aria-haspopup', 'true');
            nriToggle.setAttribute('aria-expanded', 'false');
            nriToggle.setAttribute('aria-controls', 'nriMenu');
        }
        if (nriMenu) {
            if (!nriMenu.id) nriMenu.id = 'nriMenu';
            nriMenu.setAttribute('aria-labelledby', 'nriDropdown');

            const currentPath = normalizePath(window.location.pathname);
            const activeItem = nriMenu.querySelector('.dropdown-item.active, .dropdown-item.active-item, .dropdown-item.text-gold');
            const activeHref = activeItem ? activeItem.getAttribute('href') : null;

            // Upgrade or standardize to the 4-category 2-column mega menu
            if (!nriMenu.querySelector('.nri-category-group') || !doesLinksListMatch(nriMenu, '.dropdown-item', EXPECTED_NRI_ITEMS)) {
                nriMenu.innerHTML = buildDesktopNriMenuHtml(activeHref, currentPath);
            } else {
                nriMenu.querySelectorAll('.dropdown-item').forEach(link => {
                    link.classList.remove('text-uppercase');
                    if (isItemActive(link.getAttribute('href'), activeHref, currentPath)) {
                        link.classList.add('active');
                    }
                });
            }
        }

        function clampMenuToViewport(menu, cssVar) {
            if (!menu || window.innerWidth < 992) return;
            menu.style.setProperty(cssVar, '0px');
            const rect = menu.getBoundingClientRect();
            if (!rect.width) return;
            const margin = cssVar === '--practice-shift' ? 24 : 16;
            let shift = 0;
            if (rect.left < margin) {
                shift = margin - rect.left;
            } else if (rect.right > window.innerWidth - margin) {
                shift = (window.innerWidth - margin) - rect.right;
            }
            if (shift !== 0) {
                menu.style.setProperty(cssVar, Math.round(shift) + 'px');
            }
        }

        function clampNriMenuPosition() {
            clampMenuToViewport(nriMenu, '--nri-shift');
        }

        // 2. Locate Practice Areas dropdown elements & auto-split fallback
        const practiceContainer = header.querySelector('.dropdown:has(.dropdown-menu-practice)') ||
            header.querySelector('.practice-dropdown-container') ||
            document.querySelector('.dropdown-menu-practice')?.closest('.dropdown');

        if (practiceContainer) {
            practiceContainer.classList.add('practice-dropdown-container');

            // Dynamic split enhancement fallback if HTML is unsplit
            let existingToggle = practiceContainer.querySelector('#practiceDropdown');
            let arrowBtn = practiceContainer.querySelector('.practice-arrow-btn');
            let textLink = practiceContainer.querySelector('.practice-text-link');

            if (!arrowBtn && existingToggle && existingToggle.tagName.toLowerCase() === 'a') {
                const href = existingToggle.getAttribute('href') || '/core-practice-areas.html';
                const text = existingToggle.textContent.trim().replace(/▼|▾/g, '').trim() || 'Practice Areas';

                // Replace the single anchor with text link + arrow button
                const splitWrapper = document.createElement('span');
                splitWrapper.style.display = 'contents';
                splitWrapper.innerHTML = `
                    <a class="nav-link-custom practice-text-link border-0 bg-transparent p-0" href="${href}">${text}</a>
                    <button class="nav-link-custom practice-arrow-btn dropdown-toggle dropdown-toggle-split border-0 bg-transparent p-0"
                        type="button" id="practiceDropdown" aria-expanded="false" aria-controls="practiceMenu" aria-label="Toggle Practice Areas dropdown">
                        <span class="visually-hidden">Toggle Practice Areas</span>
                    </button>
                `;
                existingToggle.replaceWith(...splitWrapper.childNodes);
            }
        }

        const practiceArrowToggle = practiceContainer?.querySelector('.practice-arrow-btn') ||
            practiceContainer?.querySelector('#practiceDropdown') ||
            practiceContainer?.querySelector('.dropdown-toggle');
        const practiceTextLink = practiceContainer?.querySelector('.practice-text-link');
        const practiceMenu = header.querySelector('.dropdown-menu-practice');

        if (practiceArrowToggle) {
            if (!practiceArrowToggle.id) practiceArrowToggle.id = 'practiceDropdown';
            practiceArrowToggle.setAttribute('aria-haspopup', 'true');
            practiceArrowToggle.setAttribute('aria-expanded', 'false');
            practiceArrowToggle.setAttribute('aria-controls', 'practiceMenu');
            if (!practiceArrowToggle.getAttribute('aria-label')) {
                practiceArrowToggle.setAttribute('aria-label', 'Toggle Practice Areas dropdown');
            }
        }
        if (practiceMenu) {
            if (!practiceMenu.id) practiceMenu.id = 'practiceMenu';
            practiceMenu.setAttribute('aria-labelledby', 'practiceDropdown');
            syncPracticeAreaLinks(practiceMenu, document.getElementById('mPracticeMenu'), normalizePath(window.location.pathname));
            practiceMenu.querySelectorAll('.dropdown-item').forEach(link => {
                link.classList.remove('text-uppercase', 'fw-bold');
                if (isItemActive(link.getAttribute('href'), null, normalizePath(window.location.pathname))) {
                    link.classList.add('active');
                }
            });
        }

        // 3. Locate Legal Partners dropdown elements & auto-dropdown fallback
        const partnersContainer = header.querySelector('.dropdown.partners-dropdown-container') ||
            header.querySelector('.dropdown:has(.dropdown-menu-partners)') ||
            Array.from(header.querySelectorAll('.dropdown')).find(d => {
                const a = d.querySelector('a');
                return a && a.textContent.trim().startsWith('Legal Partners');
            });

        if (partnersContainer) {
            partnersContainer.classList.add('partners-dropdown-container');
            let partnersToggle = partnersContainer.querySelector('#partnersDropdown') ||
                partnersContainer.querySelector('.dropdown-toggle') ||
                partnersContainer.querySelector('a');
            let partnersMenu = header.querySelector('.dropdown-menu-partners');

            if (partnersToggle) {
                if (!partnersToggle.id) partnersToggle.id = 'partnersDropdown';
                partnersToggle.classList.add('dropdown-toggle');
                partnersToggle.setAttribute('role', 'button');
                partnersToggle.setAttribute('aria-haspopup', 'true');
                partnersToggle.setAttribute('aria-expanded', 'false');
                partnersToggle.setAttribute('aria-controls', 'partnersMenu');
                partnersToggle.setAttribute('data-bs-toggle', 'dropdown');
            }

            if (!partnersMenu) {
                partnersMenu = document.createElement('ul');
                partnersMenu.className = 'dropdown-menu dropdown-menu-partners shadow-lg';
                partnersMenu.id = 'partnersMenu';
                partnersMenu.setAttribute('aria-labelledby', 'partnersDropdown');
                partnersMenu.innerHTML = `
                    <li><a class="dropdown-item" href="/partners.html">Legal Partners Network</a></li>
                    <li><a class="dropdown-item" href="/international-professional-associates.html">International Professional Associates</a></li>
                `;
                partnersContainer.appendChild(partnersMenu);
            }

            // Standardize / Active item highlighting
            const currentPath = window.location.pathname.replace(/\/$/, '');
            partnersMenu.querySelectorAll('.dropdown-item').forEach(link => {
                link.classList.remove('text-uppercase', 'fw-bold');
                const href = (link.getAttribute('href') || '').replace(/\/$/, '').replace('.html', '');
                const normCurrent = currentPath.replace('.html', '');
                if ((href && href === normCurrent && normCurrent !== '') ||
                    (normCurrent.includes('international-professional-associates') && link.getAttribute('href').includes('international-professional-associates')) ||
                    (normCurrent.endsWith('partners') && link.getAttribute('href').endsWith('partners.html'))) {
                    link.classList.add('active');
                }
            });
        }

        const partnersToggle = partnersContainer?.querySelector('#partnersDropdown') || partnersContainer?.querySelector('.dropdown-toggle');
        const partnersMenu = header.querySelector('.dropdown-menu-partners');

        // Active State Coordinator
        function setActiveMenu(target) {
            activeMenu = target;

            if (target === 'nri-services') {
                // Open NRI Services
                if (nriMenu) {
                    nriMenu.removeAttribute('data-bs-popper');
                    nriMenu.classList.add('is-active', 'show');
                    nriMenu.classList.remove('is-closed');
                    requestAnimationFrame(() => clampMenuToViewport(nriMenu, '--nri-shift'));
                }
                if (nriToggle) nriToggle.setAttribute('aria-expanded', 'true');

                // Close Practice Areas immediately (zero simultaneous display)
                if (practiceMenu) {
                    practiceMenu.classList.remove('is-active', 'show');
                    practiceMenu.classList.add('is-closed');
                }
                if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'false');

                // Close Partners Menu
                if (partnersMenu) {
                    partnersMenu.classList.remove('is-active', 'show');
                    partnersMenu.classList.add('is-closed');
                }
                if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'false');

            } else if (target === 'practice-areas') {
                // Open Practice Areas
                if (practiceMenu) {
                    practiceMenu.removeAttribute('data-bs-popper');
                    practiceMenu.classList.add('is-active', 'show');
                    practiceMenu.classList.remove('is-closed');
                    clampMenuToViewport(practiceMenu, '--practice-shift');
                    requestAnimationFrame(() => clampMenuToViewport(practiceMenu, '--practice-shift'));
                }
                if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'true');

                // Close NRI Services immediately (zero simultaneous display)
                if (nriMenu) {
                    nriMenu.classList.remove('is-active', 'show');
                    nriMenu.classList.add('is-closed');
                }
                if (nriToggle) nriToggle.setAttribute('aria-expanded', 'false');

                // Close Partners Menu
                if (partnersMenu) {
                    partnersMenu.classList.remove('is-active', 'show');
                    partnersMenu.classList.add('is-closed');
                }
                if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'false');

            } else if (target === 'partners') {
                // Open Partners Menu
                if (partnersMenu) {
                    partnersMenu.removeAttribute('data-bs-popper');
                    partnersMenu.style.removeProperty('transform');
                    partnersMenu.style.removeProperty('inset');
                    partnersMenu.classList.add('is-active', 'show');
                    partnersMenu.classList.remove('is-closed');
                    requestAnimationFrame(() => clampMenuToViewport(partnersMenu, '--partners-shift'));
                }
                if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'true');

                // Close NRI and Practice
                if (nriMenu) {
                    nriMenu.classList.remove('is-active', 'show');
                    nriMenu.classList.add('is-closed');
                }
                if (nriToggle) nriToggle.setAttribute('aria-expanded', 'false');

                if (practiceMenu) {
                    practiceMenu.classList.remove('is-active', 'show');
                    practiceMenu.classList.add('is-closed');
                }
                if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'false');

            } else {
                // Close all menus
                if (nriMenu) {
                    nriMenu.classList.remove('is-active', 'show');
                    nriMenu.classList.add('is-closed');
                }
                if (nriToggle) nriToggle.setAttribute('aria-expanded', 'false');

                if (practiceMenu) {
                    practiceMenu.classList.remove('is-active', 'show');
                    practiceMenu.classList.add('is-closed');
                }
                if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'false');

                if (partnersMenu) {
                    partnersMenu.classList.remove('is-active', 'show');
                    partnersMenu.classList.add('is-closed');
                }
                if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'false');
            }
        }

        // Expose state controller globally for testing & external inspection
        window.__rrcMegaMenu = {
            getActiveMenu: () => activeMenu,
            setActiveMenu: setActiveMenu,
            clampNriMenuPosition: clampNriMenuPosition
        };

        // --- CLICK INTERACTIONS ---
        // 1. NRI Services Toggle Click
        if (nriToggle) {
            nriToggle.addEventListener('click', function (e) {
                if (this.closest('.mobile-menu') || this.closest('#mobileMenu')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                if (activeMenu === 'nri-services') {
                    setActiveMenu(null);
                } else {
                    setActiveMenu('nri-services');
                }
            });
        }

        // 2. Practice Areas Arrow Toggle Click (ONLY opens/closes menu, NEVER navigates)
        if (practiceArrowToggle) {
            practiceArrowToggle.addEventListener('click', function (e) {
                if (this.closest('.mobile-menu') || this.closest('#mobileMenu')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                if (activeMenu === 'practice-areas') {
                    setActiveMenu(null);
                } else {
                    setActiveMenu('practice-areas');
                }
            });
        }

        // 3. Practice Areas Text Link (Clicking text navigates to Practice Areas page)
        if (practiceTextLink) {
            practiceTextLink.addEventListener('click', function () {
                setActiveMenu(null);
            });
        }

        // 4. Legal Partners Toggle Click
        if (partnersToggle) {
            partnersToggle.addEventListener('click', function (e) {
                if (this.closest('.mobile-menu') || this.closest('#mobileMenu')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                if (activeMenu === 'partners') {
                    setActiveMenu(null);
                } else {
                    setActiveMenu('partners');
                }
            });
        }

        // --- HOVER & FOCUS INTERACTIONS ---
        if (nriContainer) {
            nriContainer.addEventListener('mouseenter', function () {
                if (activeMenu === null) {
                    if (nriMenu) {
                        nriMenu.classList.remove('is-closed');
                        requestAnimationFrame(() => clampMenuToViewport(nriMenu, '--nri-shift'));
                    }
                    if (nriToggle) nriToggle.setAttribute('aria-expanded', 'true');
                    if (practiceMenu) practiceMenu.classList.add('is-closed');
                    if (partnersMenu) partnersMenu.classList.add('is-closed');
                }
            });

            nriContainer.addEventListener('focusin', function () {
                if (nriMenu && !nriMenu.classList.contains('is-closed')) {
                    requestAnimationFrame(() => clampMenuToViewport(nriMenu, '--nri-shift'));
                }
            });

            nriContainer.addEventListener('mouseleave', function () {
                if (activeMenu !== 'nri-services') {
                    if (nriMenu) nriMenu.classList.remove('show', 'is-active');
                    if (nriToggle) nriToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }

        window.addEventListener('resize', function () {
            if (nriMenu && (activeMenu === 'nri-services' || nriMenu.classList.contains('show'))) {
                clampMenuToViewport(nriMenu, '--nri-shift');
            }
            if (practiceMenu && (activeMenu === 'practice-areas' || practiceMenu.classList.contains('show'))) {
                clampMenuToViewport(practiceMenu, '--practice-shift');
            }
            if (partnersMenu && (activeMenu === 'partners' || partnersMenu.classList.contains('show'))) {
                clampMenuToViewport(partnersMenu, '--partners-shift');
            }
        });

        if (practiceContainer) {
            practiceContainer.addEventListener('mouseenter', function () {
                if (activeMenu === null) {
                    if (practiceMenu) {
                        practiceMenu.classList.remove('is-closed');
                        clampMenuToViewport(practiceMenu, '--practice-shift');
                        requestAnimationFrame(() => clampMenuToViewport(practiceMenu, '--practice-shift'));
                    }
                    if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'true');
                    if (nriMenu) nriMenu.classList.add('is-closed');
                    if (partnersMenu) partnersMenu.classList.add('is-closed');
                }
            });

            practiceContainer.addEventListener('focusin', function () {
                if (practiceMenu && !practiceMenu.classList.contains('is-closed')) {
                    clampMenuToViewport(practiceMenu, '--practice-shift');
                    requestAnimationFrame(() => clampMenuToViewport(practiceMenu, '--practice-shift'));
                }
            });

            practiceContainer.addEventListener('focusout', function (e) {
                if (activeMenu === null && !practiceContainer.contains(e.relatedTarget)) {
                    if (practiceMenu) practiceMenu.classList.remove('is-closed');
                    if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'false');
                }
            });

            practiceContainer.addEventListener('mouseleave', function () {
                if (activeMenu !== 'practice-areas') {
                    if (practiceMenu) practiceMenu.classList.remove('show', 'is-active');
                    if (practiceArrowToggle) practiceArrowToggle.setAttribute('aria-expanded', 'false');
                }
            });

            if (practiceMenu) {
                practiceMenu.addEventListener('keydown', function (e) {
                    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
                    const items = Array.from(practiceMenu.querySelectorAll('a.dropdown-item'));
                    if (!items.length) return;
                    const currentIdx = items.indexOf(document.activeElement);
                    let nextIdx = -1;
                    if (e.key === 'ArrowDown') {
                        nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % items.length;
                    } else if (e.key === 'ArrowUp') {
                        nextIdx = currentIdx <= 0 ? items.length - 1 : currentIdx - 1;
                    } else if (e.key === 'Home') {
                        nextIdx = 0;
                    } else if (e.key === 'End') {
                        nextIdx = items.length - 1;
                    }
                    if (nextIdx >= 0) {
                        e.preventDefault();
                        items[nextIdx].focus();
                    }
                });
            }
        }

        if (partnersContainer) {
            partnersContainer.addEventListener('mouseenter', function () {
                if (activeMenu === null) {
                    if (partnersMenu) {
                        partnersMenu.removeAttribute('data-bs-popper');
                        partnersMenu.style.removeProperty('transform');
                        partnersMenu.style.removeProperty('inset');
                        partnersMenu.classList.remove('is-closed');
                        partnersMenu.classList.add('show');
                        requestAnimationFrame(() => clampMenuToViewport(partnersMenu, '--partners-shift'));
                    }
                    if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'true');
                    if (nriMenu) nriMenu.classList.add('is-closed');
                    if (practiceMenu) practiceMenu.classList.add('is-closed');
                }
            });

            partnersContainer.addEventListener('mouseleave', function () {
                if (activeMenu !== 'partners') {
                    if (partnersMenu) partnersMenu.classList.remove('show', 'is-active');
                    if (partnersToggle) partnersToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Close on clicking outside header
        document.addEventListener('click', function (e) {
            if (!header.contains(e.target)) {
                setActiveMenu(null);
            }
        });

        // Close on ESC key (handles both click-opened and hover/focus-opened dropdowns)
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                const hoverOpenPractice = practiceMenu && !practiceMenu.classList.contains('is-closed') && window.getComputedStyle(practiceMenu).display !== 'none';
                const hoverOpenNri = nriMenu && !nriMenu.classList.contains('is-closed') && window.getComputedStyle(nriMenu).display !== 'none';
                const hoverOpenPartners = partnersMenu && !partnersMenu.classList.contains('is-closed') && window.getComputedStyle(partnersMenu).display !== 'none';

                if (activeMenu !== null || hoverOpenPractice || hoverOpenNri || hoverOpenPartners) {
                    const prev = activeMenu || (hoverOpenPractice ? 'practice-areas' : hoverOpenNri ? 'nri-services' : 'partners');
                    setActiveMenu(null);
                    if (prev === 'nri-services' && nriToggle) nriToggle.focus();
                    if (prev === 'practice-areas' && practiceArrowToggle) practiceArrowToggle.focus();
                    if (prev === 'partners' && partnersToggle) partnersToggle.focus();
                }
            }
        });

        // Bootstrap dropdown hide integration
        if (practiceMenu) {
            practiceMenu.addEventListener('hidden.bs.dropdown', function () {
                if (activeMenu === 'practice-areas') setActiveMenu(null);
            });
        }
        if (nriMenu) {
            nriMenu.addEventListener('hidden.bs.dropdown', function () {
                if (activeMenu === 'nri-services') setActiveMenu(null);
            });
        }
        if (partnersMenu) {
            partnersMenu.addEventListener('hidden.bs.dropdown', function () {
                if (activeMenu === 'partners') setActiveMenu(null);
            });
        }

        // Link Navigation closes menu
        header.addEventListener('click', function (e) {
            if (e.target.closest('.dropdown-menu-nri a, .dropdown-menu-practice a, .dropdown-menu-partners a')) {
                setActiveMenu(null);
            }
        });

        // --- MOBILE DRAWER ACCORDIONS ---
        const mobileDrawer = document.getElementById('mobileMenu') || document.querySelector('.mobile-menu');
        if (mobileDrawer) {
            const currentPath = normalizePath(window.location.pathname);
            let mNriMenuEl = mobileDrawer.querySelector('#mNriMenu');

            if (!mNriMenuEl) {
                const practiceDropdown = mobileDrawer.querySelector('#mPracticeMenu')?.closest('.m-dropdown');
                if (practiceDropdown) {
                    const nriDropdown = document.createElement('div');
                    nriDropdown.className = 'm-dropdown';
                    nriDropdown.innerHTML = `
                        <a class="m-link m-trigger" href="/nri-services.html" aria-expanded="false" aria-controls="mNriMenu">
                            NRI Services <i class="fa fa-chevron-down ms-2" aria-hidden="true"></i>
                        </a>
                        <div class="m-submenu m-nri-submenu" id="mNriMenu">${buildMobileNriCategoriesHtml(null, currentPath)}</div>
                    `;
                    practiceDropdown.parentNode.insertBefore(nriDropdown, practiceDropdown);
                    mNriMenuEl = nriDropdown.querySelector('#mNriMenu');
                }
            } else {
                mNriMenuEl.classList.add('m-nri-submenu');
                const activeMobEl = mNriMenuEl.querySelector('.m-sub-item.active, .m-sub-item.text-gold');
                const activeMobHref = activeMobEl ? activeMobEl.getAttribute('href') : null;

                if (!mNriMenuEl.querySelector('.m-nri-category') || !doesLinksListMatch(mNriMenuEl, '.m-sub-item', EXPECTED_NRI_ITEMS)) {
                    mNriMenuEl.innerHTML = buildMobileNriCategoriesHtml(activeMobHref, currentPath);
                } else {
                    mNriMenuEl.querySelectorAll('.m-sub-item').forEach(link => {
                        if (isItemActive(link.getAttribute('href'), activeMobHref, currentPath)) {
                            link.classList.add('active');
                        }
                    });
                }

                // Ensure NRI accordion & nested category panels start collapsed cleanly on load
                mNriMenuEl.classList.remove('active', 'show');
                collapseNestedNriCategories(mNriMenuEl);
                const mNriTrigger = mNriMenuEl.previousElementSibling;
                if (mNriTrigger && mNriTrigger.classList.contains('m-trigger')) {
                    mNriTrigger.classList.remove('active');
                    mNriTrigger.setAttribute('aria-expanded', 'false');
                    mNriTrigger.setAttribute('aria-controls', 'mNriMenu');
                }
            }

            // Guarantee Legal Partners exists in mobile drawer as accordion
            if (!mobileDrawer.querySelector('#mPartnersMenu')) {
                const partnersMobileLink = Array.from(mobileDrawer.querySelectorAll('.m-link, a')).find(a => {
                    return a.textContent.trim() === 'Legal Partners' && !a.classList.contains('m-trigger');
                });

                if (partnersMobileLink) {
                    const partnersDropdown = document.createElement('div');
                    partnersDropdown.className = 'm-dropdown';
                    partnersDropdown.innerHTML = `
                        <a class="m-link m-trigger" href="javascript:void(0);">
                            Legal Partners <i class="fa fa-chevron-down ms-2"></i>
                        </a>
                        <div class="m-submenu" id="mPartnersMenu">
                            <a class="m-sub-item" href="/partners.html">Legal Partners Network</a>
                            <a class="m-sub-item" href="/international-professional-associates.html">International Professional Associates</a>
                        </div>
                    `;
                    partnersMobileLink.replaceWith(partnersDropdown);
                }
            }

            // Highlight active item in mobile drawer if on current page
            if (currentPath.includes('international-professional-associates')) {
                const activeMob = mobileDrawer.querySelector('a[href*="international-professional-associates"]');
                if (activeMob) {
                    activeMob.classList.add('text-gold', 'fw-bold');
                    activeMob.style.color = '#C9A24D';
                }
            } else if (currentPath.endsWith('partners')) {
                const activeMob = mobileDrawer.querySelector('a[href*="partners.html"]');
                if (activeMob) {
                    activeMob.classList.add('text-gold', 'fw-bold');
                    activeMob.style.color = '#C9A24D';
                }
            }

            bindMobileAccordionHandler(mobileDrawer);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMegaMenuController);
    } else {
        initMegaMenuController();
    }
})();
