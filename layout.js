/* ==========================================================================
   HUMA Institute — Exact Header, Conditional Publication Theme Nav & Footer
   ========================================================================== */

(() => {
  const { IMAGES, THEMES, PUBLICATION_THEMES_NAV } = window.HUMA_DATA;
  const currentPage = document.body.dataset.page || 'home';
  const isThemePage = THEMES.some((t) => t.id === currentPage);
  const isPublicationView = currentPage === 'journal' || currentPage === 'article' || isThemePage;
  const isAboutActive = currentPage === 'squad';

  const topContainer = document.getElementById('site-chrome-top');
  const bottomContainer = document.getElementById('site-chrome-bottom');

  if (topContainer) {
    topContainer.className = 'contents';
    const initialHeaderClass = currentPage === 'home'
      ? 'fixed top-0 left-0 right-0 z-40 huma-header-transparent transition-colors duration-200'
      : 'sticky top-0 z-40 huma-header-scrolled transition-colors duration-200';

    const themeSubNavHtml = isPublicationView ? `
      <div id="publication-theme-nav" class="bg-white border-b border-hairline shadow-sm">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6 min-h-[48px] py-2 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-5 overflow-x-auto no-scrollbar text-xs font-semibold uppercase tracking-[0.06em] text-muted">
            ${PUBLICATION_THEMES_NAV.map((item) => {
              const active = item.id === currentPage;
              return `<a href="${item.href}" data-theme-nav-id="${item.id}" class="channel-tab py-2 ${active ? 'active text-ink' : 'hover:text-ink'} transition-colors">${item.label}</a>`;
            }).join('')}
          </div>
          <div class="relative w-full sm:w-56 shrink-0">
            <svg class="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
              type="search"
              id="global-search"
              placeholder="Search publications..."
              data-i18n-placeholder="search_pub_placeholder"
              class="w-full bg-stone border border-hairline rounded-full pl-8 pr-7 py-1.5 text-xs text-ink placeholder:text-muted focus:bg-white"
            />
            <button type="button" id="clear-search" aria-label="Clear search" class="hidden absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink text-xs">✕</button>
          </div>
        </div>
      </div>

      <!-- Search Results Drawer (only inside Publication views) -->
      <section id="filtered-channel-section" class="hidden bg-stone border-b border-hairline">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6 py-8">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-hairline">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt" data-i18n="search_results_kicker">Search Results</span>
              <h2 id="filtered-heading" class="text-2xl font-bold text-ink mt-0.5">Results</h2>
            </div>
            <button type="button" id="reset-filters-btn" data-i18n="search_close" class="text-xs font-semibold px-4 py-2 bg-ink text-white hover:bg-cobalt rounded-full transition-colors">
              Close Search ✕
            </button>
          </div>
          <div id="filtered-results-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
        </div>
      </section>
    ` : '';

    topContainer.innerHTML = `
      <!-- EXACT HUMA.INSTITUTE HEADER: Logo on Left; HUMA, PUBLICATION, ABOUT US ▾ on Right -->
      <header id="site-main-header" class="${initialHeaderClass}">
        <div class="max-w-[1240px] mx-auto px-4 sm:px-6 h-[86px] sm:h-[96px] flex items-center justify-between gap-4">
          <a href="index.html" id="brand-home" class="shrink-0 block">
            <img
              src="${IMAGES.logoDark}"
              alt="HUMA Institute"
              class="w-14 h-14 sm:w-[76px] sm:h-[76px] object-cover shadow-sm"
            />
          </a>

          <!-- Desktop Nav (Exact match to huma.institute + EN / ID Auto-Translation Switch) -->
          <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-7 text-[14px] font-semibold uppercase tracking-[0.06em]">
            <a href="index.html" data-i18n="nav_huma" class="nav-item-link ${currentPage === 'home' ? 'is-active' : ''}">HUMA</a>
            <a href="jurnal.html" data-i18n="nav_publication" class="nav-item-link ${isPublicationView ? 'is-active' : ''}">PUBLICATION</a>

            <div class="relative group" id="about-dropdown-wrap">
              <button
                type="button"
                id="about-menu-btn"
                class="nav-item-link inline-flex items-center gap-1.5 uppercase tracking-[0.06em] ${isAboutActive ? 'is-active' : ''}"
                aria-expanded="false"
              >
                <span data-i18n="nav_about_us">ABOUT US</span>
                <span class="text-[10px] transition-transform duration-200" id="about-caret">▾</span>
              </button>

              <!-- Pale Ice-Blue Dropdown Card matching huma.institute (seamless pt-2.5 hover bridge) -->
              <div
                id="about-dropdown"
                class="hidden absolute right-0 top-full pt-2.5 z-50"
              >
                <div class="w-48 bg-ice text-ink rounded-md shadow-xl border border-black/10 py-2">
                  <a href="squad.html" data-i18n="nav_our_squad" class="block px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] hover:bg-white/60 hover:text-cobalt transition-colors ${currentPage === 'squad' ? 'underline' : ''}">
                    OUR SQUAD
                  </a>
                  <a href="${currentPage === 'home' ? '#about-us' : 'index.html#about-us'}" data-i18n="nav_about_huma" class="block px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] hover:bg-white/60 hover:text-cobalt transition-colors">
                    ABOUT HUMA
                  </a>
                  <a href="#footer-contact" data-i18n="nav_contact" class="block px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] hover:bg-white/60 hover:text-cobalt transition-colors">
                    CONTACT
                  </a>
                </div>
              </div>
            </div>

            <div class="lang-switch-wrap inline-flex items-center border rounded-full overflow-hidden text-[11px] font-bold tracking-[0.06em]" role="group" aria-label="Auto translation language">
              <button type="button" id="lang-en" data-set-lang="en" class="lang-btn px-2.5 py-1 transition-colors is-active">EN</button>
              <button type="button" id="lang-id" data-set-lang="id" class="lang-btn px-2.5 py-1 transition-colors">ID</button>
            </div>
          </nav>

          <!-- Mobile Controls (EN/ID + Hamburger) -->
          <div class="md:hidden flex items-center gap-2">
            <div class="lang-switch-wrap inline-flex items-center border rounded-full overflow-hidden text-[10px] font-bold tracking-[0.06em]" role="group" aria-label="Mobile language toggle">
              <button type="button" data-set-lang="en" class="lang-btn px-2 py-1 transition-colors is-active">EN</button>
              <button type="button" data-set-lang="id" class="lang-btn px-2 py-1 transition-colors">ID</button>
            </div>
            <button
              type="button"
              id="mobile-menu-btn"
              class="px-3 py-1.5 rounded border border-current text-xs font-bold uppercase tracking-[0.08em]"
              aria-label="Toggle Menu"
            >
              Menu ☰
            </button>
          </div>
        </div>

        <!-- Mobile Menu Panel -->
        <div id="mobile-menu-panel" class="hidden md:hidden bg-ice text-ink border-t border-black/10 px-6 py-5 space-y-3 text-sm font-bold uppercase tracking-[0.08em]">
          <a href="index.html" data-i18n="nav_huma" class="block py-1">HUMA</a>
          <a href="jurnal.html" data-i18n="nav_publication" class="block py-1">PUBLICATION</a>
          <a href="squad.html" data-i18n="nav_our_squad" class="block py-1 pl-3 border-l-2 border-ink/30">OUR SQUAD</a>
          <a href="${currentPage === 'home' ? '#about-us' : 'index.html#about-us'}" data-i18n="nav_about_huma" class="block py-1 pl-3 border-l-2 border-ink/30">ABOUT HUMA</a>
          <a href="#footer-contact" data-i18n="nav_contact" class="block py-1 pl-3 border-l-2 border-ink/30">CONTACT</a>
        </div>
      </header>

      ${themeSubNavHtml}
    `;
  }

  if (bottomContainer) {
    bottomContainer.innerHTML = `
      <!-- EXACT CONTACT US BAND (#B6D7DC pale ice-blue matching step_20_shot_1.png) -->
      <section id="footer-contact" class="bg-ice text-ink pt-28 pb-16 sm:pt-32 sm:pb-20 scroll-mt-24">
        <div class="max-w-[1000px] mx-auto px-4 sm:px-6 reveal-slide">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-start">
            <div class="md:col-span-5">
              <h2 class="font-primary-huma text-4xl sm:text-5xl font-bold tracking-tight" data-i18n-html="contact_title">
                <span class="text-ink">Contact</span> <span class="text-[#2C5E66]">us</span>
              </h2>
              <p class="mt-4 text-sm sm:text-base font-medium text-ink leading-relaxed" data-i18n="contact_desc">
                Whether you have a request, a query, or want to work with us, use the form below to get in touch with our team.
              </p>
            </div>

            <div class="md:col-span-7">
              <form id="contact-form" class="space-y-4">
                <div>
                  <label class="block text-xs font-bold text-ink mb-1.5" data-i18n="contact_name_label">Name</label>
                  <input type="text" required placeholder="Your name" data-i18n-placeholder="contact_name_ph" class="w-full bg-[#4A6F78] border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/80 focus:outline-none focus:ring-2 focus:ring-ink/50" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-ink mb-1.5" data-i18n="contact_last_label">Last name</label>
                  <input type="text" placeholder="Your last name" data-i18n-placeholder="contact_last_ph" class="w-full bg-[#4A6F78] border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/80 focus:outline-none focus:ring-2 focus:ring-ink/50" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-ink mb-1.5" data-i18n="contact_email_label">Your email*</label>
                  <input type="email" required placeholder="Your email address" data-i18n-placeholder="contact_email_ph" class="w-full bg-[#4A6F78] border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/80 focus:outline-none focus:ring-2 focus:ring-ink/50" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-ink mb-1.5" data-i18n="contact_msg_label">Message*</label>
                  <textarea rows="4" required placeholder="Enter your message" data-i18n-placeholder="contact_msg_ph" class="w-full bg-[#4A6F78] border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/80 focus:outline-none focus:ring-2 focus:ring-ink/50"></textarea>
                </div>
                <div class="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    data-i18n="contact_submit"
                    class="bg-[#565A5C] hover:bg-ink text-white text-sm font-medium px-10 py-3 rounded-full transition-colors"
                  >
                    Submit
                  </button>
                  <p id="contact-feedback" data-i18n="contact_feedback" class="hidden text-xs font-bold text-ink">
                    ✓ Thank you! Your message has been received by HUMA Institute.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- EXACT DARK CHARCOAL FOOTER WITH INVERTED ICE-BLUE HUMA BADGE (step_20_shot_1.png) -->
      <footer class="bg-[#1A1A1A] text-slate-300 py-14">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <a href="${currentPage === 'home' ? '#about-us' : 'index.html#about-us'}" class="block w-36 h-36 sm:w-44 sm:h-44 shrink-0 overflow-hidden bg-ice">
            <img
              src="${IMAGES.logoIce}"
              alt="HUMA Institute"
              class="w-full h-full object-cover"
            />
          </a>

          <div class="flex flex-col md:items-end gap-4 text-xs">
            <div class="flex flex-wrap gap-6 uppercase tracking-[0.1em] font-semibold text-slate-200">
              <a href="index.html" data-i18n="nav_huma" class="hover:text-ice transition-colors">HUMA</a>
              <a href="jurnal.html" data-i18n="nav_publication" class="hover:text-ice transition-colors">PUBLICATION</a>
              <a href="squad.html" data-i18n="nav_our_squad" class="hover:text-ice transition-colors">OUR SQUAD</a>
              <a href="https://www.instagram.com/huma.institute/" target="_blank" rel="noopener noreferrer" class="hover:text-ice transition-colors">INSTAGRAM ↗</a>
            </div>
            <p class="text-slate-300 md:text-right max-w-md leading-relaxed" data-i18n="footer_bio">
              Huma is an intellectual hub and interdisciplinary think tank rooted in Indonesia. Knowledge Come Home.
            </p>
            <div class="text-slate-400">
              © 2026 HUMA Institute (huma.institute)
            </div>
          </div>
        </div>
      </footer>

      <!-- MODAL: ABOUT US -->
      <div id="info-modal" class="hidden fixed inset-0 z-50 modal-backdrop overflow-y-auto p-4 flex items-center justify-center">
        <div class="bg-white w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden border border-hairline">
          <div class="bg-ink text-white px-5 py-4 flex items-center justify-between">
            <div class="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
              <span class="text-ice" data-i18n="modal_about_tag">About HUMA Institute</span>
              <span class="text-white/25">|</span>
              <a href="squad.html" data-i18n="modal_squad_link" class="text-slate-300 hover:text-white">Our Squad →</a>
            </div>
            <button type="button" id="close-info" class="text-xs text-slate-300 hover:text-white">✕</button>
          </div>
          <div id="info-modal-body" class="p-6 sm:p-7 max-h-[75vh] overflow-y-auto"></div>
        </div>
      </div>

      <!-- MODAL: SQUAD FACETED FILTER MODAL -->
      <div id="squad-filter-modal" class="hidden fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-hairline">
          <div class="bg-ink text-white px-5 py-4 flex items-center justify-between">
            <span id="squad-filter-modal-title" class="text-xs font-bold uppercase tracking-[0.14em] text-ice">Pilih Filter</span>
            <button type="button" id="close-squad-filter" class="text-xs text-slate-300 hover:text-white">✕</button>
          </div>
          <div class="p-5">
            <input
              type="search"
              id="squad-filter-modal-search"
              placeholder="Type to search options..."
              data-i18n-placeholder="modal_filter_search_ph"
              class="w-full bg-stone border border-hairline rounded-md px-3 py-2 text-xs text-ink mb-3"
            />
            <div id="squad-filter-modal-options" class="max-h-64 overflow-y-auto divide-y divide-hairline border border-hairline bg-white rounded-lg"></div>
            <div class="mt-4 flex items-center justify-between gap-3">
              <button type="button" id="squad-filter-clear-modal" data-i18n="modal_reset" class="text-xs font-semibold text-muted hover:text-ink">
                Reset Selection
              </button>
              <button type="button" id="squad-filter-apply" data-i18n="modal_apply" class="bg-ink hover:bg-cobalt text-white text-xs font-semibold uppercase tracking-[0.08em] px-5 py-2 rounded-full transition-colors">
                Show Results
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL: RESEARCHER PROFILE MODAL -->
      <div id="member-modal" class="hidden fixed inset-0 z-50 modal-backdrop overflow-y-auto flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-xl rounded-xl shadow-2xl overflow-hidden border border-hairline">
          <div class="bg-ink text-white px-5 py-4 flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-[0.14em] text-ice" data-i18n="modal_profile_kicker">Researcher Profile • HUMA Squad</span>
            <button type="button" id="close-member-modal" class="text-xs text-slate-300 hover:text-white">✕</button>
          </div>
          <div id="member-modal-body" class="p-6 max-h-[80vh] overflow-y-auto"></div>
        </div>
      </div>
    `;
  }

  // Transparent-to-Ice-Blue sticky header scroll handler on Home
  const headerEl = document.getElementById('site-main-header');
  if (headerEl && currentPage === 'home') {
    const syncHeaderScroll = () => {
      if (window.scrollY > 40) {
        headerEl.classList.remove('huma-header-transparent');
        headerEl.classList.add('huma-header-scrolled');
      } else {
        headerEl.classList.add('huma-header-transparent');
        headerEl.classList.remove('huma-header-scrolled');
      }
    };
    syncHeaderScroll();
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });
    window.addEventListener('pageshow', syncHeaderScroll);
    window.addEventListener('load', syncHeaderScroll);
    window.addEventListener('hashchange', () => setTimeout(syncHeaderScroll, 60));
  }

  // About Us dropdown: supports hover AND reliable click-to-pin without disappearing on click
  const aboutWrap = document.getElementById('about-dropdown-wrap');
  const aboutBtn = document.getElementById('about-menu-btn');
  const aboutDropdown = document.getElementById('about-dropdown');
  const aboutCaret = document.getElementById('about-caret');

  if (aboutBtn && aboutDropdown && aboutWrap) {
    let isPinned = false;
    let closeTimer = null;

    const clearCloseTimer = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    };

    const setOpen = (open) => {
      aboutDropdown.classList.toggle('hidden', !open);
      aboutBtn.setAttribute('aria-expanded', String(open));
      if (aboutCaret) aboutCaret.textContent = open ? '▴' : '▾';
    };

    aboutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      clearCloseTimer();
      const isCurrentlyOpen = !aboutDropdown.classList.contains('hidden');
      if (isCurrentlyOpen && isPinned) {
        isPinned = false;
        setOpen(false);
      } else {
        isPinned = true;
        setOpen(true);
      }
    });

    aboutWrap.addEventListener('mouseenter', () => {
      clearCloseTimer();
      setOpen(true);
    });

    aboutWrap.addEventListener('mouseleave', () => {
      if (isPinned) return;
      clearCloseTimer();
      closeTimer = setTimeout(() => {
        if (!isPinned) setOpen(false);
      }, 180);
    });

    aboutDropdown.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        isPinned = false;
        clearCloseTimer();
        setOpen(false);
      });
    });

    document.addEventListener('click', (e) => {
      if (!aboutWrap.contains(e.target)) {
        isPinned = false;
        clearCloseTimer();
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        isPinned = false;
        clearCloseTimer();
        setOpen(false);
      }
    });
  }

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobilePanel = document.getElementById('mobile-menu-panel');
  if (mobileBtn && mobilePanel) {
    mobileBtn.addEventListener('click', () => {
      mobilePanel.classList.toggle('hidden');
    });
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mobilePanel.classList.add('hidden'));
    });
  }
})();
