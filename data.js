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
      'https://images.pexels.com/videos/7154264/pexels-photo-7154264.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
    logoDark:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/MGFVr6PmC4ytvehI/10-Dv0blpauN6uokgmU.png',
    logoIce:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/MGFVr6PmC4ytvehI/9-KwmBGXMUb6smcODI.png',
    minangPoster:
      'https://images.pexels.com/videos/20540066/pesona-alam-minang-kabau-20540066.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
    squadPoster:
      'https://images.pexels.com/videos/28798092/pexels-photo-28798092.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200'
  };

  // Exact background videos sourced from https://www.huma.institute/
  const VIDEOS = {
    homePublications: 'https://videos.pexels.com/video-files/7154264/7154264-uhd_2560_1440_25fps.mp4',
    publicationHero: 'https://videos.pexels.com/video-files/20540066/20540066-uhd_3840_2160_30fps.mp4',
    squadHero: 'https://videos.pexels.com/video-files/28798092/12480274_640_360_30fps.mp4'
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

  // Six Core Themes in exact order shown on huma.institute, each mapped to its own HTML page
  const THEMES = [
    {
      id: 'humangeo',
      href: 'human-geography.html',
      name: 'Human Geography',
      nameId: 'Geografi Manusia',
      short: 'Human Geo',
      shortId: 'Geografi Manusia',
      cover: IMAGES.forestFireLead,
      desc: 'Political ecology of peatlands, Indigenous living spaces, and human-environment relations.',
      descId: 'Ekologi politik lahan gambut, ruang hidup masyarakat adat, dan relasi manusia dengan lingkungan.'
    },
    {
      id: 'politic',
      name: 'Legal, Politic, Economy & Development',
      nameId: 'Hukum, Politik, Ekonomi & Pembangunan',
      href: 'politic-economy.html',
      short: 'Politic & Econ',
      shortId: 'Politik & Ekonomi',
      cover: IMAGES.hormuzBiodiesel,
      desc: 'Political economy of natural resources, energy & food policy, environmental law, and development justice.',
      descId: 'Ekonomi politik sumber daya, kebijakan energi & pangan, hukum lingkungan, serta keadilan pembangunan.'
    },
    {
      id: 'education',
      href: 'education.html',
      name: 'Education & Science Impact',
      nameId: 'Pendidikan & Dampak Sains',
      short: 'Education',
      shortId: 'Pendidikan',
      cover: IMAGES.heroStilt,
      desc: 'Science impact on public policy, knowledge translation, and decolonizing knowledge production.',
      descId: 'Dampak sains untuk kebijakan publik, translasi pengetahuan, dan dekolonisasi produksi pengetahuan.'
    },
    {
      id: 'security',
      href: 'security-governance.html',
      name: 'Security & Governance',
      nameId: 'Keamanan & Tata Kelola',
      short: 'Security & Gov',
      shortId: 'Keamanan & Gov',
      cover: IMAGES.workMel,
      desc: 'Institutional accountability, security sector governance, citizen litigation, and public reform.',
      descId: 'Akuntabilitas institusi, tata kelola keamanan, litigasi warga negara, dan reformasi sektor publik.'
    },
    {
      id: 'gedsi',
      href: 'gedsi.html',
      name: 'Gender Equality, Disability, and Social Inclusion',
      nameId: 'Kesetaraan Gender, Disabilitas & Inklusi Sosial',
      short: 'GEDSI',
      shortId: 'GEDSI',
      cover: IMAGES.workTechnical,
      desc: 'Social inclusion, gender justice, care economy, and policy accessibility for marginalized groups.',
      descId: 'Inklusi sosial, keadilan gender, ekonomi perawatan, dan aksesibilitas kelompok rentan dalam kebijakan.'
    },
    {
      id: 'tech',
      href: 'tech-digital.html',
      name: 'Technology & Digital Transformation',
      nameId: 'Teknologi & Transformasi Digital',
      short: 'Tech & Digital',
      shortId: 'Teknologi & Digital',
      cover: IMAGES.aiDataCenter,
      desc: 'AI governance, data center infrastructure, energy-water resource policy, and civic digital spaces.',
      descId: 'Tata kelola kecerdasan buatan (AI), infrastruktur pusat data, energi-air teknologi, dan ruang digital.'
    }
  ];

  // Theme navigation items shown ONLY inside Publication / Theme / Article views
  const PUBLICATION_THEMES_NAV = [
    { id: 'journal', href: 'jurnal.html', label: 'All Publications', labelId: 'Semua Publikasi' },
    ...THEMES.map((t) => ({ id: t.id, href: t.href, label: t.short, labelId: t.shortId }))
  ];

  // Four Core Works WITHOUT numbers, paired with authentic HUMA photos
  const CORE_WORKS = [
    {
      id: 'Research',
      title: 'Research',
      titleId: 'Riset',
      thumb: IMAGES.workResearch,
      desc: 'High-quality, interdisciplinary research grounded in evidence built from the inside out, centering Indonesian realities and terms.',
      descId: 'Riset interdisipliner berkualitas tinggi berbasis bukti yang dibangun dari dalam, dengan menempatkan realitas dan terminologi Indonesia sebagai pusat kajian.'
    },
    {
      id: 'Translation',
      title: 'Translation',
      titleId: 'Translasi Pengetahuan',
      thumb: IMAGES.workTranslation,
      desc: 'Translating knowledge across languages and contexts — keeping local knowledge alive while making it legible to those who need it.',
      descId: 'Menerjemahkan pengetahuan lintas bahasa dan konteks — menjaga pengetahuan lokal tetap hidup sekaligus mudah diakses oleh pihak yang membutuhkannya.'
    },
    {
      id: 'MEL',
      title: 'Monitoring, Evaluation & Learning',
      titleId: 'Pemantauan, Evaluasi & Pembelajaran',
      thumb: IMAGES.workMel,
      desc: 'Supporting partners in systematic monitoring and evaluation as genuine reflective learning, not bureaucratic compliance.',
      descId: 'Mendampingi mitra dalam pemantauan dan evaluasi sistematis sebagai proses belajar reflektif yang bermakna, bukan sekadar kepatuhan birokratis.'
    },
    {
      id: 'Technical Assistance',
      title: 'Technical Assistance',
      titleId: 'Asistensi Teknis',
      thumb: IMAGES.workTechnical,
      desc: 'Practical, context-sensitive support in research, strategy, and institutional development as collaborators, not consultants.',
      descId: 'Dukungan praktis dan peka konteks dalam riset, strategi, serta penguatan kelembagaan sebagai kolaborator, bukan sekadar konsultan.'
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

  // Authentic 8-tile Instagram / Op-Ed / Forum grid matching huma.institute step_12_shot_6.png
  const PUBLIC_FORUM = [
    {
      kind: 'jumatan',
      tag: 'JUMATAN CONVERSATION',
      title: 'Mengurai Relasi dan Konflik Antara Manusia dan Satwa Liar',
      speakers: 'Jordan Mordekhai & Seno AK',
      meta: 'Jumat, 11 Desember 2026 • 19.00 WIB',
      thumb: IMAGES.mountainForest,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jumatan',
      tag: 'JUMATAN BARENG HUMA',
      title: 'Mengurai Relasi dan Konflik Antara Manusia dan Satwa Liar',
      speakers: 'Balai Taman Nasional Kayan Mentarang & HUMA',
      meta: 'Instagram Live • @huma.institute',
      thumb: IMAGES.aboutFieldOne,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jakpost',
      kickerId: 'Kejahatan Terorganisir & Reformasi Hukum',
      tag: 'The Jakarta Post',
      title: 'Human trafficking and illegal organ trade: A call for reform',
      meta: 'HUMA di The Jakarta Post • Ahmad Aji Sukma',
      thumb: IMAGES.workMel,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'sindikasi',
      tag: 'SINDIKASI ONLINE DISCUSSION',
      title: 'Diskusi Online: Pekerja Kampus, Ruang Sipil & Keadilan Sosial',
      speakers: 'Annisa Intan, Dian Septi, Ikhsan Raharjo • Mod: Anindya Shabrina',
      meta: 'Sabtu, 12.12.26 • Zoom Meeting',
      thumb: IMAGES.workTranslation,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jakpost',
      kickerId: 'Judi Online Makin Meresahkan, Kenapa Sulit Diberantas?',
      tag: 'The Jakarta Post',
      title: 'Online gambling crisis: A call for comprehensive measures',
      meta: 'HUMA di The Jakarta Post • Ahmad Novindri Aji Sukma',
      thumb: IMAGES.aiDataCenter,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jakpost',
      kickerId: 'Jangan Terus Menunda RUU Perampasan Aset',
      tag: 'The Jakarta Post',
      title: 'Expediting the asset recovery bill critical for Indonesia’s progress',
      meta: 'HUMA di The Jakarta Post • Ahmad Aji Sukma',
      thumb: IMAGES.citizenAccountability,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jakpost',
      kickerId: 'Korupsi Ikut Mengancam Kelestarian Alam Indonesia',
      tag: 'The Jakarta Post',
      title: 'Corruption threatens Indonesia’s biodiversity and conservation sector',
      meta: 'HUMA di The Jakarta Post • Ahmad Aji Sukma',
      thumb: IMAGES.forestFireLead,
      url: 'https://www.instagram.com/huma.institute/'
    },
    {
      kind: 'jakpost',
      kickerId: 'Lebih dari Sekedar Suap: Memahami Korupsi di Indonesia',
      tag: 'The Jakarta Post',
      title: 'Beyond bribery: Rethinking how Indonesia understands corruption',
      meta: 'HUMA di The Jakarta Post • Ahmad Novindri Aji Sukma',
      thumb: IMAGES.aboutFieldTwo,
      url: 'https://www.instagram.com/huma.institute/'
    }
  ];

  const ARTICLES = [
    {
        "id": "forest-fires-behind",
        "slug": "who-are-really-behind-indonesias-forest-fires",
        "title": "Who are really behind Indonesia’s forest fires?",
        "kicker": "FOREST FIRE • ECONOMY POLITIC",
        "theme": "humangeo",
        "type": "Riset",
        "coreWork": "Research",
        "isLead": true,
        "isMonograph": true,
        "monographId": "PUBLICATION",
        "date": "11/11/2026",
        "readTime": "4 min read",
        "authors": "Mariyam Jameelah - Ahmad Novindri Aji Sukma",
        "tags": [
            "FOREST FIRE",
            "ECONOMY POLITIC",
            "DISASTER",
            "INDONESIA"
        ],
        "thumb": IMAGES.forestFireLead,
        "excerpt": "Holding those behind Indonesia’s forest fires truly accountable means looking past the individuals striking the matches and following the corporate paper trail straight to the parent companies profiting from the burn.",
        "abstract": "Holding those behind Indonesia’s forest fires truly accountable means looking past the individuals striking the matches and following the corporate paper trail straight to the parent companies profiting from the burn.",
        "citations": 42,
        "body": [
            "On Sept. 7, President Prabowo Subianto asked his ministers for the names of companies behind this year’s forest fires and wanted to know who owns them. It was the right question. More than a month later, however, the public still does not have a complete answer.",
            "What we have seen is a growing list of individual suspects. By mid-September, police had named 162 people as suspects and said 95 companies were under investigation. Corporate cases have emerged, but enforcement still tends to focus on the entity whose name appears on the permit.",
            "A new study by the Indonesian Forum for Environment (WALHI), Who are Behind the Fires? (Siapa di Balik Api), shows why the approach may be too narrow.",
            "Between Jan. 1 and Sept. 7, WALHI identified 9,951 high-confidence hot spots across 561 oil-palm concession areas and 293 forestry concessions. Its analysis used NASA fire mapping systems (MODIS and VIIRS) and the government’s SiPongi data filtered for high-confidence detections and overlaid them against concession boundaries using GIS.",
            "A hot spot inside a concession does not prove that a company started a fire. Satellite data cannot establish criminal intent or identify who held the match. But repeated fire patterns on land under the same corporate control should be treated as an investigative lead, not dismissed as coincidence.",
            "WALHI’s more important findings concern ownership. The study traces companies with high hot spot concentrations through shareholders, directors, parent companies and beneficial owners. Many sit within larger corporate groups, sometimes through several layers of subsidiaries and cross-border ownership. WALHI argues that economic benefit, decision-making and business control may therefore lie beyond the operating company that formally holds the concession.",
            "This matters because enforcement still largely stops at the bottom of the chain. If several subsidiaries belonging to the same group repeatedly appear in areas with high hot spot concentrations, regulators should ask whether there is a common failure of governance, supervision or risk management at group level.",
            "WALHI identifies recurring affiliations involving groups including First Resources, Sinar Mas and Wilmar across different legal entities. Some of these groups have long-standing policies intended to prevent deforestation and burning. Wilmar has maintained its No Deforestation, No Peat and No Exploitation policy since 2013, while First Resources has adopted similar commitments and an Integrated Fire Management program.",
            "Policies however, should be judged by whether they work as controls. If similar risks repeatedly emerge across subsidiaries, the question is whether group-level monitoring identified them, corrective action followed and recurrence was prevented. A policy that exists only at headquarters is not the same as an effective control system.",
            "Indonesian law already provides tools to look beyond the person physically responsible for a fire. Article 116 of the Environmental Protection and Management Law allows liability to reach both a business entity and those who order or lead the relevant activity. Supreme Court Regulation No. 13/2016 also provides a basis for assessing corporate fault where adequate preventive measures were not taken.",
            "That does not mean a parent company should automatically be liable whenever a subsidiary’s concession burns. Separate corporate personality still matters, and liability requires evidence. But investigators should examine where effective control sits: who approved operational policies; who received report; who had authority to intervene; who benefited economically.",
            "Ownership opacity makes this harder. In WALHI’s review, ownership or affiliation structures could not be identified for 22 companies, while the ownership, management or beneficial owners of another 10 could not be adequately established from available information.",
            "The ownership chain also crosses borders. Among 372 companies WALHI says it reported to the President, it identified 27 associated with Malaysia-based groups and 66 with Singapore-based groups. It also found structures involving Hong Kong, India, South Korea, the British Virgin Islands and Samoa.",
            "This is precisely why beneficial ownership matters. Follow the land, and you stay in Indonesia. Follow the ownership and profits, and you often cross borders.",
            "The state itself must also be part of the accountability equation. In Merauke, WALHI identified 807 hotspots within areas associated with the national Food Energy Estate program. Of these, 674 were recorded in four clusters institutionally coordinated by the Office of Coordinating Food Minister and the Agriculture Ministry. That does not prove government responsibility for starting fires, but it shows that prevention and accountability cannot be confined to private concession holders.",
            "Indonesia does not necessarily need another law. The government could publish the companies under investigation, require repeated fire incidents to trigger group-wide concession and compliance reviews, strengthen beneficial-ownership disclosure or require serious environmental sanctions to trigger enhanced due diligence by banks and a review of further financing.",
            "Accountability should also follow corporate ownership across borders. Singapore already has an extraterritorial haze law capable of reaching overseas conduct and, in certain circumstances, entities involved in managing another company. Malaysia and Singapore should scrutinize corporate groups based in their jurisdictions where subsidiaries are linked to recurrent fires in Indonesia. ASEAN cooperation remains important, but it should complement domestic corporate accountability and cannot replace it.",
            "Is Indonesia ready for the next strong El Niño? As long as ownership and control remain opaque, enforcement risks stopping with the people holding the matches and the subsidiaries holding the permits. If President Prabowo asked who is behind the fires, the answer should follow the chain of control all the way to those who make the decisions and benefit from the land."
        ],
        "sourceNote": "This article was published in thejakartapost.com"
    },
    {
        "id": "ai-data-center-rulebook",
        "slug": "indonesias-ai-data-center-ambition-needs-a-resource-rule-book",
        "title": "Indonesia’s AI Data Center Ambition Needs a Resource Rule Book.",
        "kicker": "INDONESIA • AI • TECHNOLOGY",
        "theme": "tech",
        "type": "Policy Brief",
        "coreWork": "Research",
        "isSubLead": true,
        "isMonograph": true,
        "monographId": "PUBLICATION",
        "date": "10/09/2026",
        "readTime": "4 min read",
        "authors": "Randy Taufik and Ahmad Novindri Aji Sukma",
        "tags": [
            "INDONESIA",
            "AI",
            "TECHNOLOGY"
        ],
        "thumb": IMAGES.aiDataCenter,
        "excerpt": "Indonesia is racing to become Asia’s next AI data center powerhouse, but without strict resource safeguards, the boom risks draining the nation’s power grid, water supply and local communities.",
        "abstract": "Indonesia is racing to become Asia’s next AI data center powerhouse, but without strict resource safeguards, the boom risks draining the nation’s power grid, water supply and local communities.",
        "citations": 36,
        "body": [
            "On Sept. 22, Singapore-based BDx broke ground on a planned 640-megawatt (MW) artificial intelligence data center campus in Jatiluhur, West Java. The company reported securing 845 megavolt-amperes of grid capacity, with its initial 120 MW facility scheduled to go online in early 2027.",
            "Separately, CoreWeave announced three local facilities totaling 360 MW of contracted power. Meanwhile, the government continues to incentivize development outside Java under the 2026-2030 digital infrastructure road map led by the National Development Planning Agency (Bappenas).",
            "Indonesia is no longer deciding whether to enter the data center market; it is already in it. The real decision is whether to scale into a regional AI hub, and on whose terms. Expanding into AI-grade infrastructure introduces systemic demands that extend well beyond direct investment yields: regulatory readiness, grid decarbonization commitments, local technical capacity and the unintended side effects of a resource-heavy industry.",
            "The ambition to become an Asian digital hub is credible. Expanding domestic compute capacity lowers latency, strengthens digital sovereignty and directly underpins enterprise cloud adoption, academic research and indigenous AI development. It can also catalyze capital inflows, cultivate specialized technical labor and mature domestic supply chains.",
            "Stella Christie, the second deputy higher education minister, is right to highlight the country’s substantial renewable energy potential as an engine for sustainable economic growth. Yet theoretical capacity is not the same as clean, reliable power delivered at competitive rates to an operational site.",
            "Given prevailing geopolitical and supply chain realities, the government must look beyond headline resource potential and address operational bottlenecks.",
            "Stella recently cited projections indicating that AI data centers could scale from consuming 155 terawatt-hours (TWh) globally in 2025 to 465 TWh by 2030.",
            "The baseline context matters here: the International Energy Agency estimates that global data centers consumed roughly 485 TWh in 2025 and could near 950 TWh by 2030, driven largely by a threefold surge in AI workloads.",
            "Indonesia’s raw natural endowment is vast. The Energy and Mineral Resources Ministry estimates national renewable potential at roughly 3,687 gigawatts (GW), including 23.7 GW in geothermal resources.",
            "Yet only 2.68 GW of geothermal capacity has been developed, while renewables accounted for just 15.75 percent of the national energy mix in 2025.",
            "Coal and natural gas additions continue to outpace clean capacity additions. This balance is unlikely to shift rapidly, given that only Rp 37.5 trillion (US$2.1 billion) of the Rp 402 trillion energy security allocation in the 2026 state budget is earmarked for renewable development.",
            "Water availability poses an equally acute operational limit. Modern high-density clusters run hot and generate sustained thermal loads. Depending on the cooling architecture and local microclimate, data centers can withdraw vast amounts of freshwater, compounding the water requirements of upstream thermal power generation.",
            "The Riau Islands’ Batam, actively positioned as an alternative hub, relies almost exclusively on rain-fed surface reservoirs. A facility can easily boast high internal efficiency while still straining the carrying capacity of its host watershed.",
            "Developments in the United States offer a cautionary blueprint. A legislative review in Virginia documented degraded road infrastructure from heavy construction alongside persistent, low-frequency acoustic disturbance in surrounding neighborhoods. The review called for localized authority over water draw estimates, acoustic modeling and binding noise thresholds.",
            "In Quincy, Washington state, localized aquifer depletion forced Microsoft and municipal authorities to jointly engineer an industrial water recycling system. These externalities are manageable, but only if planning frameworks anticipate them prior to permitting.",
            "Indonesia does not lack regulation; it lacks regulatory cohesion. Government Regulation No. 71/2019 broadly obligates public electronic system operators to store and process data within national borders while private operators may deploy abroad, provided they maintain regulatory access and compliance.",
            "The Personal Data Protection (PDP) Law governs cross-border processing, but territorial jurisdiction over physical server racks does not automatically yield data sovereignty. Indonesia could benefit from examining approaches in the Middle East, where markets like Saudi Arabia strictly enforce data localization for critical infrastructure and key sectors.",
            "Environmental permitting is anchored by Government Regulation No. 22/2021 and Environment Minister Regulation No. 4/2021. The latter lists data processing and hosting facilities, expressly acknowledging risks such as social friction, air emissions and water depletion.",
            "However, baseline thresholds remain generic and multi-sectoral rather than scaled to compute density, peak water consumption or cumulative grid strain. Furthermore, while Government Regulation No. 33/2023 mandates energy management plans for large industrial consumers, it does not function as an integrated national siting policy.",
            "Four regulatory safeguards should precede further large-scale capacity approvals.",
            "First, Bappenas, the Energy Ministry and state electricity firm PLN should jointly publish regional power and water capacity baselines before approving hyperscale loads. Permitting must require dedicated clean power additions, grid and storage reinforcement and structural protections ensuring that network expansion costs are not passed to retail consumers.",
            "Second, the Environment Ministry should establish data center compliance metrics keyed to MW thresholds, cooling architectures and watershed stress levels. The Environmental Impact Analysis (Amdal) must evaluate cumulative freshwater withdrawal, backup diesel generator emissions, noise profiles, transit loads, electronic waste disposal and climate vulnerabilities alongside structured community consultations.",
            "Third, the Communications and Digital Ministry and the Investment Ministry should require audited, periodic disclosures for power usage effectiveness (PUE), water usage effectiveness (WUE) and carbon intensity. Fiscal and tax incentives must be strictly tied to independently verified operational efficiencies and new renewable additions rather than broad corporate sustainability pledges.",
            "Regional peers provide clear precedent: Malaysia binds incentives to strict PUE/WUE thresholds, while Singapore enforces a dedicated green data center road map.",
            "Fourth, project concessions should stipulate measurable community and economic returns, including local workforce training quotas, technology transfer milestones, priority access for domestic component suppliers, transparent water allocations, structured grievance mechanisms and enforceable site remediation guarantees.",
            "Indonesia has the geographic positioning, market scale and natural resource base to establish itself as a premier AI infrastructure hub. However, its archipelagic land and power systems are not unallocated reserves awaiting foreign capital: They are shared resources on which domestic agriculture, households and industries rely daily.",
            "The strategic imperative is not to halt data center development but to govern its resource footprint, before the capital race locks in standards that prove politically and ecologically impossible to unwind."
        ],
        "bios": [
            "Randy Taufik is a legal counsel and Oxford alumnus specializing in corporate and tech law.",
            "Ahmad Novindri Aji Sukma is a PhD researcher at the University of Cambridge specializing in criminology."
        ],
        "sourceNote": "This article was published in thejakartapost.com."
    },
    {
        "id": "citizens-accountability-fires",
        "slug": "when-citizens-demand-accountability-for-forest-fires",
        "title": "When citizens demand accountability for forest fires",
        "kicker": "INDONESIA • FOREST FIRE • DISASTER",
        "theme": "security",
        "type": "Esai",
        "coreWork": "Translation",
        "isSubLead": true,
        "isMonograph": true,
        "monographId": "PUBLICATION",
        "date": "9/25/2026",
        "readTime": "3 min read",
        "authors": "Ahmad Novindri Aji Sukma - Laode M Syarif",
        "tags": [
            "INDONESIA",
            "FOREST FIRE",
            "DISASTER"
        ],
        "thumb": IMAGES.citizenAccountability,
        "excerpt": "West Kalimantan forest fires, land fires, class action lawsuit, environmental justice, state accountability, disaster response, air pollution, and the right to a healthy environment in Indonesia.",
        "abstract": "West Kalimantan forest fires, land fires, class action lawsuit, environmental justice, state accountability, disaster response, air pollution, climate litigation, and the right to a healthy environment in Indonesia.",
        "citations": 31,
        "body": [
            "A civil society coalition in West Kalimantan is taking its demands for protection from forest and land fires to court. Its class action against central and provincial authorities faces its first hearing at the Pontianak District Court on Oct. 7.",
            "Among the plaintiffs' core demands are a national disaster declaration and a more comprehensive state response. While the allegations remain to be tested, the lawsuit raises a fundamental question that extends well beyond the province: How can citizens enforce the state’s legal duty to protect them from environmental harm?",
            "Indonesia must make greater use of collective environmental litigation when governance failures expose communities to foreseeable, preventable harm. Realizing this potential requires affordable access to justice, well-substantiated legal claims and enforceable court orders that yield measurable remedies for affected populations and ecosystems alike.",
            "The landmark Jakarta air pollution case provides an instructive precedent. In September 2021, the Central Jakarta District Court ruled that the President, three cabinet ministers and the Jakarta governor had committed unlawful acts by failing to control air pollution. The court issued orders addressing statutory duties, air quality standards, environmental monitoring and emissions management.",
            "That victory survived appeal in 2022 and in November 2023, the Supreme Court rejected the state’s cassation petitions, leaving the judgment intact. Citizens demonstrated that systemic failures in environmental governance could withstand judicial scrutiny, even when the defendants occupied the highest offices in the country.",
            "A procedural distinction matters here. Jakarta’s lawsuit was a citizen lawsuit (actio popularis), whereas the West Kalimantan action is a class action. Class actions permit representatives to pursue claims on behalf of a defined group sharing common grievances, while citizen lawsuits seek to compel the enforcement of public duties in the broader public interest. Indonesia’s environmental legal framework, specifically Articles 65 and 91 of Environment Law No. 32/2009, recognizes both avenues, each subject to distinct procedural thresholds.",
            "Following the 2021 Jakarta ruling, observers noted that the precedent would catalyze further environmental claims. Amid a global rise in climate litigation, the West Kalimantan lawsuit tests that trajectory. Collective proceedings allow communities to pool resources and challenge institutional failures that individual claimants could rarely confront alone.",
            "Accountability, however, requires precision. An outbreak of fire does not automatically establish state liability. Claimants must identify specific statutory duties and demonstrate how unlawful acts or omissions directly caused or compounded the harm. Meteorological conditions, corporate conduct and institutional mandates all demand rigorous, science-based evidentiary scrutiny.",
            "At the same time, dismissing fires as merely seasonal cannot resolve the question of liability. Where environmental hazards are recurrent and foreseeable, legal scrutiny must extend to prevention, spatial planning oversight, regulatory enforcement and disaster preparedness. Corporate culpability and state responsibility are not mutually exclusive; pursuing the former does not absolve the latter.",
            "Nor should the debate in West Kalimantan hinge solely on securing a national disaster designation. While central to the plaintiffs' demands, the National Disaster Management Authority (BNPB) maintains that central intervention depends on whether regional authorities have exercised their statutory powers effectively to protect vulnerable populations.",
            "Recent state measures must also be factored in. On Sept. 18, the West Kalimantan governor announced Rp 60 billion (US$3.37 million) in combined provincial and central funding for fire response efforts. Yet public spending announcements require independent scrutiny of execution: whether resources arrive promptly, reach the most exposed communities and mitigate actual harm. Allocating budgets and delivering effective protection are distinct benchmarks of accountability.",
            "Jakarta also illustrates the challenges that follow a courtroom victory. The IBUKOTA coalition reported that the 2021 judgment has yet to be fully enforced. This highlights a persistent vulnerability in public-interest litigation: communities may secure formal recognition of state failure while continuing to suffer the conditions that compelled them to sue.",
            "Future litigation must therefore focus as sharply on remedies as on liability. Within the court's jurisdiction, claimants should seek specific, measurable obligations. Naming responsible implementing agencies, imposing strict compliance schedules and mandating transparent progress reports would prevent broad judicial declarations from dissipating into bureaucratic correspondence.",
            "Equal priority must be given to evidentiary access. Communities require sustained legal aid and reliable public data on air quality, fire hotspots, epidemiological impacts and institutional spending. Academic institutions, civil society organizations and independent scientific experts play a vital role in building robust evidentiary records, ensuring that access to environmental justice does not depend on a community's ability to finance protracted litigation.",
            "Courts cannot manage every ecological crisis. Their function is to assess legal liability, weigh evidence and grant appropriate relief when claims are established. The ongoing duty to prevent disasters and execute judicial mandates remains with elected officials and administrative agencies.",
            "As the proceedings in Pontianak commence, their implications reach across Indonesia. The plaintiffs are testing whether environmental safety is an enforceable public right. Their case warrants close attention not only from regions confronting the same transboundary hazards, but also from the legal, scientific and civic communities tasked with ensuring that judicial victories translate into actual protection on the ground. We will see."
        ],
        "bios": [
            "Ahmad Novindri Aji Sukma is a PhD researcher at the University of Cambridge, specializing in Green Criminology.",
            "Laode M Syarif, a former Corruption Eradication Commission deputy chief, is an International Environmental Law lecturer at Hasanuddin University."
        ],
        "sourceNote": "This article was published in thejakartapost.com with the title \"When citizens demand accountability for forest fires\"."
    },
    {
        "id": "biodiesel-b50-hormuz",
        "slug": "badai-di-hormuz-porak-poranda-di-dapur-kita-kritik-terhadap-ambisi-biodiesel-b50",
        "title": "Badai di Hormuz, Porak-poranda di Dapur Kita: Kritik terhadap Ambisi Biodiesel B50",
        "kicker": "IRAN - US CONFLICT • ECONOMY POLITIC",
        "theme": "politic",
        "type": "Policy Brief",
        "coreWork": "MEL",
        "isDispatch": true,
        "isMonograph": true,
        "monographId": "PUBLICATION",
        "date": "7/30/2026",
        "readTime": "4 min read",
        "authors": "MEIKE INDA ERLINA",
        "tags": [
            "IRAN - US CONFLICT",
            "ECONOMY POLITIC"
        ],
        "thumb": IMAGES.hormuzBiodiesel,
        "excerpt": "Indonesia’s B50 biodiesel policy, palm oil expansion, Strait of Hormuz crisis, energy security, food sovereignty, agrarian conflict, and women’s care economy reveal hidden social and environmental costs.",
        "abstract": "Indonesia’s B50 biodiesel policy, palm oil expansion, Strait of Hormuz crisis, energy security, food sovereignty, agrarian conflict, and women’s care economy reveal the hidden social and environmental costs of Indonesia’s push for energy independence.",
        "citations": 29,
        "body": [
            "Penyegelan jalur pelayaran di Selat Hormuz oleh Iran sebagai respon rangkaian serangan udara aliansi Amerika-Israel yang mengguncang Teheran beberapa waktu lalu bukan sekadar masalah domestik bagi mereka. Pengaruhnya menjalar layaknya gelombang kejut yang menghantam seluruh belahan dunia, termasuk Indonesia. Menteri ESDM Bahlil Lahadalia melaporkan bahwa saat ini cadangan minyak nasional berada di ambang krisis yang berisiko jangka panjang. Persediaan minyak kita bahkan tak cukup hingga satu bulan lagi. Bagi saya, peristiwa di Barat Daya dunia tersebut adalah pengingat keras akan kerentanan sistemik yang dialami bangsa ini beberapa dekade terakhir. Miris rasanya ketika melihat catatan Worldometer pada 2024, bahwa konsumsi rakyat mencapai 1,6 juta barel per hari, sementara produksi domestik kita tak sampai separuhnya. Data statistik tersebut bukan sekedar deretan angka mati, melainkan fakta pahit bahwa hampir 25% crude oil kita diimpor melalui jalur Hormuz membuktikan ketergantungan kita pada sirkuit global yang fosilistik telah menyandera kedaulatan nasional.",
            "Dampak blokade ini bahkan menjalar ke rantai pasok non-minyak, mulai dari pupuk hingga komponen transisi energi seperti sulfur dan nikel–yang memicu inflasi domestik dan memukul kelompok marjinal. Ironisnya, di tengah kekacauan ini, Pemerintah justru merespon dengan cara yang fenomenal sekaligus kontroversial. Momen krisis ini seolah menjadi \"jalan tol\" untuk mempercepat implementasi biodiesel B50 ke Juli 2026. Alih-alih menjadi solusi kedaulatan, percepatan biodiesel B50 ini tampak seperti jalan pintas yang reaktif dan gegabah. Ini adalah logika khas pemerintah dalam merespon krisis yang mengakar: menjawab masalah dengan segudang masalah baru melalui aksi \"sawitisasi\" besar-besaran yang sudah berlangsung jauh sebelum krisis energi ini memuncak.",
            "Kebijakan tersebut bukanlah proyek semalam tetapi telah dirancang sejak 2025. Di atas kertas, narasinya memang mulia–mengurangi beban fiskal dan mengejar net-zero emissions. Kita tak boleh lengah apalagi tertipu oleh label “Kemandirian Energi” semacam ini. Pertanyaan krusialnya tetap sama: Dari mana 18,8 juta ton CPO tambahan itu berasal kalau bukan tanpa memperluas luka di atas lahan rakyat? Proyek yang seolah mulia ini kenyataannya hanyalah legitimasi bagi perampasan tanah (enclosure) secara masif. Begini lah cara bekerjanya akumulasi primitif, Kemandirian energi nasional hari ini nyatanya berjalan di atas pemusnahan kemandirian pangan lokal. Tidak ada ruang bagi cara damai, ekspansi lahan sawit untuk memenuhi target volume biodiesel 20,5 juta kiloliter ini didapatkan melalui penaklukan dan melibatkan instrumen keamanan negara terhadap petani dan komunitas masyarakat adat.",
            "Gelombang ekspansi mulai menyasar Papua Selatan hingga restrukturisasi food estate yang terbengkalai di Kalimantan Tengah dan Barat untuk dikonversi menjadi kebun sawit. Di saat yang sama, dukungan peremajaan sawit (replanting) justru dikonsentrasikan ke korporasi perkebunan negara (PTPN IV PalmCo) di wilayah strategis seperti Riau dan Sumatera Utara. Alih-alih murni untuk kesejahteraan petani, dukungan ini tampaknya merupakan “jebakan” sistematis yang menyandera para petani agar secara sukarela masuk dalam rantai pasok industri biodiesel yang kaku. Saat ini swasta mendominasi 53% lahan sawit nasional, dan berambisi menambah lahan seluas 600.000 hektar hingga 2029– ekspansi ini hanya akan memperpanjang daftar letusan konflik agraria seperti yang dicatat Konsorsium Agraria, luasan konfliknya menelan hampir 915.000 hektar lahan atau setara 14 kali luas provinsi DKI Jakarta.",
            "Memisahkan petani dari alat produksinya adalah cara purba kapitalisme untuk menciptakan ketergantungan. Mereka yang dulu memiliki tanah, kini terpaksa bekerja sebagai buruh di atas tanahnya sendiri untuk menopang pemenuhan tangki bensin kendaraan ataupun industri di perkotaan demi menyambung hidup– sebuah rangkaian proses reproduksi tenaga kerja demi akumulasi modal.",
            "Kebijakan B50 sebagai solusi atas persoalan geopolitik ini seolah memaksa kita untuk memilih hanya satu kepentingan dengan mengorbankan yang lainnya. Kita terjebak pada narasi tunggal kemandirian energi dan mengabaikan fakta mendasar bahwa kemandirian pangan adalah bagian tak terpisahkan dari kedaulatan itu sendiri. Mengapa demikian? Dalam logika ekonomi arus utama yang sangat maskulin (economic man), \"mulut mesin” diesel dianggap lebih mendesak untuk diberi makan daripada \"mulut rakyat” yang perutnya lapar.",
            "Berkaca dari kritik Katrine Marcal, Pemerintah terjebak menjadikan keamanan nasional sebagai prioritas yang gagah, namun secara sistemis mengabaikan ekonomi rumah tangga demi menyelamatkan angka makro. Menyuntik dana besar untuk mensubsidi mesin industri (logika produktif) dianggap lebih penting daripada memperkuat fondasi ekonomi perawatan (care economy) di baliknya. Lalu, mengapa harus sawit? Jawabannya sederhana; karena industri ini sudah mengakar lama di Indonesia, paling mudah dikomersialisasi secara masif, dan memiliki skala besar yang menguntungkan industri. Pemerintah sedang melakukan riding the wave; memanfaatkan momentum krisis global untuk memperluas skala industri sawit sembari secara parasit menyedot daya tahan ekonomi rumah tangga yang tidak pernah dihitung dalam PDB.",
            "Efek domino dari ambisi bahan bakar alternatif ini akan mendorong kenaikan harga bahan pokok, termasuk minyak goreng yang selama ini bergantung pada CPO. Kelak akan muncul narasi yang melegitimasi ekspansi sawit masif untuk memastikan stok minyak goreng terjangkau dengan memperbanyak kuota produksi. Di sini, masyarakat miskin lah yang menerima dampak terbesar dari inflasi pangan sementara triliunan rupiah dialokasikan untuk menjaga keberlangsungan industri biodiesel.",
            "Ketimpangan ini terang-terangan membajak kedaulatan pangan perempuan karena penguasaan lahan dialihkan untuk menopang industri besar. Negara melegitimasi “eksploitasi” dalam kerja-kerja perawatan (care work): memasak dan mengurus keluarga, sebagai sumber daya \"gratis\" yang dianggap punya daya tahan tak terbatas. Saat harga pangan melambung, perempuan dipaksa bekerja lebih keras memutar otak agar anggaran belanja tetap cukup, atau menciptakan metode bertahan hidup yang melelahkan demi memastikan nutrisi keluarga terpenuhi. Ini merupakan bentuk pengalihan beban krisis dan tanggung jawab Negara ke “tubuh perempuan” yang berujung pada penurunan kualitas hidup dan kesejahteraan mereka.",
            "Kita semestinya melihat krisis ini sebagai peluang dekolonisasi–sebuah titik balik untuk menghentikan ketergantungan pasar (self-sufficiency) dengan kembali ke produksi kebutuhan dasar secara mandiri maupun kolektif. Negara harus menciptakan dan mendorong model ekonomi di mana rakyat menjadi produsen yang berdaya. Kita memiliki kekayaan diversitas tanaman; dahulu nenek moyang kita berdaulat secara domestik dengan memproduksi sendiri bahan bakar dan pangannya, misal dengan memproduksi minyak goreng dari kelapa, jagung, hingga kemiri. Namun kemandirian itu diputus secara paksa, akhirnya rumah tangga bergantung pada sawit pabrikan karena industri ini lebih mudah dipajaki dan dihitung sebagai pertumbuhan ekonomi arus utama. Pengetahuan lokal kita kemudian sengaja dilenyapkan agar Negara bisa mengatur masalah dan solusinya sendiri sesuai kepentingan industri besar.",
            "Diversitas tanaman ini harus dihidupkan kembali untuk memecah monopoli korporasi sawit. Dengan memproduksi pangan lokal dan minyak secara mandiri, kita bisa mengalihkan triliunan rupiah subsidi energi yang salah sasaran langsung ke tangan petani dan rumah tangga warga. Pemerintah seharusnya tidak hanya mensubsidi komoditas, tetapi mensubsidi ketahanan komunitas dan menghargai kerja-kerja perawatan yang selama ini dilakukan perempuan.",
            "Sudah saatnya pemerintah mengaktifkan ekonomi kerakyatan berbasis komunitas melalui kebijakan yang inklusif dan mendukung rantai pasok pangan serta energi desentralistik. Kita tidak akan mati di lumbung sendiri apabila sistem dan pengurus negara tidak rakus dan abai. Kedaulatan sejati tidak ditemukan di dalam tangki bensin yang penuh dengan minyak sawit hasil penggusuran, melainkan di atas meja makan rakyat yang tetap terisi– dimana tanah, pengetahuan serta martabat setiap keluarga dijamin dan tetap terlindungi."
        ]
    },
    {
        "id": "gedsi-climate-adaptation",
        "slug": "gedsi-in-local-governance-and-climate-adaptation",
        "title": "Gender Equality, Disability, and Social Inclusion in Local Governance",
        "kicker": "GEDSI • SOCIAL INCLUSION",
        "theme": "gedsi",
        "type": "Riset",
        "coreWork": "Technical Assistance",
        "isDispatch": true,
        "isWorkingPaper": true,
        "wpCode": "WORKING PAPER",
        "date": "8/18/2026",
        "readTime": "5 min read",
        "authors": "Pramaisella Tasya & Mariyam Jameelah",
        "tags": [
            "GEDSI",
            "SOCIAL INCLUSION",
            "GOVERNANCE"
        ],
        "thumb": IMAGES.workTechnical,
        "excerpt": "Mengintegrasikan perspektif kesetaraan gender, disabilitas, dan inklusi sosial ke dalam perencanaan anggaran serta adaptasi iklim daerah.",
        "abstract": "Kajian teknis bersama mitra daerah menunjukkan perlunya pelibatan aktif kelompok disabilitas dan perempuan kepala keluarga sejak tahap perencanaan program pembangunan.",
        "body": [
            "Kebijakan pembangunan yang inklusif tidak cukup berhenti pada penyaluran bantuan karitatif pasca-bencana atau program bantuan sosial insidental. Ketika krisis iklim maupun guncangan ekonomi melanda wilayah pesisir dan pedesaan, kelompok rentan justru menghadapi hambatan struktural berlapis untuk mengakses layanan dasar dan mekanisme pemulihan.",
            "Melalui kerja lapangan dan pendampingan teknis bersama pemerintah daerah serta organisasi penyandang disabilitas di tingkat tapak, HUMA Institute menemukan bahwa dokumen rencana aksi adaptasi iklim masih kerap disusun menggunakan pendekatan teknokratik yang seragam. Data terpilah menurut gender, usia, dan ragam disabilitas jarang digunakan dalam memetakan titik evakuasi maupun distribusi sumber daya darurat.",
            {
                "heading": "Dari Objek Bantuan Menuju Subjek Perencanaan"
            },
            "Pergeseran paradigma menuntut penempatan perempuan kepala keluarga, lansia, serta penyandang disabilitas sebagai perencana aktif sejak tahap musyawarah desa hingga penyusunan anggaran daerah (APBD). Tanpa partisipasi bermakna, infrastruktur publik seperti selter bencana, sistem peringatan dini, hingga layanan kesehatan reproduksi kerap tidak aksesibel.",
            "Dalam konteks ekonomi rumah tangga, beban kerja perawatan tidak berbayar meningkat tajam ketika sumber air bersih tercemar atau lahan pangan terganggu. Oleh karena itu, indikator keberhasilan adaptasi iklim daerah harus mengukur pengurangan beban waktu dan biaya yang ditanggung kelompok rentan.",
            {
                "heading": "Rekomendasi Implementasi Teknis"
            },
            "Pertama, pemerintah daerah perlu mewajibkan audit aksesibilitas dan analisis responsif GEDSI pada setiap program strategis lintas dinas. Kedua, alokasi anggaran darurat dan program jaring pengaman sosial perlu melibatkan organisasi masyarakat sipil lokal dalam verifikasi data secara berkala agar tidak ada warga yang tertinggal.",
            "Melalui pendampingan kolaboratif, kerangka Monitoring, Evaluation & Learning (MEL) yang berperspektif GEDSI dapat menjadi instrumen pembelajaran nyata bagi birokrasi daerah, bukan sekadar daftar periksa kepatuhan administratif."
        ],
        "bios": [
            "Pramaisella Tasya adalah peneliti HUMA Institute dengan fokus pada kesetaraan gender, disabilitas, dan inklusi sosial (GEDSI).",
            "Mariyam Jameelah adalah peneliti HUMA Institute yang mengkaji tata kelola kehutanan, geografi manusia, dan keadilan sosial."
        ],
        "citations": 24
    },
    {
        "id": "decolonizing-social-science",
        "slug": "knowledge-come-home-membangun-pengetahuan-dari-realitas-indonesia",
        "title": "Knowledge Come Home: Membangun Pengetahuan dari Realitas Indonesia",
        "kicker": "EDUCATION • SCIENCE IMPACT",
        "theme": "education",
        "type": "Esai",
        "coreWork": "Translation",
        "isDispatch": true,
        "isWorkingPaper": true,
        "wpCode": "MANIFESTO NOTE",
        "date": "7/12/2026",
        "readTime": "5 min read",
        "authors": "Fildzah Dini Atikah & Tim HUMA",
        "tags": [
            "EDUCATION",
            "SCIENCE IMPACT",
            "INDONESIA"
        ],
        "thumb": IMAGES.heroStilt,
        "excerpt": "We do not approach Indonesia as an object to be explained from afar. Knowledge should return to the people and places from which it emerges.",
        "abstract": "Catatan metodologis mengenai pendekatan HUMA Institute dalam menjembatani riset akademik, pengetahuan komunitas lokal, dan kebutuhan kebijakan publik di Indonesia.",
        "body": [
            "HUMA bermula dari sebuah kegelisahan kolektif para peneliti, praktisi kebijakan, dan pekerja pengetahuan: terlalu banyak riset mengenai Indonesia ditulis dan diperdebatkan menggunakan kategori konseptual yang jauh dari realitas hidup warga yang diteliti.",
            "Ketika Indonesia sekadar diperlakukan sebagai lokasi pengumpulan data mentah bagi kerangka teori yang dirumuskan dari jauh, rekomendasi kebijakan yang lahir sering kali terasa asing, sulit diterapkan, atau bahkan bertentangan dengan dinamika sosial setempat.",
            {
                "heading": "Mengembalikan Pengetahuan ke Rumahnya"
            },
            "Semboyan “Knowledge Come Home” bukan merupakan ajakan untuk menutup diri dari percakapan ilmiah global. Sebaliknya, ia adalah komitmen epistemik untuk membangun pengetahuan dari dalam realitas Indonesia—berangkat dari sejarah lokal, istilah komunitas, dan pengalaman sehari-hari warga.",
            "Pekerjaan kami tidak berhenti pada penerbitan laporan penelitian. Kami menerjemahkan pengetahuan lintas bahasa dan konteks agar pengetahuan lokal tetap hidup sekaligus terbaca oleh pengambil kebijakan, akademisi, dan masyarakat luas.",
            {
                "heading": "Pengetahuan yang Dapat Digunakan"
            },
            "Pengetahuan yang tidak dapat digunakan belumlah lengkap. Melalui kolaborasi riset, translasi, pemantauan reflektif (MEL), serta pendampingan teknis, HUMA berupaya memastikan setiap temuan kembali menjadi alat bantu bagi komunitas untuk memahami situasi mereka dan mendorong perubahan yang bermakna."
        ],
        "bios": [
            "Fildzah Dini Atikah adalah peneliti HUMA Institute yang berfokus pada kebijakan pendidikan, translasi pengetahuan, dan dampak sains."
        ],
        "citations": 27
    },
    {
        "id": "fiscal-decentralization-forest",
        "slug": "ekonomi-politik-sumber-daya-dan-korupsi-sektor-konservasi",
        "title": "Ekonomi Politik Sumber Daya & Korupsi Sektor Konservasi",
        "kicker": "LEGAL • POLITIC • ECONOMY",
        "theme": "politic",
        "type": "Riset",
        "coreWork": "Research",
        "isDispatch": true,
        "isWorkingPaper": true,
        "wpCode": "POLICY REVIEW",
        "date": "6/28/2026",
        "readTime": "6 min read",
        "authors": "Ahmad Novindri Aji Sukma & Meike Inda Erlina",
        "tags": [
            "CORRUPTION",
            "CONSERVATION",
            "ECONOMY POLITIC"
        ],
        "thumb": IMAGES.aboutFieldTwo,
        "excerpt": "Menelaah bagaimana celah perizinan, suap tata ruang, dan tertundanya RUU Perampasan Aset memperlemah perlindungan keanekaragaman hayati Indonesia.",
        "abstract": "Analisis hukum dan ekonomi politik atas kerentanan tata kelola izin kehutanan dan konservasi serta urgensi instrumen pemulihan aset negara.",
        "body": [
            "Perdebatan mengenai korupsi di Indonesia kerap menyempit pada transaksi suap individual di meja birokrasi. Padahal, dalam sektor kehutanan, pertambangan, dan konservasi keanekaragaman hayati, korupsi bekerja melalui relasi struktural antara kekuasaan politik, penerbitan izin tata ruang, dan perburuan rente ekstraktif.",
            "Celah pengawasan dalam proses perizinan, kuota pemanfaatan satwa dan hasil hutan, serta lemahnya verifikasi sertifikasi membuka ruang bagi penyalahgunaan kewenangan yang berdampak ekologis jangka panjang. Kerugian negara tidak hanya terukur dalam angka fiskal, melainkan juga hilangnya daya dukung ekosistem.",
            {
                "heading": "Mengapa Pendekatan Penindakan Saja Tidak Cukup"
            },
            "Menghukum pelaku lapangan tanpa memutus insentif ekonomi di balik kejahatan lingkungan tidak akan mengubah perilaku koruptif secara sistemik. Ketika keuntungan ilegal dari eksploitasi sumber daya alam tetap aman tersimpan lintas yurisdiksi, sanksi pidana konvensional kehilangan daya jera.",
            "Di sinilah pengesahan kerangka perampasan aset (asset recovery) dan transparansi pemilik manfaat (beneficial ownership) menjadi sangat mendesak. Pemulihan aset hasil kejahatan lingkungan dapat dialihkan langsung untuk rehabilitasi kawasan konservasi dan kompensasi bagi masyarakat terdampak.",
            {
                "heading": "Agenda Reformasi Tata Kelola"
            },
            "HUMA mendorong integrasi data perizinan spasial yang terbuka bagi publik, audit independen terhadap rantai pasok komoditas berisiko tinggi, serta penguatan perlindungan hukum bagi pelapor pelanggaran dan pembela lingkungan hidup."
        ],
        "bios": [
            "Ahmad Novindri Aji Sukma adalah peneliti doktoral di University of Cambridge dengan spesialisasi kriminologi hijau.",
            "Meike Inda Erlina adalah peneliti HUMA Institute dengan fokus ekonomi politik energi dan sumber daya alam."
        ],
        "citations": 19
    },
    {
        "id": "algorithmic-governance-public",
        "slug": "tata-kelola-infrastruktur-digital-dan-judi-online",
        "title": "Tata Kelola Infrastruktur Digital & Judi Online di Ruang Publik",
        "kicker": "TECHNOLOGY • GOVERNANCE",
        "theme": "tech",
        "type": "Policy Brief",
        "coreWork": "Technical Assistance",
        "isWorkingPaper": true,
        "wpCode": "TECH BRIEF",
        "date": "6/05/2026",
        "readTime": "4 min read",
        "authors": "Randy Taufik & Ahmad Novindri Aji Sukma",
        "tags": [
            "TECHNOLOGY",
            "DIGITAL",
            "REGULATION"
        ],
        "thumb": IMAGES.workResearch,
        "excerpt": "Mengapa pendekatan penegakan hukum komprehensif pada gerbang pembayaran dan ekosistem digital lebih efektif dibanding pemblokiran reaktif.",
        "abstract": "Ringkasan kebijakan mengenai pengawasan ekosistem transaksi digital, perlindungan data warga, dan tata kelola infrastruktur internet Indonesia.",
        "body": [
            "Lonjakan platform perjudian daring dan ekonomi bayangan digital di Indonesia menunjukkan keterbatasan pendekatan penegakan hukum yang semata-mata mengandalkan pemblokiran situs atau domain. Ketika satu alamat ditutup, infrastruktur cermin (mirror sites) dan aplikasi baru bermunculan dalam hitungan jam.",
            "Akar persoalannya terletak pada kemudahan akses gerbang pembayaran (payment gateways), rekening penampung ilegal, serta celah pengawasan pada layanan periklanan digital terprogram.",
            {
                "heading": "Pengawasan Hulu pada Ekosistem Pembayaran"
            },
            "Otoritas sektor keuangan, penyedia jasa pembayaran, dan kementerian teknis perlu memperketat pengawasan transaksi mencurigakan berbasis pola aliran dana real-time. Memutus jalur deposit dan pencairan dana jauh lebih efektif menekan partisipasi dibanding memblokir alamat web di hilir.",
            "Selain itu, kebijakan tata kelola digital harus disertai perlindungan data pribadi yang kuat serta transparansi algoritma moderasi agar penindakan terhadap platform ilegal tidak berubah menjadi pembatasan ruang ekspresi warga yang sah."
        ],
        "bios": [
            "Randy Taufik adalah praktisi hukum korporasi dan teknologi, alumnus Oxford University.",
            "Ahmad Novindri Aji Sukma adalah peneliti doktoral di University of Cambridge dengan spesialisasi kriminologi."
        ],
        "citations": 16
    },
    {
        "id": "civic-space-security",
        "slug": "human-trafficking-civic-space-dan-reformasi-keamanan",
        "title": "Human Trafficking, Civic Space & Reformasi Tata Kelola Keamanan",
        "kicker": "SECURITY • GOVERNANCE",
        "theme": "security",
        "type": "Policy Brief",
        "coreWork": "MEL",
        "date": "5/19/2026",
        "readTime": "5 min read",
        "authors": "Anindya Shabrina & Ahmad Novindri Aji Sukma",
        "tags": [
            "SECURITY",
            "GOVERNANCE",
            "HUMAN RIGHTS"
        ],
        "thumb": IMAGES.workMel,
        "excerpt": "Mendorong akuntabilitas aparat penegak hukum, perlindungan korban perdagangan manusia, dan penguatan pengawasan sipil yang independen.",
        "abstract": "Evaluasi tata kelola keamanan dan penegakan hukum dalam penanganan tindak pidana perdagangan orang serta perlindungan ruang demokrasi warga.",
        "body": [
            "Kasus tindak pidana perdagangan orang (TPPO) dan perdagangan organ ilegal lintas batas kerap melibatkan jaringan terorganisir yang memanfaatkan kerentanan ekonomi warga sekaligus celah integritas di lembaga penegakan hukum.",
            "Ketika aparat yang seharusnya melindungi justru diduga terlibat dalam jaringan impunitas, kepercayaan publik terhadap institusi keadilan mengalami erosi serius.",
            {
                "heading": "Akuntabilitas Kelembagaan & Perlindungan Korban"
            },
            "Reformasi sektor keamanan menuntut proses investigasi yang transparan, pemisahan yang jelas antara pengawas internal dan komisi pengawas eksternal independen, serta perlindungan hukum dan pemulihan psikososial bagi para korban serta saksi.",
            "Pada saat yang sama, terjaganya ruang sipil (civic space) bagi jurnalis, pekerja hukum, dan serikat warga merupakan prasyarat agar pelanggaran hak asasi manusia dapat diungkap secara objektif dan ditindak secara adil."
        ],
        "bios": [
            "Anindya Shabrina adalah peneliti HUMA Institute dengan fokus hukum, ketenagakerjaan, dan advokasi ruang sipil.",
            "Ahmad Novindri Aji Sukma adalah peneliti doktoral di University of Cambridge."
        ],
        "citations": 14
    },
    {
        "id": "coastal-urban-subsidence",
        "slug": "relasi-manusia-satwa-liar-dan-ruang-hidup-komunitas-adat",
        "title": "Relasi Manusia, Satwa Liar & Ruang Hidup Komunitas Adat",
        "kicker": "HUMAN GEOGRAPHY • ECOLOGY",
        "theme": "humangeo",
        "type": "Riset",
        "coreWork": "Research",
        "date": "5/02/2026",
        "readTime": "6 min read",
        "authors": "Seno Abdul K & Yusuf B Samsudin",
        "tags": [
            "HUMAN GEOGRAPHY",
            "INDIGENOUS",
            "CONSERVATION"
        ],
        "thumb": IMAGES.mountainForest,
        "excerpt": "Membaca ulang konflik ruang antara manusia dan satwa liar di sekitar kawasan hutan melalui kearifan lokal masyarakat adat dan pemetaan partisipatif.",
        "abstract": "Kajian geografi manusia mengenai perubahan lanskap hutan yang memicu perjumpaan intensif manusia-satwa serta strategi koeksistensi berbasis komunitas.",
        "body": [
            "Konflik antara manusia dan satwa liar di berbagai wilayah Indonesia sering kali digambarkan semata-mata sebagai insiden gangguan hewan terhadap kebun atau pemukiman warga. Pandangan sempit ini mengabaikan sejarah perubahan tata guna lahan yang memutus koridor jelajah alami satwa.",
            "Ekspansi perkebunan monokultur, pembukaan jalan tambang, dan fragmentasi habitat di sekitar kawasan konservasi seperti di Kalimantan dan Sumatra memaksa satwa keluar menuju ruang hidup komunitas setempat.",
            {
                "heading": "Pengetahuan Lokal & Koeksistensi Berbasis Komunitas"
            },
            "Dalam diskusi publik Jumatan Bareng Huma bersama pengelola kawasan konservasi dan peneliti masyarakat adat, terungkap bahwa banyak komunitas adat sebenarnya telah memiliki tata aturan tradisional dalam menjaga jarak aman, zona pantangan, dan penghormatan terhadap satwa kunci.",
            "Menggabungkan pemetaan partisipatif bersama masyarakat adat dengan kebijakan zonasi lanskap yang menghormati koridor ekologis menjadi jalan tengah untuk melindungi keselamatan warga sekaligus keberlanjutan keanekaragaman hayati."
        ],
        "bios": [
            "Seno Abdul K adalah peneliti HUMA Institute dengan fokus masyarakat adat dan ekologi politik.",
            "Yusuf B Samsudin adalah peneliti geografi manusia dan analisis spasial di HUMA Institute."
        ],
        "citations": 21
    },
    {
        "id": "university-policy-bridge",
        "slug": "translasi-pengetahuan-lintas-bahasa-dan-dampak-sains",
        "title": "Translasi Pengetahuan Lintas Bahasa & Dampak Sains untuk Kebijakan",
        "kicker": "EDUCATION • TRANSLATION",
        "theme": "education",
        "type": "Policy Brief",
        "coreWork": "Translation",
        "date": "4/14/2026",
        "readTime": "4 min read",
        "authors": "Fathimah Siddiqhoh & Fildzah Dini Atikah",
        "tags": [
            "EDUCATION",
            "TRANSLATION",
            "SCIENCE IMPACT"
        ],
        "thumb": IMAGES.workTranslation,
        "excerpt": "Menjaga pengetahuan lokal tetap hidup sekaligus menjadikannya terbaca dan dapat dipakai oleh pengambil kebijakan maupun komunitas.",
        "abstract": "Strategi translasi pengetahuan dua arah antara bahasa komunitas, riset akademik, dan dokumen kebijakan publik di tingkat nasional maupun daerah.",
        "body": [
            "Ribuan penelitian berkualitas lahir setiap tahun di kampus-kampus dan lembaga riset Indonesia, tetapi sebagian besar berhenti di balik jurnal berbayar atau ditulis dalam istilah akademik yang sulit dicerna pembuat kebijakan di daerah maupun masyarakat sipil.",
            "Di sisi lain, pengetahuan praktis yang hidup dalam bahasa daerah dan pengalaman petani, nelayan, serta komunitas adat jarang diakui sebagai bukti ilmiah yang sah dalam proses legislasi.",
            {
                "heading": "Translasi Dua Arah sebagai Praktik Keadilan Epistemik"
            },
            "Bagi HUMA Institute, translasi bukan sekadar menerjemahkan kata dari bahasa Inggris ke bahasa Indonesia atau sebaliknya. Translasi berarti menjembatani konteks—menjaga keutuhan makna pengetahuan lokal sambil merumuskannya ke dalam format ringkasan kebijakan (policy brief) dan dialog publik yang operasional.",
            "Dengan membangun unit translasi pengetahuan bersama universitas daerah dan jaringan masyarakat sipil, riset ilmiah dapat memberikan dampak sosial yang nyata dan tepat sasaran."
        ],
        "bios": [
            "Fathimah Siddiqhoh adalah peneliti HUMA Institute dengan fokus kajian sosial dan translasi pengetahuan.",
            "Fildzah Dini Atikah adalah peneliti kebijakan pendidikan dan dampak sains di HUMA Institute."
        ],
        "citations": 15
    },
    {
        "id": "care-economy-informal",
        "slug": "ekonomi-perawatan-perempuan-dan-keadilan-agraria",
        "title": "Ekonomi Perawatan Perempuan & Keadilan Agraria di Wilayah Ekspansi",
        "kicker": "GEDSI • CARE ECONOMY",
        "theme": "gedsi",
        "type": "Esai",
        "coreWork": "Translation",
        "date": "3/29/2026",
        "readTime": "5 min read",
        "authors": "Meike Inda Erlina & Pramaisella Tasya",
        "tags": [
            "GEDSI",
            "CARE ECONOMY",
            "AGRARIAN"
        ],
        "thumb": IMAGES.aboutFieldOne,
        "excerpt": "Menelaah dampak alih fungsi lahan pangan terhadap beban kerja perawatan perempuan dan ketahanan ekonomi rumah tangga pedesaan.",
        "abstract": "Esai analisis GEDSI mengenai keterkaitan antara konflik agraria, krisis pangan lokal, dan kerentanan pekerja perawatan informal.",
        "body": [
            "Dalam evaluasi proyek pembangunan berskala besar, indikator keberhasilan hampir selalu diukur dari angka pertumbuhan makro, nilai investasi, atau volume ekspor komoditas. Ekonomi perawatan (care economy)—kerja-kerja memastikan keluarga tetap makan, sehat, dan terawat—sering kali dianggap sebagai sumber daya gratis yang tidak pernah dihitung.",
            "Ketika lahan pangan komunal di pedesaan berubah menjadi perkebunan monokultur atau kawasan industri ekstraktif, perempuan menanggung dampak ganda. Hilangnya akses terhadap sumber pangan lokal dan air bersih memaksa mereka menempuh jarak lebih jauh dan mengeluarkan biaya rumah tangga lebih besar.",
            {
                "heading": "Mengukur Kebijakan dari Dapur Warga"
            },
            "Kedaulatan pangan lokal tidak dapat dipisahkan dari keadilan gender. Kebijakan subsidi energi, pangan, maupun pembangunan daerah harus menilai dampaknya terhadap beban waktu kerja perempuan dan kesejahteraan rumah tangga rentan.",
            "Memperkuat koperasi pangan komunitas, mengakui hak atas tanah bagi petani perempuan, dan menghargai kerja perawatan adalah fondasi ketahanan sosial yang sesungguhnya."
        ],
        "bios": [
            "Meike Inda Erlina adalah peneliti ekonomi politik energi dan pangan di HUMA Institute.",
            "Pramaisella Tasya adalah peneliti GEDSI di HUMA Institute."
        ],
        "citations": 18
    }
];

  function getArticleBySlug(slug) {
    return ARTICLES.find((a) => a.slug === slug || a.id === slug) || ARTICLES[0];
  }

  function getArticleHref(art) {
    return `artikel.html?slug=${encodeURIComponent(art.slug || art.id)}`;
  }

  return {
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
  };
})();
