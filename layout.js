/* ==========================================================================
   HUMA Institute — Shared Multi-Page Layout Chrome (Header, Nav, Footer, Modals)
   ========================================================================== */

(() => {
  const { THEMES, NAV_PAGES } = window.HUMA_DATA;
  const currentPage = document.body.dataset.page || 'home';

  const topContainer = document.getElementById('site-chrome-top');
  const bottomContainer = document.getElementById('site-chrome-bottom');

  if (topContainer) {
    const dropdownItems = [
      { id: 'home', href: 'index.html', label: 'Beranda (Halaman Utama)' },
      { id: 'journal', href: 'jurnal.html', label: 'Jurnal & Policy Brief' },
      ...THEMES.map((t) => ({ id: t.id, href: t.href, label: t.name })),
      { id: 'squad', href: 'squad.html', label: 'Our Squad & Researchers' }
    ];

    topContainer.innerHTML = `
      <!-- 1. TOP UTILITY BAR -->
      <div class="bg-ink text-slate-300 border-b border-white/10 text-[10.5px] font-mono-editorial">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6 h-[32px] flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span id="edition-date" class="uppercase tracking-[0.14em] text-skyaccent shrink-0"></span>
            <span class="hidden sm:inline text-white/20">|</span>
            <p id="epigraph-ticker" class="hidden md:block truncate font-serif-editorial italic text-[12px] text-slate-300">
              “Knowledge Come Home — membangun pengetahuan dari dalam realitas Indonesia.”
            </p>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <nav class="hidden sm:flex items-center gap-3 uppercase tracking-[0.12em]">
              <button type="button" data-open-info="about" class="hover:text-skyaccent transition-colors">About</button>
              <a href="index.html#core-works-section" class="hover:text-skyaccent transition-colors">Core Works</a>
              <a href="squad.html" class="hover:text-skyaccent transition-colors ${currentPage === 'squad' ? 'text-skyaccent font-semibold' : ''}">Squad</a>
              <a href="#footer-contact" class="hover:text-skyaccent transition-colors">Contact</a>
            </nav>
            <div class="flex items-center border border-white/20 rounded-editorial overflow-hidden">
              <button type="button" id="lang-en" class="px-2 py-0.5 text-[10px] tracking-[0.12em] transition-colors text-slate-300 hover:text-white">EN</button>
              <button type="button" id="lang-id" class="px-2 py-0.5 text-[10px] tracking-[0.12em] transition-colors bg-cobalt text-white font-semibold">ID</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. SINGLE-ROW MASTHEAD -->
      <header class="bg-paper archival-texture border-b border-hairline">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <a href="index.html" id="brand-home" class="flex items-center gap-3.5 group">
            <div class="w-11 h-11 bg-ink border-2 border-cobalt rounded-editorial overflow-hidden shrink-0 group-hover:border-skyaccent transition-colors">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/MGFVr6PmC4ytvehI/10-Dv0blpauN6uokgmU.png"
                alt="HUMA Institute Logo"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex items-center gap-3">
              <span class="font-serif-editorial text-3xl sm:text-[2rem] font-medium tracking-[0.12em] text-ink leading-none">HUMA</span>
              <span class="hidden sm:inline-block w-[1px] h-6 bg-hairline"></span>
              <div class="hidden sm:flex flex-col">
                <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-cobalt font-semibold" data-i18n="tagline_main">Knowledge Come Home</span>
                <span class="font-mono-editorial text-[9.5px] uppercase tracking-[0.12em] text-muted" data-i18n="tagline_sub">Interdisciplinary Think Tank • Indonesia</span>
              </div>
            </div>
          </a>

          <div class="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <div class="relative flex-1 sm:w-60">
              <svg class="w-3.5 h-3.5 text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                type="search"
                id="global-search"
                placeholder="Cari kajian, topik, penulis..."
                class="w-full bg-stone border border-hairline rounded-editorial pl-8 pr-7 py-1.5 text-xs text-ink placeholder:text-muted focus:bg-white transition-colors"
              />
              <button
                type="button"
                id="clear-search"
                aria-label="Clear search"
                class="hidden absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink text-xs font-mono-editorial"
              >✕</button>
            </div>
            <button
              type="button"
              id="open-newsletter"
              class="bg-ink hover:bg-cobalt text-white font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] px-3.5 py-2 rounded-editorial transition-colors shrink-0 border border-ink"
              data-i18n="btn_newsletter"
            >
              Newsletter
            </button>
          </div>
        </div>
      </header>

      <!-- 3. STICKY MULTI-PAGE NAVIGATION BAR -->
      <nav aria-label="Navigasi Utama" class="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b-2 border-ink">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6 h-[40px] flex items-center gap-3">
          <div class="relative pr-3 border-r border-hairline shrink-0">
            <button
              type="button"
              id="category-menu-btn"
              class="h-[28px] px-2.5 bg-stone hover:bg-ink hover:text-white border border-hairline rounded-editorial font-mono-editorial text-[10.5px] uppercase tracking-[0.12em] flex items-center gap-1.5 transition-colors"
            >
              <span>☰</span>
              <span data-i18n="all_categories">Semua Kategori</span>
            </button>

            <div
              id="category-dropdown"
              class="hidden absolute left-0 top-full mt-1.5 w-72 bg-white border-2 border-ink shadow-xl rounded-editorial py-1.5 z-50"
            >
              <div class="px-3 py-1.5 border-b border-hairline font-mono-editorial text-[9.5px] uppercase tracking-[0.16em] text-cobalt font-semibold">
                Halaman &amp; Kanal Riset
              </div>
              <div class="max-h-80 overflow-y-auto divide-y divide-hairline/60">
                ${dropdownItems.map((it) => `
                  <a href="${it.href}" class="block px-3 py-2 text-xs transition-colors font-sans ${it.id === currentPage ? 'bg-stone text-cobalt font-semibold' : 'text-ink hover:bg-stone hover:text-cobalt'}">
                    ${it.label}
                  </a>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="channel-tabs" class="flex items-center gap-5 overflow-x-auto no-scrollbar h-full font-mono-editorial text-[11px] uppercase tracking-[0.12em] text-muted flex-1">
            ${NAV_PAGES.map((p) => {
              const isActive = p.id === currentPage;
              const i18nAttr = p.i18nKey ? `data-i18n="${p.i18nKey}"` : '';
              return `<a href="${p.href}" class="channel-tab ${isActive ? 'active' : ''} h-full flex items-center hover:text-ink transition-colors" ${i18nAttr}>${p.labelId}</a>`;
            }).join('')}
          </div>
        </div>
      </nav>

      <!-- 4. GLOBAL SEARCH RESULTS DRAWER -->
      <section id="filtered-channel-section" class="hidden bg-stone border-b-2 border-ink">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-7">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-hairline">
            <div>
              <span class="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-cobalt font-semibold">HASIL PENCARIAN GLOBAL</span>
              <h2 id="filtered-heading" class="font-serif-editorial text-2xl font-medium text-ink mt-0.5">Hasil Pencarian</h2>
            </div>
            <button
              type="button"
              id="reset-filters-btn"
              class="font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] px-3 py-1.5 bg-ink text-white hover:bg-cobalt rounded-editorial transition-colors"
            >
              Tutup Pencarian ✕
            </button>
          </div>
          <div id="filtered-results-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
        </div>
      </section>
    `;
  }

  if (bottomContainer) {
    bottomContainer.innerHTML = `
      <!-- INSTITUTIONAL FOOTER & COLLABORATION FORM -->
      <footer id="footer-contact" class="bg-ink text-slate-200 border-t-2 border-cobalt">
        <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div class="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-ink border border-skyaccent rounded-editorial overflow-hidden shrink-0">
                    <img
                      src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/MGFVr6PmC4ytvehI/10-Dv0blpauN6uokgmU.png"
                      alt="HUMA Institute Logo"
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div class="font-serif-editorial text-2xl tracking-[0.1em] text-white leading-none">HUMA INSTITUTE</div>
                    <div class="font-serif-editorial italic text-sm text-skyaccent mt-1">Knowledge Come Home.</div>
                  </div>
                </div>

                <p class="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Huma is an intellectual hub and interdisciplinary think tank rooted in Indonesia. We work to build knowledge from within Indonesian realities, through perspectives, methods, and terms grounded in local histories and lived experience.
                </p>

                <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl font-mono-editorial text-[11px]">
                  <div class="bg-midnight border border-white/15 rounded-editorial px-3.5 py-2.5">
                    <div class="text-[9.5px] uppercase tracking-[0.16em] text-skyaccent">ARCHIVAL EDITION</div>
                    <div class="text-white mt-0.5">ISSN 2987-412X • Yogyakarta &amp; Jakarta</div>
                  </div>
                  <div class="bg-midnight border border-white/15 rounded-editorial px-3.5 py-2.5">
                    <div class="text-[9.5px] uppercase tracking-[0.16em] text-skyaccent">SECRETARIAT</div>
                    <div class="text-white mt-0.5">secretariat@huma.institute</div>
                  </div>
                </div>
              </div>

              <div>
                <div class="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-skyaccent mb-3" data-i18n="footer_themes_label">
                  CORE THEMES — HALAMAN KATEGORI
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  ${THEMES.map((t) => `
                    <a href="${t.href}" class="px-3 py-2 bg-midnight border ${t.id === currentPage ? 'border-skyaccent text-white' : 'border-white/10 text-slate-200'} hover:border-skyaccent hover:text-white rounded-editorial transition-colors flex items-center gap-2.5">
                      <span class="w-1.5 h-1.5 bg-skyaccent inline-block shrink-0"></span>
                      <span class="truncate">${t.name}</span>
                    </a>
                  `).join('')}
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-4 pt-2 border-t border-white/10 font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                <button type="button" data-open-info="about" class="hover:text-skyaccent transition-colors">About HUMA</button>
                <span>•</span>
                <a href="squad.html" class="hover:text-skyaccent transition-colors">Our Squad</a>
                <span>•</span>
                <a href="jurnal.html" class="hover:text-skyaccent transition-colors">HUMA Quarterly</a>
              </div>
            </div>

            <div class="lg:col-span-5">
              <div class="bg-paper text-ink border border-hairline rounded-editorial p-5 sm:p-6">
                <span class="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-cobalt font-semibold">GET IN TOUCH</span>
                <h3 class="font-serif-editorial text-2xl font-medium text-ink mt-1" data-i18n="contact_title">Kontak &amp; Usulan Kolaborasi</h3>
                <p class="text-xs text-muted mt-1 mb-4">
                  Whether you have a request, a query, or want to collaborate with our researchers, reach our team below.
                </p>

                <form id="contact-form" class="space-y-3.5">
                  <div>
                    <label class="block font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Nama Lengkap / Peneliti *</label>
                    <input type="text" required placeholder="Dr. / Peneliti / Mitra" class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink" />
                  </div>
                  <div>
                    <label class="block font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Email *</label>
                    <input type="email" required placeholder="email@institusi.ac.id" class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink" />
                  </div>
                  <div>
                    <label class="block font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Topik Kolaborasi</label>
                    <select class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink">
                      <option>Kolaborasi Riset Interdisipliner</option>
                      <option>Translasi Pengetahuan &amp; Publikasi</option>
                      <option>Monitoring, Evaluation &amp; Learning (MEL)</option>
                      <option>Technical Assistance &amp; Policy Advisory</option>
                      <option>Kirim Naskah ke HUMA Quarterly</option>
                    </select>
                  </div>
                  <div>
                    <label class="block font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Pesan / Proposal Singkat *</label>
                    <textarea rows="3" required placeholder="Tuliskan maksud kolaborasi atau pertanyaan Anda..." class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink"></textarea>
                  </div>
                  <button
                    type="submit"
                    class="w-full bg-cobalt hover:bg-ink text-white font-mono-editorial text-[11px] uppercase tracking-[0.14em] py-2.5 rounded-editorial transition-colors"
                    data-i18n="contact_submit"
                  >
                    Kirim Pesan ke HUMA →
                  </button>
                  <p id="contact-feedback" class="hidden text-xs font-mono-editorial text-cobalt bg-stone border border-cobalt/30 px-3 py-2 rounded-editorial">
                    ✓ Pesan Anda telah dicatat oleh sekretariat HUMA Institute.
                  </p>
                </form>
              </div>
            </div>
          </div>

          <div class="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-editorial text-[10.5px] text-slate-400">
            <span>© 2026 HUMA Institute (huma.institute). All Rights Reserved.</span>
            <span class="uppercase tracking-[0.14em] text-skyaccent">Open Access Public Journal • Grounded in Indonesian Realities</span>
          </div>
        </div>
      </footer>

      <!-- MODAL 1: ACADEMIC READER VIEW -->
      <div id="reader-modal" class="hidden fixed inset-0 z-50 modal-backdrop overflow-y-auto">
        <div class="min-h-screen flex items-start justify-center p-0 sm:p-6">
          <div class="bg-paper w-full max-w-[820px] border-2 border-ink rounded-editorial shadow-2xl overflow-hidden my-0 sm:my-6">
            <div class="sticky top-0 z-10 bg-ink text-white px-5 py-3 flex items-center justify-between gap-3 border-b border-cobalt">
              <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-skyaccent truncate" id="reader-breadcrumb">
                HUMA INSTITUTE • PUBLIC JOURNAL
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="font-dec" class="px-2 py-1 text-xs font-mono-editorial bg-midnight border border-white/20 hover:border-skyaccent rounded-editorial">A-</button>
                <button type="button" id="font-inc" class="px-2 py-1 text-xs font-mono-editorial bg-midnight border border-white/20 hover:border-skyaccent rounded-editorial">A+</button>
                <button type="button" id="close-reader" class="px-2.5 py-1 text-xs font-mono-editorial bg-cobalt hover:bg-azure text-white rounded-editorial">Tutup ✕</button>
              </div>
            </div>
            <div class="max-w-[680px] mx-auto px-5 sm:px-8 py-8">
              <div id="reader-meta" class="font-mono-editorial text-[10.5px] uppercase tracking-[0.14em] text-cobalt font-semibold mb-2"></div>
              <h1 id="reader-title" class="font-serif-editorial text-3xl sm:text-4xl font-medium text-ink leading-tight mb-4"></h1>
              <div id="reader-authors" class="text-xs font-mono-editorial text-muted pb-5 mb-6 border-b border-hairline"></div>
              <div id="reader-plate" class="thumb-frame aspect-video mb-6"></div>
              <div class="bg-stone border-l-4 border-cobalt p-4 mb-6 rounded-editorial">
                <div class="font-mono-editorial text-[10px] uppercase tracking-[0.16em] text-cobalt font-semibold mb-1">ABSTRACT / RINGKASAN EKSEKUTIF</div>
                <p id="reader-abstract" class="text-sm text-ink leading-relaxed"></p>
              </div>
              <div id="reader-body" class="space-y-4 text-ink text-base leading-[1.82]"></div>
              <div class="mt-8 pt-6 border-t-2 border-ink">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-ink font-semibold">SITASI AKADEMIK (APA 7TH &amp; CHICAGO 17TH)</span>
                  <button type="button" id="copy-citation-btn" class="font-mono-editorial text-[10px] uppercase tracking-[0.14em] px-3 py-1 bg-ink hover:bg-cobalt text-white rounded-editorial transition-colors">
                    Salin Sitasi
                  </button>
                </div>
                <pre id="reader-citation" class="bg-stone border border-hairline p-3.5 rounded-editorial text-xs font-mono-editorial text-ink whitespace-pre-wrap leading-relaxed"></pre>
                <div id="citation-copied-msg" class="hidden mt-2 text-xs font-mono-editorial text-cobalt">✓ Sitasi berhasil disalin ke clipboard.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL 2: NEWSLETTER SIGNUP -->
      <div id="newsletter-modal" class="hidden fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
        <div class="bg-paper w-full max-w-md border-2 border-ink rounded-editorial shadow-2xl overflow-hidden">
          <div class="bg-ink text-white px-5 py-3.5 flex items-center justify-between border-b border-cobalt">
            <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-skyaccent">THE HUMA DISPATCH • FORTNIGHTLY</span>
            <button type="button" id="close-newsletter" class="text-xs font-mono-editorial text-slate-300 hover:text-white">✕</button>
          </div>
          <div class="p-6">
            <h3 class="font-serif-editorial text-2xl font-medium text-ink">Langganan Buletin Riset</h3>
            <p class="text-xs text-muted mt-1.5 leading-relaxed">
              Dapatkan ringkasan policy brief, esai terbaru, dan undangan diskusi Jumatan Bareng Huma langsung ke kotak masuk Anda setiap dua minggu.
            </p>
            <form id="newsletter-form" class="mt-4 space-y-3">
              <input type="email" required placeholder="nama@institusi.org" class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink" />
              <button type="submit" class="w-full bg-cobalt hover:bg-ink text-white font-mono-editorial text-[11px] uppercase tracking-[0.14em] py-2.5 rounded-editorial transition-colors">
                Daftar Dispatch →
              </button>
              <p id="newsletter-feedback" class="hidden text-xs font-mono-editorial text-cobalt">✓ Terima kasih! Anda terdaftar di The HUMA Dispatch.</p>
            </form>
          </div>
        </div>
      </div>

      <!-- MODAL 3: INSTITUTIONAL INFO (ABOUT & CORE WORKS) -->
      <div id="info-modal" class="hidden fixed inset-0 z-50 modal-backdrop overflow-y-auto p-4 flex items-center justify-center">
        <div class="bg-paper w-full max-w-2xl border-2 border-ink rounded-editorial shadow-2xl overflow-hidden">
          <div class="bg-ink text-white px-5 py-3.5 flex items-center justify-between border-b border-cobalt">
            <div class="flex items-center gap-3 font-mono-editorial text-[10.5px] uppercase tracking-[0.14em]">
              <button type="button" id="tab-info-about" class="text-skyaccent font-semibold">About HUMA</button>
              <span class="text-white/25">|</span>
              <a href="squad.html" class="text-slate-300 hover:text-white">Halaman Our Squad →</a>
            </div>
            <button type="button" id="close-info" class="text-xs font-mono-editorial text-slate-300 hover:text-white">✕</button>
          </div>
          <div id="info-modal-body" class="p-6 sm:p-7 max-h-[75vh] overflow-y-auto"></div>
        </div>
      </div>

      <!-- MODAL 4: SQUAD FACETED FILTER MODAL -->
      <div id="squad-filter-modal" class="hidden fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
        <div class="bg-paper w-full max-w-md border-2 border-ink rounded-editorial shadow-2xl overflow-hidden">
          <div class="bg-ink text-white px-5 py-3.5 flex items-center justify-between border-b border-cobalt">
            <span id="squad-filter-modal-title" class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-skyaccent">PILIH FILTER</span>
            <button type="button" id="close-squad-filter" class="text-xs font-mono-editorial text-slate-300 hover:text-white">✕</button>
          </div>
          <div class="p-5">
            <input
              type="search"
              id="squad-filter-modal-search"
              placeholder="Ketik untuk mencari opsi..."
              class="w-full bg-white border border-hairline rounded-editorial px-3 py-2 text-xs text-ink mb-3"
            />
            <div id="squad-filter-modal-options" class="max-h-64 overflow-y-auto divide-y divide-hairline border border-hairline bg-white rounded-editorial"></div>
            <div class="mt-4 flex items-center justify-between gap-3">
              <button type="button" id="squad-filter-clear-modal" class="font-mono-editorial text-[10.5px] uppercase tracking-[0.12em] text-muted hover:text-ink">
                Reset Pilihan
              </button>
              <button type="button" id="squad-filter-apply" class="bg-cobalt hover:bg-ink text-white font-mono-editorial text-[11px] uppercase tracking-[0.14em] px-4 py-2 rounded-editorial transition-colors">
                Tampilkan Hasil
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL 5: RESEARCHER PROFILE MODAL -->
      <div id="member-modal" class="hidden fixed inset-0 z-50 modal-backdrop overflow-y-auto flex items-center justify-center p-4">
        <div class="bg-paper w-full max-w-xl border-2 border-ink rounded-editorial shadow-2xl overflow-hidden">
          <div class="bg-ink text-white px-5 py-3.5 flex items-center justify-between border-b border-cobalt">
            <span class="font-mono-editorial text-[10.5px] uppercase tracking-[0.16em] text-skyaccent">RESEARCHER PROFILE • HUMA SQUAD</span>
            <button type="button" id="close-member-modal" class="text-xs font-mono-editorial text-slate-300 hover:text-white">✕</button>
          </div>
          <div id="member-modal-body" class="p-6 max-h-[80vh] overflow-y-auto"></div>
        </div>
      </div>
    `;
  }
})();
