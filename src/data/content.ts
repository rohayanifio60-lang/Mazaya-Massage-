import { AreaItem, ArticleCategory, ArticleItem, FaqCategory, FaqItem, Language, ServiceItem } from '../types/mazaya';

export const IMAGES = {
  hero: './src/assets/images/hero_spa_sanctuary_1798056752789.jpg',
  bodyMassage: './src/assets/images/service_body_massage_1798056753465.jpg',
  totokWajah: './src/assets/images/service_totok_wajah_1798056754227.jpg',
  bodyScrub: './src/assets/images/service_body_scrub_1798056755270.jpg',
  vitalityOil: './src/assets/images/service_vitality_oil_1798056754790.jpg',
  wellnessCalm: './src/assets/images/article_wellness_calm_1798056754954.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'body-massage',
    number: '01',
    name: {
      id: 'Body Massage',
      en: 'Body Massage',
    },
    summary: {
      id: 'Pijat seluruh tubuh dengan ritme lembut hingga sedang untuk meredakan ketegangan otot.',
      en: 'Full-body massage with gentle to medium strokes to ease deep muscular tension.',
    },
    description: {
      id: 'Teknik pijat relaksasi klasik seluruh tubuh yang memadukan minyak aromaterapi hangat dan tekanan terukur pada area bahu, punggung, pinggang, dan kaki. Ideal setelah aktivitas panjang atau perjalanan padat di Jakarta.',
      en: 'Classic full-body relaxation massage combining warm botanical aromatherapy oils with measured pressure along the shoulders, back, lower back, and legs. Ideal after long workdays or travel across Jakarta.',
    },
    highlights: {
      id: ['Minyak aromaterapi hangat pilihan', 'Tekanan dapat disesuaikan (halus / sedang / kuat)', 'Fokus bahu, punggung, dan kaki'],
      en: ['Choice of warm botanical aromatherapy oil', 'Customizable pressure (soft / medium / firm)', 'Targets shoulders, back, and legs'],
    },
    image: IMAGES.bodyMassage,
    imageAlt: {
      id: 'Peralatan pijat tubuh dengan minyak aromaterapi hangat dan handuk linen bersih',
      en: 'Body massage ritual setup with warm aromatherapy oil and fresh linen towels',
    },
    featured: true,
  },
  {
    id: 'body-massage-totok-wajah',
    number: '02',
    name: {
      id: 'Body Massage & Totok Wajah',
      en: 'Body Massage & Facial Acupressure',
    },
    summary: {
      id: 'Perpaduan relaksasi tubuh menyeluruh dengan totok titik energi wajah untuk kesegaran maksimal.',
      en: 'Full-body relaxation paired with gentle facial acupressure to refresh tired skin and tension.',
    },
    description: {
      id: 'Menggabungkan sesi body massage untuk melepas penat dengan terapi totok wajah pada titik meridian dahi, pelipis, dan rahang. Membantu melancarkan sirkulasi wajah, meredakan sakit kepala ringan, dan membuat tidur lebih nyenyak.',
      en: 'Combines a restorative full-body session with targeted facial acupressure across forehead, temple, and jaw meridian points. Supports facial circulation, eases mild tension headaches, and encourages deeper sleep.',
    },
    highlights: {
      id: ['Body massage menyeluruh + totok wajah 20–30 menit', 'Membantu meredakan ketegangan rahang & pelipis', 'Serum wajah ringan beraroma lembut'],
      en: ['Full-body session plus 20–30 min facial acupressure', 'Eases jaw, brow, and temple tension', 'Lightweight botanical facial oil finish'],
    },
    image: IMAGES.totokWajah,
    imageAlt: {
      id: 'Alat giok gua sha dan serum botani untuk perawatan totok wajah',
      en: 'Jade gua sha tool and botanical facial serum for acupressure treatment',
    },
  },
  {
    id: 'body-massage-scrub',
    number: '03',
    name: {
      id: 'Body Massage & Scrub',
      en: 'Body Massage & Scrub',
    },
    summary: {
      id: 'Perawatan pijat seluruh tubuh dilengkapi lulur alami untuk mengangkat sel kulit mati dan menghaluskan kulit.',
      en: 'Complete body massage finished with a natural Indonesian lulur scrub for smoother, brighter skin.',
    },
    description: {
      id: 'Dimulai dengan body massage untuk melemaskan otot yang kaku, kemudian dilanjutkan dengan aplikasi lulur alami berbahan beras, cendana, dan melati. Menjadikan tubuh terasa ringan sekaligus kulit tampak lebih halus dan segar.',
      en: 'Begins with a relaxing body massage to unwind tight muscles, followed by a finely milled natural scrub of rice powder, sandalwood, and jasmine. Leaves both body and skin refreshed, smooth, and deeply nourished.',
    },
    highlights: {
      id: ['Lulur tradisional halus tidak mengiritasi kulit', 'Membantu mencerahkan dan melembapkan tubuh', 'Direkomendasikan durasi 90 atau 120 menit'],
      en: ['Fine traditional scrub gentle on all skin types', 'Leaves skin visibly smoother and moisturized', 'Recommended in 90 or 120-minute sessions'],
    },
    image: IMAGES.bodyScrub,
    imageAlt: {
      id: 'Mangkuk lulur alami tradisional dengan bunga melati segar di atas nampan batu',
      en: 'Traditional natural Indonesian body scrub bowl with fresh jasmine blossoms',
    },
  },
  {
    id: 'massage-vitalitas',
    number: '04',
    name: {
      id: 'Massage Vitalitas',
      en: 'Vitality Massage',
    },
    summary: {
      id: 'Terapi kebugaran fokus pada pemulihan stamina, kelancaran sirkulasi, dan energi tubuh.',
      en: 'Targeted wellness therapy focused on restoring stamina, circulation, and overall vitality.',
    },
    description: {
      id: 'Dirancang khusus untuk memulihkan daya tahan dan kebugaran tubuh secara alami melalui teknik penekanan titik akupresur pinggang, paha dalam, panggul, serta otot inti dengan minyak herbal hangat.',
      en: 'Designed to naturally restore physical stamina and energy using focused acupressure across the lower back, hips, inner thighs, and core muscles with warming herbal oils.',
    },
    highlights: {
      id: ['Minyak esensial herbal hangat khusus vitalitas', 'Fokus area pinggang, panggul, dan punggung bawah', 'Layanan privat di rumah, apartemen, atau hotel'],
      en: ['Warming botanical blend crafted for vitality', 'Focuses on lumbar, hip, and lower-back meridians', 'Discreet service at home, apartment, or hotel'],
    },
    image: IMAGES.vitalityOil,
    imageAlt: {
      id: 'Botol kaca aromaterapi herbal hangat dan kayu pijat untuk massage vitalitas',
      en: 'Amber apothecary herbal oil bottles and wooden roller for vitality massage',
    },
  },
  {
    id: 'massage-body-to-body',
    number: '05',
    name: {
      id: 'Massage Body to Body',
      en: 'Body to Body Massage',
    },
    summary: {
      id: 'Pengalaman relaksasi eksklusif dan privat dengan sentuhan hangat menyeluruh di ruang nyaman Anda.',
      en: 'Exclusive private relaxation experience featuring soothing full-contact warmth in your own space.',
    },
    description: {
      id: 'Sesi relaksasi privat premium yang mengutamakan kenyamanan, ketenangan suasana, serta privasi penuh di lokasi Anda. Seluruh detail prosedur dan preferensi terapis dapat didiskusikan terlebih dahulu melalui admin resmi kami.',
      en: 'A premium private relaxation session prioritizing complete comfort, calm ambiance, and discreet service at your residence or hotel. Preferences and therapist availability can be confirmed directly through our official admin.',
    },
    highlights: {
      id: ['Privasi penuh & layanan eksklusif 24 jam', 'Bebas memilih foto terapis sebelum pemesanan', 'Detail dan minyak khusus dikonfirmasi via WhatsApp'],
      en: ['Complete privacy and discreet 24-hour booking', 'Browse and choose therapist photos prior to arrival', 'Preferences confirmed privately via WhatsApp'],
    },
    image: IMAGES.wellnessCalm,
    imageAlt: {
      id: 'Ruang santai malam hari di Jakarta dengan pencahayaan hangat untuk relaksasi privat',
      en: 'Serene Jakarta twilight residence suite prepared for private relaxation',
    },
    note: {
      id: 'Tersedia dengan reservasi privat melalui admin resmi WhatsApp.',
      en: 'Available via private reservation through our official WhatsApp admin.',
    },
  },
];

export const AREAS: AreaItem[] = [
  {
    id: 'jakarta-pusat',
    name: { id: 'Jakarta Pusat', en: 'Central Jakarta' },
    eta: { id: '30–45 menit', en: '30–45 min' },
    districts: ['Menteng', 'Thamrin', 'Sudirman', 'Tanah Abang', 'Cikini', 'Kemayoran', 'Senen', 'Salemba'],
    description: {
      id: 'Jangkauan cepat untuk kawasan hotel berbintang, perkantoran Thamrin–Sudirman, hingga hunian Menteng dan Cikini.',
      en: 'Rapid dispatch covering central hotels, Thamrin–Sudirman offices, and residences across Menteng and Cikini.',
    },
  },
  {
    id: 'jakarta-selatan',
    name: { id: 'Jakarta Selatan', en: 'South Jakarta' },
    eta: { id: '30–45 menit', en: '30–45 min' },
    districts: ['SCBD', 'Senayan', 'Kemang', 'Kebayoran Baru', 'Kuningan', 'Pondok Indah', 'Cilandak', 'Tebet'],
    description: {
      id: 'Layanan prioritas ke apartemen, rumah tinggal, dan hotel di Kemang, SCBD, Kuningan, serta Pondok Indah.',
      en: 'Priority dispatch for apartments, private homes, and hotels in Kemang, SCBD, Kuningan, and Pondok Indah.',
    },
  },
  {
    id: 'jakarta-utara',
    name: { id: 'Jakarta Utara', en: 'North Jakarta' },
    eta: { id: '40–60 menit', en: '40–60 min' },
    districts: ['Kelapa Gading', 'Sunter', 'Pluit', 'PIK', 'Ancol', 'Pademangan', 'Penjaringan'],
    description: {
      id: 'Gratis biaya transportasi hingga area Kelapa Gading, Sunter, Pluit, Pantai Indah Kapuk, dan Ancol.',
      en: 'Complimentary transportation extending across Kelapa Gading, Sunter, Pluit, PIK, and Ancol.',
    },
  },
  {
    id: 'jakarta-timur',
    name: { id: 'Jakarta Timur', en: 'East Jakarta' },
    eta: { id: '40–60 menit', en: '40–60 min' },
    districts: ['Rawamangun', 'Pulo Gadung', 'Cawang', 'Duren Sawit', 'Jatinegara', 'Cakung', 'Cibubur'],
    description: {
      id: 'Melayani panggilan 24 jam tanpa ongkos transport tambahan di Rawamangun, Cawang, Jatinegara, dan Duren Sawit.',
      en: 'Round-the-clock on-call coverage with zero extra transport fees across Rawamangun, Cawang, Jatinegara, and Duren Sawit.',
    },
  },
];

export const ARTICLE_CATEGORIES: { id: ArticleCategory; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua Artikel', en: 'All Articles' } },
  { id: 'wellness', label: { id: 'Kesehatan', en: 'Wellness' } },
  { id: 'technique', label: { id: 'Teknik Pijat', en: 'Technique' } },
  { id: 'relaxation', label: { id: 'Relaksasi', en: 'Relaxation' } },
  { id: 'lifestyle', label: { id: 'Gaya Hidup', en: 'Lifestyle' } },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'art-01',
    slug: 'manfaat-body-massage-rutin-untuk-kualitas-tidur',
    number: '01',
    category: 'wellness',
    categoryLabel: { id: 'Kesehatan', en: 'Wellness' },
    title: {
      id: 'Manfaat Body Massage Rutin untuk Kualitas Tidur di Tengah Kesibukan Jakarta',
      en: 'How Regular Body Massage Restores Deep Sleep Amid Jakarta’s Busy Pace',
    },
    excerpt: {
      id: 'Tekanan ritmis pada otot membantu menurunkan hormon stres kortisol dan mempersiapkan tubuh memasuki fase tidur nyenyak lebih cepat.',
      en: 'Rhythmic muscular pressure helps lower cortisol levels and guides the nervous system smoothly into deep restorative sleep.',
    },
    date: { id: '18 Des 2026', en: 'Dec 18, 2026' },
    readTime: { id: '4 mnt baca', en: '4 min read' },
    author: 'Redaksi Mazaya',
    image: IMAGES.wellnessCalm,
    imageAlt: {
      id: 'Suasana kamar tenang di malam hari dengan teh hangat setelah sesi pijat',
      en: 'Calm twilight lounge with herbal tea ready for post-massage rest',
    },
    relatedServiceId: 'body-massage',
    content: {
      id: [
        'Aktivitas padat di kota besar seperti Jakarta sering kali meninggalkan ketegangan halus pada otot leher, bahu, dan punggung bawah. Tanpa disadari, ketegangan fisik ini membuat sistem saraf tetap dalam mode siaga bahkan saat sudah berada di atas tempat tidur.',
        'Sesi body massage berdurasi 90 menit di malam hari bekerja dengan menurunkan kadar hormon kortisol dan meningkatkan produksi serotonin serta melatonin secara alami. Melatonin adalah hormon utama yang mengatur siklus tidur dalam tubuh.',
        'Keunggulan pijat panggilan adalah Anda tidak perlu kembali menembus kemacetan setelah sesi selesai. Tubuh yang sudah rileks dapat langsung beristirahat di tempat tidur sendiri dengan suhu kamar yang nyaman.',
      ],
      en: [
        'Demanding schedules across Jakarta frequently leave quiet, persistent tension across the neck, shoulders, and lower back. Even after lying down at night, the nervous system often remains in a subtle alert state.',
        'A 90-minute evening body massage gently lowers circulating cortisol while encouraging natural serotonin and melatonin release—the primary hormone that anchors restful sleep cycles.',
        'The clearest advantage of an in-home or hotel session is avoiding traffic afterward. Once the treatment concludes, you can remain grounded in your own quiet room and slip straight into rest.',
      ],
    },
    takeaways: {
      id: [
        'Jadwalkan sesi 1–2 jam sebelum waktu tidur utama.',
        'Pilih minyak aromaterapi hangat seperti lavender atau cendana.',
        'Hindari menatap layar gawai segera setelah selesai dipijat.',
      ],
      en: [
        'Book your session 1–2 hours prior to bedtime.',
        'Request warm calming notes like lavender or sandalwood oil.',
        'Step away from bright phone screens immediately after the session.',
      ],
    },
  },
  {
    id: 'art-02',
    slug: 'mengenal-totok-wajah-titik-akupresur-dan-manfaatnya',
    number: '02',
    category: 'technique',
    categoryLabel: { id: 'Teknik Pijat', en: 'Technique' },
    title: {
      id: 'Mengenal Totok Wajah: Titik Akupresur Penting untuk Wajah Segar & Bebas Pegal',
      en: 'Understanding Facial Acupressure: Key Meridian Points for Relief and Glow',
    },
    excerpt: {
      id: 'Lebih dari sekadar kecantikan, totok wajah membantu melepaskan ketegangan rahang dan kelelahan mata akibat menatap layar seharian.',
      en: 'Beyond radiance, traditional facial acupressure releases tight jaw muscles and eye strain from prolonged screen work.',
    },
    date: { id: '15 Des 2026', en: 'Dec 15, 2026' },
    readTime: { id: '5 mnt baca', en: '5 min read' },
    author: 'Nadia Pramesti',
    image: IMAGES.totokWajah,
    imageAlt: {
      id: 'Alat totok wajah batu giok dan minyak esensial',
      en: 'Jade gua sha tool and calming facial botanical oil',
    },
    relatedServiceId: 'body-massage-totok-wajah',
    content: {
      id: [
        'Banyak pekerja kantor di Jakarta tidak menyadari betapa tegangnya otot wajah, khususnya di sekitar rahang (TMJ), pangkal alis, dan pelipis. Fokus berjam-jam di depan monitor membuat area tersebut terasa berat dan mudah memicu sakit kepala.',
        'Totok wajah memberikan tekanan lembut dan ritmis pada titik energi tertentu untuk melancarkan mikrosirkulasi darah serta aliran limfatik di bawah kulit.',
        'Ketika dipadukan dengan body massage, manfaat relaksasi terasa menyeluruh dari ujung kepala hingga kaki, menghasilkan wajah yang tampak lebih segar dan istirahat malam yang jauh lebih berkualitas.',
      ],
      en: [
        'Many professionals overlook how much stress collects in the face—especially around the jaw, brow line, and temples. Long hours focused on screens create dull heaviness and tension headaches.',
        'Traditional facial acupressure (totok wajah) applies gentle, measured fingertip pressure to specific meridian points, supporting microcirculation and calm lymphatic flow.',
        'When combined with a full-body massage, the sense of release feels complete from crown to toe, leaving the face lighter and sleep noticeably deeper.',
      ],
    },
    takeaways: {
      id: [
        'Bersihkan wajah terlebih dahulu sebelum sesi dimulai.',
        'Sampaikan kepada terapis apabila kulit sedang sensitif.',
        'Ideal dilakukan setiap dua minggu sekali sebagai perawatan rutin.',
      ],
      en: [
        'Cleanse your face gently before the therapist arrives.',
        'Mention any skin sensitivities so pressure stays tailored.',
        'Enjoy biweekly to maintain clear, rested facial muscles.',
      ],
    },
  },
  {
    id: 'art-03',
    slug: 'rahasia-lulur-tradisional-indonesia-setelah-body-massage',
    number: '03',
    category: 'technique',
    categoryLabel: { id: 'Teknik Pijat', en: 'Technique' },
    title: {
      id: 'Rahasia Lulur Tradisional Indonesia untuk Kulit Halus Setelah Body Massage',
      en: 'The Ritual of Traditional Indonesian Lulur Following a Body Massage',
    },
    excerpt: {
      id: 'Kombinasi pijat dan lulur alami dari beras serta rempah Nusantara membantu mengangkat sel kulit mati tanpa membuat kulit terasa kering.',
      en: 'Pairing massage with finely milled rice and botanical spices gently buffs dull skin while keeping natural moisture intact.',
    },
    date: { id: '12 Des 2026', en: 'Dec 12, 2026' },
    readTime: { id: '4 mnt baca', en: '4 min read' },
    author: 'Redaksi Mazaya',
    image: IMAGES.bodyScrub,
    imageAlt: {
      id: 'Bahan lulur tradisional dengan aroma melati segar',
      en: 'Traditional Indonesian lulur scrub with fresh white jasmine',
    },
    relatedServiceId: 'body-massage-scrub',
    content: {
      id: [
        'Polusi udara perkotaan dan paparan AC sepanjang hari membuat lapisan kulit terluar cepat terasa kusam dan kering. Lulur tradisional hadir sebagai solusi eksfoliasi lembut yang sudah diwariskan turun-temurun.',
        'Butiran alami dari tepung beras, cendana, dan ekstrak bunga melati diaplikasikan setelah tubuh selesai dipijat, saat pori-pori dalam kondisi hangat dan rileks.',
        'Setelah sesi selesai, Anda cukup membilas tubuh dengan air hangat. Hasilnya adalah kulit yang terasa lembut, wangi alami yang menenangkan, serta pikiran yang kembali segar.',
      ],
      en: [
        'Urban humidity, dust, and constant air conditioning quickly leave skin feeling dull and dry. Traditional Indonesian lulur offers a gentle, time-tested botanical exfoliation.',
        'Finely ground rice powder, sandalwood, and jasmine blossoms are applied right after your body massage, while skin and circulation are warmed and receptive.',
        'A warm shower afterward reveals smooth, softly scented skin and an unmistakably light, refreshed feeling.',
      ],
    },
    takeaways: {
      id: [
        'Gunakan air hangat kuku untuk membilas lulur agar kelembapan terjaga.',
        'Pilih durasi minimal 90 menit agar sesi pijat dan scrub optimal.',
        'Perbanyak minum air putih setelah perawatan selesai.',
      ],
      en: [
        'Rinse with lukewarm water to preserve natural skin moisture.',
        'Choose at least 90 minutes so both massage and scrub feel unhurried.',
        'Hydrate generously with water after finishing your session.',
      ],
    },
  },
  {
    id: 'art-04',
    slug: 'tips-persiapan-kamar-untuk-pijat-panggilan-yang-maksimal',
    number: '04',
    category: 'lifestyle',
    categoryLabel: { id: 'Gaya Hidup', en: 'Lifestyle' },
    title: {
      id: '5 Persiapan Sederhana Agar Sesi Pijat Panggilan di Rumah Terasa Seperti Spa Hotel',
      en: '5 Simple Preparations to Make an In-Home Massage Feel Like a Private Hotel Spa',
    },
    excerpt: {
      id: 'Mengatur pencahayaan redup, suhu ruangan sejuk, dan memilih musik instrumental sudah cukup menciptakan atmosfer santai bintang lima.',
      en: 'Soft lighting, cool room temperature, and calm instrumental music turn your bedroom into a tranquil five-star sanctuary.',
    },
    date: { id: '09 Des 2026', en: 'Dec 09, 2026' },
    readTime: { id: '3 mnt baca', en: '3 min read' },
    author: 'Dimas Prakoso',
    relatedServiceId: 'body-massage',
    imageAlt: {
      id: 'Ilustrasi suasana tenang persiapan ruang pijat',
      en: 'Serene home room ambiance prepared for massage',
    },
    content: {
      id: [
        'Anda tidak perlu merombak kamar untuk mendapatkan pengalaman pijat panggilan berkualitas tinggi. Redupkan lampu utama dan nyalakan lampu sudut berwarna hangat agar mata bisa langsung beristirahat.',
        'Atur pendingin ruangan pada suhu nyaman sekitar 23–25 derajat Celsius sehingga tubuh tidak kedinginan saat sesi berlangsung namun tetap terasa segar.',
        'Siapkan segelas air hangat atau teh herbal untuk diminum seusai pijat. Langkah kecil ini membantu tubuh membuang sisa ketegangan dan memperpanjang rasa rileks.',
      ],
      en: [
        'Creating a sanctuary at home requires almost no effort. Dim overhead lights and rely on a soft warm bedside lamp so your eyes unwind right away.',
        'Set the air conditioning to a mild 23–25°C so the room stays crisp without feeling chilly once you settle onto the bed.',
        'Keep a glass of warm water or herbal tea nearby for afterward—this simple ritual extends the calm feeling well past the session.',
      ],
    },
    takeaways: {
      id: [
        'Matikan notifikasi ponsel selama durasi pijat.',
        'Sediakan sedikit ruang gerak di sisi kanan dan kiri tempat tidur.',
        'Mandi air hangat 15 menit sebelum terapis tiba.',
      ],
      en: [
        'Silence phone notifications for the duration of the session.',
        'Leave comfortable walking room along both sides of the bed.',
        'Take a quick warm shower 15 minutes before the therapist arrives.',
      ],
    },
  },
  {
    id: 'art-05',
    slug: 'memilih-durasi-pijat-60-90-atau-120-menit',
    number: '05',
    category: 'lifestyle',
    categoryLabel: { id: 'Gaya Hidup', en: 'Lifestyle' },
    title: {
      id: 'Memilih Durasi Pijat yang Tepat: 60, 90, atau 120 Menit?',
      en: 'Choosing the Right Session Length: 60, 90, or 120 Minutes?',
    },
    excerpt: {
      id: 'Panduan praktis menentukan durasi pijat panggilan berdasarkan tingkat kelelahan tubuh dan jenis layanan yang Anda pilih.',
      en: 'A practical guide to choosing the ideal massage duration based on muscle fatigue and treatment combination.',
    },
    date: { id: '06 Des 2026', en: 'Dec 06, 2026' },
    readTime: { id: '3 mnt baca', en: '3 min read' },
    author: 'Redaksi Mazaya',
    relatedServiceId: 'body-massage',
    imageAlt: {
      id: 'Panduan durasi pijat panggilan Mazaya Massage',
      en: 'Duration guide for Mazaya Massage sessions',
    },
    content: {
      id: [
        'Durasi 60 menit cocok untuk penyegaran singkat di sela jadwal sibuk, dengan fokus pada area punggung, bahu, dan kepala yang paling mudah terasa tegang.',
        'Sesi 90 menit merupakan pilihan paling populer karena memberi cukup waktu bagi terapis untuk bekerja menyeluruh dari kaki hingga bahu tanpa terburu-buru.',
        'Sementara itu, durasi 120 menit sangat ideal bila Anda memesan paket kombinasi seperti Body Massage & Scrub atau Body Massage & Totok Wajah.',
      ],
      en: [
        'Sixty minutes is well suited to a focused midday reset targeting the shoulders, back, and neck when your calendar is tight.',
        'Ninety minutes remains our most requested length—it allows unhurried full-body attention from calves and lower back through to the scalp.',
        'Choose 120 minutes whenever pairing full-body work with a second ritual such as traditional scrub or facial acupressure.',
      ],
    },
    takeaways: {
      id: [
        '60 menit: pemulihan cepat area fokus.',
        '90 menit: keseimbangan terbaik untuk seluruh tubuh.',
        '120 menit: ideal untuk paket kombinasi pijat + scrub atau totok wajah.',
      ],
      en: [
        '60 min: targeted reset for specific tense zones.',
        '90 min: balanced, unhurried full-body session.',
        '120 min: ideal for scrub or facial acupressure combinations.',
      ],
    },
  },
  {
    id: 'art-06',
    slug: 'peran-massage-vitalitas-untuk-kebugaran-pria-aktif',
    number: '06',
    category: 'wellness',
    categoryLabel: { id: 'Kesehatan', en: 'Wellness' },
    title: {
      id: 'Peran Massage Vitalitas dalam Menjaga Stamina dan Sirkulasi Tubuh',
      en: 'The Role of Vitality Massage in Supporting Stamina and Circulation',
    },
    excerpt: {
      id: 'Pendekatan akupresur hangat pada area pinggang dan panggul membantu mendukung kelancaran aliran darah serta memulihkan energi tubuh.',
      en: 'Warm acupressure along the lumbar and hip region helps maintain healthy circulation and sustained daily energy.',
    },
    date: { id: '02 Des 2026', en: 'Dec 02, 2026' },
    readTime: { id: '4 mnt baca', en: '4 min read' },
    author: 'Rizal Mahendra',
    relatedServiceId: 'massage-vitalitas',
    imageAlt: {
      id: 'Minyak esensial herbal hangat untuk terapi vitalitas',
      en: 'Warm herbal essential oils for vitality massage',
    },
    content: {
      id: [
        'Stres berkepanjangan, duduk terlalu lama di kendaraan atau meja kerja, serta kurang tidur dapat membuat tubuh mudah terasa lelah dan menurunkan stamina secara perlahan.',
        'Massage vitalitas memanfaatkan minyak herbal hangat yang diaplikasikan dengan tekanan terfokus pada jalur otot punggung bawah, pinggang, dan panggul.',
        'Dikombinasikan dengan pola makan seimbang dan istirahat cukup, sesi pemulihan berkala membantu menjaga rasa bugar serta kepercayaan diri sepanjang pekan.',
      ],
      en: [
        'Sustained stress, long commutes, and shortened sleep gradually sap daily energy and leave the lower back feeling stiff.',
        'Vitality massage combines warming herbal oils with measured acupressure focused on the lumbar, hip, and lower-body circulation pathways.',
        'Paired with balanced meals and consistent rest, periodic recovery sessions help sustain physical vigor throughout demanding weeks.',
      ],
    },
    takeaways: {
      id: [
        'Cocok dilakukan 1–2 kali sebulan untuk pemeliharaan kebugaran.',
        'Sampaikan riwayat cedera pinggang atau punggung sebelum memulai.',
        'Nikmati waktu istirahat tenang setelah terapi selesai.',
      ],
      en: [
        'Schedule once or twice a month for steady recovery.',
        'Share any prior back or lumbar strain before starting.',
        'Allow quiet unhurried rest immediately after your session.',
      ],
    },
  },
  {
    id: 'art-07',
    slug: 'aromaterapi-minyak-esensial-terbaik-untuk-relaksasi-malam',
    number: '07',
    category: 'relaxation',
    categoryLabel: { id: 'Relaksasi', en: 'Relaxation' },
    title: {
      id: 'Panduan Memilih Aroma Minyak Pijat: Lavender, Cendana, atau Serai?',
      en: 'Choosing the Right Massage Oil Scent: Lavender, Sandalwood, or Lemongrass?',
    },
    excerpt: {
      id: 'Setiap aroma botani memberi efek berbeda bagi suasana hati—kenali minyak yang paling sesuai dengan kebutuhan tubuh Anda malam ini.',
      en: 'Each botanical note shifts mood differently—discover which oil best matches the rest you need tonight.',
    },
    date: { id: '28 Nov 2026', en: 'Nov 28, 2026' },
    readTime: { id: '3 mnt baca', en: '3 min read' },
    author: 'Nadia Pramesti',
    relatedServiceId: 'body-massage',
    imageAlt: {
      id: 'Pilihan botol minyak aromaterapi untuk relaksasi',
      en: 'Selection of aromatherapy massage oil blends',
    },
    content: {
      id: [
        'Aroma merupakan salah satu jalur tercepat menuju sistem limbik otak yang mengatur rasa tenang dan emosi. Itulah sebabnya pemilihan minyak pijat sama pentingnya dengan teknik tekanan.',
        'Lavender menjadi pilihan favorit untuk sesi malam hari karena aromanya yang lembut membantu menenangkan pikiran. Cendana memberi kehangatan dalam yang elegan, sedangkan serai memberikan sensasi segar bagi tubuh yang terasa berat.',
        'Sebelum sesi dimulai, Anda bebas mendiskusikan preferensi aroma maupun kekuatan bau bersama terapis kami.',
      ],
      en: [
        'Scent connects directly to the limbic system, the brain’s quiet center for emotion and relaxation—making oil choice nearly as important as stroke technique.',
        'Lavender excels for late-evening rest with its soft floral calm. Sandalwood brings grounded warmth, while lemongrass adds crisp freshness after heavy humidity.',
        'Simply let your therapist know your preferred scent intensity before the session begins.',
      ],
    },
    takeaways: {
      id: [
        'Lavender: terbaik untuk tidur nyenyak dan relaksasi pikiran.',
        'Cendana: hangat, menenangkan, dan aromanya lembut tahan lama.',
        'Serai: menyegarkan saat badan terasa pegal atau kurang fit.',
      ],
      en: [
        'Lavender: ideal for bedtime calm and easing racing thoughts.',
        'Sandalwood: warm, grounding, and subtly enduring.',
        'Lemongrass: crisp and revitalizing after heavy fatigue.',
      ],
    },
  },
  {
    id: 'art-08',
    slug: 'mengatasi-pegal-bahu-dan-leher-bagi-pekerja-kantoran',
    number: '08',
    category: 'wellness',
    categoryLabel: { id: 'Kesehatan', en: 'Wellness' },
    title: {
      id: 'Mengatasi Pegal Bahu dan Leher Akibat Duduk Terlalu Lama di Depan Laptop',
      en: 'Relieving Shoulder and Neck Stiffness from Long Desk Hours',
    },
    excerpt: {
      id: 'Postur membungkuk memicu simpul otot di bahu atas. Pelajari kombinasi peregangan ringan dan pijat berkala yang efektif.',
      en: 'Forward desk posture builds persistent knots across the upper trapezius. Learn how brief stretching pairs with regular massage.',
    },
    date: { id: '24 Nov 2026', en: 'Nov 24, 2026' },
    readTime: { id: '4 mnt baca', en: '4 min read' },
    author: 'Dimas Prakoso',
    relatedServiceId: 'body-massage-totok-wajah',
    imageAlt: {
      id: 'Relaksasi area leher dan bahu setelah bekerja',
      en: 'Shoulder and neck relief ritual after work',
    },
    content: {
      id: [
        'Posisi kepala sedikit maju saat menatap laptop memberi beban tambahan hingga dua kali lipat pada otot leher dan bahu atas. Jika dibiarkan, ketegangan berubah menjadi simpul otot yang terasa nyeri saat menoleh.',
        'Terapis terlatih membantu mengurai ketegangan tersebut secara perlahan menggunakan ibu jari dan telapak tangan, mengembalikan keleluasaan gerak tanpa memicu rasa sakit berlebihan.',
        'Di sela sesi pijat, biasakan berdiri dan meregangkan bahu selama dua menit setiap satu jam bekerja.',
      ],
      en: [
        'Leaning slightly forward toward a laptop doubles the mechanical load on the neck and upper shoulders. Over weeks, tight fibers turn into tender knots that restrict comfortable movement.',
        'Skilled therapists work gradually through these zones using palm compression and thumb release to restore mobility without harsh discomfort.',
        'Between sessions, stand and roll your shoulders back for two minutes every working hour.',
      ],
    },
    takeaways: {
      id: [
        'Sejajarkan bagian atas layar laptop dengan tinggi mata.',
        'Lakukan peregangan leher perlahan ke kanan dan kiri setiap 60 menit.',
        'Gabungkan body massage dan totok wajah untuk meredakan sakit kepala tegang.',
      ],
      en: [
        'Align the top of your screen close to eye level.',
        'Take gentle lateral neck stretches every 60 minutes.',
        'Pair body massage with facial acupressure to ease desk headaches.',
      ],
    },
  },
  {
    id: 'art-09',
    slug: 'etika-dan-privasi-pijat-panggilan-24-jam-di-hotel-dan-apartemen',
    number: '09',
    category: 'relaxation',
    categoryLabel: { id: 'Relaksasi', en: 'Relaxation' },
    title: {
      id: 'Standar Kebersihan, Etika, dan Privasi dalam Layanan Pijat Panggilan 24 Jam',
      en: 'Hygiene, Etiquette, and Privacy Standards in 24-Hour On-Call Massage',
    },
    excerpt: {
      id: 'Ketenangan pikiran berawal dari rasa aman. Inilah standar layanan yang kami terapkan pada setiap kunjungan di rumah maupun hotel.',
      en: 'True relaxation starts with trust. Explore the hygiene and privacy protocols guiding every home and hotel visit.',
    },
    date: { id: '19 Nov 2026', en: 'Nov 19, 2026' },
    readTime: { id: '4 mnt baca', en: '4 min read' },
    author: 'Redaksi Mazaya',
    relatedServiceId: 'massage-body-to-body',
    imageAlt: {
      id: 'Standar kebersihan dan privasi kamar hotel bintang lima',
      en: 'Clean hotel suite standards for private massage visits',
    },
    content: {
      id: [
        'Layanan pijat panggilan yang profesional tidak hanya dinilai dari keluwesan teknik, melainkan juga dari kedisiplinan waktu, kebersihan peralatan, serta penghormatan terhadap privasi pelanggan.',
        'Setiap pemesanan Mazaya Massage dimulai dengan transparansi: Anda bebas melihat dan memilih foto terapis yang tersedia, mengonfirmasi estimasi tarif beserta gratis transportasi, serta menjaga kerahasiaan data alamat.',
        'Dengan prosedur yang jelas dari awal hingga akhir, Anda dapat sepenuhnya rileks baik saat menginap di hotel maupun beristirahat di kediaman pribadi.',
      ],
      en: [
        'Exceptional on-call wellness depends as much on punctuality, spotless hygiene, and discreet etiquette as it does on skilled hands.',
        'Every Mazaya Massage booking starts transparently: you choose freely from available therapist photos, confirm clear rates with complimentary transport, and enjoy strict respect for your address and privacy.',
        'Clear expectations from greeting to departure let you unwind completely inside either your home or hotel suite.',
      ],
    },
    takeaways: {
      id: [
        'Konfirmasi selalu hanya melalui nomor WhatsApp resmi 081401610376.',
        'Data lokasi pelanggan hanya digunakan untuk pengantaran terapis.',
        'Bebas menentukan kekuatan tekanan dan preferensi kenyamanan.',
      ],
      en: [
        'Always confirm bookings exclusively via official WhatsApp 081401610376.',
        'Location details are used solely to dispatch your chosen therapist.',
        'Adjust pressure and room comfort freely at any moment.',
      ],
    },
  },
  {
    id: 'art-10',
    slug: 'pemulihan-setelah-perjalanan-jauh-dan-penerbangan-ke-jakarta',
    number: '10',
    category: 'lifestyle',
    categoryLabel: { id: 'Gaya Hidup', en: 'Lifestyle' },
    title: {
      id: 'Cara Cepat Memulihkan Tubuh Setelah Penerbangan Malam & Perjalanan Bisnis',
      en: 'How to Recover Quickly After Late-Night Flights and Business Travel',
    },
    excerpt: {
      id: 'Perjalanan udara dan duduk lama kerap membuat kaki bengkak serta pinggang kaku. Pijat panggilan 24 jam menjadi solusi instan di hotel.',
      en: 'Long flights leave calves heavy and lower backs tight. A 24-hour hotel-room massage offers quiet, immediate recovery.',
    },
    date: { id: '14 Nov 2026', en: 'Nov 14, 2026' },
    readTime: { id: '3 mnt baca', en: '3 min read' },
    author: 'Rizal Mahendra',
    relatedServiceId: 'body-massage',
    imageAlt: {
      id: 'Pemulihan kebugaran di kamar hotel setelah perjalanan jauh',
      en: 'Post-flight relaxation inside a quiet Jakarta hotel room',
    },
    content: {
      id: [
        'Tiba di Jakarta larut malam setelah penerbangan panjang sering kali meninggalkan rasa pegal di betis, punggung bawah, serta ritme tidur yang tidak teratur.',
        'Karena Mazaya Massage beroperasi 24 jam dengan gratis transportasi ke Jakarta Pusat, Selatan, Utara, dan Timur, Anda dapat langsung menjadwalkan pijat sesaat setelah check-in hotel.',
        'Teknik pijat berirama lembut membantu melancarkan aliran darah pada tungkai dan meredakan rasa kaku sehingga Anda siap menjalani rapat keesokan pagi dengan tubuh segar.',
      ],
      en: [
        'Landing in Jakarta late at night after a long flight frequently brings stiff calves, lumbar fatigue, and disrupted sleep timing.',
        'Because Mazaya Massage operates 24/7 with complimentary transport across Central, South, North, and East Jakarta, you can arrange a session straight after hotel check-in.',
        'Smooth circulation-focused strokes release heavy legs and tight shoulders so you wake refreshed for morning meetings.',
      ],
    },
    takeaways: {
      id: [
        'Pesan 30–45 menit sebelum waktu istirahat hotel Anda.',
        'Sampaikan jika fokus utama berada di area kaki atau pinggang.',
        'Kombinasikan dengan air hangat dan istirahat cukup.',
      ],
      en: [
        'Reserve 30–45 minutes before you plan to unwind in your hotel.',
        'Highlight tired calves or lower back as your priority focus.',
        'Pair with warm hydration and uninterrupted sleep.',
      ],
    },
  },
];

export const FAQ_CATEGORIES: { id: FaqCategory; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua', en: 'All' } },
  { id: 'booking', label: { id: 'Pemesanan', en: 'Booking' } },
  { id: 'services', label: { id: 'Layanan', en: 'Services' } },
  { id: 'coverage', label: { id: 'Area & Transport', en: 'Areas & Transport' } },
  { id: 'privacy', label: { id: 'Pembayaran & Privasi', en: 'Payment & Privacy' } },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'booking',
    categoryLabel: { id: 'Pemesanan', en: 'Booking' },
    question: {
      id: 'Apakah Mazaya Massage melayani pijat panggilan 24 jam?',
      en: 'Is Mazaya Massage available for 24-hour on-call bookings?',
    },
    answer: {
      id: 'Ya. Kami beroperasi penuh 24 jam setiap hari, termasuk akhir pekan dan hari libur nasional, sehingga Anda dapat memesan kapan saja di pagi, siang, sore, maupun dini hari.',
      en: 'Yes. We operate 24 hours a day, seven days a week, including weekends and public holidays—available whenever you need recovery morning, afternoon, or late at night.',
    },
  },
  {
    id: 'faq-2',
    category: 'booking',
    categoryLabel: { id: 'Pemesanan', en: 'Booking' },
    question: {
      id: 'Apakah saya bebas memilih foto terapis sebelum memesan?',
      en: 'Can I freely choose a therapist from available photos before booking?',
    },
    answer: {
      id: 'Tentu saja. Anda bebas memilih foto terapis yang tersedia langsung melalui admin WhatsApp resmi kami di 081401610376 sebelum terapis diberangkatkan ke lokasi Anda.',
      en: 'Absolutely. You can freely browse and choose from currently available therapist photos directly through our official WhatsApp admin at 081401610376 before dispatch.',
    },
  },
  {
    id: 'faq-3',
    category: 'booking',
    categoryLabel: { id: 'Pemesanan', en: 'Booking' },
    question: {
      id: 'Bagaimana cara melakukan pemesanan dengan cepat?',
      en: 'What is the fastest way to place a booking?',
    },
    answer: {
      id: 'Cukup klik tombol WhatsApp di pojok kanan bawah atau isi formulir pemesanan di halaman ini. Kirimkan layanan pilihan, durasi, wilayah Jakarta, serta alamat atau nama hotel Anda.',
      en: 'Simply click the WhatsApp button in the bottom-right corner or use the booking composer on this page. Share your chosen service, duration, Jakarta area, and home or hotel address.',
    },
  },
  {
    id: 'faq-4',
    category: 'coverage',
    categoryLabel: { id: 'Area & Transport', en: 'Areas & Transport' },
    question: {
      id: 'Apakah benar gratis biaya transportasi?',
      en: 'Is transportation genuinely free?',
    },
    answer: {
      id: 'Ya, seluruh layanan kami sudah termasuk gratis transportasi tanpa biaya tambahan tersembunyi untuk empat wilayah utama: Jakarta Pusat, Jakarta Selatan, Jakarta Utara, dan Jakarta Timur.',
      en: 'Yes. All services include complimentary transportation with zero hidden travel fees across our four main zones: Central Jakarta, South Jakarta, North Jakarta, and East Jakarta.',
    },
  },
  {
    id: 'faq-5',
    category: 'coverage',
    categoryLabel: { id: 'Area & Transport', en: 'Areas & Transport' },
    question: {
      id: 'Berapa lama estimasi terapis tiba di lokasi saya?',
      en: 'How long does it take for the therapist to arrive?',
    },
    answer: {
      id: 'Untuk Jakarta Pusat dan Jakarta Selatan rata-rata 30–45 menit, sedangkan Jakarta Utara dan Jakarta Timur sekitar 40–60 menit tergantung kondisi lalu lintas saat pemesanan.',
      en: 'Average arrival is 30–45 minutes in Central and South Jakarta, and 40–60 minutes in North and East Jakarta depending on real-time traffic conditions.',
    },
  },
  {
    id: 'faq-6',
    category: 'coverage',
    categoryLabel: { id: 'Area & Transport', en: 'Areas & Transport' },
    question: {
      id: 'Apakah bisa dipanggil ke hotel dan apartemen?',
      en: 'Do you accept calls to hotels and apartments?',
    },
    answer: {
      id: 'Bisa. Kami terbiasa melayani panggilan ke rumah tinggal, apartemen, kost eksklusif, maupun hotel berbintang. Mohon informasikan prosedur akses tamu atau nomor kamar jika diperlukan.',
      en: 'Yes. We regularly dispatch to private homes, apartments, serviced residences, and hotels. Just let our admin know your building guest access process or room number.',
    },
  },
  {
    id: 'faq-7',
    category: 'services',
    categoryLabel: { id: 'Layanan', en: 'Services' },
    question: {
      id: 'Apa saja pilihan jenis layanan yang tersedia?',
      en: 'Which massage services are available?',
    },
    answer: {
      id: 'Kami menyediakan 5 layanan unggulan: Body Massage, Body Massage & Totok Wajah, Body Massage & Scrub, Massage Vitalitas, serta Massage Body to Body dalam pilihan durasi 60, 90, dan 120 menit.',
      en: 'We offer five signature services: Body Massage, Body Massage & Facial Acupressure, Body Massage & Scrub, Vitality Massage, and Body to Body Massage in 60, 90, and 120-minute durations.',
    },
  },
  {
    id: 'faq-8',
    category: 'services',
    categoryLabel: { id: 'Layanan', en: 'Services' },
    question: {
      id: 'Apakah terapis membawa minyak pijat dan perlengkapan sendiri?',
      en: 'Do therapists bring their own oils and essentials?',
    },
    answer: {
      id: 'Ya, terapis membawa minyak aromaterapi pilihan serta bahan lulur segar untuk paket scrub. Anda cukup menyiapkan tempat istirahat yang nyaman di lokasi.',
      en: 'Yes, therapists bring botanical massage oils and fresh scrub blends for scrub sessions. All you need is a comfortable resting space in your room.',
    },
  },
  {
    id: 'faq-9',
    category: 'services',
    categoryLabel: { id: 'Layanan', en: 'Services' },
    question: {
      id: 'Bisakah kekuatan tekanan pijat disesuaikan?',
      en: 'Can I request soft, medium, or firm pressure?',
    },
    answer: {
      id: 'Tentu. Anda bebas meminta tekanan lembut, sedang, maupun kuat serta area fokus tertentu seperti bahu, pinggang, atau kaki kapan saja selama sesi berlangsung.',
      en: 'Of course. You may customize pressure (soft, medium, or firm) and highlight specific focus areas such as shoulders, lower back, or calves at any point during the session.',
    },
  },
  {
    id: 'faq-10',
    category: 'privacy',
    categoryLabel: { id: 'Pembayaran & Privasi', en: 'Payment & Privacy' },
    question: {
      id: 'Metode pembayaran apa saja yang diterima?',
      en: 'What payment methods are accepted?',
    },
    answer: {
      id: 'Pembayaran dapat dilakukan secara praktis melalui transfer bank, QRIS, maupun tunai setelah terapis tiba di lokasi sesuai konfirmasi dari admin resmi.',
      en: 'You may settle conveniently via bank transfer, QRIS, or cash upon the therapist’s arrival as confirmed with our official WhatsApp admin.',
    },
  },
  {
    id: 'faq-11',
    category: 'privacy',
    categoryLabel: { id: 'Pembayaran & Privasi', en: 'Payment & Privacy' },
    question: {
      id: 'Bagaimana jaminan privasi dan keamanan data saya?',
      en: 'How is my privacy and booking information protected?',
    },
    answer: {
      id: 'Seluruh informasi nama, nomor WhatsApp, dan alamat dijaga kerahasiaannya secara ketat. Data hanya digunakan untuk kelancaran penjemputan dan kunjungan layanan Anda.',
      en: 'Your name, WhatsApp number, and address are kept strictly confidential and used solely to coordinate your therapist’s arrival.',
    },
  },
  {
    id: 'faq-12',
    category: 'booking',
    categoryLabel: { id: 'Pemesanan', en: 'Booking' },
    question: {
      id: 'Apakah saya bisa menjadwalkan reservasi untuk nanti malam atau besok?',
      en: 'Can I schedule a reservation in advance for tonight or tomorrow?',
    },
    answer: {
      id: 'Bisa sekali. Pada formulir pemesanan, pilih opsi "Jadwalkan Waktu" lalu cantumkan jam yang diinginkan agar admin dapat mengamankan terapis pilihan Anda.',
      en: 'Yes. Select the "Schedule Time" option in the booking form and enter your preferred time so our admin can reserve your chosen therapist in advance.',
    },
  },
];

export const UI_COPY: Record<
  Language,
  {
    nav: {
      services: string;
      areas: string;
      articles: string;
      faq: string;
      contact: string;
      bookCta: string;
    };
    theme: { light: string; dark: string };
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      imageCaptionTitle: string;
      imageCaptionSub: string;
      metrics: { value: string; label: string }[];
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      durationLabel: string;
      minutesSuffix: string;
      transportNote: string;
      bookService: string;
      whatsIncluded: string;
    };
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      etaPrefix: string;
      freeTransport: string;
      selectArea: string;
      stepsTitle: string;
      steps: { num: string; title: string; desc: string }[];
      photoNoteTitle: string;
      photoNoteDesc: string;
      photoNoteCta: string;
    };
    articles: {
      eyebrow: string;
      title: string;
      subtitle: string;
      readMore: string;
      close: string;
      takeawaysTitle: string;
      bookRelated: string;
      showingPrefix: string;
      articlesUnit: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      clearSearch: string;
      showingPrefix: string;
      resultsUnit: string;
      emptyTitle: string;
      emptyDesc: string;
      resetButton: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      serviceLabel: string;
      durationLabel: string;
      areaLabel: string;
      addressLabel: string;
      addressPlaceholder: string;
      scheduleLabel: string;
      scheduleNow: string;
      scheduleLater: string;
      timeLabel: string;
      timePlaceholder: string;
      photoCheckbox: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitButton: string;
      directHint: string;
      confirmedTitle: string;
      confirmedDesc: string;
      sendWhatsApp: string;
      copyMessage: string;
      copied: string;
      editAgain: string;
      summaryTitle: string;
      freeTransportIncluded: string;
      infoPhoneLabel: string;
      infoHoursLabel: string;
      infoHoursValue: string;
      infoCoverageLabel: string;
    };
    footer: {
      tagline: string;
      linksTitle: string;
      areasTitle: string;
      contactTitle: string;
      rights: string;
    };
    floating: {
      whatsappLabel: string;
      whatsappAria: string;
      backToTopAria: string;
    };
  }
> = {
  id: {
    nav: {
      services: 'Layanan',
      areas: 'Wilayah',
      articles: 'Artikel',
      faq: 'FAQ',
      contact: 'Pemesanan',
      bookCta: 'Pesan Sekarang',
    },
    theme: { light: 'Terang', dark: 'Gelap' },
    hero: {
      eyebrow: 'Pijat Panggilan 24 Jam · Jakarta',
      title: 'Ketenangan Pijat Privat di Ruang Nyaman Anda',
      subtitle:
        'Terapis berpengalaman siap datang ke rumah, apartemen, atau hotel Anda di Jakarta Pusat, Selatan, Utara, dan Timur. Bebas pilih foto terapis dan gratis transportasi tanpa biaya tambahan.',
      primaryCta: 'Pesan via WhatsApp',
      secondaryCta: 'Lihat Layanan',
      imageCaptionTitle: 'Layanan Privat 24 Jam',
      imageCaptionSub: 'Bebas pilih foto · Gratis transportasi',
      metrics: [
        { value: '24 Jam', label: 'Operasional setiap hari' },
        { value: '4 Wilayah', label: 'Pusat, Selatan, Utara, Timur' },
        { value: 'Gratis', label: 'Biaya transportasi' },
        { value: 'Pilih Foto', label: 'Katalog terapis via WhatsApp' },
      ],
    },
    services: {
      eyebrow: 'Jenis Layanan',
      title: 'Lima Perawatan Pilihan',
      subtitle: 'Setiap sesi mencakup minyak aromaterapi hangat dan gratis transportasi ke seluruh wilayah layanan Jakarta.',
      durationLabel: 'Pilih Durasi',
      minutesSuffix: 'Menit',
      transportNote: 'Gratis transportasi · Konfirmasi via WhatsApp',
      bookService: 'Pesan Layanan Ini',
      whatsIncluded: 'Keunggulan Sesi',
    },
    areas: {
      eyebrow: 'Wilayah Layanan',
      title: 'Jangkauan 24 Jam di Empat Wilayah Jakarta',
      subtitle: 'Bebas biaya transportasi ke seluruh titik rumah tinggal, apartemen, dan hotel di area berikut.',
      etaPrefix: 'Estimasi tiba',
      freeTransport: 'Gratis transportasi',
      selectArea: 'Pesan di area ini',
      stepsTitle: 'Cara Pemesanan',
      steps: [
        {
          num: '01',
          title: 'Pilih Layanan & Foto',
          desc: 'Hubungi admin WhatsApp 081401610376 untuk melihat katalog foto terapis yang sedang tersedia.',
        },
        {
          num: '02',
          title: 'Konfirmasi Lokasi & Waktu',
          desc: 'Kirim wilayah Jakarta, alamat atau nama hotel, serta jadwal yang Anda inginkan.',
        },
        {
          num: '03',
          title: 'Terapis Tiba di Tempat',
          desc: 'Terapis berangkat tanpa biaya transportasi tambahan dan langsung melayani di ruang nyaman Anda.',
        },
      ],
      photoNoteTitle: 'Bebas Pilih Foto Terapis',
      photoNoteDesc:
        'Kami menjamin transparansi sejak awal. Sebelum terapis berangkat, admin resmi kami mengirimkan foto pilihan yang sedang aktif di area terdekat Anda.',
      photoNoteCta: 'Minta Katalog Foto via WhatsApp',
    },
    articles: {
      eyebrow: 'Jurnal & Artikel',
      title: '10 Bacaan Kesehatan & Relaksasi',
      subtitle: 'Wawasan singkat mengenai teknik pijat, aromaterapi, pemulihan energi, dan standar privasi layanan panggilan.',
      readMore: 'Baca artikel',
      close: 'Tutup artikel',
      takeawaysTitle: 'Poin Utama',
      bookRelated: 'Pesan Layanan Terkait',
      showingPrefix: 'Menampilkan',
      articlesUnit: 'artikel',
    },
    faq: {
      eyebrow: 'Tanya Jawab',
      title: 'Pertanyaan yang Sering Diajukan',
      subtitle: 'Cari informasi mengenai jadwal 24 jam, pilihan foto terapis, gratis transportasi, atau metode pembayaran.',
      searchPlaceholder: 'Cari pertanyaan, mis. transportasi, foto, hotel...',
      clearSearch: 'Hapus pencarian',
      showingPrefix: 'Menampilkan',
      resultsUnit: 'pertanyaan',
      emptyTitle: 'Tidak ada pertanyaan yang cocok',
      emptyDesc: 'Coba kata kunci yang lebih singkat atau reset filter kategori untuk melihat semua jawaban.',
      resetButton: 'Reset Pencarian',
    },
    contact: {
      eyebrow: 'Reservasi Cepat',
      title: 'Atur Sesi Pijat Panggilan Anda',
      subtitle: 'Lengkapi detail singkat di bawah ini untuk menyiapkan pesan pemesanan otomatis ke WhatsApp resmi 081401610376.',
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Contoh: Budi Santoso',
      serviceLabel: 'Jenis Layanan',
      durationLabel: 'Durasi',
      areaLabel: 'Wilayah Jakarta',
      addressLabel: 'Alamat / Nama Hotel / Apartemen',
      addressPlaceholder: 'Contoh: Hotel Kemang Suite 402, Jakarta Selatan',
      scheduleLabel: 'Waktu Kedatangan',
      scheduleNow: 'Secepatnya',
      scheduleLater: 'Jadwalkan Waktu',
      timeLabel: 'Jam / Tanggal Pilihan',
      timePlaceholder: 'Contoh: Malam ini pukul 21.00',
      photoCheckbox: 'Ya, mohon kirimkan foto terapis yang tersedia terlebih dahulu',
      notesLabel: 'Catatan Tambahan (Opsional)',
      notesPlaceholder: 'Contoh: Fokus bahu & punggung, tekanan sedang',
      submitButton: 'Siapkan Pesan WhatsApp',
      directHint: 'Atau hubungi langsung melalui 081401610376 (24 Jam)',
      confirmedTitle: 'Pesan Pemesanan Siap Dikirim',
      confirmedDesc: 'Periksa kembali ringkasan di bawah, lalu lanjutkan ke WhatsApp resmi Mazaya Massage.',
      sendWhatsApp: 'Kirim ke WhatsApp Sekarang',
      copyMessage: 'Salin Pesan',
      copied: 'Tersalin',
      editAgain: 'Ubah Detail',
      summaryTitle: 'Ringkasan Pilihan',
      freeTransportIncluded: 'Gratis transportasi · Info tarif via WhatsApp',
      infoPhoneLabel: 'WhatsApp Resmi',
      infoHoursLabel: 'Jam Operasional',
      infoHoursValue: 'Setiap hari, 24 jam nonstop',
      infoCoverageLabel: 'Wilayah Gratis Transport',
    },
    footer: {
      tagline: 'Layanan pijat panggilan privat 24 jam di Jakarta dengan pilihan foto terapis dan gratis transportasi.',
      linksTitle: 'Navigasi',
      areasTitle: 'Wilayah Layanan',
      contactTitle: 'Hubungi Kami',
      rights: '© 2026 Mazaya Massage. Seluruh hak cipta dilindungi.',
    },
    floating: {
      whatsappLabel: 'WhatsApp',
      whatsappAria: 'Chat WhatsApp Mazaya Massage 081401610376',
      backToTopAria: 'Kembali ke halaman pertama',
    },
  },
  en: {
    nav: {
      services: 'Services',
      areas: 'Areas',
      articles: 'Journal',
      faq: 'FAQ',
      contact: 'Book',
      bookCta: 'Book Now',
    },
    theme: { light: 'Light', dark: 'Dark' },
    hero: {
      eyebrow: '24-Hour On-Call Massage · Jakarta',
      title: 'Private Restorative Massage in Your Own Space',
      subtitle:
        'Experienced therapists dispatched to your home, apartment, or hotel across Central, South, North, and East Jakarta. Choose therapist photos freely with complimentary transportation.',
      primaryCta: 'Book via WhatsApp',
      secondaryCta: 'Explore Services',
      imageCaptionTitle: '24-Hour Private Dispatch',
      imageCaptionSub: 'Photo selection · Free transport',
      metrics: [
        { value: '24 Hours', label: 'Open daily, year-round' },
        { value: '4 Zones', label: 'Central, South, North, East' },
        { value: 'Free', label: 'Transportation included' },
        { value: 'Photo Pick', label: 'Therapist catalog on WhatsApp' },
      ],
    },
    services: {
      eyebrow: 'Signature Treatments',
      title: 'Five Curated Services',
      subtitle: 'Every session includes warm botanical massage oils and complimentary transportation across our Jakarta coverage zones.',
      durationLabel: 'Select Duration',
      minutesSuffix: 'Min',
      transportNote: 'Free transport · Confirm via WhatsApp',
      bookService: 'Book This Service',
      whatsIncluded: 'Session Highlights',
    },
    areas: {
      eyebrow: 'Coverage Areas',
      title: '24-Hour Coverage Across Four Jakarta Zones',
      subtitle: 'Complimentary transportation to private homes, serviced apartments, and hotels in every listed district.',
      etaPrefix: 'Est. arrival',
      freeTransport: 'Free transport',
      selectArea: 'Book in this area',
      stepsTitle: 'How to Book',
      steps: [
        {
          num: '01',
          title: 'Choose Service & Photo',
          desc: 'Message our official WhatsApp admin at 081401610376 to browse currently available therapist photos.',
        },
        {
          num: '02',
          title: 'Confirm Location & Time',
          desc: 'Share your Jakarta area, home or hotel name, and whether you prefer immediate or scheduled dispatch.',
        },
        {
          num: '03',
          title: 'Therapist Arrives at Your Door',
          desc: 'Your chosen therapist arrives with zero transport fees for a calm, private session in your room.',
        },
      ],
      photoNoteTitle: 'Free Therapist Photo Selection',
      photoNoteDesc:
        'Transparency from the first message. Before dispatch, our official admin shares available therapist photos closest to your district.',
      photoNoteCta: 'Request Photo Catalog on WhatsApp',
    },
    articles: {
      eyebrow: 'Wellness Journal',
      title: '10 Articles on Rest & Recovery',
      subtitle: 'Editorial guides exploring massage techniques, botanical oils, energy recovery, and discreet in-room etiquette.',
      readMore: 'Read article',
      close: 'Close article',
      takeawaysTitle: 'Key Takeaways',
      bookRelated: 'Book Related Service',
      showingPrefix: 'Showing',
      articlesUnit: 'articles',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      subtitle: 'Search for details about 24-hour dispatch, therapist photo selection, free transport, or payment options.',
      searchPlaceholder: 'Search questions, e.g. transport, photo, hotel...',
      clearSearch: 'Clear search',
      showingPrefix: 'Showing',
      resultsUnit: 'questions',
      emptyTitle: 'No matching questions found',
      emptyDesc: 'Try a shorter keyword or reset the category filter to browse all answers.',
      resetButton: 'Reset Search',
    },
    contact: {
      eyebrow: 'Quick Reservation',
      title: 'Arrange Your Private Session',
      subtitle: 'Complete the short details below to prepare a ready-to-send booking message for official WhatsApp 081401610376.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Example: Daniel Carter',
      serviceLabel: 'Service Type',
      durationLabel: 'Duration',
      areaLabel: 'Jakarta Area',
      addressLabel: 'Address / Hotel / Apartment',
      addressPlaceholder: 'Example: Kemang Residence Suite 402, South Jakarta',
      scheduleLabel: 'Preferred Arrival',
      scheduleNow: 'As Soon As Possible',
      scheduleLater: 'Schedule Time',
      timeLabel: 'Preferred Date / Time',
      timePlaceholder: 'Example: Tonight at 9:00 PM',
      photoCheckbox: 'Yes, please send available therapist photos before dispatch',
      notesLabel: 'Additional Notes (Optional)',
      notesPlaceholder: 'Example: Focus on shoulders & lower back, medium pressure',
      submitButton: 'Prepare WhatsApp Message',
      directHint: 'Or chat directly at 081401610376 (24 Hours)',
      confirmedTitle: 'Booking Message Ready',
      confirmedDesc: 'Review your summary below, then send it directly to Mazaya Massage official WhatsApp.',
      sendWhatsApp: 'Send to WhatsApp Now',
      copyMessage: 'Copy Message',
      copied: 'Copied',
      editAgain: 'Edit Details',
      summaryTitle: 'Selection Summary',
      freeTransportIncluded: 'Free transport · Rates confirmed via WhatsApp',
      infoPhoneLabel: 'Official WhatsApp',
      infoHoursLabel: 'Operating Hours',
      infoHoursValue: 'Daily, 24 hours nonstop',
      infoCoverageLabel: 'Free Transport Zones',
    },
    footer: {
      tagline: '24-hour private on-call massage across Jakarta featuring therapist photo selection and free transportation.',
      linksTitle: 'Navigation',
      areasTitle: 'Service Areas',
      contactTitle: 'Contact',
      rights: '© 2026 Mazaya Massage. All rights reserved.',
    },
    floating: {
      whatsappLabel: 'WhatsApp',
      whatsappAria: 'Chat Mazaya Massage on WhatsApp 081401610376',
      backToTopAria: 'Back to top of page',
    },
  },
};
