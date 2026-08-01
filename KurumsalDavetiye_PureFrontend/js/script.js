/* ==========================================================================
   KURUMSAL DİJİTAL DAVETİYE - 6 COMPLETELY UNIQUE STRUCTURAL LAYOUT ENGINE
   ========================================================================== */

const PRESETS = {
  acilis: {
    layoutType: 'classic',
    theme: 'gold',
    company: 'NEXUS HOLDİNG',
    title: 'YENİ GENEL MÜDÜRLÜK BİNAMIZIN AÇILIŞ KOKTEYLİ',
    desc: 'Sürdürülebilir vizyonumuz ve büyüyen hedeflerimiz doğrultusunda hayata geçirdiğimiz yeni Genel Müdürlük binamızın ve Ar-Ge Merkezimizin resmi açılış töreninde siz değerli dostlarımızı aramızda görmekten onur duyarız.',
    dateText: '15 Eylül 2026, Salı',
    dateISO: '2026-09-15',
    time: '17:30 - 21:00',
    timeStart: '17:30',
    venue: 'Maslak Zirve Kule',
    address: 'Maslak Mah., Büyükdere Cad. No: 42, Sarıyer / İstanbul',
    dressCode: 'Kurumsal / Dark Suit & Cocktail Dress',
    valet: 'Maslak Kule A Kapısı Ücretsiz Vale Hizmeti',
    deadline: '10 Eylül 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Dr. Alperen Yılmaz', role: 'Yönetim Kurulu Başkanı', topic: 'Açılış Konuşması & Vizyon 2030' },
      { name: 'Selin Arslan', role: 'Ar-Ge Direktörü', topic: 'Sürdürülebilir İnovasyon & Yeşil Binalar' }
    ],
    timeline: [
      { time: '17:30 - 18:30', text: 'Karşılama Kokteyli & Canlı Müzik Performansı' },
      { time: '18:30 - 19:15', text: 'Kurdele Kesimi & Yönetim Kurulu Açılış Konuşmaları' },
      { time: '19:15 - 20:15', text: 'Akıllı Bina & Ar-Ge Merkezi VIP Turu' },
      { time: '20:15 - 21:00', text: 'Plaket Töreni & Şampanya Kutlaması' }
    ]
  },
  toplanti: {
    layoutType: 'dashboard',
    theme: 'sapphire',
    company: 'VANGUARD GLOBAL',
    title: 'YILLIK STRATEJİ & GELECEK VİZYONU ZİRVESİ 2026',
    desc: 'Sektörün lider isimlerini ve değerli paydaşlarımızı bir araya getiren yıllık strateji zirvemizde; yeni dönem yatırımlarımızı, teknolojik dönüşüm hedeflerimizi ve küresel büyüme haritamızı paylaşmak üzere davetlisiniz.',
    dateText: '22 Ekim 2026, Perşembe',
    dateISO: '2026-10-22',
    time: '09:30 - 17:00',
    timeStart: '09:30',
    venue: 'Raffles İstanbul Balo Salonu',
    address: 'Zorlu Center, Koru Sok. No:2, Beşiktaş / İstanbul',
    dressCode: 'Business Formal / Koyu Renk Takım Elbise',
    valet: 'Zorlu Center Vale ve VIP Otopark Alanı',
    deadline: '15 Ekim 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Mehmet Özkan', role: 'CEO & Kurucu Ortak', topic: 'Küresel Pazarlar & Dönüşüm Haritası' },
      { name: 'Elena Rostova', role: 'Chief Innovation Officer', topic: 'Yapay Zeka Ve Şirket Kültürü' }
    ],
    timeline: [
      { time: '09:30 - 10:30', text: 'Networking Kahvaltısı & Kayıt' },
      { time: '10:30 - 12:30', text: 'Keynote Session: 2026 Küresel Pazarlar & Dijital Dönüşüm' },
      { time: '12:30 - 14:00', text: 'Öğle Yemeği & B2B Görüşmeler' },
      { time: '14:00 - 16:30', text: 'Panel: Sürdürülebilirlik & İnovasyon' }
    ]
  },
  yildonumu: {
    layoutType: 'gala',
    theme: 'midnight-gold',
    company: 'LUMINA ENTERPRISE',
    title: '25. KURULUŞ YILDÖNÜMÜ GALA GECESİ',
    desc: 'Çeyrek asırlık başarı yolculuğumuzda bizlere güç kılan siz kıymetli iş ortaklarımız ve dostlarımızla, bu özel miladı unutulmaz bir gala gecesiyle kutlamanın gururunu yaşıyoruz.',
    dateText: '14 Kasım 2026, Cumartesi',
    dateISO: '2026-11-14',
    time: '19:00 - 23:30',
    timeStart: '19:00',
    venue: 'Çırağan Sarayı Kempinski',
    address: 'Yıldız, Çırağan Cad. No:32, Beşiktaş / İstanbul',
    dressCode: 'Black Tie / Gala Attire',
    valet: 'Çırağan Sarayı VIP Vale Hizmeti',
    deadline: '01 Kasım 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Kaan Demirel', role: 'Kurucu Başkan', topic: '25 Yıllık Başarı Yolculuğu Teşekkür Konuşması' },
      { name: 'Prof. Dr. Berna Şahin', role: 'Danışma Kurulu Başkanı', topic: 'Gelecek Nesillere Mirasımız' }
    ],
    timeline: [
      { time: '19:00 - 20:00', text: 'Karşılama Şampanyası & Kırmızı Halı' },
      { time: '20:00 - 22:00', text: 'Gala Yemeği & Senfoni Orkestrası Konseri' },
      { time: '22:00 - 22:45', text: '25. Yıl Özel Ödül ve Plaket Töreni' },
      { time: '22:45 - 23:30', text: 'Pasta Kesimi & Kapanış' }
    ]
  },
  lansman: {
    layoutType: 'tech',
    theme: 'emerald',
    company: 'AURA TECH SOL',
    title: 'AURA AI 3.0 YENİ NESİL PLATFORM LANSMANI',
    desc: 'Yapay zeka destekli kurumsal verimlilik yazılımımız Aura AI 3.0’ın lansmanında; canlı ürün demoları, sürpriz konuklar ve teknoloji dünyasını heyecanlandıracak yenilikleri deneyimlemek üzere davetlimizsiniz.',
    dateText: '05 Aralık 2026, Cumartesi',
    dateISO: '2026-12-05',
    time: '14:00 - 18:00',
    timeStart: '14:00',
    venue: 'Wyndham Grand Levent Convention Center',
    address: 'Esentepe, Büyükdere Cad. No:177, Şişli / İstanbul',
    dressCode: 'Smart Business / Modern Kurumsal',
    valet: 'Otel ve Alışveriş Merkezi Kapalı Otoparkı',
    deadline: '28 Kasım 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Canan Güneş', role: 'Baş Ürün Mimar', topic: 'Aura AI 3.0 Canlı Sahne Demosu' },
      { name: 'Tariq Al-Mansoor', role: 'Global CTO', topic: 'Otonom Sistemler & Gelecek' }
    ],
    timeline: [
      { time: '14:00 - 14:45', text: 'Hoş Geldiniz İkramları & Demo Deneyim Alanı' },
      { time: '14:45 - 16:00', text: 'Lansman Sunumu & Canlı Sahne Demosu' },
      { time: '16:00 - 17:00', text: 'Soru - Yanıt & Sektör Uzmanları Paneli' },
      { time: '17:00 - 18:00', text: 'Networking Kokteyli & Sürpriz Hediye Çekilişi' }
    ]
  },
  bayi: {
    layoutType: 'dealer',
    theme: 'amber-copper',
    company: 'TITAN INDUSTRIAL',
    title: '2026 TÜRKİYE BAYİ ZİRVESİ VE ÖDÜL TÖRENİ',
    desc: 'Türkiye genelindeki değerli bayilerimiz ve iş ortaklarımızla bir araya gelerek yıllık hedeflerimizi değerlendireceğimiz ve yılın en başarılı bayilerini ödüllendireceğimiz özel zirvemize davetlisiniz.',
    dateText: '18 Aralık 2026, Cuma',
    dateISO: '2026-12-18',
    time: '10:00 - 18:30',
    timeStart: '10:00',
    venue: 'Swissôtel Büyük Efes İzmir / Balo Salonu',
    address: 'Alsancak, Gazi Osman Paşa Bulvarı No:1, Konak / İzmir',
    dressCode: 'Business Casual / Şık Kurumsal',
    valet: 'Otel Ücretsiz Vale Hizmeti',
    deadline: '10 Aralık 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Hakan Sever', role: 'Satış Direktörü', topic: '2026 Türkiye Satış Stratejileri' },
      { name: 'Murat Talu', role: 'Pazarlama Müdürü', topic: 'Yeni Ürün Segmentleri & Bayi Destekleri' }
    ],
    timeline: [
      { time: '10:00 - 11:00', text: 'Karşılama & Kayıt Kontuarı' },
      { time: '11:00 - 13:00', text: '2026 Büyüme ve Satış Stratejisi Sunumları' },
      { time: '13:00 - 14:30', text: 'Networking Öğle Yemeği' },
      { time: '14:30 - 17:00', text: 'Bölge Liderleri Plaket & Ödül Töreni' },
      { time: '17:00 - 18:30', text: 'Kapanış Kokteyli & Müzik' }
    ]
  },
  odul: {
    layoutType: 'award',
    theme: 'rose-amethyst',
    company: 'VERITAS MEDIA',
    title: 'YILIN EN İYİLERİ ÖDÜL TÖRENİ & GALA GECESİ',
    desc: 'Medya, teknoloji ve iş dünyasının öne çıkan liderlerinin ödüllendirileceği görkemli kımızı halı seremonisinde ve yıl sonu gala gecesinde bizlerle olmanızdan kıvanç duyarız.',
    dateText: '28 Aralık 2026, Pazartesi',
    dateISO: '2026-12-28',
    time: '20:00 - 01:00',
    timeStart: '20:00',
    venue: 'Mandarin Oriental Bosphorus / İstanbul',
    address: 'Kuruçeşme, Muallim Naci Cad. No:62, Beşiktaş / İstanbul',
    dressCode: 'Red Carpet & Glamorous Evening Wear',
    valet: 'Mandarin Oriental VIP Vale Hizmeti',
    deadline: '20 Aralık 2026',
    phoneHost: '905550000000',
    speakers: [
      { name: 'Defne Kaya', role: 'Genel Yayın Yönetmeni', topic: 'Açılış & Jüri Özel Konuşması' },
      { name: 'Kerem Soylu', role: 'Jüri Başkanı', topic: 'Yılın En İyileri Kategorileri' }
    ],
    timeline: [
      { time: '20:00 - 21:00', text: 'Kırmızı Halı Karşılaması & Basın Fotoğraf Çekimi' },
      { time: '21:00 - 22:30', text: 'Ödül Takdim Töreni & Canlı Yayın' },
      { time: '22:30 - 00:00', text: 'Gala Yemeği & Özel Sahne Performansı' },
      { time: '00:00 - 01:00', text: 'After Party & DJ Performansı' }
    ]
  }
};

const App = {
  currentPreset: 'acilis',
  eventData: {},
  timerInterval: null,
  isAdminMode: false,

  init: function() {
    if (window.location.hash.length > 5) {
      try {
        const decoded = JSON.parse(decodeURIComponent(atob(window.location.hash.substring(1))));
        this.eventData = decoded;
      } catch(e) {
        this.eventData = JSON.parse(JSON.stringify(PRESETS[this.currentPreset]));
      }
    } else {
      this.eventData = JSON.parse(JSON.stringify(PRESETS[this.currentPreset]));
    }

    document.body.classList.add('guest-mode');
    this.render();
    this.startCountdown();
    this.updateRSVPBadge();
    this.bindEvents();
  },

  toggleAdminMode: function() {
    this.isAdminMode = !this.isAdminMode;
    const btn = document.getElementById('mode-toggle-trigger');

    if (this.isAdminMode) {
      document.body.classList.remove('guest-mode');
      if (btn) {
        btn.classList.add('admin-active');
        btn.innerHTML = '⚙️ Yönetici Modu Açık';
      }
      this.toast('Yönetici kontrol paneli açıldı.');
    } else {
      document.body.classList.add('guest-mode');
      if (btn) {
        btn.classList.remove('admin-active');
        btn.innerHTML = '⚙️ Yönetici Girişi';
      }
      this.toast('Konuk Görünümü aktif.');
    }
  },

  bindEvents: function() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) this.closeModals();
      });
    });
  },

  setPreset: function(key) {
    if (!PRESETS[key]) return;
    this.currentPreset = key;
    this.eventData = JSON.parse(JSON.stringify(PRESETS[key]));

    document.querySelectorAll('.preset-pill').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.key === key);
    });

    this.render();
    this.startCountdown();
    this.toast(`${PRESETS[key].company} düzeni ve teması yüklendi`);
  },

  setColorTheme: function(themeName) {
    document.documentElement.setAttribute('data-color-theme', themeName);
    this.eventData.theme = themeName;
    this.toast(`Renk teması: ${themeName.toUpperCase()} güncellendi`);
  },

  // RENDER DYNAMIC UNIQ STRUCTURAL LAYOUTS
  render: function() {
    const d = this.eventData;

    if (d.theme) {
      document.documentElement.setAttribute('data-color-theme', d.theme);
      const themeSelect = document.getElementById('theme-select-dropdown');
      if (themeSelect) themeSelect.value = d.theme;
    }

    document.getElementById('env-company-name').textContent = d.company;

    const wrapper = document.getElementById('invitation-content-wrapper');
    if (!wrapper) return;

    // Render 6 COMPLETELY DIFFERENT HTML STRUCTURES
    switch (d.layoutType) {
      case 'dashboard':
        wrapper.innerHTML = this.renderDashboardHTML(d);
        break;
      case 'gala':
        wrapper.innerHTML = this.renderGalaHTML(d);
        break;
      case 'tech':
        wrapper.innerHTML = this.renderTechHTML(d);
        break;
      case 'dealer':
        wrapper.innerHTML = this.renderDealerHTML(d);
        break;
      case 'award':
        wrapper.innerHTML = this.renderAwardHTML(d);
        break;
      case 'classic':
      default:
        wrapper.innerHTML = this.renderClassicHTML(d);
        break;
    }
  },

  // 1. CLASSIC EXECUTIVE LAYOUT
  renderClassicHTML: function(d) {
    return `
      <article class="layout-classic">
        <header class="classic-hero">
          <div class="classic-logo">${(d.company || 'K').charAt(0)}</div>
          <div class="company-subtitle">${d.company}</div>
          <h1 class="event-main-title">${d.title}</h1>
          <div class="gold-divider"><div class="gold-line"></div><div class="gold-diamond"></div><div class="gold-line"></div></div>
          <p class="event-description">${d.desc}</p>
        </header>

        <div class="card-content-body">
          <div class="details-grid">
            <div class="detail-card"><div class="detail-icon">📅</div><div class="detail-meta"><div class="detail-label">Tarih</div><div class="detail-value">${d.dateText}</div></div></div>
            <div class="detail-card"><div class="detail-icon">⏰</div><div class="detail-meta"><div class="detail-label">Saat</div><div class="detail-value">${d.time}</div></div></div>
            <div class="detail-card"><div class="detail-icon">📍</div><div class="detail-meta"><div class="detail-label">Mekan</div><div class="detail-value">${d.venue}</div></div></div>
            <div class="detail-card" onclick="App.openVenueMapModal()"><div class="detail-icon">🗺️</div><div class="detail-meta"><div class="detail-label">Adres</div><div class="detail-value">${d.address}</div></div></div>
            <div class="detail-card" onclick="App.openDressCodeModal()"><div class="detail-icon">👔</div><div class="detail-meta"><div class="detail-label">Kıyafet Kodu</div><div class="detail-value">${d.dressCode}</div></div></div>
            <div class="detail-card"><div class="detail-icon">🚘</div><div class="detail-meta"><div class="detail-label">Otopark & Vale</div><div class="detail-value">${d.valet}</div></div></div>
          </div>

          ${this.renderCountdownHTML()}
          ${this.renderSpeakersHTML(d)}
          ${this.renderTimelineHTML(d)}
          ${this.renderRSVPFormHTML(d)}
        </div>
      </article>
    `;
  },

  // 2. DASHBOARD TWO-COLUMN LAYOUT
  renderDashboardHTML: function(d) {
    return `
      <div class="layout-dashboard">
        <aside class="dash-sidebar">
          <div class="dash-badge">ZİRVE DAVETİYESİ</div>
          <div style="font-family:var(--font-serif); font-size:1.8rem; font-weight:800;">${d.company}</div>
          <p style="font-size:0.88rem; opacity:0.8;">${d.desc}</p>
          <hr style="border:none; border-top:1px solid rgba(255,255,255,0.15);">
          <div><strong>📅 Tarih:</strong> ${d.dateText}</div>
          <div><strong>⏰ Saat:</strong> ${d.time}</div>
          <div><strong>📍 Mekan:</strong> ${d.venue}</div>
          <div><strong>👔 Kıyafet:</strong> ${d.dressCode}</div>
          <button class="btn btn-gold" style="width:100%; margin-top:1rem;" onclick="App.downloadICS()">📅 Takvime Ekle</button>
        </aside>
        
        <main class="dash-main">
          <h1 style="font-family:var(--font-serif); font-size:2.2rem; color:var(--navy-primary); margin-bottom:1rem;">${d.title}</h1>
          <p style="color:var(--text-sub); margin-bottom:2rem;">${d.address}</p>

          ${this.renderCountdownHTML()}
          ${this.renderSpeakersHTML(d)}
          ${this.renderTimelineHTML(d)}
          ${this.renderRSVPFormHTML(d)}
        </main>
      </div>
    `;
  },

  // 3. ROYAL GALA DUAL CERTIFICATE LAYOUT
  renderGalaHTML: function(d) {
    return `
      <article class="layout-gala">
        <header class="gala-header">
          <div class="gala-crown">👑</div>
          <div style="letter-spacing:0.3em; text-transform:uppercase; color:var(--gold-light); font-weight:800; font-size:0.85rem;">${d.company} PRESENTATION</div>
          <h1 style="font-family:var(--font-serif); font-size:2.6rem; color:#fff; margin:0.5rem 0;">${d.title}</h1>
          <p style="max-width:600px; margin:0 auto; opacity:0.85;">${d.desc}</p>
        </header>

        <div class="gala-cols">
          <div class="gala-box">
            <h3 style="font-family:var(--font-serif); color:var(--gold-light); margin-bottom:1rem;">🏛️ Gala Yemeği & Program</h3>
            <div><strong>Tarih:</strong> ${d.dateText}</div>
            <div><strong>Saat:</strong> ${d.time}</div>
            <div><strong>Mekan:</strong> ${d.venue}</div>
            <div><strong>Kıyafet Kodu:</strong> ${d.dressCode}</div>
            <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.1);">
              <strong>Gala Menüsü:</strong> Gourmet Akdeniz Mutfağı & Özel Senfoni Orkestrası
            </div>
          </div>

          <div class="gala-box">
            <h3 style="font-family:var(--font-serif); color:var(--gold-light); margin-bottom:1rem;">👑 VIP Şeref Konukları</h3>
            ${d.speakers.map(s => `
              <div style="margin-bottom:0.75rem;">
                <div style="font-weight:700; color:#fff;">${s.name}</div>
                <div style="font-size:0.82rem; color:var(--gold-light);">${s.role}</div>
              </div>
            `).join('')}
          </div>
        </div>

        ${this.renderCountdownHTML()}
        <div style="background:#ffffff; color:var(--text-dark); border-radius:16px; padding:2rem; margin-top:2rem;">
          ${this.renderRSVPFormHTML(d)}
        </div>
      </article>
    `;
  },

  // 4. CYBER TECH LANDING LAYOUT
  renderTechHTML: function(d) {
    return `
      <article class="layout-tech">
        <header class="tech-hero">
          <div class="tech-tag">🚀 NEXT-GEN LAUNCH EVENT</div>
          <h1 style="font-size:2.4rem; font-weight:800; margin-bottom:1rem;">${d.title}</h1>
          <p style="max-width:650px; margin:0 auto; opacity:0.9;">${d.desc}</p>
          
          <div class="tech-features-grid">
            <div class="tech-feature-card">⚡ Otonom AI Motoru</div>
            <div class="tech-feature-card">📊 Real-Time Analytics</div>
            <div class="tech-feature-card">🔒 Kurumsal Güvenlik</div>
          </div>
        </header>

        <div style="padding:2.5rem;">
          <div class="responsive-grid-2" style="margin-bottom:2rem;">
            <div style="background:rgba(255,255,255,0.06); padding:1.5rem; border-radius:12px;">
              <div><strong>📍 Konum:</strong> ${d.venue}</div>
              <div><strong>🗺️ Adres:</strong> ${d.address}</div>
            </div>
            <div style="background:rgba(255,255,255,0.06); padding:1.5rem; border-radius:12px;">
              <div><strong>📅 Zaman:</strong> ${d.dateText} | ${d.time}</div>
              <div><strong>👔 Dress Code:</strong> ${d.dressCode}</div>
            </div>
          </div>

          ${this.renderCountdownHTML()}
          ${this.renderTimelineHTML(d)}
          <div style="background:#ffffff; color:var(--text-dark); border-radius:16px; padding:2rem; margin-top:2rem;">
            ${this.renderRSVPFormHTML(d)}
          </div>
        </div>
      </article>
    `;
  },

  // 5. DEALER CONFERENCE BRIEFING LAYOUT
  renderDealerHTML: function(d) {
    return `
      <article class="layout-dealer">
        <div class="dealer-top-bar">
          <div>
            <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.2em;">BAYİ & İŞ ORTAKLARI ZİRVESİ</div>
            <h2 style="font-family:var(--font-serif); font-size:1.8rem;">${d.company}</h2>
          </div>
          <button class="btn btn-outline" onclick="App.downloadICS()">📅 Takvime Kaydet</button>
        </div>

        <div class="dealer-stats-row">
          <div class="dealer-stat-item"><div class="dealer-stat-num">500+</div><div class="dealer-stat-lbl">Katılımcı Bayi</div></div>
          <div class="dealer-stat-item"><div class="dealer-stat-num">12</div><div class="dealer-stat-lbl">Bölge Müdürü</div></div>
          <div class="dealer-stat-item"><div class="dealer-stat-num">2026</div><div class="dealer-stat-lbl">Vizyon Yılı</div></div>
          <div class="dealer-stat-item"><div class="dealer-stat-num">VIP</div><div class="dealer-stat-lbl">Konaklama</div></div>
        </div>

        <div style="padding:2.5rem;">
          <h1 style="font-family:var(--font-serif); font-size:2.2rem; color:var(--navy-primary); margin-bottom:1rem;">${d.title}</h1>
          <p style="color:var(--text-sub); margin-bottom:2rem;">${d.desc}</p>

          ${this.renderCountdownHTML()}
          ${this.renderSpeakersHTML(d)}
          ${this.renderTimelineHTML(d)}
          ${this.renderRSVPFormHTML(d)}
        </div>
      </article>
    `;
  },

  // 6. RED CARPET VIP TICKET PASS LAYOUT
  renderAwardHTML: function(d) {
    return `
      <article class="layout-award">
        <div class="vip-pass-header">
          <div class="vip-pass-title">⭐ OFFICIAL VIP GUEST PASS & RED CARPET</div>
          <div>${d.company}</div>
        </div>

        <div class="award-body">
          <h1 style="font-family:var(--font-serif); font-size:2.5rem; text-align:center; margin-bottom:1rem;">${d.title}</h1>
          <p style="text-align:center; max-width:600px; margin:0 auto 2rem auto; opacity:0.9;">${d.desc}</p>

          <div class="award-cats-grid">
            <div class="award-cat-card">🏆 Yılın İnovasyon Şirketi Ödülü</div>
            <div class="award-cat-card">🌟 Yılın Kurumsal Lideri Ödülü</div>
            <div class="award-cat-card">🌱 Sürdürülebilirlik Özel Ödülü</div>
            <div class="award-cat-card">🤝 Sosyal Sorumluluk Ödülü</div>
          </div>

          ${this.renderCountdownHTML()}
          ${this.renderTimelineHTML(d)}

          <div style="background:#ffffff; color:var(--text-dark); border-radius:16px; padding:2rem; margin-top:2rem;">
            ${this.renderRSVPFormHTML(d)}
          </div>
        </div>
      </article>
    `;
  },

  renderCountdownHTML: function() {
    return `
      <div class="countdown-box">
        <div class="countdown-header">⏳ ETKİNLİĞE KALAN SÜRE</div>
        <div class="timer-flex">
          <div class="timer-item"><div class="timer-val" id="timer-days">00</div><div class="timer-lbl">GÜN</div></div>
          <div class="timer-colon">:</div>
          <div class="timer-item"><div class="timer-val" id="timer-hours">00</div><div class="timer-lbl">SAAT</div></div>
          <div class="timer-colon">:</div>
          <div class="timer-item"><div class="timer-val" id="timer-mins">00</div><div class="timer-lbl">DAKİKA</div></div>
          <div class="timer-colon">:</div>
          <div class="timer-item"><div class="timer-val" id="timer-secs">00</div><div class="timer-lbl">SANİYE</div></div>
        </div>
      </div>
    `;
  },

  renderSpeakersHTML: function(d) {
    if (!d.speakers || d.speakers.length === 0) return '';
    return `
      <section class="speakers-section">
        <div class="section-head">
          <h3 class="section-head-title">Özel Konuklar & Konuşmacılar</h3>
        </div>
        <div class="speakers-grid">
          ${d.speakers.map(s => `
            <div class="speaker-card">
              <div class="speaker-avatar">👤</div>
              <div class="speaker-name">${s.name}</div>
              <div class="speaker-role">${s.role}</div>
              <div class="speaker-topic">"${s.topic}"</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  },

  renderTimelineHTML: function(d) {
    if (!d.timeline || d.timeline.length === 0) return '';
    return `
      <section class="timeline-box">
        <div class="section-head"><h3 class="section-head-title">Etkinlik Akışı</h3></div>
        <div class="timeline-track">
          ${d.timeline.map(t => `
            <div class="timeline-node">
              <div class="node-time">${t.time}</div>
              <div class="node-text">${t.text}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  },

  renderRSVPFormHTML: function(d) {
    return `
      <section class="rsvp-card" id="rsvp-container">
        <div style="margin-bottom:1.35rem;">
          <h3 style="font-family:var(--font-serif); font-size:1.4rem; color:var(--navy-primary);">LCV / Katılım Bildirimi</h3>
          <p style="font-size:0.88rem; color:var(--text-muted);">Lütfen katılım durumunuzu en geç <strong style="color:var(--gold-dark);">${d.deadline}</strong> tarihine kadar bildiriniz.</p>
        </div>

        <div class="form-row-grid">
          <div class="input-group"><label class="input-lbl" for="rsvp-name">Ad Soyad *</label><input type="text" id="rsvp-name" class="input-ctrl" placeholder="Ahmet Yılmaz"></div>
          <div class="input-group"><label class="input-lbl" for="rsvp-company">Şirket / Unvan</label><input type="text" id="rsvp-company" class="input-ctrl" placeholder="ABC A.Ş. - Genel Müdür"></div>
          <div class="input-group"><label class="input-lbl" for="rsvp-email">E-posta</label><input type="email" id="rsvp-email" class="input-ctrl" placeholder="ahmet@sirket.com"></div>
          <div class="input-group"><label class="input-lbl" for="rsvp-status">Katılım Durumu *</label><select id="rsvp-status" class="input-ctrl"><option value="yes"> Katılıyorum</option><option value="no"> Katılamıyorum</option></select></div>
          <div class="input-group"><label class="input-lbl" for="rsvp-guests">Kişi Sayısı</label><select id="rsvp-guests" class="input-ctrl"><option value="1">1 Kişi (Yalnız)</option><option value="2">2 Kişi (+1 Konuk)</option><option value="3">3 Kişi (+2 Konuk)</option></select></div>
          <div class="input-group full"><label class="input-lbl" for="rsvp-diet">Özel Not / Diyet Tercihi</label><input type="text" id="rsvp-diet" class="input-ctrl" placeholder="Vejetaryen, Glutensiz veya ek not..."></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-top:1.25rem;">
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-whatsapp" onclick="App.sendWhatsAppRSVP()">📱 WhatsApp ile LCV Gönder</button>
            <button class="btn btn-outline" onclick="App.sendEmailRSVP()">✉️ E-posta ile LCV Gönder</button>
          </div>
          <span id="rsvp-badge-count" style="font-size:0.88rem; font-weight:700; color:var(--gold-dark);">0 Katılımcı Kayıtlı</span>
        </div>
      </section>
    `;
  },

  openEnvelope: function() {
    const envWrapper = document.getElementById('envelope-wrapper');
    const contentWrapper = document.getElementById('invitation-content-wrapper');

    if (envWrapper && contentWrapper) {
      envWrapper.classList.add('hidden');
      contentWrapper.classList.add('unlocked');

      setTimeout(() => { contentWrapper.scrollIntoView({ behavior: 'smooth' }); }, 100);
      this.toast('Davetiye mühürü açıldı!');
    }
  },

  lockEnvelope: function() {
    const envWrapper = document.getElementById('envelope-wrapper');
    const contentWrapper = document.getElementById('invitation-content-wrapper');

    if (envWrapper && contentWrapper) {
      envWrapper.classList.remove('hidden');
      contentWrapper.classList.remove('unlocked');

      envWrapper.scrollIntoView({ behavior: 'smooth' });
      this.toast('Davetiye mühürlendi');
    }
  },

  startCountdown: function() {
    if (this.timerInterval) clearInterval(this.timerInterval);

    const update = () => {
      const target = new Date(`${this.eventData.dateISO || '2026-09-15'}T${this.eventData.timeStart || '18:00'}:00`).getTime();
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        document.getElementById('timer-days').textContent = '00';
        document.getElementById('timer-hours').textContent = '00';
        document.getElementById('timer-mins').textContent = '00';
        document.getElementById('timer-secs').textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById('timer-days').textContent = String(days).padStart(2, '0');
      document.getElementById('timer-hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('timer-mins').textContent = String(mins).padStart(2, '0');
      document.getElementById('timer-secs').textContent = String(secs).padStart(2, '0');
    };

    update();
    this.timerInterval = setInterval(update, 1000);
  },

  sendWhatsAppRSVP: function() {
    const name = document.getElementById('rsvp-name').value.trim();
    const company = document.getElementById('rsvp-company').value.trim();
    const email = document.getElementById('rsvp-email').value.trim();
    const status = document.getElementById('rsvp-status').value;
    const guests = document.getElementById('rsvp-guests').value;
    const diet = document.getElementById('rsvp-diet').value.trim();

    if (!name) { alert('Lütfen Ad Soyad alanını doldurunuz.'); return; }

    this.saveRSVPLocally({ name, company, email, status, guests, diet, date: new Date().toLocaleString('tr-TR') });

    const statusBadge = status === 'yes' ? ' Katılıyorum' : ' Katılamıyorum';
    let text = `Merhaba,\n\n*${this.eventData.company}* - *${this.eventData.title}* LCV Yanıtı:\n\n`;
    text += `👤 *Ad Soyad:* ${name}\n🏢 *Kurum/Unvan:* ${company || 'Belirtilmedi'}\n✉️ *E-posta:* ${email || 'Belirtilmedi'}\n📌 *Katılım:* ${statusBadge}\n`;
    if (status === 'yes') text += `👥 *Kişi:* ${guests} Kişi\n`;
    if (diet) text += `🥗 *Not:* ${diet}\n`;

    const phone = this.eventData.phoneHost || '905550000000';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  },

  sendEmailRSVP: function() {
    const name = document.getElementById('rsvp-name').value.trim();
    const company = document.getElementById('rsvp-company').value.trim();
    const status = document.getElementById('rsvp-status').value;

    if (!name) { alert('Lütfen Ad Soyad alanını doldurunuz.'); return; }
    this.saveRSVPLocally({ name, company, status, date: new Date().toLocaleString('tr-TR') });
    
    const subject = encodeURIComponent(`LCV Bildirimi: ${name} - ${this.eventData.company}`);
    const body = encodeURIComponent(`Sayın Yetkili,\n\n${this.eventData.title} katılım durumum: ${status === 'yes' ? 'KATILIYORUM' : 'KATILAMIYORUM'}.\n\nAd Soyad: ${name}\nKurum: ${company}`);
    window.location.href = `mailto:lcv@${this.eventData.company.toLowerCase().replace(/\s+/g, '')}.com?subject=${subject}&body=${body}`;
  },

  saveRSVPLocally: function(record) {
    const list = JSON.parse(localStorage.getItem('premium_lcv_records') || '[]');
    list.push(record);
    localStorage.setItem('premium_lcv_records', JSON.stringify(list));
    this.updateRSVPBadge();
    this.toast('LCV bildiriminiz kaydedildi!');
  },

  updateRSVPBadge: function() {
    const list = JSON.parse(localStorage.getItem('premium_lcv_records') || '[]');
    const countBadge = document.getElementById('rsvp-badge-count');
    if (countBadge) countBadge.textContent = `${list.length} Katılımcı Kayıtlı`;
  },

  exportRSVPsToCSV: function() {
    const list = JSON.parse(localStorage.getItem('premium_lcv_records') || '[]');
    if (list.length === 0) { alert('Kayıtlı LCV katılımı bulunmamaktadır.'); return; }

    let csv = '\uFEFFAd Soyad;Kurum/Unvan;E-Posta;Katılım Durumu;Kişi Sayısı;Diyet/Not;Tarih\n';
    list.forEach(r => {
      csv += `"${r.name}";"${r.company || ''}";"${r.email || ''}";"${r.status === 'yes' ? 'Katılıyor' : 'Katılamıyor'}";"${r.guests || 1}";"${r.diet || ''}";"${r.date}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `LCV_Katilim_Listesi_${this.eventData.company.replace(/\s+/g, '_')}.csv`;
    link.click();
  },

  downloadICS: function() {
    const d = this.eventData;
    const startStr = (d.dateISO || '2026-09-15').replace(/-/g, '') + 'T' + (d.timeStart || '18:00').replace(':', '') + '00';
    const endStr = (d.dateISO || '2026-09-15').replace(/-/g, '') + 'T210000';

    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`SUMMARY:${d.company} - ${d.title}`,`DESCRIPTION:${d.desc}`,`LOCATION:${d.venue}, ${d.address}`,`DTSTART:${startStr}`,`DTEND:${endStr}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${d.company}_Davetiye.ics`;
    link.click();
  },

  openEditorModal: function() {
    const d = this.eventData;
    document.getElementById('edit-company').value = d.company;
    document.getElementById('edit-title').value = d.title;
    document.getElementById('edit-desc').value = d.desc;
    document.getElementById('edit-date-text').value = d.dateText;
    document.getElementById('edit-date-iso').value = d.dateISO;
    document.getElementById('edit-time').value = d.time;
    document.getElementById('edit-venue').value = d.venue;
    document.getElementById('edit-address').value = d.address;
    document.getElementById('edit-dresscode').value = d.dressCode;
    document.getElementById('edit-valet').value = d.valet;
    document.getElementById('edit-deadline').value = d.deadline;
    document.getElementById('edit-phone').value = d.phoneHost || '';

    document.getElementById('editor-modal').classList.add('active');
  },

  saveEditorChanges: function() {
    this.eventData.company = document.getElementById('edit-company').value;
    this.eventData.title = document.getElementById('edit-title').value;
    this.eventData.desc = document.getElementById('edit-desc').value;
    this.eventData.dateText = document.getElementById('edit-date-text').value;
    this.eventData.dateISO = document.getElementById('edit-date-iso').value;
    this.eventData.time = document.getElementById('edit-time').value;
    this.eventData.venue = document.getElementById('edit-venue').value;
    this.eventData.address = document.getElementById('edit-address').value;
    this.eventData.dressCode = document.getElementById('edit-dresscode').value;
    this.eventData.valet = document.getElementById('edit-valet').value;
    this.eventData.deadline = document.getElementById('edit-deadline').value;
    this.eventData.phoneHost = document.getElementById('edit-phone').value;

    this.render();
    this.startCountdown();
    this.closeModals();
    this.toast('Davetiye güncellendi!');
  },

  openRSVPListModal: function() {
    const list = JSON.parse(localStorage.getItem('premium_lcv_records') || '[]');
    const container = document.getElementById('rsvp-table-body');
    if (list.length === 0) {
      container.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:1.5rem; color:var(--text-muted);">Henüz LCV katılımı kaydedilmedi.</td></tr>`;
    } else {
      container.innerHTML = list.map(r => `
        <tr style="border-bottom:1px solid var(--border-subtle);">
          <td style="padding:10px; font-weight:700; color:var(--navy-primary);">${r.name}</td>
          <td style="padding:10px;">${r.company || '-'}</td>
          <td style="padding:10px;">${r.status === 'yes' ? '<span style="color:#16a34a; font-weight:700;"> Katılıyor</span>' : '<span style="color:#dc2626; font-weight:700;"> Katılamıyor</span>'}</td>
          <td style="padding:10px; text-align:center;">${r.guests || 1}</td>
          <td style="padding:10px; font-size:0.8rem;">${r.date}</td>
        </tr>
      `).join('');
    }
    document.getElementById('rsvp-list-modal').classList.add('active');
  },

  openDressCodeModal: function() { document.getElementById('dresscode-modal').classList.add('active'); },
  openVenueMapModal: function() { document.getElementById('venue-modal').classList.add('active'); },

  openMapApp: function(provider) {
    const query = encodeURIComponent(`${this.eventData.venue}, ${this.eventData.address}`);
    let url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    if (provider === 'yandex') url = `https://yandex.com/maps/?text=${query}`;
    window.open(url, '_blank');
  },

  closeModals: function() { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); },

  toast: function(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed; bottom:25px; right:25px; background:var(--navy-primary); color:#ffffff; padding:14px 24px; border-radius:12px; border-left:4px solid var(--gold-primary); z-index:9999; font-size:0.9rem; font-weight:600; box-shadow:0 12px 30px rgba(0,0,0,0.2); animation:slideIn 0.3s ease;';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
