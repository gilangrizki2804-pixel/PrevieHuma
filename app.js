/* ==========================================================================
   HUMA Institute — Multi-Page Broadsheet, Category Pages & Squad Directory
   ========================================================================== */

(() => {
  const { renderThumb, THEMES, CORE_WORKS, SQUAD, PUBLIC_FORUM, ARTICLES } = window.HUMA_DATA;
  const currentPage = document.body.dataset.page || 'home';

  const state = {
    lang: 'id',
    searchQuery: '',
    activeWorkFilter: 'all',
    categoryTypeFilter: 'all',
    journalTypeFilter: 'all',
    readerFontPx: 16,
    squadQuery: '',
    squadThemes: [],
    squadWorks: [],
    squadRoles: [],
    activeFacetModal: null,
    tempFacetSelection: []
  };

  // Optional query-param pre-filter for squad.html?theme=...
  if (currentPage === 'squad') {
    const params = new URLSearchParams(window.location.search);
    const presetTheme = params.get('theme');
    if (presetTheme && THEMES.some((t) => t.id === presetTheme)) {
      state.squadThemes = [presetTheme];
    }
  }

  const I18N = {
    id: {
      tagline_main: 'Knowledge Come Home',
      tagline_sub: 'Interdisciplinary Think Tank • Indonesia',
      btn_newsletter: 'Newsletter',
      all_categories: 'Semua Kategori',
      nav_home: 'Beranda',
      nav_journal: 'Jurnal & Brief',
      nav_squad: 'Our Squad',
      search_placeholder: 'Cari kajian, topik, penulis...',
      col_dispatches: 'Terkini & Analisis',
      col_working_papers: 'Jurnal & Working Papers',
      btn_monograph_index: 'Buka Halaman Jurnal & Brief →',
      section_themes_title: 'Jelajahi Enam Domain Riset',
      sidebar_most_cited: 'Paling Banyak Dikutip',
      squad_title: 'Our Squad & Researchers',
      squad_intro: 'Our researchers bring together diverse disciplines, methods, and lived experiences to uncover overlooked perspectives, examine complex social realities, and transform knowledge into meaningful insight and action across Indonesia.',
      squad_filter_by: 'Filter by',
      squad_search_placeholder: 'Cari nama peneliti atau bidang kajian...',
      footer_themes_label: 'CORE THEMES — HALAMAN KATEGORI',
      contact_title: 'Kontak & Usulan Kolaborasi',
      contact_submit: 'Kirim Pesan ke HUMA →',
      read_analysis: 'Baca Analisis →',
      read_study: 'Baca Kajian →',
      cite_btn: 'Sitasi',
      open_theme_page: 'Buka Halaman →'
    },
    en: {
      tagline_main: 'Knowledge Come Home',
      tagline_sub: 'Interdisciplinary Think Tank • Indonesia',
      btn_newsletter: 'Newsletter',
      all_categories: 'All Categories',
      nav_home: 'Home',
      nav_journal: 'Journal & Brief',
      nav_squad: 'Our Squad',
      search_placeholder: 'Search studies, topics, authors...',
      col_dispatches: 'Latest & Dispatches',
      col_working_papers: 'Journal & Working Papers',
      btn_monograph_index: 'Open Journal & Briefs →',
      section_themes_title: 'Explore Six Research Domains',
      sidebar_most_cited: 'Most Cited',
      squad_title: 'Our Squad & Researchers',
      squad_intro: 'Our researchers bring together diverse disciplines, methods, and lived experiences to uncover overlooked perspectives, examine complex social realities, and transform knowledge into meaningful insight and action across Indonesia.',
      squad_filter_by: 'Filter by',
      squad_search_placeholder: 'Start typing name or research field...',
      footer_themes_label: 'CORE THEMES — CATEGORY PAGES',
      contact_title: 'Contact & Collaboration',
      contact_submit: 'Send Message to HUMA →',
      read_analysis: 'Read Analysis →',
      read_study: 'Read Study →',
      cite_btn: 'Cite',
      open_theme_page: 'Open Page →'
    }
  };

  const EPIGRAPHS = {
    id: [
      '“Knowledge Come Home — membangun pengetahuan dari dalam realitas Indonesia.”',
      '“Pengetahuan yang tidak dapat digunakan belumlah lengkap.” — HUMA Institute',
      '“Mendekati Indonesia bukan sebagai objek dari jauh, melainkan dari pengalaman hidup warganya.”'
    ],
    en: [
      '“Knowledge Come Home — building knowledge from within Indonesian realities.”',
      '“Knowledge that cannot be used is not yet complete.” — HUMA Institute',
      '“Grounded in local histories, lived experience, and social context.”'
    ]
  };

  // --- Helpers ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getThemeObj(themeId) {
    return THEMES.find((t) => t.id === themeId);
  }

  function getThemeName(themeId) {
    const found = getThemeObj(themeId);
    return found ? found.name : themeId;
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
      <div class="${sizeClasses} rounded-full border-2 border-cobalt bg-ink text-skyaccent flex items-center justify-center font-mono-editorial text-lg font-semibold tracking-wider shrink-0">
        ${getInitials(member.name)}
      </div>
    `;
  }

  function renderArticleCard(art, darkMode = false) {
    const dict = I18N[state.lang];
    const theme = getThemeObj(art.theme);
    if (darkMode) {
      return `
        <article class="bg-midnight/90 border border-white/15 hover:border-skyaccent rounded-editorial p-5 transition-colors flex flex-col justify-between gap-4 group">
          <div class="flex gap-4 items-start">
            <div class="thumb-frame w-[124px] h-[88px] shrink-0 border-white/20">${renderThumb(art.thumb, art.title)}</div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span class="font-mono-editorial text-[9.5px] uppercase tracking-[0.15em] text-skyaccent">${art.date} • ${art.readTime}</span>
                <span class="font-mono-editorial text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 bg-cobalt/30 text-skyaccent border border-skyaccent/40 rounded-editorial">${art.coreWork}</span>
              </div>
              <h3 class="font-serif-editorial text-xl font-medium text-white leading-snug group-hover:text-skyaccent transition-colors cursor-pointer" data-article-id="${art.id}">
                ${art.title}
              </h3>
              <p class="mt-2 text-xs text-slate-300 line-clamp-2 leading-relaxed">${art.excerpt}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
            <span class="font-mono-editorial text-[10px] text-slate-400">${art.authors}</span>
            <div class="flex items-center gap-2">
              <button type="button" data-cite-id="${art.id}" class="font-mono-editorial text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-white/25 text-slate-200 hover:border-skyaccent hover:text-white rounded-editorial transition-colors">${dict.cite_btn}</button>
              <button type="button" data-article-id="${art.id}" class="font-mono-editorial text-[10px] uppercase tracking-[0.12em] px-3 py-1 bg-cobalt hover:bg-azure text-white rounded-editorial transition-colors">${dict.read_study}</button>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article class="bg-white border border-hairline hover:border-cobalt rounded-editorial p-5 flex flex-col justify-between gap-4 group transition-colors">
        <div>
          <div class="thumb-frame aspect-video mb-3.5 cursor-pointer" data-article-id="${art.id}">${renderThumb(art.thumb, art.title)}</div>
          <div class="flex flex-wrap items-center justify-between gap-2 font-mono-editorial text-[9.5px] uppercase tracking-[0.14em] mb-1.5">
            <span class="text-cobalt font-semibold">${art.type} • ${art.coreWork}</span>
            <span class="text-muted">${art.date} • ${art.readTime}</span>
          </div>
          <h3 class="font-serif-editorial text-xl font-medium text-ink leading-snug group-hover:text-cobalt transition-colors cursor-pointer" data-article-id="${art.id}">
            ${art.title}
          </h3>
          <p class="mt-2 text-xs text-muted line-clamp-3 leading-relaxed">${art.excerpt}</p>
        </div>
        <div class="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="font-mono-editorial text-[10px] text-ink truncate">${art.authors}</div>
            ${theme ? `<a href="${theme.href}" class="font-mono-editorial text-[9.5px] text-cobalt hover:underline">${theme.short}</a>` : ''}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-cite-id="${art.id}" class="font-mono-editorial text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-hairline text-ink hover:border-cobalt hover:text-cobalt rounded-editorial transition-colors">${dict.cite_btn}</button>
            <button type="button" data-article-id="${art.id}" class="font-mono-editorial text-[10px] uppercase tracking-[0.12em] px-3 py-1 bg-ink group-hover:bg-cobalt text-white rounded-editorial transition-colors">${dict.read_study}</button>
          </div>
        </div>
      </article>
    `;
  }

  function formatEditionDate() {
    const now = new Date();
    const locale = state.lang === 'id' ? 'id-ID' : 'en-US';
    const formatted = now.toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const el = $('#edition-date');
    if (el) el.textContent = formatted;
  }

  function startEpigraphTicker() {
    let idx = 0;
    const el = $('#epigraph-ticker');
    if (!el) return;
    setInterval(() => {
      const list = EPIGRAPHS[state.lang];
      idx = (idx + 1) % list.length;
      el.textContent = list[idx];
    }, 6500);
  }

  function applyLanguage() {
    const dict = I18N[state.lang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const searchInput = $('#global-search');
    if (searchInput && dict.search_placeholder) {
      searchInput.placeholder = dict.search_placeholder;
    }
    const squadInput = $('#squad-search');
    if (squadInput && dict.squad_search_placeholder) {
      squadInput.placeholder = dict.squad_search_placeholder;
    }
    $('#lang-id').className = state.lang === 'id'
      ? 'px-2 py-0.5 text-[10px] tracking-[0.12em] bg-cobalt text-white font-semibold'
      : 'px-2 py-0.5 text-[10px] tracking-[0.12em] text-slate-300 hover:text-white';
    $('#lang-en').className = state.lang === 'en'
      ? 'px-2 py-0.5 text-[10px] tracking-[0.12em] bg-cobalt text-white font-semibold'
      : 'px-2 py-0.5 text-[10px] tracking-[0.12em] text-slate-300 hover:text-white';
    formatEditionDate();
    const ticker = $('#epigraph-ticker');
    if (ticker) ticker.textContent = EPIGRAPHS[state.lang][0];
    renderPage();
  }

  // --- HOME PAGE RENDERERS ---
  function renderHomePage() {
    const leadEl = $('#lead-story-container');
    if (!leadEl) return;

    const lead = ARTICLES.find((a) => a.isLead) || ARTICLES[0];
    const subLeads = ARTICLES.filter((a) => a.isSubLead).slice(0, 2);
    const dict = I18N[state.lang];

    leadEl.innerHTML = `
      <div class="group cursor-pointer" data-article-id="${lead.id}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 font-mono-editorial text-[10px] uppercase tracking-[0.16em]">
          <span class="text-cobalt font-semibold">${lead.kicker} • ${getThemeName(lead.theme)}</span>
          <span class="text-muted">${lead.date} • ${lead.readTime}</span>
        </div>
        <div class="thumb-frame aspect-video mb-4">${renderThumb(lead.thumb, lead.title)}</div>
        <h1 class="font-serif-editorial text-2xl sm:text-[2.15rem] font-medium text-ink leading-[1.16] group-hover:text-cobalt transition-colors">
          ${lead.title}
        </h1>
        <p class="mt-3 text-sm text-muted leading-[1.68]">${lead.excerpt}</p>
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline/70">
          <span class="font-mono-editorial text-[10.5px] text-ink">${lead.authors}</span>
          <button type="button" class="font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] px-3 py-1.5 bg-ink group-hover:bg-cobalt text-white rounded-editorial transition-colors">
            ${dict.read_analysis}
          </button>
        </div>
      </div>
    `;

    $('#sub-leads-container').innerHTML = subLeads.map((art) => `
      <article class="py-4 first:pt-5 last:pb-0 group cursor-pointer flex gap-4 items-start" data-article-id="${art.id}">
        <div class="thumb-frame w-[116px] h-[78px] shrink-0">${renderThumb(art.thumb, art.title)}</div>
        <div class="min-w-0 flex-1">
          <div class="font-mono-editorial text-[9.5px] uppercase tracking-[0.15em] text-cobalt font-semibold mb-1">
            ${art.kicker} • ${art.date}
          </div>
          <h3 class="font-serif-editorial text-lg font-medium text-ink leading-snug group-hover:text-cobalt transition-colors">
            ${art.title}
          </h3>
          <p class="mt-1 text-xs text-muted line-clamp-2 leading-relaxed">${art.excerpt}</p>
        </div>
      </article>
    `).join('');

    const dispatches = ARTICLES.filter((a) => a.isDispatch).slice(0, 4);
    $('#dispatches-container').innerHTML = dispatches.map((art) => `
      <article class="py-3.5 first:pt-0 last:pb-0 group cursor-pointer flex gap-3 items-start" data-article-id="${art.id}">
        <div class="thumb-frame w-[84px] h-[62px] shrink-0">${renderThumb(art.thumb, art.title)}</div>
        <div class="min-w-0 flex-1">
          <div class="font-mono-editorial text-[9px] uppercase tracking-[0.14em] text-cobalt font-semibold">
            ${getThemeObj(art.theme)?.short || art.kicker}
          </div>
          <h3 class="font-serif-editorial text-[15px] font-medium text-ink leading-snug mt-0.5 group-hover:text-cobalt transition-colors line-clamp-2">
            ${art.title}
          </h3>
          <div class="font-mono-editorial text-[9.5px] text-muted mt-1">${art.date} • ${art.readTime}</div>
        </div>
      </article>
    `).join('');

    const wps = ARTICLES.filter((a) => a.isWorkingPaper).slice(0, 4);
    $('#working-papers-container').innerHTML = wps.map((art) => `
      <article class="py-3 first:pt-0 last:pb-0 group cursor-pointer flex gap-3 items-start" data-article-id="${art.id}">
        <div class="thumb-frame w-[78px] h-[56px] shrink-0">${renderThumb(art.thumb, art.title)}</div>
        <div class="min-w-0 flex-1">
          <div class="font-mono-editorial text-[9px] uppercase tracking-[0.14em] text-cobalt font-semibold">
            ${art.wpCode} • ${art.type}
          </div>
          <h3 class="font-serif-editorial text-[14.5px] font-medium text-ink leading-snug mt-0.5 group-hover:text-cobalt transition-colors line-clamp-2">
            ${art.title}
          </h3>
        </div>
      </article>
    `).join('');

    renderMonographsBand();
    renderHomeThemesDirectory();
    renderHomeSidebar();
    renderPublicForum();
  }

  function renderMonographsBand() {
    const grid = $('#monographs-grid');
    if (!grid) return;
    let list = ARTICLES.filter((a) => a.isMonograph);
    if (state.activeWorkFilter !== 'all') {
      list = ARTICLES.filter((a) => a.coreWork === state.activeWorkFilter);
    }
    grid.innerHTML = list.slice(0, 4).map((art) => renderArticleCard(art, true)).join('');
  }

  function renderHomeThemesDirectory() {
    const grid = $('#home-themes-grid');
    if (!grid) return;
    const dict = I18N[state.lang];

    grid.innerHTML = THEMES.map((theme) => {
      const count = ARTICLES.filter((a) => a.theme === theme.id).length;
      return `
        <a href="${theme.href}" class="bg-white border border-hairline hover:border-cobalt rounded-editorial overflow-hidden flex flex-col justify-between group transition-colors">
          <div>
            <div class="thumb-frame aspect-[16/9] border-0 border-b border-hairline">${renderThumb(theme.cover, theme.name)}</div>
            <div class="p-5">
              <div class="flex items-center justify-between gap-2 font-mono-editorial text-[9.5px] uppercase tracking-[0.16em] text-cobalt font-semibold mb-1.5">
                <span>CORE THEME</span>
                <span>${count} KAJIAN</span>
              </div>
              <h3 class="font-serif-editorial text-xl font-medium text-ink leading-snug group-hover:text-cobalt transition-colors">
                ${theme.name}
              </h3>
              <p class="mt-2 text-xs text-muted leading-relaxed">${theme.desc}</p>
            </div>
          </div>
          <div class="px-5 py-3 bg-stone border-t border-hairline font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-ink group-hover:text-cobalt font-semibold flex items-center justify-between">
            <span>${dict.open_theme_page}</span>
            <span>→</span>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderHomeSidebar() {
    const citedEl = $('#most-cited-list');
    if (citedEl) {
      const topCited = [...ARTICLES].sort((a, b) => b.citations - a.citations).slice(0, 5);
      citedEl.innerHTML = topCited.map((art) => `
        <article class="py-3 first:pt-0 last:pb-0 group cursor-pointer flex gap-3 items-start" data-article-id="${art.id}">
          <div class="thumb-frame w-[76px] h-[56px] shrink-0">${renderThumb(art.thumb, art.title)}</div>
          <div class="min-w-0 flex-1">
            <div class="font-mono-editorial text-[9.5px] uppercase tracking-[0.12em] text-cobalt font-semibold">${art.type} • ${art.citations} sitasi</div>
            <h4 class="font-serif-editorial text-[14px] font-medium text-ink leading-snug mt-0.5 group-hover:text-cobalt transition-colors line-clamp-2">
              ${art.title}
            </h4>
          </div>
        </article>
      `).join('');
    }

    const cwEl = $('#sidebar-core-works');
    if (cwEl) {
      cwEl.innerHTML = CORE_WORKS.map((w, idx) => `
        <div class="py-2.5">
          <button type="button" data-accordion-btn="${w.id}" class="w-full flex items-center justify-between text-left gap-2 group">
            <span class="font-mono-editorial text-[11px] uppercase tracking-[0.12em] font-semibold text-ink group-hover:text-cobalt flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-cobalt inline-block shrink-0"></span>
              <span>${w.title}</span>
            </span>
            <span class="font-mono-editorial text-xs text-cobalt" data-accordion-icon>${idx === 0 ? '−' : '+'}</span>
          </button>
          <div data-accordion-body="${w.id}" class="${idx === 0 ? '' : 'hidden'} mt-2.5 space-y-2">
            <div class="thumb-frame aspect-[16/7]">${renderThumb(w.thumb, w.title)}</div>
            <p class="text-xs text-muted leading-relaxed">${w.desc}</p>
          </div>
        </div>
      `).join('');
    }
  }

  function renderPublicForum() {
    const grid = $('#public-forum-grid');
    if (!grid) return;
    grid.innerHTML = PUBLIC_FORUM.map((item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="bg-white border border-hairline hover:border-cobalt rounded-editorial p-4 transition-colors flex flex-col justify-between group">
        <div>
          <div class="thumb-frame aspect-video mb-3">${renderThumb(item.thumb, item.title)}</div>
          <span class="font-mono-editorial text-[9.5px] uppercase tracking-[0.15em] text-cobalt font-semibold">${item.tag}</span>
          <h3 class="font-serif-editorial text-[17px] font-medium text-ink leading-snug mt-1.5 group-hover:text-cobalt transition-colors">
            ${item.title}
          </h3>
        </div>
        <div class="mt-3 pt-2.5 border-t border-hairline font-mono-editorial text-[10px] text-muted flex items-center justify-between">
          <span class="truncate pr-2">${item.meta}</span>
          <span class="text-cobalt shrink-0">↗</span>
        </div>
      </a>
    `).join('');
  }

  // --- DEDICATED JOURNAL PAGE (jurnal.html) ---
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
      <section class="bg-ink text-white archival-texture-dark border-b-2 border-cobalt py-12">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-slate-400 mb-3">
            <a href="index.html" class="hover:text-skyaccent">Beranda</a> <span class="mx-1.5">/</span> <span class="text-skyaccent">Jurnal &amp; Brief</span>
          </div>
          <div class="w-10 h-[3px] bg-azure mb-3"></div>
          <h1 class="font-serif-editorial text-3xl sm:text-5xl font-medium text-white leading-tight">
            HUMA Quarterly, Policy Briefs &amp; Working Papers
          </h1>
          <p class="mt-3 text-sm text-slate-300 max-w-2xl leading-relaxed">
            Arsip terpadu monograf kebijakan, riset lapangan, esai kritis, dan kertas kerja yang diterbitkan oleh peneliti HUMA Institute.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-2 font-mono-editorial text-[10.5px] uppercase tracking-[0.12em]">
            ${['all', 'Research', 'Translation', 'MEL', 'Technical Assistance'].map((w) => {
              const active = state.activeWorkFilter === w;
              return `<button type="button" data-journal-work="${w}" class="px-3 py-1.5 rounded-editorial border transition-colors ${active ? 'bg-cobalt text-white border-cobalt' : 'bg-midnight text-slate-300 border-white/20 hover:border-skyaccent hover:text-white'}">${w === 'all' ? 'All Works' : w}</button>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="bg-paper py-10 sm:py-12 border-b border-hairline">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div class="flex flex-wrap items-center justify-between gap-4 pb-4 mb-7 border-b-2 border-ink">
            <div class="flex flex-wrap items-center gap-2 font-mono-editorial text-[10px] uppercase tracking-[0.12em]">
              ${['all', 'Policy Brief', 'Esai', 'Riset'].map((tp) => {
                const active = state.journalTypeFilter === tp;
                return `<button type="button" data-journal-type="${tp}" class="px-3 py-1 rounded-editorial border transition-colors ${active ? 'bg-ink text-white border-ink' : 'bg-white text-muted border-hairline hover:text-ink'}">${tp === 'all' ? 'Semua Format' : tp}</button>`;
              }).join('')}
            </div>
            <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] text-cobalt font-semibold">
              ${items.length} PUBLIKASI TERSEDIA
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${items.length ? items.map((art) => renderArticleCard(art, false)).join('') : `<p class="col-span-full py-10 text-center text-sm text-muted">Belum ada publikasi pada kombinasi filter ini.</p>`}
          </div>
        </div>
      </section>
    `;
  }

  // --- DEDICATED CATEGORY PAGE (security, politic, humangeo, gedsi, tech, education) ---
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
      <section class="bg-paper border-b border-hairline py-10 sm:py-12">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-muted mb-4">
            <a href="index.html" class="hover:text-cobalt">Beranda</a> <span class="mx-1.5">/</span> <span class="text-cobalt font-semibold">Core Theme</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b-2 border-ink">
            <div class="lg:col-span-7">
              <div class="w-10 h-[3px] bg-cobalt mb-3"></div>
              <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-cobalt font-semibold">CORE THEME</span>
              <h1 class="font-serif-editorial text-3xl sm:text-[2.75rem] font-medium text-ink leading-[1.12] mt-1">
                ${theme.name}
              </h1>
              <p class="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                ${theme.desc}
              </p>
              <div class="mt-5 flex flex-wrap items-center gap-2 font-mono-editorial text-[10px] uppercase tracking-[0.12em]">
                ${['all', 'Policy Brief', 'Esai', 'Riset'].map((tp) => {
                  const active = state.categoryTypeFilter === tp;
                  return `<button type="button" data-cat-type="${tp}" class="px-3 py-1.5 rounded-editorial border transition-colors ${active ? 'bg-ink text-white border-ink' : 'bg-white text-muted border-hairline hover:text-ink'}">${tp === 'all' ? 'Semua Format' : tp}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="lg:col-span-5">
              <div class="thumb-frame aspect-video shadow-md">${renderThumb(theme.cover, theme.name)}</div>
            </div>
          </div>

          <!-- Category Articles Grid -->
          <div class="pt-8">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-serif-editorial text-2xl font-medium text-ink">Kajian &amp; Publikasi Terkait</h2>
              <span class="font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-cobalt font-semibold">${filteredArticles.length} KAJIAN</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${filteredArticles.length ? filteredArticles.map((art) => renderArticleCard(art, false)).join('') : `<div class="col-span-full bg-stone border border-hairline p-8 text-center text-sm text-muted rounded-editorial">Belum ada publikasi untuk format ini pada tema ${theme.name}.</div>`}
            </div>
          </div>
        </div>
      </section>

      <!-- Related Researchers in this Theme -->
      <section class="bg-stone border-b border-hairline py-10 sm:py-12">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4 mb-6 border-b border-hairline">
            <div>
              <span class="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-cobalt font-semibold">OUR SQUAD</span>
              <h2 class="font-serif-editorial text-2xl font-medium text-ink mt-0.5">Peneliti di Bidang ${theme.short}</h2>
            </div>
            <a href="squad.html?theme=${theme.id}" class="font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] text-cobalt hover:text-ink font-semibold">
              Lihat Direktori Lengkap →
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${relatedMembers.map((m) => `
              <article class="bg-white border border-hairline hover:border-cobalt rounded-editorial p-4 flex items-start gap-4 group transition-colors">
                <button type="button" data-member-id="${m.id}" class="shrink-0 focus:outline-none">
                  ${renderAvatarCircle(m, 'w-16 h-16')}
                </button>
                <div class="min-w-0 flex-1">
                  <button type="button" data-member-id="${m.id}" class="text-left font-sans text-sm font-bold text-ink group-hover:text-cobalt leading-snug">
                    ${m.name}
                  </button>
                  <div class="font-mono-editorial text-[9.5px] text-cobalt font-semibold mt-0.5">${m.role}</div>
                  <p class="text-xs text-muted mt-1 line-clamp-2">${m.focus}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Cross-Navigation to Other Core Themes -->
      <section class="bg-paper border-b border-hairline py-8">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-muted mb-3">JELAJAHI TEMA LAINNYA</div>
          <div class="flex flex-wrap gap-2.5">
            ${otherThemes.map((ot) => `
              <a href="${ot.href}" class="px-3.5 py-2 bg-stone hover:bg-ink hover:text-white border border-hairline rounded-editorial text-xs font-medium text-ink transition-colors">
                ${ot.name} →
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // --- DEDICATED SQUAD PAGE (squad.html — Brookings Experts Style) ---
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
        chips.push(`<button type="button" data-remove-squad-chip="query" class="inline-flex items-center gap-2 px-3 py-1 bg-white border border-hairline hover:border-cobalt rounded-editorial text-xs text-ink"><span>Keyword: “${state.squadQuery.trim()}”</span><span class="text-muted font-bold">✕</span></button>`);
      }
      state.squadThemes.forEach((tid) => {
        chips.push(`<button type="button" data-remove-squad-chip="theme:${tid}" class="inline-flex items-center gap-2 px-3 py-1 bg-white border border-hairline hover:border-cobalt rounded-editorial text-xs text-ink"><span>${getThemeName(tid)}</span><span class="text-muted font-bold">✕</span></button>`);
      });
      state.squadWorks.forEach((wid) => {
        chips.push(`<button type="button" data-remove-squad-chip="work:${wid}" class="inline-flex items-center gap-2 px-3 py-1 bg-white border border-hairline hover:border-cobalt rounded-editorial text-xs text-ink"><span>${wid}</span><span class="text-muted font-bold">✕</span></button>`);
      });
      state.squadRoles.forEach((role) => {
        chips.push(`<button type="button" data-remove-squad-chip="role:${role}" class="inline-flex items-center gap-2 px-3 py-1 bg-white border border-hairline hover:border-cobalt rounded-editorial text-xs text-ink"><span>${role}</span><span class="text-muted font-bold">✕</span></button>`);
      });

      activeFiltersEl.innerHTML = `
        <button type="button" id="squad-clear-all" class="text-xs font-semibold text-ink hover:text-cobalt underline mr-2">
          Clear All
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
          return `<a href="#squad-letter-${letter}" class="text-cobalt hover:text-ink font-semibold hover:underline px-0.5">${letter}</a>${dot}`;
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
        <div class="border-t-2 border-ink py-10 text-center text-sm text-muted">
          Tidak ditemukan anggota yang sesuai dengan pencarian atau filter Anda.
        </div>
      `;
      return;
    }

    listEl.innerHTML = letters.map((letter) => `
      <div id="squad-letter-${letter}" class="scroll-mt-14">
        <div class="pb-4">
          <h3 class="font-sans text-2xl font-bold text-ink">${letter}</h3>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          ${groups[letter].map((m) => `
            <article class="border-t border-hairline pt-4 flex items-start gap-4 group">
              <button type="button" data-member-id="${m.id}" class="shrink-0 focus:outline-none">
                ${renderAvatarCircle(m, 'w-20 h-20')}
              </button>
              <div class="min-w-0 flex-1">
                <button type="button" data-member-id="${m.id}" class="text-left font-sans text-[16px] font-bold text-ink group-hover:text-cobalt leading-snug transition-colors">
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

  // --- GLOBAL SEARCH DRAWER ---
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

    $('#filtered-heading').textContent = `Hasil untuk “${state.searchQuery}” (${results.length})`;
    $('#filtered-results-grid').innerHTML = results.length
      ? results.map((art) => renderArticleCard(art, false)).join('')
      : `<div class="col-span-full py-8 text-center text-sm text-muted">Tidak ditemukan kajian yang sesuai dengan pencarian Anda.</div>`;

    drawer.classList.remove('hidden');
  }

  // --- MODALS ---
  function openSquadFilterModal(facet) {
    state.activeFacetModal = facet;
    if (facet === 'theme') state.tempFacetSelection = [...state.squadThemes];
    else if (facet === 'work') state.tempFacetSelection = [...state.squadWorks];
    else state.tempFacetSelection = [...state.squadRoles];

    const titles = {
      theme: 'PILIH CORE THEME',
      work: 'PILIH CORE WORK',
      role: 'PILIH ROLE'
    };
    $('#squad-filter-modal-title').textContent = titles[facet] || 'PILIH FILTER';
    $('#squad-filter-modal-search').value = '';
    renderSquadFilterModalOptions('');

    $('#squad-filter-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function renderSquadFilterModalOptions(searchText) {
    const q = searchText.trim().toLowerCase();
    let options = [];
    if (state.activeFacetModal === 'theme') {
      options = THEMES.map((t) => ({ id: t.id, label: t.name }));
    } else if (state.activeFacetModal === 'work') {
      options = CORE_WORKS.map((w) => ({ id: w.id, label: w.title }));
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
      : `<div class="p-4 text-xs text-muted text-center">Tidak ada opsi yang cocok.</div>`;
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
          <span class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-cobalt font-semibold">${m.role}</span>
          <h2 class="font-serif-editorial text-2xl sm:text-3xl font-medium text-ink mt-0.5">${m.name}</h2>
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${m.themes.map((tid) => {
              const tObj = getThemeObj(tid);
              return `<a href="${tObj ? tObj.href : '#'}" class="px-2 py-0.5 bg-stone hover:bg-cobalt hover:text-white border border-hairline rounded-editorial font-mono-editorial text-[9.5px] text-ink transition-colors">${getThemeName(tid)}</a>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="mb-5">
        <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-cobalt font-semibold mb-1.5">FOKUS RISET &amp; KONTRIBUSI</div>
        <p class="text-sm text-ink leading-relaxed">${m.focus}</p>
        <div class="mt-3 font-mono-editorial text-[10px] text-muted">
          Core Works: <span class="text-ink font-semibold">${m.coreWorks.join(' • ')}</span>
        </div>
      </div>

      <div class="pt-4 border-t border-hairline">
        <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-cobalt font-semibold mb-3">
          PUBLIKASI TERKAIT DI HUMA (${authored.length})
        </div>
        ${authored.length ? `
          <div class="divide-y divide-hairline">
            ${authored.map((art) => `
              <button type="button" data-open-art-from-member="${art.id}" class="w-full text-left py-2.5 first:pt-0 last:pb-0 flex items-start gap-3 group">
                <div class="thumb-frame w-16 h-12 shrink-0">${renderThumb(art.thumb, art.title)}</div>
                <div class="min-w-0 flex-1">
                  <div class="font-mono-editorial text-[9px] text-cobalt font-semibold">${art.type} • ${art.date}</div>
                  <div class="font-serif-editorial text-base font-medium text-ink group-hover:text-cobalt leading-snug">${art.title}</div>
                </div>
              </button>
            `).join('')}
          </div>
        ` : `<p class="text-xs text-muted italic">Riset dan kolaborasi aktif bersama tim HUMA Institute.</p>`}
      </div>
    `;

    $('#member-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openReaderModal(articleId) {
    const art = ARTICLES.find((a) => a.id === articleId);
    if (!art) return;

    $('#reader-breadcrumb').textContent = `HUMA INSTITUTE • ${getThemeName(art.theme).toUpperCase()}`;
    $('#reader-meta').textContent = `${art.kicker} • ${art.date} • ${art.readTime}`;
    $('#reader-title').textContent = art.title;
    $('#reader-authors').textContent = `Oleh: ${art.authors}  |  Practice: ${art.coreWork}`;
    $('#reader-plate').innerHTML = renderThumb(art.thumb, art.title);
    $('#reader-abstract').textContent = art.abstract;

    const bodyEl = $('#reader-body');
    bodyEl.style.fontSize = `${state.readerFontPx}px`;
    bodyEl.innerHTML = art.body.map((p) => `<p>${p}</p>`).join('');

    const year = art.date.split('/').pop() || '2026';
    const apa = `APA 7th:\n${art.authors}. (${year}). ${art.title}. HUMA Institute Public Journal. https://www.huma.institute/publication`;
    const chicago = `Chicago 17th:\n${art.authors}. "${art.title}." HUMA Institute, ${art.date}. https://www.huma.institute/publication.`;
    $('#reader-citation').textContent = `${apa}\n\n${chicago}`;
    $('#citation-copied-msg').classList.add('hidden');

    $('#reader-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openInfoModal() {
    $('#info-modal-body').innerHTML = `
      <span class="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-cobalt font-semibold">INSTITUTIONAL MANIFESTO</span>
      <h2 class="font-serif-editorial text-3xl font-medium text-ink mt-1 mb-4">About HUMA Institute</h2>
      <p class="text-sm text-ink leading-relaxed mb-4">
        Huma is an intellectual hub and interdisciplinary think tank rooted in Indonesia. We do not approach Indonesia as an object to be explained from afar. We work to build knowledge from within Indonesian realities, through perspectives, methods, and terms that remain grounded in local histories, lived experience, and social context.
      </p>
      <blockquote class="border-l-4 border-cobalt bg-stone p-4 font-serif-editorial italic text-lg text-ink mb-5">
        “Our work does not stop at producing findings. We translate, monitor, assist, and learn. Since we believe knowledge that cannot be used is not yet complete.”
      </blockquote>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${CORE_WORKS.map((w) => `
          <div class="border border-hairline bg-white p-3.5 rounded-editorial">
            <div class="thumb-frame aspect-video mb-2.5">${renderThumb(w.thumb, w.title)}</div>
            <div class="font-mono-editorial text-[10px] text-cobalt font-semibold uppercase">${w.title}</div>
            <p class="text-xs text-muted mt-1 leading-relaxed">${w.desc}</p>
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
    } else if (currentPage === 'squad') {
      renderSquadDirectory();
    } else if (THEMES.some((t) => t.id === currentPage)) {
      renderCategoryPage(currentPage);
    }
    renderFilteredDrawer();
  }

  // --- EVENT BINDINGS ---
  function bindEvents() {
    $('#lang-id')?.addEventListener('click', () => { state.lang = 'id'; applyLanguage(); });
    $('#lang-en')?.addEventListener('click', () => { state.lang = 'en'; applyLanguage(); });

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

    $('#category-menu-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      $('#category-dropdown')?.classList.toggle('hidden');
    });
    document.addEventListener('click', () => {
      $('#category-dropdown')?.classList.add('hidden');
    });

    // Home monograph pills
    $$('#monograph-filters .work-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activeWorkFilter = pill.getAttribute('data-work-filter');
        $$('#monograph-filters .work-pill').forEach((p) => {
          const active = p.getAttribute('data-work-filter') === state.activeWorkFilter;
          p.className = active
            ? 'work-pill px-3 py-1.5 rounded-editorial bg-cobalt text-white border border-cobalt transition-colors'
            : 'work-pill px-3 py-1.5 rounded-editorial bg-midnight text-slate-300 border border-white/20 hover:border-skyaccent hover:text-white transition-colors';
        });
        renderMonographsBand();
      });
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

    document.addEventListener('click', (e) => {
      // Journal page filter buttons
      const jWork = e.target.closest('[data-journal-work]');
      if (jWork) {
        state.activeWorkFilter = jWork.getAttribute('data-journal-work');
        renderJournalPage();
        return;
      }
      const jType = e.target.closest('[data-journal-type]');
      if (jType) {
        state.journalTypeFilter = jType.getAttribute('data-journal-type');
        renderJournalPage();
        return;
      }

      // Category page format filter buttons
      const catType = e.target.closest('[data-cat-type]');
      if (catType) {
        state.categoryTypeFilter = catType.getAttribute('data-cat-type');
        renderCategoryPage(currentPage);
        return;
      }

      // Squad filters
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
      const memArtBtn = e.target.closest('[data-open-art-from-member]');
      if (memArtBtn) {
        $('#member-modal').classList.add('hidden');
        openReaderModal(memArtBtn.getAttribute('data-open-art-from-member'));
        return;
      }

      const citeBtn = e.target.closest('[data-cite-id]');
      if (citeBtn) {
        e.stopPropagation();
        openReaderModal(citeBtn.getAttribute('data-cite-id'));
        return;
      }
      const artEl = e.target.closest('[data-article-id]');
      if (artEl) {
        openReaderModal(artEl.getAttribute('data-article-id'));
        return;
      }

      const accBtn = e.target.closest('[data-accordion-btn]');
      if (accBtn) {
        const id = accBtn.getAttribute('data-accordion-btn');
        const body = document.querySelector(`[data-accordion-body="${id}"]`);
        const isHidden = body.classList.contains('hidden');
        body.classList.toggle('hidden', !isHidden);
        const iconEl = accBtn.querySelector('[data-accordion-icon]');
        if (iconEl) iconEl.textContent = isHidden ? '−' : '+';
        return;
      }

      if (e.target.closest('[data-open-info]')) {
        openInfoModal();
      }
    });

    // Modals & Forms
    $('#close-reader')?.addEventListener('click', () => {
      $('#reader-modal').classList.add('hidden');
      document.body.style.overflow = '';
    });
    $('#font-inc')?.addEventListener('click', () => {
      state.readerFontPx = Math.min(22, state.readerFontPx + 1);
      $('#reader-body').style.fontSize = `${state.readerFontPx}px`;
    });
    $('#font-dec')?.addEventListener('click', () => {
      state.readerFontPx = Math.max(13, state.readerFontPx - 1);
      $('#reader-body').style.fontSize = `${state.readerFontPx}px`;
    });
    $('#copy-citation-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('#reader-citation').textContent);
        $('#citation-copied-msg').classList.remove('hidden');
      } catch {
        $('#citation-copied-msg').classList.remove('hidden');
      }
    });

    $('#open-newsletter')?.addEventListener('click', () => {
      $('#newsletter-modal').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
    $('#close-newsletter')?.addEventListener('click', () => {
      $('#newsletter-modal').classList.add('hidden');
      document.body.style.overflow = '';
    });
    $('#newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      $('#newsletter-feedback').classList.remove('hidden');
      e.target.reset();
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

  formatEditionDate();
  startEpigraphTicker();
  renderPage();
  bindEvents();
})();
