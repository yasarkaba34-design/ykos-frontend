// src/data/i18n.js
const YKOS_2025_2026_ARCHIVE_REPORT = {
  id: "YKOS-ARSIV-2025-2026-001",
  title: "YKOS–TÜDİTAM 2025–2026 Geriye Dönük Tarama Raporu",
  desc: "İki yıllık kitap, yazılım, atlas, veri, görsel arşiv ve kaynak çalışmalarının ana envanteri.",
  summary: "19 Aralık 2026 tarihli ilk ana tarama; YKOS ve TÜDİTAM'ın iki yıllık üretim hacmini, tamamlanan işleri, geliştirme aşamasındaki modülleri ve sürüm düzenleme ihtiyaçlarını birlikte kayda alır.",
  category: "YKOS KURUMSAL ARŞİV",
  tag: "ARŞİV RAPORU",
  icon: "🗄️",
  isNew: true,
  source: "YKOS Kurumsal Arşivi · 19 Aralık 2026",
  content: `YKOS–TÜDİTAM 2025–2026 GERİYE DÖNÜK TARAMA RAPORU

Rapor tarihi: 19 Aralık 2026
Kapsam: 2025–2026 çalışma kayıtları, Library dosyaları, seçili ana belgeler ve güncel yazılım denetimi.

YÖNETİCİ ÖZETİ

2025–2026 dönemi, YKOS ve TÜDİTAM için yalnızca araştırma notlarının toplandığı bir dönem değildir. Bu süreçte çok ciltli bir kitap külliyatı, kök-hece ve damga araştırma yöntemi, antik dil testleri, atlaslar, sergi panoları, açık veri şemaları, web platformları ve özgün yazılım modülleri oluşturulmuştur.

Library'nin iki yıllık taramasında 4.327 dosya saptanmıştır. Bunların 3.689'u görsel, 217'si Word, 153'ü PDF ve 57'si yazılım veya arşiv ZIP paketidir. Dosyaların 123'ü 2025, 4.204'ü 2026 tarihlidir. En az 197 sürüm veya tekrar grubu bulunmaktadır.

ANA ÇALIŞMA HATLARI

1. Kitap ve yayın
Türkçenin Sessiz Çığlığı çatı serisi ile Türkçenin Sıfır Noktası ciltleri hazırlanmış; yöntem, damga, kök-hece, arkeoloji, devlet ve örgütlenme başlıkları kitap omurgasına dönüştürülmüştür. Kapak, ISBN, içindekiler ve baskı sürümlerinin tek ana bibliyografyada yeniden eşleştirilmesi gerekmektedir.

2. YKOS yöntemi
Ham veri, kaynak yorumu, YKOS testi, bağımsız doğrulama ve yayın sonucu birbirinden ayrılmıştır. Kaynak, kronoloji, coğrafya, morfoloji ve ilk belgeli tanıklık alanları temel ölçüt olmuştur. Benzerlik tek başına köken veya aktarım kanıtı sayılmamaktadır. Olumsuz sonuçlar da araştırma kaydı olarak korunmaktadır.

3. Antik dil çalışmaları
Hattice, Hurrice, Urartuca, Luvice, Palaca, Milyasça, Likçe, Frigce, Karya dili ve Lidce başta olmak üzere Anadolu dil katmanları için veri ve değerlendirme panoları oluşturulmuştur. Hattice iç taraması 100/100'e ulaşmış; ancak yedi dilli çapraz test tamamlanmamıştır. ADK-01 Milyasça pilotu ve ADK-60 veri seti kaynak düzeyinde kapanmayı beklemektedir.

4. Türk dilleri ve lehçeleri
30'dan fazla Türk dili ve lehçesini kapsayan karşılaştırma altyapısı, kök-hece matrisi, fonetik dönüşüm haritası ve morfoloji ağı geliştirilmiştir. Her eşleşmeye mümkün olan en eski belgeli anlam ve tarihî-coğrafi tanıklığın eklenmesi temel kuraldır.

5. Yazılım ve platformlar
ykos.com.tr, ykos.org, ykos.net, tuditam.org ve tuditam.com.tr birbirini tamamlayan araştırma ve yayın ağı olarak yapılandırılmıştır. Dashboard, 3B matris, veri girişi, açık veri, atlas ve çok dilli arayüz bileşenleri geliştirilmiştir. Ana GitHub deposu, Library ZIP paketleri ve Vercel proje kopyaları arasında tek üretim sürümü belirlenmelidir.

6. Görsel tanıma
Görsel tanıma sistemi sıfırda değildir. YKOS Vision API v0.1.0 paketinde FastAPI sağlık, analiz ve doğrulama uçları; OpenCV görüntü işleme hattı; ResNet18 sınıflandırıcı iskeleti; eğitim betiği; insan doğrulama mekanizması; YKOSGorselCozumleyici arayüzü ve visionBridge bağlantısı hazırdır.

Ana eğitim manifestosu henüz boştur, eğitilmiş model bulunmamaktadır ve API canlı sisteme bağlanmamıştır. Doğru statü: Kodlanmış prototip ve kontrollü başlangıç seti hazır; model eğitimi, ana sisteme entegrasyon ve canlı dağıtım bekliyor.

7. Kazım Mirşan kaynak indeksi
Çekirdek kaynak havuzu 10 esere ulaşmıştır: Türk Takvimi, Proto-Türkçe Yazıtlar, Bolbollar, The Etruscans, Pra-Mısır Hiyeroglifleri, Sölgentaş Mağarası Resim ve Yazıları, Erken-Türklerin Skandinavya Yazıtları, Iraq Bitig, Sümer Yazıtları ve Sözlük Denemeleri.

Mirşan'ın okumaları kesin sınıf etiketi veya bağımsız gerçek olarak değil, kaynak yorumu katmanında saklanacaktır. Birincil müze, kazı, katalog ve epigrafik kaynaklarla karşılaştırılmadan model eğitiminde ground-truth olarak kullanılmayacaktır.

8. Fikrî mülkiyet
25 Haziran 2026 tarihinde YKOS Kök-Hece ve Damga Matrisi için 2026/010367 numaralı; 30 Kasım 2026 tarihinde YKOS Kökten Türev ve Anlam Ailesi Üretim Sistemi için 2026/022138 numaralı patent başvuruları yapılmıştır. Bunlar patent başvurusudur; tescil sonucu olarak sunulmayacaktır.

ÖNCELİKLİ YAPILACAKLAR

1. Her kitap için tek ana dosyanın ve doğru ISBN eşleşmesinin belirlenmesi.
2. Yazılım için tek ana GitHub deposu ve üretim Vercel projesinin kilitlenmesi.
3. Görsel tanıma API'sinin ana sisteme eklenmesi ve ilk doğrulanmış modelin eğitilmesi.
4. Antik dil çalışmalarının hedef, tamamlanan kayıt, eksik kayıt ve kaynak durumuyla tek tabloda gösterilmesi.
5. Kazım Mirşan kaynak indeksinin birincil katalog ve bağımsız akademik kaynaklarla genişletilmesi.
6. 2027 bilimsel yayın takviminin veri sürümü ve doğrulama ölçütleriyle oluşturulması.

SONUÇ

İki yıllık süreçte kişisel araştırma ve kitap düşüncesi; kitap külliyatı, veri yöntemi, atlaslar, patent başvuruları, web platformları, yazılım modülleri, görsel tanıma prototipi ve kaynak indekslerinden oluşan kurumsal bir bilgi sistemine dönüşmüştür.

Sıradaki temel ihtiyaç yeni başlıklar üretmekten önce mevcut birikimi ANA, ARŞİV, ESKİ, BASKI, WEB ve TEST statülerine göre düzenlemektir.

Önce veri. Sonra test. Sonuç neyse o.`,
};

export const translations = {
  TR: {
    menu: "MENÜ",
    orgTitle: "YKOS",
    orgSubtitle: "Yaşar Kaba Okuma Sistemi & Bilgi Tabanı",
    orgAffiliation: "Gazeteciler Sosyal Sorumluluk Projeleri Derneği Kuruluşudur",
    searchPlaceholder: "Arşivde veya Matriste Ara... (Örn: Göbeklitepe, YOL, Etrüsk, Cilt 4)",
    solutionsTitle: "YKOS ÇÖZÜMLERİ VE İNDEKSLER (CANLI ARŞİV)",
    approvedTitle: "ONAYLI İÇERİK & VERİ",
    publishBadge: "YAYIN",
    newBadge: "YENİ",
    contentLink: "İÇERİK ➔",
    visualizeBtn: "BALONCUK MATRİSİNİ GÖRSELLEŞTİR →",
    openDataBtn: "AÇIK VERİ PORTALINA GİT",
    archiveSectionTitle: "📚 TÜDİTAM Araştırma ve Okuma Arşivi",
    testButton: "Test",
    readingButton: "Okuma & Analiz",
    matrixButton: "Matris",
    matrix3dButton: "3D Matris",
    archiveButton: "Arşiv",
    videoArchiveButton: "Video Arşivi ve Sunumlar",
    workToolsTitle: "YKOS Çalışmaları ve Araçları",
    methodologyButton: "YKOS Metodolojisi",
    rootMatrixButton: "Kök Hece Matrisi",
    tamgaAtlasButton: "Damga Atlası",
    manifestoButton: "Afiş ve Manifesto Serisi",
    archiveNavLabel: "Test, okuma ve matris görünümleri",
    guestEntryBtn: "👤 KONUK & AÇIK VERİ GİRİŞİ",
    adminEntryBtn: "⚙️ YÖNETİCİ VERİ GİRİŞİ",
    opsCenterBtn: "🚀 OPERASYON MERKEZİ",
    nav: {
      home: "ANASAYFA",
      about: "HAKKIMIZDA",
      corporate: "KURUMSAL",
      methodology: "YKOS METODOLOJİSİ",
      matrix: "KÖK HECE MATRİSİ",
      atlas: "DAMGA ATLASI",
      engine: "OKUMA & ANALİZ MOTORU",
      flow: "GÖÇ & AKIŞ HARİTASI"
    },
    stats: {
      countries: "Ülkeler",
      researches: "Araştırmalar",
      tamgas: "Damgalar",
      petroglyphs: "Petroglifler",
      inscriptions: "Yazıtlar",
      sources: "Kaynaklar",
      images: "Görseller",
      atlases: "Atlaslar"
    },
    cards: [
      YKOS_2025_2026_ARCHIVE_REPORT,
      { id: "C-1", title: "ANADOLU TARİHÇESİNDE HİLAL-YILDIZ DAMGASI", desc: "Bu dosya, Hilal-Yıldız damgasının Anadolu kültür tarihindeki erken kök safhası, sembolik kozmik denge kavramını içerir.", isNew: true },
      { id: "C-2", title: "ANADOLU DAMGALARI KAPSAMINDA DEĞERLENDİRME", desc: "Anadolu damgaları kronolojisi, arkeolojik bağlamı, geometrik yapı ve kökensel ilişkileriyle veritabanında sunulmuştur.", isNew: true },
      { id: "C-3", title: "HAYAT AĞACI", desc: "Hayat Ağacı damgası Urartu botanik dikey yükseliş aksı ve tarihsel kronolojisiyle Sembol Atlası'ndadır.", isNew: true },
      { id: "C-4", title: "ÇEMBER İÇİNDE EŞ KOLLU HAÇ", desc: "Çember içinde eş kollu haç, dörtlü aks yapısı ve koruyucu çember sembolizmiyle tarihsel kronoloji kapsamındadır.", isNew: true },
      { id: "C-5", title: "(Öksökö / Çift Başlı Koruyucu Kuş)", desc: "Çift başlı kartal, Öksökö kökeni, koruyucu kuş sembolizmi ve Anadolu kök safhasındaki tarihsel kronolojisi.", isNew: true },
      { id: "C-6", title: "(Döner Çark / Dairesel Dört Kollu Form)", desc: "Çarkıfelek, döner çark yapısı, dairesel dört kollu formu ve erken Kök Safhası MÖ 6000-2000 kronolojisi.", isNew: true },
      { id: "M-1", title: "SEMBOLİK SAHİPLENME VE ADAPTASYON", desc: "Son katmanın kökeni temsil ettiği yanılgısı, Anadolu buluntularında ikonografik formlar ve epigrafik analiz.", isNew: true },
      { id: "M-2", title: "ANADOLU'NUN 12.000 YILLIK DİL VE KÜLTÜR KATMANLARI", desc: "Anadolu'nun 12.000 yıllık dil ve kültür katmanları ile epigrafik köklerin disiplinler arası haritası.", isNew: true },
      { id: "MATRIX-LINK", title: "Matrisler / Matrix Sphere", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Göbeklitepe T-Sütunu YKOS Okuması", desc: "Şanlıurfa Göbeklitepe T-Sütunları üzerindeki erken sembol ve damga morfolojisi.", isNew: false }
    ],
    verifiedItems: [
      YKOS_2025_2026_ARCHIVE_REPORT,
      { id: "M-2", title: "Anadolu'nun 12.000 Yıllık Kültür Katmanları", desc: "YKOS dil ve sembol matrisi tam metin araştırma dosyası.", tag: "KÜLLİYAT", icon: "📚" },
      { id: "M-1", title: "Sembolik Sahiplenme ve Adaptasyon", desc: "İkonografik formlar ve epigrafik katmanların tarihsel analizi.", tag: "MAKALE", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Açık Veri & Araştırma Dökümleri", desc: "Kaya resimleri, petroglifler ve yalın bulgu kayıt havuzu.", tag: "AÇIK VERİ", icon: "🌐" },
      { id: "C-1", title: "Hilal-Yıldız Damgası ve Kozmik Denge", desc: "Anadolu kaya resimlerindeki kök safha inceleme belgesi.", tag: "BİLDİRİ", icon: "📜" }
    ]
  },

  EN: {
    menu: "MENU",
    orgTitle: "YKOS",
    orgSubtitle: "Yasar Kaba Reading System & Knowledge Base",
    orgAffiliation: "An Organization of the Journalists Social Responsibility Projects Association",
    searchPlaceholder: "Search Archive or Matrix... (e.g. Gobeklitepe, YOL, Etruscan, Vol 4)",
    solutionsTitle: "YKOS SOLUTIONS & INDEXES (LIVE ARCHIVE)",
    approvedTitle: "VERIFIED CONTENT & DATA",
    publishBadge: "PUBLISHED",
    newBadge: "NEW",
    contentLink: "VIEW ➔",
    visualizeBtn: "VISUALIZE BUBBLE MATRIX →",
    openDataBtn: "GO TO OPEN DATA PORTAL",
    archiveSectionTitle: "📚 TÜDİTAM Research & Reading Archive",
    testButton: "Test",
    readingButton: "Reading & Analysis",
    matrixButton: "Matrix",
    matrix3dButton: "3D Matrix",
    archiveButton: "Archive",
    videoArchiveButton: "Video Archive & Presentations",
    workToolsTitle: "YKOS Studies & Tools",
    methodologyButton: "YKOS Methodology",
    rootMatrixButton: "Root-Syllable Matrix",
    tamgaAtlasButton: "Tamga Atlas",
    manifestoButton: "Poster & Manifesto Series",
    archiveNavLabel: "Test, reading and matrix views",
    guestEntryBtn: "👤 GUEST & OPEN DATA ENTRY",
    adminEntryBtn: "⚙️ ADMIN DATA ENTRY",
    opsCenterBtn: "🚀 OPERATIONS CENTER",
    nav: {
      home: "HOME",
      about: "ABOUT US",
      corporate: "CORPORATE",
      methodology: "YKOS METHODOLOGY",
      matrix: "ROOT SYLLABLE MATRIX",
      atlas: "TAMGA ATLAS",
      engine: "READING & ANALYSIS ENGINE",
      flow: "MIGRATION & FLOW MAP"
    },
    stats: {
      countries: "Countries",
      researches: "Researches",
      tamgas: "Tamgas",
      petroglyphs: "Petroglyphs",
      inscriptions: "Inscriptions",
      sources: "Sources",
      images: "Images",
      atlases: "Atlases"
    },
    cards: [
      { id: "C-1", title: "CRESCENT-STAR TAMGA IN ANATOLIAN HISTORY", desc: "This file includes early root phases of the Crescent-Star tamga and cosmic balance symbolism.", isNew: true },
      { id: "C-2", title: "EVALUATION OF ANATOLIAN TAMGAS", desc: "Chronology of Anatolian tamgas, archaeological context, geometry and lineage in database.", isNew: true },
      { id: "C-3", title: "TREE OF LIFE", desc: "Tree of life tamga, Urartian vertical ascent axis and chronology in the Symbol Atlas.", isNew: true },
      { id: "C-4", title: "EQUAL-ARMED CROSS IN A CIRCLE", desc: "Equal-armed cross in circle, four-axis structure and protective symbolism.", isNew: true },
      { id: "C-5", title: "(Oksoko / Double-Headed Guardian Bird)", desc: "Double-headed eagle, Oksoko origin, guardian symbolism and Anatolian root phase chronology.", isNew: true },
      { id: "C-6", title: "(Rotating Wheel / Circular Four-Arm Form)", desc: "Pinwheel, revolving circular four-arm form and early root phase 6000-2000 BC chronology.", isNew: true },
      { id: "M-1", title: "SYMBOLIC ADAPTATION & CONFUSION", desc: "The fallacy that the latest layer represents origin; iconographic forms and epigraphy.", isNew: true },
      { id: "M-2", title: "12,000-YEAR ANATOLIAN CULTURAL LAYERS", desc: "Interdisciplinary map of Anatolia's 12,000-year linguistic and cultural layers.", isNew: true },
      { id: "MATRIX-LINK", title: "Matrix Sphere 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Gobeklitepe T-Pillar YKOS Reading", desc: "Early symbol and tamga morphology on Sanliurfa Gobeklitepe T-Pillars.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12,000-Year Anatolian Cultural Layers", desc: "YKOS language and symbol matrix research documentation.", tag: "CORPUS", icon: "📚" },
      { id: "M-1", title: "Symbolic Appropriation & Adaptation", desc: "Historical analysis of iconographic forms and epigraphic layers.", tag: "ARTICLE", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Open Data & Field Findings", desc: "Petroglyphs, rock art and raw archaeological discovery archives.", tag: "OPEN DATA", icon: "🌐" },
      { id: "C-1", title: "Crescent-Star Tamga & Cosmic Balance", desc: "Root phase analysis dossier across Anatolian rock arts.", tag: "PAPER", icon: "📜" }
    ]
  },

  DE: {
    menu: "MENÜ",
    orgTitle: "YKOS",
    orgSubtitle: "Yasar Kaba Lesesystem & Wissensdatenbank",
    orgAffiliation: "Eine Organisation des Vereins für soziale Verantwortungsprojekte von Journalisten",
    searchPlaceholder: "Archiv oder Matrix durchsuchen...",
    solutionsTitle: "YKOS LÖSUNGEN UND INDEXE (LIVE-ARCHIV)",
    approvedTitle: "BESTÄTIGTE INHALTE & DATEN",
    publishBadge: "VERÖFFENTLICHT",
    newBadge: "NEU",
    contentLink: "INHALT ➔",
    visualizeBtn: "BLASENMATRIX VISUALISIEREN →",
    openDataBtn: "ZUM OPEN-DATA-PORTAL",
    archiveSectionTitle: "📚 TÜDİTAM Forschungs- und Lesearchiv",
    testButton: "Test",
    readingButton: "Lesen & Analyse",
    matrixButton: "Matrix",
    matrix3dButton: "3D-Matrix",
    archiveButton: "Archiv",
    videoArchiveButton: "Videoarchiv & Präsentationen",
    workToolsTitle: "YKOS Studien & Werkzeuge",
    methodologyButton: "YKOS Methodik",
    rootMatrixButton: "Wurzelsilbenmatrix",
    tamgaAtlasButton: "Tamga-Atlas",
    manifestoButton: "Poster- und Manifestreihe",
    archiveNavLabel: "Test-, Lese- und Matrixansichten",
    guestEntryBtn: "👤 GAST- & OPEN-DATA-EINGABE",
    adminEntryBtn: "⚙️ ADMIN-DATENEINGABE",
    opsCenterBtn: "🚀 OPERATIONSZENTRUM",
    nav: {
      home: "STARTSEITE",
      about: "ÜBER UNS",
      corporate: "ÜBER UNS",
      methodology: "YKOS METHODIK",
      matrix: "WURZELSILBEN-MATRIX",
      atlas: "TAMGA-ATLAS",
      engine: "LESE- UND ANALYSE-ENGINE",
      flow: "MIGRATIONS- & FLUSSKARTE"
    },
    stats: {
      countries: "Länder",
      researches: "Forschungen",
      tamgas: "Tamgas",
      petroglyphs: "Petroglyphen",
      inscriptions: "Inschriften",
      sources: "Quellen",
      images: "Bilder",
      atlases: "Atlanten"
    },
    cards: [
      { id: "C-1", title: "SICHELMOND-STERN TAMGA IN ANATOLIEN", desc: "Frühe Wurzelphase der Mondsichel-Stern-Tamga und Symbolik der kosmischen Balance.", isNew: true },
      { id: "C-2", title: "BEWERTUNG ANATOLISCHER TAMGAS", desc: "Chronologie anatolischer Tamgas, archäologischer Kontext und geometrische Struktur.", isNew: true },
      { id: "C-3", title: "LEBENSBAUM", desc: "Lebensbaum-Tamga, urartäische vertikale Aufstiegsachse und Chronologie im Atlas.", isNew: true },
      { id: "C-4", title: "GLEICHARMIGES KREUZ IM KREIS", desc: "Vierachsige Struktur im Kreis und Schutzsymbolik der Frühzeit.", isNew: true },
      { id: "C-5", title: "(Oksoko / Doppelköpfiger Schutzvogel)", desc: "Doppeladler, Oksoko-Ursprung und Chronologie anatolischer Schutzsymbolik.", isNew: true },
      { id: "C-6", title: "(Drehendes Rad / Vierarmige Kreisform)", desc: "Drehende Radform und Chronologie aus der Frühphase 6000-2000 v. Chr.", isNew: true },
      { id: "M-1", title: "SYMBOLIK & ADAPTIONSPROBLEME", desc: "Der Trugschluss bezüglich später Schichten und epigraphische Analyse.", isNew: true },
      { id: "M-2", title: "12.000 JAHRE KULTURSCHICHTEN ANATOLIENS", desc: "Interdisziplinäre Karte der 12.000-jährigen Sprach- und Kulturschichten.", isNew: true },
      { id: "MATRIX-LINK", title: "Matrix Kugel 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Gobeklitepe T-Pfeiler YKOS Lesung", desc: "Frühe Symbole und Tamga-Morphologie auf den T-Pfeilern von Göbeklitepe.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12.000 Jahre Kulturschichten Anatoliens", desc: "YKOS Sprach- und Symbolmatrix Forschungsdokumentation.", tag: "SAMMLUNG", icon: "📚" },
      { id: "M-1", title: "Symbolische Aneignung & Adaption", desc: "Historische Analyse ikonographischer Formen und Epigraphik.", tag: "ARTIKEL", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Open Data & Feldfunde", desc: "Archiv für Felsbilder, Petroglyphen und archäologische Funde.", tag: "OPEN DATA", icon: "🌐" },
      { id: "C-1", title: "Mondsichel-Stern & Kosmische Balance", desc: "Forschungsdossier zur frühen anatolischen Felsbildsymbolik.", tag: "BERICHT", icon: "📜" }
    ]
  },

  FR: {
    menu: "MENU",
    orgTitle: "YKOS",
    orgSubtitle: "Système de Lecture Yasar Kaba & Base de Connaissances",
    orgAffiliation: "Une organisation de l'Association des projets de responsabilité sociale des journalistes",
    searchPlaceholder: "Rechercher dans les archives ou la matrice...",
    solutionsTitle: "SOLUTIONS ET INDEX YKOS (ARCHIVE EN DIRECT)",
    approvedTitle: "CONTENU ET DONNÉES VÉRIFIÉS",
    publishBadge: "PUBLIÉ",
    newBadge: "NOUVEAU",
    contentLink: "VOIR ➔",
    visualizeBtn: "VISUALISER LA MATRICE →",
    openDataBtn: "ALLER AU PORTAIL DE DONNÉES OUVERTES",
    archiveSectionTitle: "📚 Archives de recherche et de lecture TÜDİTAM",
    testButton: "Test",
    readingButton: "Lecture & analyse",
    matrixButton: "Matrice",
    matrix3dButton: "Matrice 3D",
    archiveButton: "Archives",
    videoArchiveButton: "Archives vidéo et présentations",
    workToolsTitle: "Études et outils YKOS",
    methodologyButton: "Méthodologie YKOS",
    rootMatrixButton: "Matrice des syllabes racines",
    tamgaAtlasButton: "Atlas des tamgas",
    manifestoButton: "Série d’affiches et de manifestes",
    archiveNavLabel: "Vues test, lecture et matrice",
    guestEntryBtn: "👤 ENTRÉE INVITÉ & DONNÉES",
    adminEntryBtn: "⚙️ ENTRÉE ADMIN",
    opsCenterBtn: "🚀 CENTRE DES OPÉRATIONS",
    nav: {
      home: "ACCUEIL",
      about: "À PROPOS",
      corporate: "INSTITUTIONNEL",
      methodology: "MÉTHODOLOGIE YKOS",
      matrix: "MATRICE DES RACINES",
      atlas: "ATLAS DES TAMGAS",
      engine: "MOTEUR DE LECTURE ET D'ANALYSE",
      flow: "CARTE DES MIGRATIONS"
    },
    stats: {
      countries: "Pays",
      researches: "Recherches",
      tamgas: "Tamgas",
      petroglyphs: "Pétroglyphes",
      inscriptions: "Inscriptions",
      sources: "Sources",
      images: "Images",
      atlases: "Atlas"
    },
    cards: [
      { id: "C-1", title: "TAMGA CROISSANT-ÉTOILE DANS L'HISTOIRE", desc: "Phase racinaire précoce et symbolisme de l'équilibre cosmique.", isNew: true },
      { id: "C-2", title: "ÉVALUATION DES TAMGAS D'ANATOLIE", desc: "Chronologie, contexte archéologique et structure géométrique.", isNew: true },
      { id: "C-3", title: "ARBRE DE VIE", desc: "Tamga de l'arbre de vie et axe vertical urartéen dans l'Atlas.", isNew: true },
      { id: "C-4", title: "CROIX ÉQUILATÉRALE DANS UN CERCLE", desc: "Structure à quatre axes et symbolisme protecteur.", isNew: true },
      { id: "C-5", title: "(Oksoko / Oiseau Gardien Bicéphale)", desc: "Aigle bicéphale, origine et chronologie protectrice.", isNew: true },
      { id: "C-6", title: "(Roue Tournante / Forme Circulaire)", desc: "Forme circulaire à quatre bras, chronologie 6000-2000 av. J.-C.", isNew: true },
      { id: "M-1", title: "ADAPTATION SYMBOLIQUE", desc: "L'illusion de l'origine de la couche tardive et analyse épigraphique.", isNew: true },
      { id: "M-2", title: "12 000 ANS DE COUCHES CULTURELLES", desc: "Carte interdisciplinaire des couches linguistiques d'Anatolie.", isNew: true },
      { id: "MATRIX-LINK", title: "Sphère Matricielle 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Lecture YKOS des Piliers T de Göbeklitepe", desc: "Morphologie des symboles précoces à Göbeklitepe.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12 000 ans de couches culturelles", desc: "Documentation de recherche de la matrice linguistique YKOS.", tag: "CORPUS", icon: "📚" },
      { id: "M-1", title: "Appropriation symbolique & Adaptation", desc: "Analyse historique des formes iconographiques.", tag: "ARTICLE", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Données Ouvertes & Trouvailles", desc: "Archives de pétroglyphes et découvertes archéologiques.", tag: "DONNÉES", icon: "🌐" },
      { id: "C-1", title: "Croissant-Étoile & Équilibre Cosmique", desc: "Dossier de recherche sur l'art rupestre anatolien.", tag: "RAPPORT", icon: "📜" }
    ]
  },

  ES: {
    menu: "MENÚ",
    orgTitle: "YKOS",
    orgSubtitle: "Sistema de Lectura Yasar Kaba y Base de Conocimiento",
    orgAffiliation: "Una organización de la Asociación de Proyectos de Responsabilidad Social de Periodistas",
    searchPlaceholder: "Buscar en el archivo o matriz...",
    solutionsTitle: "SOLUCIÓN E ÍNDICES YKOS (ARCHIVO EN VIVO)",
    approvedTitle: "CONTENIDO Y DATOS VERIFICADOS",
    publishBadge: "PUBLICADO",
    newBadge: "NUEVO",
    contentLink: "VER ➔",
    visualizeBtn: "VISUALIZAR MATRIZ →",
    openDataBtn: "IR AL PORTAL DE DATOS ABIERTOS",
    archiveSectionTitle: "📚 Archivo de investigación y lectura TÜDİTAM",
    testButton: "Prueba",
    readingButton: "Lectura y análisis",
    matrixButton: "Matriz",
    matrix3dButton: "Matriz 3D",
    archiveButton: "Archivo",
    videoArchiveButton: "Archivo de video y presentaciones",
    workToolsTitle: "Estudios y herramientas YKOS",
    methodologyButton: "Metodología YKOS",
    rootMatrixButton: "Matriz de sílabas raíz",
    tamgaAtlasButton: "Atlas de tamgas",
    manifestoButton: "Serie de carteles y manifiestos",
    archiveNavLabel: "Vistas de prueba, lectura y matriz",
    guestEntryBtn: "👤 ENTRADA DE INVITADO",
    adminEntryBtn: "⚙️ ENTRADA DE ADMIN",
    opsCenterBtn: "🚀 CENTRO DE OPERACIONES",
    nav: {
      home: "INICIO",
      about: "ACERCA DE",
      corporate: "CORPORATIVO",
      methodology: "METODOLOGÍA YKOS",
      matrix: "MATRIZ DE RAÍCES",
      atlas: "ATLAS DE TAMGAS",
      engine: "MOTOR DE LECTURA Y ANÁLISIS",
      flow: "MAPA DE MIGRACIÓN"
    },
    stats: {
      countries: "Países",
      researches: "Investigaciones",
      tamgas: "Tamgas",
      petroglyphs: "Petroglifos",
      inscriptions: "Inscripciones",
      sources: "Fuentes",
      images: "Imágenes",
      atlases: "Atlas"
    },
    cards: [
      { id: "C-1", title: "TAMGA LUNA-ESTRELLA EN ANATOLIA", desc: "Fase temprana de raíz y simbolismo del equilibrio cósmico.", isNew: true },
      { id: "C-2", title: "EVALUACIÓN DE TAMGAS ANATÓLICAS", desc: "Cronología de tamgas, contexto arqueológico y estructura geométrica.", isNew: true },
      { id: "C-3", title: "ÁRBOL DE LA VIDA", desc: "Tamga del árbol de la vida y eje vertical urartiano en el Atlas.", isNew: true },
      { id: "C-4", title: "CRUZ EQUILÁTERA EN CÍRCULO", desc: "Estructura de cuatro ejes y simbolismo protector.", isNew: true },
      { id: "C-5", title: "(Oksoko / Pave Guardián Bicéfalo)", desc: "Águila bicéfala, origen y cronología de la protección.", isNew: true },
      { id: "C-6", title: "(Rueda Giratoria / Forma de Cuatro Brazos)", desc: "Forma circular y cronología de la fase temprana 6000-2000 a.C.", isNew: true },
      { id: "M-1", title: "ADAPTACIÓN SIMBÓLICA Y CONFUSIÓN", desc: "La falacia de la capa tardía y el análisis epigráfico.", isNew: true },
      { id: "M-2", title: "12,000 AÑOS DE CAPAS CULTURALES", desc: "Mapa interdisciplinario de las capas lingüísticas de Anatolia.", isNew: true },
      { id: "MATRIX-LINK", title: "Esfera de Matriz 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Lectura YKOS de Pilares T en Göbeklitepe", desc: "Morfología de símbolos tempranos en Göbeklitepe.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12,000 Años de Capas Culturales", desc: "Documentación de investigación de la matriz YKOS.", tag: "CORPUS", icon: "📚" },
      { id: "M-1", title: "Apropiación Simbólica y Adaptación", desc: "Análisis histórico de formas iconográficas.", tag: "ARTÍCULO", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Datos Abiertos y Descubrimientos", desc: "Archivo de petroglifos y hallazgos arqueológicos.", tag: "DATOS ABIERTOS", icon: "🌐" },
      { id: "C-1", title: "Luna-Estrella y Balance Cósmico", desc: "Dossier de análisis en el arte rupestre.", tag: "INFORME", icon: "📜" }
    ]
  },

  IT: {
    menu: "MENU",
    orgTitle: "YKOS",
    orgSubtitle: "Sistema di Lettura Yasar Kaba e Base di Conoscenza",
    orgAffiliation: "Un'organizzazione dell'Associazione dei Progetti di Responsabilità Sociale dei Giornalisti",
    searchPlaceholder: "Cerca nell'archivio o nella matrice...",
    solutionsTitle: "SOLUZIONI E INDICI YKOS (ARCHIVIO LIVE)",
    approvedTitle: "CONTENUTI E DATI VERIFICATI",
    publishBadge: "PUBBLICATO",
    newBadge: "NUOVO",
    contentLink: "VISUALIZZA ➔",
    visualizeBtn: "VISUALIZZA MATRICE →",
    openDataBtn: "VAI AL PORTALE OPEN DATA",
    archiveSectionTitle: "📚 Archivio di ricerca e lettura TÜDİTAM",
    testButton: "Test",
    readingButton: "Lettura e analisi",
    matrixButton: "Matrice",
    matrix3dButton: "Matrice 3D",
    archiveButton: "Archivio",
    videoArchiveButton: "Archivio video e presentazioni",
    workToolsTitle: "Studi e strumenti YKOS",
    methodologyButton: "Metodologia YKOS",
    rootMatrixButton: "Matrice delle sillabe radice",
    tamgaAtlasButton: "Atlante dei tamga",
    manifestoButton: "Serie di poster e manifesti",
    archiveNavLabel: "Viste test, lettura e matrice",
    guestEntryBtn: "👤 ACCESSO OSPITE",
    adminEntryBtn: "⚙️ ACCESSO ADMIN",
    opsCenterBtn: "🚀 CENTRO OPERATIVO",
    nav: {
      home: "HOME",
      about: "CHI SIAMO",
      corporate: "AZIENDALE",
      methodology: "METODOLOGIA YKOS",
      matrix: "MATRICE DELLE RADICI",
      atlas: "ATLANTE DEI TAMGA",
      engine: "MOTORE DI LETTURA E ANALISI",
      flow: "MAPPA DELLE MIGRAZIONI"
    },
    stats: {
      countries: "Paesi",
      researches: "Ricerche",
      tamgas: "Tamga",
      petroglyphs: "Petroglifi",
      inscriptions: "Iscrizioni",
      sources: "Fonti",
      images: "Immagini",
      atlases: "Atlanti"
    },
    cards: [
      { id: "C-1", title: "IL TAMGA MEZZALUNA-STELLA NELLA STORIA", desc: "Fase radicale precoce e simbolismo dell'equilibrio cosmico.", isNew: true },
      { id: "C-2", title: "VALUTAZIONE DEI TAMGA ANATOLICI", desc: "Cronologia, contesto archeologico e struttura geometrica.", isNew: true },
      { id: "C-3", title: "ALBERO DELLA VITA", desc: "Tamga dell'albero della vita e asse verticale urarteo nell'Atlante.", isNew: true },
      { id: "C-4", title: "CROCE EQUILATERA IN UN CERCHIO", desc: "Struttura a quattro assi e simbolismo protettivo.", isNew: true },
      { id: "C-5", title: "(Oksoko / Uccello Guardiano Bicefalo)", desc: "Aquila bicefala, origine e cronologia protettiva.", isNew: true },
      { id: "C-6", title: "(Ruota Girevole / Forma a Quattro Braccia)", desc: "Forma circolare e cronologia della fase iniziale 6000-2000 a.C.", isNew: true },
      { id: "M-1", title: "ADATTAMENTO SIMBOLICO E CONFUSIONE", desc: "L'illusione dello strato tardivo e analisi epigrafica.", isNew: true },
      { id: "M-2", title: "12.000 ANNI DI STRATI CULTURALI", desc: "Mappa interdisciplinare degli strati linguistici dell'Anatolia.", isNew: true },
      { id: "MATRIX-LINK", title: "Sfera Matrice 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Lettura YKOS dei Pilastri T di Göbeklitepe", desc: "Morfologia dei simboli precoci a Göbeklitepe.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12.000 anni di strati culturali", desc: "Documentazione di ricerca della matrice linguistica YKOS.", tag: "CORPUS", icon: "📚" },
      { id: "M-1", title: "Appropriazione simbolica e adattamento", desc: "Analisi storica delle forme iconografiche.", tag: "ARTICOLO", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Open Data e Reperti", desc: "Archivio di petroglifi e scoperte archeologiche.", tag: "OPEN DATA", icon: "🌐" },
      { id: "C-1", title: "Mezzaluna-Stella e Bilanciamento Cosmico", desc: "Dossier di ricerca sull'arte rupestre.", tag: "RAPPORTO", icon: "📜" }
    ]
  },

  JA: {
    menu: "メニュー",
    orgTitle: "YKOS",
    orgSubtitle: "ヤシャル・カバ読解システム＆知識ベース",
    orgAffiliation: "ジャーナリスト社会貢献プロジェクト協会組織",
    searchPlaceholder: "アーカイブまたはマトリックスを検索...",
    solutionsTitle: "YKOS ソリューション＆インデックス (ライブアーカイブ)",
    approvedTitle: "検証済みコンテンツ＆データ",
    publishBadge: "公開済み",
    newBadge: "新着",
    contentLink: "表示 ➔",
    visualizeBtn: "バブルマトリックスを表示 →",
    openDataBtn: "オープンデータポータルへ",
    archiveSectionTitle: "📚 TÜDİTAM 調査・読書アーカイブ",
    testButton: "テスト",
    readingButton: "読解・分析",
    matrixButton: "マトリックス",
    matrix3dButton: "3Dマトリックス",
    archiveButton: "アーカイブ",
    videoArchiveButton: "動画アーカイブと発表",
    workToolsTitle: "YKOSの研究とツール",
    methodologyButton: "YKOS方法論",
    rootMatrixButton: "語根音節マトリックス",
    tamgaAtlasButton: "タムガ・アトラス",
    manifestoButton: "ポスター・マニフェストシリーズ",
    archiveNavLabel: "テスト・読解・マトリックス表示",
    guestEntryBtn: "👤 ゲスト＆オープンデータ入力",
    adminEntryBtn: "⚙️ 管理者データ入力",
    opsCenterBtn: "🚀 運営センター",
    nav: {
      home: "ホーム",
      about: "私たちについて",
      corporate: "組織概要",
      methodology: "YKOS 方法論",
      matrix: "語根音節マトリックス",
      atlas: "タムガアトラス",
      engine: "読解・分析エンジン",
      flow: "移動・系譜マップ"
    },
    stats: {
      countries: "国・地域",
      researches: "研究",
      tamgas: "タムガ",
      petroglyphs: "岩壁画",
      inscriptions: "碑文",
      sources: "資料",
      images: "画像",
      atlases: "アトラス"
    },
    cards: [
      { id: "C-1", title: "アナトリアの三日月・星タムガ", desc: "三日月・星タムガの初期根源段階と宇宙調和の象徴主義。", isNew: true },
      { id: "C-2", title: "アナトリア・タムガの評価", desc: "タムガの年代学、考古学的文脈、幾何学的構造のデータベース。", isNew: true },
      { id: "C-3", title: "生命の木", desc: "生命の木タムガ、ウラルトゥの垂直上昇軸とアトラスの年代学。", isNew: true },
      { id: "C-4", title: "円内の等腕十字", desc: "円内の4軸構造と護符的象徴主義。", isNew: true },
      { id: "C-5", title: "(オクソコ / 双頭の守護鳥)", desc: "双頭の鷲、オクソコ起源と初期保護象徴の年代学。", isNew: true },
      { id: "C-6", title: "(回転ホイール / 円形4本腕の形態)", desc: "回転車輪状の形態と紀元前6000〜2000年の初期年代学。", isNew: true },
      { id: "M-1", title: "象徴的適応と混同", desc: "後代層が原初を表すという誤謬と金石文分析。", isNew: true },
      { id: "M-2", title: "アナトリア12,000年の言語・文化層", desc: "アナトリアの12,000年にわたる言語・文化的層の学際的地図。", isNew: true },
      { id: "MATRIX-LINK", title: "3Dマトリックススフィア", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "ギョベクリ・テペ T字柱 YKOS読解", desc: "ギョベクリ・テペのT字柱における初期シンボルとタムガの形態学。", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "アナトリア12,000年の文化層", desc: "YKOS言語・シンボルマトリックスの全文研究ドキュメント。", tag: "コーパス", icon: "📚" },
      { id: "M-1", title: "象徴的収奪と適応", desc: "図像形式と碑文層の歴史的分析。", tag: "論文", icon: "🏛️" },
      { id: "ACIK-VERI", title: "オープンデータ＆現地発見物", desc: "岩壁画、ペトログリフ、考古学資料のアーカイブ。", tag: "オープンデータ", icon: "🌐" },
      { id: "C-1", title: "三日月・星タムガと宇宙の調和", desc: "アナトリア岩壁画における根源段階の調査報告。", tag: "報告書", icon: "📜" }
    ]
  },

  ZH: {
    menu: "菜单",
    orgTitle: "YKOS",
    orgSubtitle: "亚沙尔·卡巴阅读系统与知识库",
    orgAffiliation: "记者社会责任项目协会组织",
    searchPlaceholder: "在档案或矩阵中搜索...",
    solutionsTitle: "YKOS 解决方案与索引（实时档案）",
    approvedTitle: "已验证内容与数据",
    publishBadge: "已发布",
    newBadge: "新",
    contentLink: "查看 ➔",
    visualizeBtn: "可视化气泡矩阵 →",
    openDataBtn: "前往开放数据门户",
    archiveSectionTitle: "📚 TÜDİTAM 研究与阅读档案",
    testButton: "测试",
    readingButton: "阅读与分析",
    matrixButton: "矩阵",
    matrix3dButton: "3D矩阵",
    archiveButton: "档案",
    videoArchiveButton: "视频档案与演示",
    workToolsTitle: "YKOS研究与工具",
    methodologyButton: "YKOS方法论",
    rootMatrixButton: "词根音节矩阵",
    tamgaAtlasButton: "Tamga图集",
    manifestoButton: "海报与宣言系列",
    archiveNavLabel: "测试、阅读和矩阵视图",
    guestEntryBtn: "👤 访客与开放数据录入",
    adminEntryBtn: "⚙️ 管理员数据录入",
    opsCenterBtn: "🚀 运营中心",
    nav: {
      home: "首页",
      about: "关于我们",
      corporate: "机构",
      methodology: "YKOS 方法论",
      matrix: "词根音节矩阵",
      atlas: "图腾符号图集",
      engine: "阅读与分析引擎",
      flow: "迁移与流向图"
    },
    stats: {
      countries: "国家",
      researches: "研究",
      tamgas: "图腾符号",
      petroglyphs: "岩画",
      inscriptions: "铭文",
      sources: "来源",
      images: "图片",
      atlases: "图集"
    },
    cards: [
      { id: "C-1", title: "安纳托利亚历史中的新月-星星图腾", desc: "新月星星图腾的早期根源阶段与宇宙平衡象征意义。", isNew: true },
      { id: "C-2", title: "安纳托利亚图腾评估", desc: "图腾年代学、考古背景、几何结构与渊源关系。", isNew: true },
      { id: "C-3", title: "生命之树", desc: "生命之树图腾、乌拉尔图垂直上升轴及符号图集年代学。", isNew: true },
      { id: "C-4", title: "圆圈内的等臂十字", desc: "四轴结构与保护性圆圈象征意义。", isNew: true },
      { id: "C-5", title: "(奥克索科 / 双头守护神鸟)", desc: "双头鹰、奥克索科起源及保护象征年代学。", isNew: true },
      { id: "C-6", title: "(旋转车轮 / 圆形四臂形态)", desc: "车轮转动形态及公元前6000-2000年早期年代学。", isNew: true },
      { id: "M-1", title: "象征性归属与适应", desc: "将晚期层视为源头的谬误与金石铭文分析。", isNew: true },
      { id: "M-2", title: "安纳托利亚 12,000 年语言与文化层", desc: "安纳托利亚 12,000 年语言文化层的跨学科地图。", isNew: true },
      { id: "MATRIX-LINK", title: "3D矩阵球", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "哥贝克力石阵 T 形柱 YKOS 解读", desc: "哥贝克力石阵早期符号与图腾形态学。", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "安纳托利亚 12,000 年文化层", desc: "YKOS 语言与符号矩阵全文研究文档。", tag: "文集", icon: "📚" },
      { id: "M-1", title: "象征性占用与适应", desc: "图像形式与铭文层的历史分析。", tag: "文章", icon: "🏛️" },
      { id: "ACIK-VERI", title: "开放数据与实地发现", desc: "岩画、岩刻及原始考古发现档案馆。", tag: "开放数据", icon: "🌐" },
      { id: "C-1", title: "新月星星图腾与宇宙平衡", desc: "安纳托利亚岩画根源阶段考察报告。", tag: "论文", icon: "📜" }
    ]
  },

  RU: {
    menu: "МЕНЮ",
    orgTitle: "YKOS",
    orgSubtitle: "Система чтения Яшара Кабы и База знаний",
    orgAffiliation: "Организация Ассоциации проектов социальной ответственности журналистов",
    searchPlaceholder: "Поиск в архиве или матрице...",
    solutionsTitle: "РЕШЕНИЯ И ИНДЕКСЫ YKOS (ЖИВОЙ АРХИВ)",
    approvedTitle: "ПРОВЕРЕННЫЙ КОНТЕНТ И ДАННЫЕ",
    publishBadge: "ОПУБЛИКОВАНО",
    newBadge: "НОВОЕ",
    contentLink: "СМОТРЕТЬ ➔",
    visualizeBtn: "ВИЗУАЛИЗАЦИЯ МАТРИЦЫ →",
    openDataBtn: "ПЕРЕЙТИ В ПОРТАЛ ОТКРЫТЫХ ДАННЫХ",
    archiveSectionTitle: "📚 Архив исследований и чтения TÜDİTAM",
    testButton: "Тест",
    readingButton: "Чтение и анализ",
    matrixButton: "Матрица",
    matrix3dButton: "3D-матрица",
    archiveButton: "Архив",
    videoArchiveButton: "Видеоархив и презентации",
    workToolsTitle: "Исследования и инструменты YKOS",
    methodologyButton: "Методология YKOS",
    rootMatrixButton: "Матрица корневых слогов",
    tamgaAtlasButton: "Атлас тамга",
    manifestoButton: "Серия плакатов и манифестов",
    archiveNavLabel: "Режимы теста, чтения и матрицы",
    guestEntryBtn: "👤 ГОСТЕВОЙ ВВОД ДАННЫХ",
    adminEntryBtn: "⚙️ ВХОД ДЛЯ АДМИНИСТРАТОРА",
    opsCenterBtn: "🚀 ОПЕРАЦИОННЫЙ ЦЕНТР",
    nav: {
      home: "ГЛАВНАЯ",
      about: "О НАС",
      corporate: "О ЦЕНТРЕ",
      methodology: "МЕТОДОЛОГИЯ YKOS",
      matrix: "МАТРИЦА КОРНЕВЫХ СЛОГОВ",
      atlas: "АТЛАС ТАМГ",
      engine: "МОДУЛЬ ЧТЕНИЯ И АНАЛИЗА",
      flow: "КАРТА МИГРАЦИЙ"
    },
    stats: {
      countries: "Страны",
      researches: "Исследования",
      tamgas: "Тамги",
      petroglyphs: "Петроглифы",
      inscriptions: "Надписи",
      sources: "Источники",
      images: "Изображения",
      atlases: "Атласы"
    },
    cards: [
      { id: "C-1", title: "ТАМГА ПОЛУМЕСЯЦ-ЗВЕЗДА В ИСТОРИИ АНАТОЛИИ", desc: "Ранняя фаза происхождения символа полумесяца со звездой и концепция космического баланса.", isNew: true },
      { id: "C-2", title: "АНАЛИЗ АНАТОЛИЙСКИХ ТАМГ", desc: "Хронология анатолийских тамг, археологический контекст и геометрическая структура.", isNew: true },
      { id: "C-3", title: "ДРЕВО ЖИЗНИ", desc: "Тамга Древа Жизни, урартская ось вертикального восхождения и хронология в Атласе.", isNew: true },
      { id: "C-4", title: "РАВНОКОНЕЧНЫЙ КРЕСТ В КРУГЕ", desc: "Четырехосевая структура в круге и защитная символика древней эпохи.", isNew: true },
      { id: "C-5", title: "(Оксоко / Двуглавая Птица-Хранитель)", desc: "Двуглавый орел, происхождение Оксоко и хронология защитной символики.", isNew: true },
      { id: "C-6", title: "(Вращающееся Колесо / Четырехрукая Форма)", desc: "Вращающаяся круговая форма и хронология 6000-2000 гг. до н.э.", isNew: true },
      { id: "M-1", title: "СИМВОЛИЧЕСКАЯ АДАПТАЦИЯ И ПУТАНИЦА", desc: "Заблуждение о том, что поздний слой представляет происхождение; эпиграфика.", isNew: true },
      { id: "M-2", title: "12 000 ЛЕТ КУЛЬТУРНЫХ СЛОЕВ АНАТОЛИИ", desc: "Междисциплинарная карта 12 000-летних языковых и культурных слоев Анатолии.", isNew: true },
      { id: "MATRIX-LINK", title: "Сфера Матрицы 3D", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "Чтение Т-Колонн Гебекли-Тепе YKOS", desc: "Морфология ранних символов и тамг на Т-образных колоннах Гебекли-Тепе.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "12 000 лет культурных слоев Анатолии", desc: "Исследовательский документ языковой и символической матрицы YKOS.", tag: "СБОРНИК", icon: "📚" },
      { id: "M-1", title: "Символическое присвоение и адаптация", desc: "Исторический анализ иконографических форм и эпиграфики.", tag: "СТАТЬЯ", icon: "🏛️" },
      { id: "ACIK-VERI", title: "Открытые данные и полевые находки", desc: "Архив наскальных рисунков, петроглифов и находок.", tag: "ОТКРЫТЫЕ ДАННЫЕ", icon: "🌐" },
      { id: "C-1", title: "Тамга Полумесяц-Звезда и Космос", desc: "Документ исследования ранней наскальной символики Анатолии.", tag: "ДОКЛАД", icon: "📜" }
    ]
  },

  AR: {
    menu: "القائمة",
    orgTitle: "YKOS",
    orgSubtitle: "نظام قراءة يشار كابا وقاعدة المعرفة",
    orgAffiliation: "منظمة جمعية مشاريع المسؤولية الاجتماعية للصحفيين",
    searchPlaceholder: "البحث في الأرشيف أو المصفوفة...",
    solutionsTitle: "حلول وفهارس YKOS (الأرشيف المباشر)",
    approvedTitle: "المحتوى والبيانات المُتحقق منها",
    publishBadge: "منشور",
    newBadge: "جديد",
    contentLink: "عرض ➔",
    visualizeBtn: "تصور مصفوفة الفقاعات →",
    openDataBtn: "الذهاب إلى بوابة البيانات المفتوحة",
    archiveSectionTitle: "📚 أرشيف TÜDİTAM للبحث والقراءة",
    testButton: "اختبار",
    readingButton: "قراءة وتحليل",
    matrixButton: "مصفوفة",
    matrix3dButton: "مصفوفة ثلاثية الأبعاد",
    archiveButton: "الأرشيف",
    videoArchiveButton: "أرشيف الفيديو والعروض",
    workToolsTitle: "دراسات وأدوات YKOS",
    methodologyButton: "منهجية YKOS",
    rootMatrixButton: "مصفوفة المقاطع الجذرية",
    tamgaAtlasButton: "أطلس التامغا",
    manifestoButton: "سلسلة الملصقات والبيانات",
    archiveNavLabel: "واجهات الاختبار والقراءة والمصفوفة",
    guestEntryBtn: "👤 دخول الضيف والبيانات",
    adminEntryBtn: "⚙️ دخول المسؤول",
    opsCenterBtn: "🚀 مركز العمليات",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      corporate: "المؤسسة",
      methodology: "منهجية YKOS",
      matrix: "مصفوفة الجذور",
      atlas: "أطلس الرموز",
      engine: "محرك القراءة والتحليل",
      flow: "خريطة التدفق والهجرة"
    },
    stats: {
      countries: "الدول",
      researches: "الأبحاث",
      tamgas: "الرموز (Tamgas)",
      petroglyphs: "النقوش الصخرية",
      inscriptions: "الكتابات",
      sources: "المصادر",
      images: "الصور",
      atlases: "الأطلس"
    },
    cards: [
      { id: "C-1", title: "رمز الهلال والنجمة في تاريخ الأناضول", desc: "المرحلة الجذرية المبكرة لرمز الهلال والنجمة ورمزية التوازن الكوني.", isNew: true },
      { id: "C-2", title: "تقييم رموز الأناضول", desc: "تسلسل زمني لرموز الأناضول والسياق الأثري والهندسة.", isNew: true },
      { id: "C-3", title: "شجرة الحياة", desc: "رمز شجرة الحياة ومحور الصعود العمودي الأورارتي في أطلس الرموز.", isNew: true },
      { id: "C-4", title: "الصليب المتساوي الأذرع في دائرة", desc: "هيكل ذو أربعة محاور في دائرة والرمزية الوقائية.", isNew: true },
      { id: "C-5", title: "(أكسوكو / الطائر الحارس ذو الرأسين)", desc: "النسر ذو الرأسين وأصل أكسوكو والكرونولوجيا المبكرة.", isNew: true },
      { id: "C-6", title: "(العجلة الدوارة / الشكل الدائري)", desc: "شكل العجلة الدوارة وتسلسل زمني مبكر 6000-2000 قبل الميلاد.", isNew: true },
      { id: "M-1", title: "التكيف الرمزي والالتباس", desc: "مغالطة أن الطبقة المتأخرة تمثل الأصل والتحليل الإبيغرافي.", isNew: true },
      { id: "M-2", title: "طبقات الأناضول اللغوية والثقافية (12 ألف عام)", desc: "خريطة متعددة التخصصات للطبقات اللغوية والثقافية في الأناضول.", isNew: true },
      { id: "MATRIX-LINK", title: "نطاق المصفوفة ثلاثي الأبعاد", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "قراءة YKOS لأعمدة غوبكلي تبه T", desc: "مورفولوجيا الرموز المبكرة على أعمدة غوبكلي تبه.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "طبقات الأناضول الثقافية (12 ألف عام)", desc: "توثيق بحث مصفوفة اللغة والرموز لـ YKOS.", tag: "المجلد", icon: "📚" },
      { id: "M-1", title: "الاستحواذ الرمزي والتكيف", desc: "التحليل التاريخي للأشكال الأيقونية.", tag: "مقال", icon: "🏛️" },
      { id: "ACIK-VERI", title: "البيانات المفتوحة والاكتشافات", desc: "أرشيف النقوش الصخرية والاكتشافات الأثرية.", tag: "بيانات مفتوحة", icon: "🌐" },
      { id: "C-1", title: "الهلال والنجمة والتوازن الكوني", desc: "ملف بحثي حول رموز فنون الصخور الأناضولية.", tag: "ورقة بحثية", icon: "📜" }
    ]
  },

  FA: {
    menu: "منو",
    orgTitle: "YKOS",
    orgSubtitle: "سیستم خوانش یاشار کابا و پایگاه دانش",
    orgAffiliation: "سازمانی از انجمن پروژه‌های مسئولیت اجتماعی روزنامه‌نگاران",
    searchPlaceholder: "جستجو در آرشیو یا ماتریس...",
    solutionsTitle: "راه حل ها و شاخص های YKOS (آرشیو زنده)",
    approvedTitle: "محتوا و داده های تایید شده",
    publishBadge: "منتشر شده",
    newBadge: "جدید",
    contentLink: "مشاهده ➔",
    visualizeBtn: "تجسم ماتریس حباب →",
    openDataBtn: "برو به پورتال داده های باز",
    archiveSectionTitle: "📚 آرشیو پژوهش و مطالعه TÜDİTAM",
    testButton: "آزمون",
    readingButton: "خوانش و تحلیل",
    matrixButton: "ماتریس",
    matrix3dButton: "ماتریس سه‌بعدی",
    archiveButton: "بایگانی",
    videoArchiveButton: "بایگانی ویدئو و ارائه‌ها",
    workToolsTitle: "پژوهش‌ها و ابزارهای YKOS",
    methodologyButton: "روش‌شناسی YKOS",
    rootMatrixButton: "ماتریس هجاهای ریشه",
    tamgaAtlasButton: "اطلس تامغا",
    manifestoButton: "مجموعه پوستر و بیانیه",
    archiveNavLabel: "نمای آزمون، خوانش و ماتریس",
    guestEntryBtn: "👤 ورود مهمان و داده های باز",
    adminEntryBtn: "⚙️ ورود مدیر",
    opsCenterBtn: "🚀 مرکز عملیات",
    nav: {
      home: "خانه",
      about: "درباره ما",
      corporate: "سازمانی",
      methodology: "روش‌شناسی YKOS",
      matrix: "ماتریس ریشه هجا",
      atlas: "اطلس تامگا",
      engine: "موتور خوانش و تحلیل",
      flow: "نقشه مهاجرت و جریان"
    },
    stats: {
      countries: "کشورها",
      researches: "پژوهش‌ها",
      tamgas: "تامگاها",
      petroglyphs: "سنگ‌نگاره‌ها",
      inscriptions: "کتیبه‌ها",
      sources: "منابع",
      images: "تصاویر",
      atlases: "اطلس‌ها"
    },
    cards: [
      { id: "C-1", title: "تامگای هلال-ستاره در تاریخ آناتولی", desc: "فاز ریشه‌ای اولیه تامگای هلال و ستاره و نمادگرایی تعادل کیهانی.", isNew: true },
      { id: "C-2", title: "ارزیابی تامگاهای آناتولی", desc: "گاه‌شماری تامگاها، زمینه باستان‌شناسی، ساختار هندسی و تبارشناسی.", isNew: true },
      { id: "C-3", title: "درخت زندگی", desc: "تامگای درخت زندگی، محور صعود عمودی اورارتویی و گاه‌شماری در اطلس.", isNew: true },
      { id: "C-4", title: "صلیب هم‌بازو در دایره", desc: "ساختار چهار محوره در دایره و نمادگرایی محافظتی.", isNew: true },
      { id: "C-5", title: "(اکسوکو / پرنده نگهبان دو سر)", desc: "عقاب دو سر، منشاء اکسوکو و گاه‌شماری نماد محافظتی.", isNew: true },
      { id: "C-6", title: "(چرخ چرخان / فرم چهار بازوی دایره‌ای)", desc: "فرم چرخ چرخان و گاه‌شماری فاز اولیه ۶۰۰۰-۲۰۰۰ پیش از میلاد.", isNew: true },
      { id: "M-1", title: "اقتباس نمادین و انطباق", desc: "این اشتباه که لایه متاخر نماینده ریشه است و تحلیل کتیبه‌شناسی.", isNew: true },
      { id: "M-2", title: "لایه‌های زبانی و فرهنگی ۱۲۰۰۰ ساله آناتولی", desc: "نقشه میان‌رشته‌ای لایه‌های زبانی و فرهنگی ۱۲۰۰۰ ساله آناتولی.", isNew: true },
      { id: "MATRIX-LINK", title: "کره ماتریس سه بعدی", desc: "https://ykos-kure.vercel.app/", isMatrixCard: true },
      { id: "M-8", title: "خوانش YKOS ستون‌های T گوبکلی‌تپه", desc: "ریخت‌شناسی علائم اولیه و تامگاها روی ستون‌های گوبکلی‌تپه.", isNew: false }
    ],
    verifiedItems: [
      { id: "M-2", title: "لایه‌های فرهنگی ۱۲۰۰۰ ساله آناتولی", desc: "مستندات پژوهشی ماتریس زبان و نماد YKOS.", tag: "مجموعه", icon: "📚" },
      { id: "M-1", title: "تصاحب نمادین و انطباق", desc: "تحلیل تاریخی فرم‌های شمایل‌نگاری.", tag: "مقاله", icon: "🏛️" },
      { id: "ACIK-VERI", title: "داده‌های باز و یافته‌های میدانی", desc: "آرشیو سنگ‌نگاره‌ها و اکتشافات باستان‌شناسی.", tag: "داده باز", icon: "🌐" },
      { id: "C-1", title: "تامگای هلال-ستاره و تعادل کیهانی", desc: "پرونده پژوهشی درباره هنر صخره‌ای آناتولی.", tag: "مقاله پژوهشی", icon: "📜" }
    ]
  },
};
