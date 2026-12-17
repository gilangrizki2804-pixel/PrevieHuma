/* ==========================================================================
   HUMA Institute — Exact huma.institute Home, Conditional Publication Nav,
   Single-Article Page & Brookings Squad Directory
   ========================================================================== */

(() => {
  const {
    IMAGES,
    VIDEOS,
    renderThumb,
    THEMES,
    PUBLICATION_THEMES_NAV,
    CORE_WORKS,
    SQUAD,
    PUBLIC_FORUM,
    ARTICLES,
    getArticleBySlug,
    getArticleHref
  } = window.HUMA_DATA;

  const currentPage = document.body.dataset.page || 'home';
  const urlParams = new URLSearchParams(window.location.search);

  function resolveInitialLang() {
    const paramLang = urlParams.get('lang');
    if (paramLang === 'en' || paramLang === 'id') return paramLang;
    try {
      const saved = localStorage.getItem('huma_lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch {
      // ignore storage access issues
    }
    return 'en';
  }

  const state = {
    lang: resolveInitialLang(),
    searchQuery: '',
    activeWorkFilter: 'all',
    categoryTypeFilter: 'all',
    journalTypeFilter: 'all',
    articleFontPx: 17,
    squadQuery: '',
    squadThemes: [],
    squadWorks: [],
    squadRoles: [],
    activeFacetModal: null,
    tempFacetSelection: []
  };

  const I18N = {
    en: {
      nav_huma: 'HUMA',
      nav_publication: 'PUBLICATION',
      nav_about_us: 'ABOUT US',
      nav_our_squad: 'OUR SQUAD',
      nav_about_huma: 'ABOUT HUMA',
      nav_contact: 'CONTACT',
      search_pub_placeholder: 'Search publications...',
      search_results_kicker: 'Search Results',
      search_close: 'Close Search ✕',
      search_none: 'No publications found matching your search.',
      about_manifesto:
        'Huma is an intellectual hub and interdisciplinary think tank rooted in Indonesia. We do not approach Indonesia as an object to be explained from afar. We work to build knowledge from within Indonesian realities, through perspectives, methods, and terms that remain grounded in local histories, lived experience, and social context.',
      btn_about_us: 'ABOUT US',
      core_works_title: 'OUR CORE WORKS',
      core_works_sub:
        'Our work does not stop at producing findings. We translate, monitor, assist, and learn. Since we believe knowledge that cannot be used is not yet complete.',
      core_themes_title: 'OUR CORE THEMES',
      core_themes_sub: 'Six domains.<br />All with stakes.',
      our_instagram: 'Our Instagram',
      contact_title: '<span class="text-ink">Contact</span> <span class="text-[#2C5E66]">us</span>',
      contact_desc:
        'Whether you have a request, a query, or want to work with us, use the form below to get in touch with our team.',
      contact_name_label: 'Name',
      contact_name_ph: 'Your name',
      contact_last_label: 'Last name',
      contact_last_ph: 'Your last name',
      contact_email_label: 'Your email*',
      contact_email_ph: 'Your email address',
      contact_msg_label: 'Message*',
      contact_msg_ph: 'Enter your message',
      contact_submit: 'Submit',
      contact_feedback: '✓ Thank you! Your message has been received by HUMA Institute.',
      footer_bio: 'Huma is an intellectual hub and interdisciplinary think tank rooted in Indonesia. Knowledge Come Home.',
      modal_about_tag: 'About HUMA Institute',
      modal_squad_link: 'Our Squad →',
      modal_filter_search_ph: 'Type to search options...',
      modal_reset: 'Reset Selection',
      modal_apply: 'Show Results',
      modal_profile_kicker: 'Researcher Profile • HUMA Squad',
      squad_title: 'Our Squad & Researchers',
      squad_intro:
        'Our researchers bring together diverse disciplines, methods, and lived experiences to uncover overlooked perspectives, examine complex social realities, and transform knowledge into meaningful insight and action across Indonesia.',
      squad_search_placeholder: 'Search researcher or topic...',
      squad_filter_by: 'Filter by',
      filter_core_theme: 'Core Theme',
      filter_core_work: 'Core Work',
      filter_role: 'Role',
      read_article: 'Read Article →',
      cite_label: 'Cite',
      journal_title: 'Publications & Working Papers',
      journal_intro:
        'HUMA is a collaborative space connecting research, activism, and community voices around environmental justice and social inequality.',
      all_works: 'All Works',
      all_formats: 'All Formats',
      pub_count_suffix: 'Publications Available',
      no_pub_filter: 'No publications match this filter combination.',
      cat_badge: 'Core Theme',
      cat_studies_heading: 'Related Studies & Publications',
      cat_studies_count: 'Studies',
      cat_empty: 'No publications in this format under this theme yet.',
      cat_squad_heading: 'Researchers in',
      cat_view_dir: 'View Full Directory →',
      cat_explore_others: 'Explore Other Themes',
      art_about_authors: 'About the Authors',
      art_citation_heading: 'Academic Citation (APA 7th & Chicago 17th)',
      art_copy_citation: 'Copy Citation',
      art_citation_copied: '✓ Citation copied to clipboard.',
      art_prev: '← Previous Article',
      art_next: 'Next Article →',
      art_related_kicker: 'Related Reading',
      art_more_pub: 'More Publications',
      art_all_in: 'All in',
      squad_clear_all: 'Clear All',
      squad_none: 'No members match your search or selected filters.',
      modal_theme_title: 'Select Core Theme',
      modal_work_title: 'Select Core Work',
      modal_role_title: 'Select Role',
      modal_no_opt: 'No matching options found.',
      modal_focus_title: 'Research Focus & Contributions',
      modal_rel_pub: 'Related Publications at HUMA',
      modal_no_rel_pub: 'Active research and collaboration with the HUMA Institute team.',
      about_modal_quote:
        '“Our work does not stop at producing findings. We translate, monitor, assist, and learn. Since we believe knowledge that cannot be used is not yet complete.”'
    },
    id: {
      nav_huma: 'HUMA',
      nav_publication: 'PUBLIKASI',
      nav_about_us: 'TENTANG KAMI',
      nav_our_squad: 'TIM KAMI',
      nav_about_huma: 'TENTANG HUMA',
      nav_contact: 'KONTAK',
      search_pub_placeholder: 'Cari publikasi...',
      search_results_kicker: 'Hasil Pencarian',
      search_close: 'Tutup Pencarian ✕',
      search_none: 'Tidak ada publikasi yang cocok dengan pencarian Anda.',
      about_manifesto:
        'Huma adalah pusat intelektual dan lembaga kajian interdisipliner yang berakar di Indonesia. Kami tidak memandang Indonesia sebagai objek yang dijelaskan dari kejauhan. Kami membangun pengetahuan dari dalam realitas Indonesia, melalui perspektif, metode, dan istilah yang tetap berpijak pada sejarah lokal, pengalaman hidup, serta konteks sosial.',
      btn_about_us: 'TENTANG KAMI',
      core_works_title: 'PILAR KERJA KAMI',
      core_works_sub:
        'Kerja kami tidak berhenti pada menghasilkan temuan. Kami menerjemahkan, memantau, mendampingi, dan terus belajar—karena pengetahuan yang tidak dapat digunakan belumlah utuh.',
      core_themes_title: 'TEMA UTAMA KAMI',
      core_themes_sub: 'Enam domain.<br />Semua berdampak nyata.',
      our_instagram: 'Instagram Kami',
      contact_title: '<span class="text-ink">Hubungi</span> <span class="text-[#2C5E66]">kami</span>',
      contact_desc:
        'Jika Anda memiliki permintaan, pertanyaan, atau ingin berkolaborasi bersama kami, gunakan formulir di bawah ini untuk menghubungi tim HUMA.',
      contact_name_label: 'Nama depan',
      contact_name_ph: 'Nama depan Anda',
      contact_last_label: 'Nama belakang',
      contact_last_ph: 'Nama belakang Anda',
      contact_email_label: 'Email Anda*',
      contact_email_ph: 'Alamat email Anda',
      contact_msg_label: 'Pesan*',
      contact_msg_ph: 'Tulis pesan Anda',
      contact_submit: 'Kirim',
      contact_feedback: '✓ Terima kasih! Pesan Anda telah diterima oleh tim HUMA Institute.',
      footer_bio: 'Huma adalah pusat intelektual dan lembaga kajian interdisipliner yang berakar di Indonesia. Knowledge Come Home.',
      modal_about_tag: 'Tentang HUMA Institute',
      modal_squad_link: 'Tim Kami →',
      modal_filter_search_ph: 'Ketik untuk mencari opsi...',
      modal_reset: 'Reset Pilihan',
      modal_apply: 'Tampilkan Hasil',
      modal_profile_kicker: 'Profil Peneliti • HUMA Squad',
      squad_title: 'Tim & Peneliti Kami',
      squad_intro:
        'Para peneliti kami memadukan beragam disiplin ilmu, metode, dan pengalaman hidup untuk menyingkap perspektif yang kerap terabaikan, menelaah realitas sosial yang kompleks, serta mengubah pengetahuan menjadi wawasan dan aksi nyata di Indonesia.',
      squad_search_placeholder: 'Cari nama peneliti atau bidang kajian...',
      squad_filter_by: 'Filter',
      filter_core_theme: 'Tema Utama',
      filter_core_work: 'Pilar Kerja',
      filter_role: 'Peran',
      read_article: 'Baca Artikel →',
      cite_label: 'Sitasi',
      journal_title: 'Publikasi & Kertas Kerja',
      journal_intro:
        'HUMA adalah ruang kolaboratif yang menghubungkan riset, aktivisme, dan suara masyarakat seputar keadilan lingkungan serta ketimpangan sosial.',
      all_works: 'Semua Pilar',
      all_formats: 'Semua Format',
      pub_count_suffix: 'Publikasi Tersedia',
      no_pub_filter: 'Belum ada publikasi pada kombinasi filter ini.',
      cat_badge: 'Tema Utama',
      cat_studies_heading: 'Kajian & Publikasi Terkait',
      cat_studies_count: 'Kajian',
      cat_empty: 'Belum ada publikasi untuk format ini pada tema terkait.',
      cat_squad_heading: 'Peneliti di Bidang',
      cat_view_dir: 'Lihat Direktori Lengkap →',
      cat_explore_others: 'Jelajahi Tema Lainnya',
      art_about_authors: 'Tentang Penulis',
      art_citation_heading: 'Sitasi Akademik (APA 7th & Chicago 17th)',
      art_copy_citation: 'Salin Sitasi',
      art_citation_copied: '✓ Sitasi berhasil disalin ke clipboard.',
      art_prev: '← Tulisan Sebelumnya',
      art_next: 'Tulisan Berikutnya →',
      art_related_kicker: 'Bacaan Terkait',
      art_more_pub: 'Publikasi Lainnya',
      art_all_in: 'Semua di',
      squad_clear_all: 'Hapus Semua',
      squad_none: 'Tidak ditemukan peneliti yang sesuai dengan pencarian atau filter Anda.',
      modal_theme_title: 'Pilih Tema Utama',
      modal_work_title: 'Pilih Pilar Kerja',
      modal_role_title: 'Pilih Peran',
      modal_no_opt: 'Tidak ada opsi yang cocok.',
      modal_focus_title: 'Fokus Riset & Kontribusi',
      modal_rel_pub: 'Publikasi Terkait di HUMA',
      modal_no_rel_pub: 'Riset dan kolaborasi aktif bersama tim HUMA Institute.',
      about_modal_quote:
        '“Kerja kami tidak berhenti pada menghasilkan temuan. Kami menerjemahkan, memantau, mendampingi, dan terus belajar—karena pengetahuan yang tidak dapat digunakan belumlah utuh.”'
    }
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (k) el.innerHTML = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });
    document.querySelectorAll('[data-theme-nav-id]').forEach((link) => {
      const navId = link.getAttribute('data-theme-nav-id');
      const item = PUBLICATION_THEMES_NAV.find((n) => n.id === navId);
      if (item) {
        link.textContent = state.lang === 'id' && item.labelId ? item.labelId : item.label;
      }
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function setLang(nextLang) {
    if (nextLang !== 'en' && nextLang !== 'id') return;
    state.lang = nextLang;
    try {
      localStorage.setItem('huma_lang', nextLang);
    } catch {
      // ignore storage access issues
    }
    applyStaticTranslations();
    renderPage();
    renderFilteredDrawer();
    initScrollReveal();
  }

  if (currentPage === 'squad') {
    const presetTheme = urlParams.get('theme');
    if (presetTheme && THEMES.some((t) => t.id === presetTheme)) {
      state.squadThemes = [presetTheme];
    }
  } else if (currentPage === 'journal') {
    const presetWork = urlParams.get('work');
    if (presetWork && CORE_WORKS.some((w) => w.id === presetWork)) {
      state.activeWorkFilter = presetWork;
    }
  }

  const $ = (sel) => document.querySelector(sel);

  function getThemeObj(themeId) {
    return THEMES.find((tItem) => tItem.id === themeId);
  }

  function getThemeName(themeId) {
    const found = getThemeObj(themeId);
    if (!found) return themeId;
    return state.lang === 'id' && found.nameId ? found.nameId : found.name;
  }

  function getThemeShort(themeObj) {
    if (!themeObj) return '';
    return state.lang === 'id' && themeObj.shortId ? themeObj.shortId : themeObj.short;
  }

  function getThemeDesc(themeObj) {
    if (!themeObj) return '';
    return state.lang === 'id' && themeObj.descId ? themeObj.descId : themeObj.desc;
  }

  function getWorkTitle(workObj) {
    if (!workObj) return '';
    return state.lang === 'id' && workObj.titleId ? workObj.titleId : workObj.title;
  }

  function getWorkDesc(workObj) {
    if (!workObj) return '';
    return state.lang === 'id' && workObj.descId ? workObj.descId : workObj.desc;
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  function renderAvatarCircle(member, sizeClasses = 'w-20 h-20') {
    if (member.photo) {
      return `
        <div class="${sizeClasses} rounded-full overflow-hidden border border-hairline bg-stone shrink-0">
          <img src="${member.photo}" alt="${member.name}" loading="lazy" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
        </div>
      `;
    }
    return `
      <div class="${sizeClasses} rounded-full border-2 border-ice bg-ink text-ice flex items-center justify-center text-lg font-bold tracking-wider shrink-0">
        ${getInitials(member.name)}
      </div>
    `;
  }

  let slideRevealObserver = null;
  let slideResetObserver = null;
  let heroRevealObserver = null;
  let heroResetObserver = null;

  /**
   * Repeatable scroll-reveal slide & Hero entrance effect (replays every time sections re-enter view).
   * Uses dual IntersectionObserver with off-screen hysteresis margin so elements never flicker at edges.
   */
  function initScrollReveal() {
    if (slideRevealObserver) slideRevealObserver.disconnect();
    if (slideResetObserver) slideResetObserver.disconnect();
    if (heroRevealObserver) heroRevealObserver.disconnect();
    if (heroResetObserver) heroResetObserver.disconnect();

    const heroSection = document.getElementById('hero-section');
    const els = document.querySelectorAll('.reveal-slide');

    if (!('IntersectionObserver' in window)) {
      if (heroSection) heroSection.classList.add('hero-revealed');
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (heroSection) {
      heroRevealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  heroSection.classList.add('hero-revealed');
                });
              });
            }
          });
        },
        { threshold: 0.08 }
      );
      heroResetObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              heroSection.classList.remove('hero-revealed');
            }
          });
        },
        { threshold: 0, rootMargin: '40px 0px 40px 0px' }
      );
      heroRevealObserver.observe(heroSection);
      heroResetObserver.observe(heroSection);
    }

    if (!els.length) return;

    slideRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    );

    slideResetObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0, rootMargin: '56px 0px 56px 0px' }
    );

    els.forEach((el) => {
      slideRevealObserver.observe(el);
      slideResetObserver.observe(el);
    });
  }

  /**
   * Publication card for subpages & search results (links to full artikel.html).
   */
  function renderArticleCard(art) {
    const theme = getThemeObj(art.theme);
    const href = getArticleHref(art);

    return `
      <article class="reveal-slide bg-white border border-hairline hover:border-cobalt rounded-lg overflow-hidden flex flex-col justify-between group transition-all shadow-sm">
        <div>
          <a href="${href}" class="block thumb-frame aspect-[16/10] rounded-none">
            ${renderThumb(art.thumb, art.title)}
          </a>
          <div class="p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] mb-2">
              <span class="text-cobalt">${art.type} · ${art.coreWork}</span>
              <span class="text-muted">${art.date} · ${art.readTime}</span>
            </div>
            <h3 class="text-lg font-bold text-ink leading-snug group-hover:text-cobalt transition-colors">
              <a href="${href}" class="block">${art.title}</a>
            </h3>
            <p class="mt-2 text-xs text-muted line-clamp-3 leading-relaxed">${art.excerpt}</p>
          </div>
        </div>
        <div class="px-5 pb-5 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-semibold text-ink truncate">${art.authors}</div>
            ${theme ? `<a href="${theme.href}" class="text-[11px] font-medium text-cobalt hover:underline">${getThemeShort(theme)}</a>` : ''}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <a href="${href}#citation" class="text-[11px] font-semibold px-3 py-1 border border-hairline text-ink hover:border-ink rounded-full transition-colors">${t('cite_label')}</a>
            <a href="${href}" class="text-[11px] font-semibold px-3.5 py-1 bg-ink group-hover:bg-cobalt text-white rounded-full transition-colors">${t('read_article')}</a>
          </div>
        </div>
      </article>
    `;
  }

  // --- HOME PAGE RENDERERS (Exact huma.institute layout) ---
  function renderHomePage() {
    // 1. Asymmetric 2x2 Core Works (5 cols / 7 cols; 7 cols / 5 cols)
    const cwGrid = $('#home-core-works-grid');
    if (cwGrid) {
      const colSpans = ['lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5'];
      cwGrid.innerHTML = CORE_WORKS.map((w, idx) => `
        <a href="jurnal.html?work=${encodeURIComponent(w.id)}" class="reveal-slide ${colSpans[idx] || 'lg:col-span-6'} relative overflow-hidden bg-ink min-h-[205px] flex flex-col justify-center p-6 sm:p-8 group">
          <img
            src="${w.thumb}"
            alt="${getWorkTitle(w)}"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-50 transition-all duration-500"
          />
          <div class="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors"></div>
          <div class="relative z-10">
            <h3 class="font-primary-huma text-3xl sm:text-[2.25rem] font-normal text-white leading-tight group-hover:text-ice transition-colors">
              ${getWorkTitle(w)}
            </h3>
            <p class="mt-2.5 text-xs sm:text-sm text-white/90 leading-relaxed max-w-lg">
              ${getWorkDesc(w)}
            </p>
          </div>
        </a>
      `).join('');
    }

    // 2. 3x2 Dark Rounded Core Themes Cards (linking to separate category pages)
    const themesGrid = $('#home-themes-grid');
    if (themesGrid) {
      themesGrid.innerHTML = THEMES.map((theme) => `
        <a href="${theme.href}" class="reveal-slide relative overflow-hidden rounded-[22px] bg-[#161717] min-h-[152px] px-6 py-7 flex items-center justify-center text-center group shadow-md hover:-translate-y-1 transition-all duration-300">
          <img
            src="${theme.cover}"
            alt=""
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500"
          />
          <div class="absolute inset-0 bg-[#161717]/80"></div>
          <h3 class="relative z-10 font-primary-huma text-xl sm:text-[1.45rem] font-bold text-ice group-hover:text-white leading-snug transition-colors">
            ${getThemeName(theme.id)}
          </h3>
        </a>
      `).join('');
    }

    // 3. Borderless 3-column Publications Grid over Ocean Video (step_12_shot_4 & shot_5)
    const pubGrid = $('#home-publications-grid');
    if (pubGrid) {
      const featured = ARTICLES.filter((a) => a.isMonograph).slice(0, 4);
      pubGrid.innerHTML = featured.map((art) => {
        const href = getArticleHref(art);
        return `
          <article class="reveal-slide group flex flex-col justify-between">
            <div>
              <a href="${href}" class="block thumb-frame aspect-[16/10] mb-4">
                ${renderThumb(art.thumb, art.title)}
              </a>
              <div class="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-300 mb-2">
                ${art.tags.join(' &nbsp;·&nbsp; ')}
              </div>
              <h3 class="font-primary-huma text-xl sm:text-[1.35rem] font-bold text-white leading-snug group-hover:text-ice transition-colors">
                <a href="${href}" class="block">${art.title}</a>
              </h3>
              <p class="mt-2.5 text-xs sm:text-[13.5px] text-slate-300 leading-relaxed">
                ${art.excerpt}
              </p>
            </div>
            <div class="mt-4 text-[11px] text-slate-200 space-y-0.5">
              <div class="font-medium text-white">${art.authors}</div>
              <div class="text-slate-300">${art.date} · ${art.readTime}</div>
            </div>
          </article>
        `;
      }).join('');
    }

    // 4. Framed 4x2 Instagram Post Display Grid
    const igGrid = $('#public-forum-grid');
    if (igGrid) {
      const igBadge = `
        <span aria-hidden="true" class="pointer-events-none absolute top-2.5 right-2.5 z-20 w-6 h-6 rounded-md bg-black/45 backdrop-blur-sm text-white/95 flex items-center justify-center border border-white/20">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </span>
      `;

      const wrapIgTile = (item, surfaceClass, bodyHtml) => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="reveal-slide group block bg-white p-1.5 sm:p-2 rounded-[10px] border border-[#D4DCDF] hover:border-[#2C5E66] shadow-[0_2px_10px_rgba(0,0,0,0.06)] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
          <div class="relative aspect-[4/5] rounded-[6px] border border-black/10 ${surfaceClass} overflow-hidden p-2.5 sm:p-4 flex flex-col justify-between">
            ${igBadge}
            ${bodyHtml}
          </div>
        </a>
      `;

      igGrid.innerHTML = PUBLIC_FORUM.map((item) => {
        if (item.kind === 'jakpost') {
          return wrapIgTile(item, 'bg-[#6D93B0]', `
            <img src="${item.thumb}" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
            <div class="relative z-10 pr-7 text-[11px] sm:text-[14px] font-bold text-[#141515] leading-snug line-clamp-3">
              ${item.kickerId}
            </div>
            <div class="relative z-10 bg-white rounded shadow-md border border-black/5 p-2 sm:p-3.5 my-1 sm:my-2 group-hover:shadow-lg transition-shadow overflow-hidden">
              <div class="text-center font-serif font-black text-[11px] sm:text-base tracking-tight text-black border-b border-gray-200 pb-1 sm:pb-1.5 mb-1 sm:mb-2 truncate">
                TheJakartaPost
              </div>
              <div class="text-[10px] sm:text-xs font-bold text-gray-900 leading-snug line-clamp-2 sm:line-clamp-3">
                ${item.title}
              </div>
              <div class="mt-1 sm:mt-1.5 text-[8.5px] sm:text-[9.5px] text-gray-600 truncate">${item.meta}</div>
            </div>
            <div class="relative z-10 text-[9px] sm:text-[10px] font-bold text-black flex items-center gap-1 sm:gap-1.5">
              <span>HUMA di</span>
              <span class="bg-[#D12229] text-white px-1 sm:px-1.5 py-0.5 text-[8px] sm:text-[9px] font-semibold truncate">The Jakarta Post</span>
            </div>
          `);
        }

        if (item.kind === 'sindikasi') {
          return wrapIgTile(item, 'bg-[#ECECEC]', `
            <img src="${item.thumb}" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:scale-105 transition-transform duration-500" />
            <div class="relative z-10 pr-7 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#2C5E66]">
              ${item.tag}
            </div>
            <div class="relative z-10 my-auto">
              <h3 class="text-xs sm:text-base font-extrabold text-ink leading-snug line-clamp-3">
                ${item.title}
              </h3>
              <p class="mt-1.5 sm:mt-2 text-[9.5px] sm:text-[11px] text-muted leading-relaxed line-clamp-2 sm:line-clamp-3">${item.speakers}</p>
            </div>
            <div class="relative z-10 text-[9px] sm:text-[10px] font-bold text-[#C53030] truncate">
              ${item.meta}
            </div>
          `);
        }

        return wrapIgTile(item, 'bg-[#1A2D28]', `
          <img src="${item.thumb}" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35"></div>
          <div class="relative z-10 pr-7">
            <span class="inline-block bg-ice text-ink text-[8.5px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.1em] px-1.5 sm:px-2 py-0.5 rounded-sm">
              ${item.tag}
            </span>
            <h3 class="mt-2 sm:mt-2.5 text-xs sm:text-base font-extrabold uppercase text-white leading-tight line-clamp-3 sm:line-clamp-4">
              ${item.title}
            </h3>
          </div>
          <div class="relative z-10 pt-2 sm:pt-3 border-t border-white/25 text-white">
            <div class="text-[10px] sm:text-xs font-bold text-ice truncate">${item.speakers}</div>
            <div class="text-[9px] sm:text-[10px] text-slate-300 mt-0.5 truncate">${item.meta}</div>
          </div>
        `);
      }).join('');
    }
  }

  // --- DEDICATED JOURNAL PAGE (jurnal.html with Minangkabau video backdrop!) ---
  function renderJournalPage() {
    const root = $('#journal-page-root');
    if (!root) return;

    let items = ARTICLES.filter((a) => a.isMonograph || a.isWorkingPaper || a.isDispatch);
    if (state.activeWorkFilter !== 'all') {
      items = items.filter((a) => a.coreWork === state.activeWorkFilter);
    }
    if (state.journalTypeFilter !== 'all') {
      items = items.filter((a) => a.type === state.journalTypeFilter);
    }

    root.innerHTML = `
      <section class="relative overflow-hidden bg-ink text-white py-14 sm:py-16">
        <video
          autoplay
          muted
          loop
          playsinline
          poster="${IMAGES.minangPoster}"
          class="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        >
          <source src="${VIDEOS.publicationHero}" type="video/mp4" />
        </video>
        <div class="absolute inset-0 bg-[#0A1128]/80"></div>
        <div class="relative z-10 max-w-[1224px] mx-auto px-4 sm:px-6 reveal-slide is-visible">
          <div class="text-xs font-medium text-slate-300 mb-3">
            <a href="index.html" class="hover:text-ice">${t('nav_huma')}</a> <span class="mx-1.5">/</span> <span class="text-ice font-semibold">${t('nav_publication')}</span>
          </div>
          <h1 class="font-primary-huma text-3xl sm:text-5xl font-bold text-white leading-tight">
            ${t('journal_title')}
          </h1>
          <p class="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            ${t('journal_intro')}
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-2 text-xs font-semibold">
            ${['all', 'Research', 'Translation', 'MEL', 'Technical Assistance'].map((w) => {
              const active = state.activeWorkFilter === w;
              const cwObj = CORE_WORKS.find((cw) => cw.id === w);
              const label = w === 'all' ? t('all_works') : (cwObj && state.lang === 'id' ? getWorkTitle(cwObj) : w);
              return `<button type="button" data-journal-work="${w}" class="px-4 py-2 rounded-full border transition-colors ${active ? 'bg-ice text-ink border-ice' : 'bg-white/10 text-slate-200 border-white/25 hover:border-ice hover:text-white'}">${label}</button>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="bg-[#F6F9FA] py-10 sm:py-14">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6">
          <div class="flex flex-wrap items-center justify-between gap-4 pb-5 mb-7 border-b border-hairline">
            <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
              ${['all', 'Policy Brief', 'Esai', 'Riset'].map((tp) => {
                const active = state.journalTypeFilter === tp;
                return `<button type="button" data-journal-type="${tp}" class="px-4 py-1.5 rounded-full border transition-colors ${active ? 'bg-ink text-white border-ink' : 'bg-white text-muted border-hairline hover:text-ink'}">${tp === 'all' ? t('all_formats') : tp}</button>`;
              }).join('')}
            </div>
            <span class="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
              ${items.length} ${t('pub_count_suffix')}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${items.length ? items.map((art) => renderArticleCard(art)).join('') : `<p class="col-span-full py-10 text-center text-sm text-muted">${t('no_pub_filter')}</p>`}
          </div>
        </div>
      </section>
    `;
  }

  // --- DEDICATED CATEGORY PAGE ---
  function renderCategoryPage(themeId) {
    const root = $('#category-page-root');
    const theme = getThemeObj(themeId);
    if (!root || !theme) return;

    const allThemeArticles = ARTICLES.filter((a) => a.theme === themeId);
    const filteredArticles = state.categoryTypeFilter === 'all'
      ? allThemeArticles
      : allThemeArticles.filter((a) => a.type === state.categoryTypeFilter);

    const relatedMembers = SQUAD.filter((m) => m.themes.includes(themeId));
    const otherThemes = THEMES.filter((t) => t.id !== themeId);

    root.innerHTML = `
      <section class="bg-ice/45 border-b border-hairline py-12 sm:py-14">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6 reveal-slide is-visible">
          <div class="text-xs font-medium text-muted mb-4">
            <a href="index.html" class="hover:text-ink">${t('nav_huma')}</a> <span class="mx-1.5">/</span> <a href="jurnal.html" class="hover:text-ink">${t('nav_publication')}</a> <span class="mx-1.5">/</span> <span class="text-cobalt font-semibold">${getThemeShort(theme)}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7">
              <span class="inline-block px-3 py-1 rounded-full bg-ink text-ice text-[10.5px] font-bold uppercase tracking-[0.12em] mb-3">
                ${t('cat_badge')}
              </span>
              <h1 class="font-primary-huma text-3xl sm:text-5xl font-bold text-ink leading-tight">
                ${getThemeName(theme.id)}
              </h1>
              <p class="mt-3 text-sm sm:text-base text-ink/80 leading-relaxed max-w-2xl">
                ${getThemeDesc(theme)}
              </p>
              <div class="mt-6 flex flex-wrap items-center gap-2 text-xs font-semibold">
                ${['all', 'Policy Brief', 'Esai', 'Riset'].map((tp) => {
                  const active = state.categoryTypeFilter === tp;
                  return `<button type="button" data-cat-type="${tp}" class="px-4 py-1.5 rounded-full border transition-colors ${active ? 'bg-ink text-white border-ink' : 'bg-white text-muted border-hairline hover:text-ink'}">${tp === 'all' ? t('all_formats') : tp}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="lg:col-span-5">
              <div class="thumb-frame aspect-video shadow-md border border-white rounded-lg">${renderThumb(theme.cover, getThemeName(theme.id))}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-12">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6">
          <div class="flex items-center justify-between mb-6 pb-3 border-b border-hairline">
            <h2 class="font-primary-huma text-2xl font-bold text-ink">${t('cat_studies_heading')}</h2>
            <span class="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">${filteredArticles.length} ${t('cat_studies_count')}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filteredArticles.length ? filteredArticles.map((art) => renderArticleCard(art)).join('') : `<div class="col-span-full bg-stone border border-hairline p-8 text-center text-sm text-muted rounded-xl">${t('cat_empty')}</div>`}
          </div>
        </div>
      </section>

      <section class="bg-[#F6F9FA] border-y border-hairline py-12">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4 mb-6 border-b border-hairline">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt">${t('nav_our_squad')}</span>
              <h2 class="font-primary-huma text-2xl font-bold text-ink mt-0.5">${t('cat_squad_heading')} ${getThemeShort(theme)}</h2>
            </div>
            <a href="squad.html?theme=${theme.id}" class="text-xs font-bold text-cobalt hover:text-ink">
              ${t('cat_view_dir')}
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${relatedMembers.map((m) => `
              <article class="reveal-slide bg-white border border-hairline hover:border-cobalt rounded-xl p-4 flex items-start gap-4 group transition-colors">
                <button type="button" data-member-id="${m.id}" class="shrink-0 focus:outline-none">
                  ${renderAvatarCircle(m, 'w-16 h-16')}
                </button>
                <div class="min-w-0 flex-1">
                  <button type="button" data-member-id="${m.id}" class="text-left text-sm font-bold text-ink group-hover:text-cobalt leading-snug">
                    ${m.name}
                  </button>
                  <div class="text-[11px] font-semibold text-cobalt mt-0.5">${m.role}</div>
                  <p class="text-xs text-muted mt-1 line-clamp-2">${m.focus}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="bg-white py-8">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6">
          <div class="text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-3">${t('cat_explore_others')}</div>
          <div class="flex flex-wrap gap-2.5">
            ${otherThemes.map((ot) => `
              <a href="${ot.href}" class="px-4 py-2 bg-stone hover:bg-ink hover:text-white border border-hairline rounded-full text-xs font-semibold text-ink transition-colors">
                ${getThemeName(ot.id)} →
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // --- DEDICATED SINGLE-ARTICLE FULL POST PAGE (artikel.html) ---
  function renderArticlePage() {
    const root = $('#article-page-root');
    if (!root) return;

    const slug = urlParams.get('slug') || urlParams.get('id') || '';
    const art = getArticleBySlug(slug);
    const theme = getThemeObj(art.theme);
    const currentIndex = ARTICLES.findIndex((a) => a.id === art.id);
    const prevArt = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
    const nextArt = currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;
    const relatedArticles = ARTICLES.filter((a) => a.id !== art.id && a.theme === art.theme).slice(0, 3);
    const fallbackRelated = relatedArticles.length ? relatedArticles : ARTICLES.filter((a) => a.id !== art.id).slice(0, 3);

    const matchingSquad = SQUAD.filter((m) =>
      art.authors.toLowerCase().includes(m.name.split(' ')[0].toLowerCase())
    );

    document.title = `${art.title} — HUMA Institute`;

    const year = art.date.split('/').pop() || '2026';
    const apa = `APA 7th:\n${art.authors}. (${year}). ${art.title}. HUMA Institute. https://www.huma.institute/${art.slug}`;
    const chicago = `Chicago 17th:\n${art.authors}. "${art.title}." HUMA Institute, ${art.date}. https://www.huma.institute/${art.slug}.`;

    const renderBodyBlock = (block) => {
      if (typeof block === 'object' && block.heading) {
        return `<h2 class="font-primary-huma text-2xl sm:text-[1.65rem] font-bold text-ink pt-4 pb-1 leading-snug">${block.heading}</h2>`;
      }
      return `<p class="text-ink/90">${block}</p>`;
    };

    root.innerHTML = `
      <header class="bg-[#F6F9FA] border-b border-hairline py-10 sm:py-14">
        <div class="max-w-[920px] mx-auto px-4 sm:px-6 reveal-slide is-visible">
          <nav aria-label="Breadcrumb" class="text-xs font-medium text-muted mb-5 flex flex-wrap items-center gap-1.5">
            <a href="index.html" class="hover:text-ink">${t('nav_huma')}</a>
            <span>/</span>
            <a href="jurnal.html" class="hover:text-ink">${t('nav_publication')}</a>
            ${theme ? `<span>/</span><a href="${theme.href}" class="hover:text-ink">${getThemeName(theme.id)}</a>` : ''}
          </nav>

          <div class="flex flex-wrap items-center gap-2 mb-4">
            <span class="px-3 py-1 rounded-full bg-ink text-ice text-[10.5px] font-bold uppercase tracking-[0.12em]">
              ${art.type} · ${art.coreWork}
            </span>
            ${art.tags.map((tag) => `
              <span class="px-2.5 py-1 rounded-full bg-white border border-hairline text-[10px] font-semibold uppercase tracking-[0.08em] text-cobalt">
                ${tag}
              </span>
            `).join('')}
          </div>

          <h1 class="font-primary-huma text-3xl sm:text-5xl font-bold text-ink leading-[1.12] tracking-tight">
            ${art.title}
          </h1>

          <p class="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            ${art.abstract}
          </p>

          <div class="mt-7 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              ${matchingSquad.length ? renderAvatarCircle(matchingSquad[0], 'w-11 h-11') : ''}
              <div>
                <div class="text-sm font-bold text-ink">${art.authors}</div>
                <div class="text-xs text-muted mt-0.5">${art.date} • ${art.readTime}</div>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button type="button" id="article-font-dec" class="px-2.5 py-1.5 text-xs font-semibold bg-white border border-hairline hover:border-ink rounded-md">A-</button>
              <button type="button" id="article-font-inc" class="px-2.5 py-1.5 text-xs font-semibold bg-white border border-hairline hover:border-ink rounded-md">A+</button>
              <a href="#citation" class="px-3.5 py-1.5 text-xs font-semibold bg-ice/80 hover:bg-ice text-ink rounded-full transition-colors">${t('cite_label')}</a>
            </div>
          </div>
        </div>
      </header>

      <div class="bg-paper pt-8 sm:pt-10">
        <div class="max-w-[920px] mx-auto px-4 sm:px-6 reveal-slide is-visible">
          <figure>
            <div class="thumb-frame aspect-[16/9] rounded-xl shadow-sm border border-hairline">
              ${renderThumb(art.thumb, art.title)}
            </div>
            <figcaption class="mt-2.5 text-xs text-muted flex flex-wrap justify-between gap-2">
              <span>${theme ? getThemeName(theme.id) : 'HUMA Institute'} — ${art.kicker}</span>
              <span>${art.date}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <article class="bg-paper py-10 sm:py-12">
        <div class="max-w-[760px] mx-auto px-4 sm:px-6">
          <div id="single-article-body" class="space-y-5 leading-[1.85] text-ink" style="font-size: ${state.articleFontPx}px;">
            ${art.body.map(renderBodyBlock).join('')}
          </div>

          ${art.sourceNote ? `
            <div class="mt-8 px-4 py-3 bg-[#F6F9FA] border-l-4 border-cobalt rounded-r-lg text-xs text-muted italic">
              ${art.sourceNote}
            </div>
          ` : ''}

          ${(art.bios && art.bios.length) || matchingSquad.length ? `
            <div class="mt-10 p-6 bg-[#F6F9FA] border border-hairline rounded-2xl">
              <div class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt mb-3">${t('art_about_authors')}</div>
              ${art.bios && art.bios.length ? `
                <ul class="space-y-2 text-sm text-ink leading-relaxed mb-4">
                  ${art.bios.map((b) => `<li>${b}</li>`).join('')}
                </ul>
              ` : ''}
              ${matchingSquad.length ? `
                <div class="flex flex-wrap gap-3 pt-3 border-t border-hairline">
                  ${matchingSquad.map((m) => `
                    <button type="button" data-member-id="${m.id}" class="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white border border-hairline hover:border-cobalt rounded-full text-xs font-semibold text-ink transition-colors group">
                      ${renderAvatarCircle(m, 'w-6 h-6')}
                      <span class="group-hover:text-cobalt">${m.name}</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div id="citation" class="mt-10 pt-8 border-t border-hairline scroll-mt-28">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="text-xs font-bold uppercase tracking-[0.12em] text-ink">${t('art_citation_heading')}</span>
              <button type="button" id="copy-single-citation" class="text-xs font-semibold px-4 py-1.5 bg-ink hover:bg-cobalt text-white rounded-full transition-colors">
                ${t('art_copy_citation')}
              </button>
            </div>
            <pre id="single-article-citation" class="bg-[#F6F9FA] border border-hairline p-4 rounded-xl text-xs text-ink whitespace-pre-wrap leading-relaxed font-mono">${apa}\n\n${chicago}</pre>
            <div id="single-citation-copied" class="hidden mt-2 text-xs font-semibold text-cobalt">${t('art_citation_copied')}</div>
          </div>

          <div class="mt-10 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${prevArt ? `
              <a href="${getArticleHref(prevArt)}" class="p-4 bg-[#F6F9FA] hover:bg-ice/40 border border-hairline rounded-xl transition-colors group">
                <div class="text-[10px] font-bold uppercase tracking-[0.12em] text-cobalt">${t('art_prev')}</div>
                <div class="text-sm font-bold text-ink group-hover:text-cobalt mt-1 line-clamp-2">${prevArt.title}</div>
              </a>
            ` : '<div></div>'}
            ${nextArt ? `
              <a href="${getArticleHref(nextArt)}" class="p-4 bg-[#F6F9FA] hover:bg-ice/40 border border-hairline rounded-xl transition-colors text-right group">
                <div class="text-[10px] font-bold uppercase tracking-[0.12em] text-cobalt">${t('art_next')}</div>
                <div class="text-sm font-bold text-ink group-hover:text-cobalt mt-1 line-clamp-2">${nextArt.title}</div>
              </a>
            ` : '<div></div>'}
          </div>
        </div>
      </article>

      <section class="bg-[#F6F9FA] border-t border-hairline py-12">
        <div class="max-w-[1224px] mx-auto px-4 sm:px-6">
          <div class="flex flex-wrap items-end justify-between gap-3 mb-7">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt">${t('art_related_kicker')}</span>
              <h2 class="font-primary-huma text-2xl font-bold text-ink mt-0.5">${t('art_more_pub')}</h2>
            </div>
            ${theme ? `<a href="${theme.href}" class="text-xs font-bold text-cobalt hover:text-ink">${t('art_all_in')} ${getThemeShort(theme)} →</a>` : ''}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${fallbackRelated.map((rel) => renderArticleCard(rel)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // --- DEDICATED SQUAD PAGE (squad.html) ---
  function getFilteredSquad() {
    const q = state.squadQuery.trim().toLowerCase();
    return SQUAD.filter((m) => {
      if (state.squadThemes.length && !m.themes.some((t) => state.squadThemes.includes(t))) {
        return false;
      }
      if (state.squadWorks.length && !m.coreWorks.some((w) => state.squadWorks.includes(w))) {
        return false;
      }
      if (state.squadRoles.length && !state.squadRoles.includes(m.role)) {
        return false;
      }
      if (q) {
        const themeNames = m.themes.map(getThemeName).join(' ').toLowerCase();
        const hay = `${m.name} ${m.role} ${m.focus} ${themeNames} ${m.coreWorks.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }

  function renderSquadDirectory() {
    const listEl = $('#squad-directory-list');
    if (!listEl) return;

    const filtered = getFilteredSquad();
    const hasFilters = Boolean(
      state.squadQuery.trim() ||
      state.squadThemes.length ||
      state.squadWorks.length ||
      state.squadRoles.length
    );

    const azBar = $('#squad-az-bar');
    const activeFiltersEl = $('#squad-active-filters');

    if (hasFilters) {
      azBar.classList.add('hidden');
      activeFiltersEl.classList.remove('hidden');

      const chips = [];
      if (state.squadQuery.trim()) {
        chips.push(`<button type="button" data-remove-squad-chip="query" class="inline-flex items-center gap-2 px-3 py-1 bg-[#F6F9FA] border border-hairline hover:border-ink rounded-full text-xs text-ink"><span>Keyword: “${state.squadQuery.trim()}”</span><span class="text-muted font-bold">✕</span></button>`);
      }
      state.squadThemes.forEach((tid) => {
        chips.push(`<button type="button" data-remove-squad-chip="theme:${tid}" class="inline-flex items-center gap-2 px-3 py-1 bg-[#F6F9FA] border border-hairline hover:border-ink rounded-full text-xs text-ink"><span>${getThemeName(tid)}</span><span class="text-muted font-bold">✕</span></button>`);
      });
      state.squadWorks.forEach((wid) => {
        chips.push(`<button type="button" data-remove-squad-chip="work:${wid}" class="inline-flex items-center gap-2 px-3 py-1 bg-[#F6F9FA] border border-hairline hover:border-ink rounded-full text-xs text-ink"><span>${wid}</span><span class="text-muted font-bold">✕</span></button>`);
      });
      state.squadRoles.forEach((role) => {
        chips.push(`<button type="button" data-remove-squad-chip="role:${role}" class="inline-flex items-center gap-2 px-3 py-1 bg-[#F6F9FA] border border-hairline hover:border-ink rounded-full text-xs text-ink"><span>${role}</span><span class="text-muted font-bold">✕</span></button>`);
      });

      activeFiltersEl.innerHTML = `
        <button type="button" id="squad-clear-all" class="text-xs font-bold text-ink hover:text-cobalt underline mr-2">
          ${t('squad_clear_all')}
        </button>
        ${chips.join('')}
      `;
    } else {
      activeFiltersEl.classList.add('hidden');
      azBar.classList.remove('hidden');

      const availableLetters = new Set(SQUAD.map((m) => m.name.trim()[0].toUpperCase()));
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      azBar.innerHTML = alphabet.map((letter, idx) => {
        const dot = idx < alphabet.length - 1 ? '<span class="text-slate-300 select-none">•</span>' : '';
        if (availableLetters.has(letter)) {
          return `<a href="#squad-letter-${letter}" class="text-cobalt hover:text-ink font-bold hover:underline px-0.5">${letter}</a>${dot}`;
        }
        return `<span class="text-slate-300 cursor-default px-0.5">${letter}</span>${dot}`;
      }).join('');
    }

    const groups = {};
    filtered.forEach((m) => {
      const letter = m.name.trim()[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(m);
    });

    const letters = Object.keys(groups).sort();
    if (!letters.length) {
      listEl.innerHTML = `
        <div class="border-t border-hairline py-10 text-center text-sm text-muted">
          ${t('squad_none')}
        </div>
      `;
      return;
    }

    listEl.innerHTML = letters.map((letter) => `
      <div id="squad-letter-${letter}" class="scroll-mt-28">
        <div class="pb-4">
          <h3 class="text-2xl font-bold text-ink">${letter}</h3>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          ${groups[letter].map((m) => `
            <article class="border-t border-hairline pt-4 flex items-start gap-4 group">
              <button type="button" data-member-id="${m.id}" class="shrink-0 focus:outline-none">
                ${renderAvatarCircle(m, 'w-20 h-20')}
              </button>
              <div class="min-w-0 flex-1">
                <button type="button" data-member-id="${m.id}" class="text-left text-[16px] font-bold text-ink group-hover:text-cobalt leading-snug transition-colors">
                  ${m.name}
                </button>
                <p class="mt-1 text-xs text-muted leading-relaxed">
                  <span>${m.role} — </span>${m.themes.map((tid) => `<a href="#squad-directory" data-quick-squad-theme="${tid}" class="underline hover:text-cobalt transition-colors">${getThemeName(tid)}</a>`).join(', ')}
                </p>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // --- GLOBAL SEARCH DRAWER (Inside Publication Views) ---
  function renderFilteredDrawer() {
    const drawer = $('#filtered-channel-section');
    if (!drawer) return;
    const q = state.searchQuery.trim().toLowerCase();

    if (!q) {
      drawer.classList.add('hidden');
      return;
    }

    const results = ARTICLES.filter((a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.authors.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)) ||
      getThemeName(a.theme).toLowerCase().includes(q)
    );

    $('#filtered-heading').textContent = `${t('search_results_kicker')}: “${state.searchQuery}” (${results.length})`;
    $('#filtered-results-grid').innerHTML = results.length
      ? results.map((art) => renderArticleCard(art)).join('')
      : `<div class="col-span-full py-8 text-center text-sm text-muted">${t('search_none')}</div>`;

    drawer.classList.remove('hidden');
  }

  // --- MODALS ---
  function openSquadFilterModal(facet) {
    state.activeFacetModal = facet;
    if (facet === 'theme') state.tempFacetSelection = [...state.squadThemes];
    else if (facet === 'work') state.tempFacetSelection = [...state.squadWorks];
    else state.tempFacetSelection = [...state.squadRoles];

    const titles = {
      theme: t('modal_theme_title'),
      work: t('modal_work_title'),
      role: t('modal_role_title')
    };
    $('#squad-filter-modal-title').textContent = titles[facet] || t('squad_filter_by');
    $('#squad-filter-modal-search').value = '';
    renderSquadFilterModalOptions('');

    $('#squad-filter-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function renderSquadFilterModalOptions(searchText) {
    const q = searchText.trim().toLowerCase();
    let options = [];
    if (state.activeFacetModal === 'theme') {
      options = THEMES.map((th) => ({ id: th.id, label: getThemeName(th.id) }));
    } else if (state.activeFacetModal === 'work') {
      options = CORE_WORKS.map((w) => ({ id: w.id, label: getWorkTitle(w) }));
    } else {
      const roles = [...new Set(SQUAD.map((m) => m.role))];
      options = roles.map((r) => ({ id: r, label: r }));
    }

    const filtered = options.filter((o) => !q || o.label.toLowerCase().includes(q));
    $('#squad-filter-modal-options').innerHTML = filtered.length
      ? filtered.map((opt) => {
          const checked = state.tempFacetSelection.includes(opt.id) ? 'checked' : '';
          return `
            <label class="flex items-center gap-3 px-3.5 py-2.5 text-xs text-ink hover:bg-stone cursor-pointer">
              <input type="checkbox" value="${opt.id}" ${checked} class="squad-facet-checkbox accent-cobalt w-3.5 h-3.5" />
              <span>${opt.label}</span>
            </label>
          `;
        }).join('')
      : `<div class="p-4 text-xs text-muted text-center">${t('modal_no_opt')}</div>`;
  }

  function openMemberModal(memberId) {
    const m = SQUAD.find((x) => x.id === memberId);
    if (!m) return;

    const firstToken = m.name.split(' ')[0].toLowerCase();
    const authored = ARTICLES.filter((a) => a.authors.toLowerCase().includes(firstToken));

    $('#member-modal-body').innerHTML = `
      <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-5 mb-5 border-b border-hairline">
        ${renderAvatarCircle(m, 'w-24 h-24')}
        <div>
          <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt">${m.role}</span>
          <h2 class="font-primary-huma text-2xl sm:text-3xl font-bold text-ink mt-0.5">${m.name}</h2>
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${m.themes.map((tid) => {
              const tObj = getThemeObj(tid);
              return `<a href="${tObj ? tObj.href : '#'}" class="px-2.5 py-0.5 bg-[#F6F9FA] hover:bg-ink hover:text-white border border-hairline rounded-full text-[11px] font-medium text-ink transition-colors">${getThemeName(tid)}</a>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="mb-5">
        <div class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt mb-1.5">${t('modal_focus_title')}</div>
        <p class="text-sm text-ink leading-relaxed">${m.focus}</p>
        <div class="mt-3 text-xs text-muted">
          Core Works: <span class="text-ink font-semibold">${m.coreWorks.join(' • ')}</span>
        </div>
      </div>

      <div class="pt-4 border-t border-hairline">
        <div class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt mb-3">
          ${t('modal_rel_pub')} (${authored.length})
        </div>
        ${authored.length ? `
          <div class="divide-y divide-hairline">
            ${authored.map((art) => `
              <a href="${getArticleHref(art)}" class="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3 group">
                <div class="thumb-frame w-16 h-12 shrink-0">${renderThumb(art.thumb, art.title)}</div>
                <div class="min-w-0 flex-1">
                  <div class="text-[10px] font-bold text-cobalt uppercase">${art.type} • ${art.date}</div>
                  <div class="text-sm font-bold text-ink group-hover:text-cobalt leading-snug">${art.title}</div>
                </div>
              </a>
            `).join('')}
          </div>
        ` : `<p class="text-xs text-muted italic">${t('modal_no_rel_pub')}</p>`}
      </div>
    `;

    $('#member-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openInfoModal() {
    $('#info-modal-body').innerHTML = `
      <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt">${t('nav_about_huma')}</span>
      <h2 class="font-primary-huma text-3xl font-bold text-ink mt-1 mb-4">${t('modal_about_tag')}</h2>
      <p class="text-sm text-ink leading-relaxed mb-4">
        ${t('about_manifesto')}
      </p>
      <blockquote class="border-l-4 border-cobalt bg-[#F6F9FA] p-4 italic text-base text-ink mb-5 rounded-r-lg">
        ${t('about_modal_quote')}
      </blockquote>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${CORE_WORKS.map((w) => `
          <div class="border border-hairline bg-white p-3.5 rounded-xl">
            <div class="thumb-frame aspect-video mb-2.5">${renderThumb(w.thumb, getWorkTitle(w))}</div>
            <div class="text-xs font-bold text-cobalt uppercase">${getWorkTitle(w)}</div>
            <p class="text-xs text-muted mt-1 leading-relaxed">${getWorkDesc(w)}</p>
          </div>
        `).join('')}
      </div>
    `;
    $('#info-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function renderPage() {
    if (currentPage === 'home') {
      renderHomePage();
    } else if (currentPage === 'journal') {
      renderJournalPage();
    } else if (currentPage === 'article') {
      renderArticlePage();
    } else if (currentPage === 'squad') {
      renderSquadDirectory();
    } else if (THEMES.some((t) => t.id === currentPage)) {
      renderCategoryPage(currentPage);
    }
    renderFilteredDrawer();
    initScrollReveal();
  }

  // --- EVENT BINDINGS ---
  function bindEvents() {
    $('#global-search')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      $('#clear-search')?.classList.toggle('hidden', !state.searchQuery);
      renderFilteredDrawer();
    });
    $('#clear-search')?.addEventListener('click', () => {
      state.searchQuery = '';
      $('#global-search').value = '';
      $('#clear-search').classList.add('hidden');
      renderFilteredDrawer();
    });
    $('#reset-filters-btn')?.addEventListener('click', () => {
      state.searchQuery = '';
      if ($('#global-search')) $('#global-search').value = '';
      $('#clear-search')?.classList.add('hidden');
      renderFilteredDrawer();
    });

    // Squad search & modal controls
    $('#squad-search')?.addEventListener('input', (e) => {
      state.squadQuery = e.target.value;
      renderSquadDirectory();
    });
    $('#squad-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.squadQuery = $('#squad-search').value;
      renderSquadDirectory();
    });
    $('#squad-filter-modal-search')?.addEventListener('input', (e) => {
      renderSquadFilterModalOptions(e.target.value);
    });
    $('#squad-filter-clear-modal')?.addEventListener('click', () => {
      state.tempFacetSelection = [];
      renderSquadFilterModalOptions($('#squad-filter-modal-search').value);
    });
    $('#squad-filter-apply')?.addEventListener('click', () => {
      if (state.activeFacetModal === 'theme') state.squadThemes = [...state.tempFacetSelection];
      else if (state.activeFacetModal === 'work') state.squadWorks = [...state.tempFacetSelection];
      else state.squadRoles = [...state.tempFacetSelection];

      $('#squad-filter-modal').classList.add('hidden');
      document.body.style.overflow = '';
      renderSquadDirectory();
    });
    $('#close-squad-filter')?.addEventListener('click', () => {
      $('#squad-filter-modal').classList.add('hidden');
      document.body.style.overflow = '';
    });

    $('#close-member-modal')?.addEventListener('click', () => {
      $('#member-modal').classList.add('hidden');
      document.body.style.overflow = '';
    });

    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('squad-facet-checkbox')) {
        const val = e.target.value;
        if (e.target.checked) {
          if (!state.tempFacetSelection.includes(val)) state.tempFacetSelection.push(val);
        } else {
          state.tempFacetSelection = state.tempFacetSelection.filter((x) => x !== val);
        }
      }
    });

    document.addEventListener('click', async (e) => {
      const langBtn = e.target.closest('[data-set-lang]');
      if (langBtn) {
        setLang(langBtn.getAttribute('data-set-lang'));
        return;
      }

      const jWork = e.target.closest('[data-journal-work]');
      if (jWork) {
        state.activeWorkFilter = jWork.getAttribute('data-journal-work');
        renderJournalPage();
        initScrollReveal();
        return;
      }
      const jType = e.target.closest('[data-journal-type]');
      if (jType) {
        state.journalTypeFilter = jType.getAttribute('data-journal-type');
        renderJournalPage();
        initScrollReveal();
        return;
      }

      const catType = e.target.closest('[data-cat-type]');
      if (catType) {
        state.categoryTypeFilter = catType.getAttribute('data-cat-type');
        renderCategoryPage(currentPage);
        initScrollReveal();
        return;
      }

      if (e.target.closest('#article-font-inc')) {
        state.articleFontPx = Math.min(22, state.articleFontPx + 1);
        const bodyEl = $('#single-article-body');
        if (bodyEl) bodyEl.style.fontSize = `${state.articleFontPx}px`;
        return;
      }
      if (e.target.closest('#article-font-dec')) {
        state.articleFontPx = Math.max(14, state.articleFontPx - 1);
        const bodyEl = $('#single-article-body');
        if (bodyEl) bodyEl.style.fontSize = `${state.articleFontPx}px`;
        return;
      }
      if (e.target.closest('#copy-single-citation')) {
        try {
          await navigator.clipboard.writeText($('#single-article-citation').textContent);
        } catch {
          // ignore
        }
        $('#single-citation-copied')?.classList.remove('hidden');
        return;
      }

      const facetBtn = e.target.closest('[data-open-squad-filter]');
      if (facetBtn) {
        openSquadFilterModal(facetBtn.getAttribute('data-open-squad-filter'));
        return;
      }
      if (e.target.closest('#squad-clear-all')) {
        state.squadQuery = '';
        state.squadThemes = [];
        state.squadWorks = [];
        state.squadRoles = [];
        if ($('#squad-search')) $('#squad-search').value = '';
        renderSquadDirectory();
        return;
      }
      const chipBtn = e.target.closest('[data-remove-squad-chip]');
      if (chipBtn) {
        const spec = chipBtn.getAttribute('data-remove-squad-chip');
        if (spec === 'query') {
          state.squadQuery = '';
          if ($('#squad-search')) $('#squad-search').value = '';
        } else if (spec.startsWith('theme:')) {
          const id = spec.slice(6);
          state.squadThemes = state.squadThemes.filter((x) => x !== id);
        } else if (spec.startsWith('work:')) {
          const id = spec.slice(5);
          state.squadWorks = state.squadWorks.filter((x) => x !== id);
        } else if (spec.startsWith('role:')) {
          const id = spec.slice(5);
          state.squadRoles = state.squadRoles.filter((x) => x !== id);
        }
        renderSquadDirectory();
        return;
      }
      const quickTheme = e.target.closest('[data-quick-squad-theme]');
      if (quickTheme) {
        e.preventDefault();
        const tid = quickTheme.getAttribute('data-quick-squad-theme');
        if (!state.squadThemes.includes(tid)) state.squadThemes.push(tid);
        renderSquadDirectory();
        return;
      }

      const memberBtn = e.target.closest('[data-member-id]');
      if (memberBtn) {
        openMemberModal(memberBtn.getAttribute('data-member-id'));
        return;
      }

      if (e.target.closest('[data-open-info]')) {
        openInfoModal();
      }
    });

    $('#close-info')?.addEventListener('click', () => {
      $('#info-modal').classList.add('hidden');
      document.body.style.overflow = '';
    });

    $('#contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      $('#contact-feedback').classList.remove('hidden');
      e.target.reset();
    });
  }

  applyStaticTranslations();
  renderPage();
  bindEvents();
  initScrollReveal();
})();
