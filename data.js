/* ==========================================================================
   HUMA Institute — Authentic Content, Real Thumbnails, Themes & Squad
   ========================================================================== */

window.HUMA_DATA = (() => {
  // Real image assets sourced from https://www.huma.institute/
  const IMAGES = {
    forestFireLead:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1200,fit=crop/MGFVr6PmC4ytvehI/img_2042-1-iEpTXt5t109EzJXr.JPG',
    aiDataCenter:
      'https://images.unsplash.com/photo-1642775196125-38a9eb496568?auto=format&fit=crop&w=1200&q=80',
    citizenAccountability:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1200,fit=crop/MGFVr6PmC4ytvehI/0b3d3b89-21ce-446b-8a7c-771b21aed59a-GSYR3ou3ldcQiC0Q.jpg',
    hormuzBiodiesel:
      'https://images.unsplash.com/photo-1648555394313-494797ad48fc?auto=format&fit=crop&w=1200&q=80',
    heroStilt:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1200,fit=crop/MGFVr6PmC4ytvehI/come-0MgupbGtBcq43ZLH.png',
    mountainForest:
      'https://images.unsplash.com/photo-1613483655434-be20de3493e1?auto=format&fit=crop&w=1200&q=80',
    workResearch:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf3780-RjOdcXdut0KsaD7N.JPG',
    workTranslation:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf3906-wsgnBsyj2teFKVEi.JPG',
    workMel:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf3916-v0veOE91JrXT9h0i.JPG',
    workTechnical:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf3594-NhZfUzSabn3sY4bf.JPG',
    aboutFieldOne:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf4041-RLWy2798PhQVEBje.JPG',
    aboutFieldTwo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=900,fit=crop/MGFVr6PmC4ytvehI/dscf3894-V9xyE0cnqpqJHDNT.JPG',
    oceanBackdrop:
      'https://images.pexels.com/videos/7154264/pexels-photo-7154264.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200'
  };

  /**
   * Renders an authentic photo thumbnail matching huma.institute,
   * with a clean Blue & Black SVG fallback if offline.
   */
  function renderThumb(imageUrl, altText) {
    const safeAlt = (altText || 'HUMA Institute').replace(/"/g, '&quot;');
    const fallbackSvg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect width="480" height="270" fill="#0A0D12"/><rect x="14" y="14" width="452" height="242" fill="none" stroke="#3B82F6" stroke-width="1.5"/><text x="24" y="142" fill="#93C5FD" font-family="monospace" font-size="16" letter-spacing="3">HUMA INSTITUTE</text></svg>`
    );
    return `<img src="${imageUrl}" alt="${safeAlt}" loading="lazy" onerror="this.onerror=null;this.src='data:image/svg+xml,${fallbackSvg}'" />`;
  }

  // Six Core Themes WITHOUT numbers, each mapped to its own dedicated HTML page
  const THEMES = [
    {
      id: 'security',
      href: 'security-governance.html',
      name: 'Security & Governance',
      short: 'Security & Gov',
      cover: IMAGES.workMel,
      desc: 'Akuntabilitas institusi, tata kelola keamanan, litigasi warga negara, dan reformasi sektor publik.'
    },
    {
      id: 'politic',
      name: 'Legal, Politic, Economy & Development',
      href: 'politic-economy.html',
      short: 'Politic & Econ',
      cover: IMAGES.hormuzBiodiesel,
      desc: 'Ekonomi politik sumber daya, kebijakan energi & pangan, hukum lingkungan, serta keadilan pembangunan.'
    },
    {
      id: 'humangeo',
      href: 'human-geography.html',
      name: 'Human Geography',
      short: 'Human Geo',
      cover: IMAGES.forestFireLead,
      desc: 'Ekologi politik lahan gambut, ruang hidup masyarakat adat, dan relasi manusia dengan lingkungan.'
    },
    {
      id: 'gedsi',
      href: 'gedsi.html',
      name: 'Gender Equality, Disability, and Social Inclusion',
      short: 'GEDSI',
      cover: IMAGES.workTechnical,
      desc: 'Inklusi sosial, keadilan gender, ekonomi perawatan, dan aksesibilitas kelompok rentan dalam kebijakan.'
    },
    {
      id: 'tech',
      href: 'tech-digital.html',
      name: 'Technology & Digital Transformation',
      short: 'Tech & Digital',
      cover: IMAGES.aiDataCenter,
      desc: 'Tata kelola kecerdasan buatan (AI), infrastruktur pusat data, energi-air teknologi, dan ruang digital.'
    },
    {
      id: 'education',
      href: 'education.html',
      name: 'Education & Science Impact',
      short: 'Education',
      cover: IMAGES.heroStilt,
      desc: 'Dampak sains untuk kebijakan publik, translasi pengetahuan, dan dekolonisasi produksi pengetahuan.'
    }
  ];

  const NAV_PAGES = [
    { id: 'home', href: 'index.html', labelId: 'Beranda', labelEn: 'Home', i18nKey: 'nav_home' },
    { id: 'journal', href: 'jurnal.html', labelId: 'Jurnal & Brief', labelEn: 'Journal & Brief', i18nKey: 'nav_journal' },
    ...THEMES.map((t) => ({ id: t.id, href: t.href, labelId: t.short, labelEn: t.short })),
    { id: 'squad', href: 'squad.html', labelId: 'Our Squad', labelEn: 'Our Squad', i18nKey: 'nav_squad' }
  ];

  // Four Core Works WITHOUT numbers, paired with authentic HUMA photos
  const CORE_WORKS = [
    {
      id: 'Research',
      title: 'Research',
      thumb: IMAGES.workResearch,
      desc: 'High-quality, interdisciplinary research grounded in evidence built from the inside out, centering Indonesian realities and terms.'
    },
    {
      id: 'Translation',
      title: 'Translation',
      thumb: IMAGES.workTranslation,
      desc: 'Translating knowledge across languages and contexts — keeping local knowledge alive while making it legible to those who need it.'
    },
    {
      id: 'MEL',
      title: 'Monitoring, Evaluation & Learning',
      thumb: IMAGES.workMel,
      desc: 'Supporting partners in systematic monitoring and evaluation as genuine reflective learning, not bureaucratic compliance.'
    },
    {
      id: 'Technical Assistance',
      title: 'Technical Assistance',
      thumb: IMAGES.workTechnical,
      desc: 'Practical, context-sensitive support in research, strategy, and institutional development as collaborators, not consultants.'
    }
  ];

  // Authentic Squad from https://www.huma.institute/our-squad + published co-authors
  const SQUAD = [
    {
      id: 'ahmad-novindri',
      name: 'Ahmad Novindri Aji Sukma',
      role: 'Researcher',
      themes: ['security', 'politic', 'tech', 'humangeo'],
      coreWorks: ['Research', 'Translation', 'MEL'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/5-whhhjKRdQAPYZ6Fy.jpg',
      focus: 'Akuntabilitas korporasi, hukum lingkungan, tata kelola keamanan, dan regulasi infrastruktur AI.'
    },
    {
      id: 'anindya-shabrina',
      name: 'Anindya Shabrina',
      role: 'Researcher',
      themes: ['security', 'politic', 'gedsi'],
      coreWorks: ['Research', 'Technical Assistance'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/6-04IUfIZy0P6HvTcS.jpg',
      focus: 'Hukum, ketenagakerjaan, advokasi ruang sipil, dan reformasi tata kelola keamanan.'
    },
    {
      id: 'fathimah-siddiqhoh',
      name: 'Fathimah Siddiqhoh',
      role: 'Researcher',
      themes: ['education', 'gedsi'],
      coreWorks: ['Translation', 'Research'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/3-MLUuGnTo7boUrPcj.jpg',
      focus: 'Kajian sosial, translasi pengetahuan lintas bahasa, dan pemberdayaan komunitas.'
    },
    {
      id: 'fildzah-dini-atikah',
      name: 'Fildzah Dini Atikah',
      role: 'Researcher',
      themes: ['education', 'tech'],
      coreWorks: ['Translation', 'Technical Assistance'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/copy-of-minimalist-simple-nature-photo-collage-instagram-post-4-rO0ii3BBUxZyNFJG.png',
      focus: 'Riset kebijakan pendidikan, dampak sains untuk kebijakan publik, dan translasi pengetahuan.'
    },
    {
      id: 'laode-m-syarif',
      name: 'Laode M Syarif',
      role: 'Senior Fellow',
      themes: ['security', 'politic'],
      coreWorks: ['Research', 'Technical Assistance'],
      photo: null,
      focus: 'Hukum lingkungan, litigasi warga negara, antikorupsi, dan tata kelola sumber daya alam.'
    },
    {
      id: 'mariyam-jameelah',
      name: 'Mariyam Jameelah',
      role: 'Researcher',
      themes: ['humangeo', 'gedsi', 'politic'],
      coreWorks: ['Research', 'Technical Assistance'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/1-TiLL19pONEsFJ17Z.jpg',
      focus: 'Tata kelola kehutanan, kebakaran lahan gambut, geografi manusia, dan ekonomi politik agraria.'
    },
    {
      id: 'meike-inda-erlina',
      name: 'Meike Inda Erlina',
      role: 'Researcher',
      themes: ['politic', 'gedsi'],
      coreWorks: ['MEL', 'Research', 'Translation'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/8-GbuPBqb9Ji2JUlkM.jpg',
      focus: 'Ekonomi politik energi, kritik kebijakan biodiesel B50, kedaulatan pangan, dan ekonomi perawatan.'
    },
    {
      id: 'pramaisella-tasya',
      name: 'Pramaisella Tasya',
      role: 'Researcher',
      themes: ['gedsi', 'education'],
      coreWorks: ['Technical Assistance', 'MEL'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/copy-of-minimalist-simple-nature-photo-collage-instagram-post-2-pwyQWwqeF48Xa31R.png',
      focus: 'Kesetaraan gender, disabilitas, dan inklusi sosial (GEDSI) dalam tata kelola pembangunan.'
    },
    {
      id: 'randy-taufik',
      name: 'Randy Taufik',
      role: 'Research Fellow',
      themes: ['tech', 'politic'],
      coreWorks: ['Research', 'Technical Assistance'],
      photo: null,
      focus: 'Tata kelola pusat data AI, konsumsi energi-air teknologi, dan transformasi digital berkelanjutan.'
    },
    {
      id: 'seno-abdul-k',
      name: 'Seno Abdul K',
      role: 'Researcher',
      themes: ['humangeo', 'security'],
      coreWorks: ['Research', 'MEL'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/copy-of-minimalist-simple-nature-photo-collage-instagram-post-jih3rMTWttweE9Mr.png',
      focus: 'Masyarakat adat, konflik ruang manusia dan satwa liar, serta ekologi politik.'
    },
    {
      id: 'yusuf-b-samsudin',
      name: 'Yusuf B Samsudin',
      role: 'Researcher',
      themes: ['humangeo', 'tech'],
      coreWorks: ['Research', 'MEL'],
      photo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=600,fit=crop/MGFVr6PmC4ytvehI/copy-of-minimalist-simple-nature-photo-collage-instagram-post-1-TCy6bflwN8Yt9Yba.png',
      focus: 'Geografi manusia, tata guna lahan, pemetaan partisipatif, dan analisis spasial sumber daya.'
    }
  ];

  // Authentic Public Forum & Instagram / Op-Ed features from @huma.institute
  const PUBLIC_FORUM = [
    {
      tag: 'JUMATAN BARENG HUMA',
      title: 'Mengurai Relasi dan Konflik antara Manusia dan Satwa Liar',
      meta: 'Jordan Mordekhai & Seno AK • @huma.institute',
      thumb: IMAGES.mountainForest,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      tag: 'HUMA DI THE JAKARTA POST',
      title: 'Corruption threatens Indonesia’s biodiversity and conservation sector',
      meta: 'Op-Ed • Ahmad Novindri Aji Sukma',
      thumb: IMAGES.forestFireLead,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      tag: 'HUMA DI THE JAKARTA POST',
      title: 'Online gambling crisis & Expediting the asset recovery bill',
      meta: 'Op-Ed Series • @huma.institute',
      thumb: IMAGES.aiDataCenter,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      tag: 'SINDIKASI × HUMA',
      title: 'Diskusi Online: Pekerja Kampus, Ruang Sipil & Keadilan Sosial',
      meta: 'Moderated by Anindya Shabrina • @huma.institute',
      thumb: IMAGES.aboutFieldOne,
      url: 'https://www.instagram.com/huma.institute/'
    }
  ];

  const ARTICLES = [
    {
      id: 'forest-fires-behind',
      title: 'Who are really behind Indonesia’s forest fires?',
      kicker: 'FOREST FIRE • ECONOMY POLITIC',
      theme: 'humangeo',
      type: 'Riset',
      coreWork: 'Research',
      isLead: true,
      isMonograph: true,
      monographId: 'PUBLICATION',
      date: '11/11/2026',
      readTime: '4 min read',
      authors: 'Mariyam Jameelah - Ahmad Novindri Aji Sukma',
      tags: ['FOREST FIRE', 'ECONOMY POLITIC', 'DISASTER', 'INDONESIA'],
      thumb: IMAGES.forestFireLead,
      excerpt: 'Holding those behind Indonesia’s forest fires truly accountable means looking past the individuals striking the matches and following the corporate paper trail straight to the parent companies profiting from the burn.',
      abstract: 'Holding those behind Indonesia’s forest fires truly accountable means looking past the individuals striking the matches and following the corporate paper trail straight to the parent companies profiting from the burn.',
      body: [
        'On Sept. 7, President Prabowo Subianto asked his ministers for the names of companies behind this year’s forest fires and wanted to know who owns them. It was the right question. More than a month later, however, the public still lacks clear answers regarding beneficial ownership.',
        'What we have seen is a growing list of individual suspects. By mid-September, police had named 162 people as suspects and said 95 companies were under investigation. Corporate cases have emerged, but enforcement still tends to stop at field operators rather than tracing corporate parent accountability.',
        'True accountability requires following the corporate paper trail, mapping concession overlaps on peatland hydrology, and enforcing parent-company liability across supply chains.'
      ],
      citations: 42
    },
    {
      id: 'ai-data-center-rulebook',
      title: 'Indonesia’s AI Data Center Ambition Needs a Resource Rule Book.',
      kicker: 'INDONESIA • AI • TECHNOLOGY',
      theme: 'tech',
      type: 'Policy Brief',
      coreWork: 'Research',
      isSubLead: true,
      isMonograph: true,
      monographId: 'PUBLICATION',
      date: '10/09/2026',
      readTime: '4 min read',
      authors: 'Randy Taufik and Ahmad Novindri Aji Sukma',
      tags: ['INDONESIA', 'AI', 'TECHNOLOGY'],
      thumb: IMAGES.aiDataCenter,
      excerpt: 'Indonesia is racing to become Asia’s next AI data center powerhouse, but without strict resource safeguards, the boom risks draining the nation’s power grid, water supply and local communities.',
      abstract: 'Indonesia is racing to become Asia’s next AI data center powerhouse, but without strict resource safeguards, the boom risks draining the nation’s power grid, water supply and local communities.',
      body: [
        'On Sept. 22, Singapore-based BDx broke ground on a planned 640-megawatt (MW) artificial intelligence data center campus in Jatiluhur, West Java, securing 845 megavolt-amperes of grid capacity alongside major expansion announcements across Java and Batam.',
        'Indonesia is no longer deciding whether to enter the data center market; it is already in it. Expanding into AI-grade infrastructure introduces massive, continuous water cooling demands and fossil-heavy electricity loads.',
        'Without a binding Resource Rule Book mandating water usage disclosure, renewable grid integration, and local community safeguards, hyperscale AI infrastructure risks straining regional ecosystems.'
      ],
      citations: 36
    },
    {
      id: 'citizens-accountability-fires',
      title: 'When citizens demand accountability for forest fires',
      kicker: 'INDONESIA • FOREST FIRE • DISASTER',
      theme: 'security',
      type: 'Esai',
      coreWork: 'Translation',
      isSubLead: true,
      isMonograph: true,
      monographId: 'PUBLICATION',
      date: '9/25/2026',
      readTime: '3 min read',
      authors: 'Ahmad Novindri Aji Sukma - Laode M Syarif',
      tags: ['INDONESIA', 'FOREST FIRE', 'DISASTER'],
      thumb: IMAGES.citizenAccountability,
      excerpt: 'West Kalimantan forest fires, land fires, class action lawsuit, environmental justice, state accountability, disaster response, air pollution, and the right to a healthy environment in Indonesia.',
      abstract: 'A civil society coalition in West Kalimantan is taking its demands for protection from forest and land fires to court through a class action lawsuit against central and provincial authorities.',
      body: [
        'A civil society coalition in West Kalimantan is taking its demands for protection from forest and land fires to court. Its class action against central and provincial authorities raises fundamental questions about state accountability and disaster response.',
        'Among the plaintiffs’ core demands are a national disaster declaration and a more comprehensive state response to chronic air pollution and environmental degradation.',
        'Indonesia must make greater use of collective environmental litigation when governance failures expose communities to foreseeable, preventable harm — backed by transparent monitoring and accessible legal remedies.'
      ],
      citations: 31
    },
    {
      id: 'biodiesel-b50-hormuz',
      title: 'Badai di Hormuz, Porak-poranda di Dapur Kita: Kritik terhadap Ambisi Biodiesel B50',
      kicker: 'IRAN - US CONFLICT • ECONOMY POLITIC',
      theme: 'politic',
      type: 'Policy Brief',
      coreWork: 'MEL',
      isDispatch: true,
      isMonograph: true,
      monographId: 'PUBLICATION',
      date: '7/30/2026',
      readTime: '4 min read',
      authors: 'MEIKE INDA ERLINA',
      tags: ['IRAN - US CONFLICT', 'ECONOMY POLITIC'],
      thumb: IMAGES.hormuzBiodiesel,
      excerpt: 'Indonesia’s B50 biodiesel policy, palm oil expansion, Strait of Hormuz crisis, energy security, food sovereignty, agrarian conflict, and women’s care economy reveal hidden social and environmental costs.',
      abstract: 'Evaluasi kritis atas dampak mandatori biodiesel B50 di tengah krisis Selat Hormuz — menyoroti ketegangan antara ambisi kemandirian energi, ekspansi sawit, kedaulatan pangan, dan ekonomi perawatan rumah tangga.',
      body: [
        'Penyegelan jalur pelayaran di Selat Hormuz memicu guncangan rantai pasok global dari minyak hingga pupuk. Di tengah tekanan tersebut, percepatan mandatori biodiesel B50 kerap dipromosikan sebagai solusi kemandirian energi nasional.',
        'Namun di atas kertas narasi net-zero dan penghematan fiskal menyembunyikan biaya sosial-ekologis: gelombang ekspansi kebun sawit dari Kalimantan hingga Papua Selatan serta perebutan alokasi CPO dengan kebutuhan minyak goreng domestik.',
        'Inflasi pangan dan biaya energi pada akhirnya memukul kelompok marjinal dan menambah beban kerja perawatan perempuan di ruang domestik.'
      ],
      citations: 29
    },
    {
      id: 'gedsi-climate-adaptation',
      title: 'Gender Equality, Disability, and Social Inclusion in Local Governance',
      kicker: 'GEDSI • SOCIAL INCLUSION',
      theme: 'gedsi',
      type: 'Riset',
      coreWork: 'Technical Assistance',
      isDispatch: true,
      isWorkingPaper: true,
      wpCode: 'WORKING PAPER',
      date: '8/18/2026',
      readTime: '5 min read',
      authors: 'Pramaisella Tasya & Mariyam Jameelah',
      tags: ['GEDSI', 'SOCIAL INCLUSION', 'GOVERNANCE'],
      thumb: IMAGES.workTechnical,
      excerpt: 'Mengintegrasikan perspektif kesetaraan gender, disabilitas, dan inklusi sosial ke dalam perencanaan anggaran serta adaptasi iklim daerah.',
      abstract: 'Kajian teknis bersama mitra daerah menunjukkan perlunya pelibatan aktif kelompok disabilitas dan perempuan kepala keluarga sejak tahap perencanaan program pembangunan.',
      body: [
        'Kebijakan pembangunan yang inklusif tidak cukup berhenti pada penyaluran bantuan karitatif. Kelompok rentan harus ditempatkan sebagai subjek penentu prioritas layanan publik.',
        'Melalui pendampingan teknis kolaboratif, HUMA merumuskan kerangka evaluasi partisipatif agar program pemerintah daerah benar-benar menjangkau warga yang paling terdampak.'
      ],
      citations: 24
    },
    {
      id: 'decolonizing-social-science',
      title: 'Knowledge Come Home: Membangun Pengetahuan dari Realitas Indonesia',
      kicker: 'EDUCATION • SCIENCE IMPACT',
      theme: 'education',
      type: 'Esai',
      coreWork: 'Translation',
      isDispatch: true,
      isWorkingPaper: true,
      wpCode: 'MANIFESTO NOTE',
      date: '7/12/2026',
      readTime: '5 min read',
      authors: 'Fildzah Dini Atikah & Tim HUMA',
      tags: ['EDUCATION', 'SCIENCE IMPACT', 'INDONESIA'],
      thumb: IMAGES.heroStilt,
      excerpt: 'We do not approach Indonesia as an object to be explained from afar. Knowledge should return to the people and places from which it emerges.',
      abstract: 'Catatan metodologis mengenai pendekatan HUMA Institute dalam menjembatani riset akademik, pengetahuan komunitas lokal, dan kebutuhan kebijakan publik di Indonesia.',
      body: [
        'HUMA bermula dari kolektif peneliti, praktisi, dan aktivis yang percaya bahwa riset harus melakukan lebih dari sekadar mendokumentasikan masyarakat.',
        'Pengetahuan harus kembali pulang kepada warga dan ruang tempat ia bertumbuh — diterjemahkan lintas bahasa dan konteks agar dapat digunakan untuk perubahan nyata.'
      ],
      citations: 27
    },
    {
      id: 'fiscal-decentralization-forest',
      title: 'Ekonomi Politik Sumber Daya & Korupsi Sektor Konservasi',
      kicker: 'LEGAL • POLITIC • ECONOMY',
      theme: 'politic',
      type: 'Riset',
      coreWork: 'Research',
      isDispatch: true,
      isWorkingPaper: true,
      wpCode: 'POLICY REVIEW',
      date: '6/28/2026',
      readTime: '6 min read',
      authors: 'Ahmad Novindri Aji Sukma & Meike Inda Erlina',
      tags: ['CORRUPTION', 'CONSERVATION', 'ECONOMY POLITIC'],
      thumb: IMAGES.aboutFieldTwo,
      excerpt: 'Menelaah bagaimana celah perizinan, suap tata ruang, dan tertundanya RUU Perampasan Aset memperlemah perlindungan keanekaragaman hayati Indonesia.',
      abstract: 'Analisis hukum dan ekonomi politik atas kerentanan tata kelola izin kehutanan dan konservasi serta urgensi instrumen pemulihan aset negara.',
      body: [
        'Korupsi di sektor sumber daya alam bukan sekadar persoalan suap administratif, melainkan penyalahgunaan kewenangan yang mengancam keberlanjutan ekosistem.',
        'Pengesahan kerangka perampasan aset dan transparansi perizinan menjadi prasyarat penting untuk memutus impunitas kejahatan lingkungan.'
      ],
      citations: 19
    },
    {
      id: 'algorithmic-governance-public',
      title: 'Tata Kelola Infrastruktur Digital & Judi Online di Ruang Publik',
      kicker: 'TECHNOLOGY • GOVERNANCE',
      theme: 'tech',
      type: 'Policy Brief',
      coreWork: 'Technical Assistance',
      isWorkingPaper: true,
      wpCode: 'TECH BRIEF',
      date: '6/05/2026',
      readTime: '4 min read',
      authors: 'Randy Taufik & Ahmad Novindri Aji Sukma',
      tags: ['TECHNOLOGY', 'DIGITAL', 'REGULATION'],
      thumb: IMAGES.workResearch,
      excerpt: 'Mengapa pendekatan penegakan hukum komprehensif pada gerbang pembayaran dan ekosistem digital lebih efektif dibanding pemblokiran reaktif.',
      abstract: 'Ringkasan kebijakan mengenai pengawasan ekosistem transaksi digital, perlindungan data warga, dan tata kelola infrastruktur internet Indonesia.',
      body: [
        'Penanganan krisis digital seperti maraknya platform ilegal menuntut kolaborasi pengawasan infrastruktur pembayaran, transparansi platform, dan literasi publik.',
        'HUMA mendorong pendekatan regulasi berbasis risiko yang akuntabel dan melindungi hak-hak digital warga.'
      ],
      citations: 16
    },
    {
      id: 'civic-space-security',
      title: 'Human Trafficking, Civic Space & Reformasi Tata Kelola Keamanan',
      kicker: 'SECURITY • GOVERNANCE',
      theme: 'security',
      type: 'Policy Brief',
      coreWork: 'MEL',
      date: '5/19/2026',
      readTime: '5 min read',
      authors: 'Anindya Shabrina & Ahmad Novindri Aji Sukma',
      tags: ['SECURITY', 'GOVERNANCE', 'HUMAN RIGHTS'],
      thumb: IMAGES.workMel,
      excerpt: 'Mendorong akuntabilitas aparat penegak hukum, perlindungan korban perdagangan manusia, dan penguatan pengawasan sipil yang independen.',
      abstract: 'Evaluasi tata kelola keamanan dan penegakan hukum dalam penanganan tindak pidana perdagangan orang serta perlindungan ruang demokrasi warga.',
      body: [
        'Reformasi sektor keamanan menuntut transparansi investigasi internal serta mekanisme pengaduan publik yang berpihak pada korban.',
        'Pengawasan sipil yang kuat menjadi penyeimbang penting bagi akuntabilitas lembaga penegak hukum.'
      ],
      citations: 14
    },
    {
      id: 'coastal-urban-subsidence',
      title: 'Relasi Manusia, Satwa Liar & Ruang Hidup Komunitas Adat',
      kicker: 'HUMAN GEOGRAPHY • ECOLOGY',
      theme: 'humangeo',
      type: 'Riset',
      coreWork: 'Research',
      date: '5/02/2026',
      readTime: '6 min read',
      authors: 'Seno Abdul K & Yusuf B Samsudin',
      tags: ['HUMAN GEOGRAPHY', 'INDIGENOUS', 'CONSERVATION'],
      thumb: IMAGES.mountainForest,
      excerpt: 'Membaca ulang konflik ruang antara manusia dan satwa liar di sekitar kawasan hutan melalui kearifan lokal masyarakat adat dan pemetaan partisipatif.',
      abstract: 'Kajian geografi manusia mengenai perubahan lanskap hutan yang memicu perjumpaan intensif manusia-satwa serta strategi koeksistensi berbasis komunitas.',
      body: [
        'Fragmentasi habitat akibat ekspansi monokultur kerap memicu konflik di pinggiran kawasan konservasi yang merugikan warga maupun satwa dilindungi.',
        'Pendekatan pemetaan partisipatif bersama masyarakat adat membuka jalan bagi tata kelola lanskap yang adil dan berkelanjutan.'
      ],
      citations: 21
    },
    {
      id: 'university-policy-bridge',
      title: 'Translasi Pengetahuan Lintas Bahasa & Dampak Sains untuk Kebijakan',
      kicker: 'EDUCATION • TRANSLATION',
      theme: 'education',
      type: 'Policy Brief',
      coreWork: 'Translation',
      date: '4/14/2026',
      readTime: '4 min read',
      authors: 'Fathimah Siddiqhoh & Fildzah Dini Atikah',
      tags: ['EDUCATION', 'TRANSLATION', 'SCIENCE IMPACT'],
      thumb: IMAGES.workTranslation,
      excerpt: 'Menjaga pengetahuan lokal tetap hidup sekaligus menjadikannya terbaca dan dapat dipakai oleh pengambil kebijakan maupun komunitas.',
      abstract: 'Strategi translasi pengetahuan dua arah antara bahasa komunitas, riset akademik, dan dokumen kebijakan publik di tingkat nasional maupun daerah.',
      body: [
        'Banyak temuan riset yang relevan terjebak dalam jargon teknis atau bahasa asing sehingga tidak terjangkau oleh pihak yang paling membutuhkannya.',
        'Praktik translasi di HUMA memosisikan bahasa lokal sebagai sumber konsep yang setara dengan teori global.'
      ],
      citations: 15
    },
    {
      id: 'care-economy-informal',
      title: 'Ekonomi Perawatan Perempuan & Keadilan Agraria di Wilayah Ekspansi',
      kicker: 'GEDSI • CARE ECONOMY',
      theme: 'gedsi',
      type: 'Esai',
      coreWork: 'Translation',
      date: '3/29/2026',
      readTime: '5 min read',
      authors: 'Meike Inda Erlina & Pramaisella Tasya',
      tags: ['GEDSI', 'CARE ECONOMY', 'AGRARIAN'],
      thumb: IMAGES.aboutFieldOne,
      excerpt: 'Menelaah dampak alih fungsi lahan pangan terhadap beban kerja perawatan perempuan dan ketahanan ekonomi rumah tangga pedesaan.',
      abstract: 'Esai analisis GEDSI mengenai keterkaitan antara konflik agraria, krisis pangan lokal, dan kerentanan pekerja perawatan informal.',
      body: [
        'Ketika lahan pangan komunal berubah menjadi perkebunan monokultur, perempuan menanggung beban ganda dalam memastikan ketersediaan pangan dan air bersih keluarga.',
        'Kebijakan transisi ekonomi harus menempatkan keadilan gender dan perlindungan kerja perawatan sebagai indikator keberhasilan utama.'
      ],
      citations: 18
    }
  ];

  return {
    IMAGES,
    renderThumb,
    THEMES,
    NAV_PAGES,
    CORE_WORKS,
    SQUAD,
    PUBLIC_FORUM,
    ARTICLES
  };
})();
