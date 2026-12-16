(function () {
      'use strict';

      // -----------------------------------------------------------------------
      // Bespoke World Illustrations & Rich Tactile Color Palettes
      // -----------------------------------------------------------------------
      const WORLD_IMAGES = {
        1: "./assets/world_1.jpg",
        2: "./assets/world_2.jpg",
        3: "./assets/world_3.jpg",
        4: "./assets/world_4.jpg",
        5: "./assets/world_5.jpg",
        6: "./assets/world_6.jpg",
        7: "./assets/world_7.jpg",
        8: "./assets/world_8.jpg",
        9: "./assets/world_9.jpg",
        10: "./assets/world_10.jpg",
        11: "./assets/world_11.jpg",
        12: "./assets/world_12.jpg"
      };

      const COSMETIC_PACKS = [
        {
          id: 'classic',
          adsNeeded: 0,
          name: 'Klasik Güneş',
          nameEn: 'Classic Solar',
          desc: 'Kadim altın güneş huzmeleri ve sıcak kumtaşı sütun işlemeleri.',
          descEn: 'Ancient golden sunbeams and warm sandstone pillar inlays.',
          swatch: 'linear-gradient(135deg, #fff0b8 0%, #e6a93d 55%, #7a5216 100%)',
          beamOverride: null,
          pillarColors: null,
          particleColor: '#ffe28a'
        },
        {
          id: 'obsidian',
          adsNeeded: 1,
          name: 'Ay Gümüşü & Obsidyen',
          nameEn: 'Lunar Obsidian',
          desc: 'Gümüşi ay ışığı şeritleri ve bazalt-gümüş terzi dikişli sütunlar.',
          descEn: 'Silvery moonlight ribbons and basalt-silver stitched pillars.',
          swatch: 'linear-gradient(135deg, #f1f5f9 0%, #93c5fd 50%, #1e293b 100%)',
          beamOverride: {
            beamAura: 'rgba(186, 230, 253, 0.22)',
            beamEdge: 'rgba(224, 242, 254, 0.92)',
            beamFillMid: 'rgba(186, 230, 253, 0.36)',
            beamCore: '#ffffff'
          },
          pillarColors: { top0: '#e2e8f0', topMid: '#94a3b8', top1: '#475569', cliff: '#1e293b', rim: '#f8fafc' },
          particleColor: '#bae6fd'
        },
        {
          id: 'emerald',
          adsNeeded: 1,
          name: 'Zümrüt Yeşim',
          nameEn: 'Emerald Jade',
          desc: 'Astral zümrüt ışık huzmeleri ve oymalı yeşim taşı sütunlar.',
          descEn: 'Astral emerald light shafts and carved jade temple pillars.',
          swatch: 'linear-gradient(135deg, #d1fae5 0%, #34d399 50%, #064e3b 100%)',
          beamOverride: {
            beamAura: 'rgba(52, 211, 153, 0.22)',
            beamEdge: 'rgba(110, 231, 183, 0.9)',
            beamFillMid: 'rgba(167, 243, 208, 0.35)',
            beamCore: '#ecfdf5'
          },
          pillarColors: { top0: '#a7f3d0', topMid: '#34d399', top1: '#059669', cliff: '#064e3b', rim: '#ecfdf5' },
          particleColor: '#6ee7b7'
        },
        {
          id: 'crimson',
          adsNeeded: 2,
          name: 'Kızıl Tutulma',
          nameEn: 'Crimson Eclipse',
          desc: 'Yakut-kehribar kanlı tutulma huzmeleri ve kızıl bronz sütunlar.',
          descEn: 'Ruby-amber blood eclipse sunbeams and crimson bronze pillars.',
          swatch: 'linear-gradient(135deg, #ffe4e6 0%, #fb7185 50%, #4c0519 100%)',
          beamOverride: {
            beamAura: 'rgba(251, 113, 133, 0.24)',
            beamEdge: 'rgba(253, 164, 175, 0.92)',
            beamFillMid: 'rgba(254, 205, 211, 0.35)',
            beamCore: '#fff1f2'
          },
          pillarColors: { top0: '#fecdd3', topMid: '#fb7185', top1: '#be123c', cliff: '#4c0519', rim: '#ffe4e6' },
          particleColor: '#fda4af'
        },
        {
          id: 'astral',
          adsNeeded: 2,
          name: 'Yıldız Tozu Prizması',
          nameEn: 'Astral Stardust',
          desc: 'Eflatun-camgöbeği kuasar huzmeleri ve ametist kristal sütunlar.',
          descEn: 'Violet-cyan quasar sunbeams and royal amethyst pillars.',
          swatch: 'linear-gradient(135deg, #f3e8ff 0%, #c084fc 50%, #3b0764 100%)',
          beamOverride: {
            beamAura: 'rgba(192, 132, 252, 0.24)',
            beamEdge: 'rgba(233, 213, 255, 0.92)',
            beamFillMid: 'rgba(216, 180, 254, 0.36)',
            beamCore: '#faf5ff'
          },
          pillarColors: { top0: '#e9d5ff', topMid: '#c084fc', top1: '#7e22ce', cliff: '#3b0764', rim: '#faf5ff' },
          particleColor: '#e9d5ff'
        }
      ];

      // -----------------------------------------------------------------------
      // Full Bilingual (TR / EN) Localization & Device Language Detection
      // -----------------------------------------------------------------------
      function detectDeviceLanguage() {
        try {
          const list = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || 'tr'];
          for (const item of list) {
            if (!item) continue;
            const low = String(item).toLowerCase();
            if (low.startsWith('tr')) return 'tr';
            if (low.startsWith('en')) return 'en';
          }
        } catch (e) {}
        return 'en';
      }

      let currentLang = detectDeviceLanguage();

      const UI_STRINGS = {
        tr: {
          docTitle: 'UMBRA: Gölge Terzisi',
          brandTitle: 'UMBRA: GÖLGE TERZİSİ',
          topSub: 'Astral Tapınak • 12 Dünya • 360 Bölüm',
          langBadge: '🌐 TR',
          langFull: 'Türkçe (TR)',
          rulesBtn: 'Kurallar',
          heroCrown: '✦ Kadim Işık ve Gölge Bulmacası ✦',
          heroTagline: 'Işık huzmelerini kes, döner prizma aynalarla bük, yarı gölgeleri kesiştir ve on iki kadim tapınağın 360 mührünü karanlıkla dokuyarak uyandır.',
          orbsUnit: 'Küre',
          levelsUnit: 'Bölüm',
          dailyPill: 'Günlük',
          playCta: '▶ Sefer Moduna Başla',
          cardWorldsTitle: '✦ Dünya Haritası',
          cardWorldsDesc: '12 sanatsal tapınak dünyası ve 360 doğrulanmış optik bulmaca',
          cardDailyTitle: '◐ Günlük Tutulma',
          dailySolvedDesc: 'Bugünün tutulması çözüldü! Yeni antrenman için dokun',
          dailyUnsolvedDesc: '{date} tarihli özel tutulma bulmacasını çöz',
          cardEditorTitle: '❖ Bölüm Atölyesi',
          cardEditorDesc: 'Kendi tapınak bulmacanı inşa et, canlı test et ve paylaş',
          cardAchTitle: '♛ Başarımlar',
          achSummaryDesc: '{u} / {t} tapınak nişanı kazanıldı',
          legalVer: 'UMBRA: Gölge Terzisi • v1.3.0 (12 Tapınak • 360 Bölüm)',
          privacyLink: '🔒 Gizlilik Politikası & Veri Güvenliği',
          backMain: '← Ana Menü',
          backShort: '← Menü',
          mapShort: '🗺️ Harita',
          backEditor: '🛠️ Atölyeye Dön',
          worldsHeader: 'Tapınak Haritası',
          levelWord: 'Bölüm',
          dailyTag: '◐ Günlük Tutulma',
          customTag: '❖ Atölye Testi',
          newPractice: '✦ Yeni Antrenman',
          customStrip: 'Atölye Özel Tapınağı — Canlı Test Modu',
          movesFmt: 'Hamle: {m} / İdeal: {i}',
          movesNoIdeal: 'Hamle: {m}',
          gateOpen: '⛩ Geçit Açık',
          gateLocked: '⛩ Kilitli',
          undoBtn: '↩ Geri Al',
          resetBtn: '↻ Sıfırla',
          hintBtn: '💡 İpucu',
          legMovable: 'Hareketli Sütun',
          legFixed: 'Sabit Monolit',
          legRotary: '🔄 Döner Ayna (90°)',
          legGlass: 'Kristal Cam',
          legMoon: '🌙 Hilal',
          legEclipse: '🌑 Çift Hilal',
          legSun: '☀️ Güneş',
          editorHeader: 'Bölüm Atölyesi',
          editorIntro: 'Aşağıdan bir taş, döner ayna veya mühür seçip ızgara karelerine (fener için dış ray yuvalarına) dokunun. Döner aynanın başlangıç açısını değiştirmek için aynı kareye tekrar dokunun. Hazır olduğunda <strong>▶ Test Et</strong> ile oyna!',
          editorStatusDefault: 'Dış ray yuvalarına dokunarak fener ekleyin, avluya sütun, döner ayna ve mühür dizin.',
          editorStatusLantern: 'Fener eklemek için ızgara dışındaki yuvarlak ray yuvalarına dokunun.',
          editorNeedTarget: '⚠️ Test etmek için en az 1 fener ve 1 hedef mühür (Hilal/Güneş) ekleyin.',
          editorAlreadySolved: '⚠️ Bu düzenek zaten çözülmüş durumda! Bulmaca olması için bir taşı, aynayı veya feneri başlangıç konumuna alın.',
          editorClearBtn: '🗑️ Temizle',
          editorShareBtn: '📋 Kod / Paylaş',
          editorPlayBtn: '▶ Test Et',
          achHeader: 'Nişanlar & İstatistikler',
          statMoves: 'Toplam Hamle: {n}',
          statPerfects: '3 Küreli Bölüm: {n}',
          statDaily: 'Günlük Zafer: {n}',
          fbDefault: 'Fenerleri rayda kaydırın, taşları sürükleyin veya 🔄 Döner Aynalara dokunarak 90° çevirin.',
          fbParadox: '⚠️ Paradoks Kilidi: Açılan kapıdan geçen ışık ◈ Gölge Anahtarı gölgesini sildiği için kapı kilitli kalıyor!',
          fbWashed: '⚠️ Çapraz Aydınlatma: Yandan gelen doğrudan ışık bir mührün gölgesini siliyor!',
          fbShadowSun: '⚠️ Güneş mührünün üzerine gölge düşüyor! Güneş doğrudan ışık almalı.',
          fbGlassEclipse: '⚠️ Çift Hilal (Derin Tutulma) için kesişen gölgelerden en az biri Taş Sütun gölgesi olmalıdır.',
          fbHalfMoon: '✦ Kristal cam tek başına yarı gölge üretir; tam gölge için ikinci bir gölgeyle kesiştirin.',
          fbWin: '✦ Mühürler uyandı! Tüm ışık ve gölge dengesi tamamlandı.',
          fbGateInfo: 'Bronz Kapı yalnızca ◈ Gölge Anahtarı karanlıkta kaldığında açılır.',
          fbFixedInfo: 'Bu koyu monolit zemine mühürlüdür, hareket ettirilemez.',
          fbRotated: '🔄 Döner ayna 90° çevrildi.',
          fbOnRune: 'Sütunlar ve aynalar doğrudan zemin mühürlerinin üzerine konulamaz.',
          fbUndone: 'Son hamle geri alındı.',
          hintPrefix: '💡 İpucu: ',
          tagLantern: 'FENER',
          tagMirror: 'AYNA SEÇİLİ',
          tagRotary: 'DÖNER AYNA (90°)',
          tagGlass: 'CAM SEÇİLİ',
          tagStone: 'TAŞ SEÇİLİ',
          winCrown: '✦ Mühürler Uyandı ✦',
          winSolvedSuffix: ' Çözüldü!',
          winPerfectFmt: 'Kusursuz çözüm! ({m} hamlede ideal rekor)',
          winMovesFmt: '{m} hamlede tamamladınız (İdeal: {i}).',
          btnInspect: 'Tahtayı İncele',
          btnNext: 'Sonraki Bölüm →',
          btnNextPractice: '✦ Yeni Antrenman →',
          toastNewAch: '♛ Yeni Tapınak Nişanı Kazanıldı!',
          toastCopied: '📋 Bölüm kodu panoya kopyalandı!',
          toastImported: '📥 Bölüm doğrulandı ve yüklendi!',
          toastInvalidCode: '⚠️ Geçersiz bölüm kodu.',
          toastUnreadableCode: '⚠️ Bölüm kodu okunamadı.',
          toastWiped: 'Tüm yerel kayıtlar cihazdan silindi.',
          toastExitBack: 'Oyundan çıkmak için tekrar Geri yapın',
          toastLangChanged: '🌐 Dil Türkçe olarak ayarlandı',
          rulesTitle: '✦ Tapınak Kuralları ✦',
          rulesClose: 'Anladım, Oyna!',
          rulesItems: [
            '<strong>1. Işık Mücevheri Sayısı = Gölge Boyu:</strong> Sütunların üzerindeki parlayan mücevher sayısı (1, 2 veya 3), ışığın tam tersi yönünde kaç kare gölge düşeceğini belirler. Gölge bittiği anda güneş huzmesi yoluna devam eder.',
            '<strong>2. Çapraz Aydınlatma &amp; Tutulma Zinciri:</strong> Bir karenin üzerinde gölge olsa bile yandan gelen engelsiz ışık huzmesi gölgeyi siler. Başka bir sütunun gölgesi içinde kalan sütun, ayna veya prizma çalışmaz.',
            '<strong>3. 45° Prizma ve 🔄 Döner Aynalar (2. Dünya):</strong> Kristal aynalar ışığı 90° kırar. Altın kadranlı <strong>🔄 Döner Aynalar</strong> sabit kaidelidir; dokunduğunuzda 90° dönerek ışık yolunu değiştirir.',
            '<strong>4. Kristal Cam &amp; Çift Hilal (3. Dünya):</strong> Mavi Cam Sütunlar <em>yarı gölge</em> üretir; iki yarı gölge kesişirse tam gölge (🌙) olur. <strong>🌑 Çift Hilal</strong> en az bir taş gölgesi içeren kesişim ister.',
            '<strong>5. Gölge Anahtarı ◈ &amp; Bronz Kapı (4. Dünya):</strong> Turkuaz <strong>◈</strong> mührü tam gölgeyle örtüldüğünde bronz çarklı kapılar açılır.',
            '<strong>6. Bölücü Prizma, Dişli Fener &amp; Renk Filtreleri (5. Dünya):</strong> <strong>🔀 Bölücü Prizma</strong> ışığı hem düz geçirir hem 90° kırar. <strong>⚙️ Dişli Fenerler</strong> ters yönde senkronize kayar. <strong>🟠 Kehribar</strong> ve <strong>🔵 Camgöbeği</strong> filtreler kendi rengindeki Güneş\'i yakar; ikisi kesişirse yeniden saf <strong>Beyaz Güneş</strong> doğar!'
          ],
          settingsTitle: 'Ayarlar',
          lblLang: 'Oyun Dili / Language',
          lblSfx: 'Ses Efektleri',
          lblMusic: 'Astral Zen Müziği',
          lblParticles: 'Güneş Tozu & Şok Halkaları',
          lblPrivacy: 'Gizlilik ve Veri Güvenliği',
          lblReset: 'Kayıtlı İlerlemeyi Sıfırla',
          onText: 'Açık',
          offText: 'Kapalı',
          highText: 'Yüksek',
          viewPrivacyBtn: '🔒 İncele',
          resetBtnText: 'Sıfırla',
          resetConfirmText: 'Emin misin? Tekrar Dokun',
          closeText: 'Kapat',
          okText: 'Tamam',
          privacyTitle: '🔒 Gizlilik Politikası',
          privacyItems: [
            '<strong>1. Adil Reklam Politikası:</strong> 1. Tapınak (Kumtaşı Tapınağı, Bölüm 1–30) tamamen reklamsızdır. Sonraki 11 tapınakta (Bölüm 31–360) yalnızca 5 bölümde bir bölüm geçişinde kısa reklam, ayrıca yalnızca isteğinizle İpucu veya Kozmetik Paket açarken ödüllü reklam gösterilir.',
            '<strong>2. Veri Güvenliği &amp; Reklam Köprüsü:</strong> Çevrimdışı web paketinde harici sunucuya kişisel veri gönderilmez. Google Play sürümünde Google AdMob SDK etkinleştirildiğinde reklam gösterimi ve dolandırıcılık önleme amacıyla cihaz reklam kimliği (Advertising ID) ve reklam etkileşim verisi Google gizlilik standartlarına (GDPR/UMP) uygun işlenebilir.',
            '<strong>3. Yerel Kayıt, Yedekleme ve Silme Hakkı:</strong> İlerlemeniz, açılan kozmetikler ve tercihleriniz yalnızca cihaz belleğinde (<em>localStorage</em>) saklanır. <strong>Ayarlar → Kayıtlı İlerlemeyi Sıfırla</strong> ile tüm verileri anında silebilirsiniz.',
            '<strong>4. Tüm Yaş Gruplarının Güvenliği:</strong> Oyun şiddet, kumar, sohbet veya zorunlu satın alma içermez; Google Play Kullanıcı Verileri ve Reklam politikalarıyla tam uyumludur.'
          ],
          shareTitle: 'Bölüm Kodu Paylaş / Yükle',
          shareBody: 'Bu kodu kopyalayıp paylaşabilir veya başka bir oyuncunun bölüm kodunu aşağıya yapıştırıp yükleyebilirsin:',
          copyBtn: '📋 Kopyala',
          importBtn: '📥 Kodu Yükle',
          customLvlTitle: 'Atölye Özel Bölüm',
          customLvlLesson: 'Kendi inşa ettiğin özel tapınak bulmacası! Tüm mühürleri uyandır.',
          customLvlWin: 'Kendi tasarladığın bulmacayı başarıyla doğruladın!',
          cardCosmeticsTitle: '🎨 Tapınak Kozmetikleri',
          cardCosmeticsDesc: 'Ödüllü reklamla Ay Gümüşü, Zümrüt Yeşim, Kızıl Tutulma ve Yıldız Tozu ışık temalarını aç',
          cosmeticsTitle: '🎨 Tapınak Kozmetikleri',
          cosmeticsSub: 'Kısa ödüllü reklam izleyerek kadim ışık huzmesi ve taş işlemelerini kalıcı olarak açabilirsin:',
          cosmeticEquipped: '✓ Kullanımda',
          cosmeticUse: 'Seç',
          cosmeticWatch1: '🎬 Reklam İzle • Aç',
          cosmeticWatchN: '🎬 Reklam İzle ({p}/{n})',
          cosmeticUnlockedToast: '🎨 Yeni kozmetik tema açıldı ve kuşanıldı!',
          cosmeticProgressToast: '🎬 Reklam ilerlemesi kaydedildi ({p}/{n})!',
          hintFreeBtn: '💡 İpucu',
          hintAdBtn: '💡 İpucu 🎬',
          legSplitter: '🔀 Bölücü',
          legFilter: '🟠/🔵 Filtre',
          tagSplitter: 'BÖLÜCÜ PRİZMA',
          tagFilterAmber: 'KEHRİBAR FİLTRE',
          tagFilterCyan: 'CAMGÖBEĞİ FİLTRE',
          fbWrongColorSun: '⚠️ Renkli Güneş mührüne yanlış renkte ışık geliyor! Doğru prizma filtresini kullanın.',
          fbNeedWhiteSun: '⚠️ Beyaz Güneş mührü saf beyaz ışık veya Kehribar + Camgöbeği kesişimi (Beyaz Sentez) ister!',
          lblHaptics: 'Dokunsal Titreşim (Haptic)',
          lblContrast: 'Renk Körlüğü Sembol Modu',
          lblBackup: 'Bulut / Cihaz Kayıt Yedeği',
          btnBackupOpen: '☁️ Yedekle',
          backupTitle: '☁️ Kayıt Yedeği',
          backupBody: 'Tüm 360 bölüm ilerlemeni, açtığın kozmetik paketleri ve günlük tutulma serini kopyalayıp saklayabilir veya başka bir cihazdan geri yükleyebilirsin:',
          btnCopyBackup: '📋 Yedeği Kopyala',
          btnRestoreBackup: '📥 Geri Yükle',
          toastBackupCopied: '☁️ Kayıt yedeği panoya kopyalandı!',
          toastBackupRestored: '☁️ Kayıt yedeği başarıyla geri yüklendi!',
          toastBackupInvalid: '⚠️ Geçersiz yedek kodu.',
          btnShareResult: '📤 Paylaş',
          toastResultCopied: '📤 Çözüm kartı panoya kopyalandı!',
          streakLabel: '🔥 Seri: {n} Gün',
          verifyLocked: '🔒 Paylaşım için Doğrulanmadı — Önce ▶ Test Et ile bölümü çözün',
          verifyOk: '✓ Doğrulandı (İdeal Hamle: {m}) — Paylaşıma Hazır!',
          shareUnverifiedNotice: '🔒 Kendi bölüm kodunu üretmek için önce ▶ Test Et ile bölümünü bir kez çözerek doğrula! (Başka bir oyuncunun kodunu yüklemek için buraya yapıştırıp Kodu Yükle diyebilirsin.)',
          adBadgeInterstitial: 'TAPINAK ARASI REKLAM • 5 BÖLÜMDE BİR',
          adBadgeRewarded: 'ÖDÜLLÜ REKLAM • İSTEĞE BAĞLI',
          adTitleInterstitial: 'UMBRA Tapınak Geçişi',
          adDescInterstitial: '1. Tapınak tamamen reklamsızdır; sonraki tapınaklarda yalnızca 5 bölümde bir kısa sponsor molası gösterilir.',
          adTitleHint: 'Tapınak İpucu Ödülü',
          adDescHint: 'Kısa tanıtım tamamlandığında sıradaki ideal hamle tahta üzerinde gösterilecek.',
          adTitleCosmetic: 'Kozmetik Tema Ödülü',
          adDescCosmetic: 'Kısa tanıtım tamamlandığında seçtiğin tapınak kozmetik paketi ilerlemesi açılacak.',
          adWaitFmt: 'Lütfen Bekleyin ({s})',
          adClaimReward: '✦ Ödülü Al ve Devam Et',
          adSkipContinue: 'Reklamı Kapat ve Devam Et →',
          adCancelBtn: '✕ Vazgeç',
          allTemplesChip: 'Tümü (12)',
          templeChipFmt: 'Tapınak {n}'
        },
        en: {
          docTitle: 'UMBRA: Shadow Tailor',
          brandTitle: 'UMBRA: SHADOW TAILOR',
          topSub: 'Astral Temple • 12 Worlds • 360 Levels',
          langBadge: '🌐 EN',
          langFull: 'English (EN)',
          rulesBtn: 'Rules',
          heroCrown: '✦ Ancient Light & Shadow Puzzle ✦',
          heroTagline: 'Slice sunbeams, pivot rotary prism mirrors, intersect penumbras, and weave shadows across twelve ancient temples and 360 sacred seals.',
          orbsUnit: 'Orbs',
          levelsUnit: 'Levels',
          dailyPill: 'Daily',
          playCta: '▶ Play Campaign',
          cardWorldsTitle: '✦ World Map',
          cardWorldsDesc: '12 illustrated temple worlds and 360 verified optical puzzles',
          cardDailyTitle: '◐ Daily Eclipse',
          dailySolvedDesc: 'Today\'s eclipse solved! Tap for a new practice puzzle',
          dailyUnsolvedDesc: 'Solve the special eclipse puzzle for {date}',
          cardEditorTitle: '❖ Level Studio',
          cardEditorDesc: 'Build your own temple puzzle, playtest live, and share via code',
          cardAchTitle: '♛ Achievements',
          achSummaryDesc: '{u} / {t} temple medals unlocked',
          legalVer: 'UMBRA: Shadow Tailor • v1.3.0 (12 Temples • 360 Levels)',
          privacyLink: '🔒 Privacy Policy & Data Safety',
          backMain: '← Main Menu',
          backShort: '← Menu',
          mapShort: '🗺️ Map',
          backEditor: '🛠️ Back to Studio',
          worldsHeader: 'Temple World Map',
          levelWord: 'Level',
          dailyTag: '◐ Daily Eclipse',
          customTag: '❖ Studio Playtest',
          newPractice: '✦ New Practice',
          customStrip: 'Custom Studio Temple — Live Playtest Mode',
          movesFmt: 'Moves: {m} / Ideal: {i}',
          movesNoIdeal: 'Moves: {m}',
          gateOpen: '⛩ Gate Open',
          gateLocked: '⛩ Locked',
          undoBtn: '↩ Undo',
          resetBtn: '↻ Reset',
          hintBtn: '💡 Hint',
          legMovable: 'Movable Pillar',
          legFixed: 'Fixed Monolith',
          legRotary: '🔄 Rotary Mirror (90°)',
          legGlass: 'Crystal Glass',
          legMoon: '🌙 Moon',
          legEclipse: '🌑 Deep Eclipse',
          legSun: '☀️ Sun',
          editorHeader: 'Level Studio',
          editorIntro: 'Select a pillar, rotary mirror, or seal below and tap grid tiles (or outer rail sockets for lanterns). Tap an existing rotary mirror again to flip its starting angle. Hit <strong>▶ Playtest</strong> when ready!',
          editorStatusDefault: 'Tap outer rail sockets to place lanterns; arrange pillars, rotary mirrors, and seals inside.',
          editorStatusLantern: 'Tap the circular rail sockets outside the grid to add or remove a lantern.',
          editorNeedTarget: '⚠️ Add at least 1 lantern and 1 target seal (Moon/Sun/Eclipse) to playtest.',
          editorAlreadySolved: '⚠️ This layout is already solved! Move a pillar, mirror, or lantern to a starting spot.',
          editorClearBtn: '🗑️ Clear',
          editorShareBtn: '📋 Code / Share',
          editorPlayBtn: '▶ Playtest',
          achHeader: 'Medals & Statistics',
          statMoves: 'Total Moves: {n}',
          statPerfects: '3-Orb Levels: {n}',
          statDaily: 'Daily Wins: {n}',
          fbDefault: 'Slide lanterns along rails, drag pillars, or tap 🔄 Rotary Mirrors to pivot them 90°.',
          fbParadox: '⚠️ Paradox Lock: Light passing through the open gate erases the ◈ Shadow Key\'s shadow, keeping it locked!',
          fbWashed: '⚠️ Cross-Illumination: Unblocked perpendicular sunlight is erasing a seal\'s shadow!',
          fbShadowSun: '⚠️ A shadow is falling on a Sun seal! Sun seals require direct sunlight.',
          fbGlassEclipse: '⚠️ Deep Eclipse requires at least one solid Stone Pillar shadow in the intersection.',
          fbHalfMoon: '✦ Crystal glass casts a half-shadow (penumbra) alone; intersect a second shadow for full darkness.',
          fbWin: '✦ Seals awakened! Perfect harmony of light and shadow achieved.',
          fbGateInfo: 'The Bronze Gate opens only while the turquoise ◈ Shadow Key rests in full shadow.',
          fbFixedInfo: 'This dark monolith is sealed into the floor and cannot move.',
          fbRotated: '🔄 Rotary mirror pivoted 90°.',
          fbOnRune: 'Pillars and mirrors cannot be placed directly on floor seals.',
          fbUndone: 'Last move undone.',
          hintPrefix: '💡 Hint: ',
          tagLantern: 'LANTERN',
          tagMirror: 'MIRROR',
          tagRotary: 'ROTARY (TAP 90°)',
          tagGlass: 'GLASS',
          tagStone: 'PILLAR',
          winCrown: '✦ Seals Awakened ✦',
          winSolvedSuffix: ' Solved!',
          winPerfectFmt: 'Flawless solution! ({m}-move ideal record)',
          winMovesFmt: 'Completed in {m} moves (Ideal: {i}).',
          btnInspect: 'Inspect Board',
          btnNext: 'Next Level →',
          btnNextPractice: '✦ New Practice →',
          toastNewAch: '♛ New Temple Medal Unlocked!',
          toastCopied: '📋 Level code copied to clipboard!',
          toastImported: '📥 Level verified and loaded!',
          toastInvalidCode: '⚠️ Invalid level code.',
          toastUnreadableCode: '⚠️ Could not read level code.',
          toastWiped: 'All local save data erased from device.',
          toastExitBack: 'Press Back again to exit game',
          toastLangChanged: '🌐 Language set to English',
          rulesTitle: '✦ Temple Rules ✦',
          rulesClose: 'Got It, Let\'s Play!',
          rulesItems: [
            '<strong>1. Light Gems = Shadow Length:</strong> Glowing gems (1, 2, or 3) on a pillar set how many tiles of shadow it casts opposite the light. Right past the shadow, sunlight re-emerges!',
            '<strong>2. Cross-Illumination &amp; Eclipse Chain:</strong> Direct perpendicular light erases existing shadows. Any pillar, mirror, or prism inside another block\'s shadow becomes inactive.',
            '<strong>3. 45° Prism &amp; 🔄 Rotary Mirrors (World 2):</strong> Crystal mirrors bend sunbeams 90°. Golden-dial <strong>🔄 Rotary Mirrors</strong> sit on fixed turntables—tap them to pivot 90° in place.',
            '<strong>4. Crystal Glass &amp; Deep Eclipse (World 3):</strong> Blue Glass Pillars cast a <em>half-shadow</em>; two intersecting half-shadows form a full shadow (🌙). <strong>🌑 Deep Eclipse</strong> requires an intersection with at least one Stone shadow.',
            '<strong>5. Shadow Key ◈ &amp; Bronze Gate (World 4):</strong> Covering the turquoise <strong>◈</strong> key in full shadow retracts bronze clockwork gates.',
            '<strong>6. Beam Splitter, Geared Lanterns &amp; Filters (World 5):</strong> <strong>🔀 Beam Splitters</strong> send light both straight and 90° sideways. <strong>⚙️ Geared Lanterns</strong> slide in opposite sync. <strong>🟠 Amber</strong> and <strong>🔵 Cyan</strong> filters awaken matching Suns—intersect both colors to synthesize pure <strong>White Sunlight</strong>!'
          ],
          settingsTitle: 'Settings',
          lblLang: 'Language / Oyun Dili',
          lblSfx: 'Sound Effects',
          lblMusic: 'Astral Zen Music',
          lblParticles: 'Sun Motes & Shockwaves',
          lblPrivacy: 'Privacy & Data Safety',
          lblReset: 'Reset Saved Progress',
          onText: 'On',
          offText: 'Off',
          highText: 'High',
          viewPrivacyBtn: '🔒 View',
          resetBtnText: 'Reset',
          resetConfirmText: 'Are you sure? Tap again',
          closeText: 'Close',
          okText: 'OK',
          privacyTitle: '🔒 Privacy Policy',
          privacyItems: [
            '<strong>1. Fair Ad Schedule:</strong> World 1 (Sandstone Temple, Levels 1–30) is 100% ad-free. In Worlds 2–12 (Levels 31–360), brief interstitial ads appear only once every 5 completed levels at level transitions, plus optional Rewarded Ads only when you choose to unlock Hints or Cosmetic Packs.',
            '<strong>2. Data Safety &amp; Ad Bridge:</strong> Offline builds transmit zero personal data. When Google AdMob SDK is enabled in the Google Play build, device Advertising ID and ad interaction signals may be processed by Google under GDPR/UMP consent standards.',
            '<strong>3. Local Storage, Backup &amp; Erasure:</strong> Puzzle progress, unlocked cosmetics, and preferences live locally on your device (<em>localStorage</em>) and can be permanently erased anytime via <strong>Settings → Reset Saved Progress</strong>.',
            '<strong>4. Safe for All Audiences:</strong> Contains no violence, gambling, chat, or forced purchases, adhering strictly to Google Play User Data and Better Ads policies.'
          ],
          shareTitle: 'Share / Import Level Code',
          shareBody: 'Copy this code to share your puzzle, or paste another player\'s level code below to load it:',
          copyBtn: '📋 Copy',
          importBtn: '📥 Load Code',
          customLvlTitle: 'Custom Studio Level',
          customLvlLesson: 'Your custom-crafted temple puzzle! Awaken every seal on the courtyard.',
          customLvlWin: 'You verified and solved your own custom temple puzzle!',
          cardCosmeticsTitle: '🎨 Temple Cosmetics',
          cardCosmeticsDesc: 'Unlock Lunar Obsidian, Emerald Jade, Crimson Eclipse & Astral Stardust themes via rewarded ads',
          cosmeticsTitle: '🎨 Temple Cosmetics',
          cosmeticsSub: 'Watch a short rewarded ad to permanently unlock ancient sunbeam and stone themes:',
          cosmeticEquipped: '✓ Equipped',
          cosmeticUse: 'Equip',
          cosmeticWatch1: '🎬 Watch Ad • Unlock',
          cosmeticWatchN: '🎬 Watch Ad ({p}/{n})',
          cosmeticUnlockedToast: '🎨 New cosmetic theme unlocked and equipped!',
          cosmeticProgressToast: '🎬 Ad progress recorded ({p}/{n})!',
          hintFreeBtn: '💡 Hint',
          hintAdBtn: '💡 Hint 🎬',
          legSplitter: '🔀 Splitter',
          legFilter: '🟠/🔵 Filter',
          tagSplitter: 'BEAM SPLITTER',
          tagFilterAmber: 'AMBER FILTER',
          tagFilterCyan: 'CYAN FILTER',
          fbWrongColorSun: '⚠️ Wrong light color striking a chromatic Sun seal! Route through the matching prism filter.',
          fbNeedWhiteSun: '⚠️ White Sun seal requires pure white sunlight or Amber + Cyan intersection (White Synthesis)!',
          lblHaptics: 'Haptic Vibration',
          lblContrast: 'Colorblind Symbol Mode',
          lblBackup: 'Cloud / Device Save Backup',
          btnBackupOpen: '☁️ Backup',
          backupTitle: '☁️ Save Backup',
          backupBody: 'Copy your save code to back up all 360 levels, unlocked cosmetics, and daily streak, or paste a backup code to restore on another device:',
          btnCopyBackup: '📋 Copy Backup',
          btnRestoreBackup: '📥 Restore',
          toastBackupCopied: '☁️ Save backup copied to clipboard!',
          toastBackupRestored: '☁️ Save backup restored!',
          toastBackupInvalid: '⚠️ Invalid backup code.',
          btnShareResult: '📤 Share',
          toastResultCopied: '📤 Victory card copied to clipboard!',
          streakLabel: '🔥 Streak: {n}d',
          verifyLocked: '🔒 Unverified for Export — Solve once via ▶ Playtest first',
          verifyOk: '✓ Verified (Ideal Moves: {m}) — Ready to Share!',
          shareUnverifiedNotice: '🔒 Solve your puzzle once via ▶ Playtest to generate its verified share code! (To import someone else\'s code, paste it here and tap Load Code.)',
          adBadgeInterstitial: 'TEMPLE BREAK AD • EVERY 5 LEVELS',
          adBadgeRewarded: 'REWARDED AD • OPTIONAL',
          adTitleInterstitial: 'UMBRA Temple Interlude',
          adDescInterstitial: 'Temple 1 is 100% ad-free; later temples show a brief sponsor interlude only once every 5 completed levels.',
          adTitleHint: 'Temple Hint Reward',
          adDescHint: 'Watch until the timer finishes to reveal the next ideal move on the courtyard.',
          adTitleCosmetic: 'Cosmetic Pack Reward',
          adDescCosmetic: 'Watch until the timer finishes to advance and unlock your selected temple cosmetic theme.',
          adWaitFmt: 'Please Wait ({s})',
          adClaimReward: '✦ Claim Reward & Continue',
          adSkipContinue: 'Close Ad & Continue →',
          adCancelBtn: '✕ Cancel',
          allTemplesChip: 'All (12)',
          templeChipFmt: 'Temple {n}'
        }
      };

      function t(key, vars) {
        const dict = UI_STRINGS[currentLang] || UI_STRINGS.tr;
        let str = dict[key] !== undefined ? dict[key] : UI_STRINGS.tr[key] || key;
        if (vars && typeof str === 'string') {
          Object.keys(vars).forEach(k => {
            str = str.split('{' + k + '}').join(String(vars[k]));
          });
        }
        return str;
      }

      function locField(obj, field) {
        if (!obj) return '';
        if (currentLang === 'en' && obj[field + 'En']) return obj[field + 'En'];
        return obj[field] || '';
      }

      const WORLDS = [
        {
          id: 1,
          name: '1. Dünya: Kumtaşı Tapınağı',
          nameEn: 'World 1: Sandstone Temple',
          shortName: 'Kumtaşı Tapınağı',
          shortNameEn: 'Sandstone Temple',
          mechanic: 'Gölge Boyu, Çapraz Işık Silinmesi ve Tutulma Zinciri (30 Bölüm • Reklamsız)',
          mechanicEn: 'Shadow Length, Cross-Illumination & Eclipse Chains (30 Levels • Ad-Free)',
          art: WORLD_IMAGES[1],
          courtyardBg: '#141f31',
          frameStroke: '#e2b768',
          tileAmbientTop: '#ebd9bc',
          tileAmbientBot: '#cfb792',
          tileLitTop: '#fff7e0',
          tileLitBot: '#f5dfa8',
          tileHalfTop: '#8f8478',
          tileHalfBot: '#73685d',
          tileShadowTop: '#21324a',
          tileShadowBot: '#162234',
          tileEclipseTop: '#101828',
          tileEclipseBot: '#090e19',
          beamAura: 'rgba(255, 196, 72, 0.18)',
          beamEdge: 'rgba(255, 214, 110, 0.85)',
          beamFillMid: 'rgba(255, 238, 178, 0.34)',
          beamCore: '#fffef4',
          flareColor: '#ffd978'
        },
        {
          id: 2,
          name: '2. Dünya: Kristal Gözlemevi',
          nameEn: 'World 2: Crystal Observatory',
          shortName: 'Kristal Gözlemevi',
          shortNameEn: 'Crystal Observatory',
          mechanic: '45° Kayar Prizma Aynalar ve 90° Döner Usturlap Aynaları (30 Bölüm)',
          mechanicEn: '45° Sliding Prism Mirrors & 90° Rotary Astrolabe Mirrors (30 Levels)',
          art: WORLD_IMAGES[2],
          courtyardBg: '#102033',
          frameStroke: '#7ee8ff',
          tileAmbientTop: '#d7e6f2',
          tileAmbientBot: '#b6cce0',
          tileLitTop: '#f2fcff',
          tileLitBot: '#cceeff',
          tileHalfTop: '#768ea3',
          tileHalfBot: '#5c7286',
          tileShadowTop: '#1a2f4a',
          tileShadowBot: '#101f33',
          tileEclipseTop: '#0b1524',
          tileEclipseBot: '#060c16',
          beamAura: 'rgba(120, 232, 255, 0.2)',
          beamEdge: 'rgba(150, 242, 255, 0.88)',
          beamFillMid: 'rgba(205, 250, 255, 0.35)',
          beamCore: '#ffffff',
          flareColor: '#9cf5ff'
        },
        {
          id: 3,
          name: '3. Dünya: Alacakaranlık Bahçesi',
          nameEn: 'World 3: Twilight Garden',
          shortName: 'Alacakaranlık Bahçesi',
          shortNameEn: 'Twilight Garden',
          mechanic: 'Yarı Saydam Kristal Cam Yarı Gölgeleri ve 🌑 Çift Hilal Tutulması (30 Bölüm)',
          mechanicEn: 'Translucent Crystal Glass Penumbras & 🌑 Deep Eclipse Seals (30 Levels)',
          art: WORLD_IMAGES[3],
          courtyardBg: '#1e1532',
          frameStroke: '#d5a6ff',
          tileAmbientTop: '#e3d6f0',
          tileAmbientBot: '#c4b1d9',
          tileLitTop: '#fff3f8',
          tileLitBot: '#f5d6e8',
          tileHalfTop: '#87769e',
          tileHalfBot: '#6a5982',
          tileShadowTop: '#2a1d47',
          tileShadowBot: '#1b1230',
          tileEclipseTop: '#120b24',
          tileEclipseBot: '#090514',
          beamAura: 'rgba(255, 180, 132, 0.2)',
          beamEdge: 'rgba(255, 206, 162, 0.86)',
          beamFillMid: 'rgba(255, 228, 202, 0.34)',
          beamCore: '#fffaf5',
          flareColor: '#ffd4b8'
        },
        {
          id: 4,
          name: '4. Dünya: Mekanik Kule',
          nameEn: 'World 4: Clockwork Tower',
          shortName: 'Mekanik Kule',
          shortNameEn: 'Clockwork Tower',
          mechanic: 'Gölge Anahtarları (◈), Çarklı Bronz Kapılar ve Döner Aynalar (30 Bölüm)',
          mechanicEn: 'Shadow Keys (◈), Bronze Clockwork Gates & Rotary Mirrors (30 Levels)',
          art: WORLD_IMAGES[4],
          courtyardBg: '#1b191e',
          frameStroke: '#e0a958',
          tileAmbientTop: '#e2d4c3',
          tileAmbientBot: '#c5b39d',
          tileLitTop: '#fff4dc',
          tileLitBot: '#f0d9a6',
          tileHalfTop: '#857d7a',
          tileHalfBot: '#69615e',
          tileShadowTop: '#202936',
          tileShadowBot: '#151c26',
          tileEclipseTop: '#0e131b',
          tileEclipseBot: '#070a10',
          beamAura: 'rgba(255, 184, 62, 0.2)',
          beamEdge: 'rgba(255, 208, 108, 0.88)',
          beamFillMid: 'rgba(255, 232, 165, 0.35)',
          beamCore: '#fffdf0',
          flareColor: '#ffd478'
        },
        {
          id: 5,
          name: '5. Dünya: Şafak Tapınağı',
          nameEn: 'World 5: Dawn Temple',
          shortName: 'Şafak Tapınağı',
          shortNameEn: 'Dawn Temple',
          mechanic: 'Işık Bölücü Prizmalar, Dişli Bağlı Fenerler ve Kromatik Renk Filtreleri (30 Bölüm)',
          mechanicEn: 'Beam Splitters, Geared Twin Lanterns & Chromatic Light Filters (30 Levels)',
          art: WORLD_IMAGES[5],
          courtyardBg: '#1c1828',
          frameStroke: '#ffbe76',
          tileAmbientTop: '#eee2d8',
          tileAmbientBot: '#d3bfb2',
          tileLitTop: '#fff9ed',
          tileLitBot: '#ffe4be',
          tileHalfTop: '#917f88',
          tileHalfBot: '#73626c',
          tileShadowTop: '#241e38',
          tileShadowBot: '#171226',
          tileEclipseTop: '#0f0b1c',
          tileEclipseBot: '#07050f',
          beamAura: 'rgba(255, 190, 118, 0.22)',
          beamEdge: 'rgba(255, 216, 145, 0.9)',
          beamFillMid: 'rgba(255, 238, 195, 0.36)',
          beamCore: '#ffffff',
          flareColor: '#ffe0a3'
        },
        {
          id: 6,
          name: '6. Dünya: Aytaşı Sarnıcı',
          nameEn: 'World 6: Moonstone Cistern',
          shortName: 'Aytaşı Sarnıcı',
          shortNameEn: 'Moonstone Cistern',
          mechanic: 'Yansıyan Yarı Gölgeler: Aynalar, Kristal Cam ve Sarnıç Tutulmaları (30 Bölüm)',
          mechanicEn: 'Reflected Penumbras: Mirrors, Crystal Glass & Cistern Eclipses (30 Levels)',
          art: WORLD_IMAGES[6],
          courtyardBg: '#0d1e29',
          frameStroke: '#64dfdf',
          tileAmbientTop: '#d3e8e8',
          tileAmbientBot: '#afcaca',
          tileLitTop: '#eeffff',
          tileLitBot: '#c2f0f0',
          tileHalfTop: '#6c8b91',
          tileHalfBot: '#516d73',
          tileShadowTop: '#163140',
          tileShadowBot: '#0e212b',
          tileEclipseTop: '#08141c',
          tileEclipseBot: '#040b10',
          beamAura: 'rgba(100, 223, 223, 0.21)',
          beamEdge: 'rgba(144, 244, 244, 0.88)',
          beamFillMid: 'rgba(204, 252, 252, 0.34)',
          beamCore: '#ffffff',
          flareColor: '#99f6f6'
        },
        {
          id: 7,
          name: '7. Dünya: Kehribar Kütüphanesi',
          nameEn: 'World 7: Amber Library',
          shortName: 'Kehribar Kütüphanesi',
          shortNameEn: 'Amber Library',
          mechanic: 'Vitray Parşömenler: Kehribar/Camgöbeği Filtreler ve Döner Aynalar (30 Bölüm)',
          mechanicEn: 'Stained Scrolls: Amber/Cyan Filters & Sliding/Rotary Mirrors (30 Levels)',
          art: WORLD_IMAGES[7],
          courtyardBg: '#231812',
          frameStroke: '#f5a65b',
          tileAmbientTop: '#ead8c5',
          tileAmbientBot: '#cbb399',
          tileLitTop: '#fff5e8',
          tileLitBot: '#f7dbb6',
          tileHalfTop: '#8c7768',
          tileHalfBot: '#6e5b4e',
          tileShadowTop: '#2b201c',
          tileShadowBot: '#1c1411',
          tileEclipseTop: '#120c0a',
          tileEclipseBot: '#080504',
          beamAura: 'rgba(245, 166, 91, 0.22)',
          beamEdge: 'rgba(255, 198, 130, 0.88)',
          beamFillMid: 'rgba(255, 226, 185, 0.35)',
          beamCore: '#fffdf8',
          flareColor: '#ffc88a'
        },
        {
          id: 8,
          name: '8. Dünya: Mermer Usturlap',
          nameEn: 'World 8: Marble Astrolabe',
          shortName: 'Mermer Usturlap',
          shortNameEn: 'Marble Astrolabe',
          mechanic: 'Göksel Kadranlar: Dişli Bağlı Fenerler ve Çoklu Döner Ayna Ağları (30 Bölüm)',
          mechanicEn: 'Celestial Dials: Geared Twin Lanterns & Multi-Rotary Mirror Networks (30 Levels)',
          art: WORLD_IMAGES[8],
          courtyardBg: '#161d34',
          frameStroke: '#d4deff',
          tileAmbientTop: '#e8ecf7',
          tileAmbientBot: '#c7d0e8',
          tileLitTop: '#ffffff',
          tileLitBot: '#e3ebff',
          tileHalfTop: '#7f89a8',
          tileHalfBot: '#626b8a',
          tileShadowTop: '#212b4d',
          tileShadowBot: '#151c36',
          tileEclipseTop: '#0c1124',
          tileEclipseBot: '#060914',
          beamAura: 'rgba(196, 214, 255, 0.22)',
          beamEdge: 'rgba(220, 232, 255, 0.9)',
          beamFillMid: 'rgba(238, 244, 255, 0.36)',
          beamCore: '#ffffff',
          flareColor: '#dce6ff'
        },
        {
          id: 9,
          name: '9. Dünya: Zümrüt Sera',
          nameEn: 'World 9: Emerald Conservatory',
          shortName: 'Zümrüt Sera',
          shortNameEn: 'Emerald Conservatory',
          mechanic: 'Bölünen Kristaller: Bölücü Prizmalar, Cam Yarı Gölgeleri ve Tutulma (30 Bölüm)',
          mechanicEn: 'Bifurcated Crystal: Beam Splitters, Glass Penumbras & Deep Eclipses (30 Levels)',
          art: WORLD_IMAGES[9],
          courtyardBg: '#10241d',
          frameStroke: '#6ee7b7',
          tileAmbientTop: '#d7ebe2',
          tileAmbientBot: '#b3d1c3',
          tileLitTop: '#f2fff9',
          tileLitBot: '#cbf5e2',
          tileHalfTop: '#6e8f81',
          tileHalfBot: '#537064',
          tileShadowTop: '#17382d',
          tileShadowBot: '#0f261e',
          tileEclipseTop: '#081712',
          tileEclipseBot: '#040c09',
          beamAura: 'rgba(110, 231, 183, 0.21)',
          beamEdge: 'rgba(167, 243, 208, 0.88)',
          beamFillMid: 'rgba(209, 250, 229, 0.34)',
          beamCore: '#ffffff',
          flareColor: '#a7f3d0'
        },
        {
          id: 10,
          name: '10. Dünya: Bazalt İçkale',
          nameEn: 'World 10: Basalt Citadel',
          shortName: 'Bazalt İçkale',
          shortNameEn: 'Basalt Citadel',
          mechanic: 'Volkanik Kilitler: Bölücü Prizmalar, Dişli Fenerler ve Bronz Kapılar (30 Bölüm)',
          mechanicEn: 'Volcanic Locks: Beam Splitters, Geared Lanterns & Bronze Gates (30 Levels)',
          art: WORLD_IMAGES[10],
          courtyardBg: '#16161c',
          frameStroke: '#f59e0b',
          tileAmbientTop: '#d6d3d1',
          tileAmbientBot: '#b5b0ad',
          tileLitTop: '#fff7ed',
          tileLitBot: '#fed7aa',
          tileHalfTop: '#78716c',
          tileHalfBot: '#57534e',
          tileShadowTop: '#1f242d',
          tileShadowBot: '#14171f',
          tileEclipseTop: '#0b0d12',
          tileEclipseBot: '#050608',
          beamAura: 'rgba(245, 158, 11, 0.22)',
          beamEdge: 'rgba(251, 191, 36, 0.9)',
          beamFillMid: 'rgba(254, 215, 170, 0.35)',
          beamCore: '#fffbeb',
          flareColor: '#fcd34d'
        },
        {
          id: 11,
          name: '11. Dünya: Prizma Katedrali',
          nameEn: 'World 11: Prism Cathedral',
          shortName: 'Prizma Katedrali',
          shortNameEn: 'Prism Cathedral',
          mechanic: 'Kutsal Spektrum: Bölücü Prizmalar, Kapılar ve Tam Beyaz Sentez (30 Bölüm)',
          mechanicEn: 'Sacred Spectrum: Splitters, Gates & Grand White Synthesis (30 Levels)',
          art: WORLD_IMAGES[11],
          courtyardBg: '#1f1a2e',
          frameStroke: '#f9a8d4',
          tileAmbientTop: '#efe7f5',
          tileAmbientBot: '#d3c5e0',
          tileLitTop: '#fffaff',
          tileLitBot: '#fae8ff',
          tileHalfTop: '#8b7d9c',
          tileHalfBot: '#6d5f7d',
          tileShadowTop: '#292140',
          tileShadowBot: '#1a142b',
          tileEclipseTop: '#100c1c',
          tileEclipseBot: '#07050e',
          beamAura: 'rgba(244, 184, 255, 0.22)',
          beamEdge: 'rgba(250, 214, 255, 0.9)',
          beamFillMid: 'rgba(253, 234, 255, 0.36)',
          beamCore: '#ffffff',
          flareColor: '#f5d0fe'
        },
        {
          id: 12,
          name: '12. Dünya: Ebedi Tutulma Tapınağı',
          nameEn: 'World 12: Temple of Eternal Eclipse',
          shortName: 'Ebedi Tutulma',
          shortNameEn: 'Eternal Eclipse',
          mechanic: 'Baş Terzi Finali: Tüm Optik, Mekanik ve Kromatik Mühürler Bir Arada (30 Bölüm)',
          mechanicEn: 'Grandmaster Finale: All Optical, Clockwork & Chromatic Mechanics United (30 Levels)',
          art: WORLD_IMAGES[12],
          courtyardBg: '#0e101c',
          frameStroke: '#ffd978',
          tileAmbientTop: '#dfd8cc',
          tileAmbientBot: '#bfb4a2',
          tileLitTop: '#fff9e6',
          tileLitBot: '#fae19c',
          tileHalfTop: '#7d7787',
          tileHalfBot: '#5e5969',
          tileShadowTop: '#181c30',
          tileShadowBot: '#0f1221',
          tileEclipseTop: '#070912',
          tileEclipseBot: '#03040a',
          beamAura: 'rgba(255, 210, 96, 0.24)',
          beamEdge: 'rgba(255, 226, 138, 0.92)',
          beamFillMid: 'rgba(255, 242, 190, 0.38)',
          beamCore: '#ffffff',
          flareColor: '#ffe48a'
        }
      ];

      const LEVELS = window.UMBRA_LEVELS_DATA;

      const TOTAL_ORBS = LEVELS.length * 3;

      const ACHIEVEMENTS = [
        {
          id: 'first_shadow', icon: '🌙',
          title: 'İlk Gölge', titleEn: 'First Shadow',
          desc: 'İlk bulmacanı başarıyla çöz.', descEn: 'Solve your very first temple puzzle.',
          check: s => Object.keys(s.solved).some(k => s.solved[k] > 0)
        },
        {
          id: 'world1_clear', icon: '🏛️',
          title: 'Kumtaşı Çırağı', titleEn: 'Sandstone Apprentice',
          desc: '1. Dünya (Kumtaşı Tapınağı) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 1 (Sandstone Temple).',
          check: s => LEVELS.filter(l => l.world === 1).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'mirror_master', icon: '💎',
          title: 'Işık Bükücü', titleEn: 'Light Bender',
          desc: '2. Dünya (Kristal Gözlemevi) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 2 (Crystal Observatory).',
          check: s => LEVELS.filter(l => l.world === 2).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'twilight_weaver', icon: '🔮',
          title: 'Alacakaranlık Mimarı', titleEn: 'Twilight Architect',
          desc: '3. Dünya (Alacakaranlık Bahçesi) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 3 (Twilight Garden).',
          check: s => LEVELS.filter(l => l.world === 3).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'clockwork_lord', icon: '⚙️',
          title: 'Çark Efendisi', titleEn: 'Clockwork Sovereign',
          desc: '4. Dünya (Mekanik Kule) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 4 (Clockwork Tower).',
          check: s => LEVELS.filter(l => l.world === 4).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'dawn_alchemist', icon: '🌈',
          title: 'Şafak Simyacısı', titleEn: 'Dawn Alchemist',
          desc: '5. Dünya (Şafak Tapınağı) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 5 (Dawn Temple).',
          check: s => LEVELS.filter(l => l.world === 5).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'cistern_sage', icon: '💧',
          title: 'Sarnıç Bilgesi', titleEn: 'Cistern Sage',
          desc: '6. Dünya (Aytaşı Sarnıcı) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 6 (Moonstone Cistern).',
          check: s => LEVELS.filter(l => l.world === 6).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'library_keeper', icon: '📜',
          title: 'Parşömen Muhafızı', titleEn: 'Keeper of Scrolls',
          desc: '7. Dünya (Kehribar Kütüphanesi) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 7 (Amber Library).',
          check: s => LEVELS.filter(l => l.world === 7).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'astrolabe_navigator', icon: '🧭',
          title: 'Gök Kaptanı', titleEn: 'Celestial Navigator',
          desc: '8. Dünya (Mermer Usturlap) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 8 (Marble Astrolabe).',
          check: s => LEVELS.filter(l => l.world === 8).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'emerald_botanist', icon: '🌿',
          title: 'Zümrüt Bahçıvan', titleEn: 'Emerald Botanist',
          desc: '9. Dünya (Zümrüt Sera) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 9 (Emerald Conservatory).',
          check: s => LEVELS.filter(l => l.world === 9).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'citadel_warden', icon: '🛡️',
          title: 'İçkale Muhafızı', titleEn: 'Citadel Warden',
          desc: '10. Dünya (Bazalt İçkale) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 10 (Basalt Citadel).',
          check: s => LEVELS.filter(l => l.world === 10).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'cathedral_cantor', icon: '🔔',
          title: 'Katedral Üstadı', titleEn: 'Cathedral Virtuoso',
          desc: '11. Dünya (Prizma Katedrali) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 11 (Prism Cathedral).',
          check: s => LEVELS.filter(l => l.world === 11).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'eternal_sovereign', icon: '🌑',
          title: 'Tutulma Hükümdarı', titleEn: 'Eclipse Sovereign',
          desc: '12. Dünya (Ebedi Tutulma Tapınağı) içindeki 30 bölümü tamamla.', descEn: 'Complete all 30 levels in World 12 (Temple of Eternal Eclipse).',
          check: s => LEVELS.filter(l => l.world === 12).every(l => s.solved[l.id] > 0)
        },
        {
          id: 'centurion_tailor', icon: '✨',
          title: 'Yüzüncü Gölge', titleEn: 'Centurion Tailor',
          desc: 'Sefer modunda en az 100 bulmaca çöz.', descEn: 'Solve at least 100 puzzles in Campaign mode.',
          check: s => Object.keys(s.solved).filter(k => s.solved[k] > 0).length >= 100
        },
        {
          id: 'grand_tailor', icon: '👑',
          title: 'Baş Gölge Terzisi', titleEn: 'Grandmaster Shadow Tailor',
          desc: '12 tapınaktaki tüm 360 sefer bölümünü tamamla.', descEn: 'Conquer all 360 campaign levels across all twelve temples.',
          check: s => LEVELS.every(l => s.solved[l.id] > 0)
        },
        {
          id: 'perfectionist', icon: '🌕',
          title: 'Kusursuz Hesap', titleEn: 'Flawless Deduction',
          desc: 'En az 60 bölümde 3 tam küre (ideal hamle) kazan.', descEn: 'Earn 3 full orbs (ideal move count) in at least 60 levels.',
          check: s => Object.values(s.solved).filter(v => v === 3).length >= 60
        },
        {
          id: 'daily_watcher', icon: '🔥',
          title: 'Günlük Gözlemci', titleEn: 'Daily Observer',
          desc: 'Bir Günlük Tutulma bulmacası çöz.', descEn: 'Solve a Daily Eclipse puzzle.',
          check: s => s.dailyWins >= 1
        },
        {
          id: 'architect', icon: '🛠️',
          title: 'Baş Mimar', titleEn: 'Master Builder',
          desc: 'Bölüm Atölyesi\'nde kendi tasarladığın bir bölümü test edip çöz.', descEn: 'Design and solve your own custom puzzle in the Level Studio.',
          check: s => s.customSolved >= 1
        }
      ];

      // -----------------------------------------------------------------------
      // Persistent Save State (with v1 -> v2 automatic level ID migration)
      // -----------------------------------------------------------------------
      const saveData = {
        schemaVersion: 3,
        solved: {},
        totalMoves: 0,
        dailyWins: 0,
        lastDailyDate: '',
        dailyHistory: {},
        customSolved: 0,
        adPostW1Counter: 0,
        equippedCosmetic: 'classic',
        unlockedCosmetics: { classic: true },
        cosmeticAdProgress: {},
        prefs: {
          sound: true,
          music: false,
          particles: true,
          haptics: true,
          contrast: false,
          lang: ''
        }
      };

      function migrateV2ToV3SolvedMap(v2Map) {
        const out = {};
        if (!v2Map || typeof v2Map !== 'object') return out;
        Object.keys(v2Map).forEach(k => {
          const id = parseInt(k, 10);
          const val = v2Map[k];
          if (!id || !val) return;
          if (id >= 1 && id <= 7) out[id] = val;               // W1: 1..7 -> 1..7
          else if (id >= 8 && id <= 14) out[id + 23] = val;    // W2: 8..14 -> 31..37
          else if (id >= 15 && id <= 21) out[id + 46] = val;   // W3: 15..21 -> 61..67
          else if (id >= 22 && id <= 28) out[id + 69] = val;   // W4: 22..28 -> 91..97
          else if (id >= 29 && id <= 35) out[id + 92] = val;   // W5: 29..35 -> 121..127
        });
        return out;
      }

      function migrateV1SolvedMap(oldMap) {
        const v2 = {};
        if (!oldMap || typeof oldMap !== 'object') return v2;
        Object.keys(oldMap).forEach(k => {
          const id = parseInt(k, 10);
          const val = oldMap[k];
          if (!id || !val) return;
          if (id >= 1 && id <= 5) v2[id] = val;
          else if (id >= 6 && id <= 10) v2[id + 2] = val;
          else if (id >= 11 && id <= 15) v2[id + 4] = val;
          else if (id >= 16 && id <= 20) v2[id + 6] = val;
        });
        return migrateV2ToV3SolvedMap(v2);
      }

      function loadSaveData() {
        try {
          const legacy = localStorage.getItem('umbra_proto_progress');
          const full = localStorage.getItem('umbra_full_save_v1');
          if (full) {
            const parsed = JSON.parse(full);
            if (parsed && typeof parsed === 'object') {
              if (parsed.solved && typeof parsed.solved === 'object') {
                const migrated = parsed.schemaVersion === 3 ? parsed.solved : (parsed.schemaVersion === 2 ? migrateV2ToV3SolvedMap(parsed.solved) : migrateV1SolvedMap(parsed.solved));
                Object.assign(saveData.solved, migrated);
              }
              if (typeof parsed.totalMoves === 'number') saveData.totalMoves = parsed.totalMoves;
              if (typeof parsed.dailyWins === 'number') saveData.dailyWins = parsed.dailyWins;
              if (typeof parsed.lastDailyDate === 'string') saveData.lastDailyDate = parsed.lastDailyDate;
              if (typeof parsed.customSolved === 'number') saveData.customSolved = parsed.customSolved;
              if (typeof parsed.adPostW1Counter === 'number') saveData.adPostW1Counter = parsed.adPostW1Counter;
              if (parsed.dailyHistory && typeof parsed.dailyHistory === 'object') {
                Object.assign(saveData.dailyHistory, parsed.dailyHistory);
              }
              if (typeof parsed.equippedCosmetic === 'string' && COSMETIC_PACKS.some(c => c.id === parsed.equippedCosmetic)) {
                saveData.equippedCosmetic = parsed.equippedCosmetic;
              }
              if (parsed.unlockedCosmetics && typeof parsed.unlockedCosmetics === 'object') {
                Object.assign(saveData.unlockedCosmetics, parsed.unlockedCosmetics);
                saveData.unlockedCosmetics.classic = true;
              }
              if (parsed.cosmeticAdProgress && typeof parsed.cosmeticAdProgress === 'object') {
                Object.assign(saveData.cosmeticAdProgress, parsed.cosmeticAdProgress);
              }
              if (parsed.prefs && typeof parsed.prefs === 'object') {
                saveData.prefs = {
                  sound: parsed.prefs.sound !== false,
                  music: !!parsed.prefs.music,
                  particles: parsed.prefs.particles !== false,
                  haptics: parsed.prefs.haptics !== false,
                  contrast: !!parsed.prefs.contrast,
                  lang: (parsed.prefs.lang === 'tr' || parsed.prefs.lang === 'en') ? parsed.prefs.lang : ''
                };
              }
            }
          } else if (legacy) {
            Object.assign(saveData.solved, migrateV1SolvedMap(JSON.parse(legacy)));
          }
        } catch (e) {}
      }

      function persistSaveData() {
        try {
          saveData.schemaVersion = 3;
          saveData.prefs = {
            sound: soundEnabled,
            music: musicEnabled,
            particles: highParticles,
            haptics: hapticsEnabled,
            contrast: highContrastMode,
            lang: currentLang
          };
          localStorage.setItem('umbra_full_save_v1', JSON.stringify(saveData));
        } catch (e) {}
        if (window.UmbraYT && typeof window.UmbraYT.saveCloud === 'function') {
          window.UmbraYT.saveCloud(saveData);
        }
      }

      // -----------------------------------------------------------------------
      // Web Audio Synthesizer (5 World-Specific Zen Palettes) & Haptics Engine
      // -----------------------------------------------------------------------
      loadSaveData();
      if (saveData.prefs.lang === 'tr' || saveData.prefs.lang === 'en') {
        currentLang = saveData.prefs.lang;
      } else {
        currentLang = detectDeviceLanguage();
      }
      let soundEnabled = saveData.prefs.sound !== false;
      let musicEnabled = !!saveData.prefs.music;
      let highParticles = saveData.prefs.particles !== false;
      let hapticsEnabled = saveData.prefs.haptics !== false;
      let highContrastMode = !!saveData.prefs.contrast;
      let appInBackground = false;
      let adOverlayActive = false;
      let ytSystemMuted = false;
      let currentThemeWorldId = 1;

      function triggerHaptic(pattern) {
        if (!hapticsEnabled || appInBackground) return;
        try {
          const capHap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
          if (capHap && typeof capHap.impact === 'function') {
            capHap.impact({ style: Array.isArray(pattern) ? 'MEDIUM' : 'LIGHT' });
            return;
          }
          if (navigator.vibrate) {
            navigator.vibrate(pattern || 10);
          }
        } catch (e) {}
      }
      let audioCtx = null;
      let musicTimer = null;
      let musicStep = 0;

      function ensureAudio() {
        try {
          if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
          }
          if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
          }
        } catch (e) {
          audioCtx = null;
        }
        return audioCtx;
      }

      function playTone(freq, type, duration, gainVal, delaySec) {
        if (!soundEnabled || appInBackground || adOverlayActive || ytSystemMuted) return;
        const ctx = ensureAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime + (delaySec || 0);
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(gainVal || 0.07, now + 0.014);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + duration + 0.02);
        } catch (e) {}
      }

      function sfxSelect() {
        playTone(540, 'triangle', 0.08, 0.05, 0);
        playTone(810, 'sine', 0.07, 0.03, 0.02);
      }
      function sfxSlide() {
        playTone(240, 'sine', 0.09, 0.065, 0);
        playTone(380, 'triangle', 0.1, 0.05, 0.025);
      }
      function sfxRotate() {
        playTone(430, 'triangle', 0.075, 0.06, 0);
        playTone(760, 'sine', 0.12, 0.05, 0.028);
      }
      function sfxRuneChime() {
        playTone(659.25, 'sine', 0.2, 0.05, 0);
        playTone(987.77, 'sine', 0.24, 0.045, 0.05);
      }
      function sfxGate() {
        playTone(155, 'triangle', 0.18, 0.085, 0);
        playTone(310, 'sine', 0.22, 0.06, 0.06);
      }
      function sfxHint() {
        playTone(587.33, 'sine', 0.15, 0.06, 0);
        playTone(880, 'sine', 0.22, 0.06, 0.08);
      }
      function sfxWin() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, idx) => playTone(n, 'triangle', 0.34, 0.078, idx * 0.08));
      }

      // 5 Distinct World Musical Atmospheres!
      const WORLD_ZEN_PROFILES = {
        // 1. Sandstone Temple: Warm Hijaz/Pentatonic Desert Harp
        1: { scale: [220.0, 246.94, 277.18, 329.63, 369.99, 440.0, 493.88], wave: 'triangle', gain: 0.026, attack: 0.14, decay: 2.3, tempo: 1850, overtone: 0 },
        // 2. Crystal Observatory: High-octave Celesta & Glass Harmonica
        2: { scale: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66], wave: 'sine', gain: 0.022, attack: 0.08, decay: 2.1, tempo: 1650, overtone: 1.5 },
        // 3. Twilight Garden: Deep Minor Ethereal Dual-Detuned Pad
        3: { scale: [196.0, 233.08, 261.63, 293.66, 349.23, 392.0, 466.16], wave: 'sine', gain: 0.028, attack: 0.55, decay: 3.0, tempo: 2150, detuneHz: 1.6 },
        // 4. Clockwork Tower: Rhythmic Bronze Bell & Gentle Pendulum Harmonic
        4: { scale: [246.94, 293.66, 329.63, 369.99, 440.0, 493.88, 587.33], wave: 'triangle', gain: 0.025, attack: 0.05, decay: 1.85, tempo: 1500, tick: true },
        // 5. Dawn Temple: Luminous Lydian Sunrise Arpeggio
        5: { scale: [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25], wave: 'sine', gain: 0.025, attack: 0.25, decay: 2.5, tempo: 1720, overtone: 2.0 },
        // 6. Moonstone Cistern: Subterranean Dorian Water-Drop Bell
        6: { scale: [293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25], wave: 'sine', gain: 0.024, attack: 0.06, decay: 2.7, tempo: 1920, overtone: 2.0 },
        // 7. Amber Library: Warm Mixolydian Lute & Parchment Resonance
        7: { scale: [220.0, 246.94, 277.18, 293.66, 329.63, 392.0, 440.0], wave: 'triangle', gain: 0.025, attack: 0.11, decay: 2.2, tempo: 1780, overtone: 0 },
        // 8. Marble Astrolabe: High-Altitude Celestial Fifths
        8: { scale: [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0], wave: 'sine', gain: 0.022, attack: 0.18, decay: 2.4, tempo: 1620, overtone: 1.5 },
        // 9. Emerald Conservatory: Botanical Jade Flute Pad
        9: { scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33], wave: 'sine', gain: 0.026, attack: 0.42, decay: 2.8, tempo: 2000, detuneHz: 1.1 },
        // 10. Basalt Citadel: Deep Volcanic Obsidian Chime & Clockwork Pulse
        10: { scale: [164.81, 196.0, 220.0, 246.94, 293.66, 329.63, 392.0], wave: 'triangle', gain: 0.028, attack: 0.09, decay: 2.3, tempo: 1680, tick: true },
        // 11. Prism Cathedral: Crystalline Glass Organ Shimmer
        11: { scale: [329.63, 369.99, 415.3, 493.88, 554.37, 659.25, 739.99], wave: 'sine', gain: 0.023, attack: 0.35, decay: 2.9, tempo: 1950, overtone: 2.0 },
        // 12. Temple of Eternal Eclipse: Cosmic Golden-Corona Symphony
        12: { scale: [220.0, 261.63, 329.63, 392.0, 440.0, 523.25, 659.25, 783.99], wave: 'sine', gain: 0.026, attack: 0.3, decay: 3.1, tempo: 1880, overtone: 1.5 }
      };

      function startZenMusic() {
        stopZenMusic();
        if (!musicEnabled || appInBackground || adOverlayActive || ytSystemMuted) return;
        const ctx = ensureAudio();
        if (!ctx) return;
        const prof = WORLD_ZEN_PROFILES[currentThemeWorldId] || WORLD_ZEN_PROFILES[1];
        const playZenNote = () => {
          if (!musicEnabled || appInBackground || adOverlayActive || ytSystemMuted || !audioCtx) return;
          try {
            const p = WORLD_ZEN_PROFILES[currentThemeWorldId] || WORLD_ZEN_PROFILES[1];
            const idx = (musicStep * 2 + (musicStep % 3)) % p.scale.length;
            const freq = p.scale[idx];
            musicStep++;
            const now = audioCtx.currentTime;

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = p.wave;
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(p.gain, now + p.attack);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + p.decay + 0.05);

            if (p.overtone) {
              const osc2 = audioCtx.createOscillator();
              const g2 = audioCtx.createGain();
              osc2.type = 'sine';
              osc2.frequency.setValueAtTime(freq * p.overtone, now + 0.06);
              g2.gain.setValueAtTime(0.0001, now + 0.06);
              g2.gain.linearRampToValueAtTime(p.gain * 0.35, now + 0.16);
              g2.gain.exponentialRampToValueAtTime(0.0001, now + p.decay * 0.8);
              osc2.connect(g2);
              g2.connect(audioCtx.destination);
              osc2.start(now + 0.06);
              osc2.stop(now + p.decay * 0.85);
            } else if (p.detuneHz) {
              const osc2 = audioCtx.createOscillator();
              const g2 = audioCtx.createGain();
              osc2.type = 'sine';
              osc2.frequency.setValueAtTime(freq + p.detuneHz, now);
              g2.gain.setValueAtTime(0.0001, now);
              g2.gain.linearRampToValueAtTime(p.gain * 0.55, now + p.attack);
              g2.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
              osc2.connect(g2);
              g2.connect(audioCtx.destination);
              osc2.start(now);
              osc2.stop(now + p.decay + 0.05);
            } else if (p.tick) {
              const oscT = audioCtx.createOscillator();
              const gT = audioCtx.createGain();
              oscT.type = 'sine';
              oscT.frequency.setValueAtTime(musicStep % 2 === 0 ? 1180 : 940, now);
              gT.gain.setValueAtTime(0.0001, now);
              gT.gain.exponentialRampToValueAtTime(0.008, now + 0.008);
              gT.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
              oscT.connect(gT);
              gT.connect(audioCtx.destination);
              oscT.start(now);
              oscT.stop(now + 0.065);
            }
          } catch (e) {}
        };
        playZenNote();
        musicTimer = setInterval(playZenNote, prof.tempo);
      }

      function stopZenMusic() {
        if (musicTimer) {
          clearInterval(musicTimer);
          musicTimer = null;
        }
      }

      // -----------------------------------------------------------------------
      // Continuous Optical Ray-Tracing Engine (Clean Merged Straight Sunbeams!)
      // -----------------------------------------------------------------------
      function reflectMirror(dr, dc, slash) {
        if (slash === '\\') return { dr: dc, dc: dr };
        return { dr: -dc, dc: -dr };
      }

      function evaluatePhysicsFor(lvl, lanterns, blocks) {
        const N = lvl.size;

        function runSinglePass(gateOpen) {
          const directLight = Array.from({ length: N }, () => Array(N).fill(false));
          const lightColors = Array.from({ length: N }, () =>
            Array.from({ length: N }, () => ({ white: false, amber: false, cyan: false }))
          );
          const shadowPower = Array.from({ length: N }, () => Array(N).fill(0));
          const shadowSources = Array.from({ length: N }, () => Array(N).fill(0));
          const stoneSources = Array.from({ length: N }, () => Array(N).fill(0));
          const blockLit = {};
          const blockShadowed = {};
          const beamSpans = [];
          const flares = [];

          const blockAt = (r, c) => blocks.find(b => b.r === r && b.c === c) || null;

          // Queue-based multi-ray engine supporting Beam Splitters & cycle protection!
          const rayQueue = [];
          for (const lantern of lanterns) {
            let r = 0, c = 0, dr = 0, dc = 0;
            const lpos = Math.round(lantern.pos);
            if (lantern.side === 'left') { r = lpos; c = 0; dr = 0; dc = 1; }
            else if (lantern.side === 'right') { r = lpos; c = N - 1; dr = 0; dc = -1; }
            else if (lantern.side === 'top') { r = 0; c = lpos; dr = 1; dc = 0; }
            else if (lantern.side === 'bottom') { r = N - 1; c = lpos; dr = -1; dc = 0; }
            if (r < 0 || r >= N || c < 0 || c >= N) continue;

            rayQueue.push({
              r,
              c,
              dr,
              dc,
              color: lantern.color || 'white',
              shadowRem: 0,
              shadowStrength: 0,
              spanFromR: r - dr * 0.62,
              spanFromC: c - dc * 0.62,
              startKind: 'lantern'
            });
          }

          const visitedStates = new Set();
          let totalOps = 0;
          const maxOps = N * N * 36;

          while (rayQueue.length > 0 && totalOps < maxOps) {
            const ray = rayQueue.shift();
            let { r, c, dr, dc, color, shadowRem, shadowStrength } = ray;
            let activeSpan = ray.shadowRem === 0 ? {
              fromR: ray.spanFromR,
              fromC: ray.spanFromC,
              dr,
              dc,
              color,
              startKind: ray.startKind
            } : null;

            while (r >= 0 && r < N && c >= 0 && c < N && totalOps < maxOps) {
              totalOps++;
              const stateKey = r + ',' + c + ',' + dr + ',' + dc + ',' + color + ',' + shadowRem + ',' + shadowStrength;
              if (visitedStates.has(stateKey)) {
                if (activeSpan) {
                  beamSpans.push({ ...activeSpan, toR: r, toC: c, endKind: 'loop' });
                  activeSpan = null;
                }
                break;
              }
              visitedStates.add(stateKey);

              const blk = blockAt(r, c);

              if (blk && blk.kind === 'gate' && !gateOpen) {
                blockLit[blk.id] = true;
                if (activeSpan) {
                  beamSpans.push({
                    ...activeSpan,
                    toR: r - dr * 0.44,
                    toC: c - dc * 0.44,
                    endKind: 'gate'
                  });
                  activeSpan = null;
                }
                flares.push({ r: r - dr * 0.44, c: c - dc * 0.44, dr, dc, color, kind: 'hit' });
                break;
              }

              if (shadowRem > 0) {
                shadowPower[r][c] += shadowStrength;
                shadowSources[r][c] += 1;
                if (shadowStrength >= 2) stoneSources[r][c] += 1;
                if (blk && blk.kind !== 'gate') {
                  blockShadowed[blk.id] = true;
                }
                shadowRem--;
                const nr = r + dr;
                const nc = c + dc;
                if (shadowRem === 0 && nr >= 0 && nr < N && nc >= 0 && nc < N) {
                  activeSpan = {
                    fromR: r + dr * 0.5,
                    fromC: c + dc * 0.5,
                    dr,
                    dc,
                    color,
                    startKind: 'emerge'
                  };
                }
                r = nr;
                c = nc;
              } else {
                if (blk && (blk.kind === 'pillar' || blk.kind === 'glass')) {
                  blockLit[blk.id] = true;
                  if (activeSpan) {
                    beamSpans.push({
                      ...activeSpan,
                      toR: r - dr * 0.44,
                      toC: c - dc * 0.44,
                      endKind: blk.kind
                    });
                    activeSpan = null;
                  }
                  flares.push({ r: r - dr * 0.44, c: c - dc * 0.44, dr, dc, color, kind: 'hit' });
                  shadowRem = blk.dots;
                  shadowStrength = blk.kind === 'glass' ? 1 : 2;
                  r += dr;
                  c += dc;
                } else if (blk && blk.kind === 'mirror') {
                  blockLit[blk.id] = true;
                  if (activeSpan) {
                    beamSpans.push({
                      ...activeSpan,
                      toR: r,
                      toC: c,
                      endKind: 'mirror'
                    });
                  }
                  flares.push({ r, c, slash: blk.slash, color, kind: 'mirror' });
                  const nextDir = reflectMirror(dr, dc, blk.slash);
                  dr = nextDir.dr;
                  dc = nextDir.dc;
                  const nr = r + dr;
                  const nc = c + dc;
                  if (nr >= 0 && nr < N && nc >= 0 && nc < N) {
                    activeSpan = { fromR: r, fromC: c, dr, dc, color, startKind: 'mirror' };
                  } else {
                    beamSpans.push({
                      fromR: r, fromC: c, toR: r + dr * 0.5, toC: c + dc * 0.5,
                      dr, dc, color, startKind: 'mirror', endKind: 'wall'
                    });
                    activeSpan = null;
                  }
                  r = nr;
                  c = nc;
                } else if (blk && blk.kind === 'splitter') {
                  blockLit[blk.id] = true;
                  if (activeSpan) {
                    beamSpans.push({ ...activeSpan, toR: r, toC: c, endKind: 'splitter' });
                  }
                  flares.push({ r, c, slash: blk.slash, color, kind: 'mirror' });

                  // Branch 1: Reflected 90 degrees onto rayQueue!
                  const refl = reflectMirror(dr, dc, blk.slash);
                  const rr = r + refl.dr;
                  const rc = c + refl.dc;
                  if (rr >= 0 && rr < N && rc >= 0 && rc < N) {
                    rayQueue.push({
                      r: rr,
                      c: rc,
                      dr: refl.dr,
                      dc: refl.dc,
                      color,
                      shadowRem: 0,
                      shadowStrength: 0,
                      spanFromR: r,
                      spanFromC: c,
                      startKind: 'mirror'
                    });
                  } else {
                    beamSpans.push({
                      fromR: r, fromC: c, toR: r + refl.dr * 0.5, toC: c + refl.dc * 0.5,
                      dr: refl.dr, dc: refl.dc, color, startKind: 'mirror', endKind: 'wall'
                    });
                  }

                  // Branch 2: Continues straight through!
                  const nr = r + dr;
                  const nc = c + dc;
                  if (nr >= 0 && nr < N && nc >= 0 && nc < N) {
                    activeSpan = { fromR: r, fromC: c, dr, dc, color, startKind: 'mirror' };
                  } else {
                    beamSpans.push({
                      fromR: r, fromC: c, toR: r + dr * 0.5, toC: c + dc * 0.5,
                      dr, dc, color, startKind: 'mirror', endKind: 'wall'
                    });
                    activeSpan = null;
                  }
                  r = nr;
                  c = nc;
                } else if (blk && blk.kind === 'filter') {
                  blockLit[blk.id] = true;
                  const fCol = blk.filterColor || 'amber';
                  if (activeSpan) {
                    beamSpans.push({ ...activeSpan, toR: r, toC: c, endKind: 'filter' });
                  }
                  flares.push({ r, c, color: fCol, kind: 'mirror' });
                  if (color === 'white' || color === fCol) {
                    color = fCol;
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < N && nc >= 0 && nc < N) {
                      activeSpan = { fromR: r, fromC: c, dr, dc, color, startKind: 'filter' };
                    } else {
                      beamSpans.push({
                        fromR: r, fromC: c, toR: r + dr * 0.5, toC: c + dc * 0.5,
                        dr, dc, color, startKind: 'filter', endKind: 'wall'
                      });
                      activeSpan = null;
                    }
                    r = nr;
                    c = nc;
                  } else {
                    // Incompatible pure color absorbed by opposite chromatic crystal
                    activeSpan = null;
                    break;
                  }
                } else {
                  directLight[r][c] = true;
                  lightColors[r][c][color] = true;
                  const nr = r + dr;
                  const nc = c + dc;
                  if (nr < 0 || nr >= N || nc < 0 || nc >= N) {
                    if (activeSpan) {
                      beamSpans.push({
                        ...activeSpan,
                        toR: r + dr * 0.5,
                        toC: c + dc * 0.5,
                        endKind: 'wall'
                      });
                      activeSpan = null;
                    }
                  }
                  r = nr;
                  c = nc;
                }
              }
            }
          }
          return { directLight, lightColors, shadowPower, shadowSources, stoneSources, blockLit, blockShadowed, beamSpans, flares };
        }

        let pass = runSinglePass(false);
        const triggers = lvl.runes.filter(ru => ru.type === 'trigger');
        const hasGates = blocks.some(b => b.kind === 'gate');
        const allTriggersShadowed = (pRes) =>
          triggers.length > 0 && triggers.every(t => !pRes.directLight[t.r][t.c] && pRes.shadowPower[t.r][t.c] >= 2);

        let gateOpen = false;
        let gateParadox = false;
        if (allTriggersShadowed(pass)) {
          if (hasGates) {
            const openPass = runSinglePass(true);
            if (allTriggersShadowed(openPass)) {
              gateOpen = true;
              pass = openPass;
            } else {
              gateOpen = false;
              gateParadox = true;
            }
          } else {
            gateOpen = true;
          }
        }

        const effPower = Array.from({ length: N }, (_, r) =>
          Array.from({ length: N }, (__, c) => pass.directLight[r][c] ? 0 : pass.shadowPower[r][c])
        );
        const effSources = Array.from({ length: N }, (_, r) =>
          Array.from({ length: N }, (__, c) => pass.directLight[r][c] ? 0 : pass.shadowSources[r][c])
        );
        const effStoneSources = Array.from({ length: N }, (_, r) =>
          Array.from({ length: N }, (__, c) => pass.directLight[r][c] ? 0 : pass.stoneSources[r][c])
        );
        const washedShadow = Array.from({ length: N }, (_, r) =>
          Array.from({ length: N }, (__, c) => pass.shadowPower[r][c] > 0 && pass.directLight[r][c])
        );

        let moonsTotal = 0, moonsOk = 0;
        let eclipsesTotal = 0, eclipsesOk = 0;
        let sunsTotal = 0, sunsOk = 0;
        let washedMoonCount = 0;
        let shadowedSunCount = 0;
        let halfOnlyMoonCount = 0;
        let glassOnlyEclipseCount = 0;
        let wrongColorSunCount = 0;
        let needWhiteSynthesisCount = 0;
        const runeStatus = {};

        lvl.runes.forEach((rune, idx) => {
          const p = effPower[rune.r][rune.c];
          const s = effSources[rune.r][rune.c];
          const stoneS = effStoneSources[rune.r][rune.c];
          const lit = pass.directLight[rune.r][rune.c];
          const lc = pass.lightColors[rune.r][rune.c];
          const hasWhite = lc.white || (lc.amber && lc.cyan);
          let ok = false;

          if (rune.type === 'moon') {
            moonsTotal++;
            ok = p >= 2;
            if (ok) moonsOk++;
            if (washedShadow[rune.r][rune.c]) washedMoonCount++;
            else if (p === 1) halfOnlyMoonCount++;
          } else if (rune.type === 'eclipse') {
            eclipsesTotal++;
            ok = (p >= 3 && s >= 2 && stoneS >= 1);
            if (ok) eclipsesOk++;
            if (washedShadow[rune.r][rune.c]) washedMoonCount++;
            else if (s >= 2 && stoneS === 0) glassOnlyEclipseCount++;
          } else if (rune.type === 'sun') {
            sunsTotal++;
            ok = hasWhite;
            if (ok) sunsOk++;
            if (p > 0) shadowedSunCount++;
            else if (lit && !hasWhite) needWhiteSynthesisCount++;
          } else if (rune.type === 'sun_amber') {
            sunsTotal++;
            ok = lc.amber && !lc.white && !lc.cyan;
            if (ok) sunsOk++;
            if (p > 0) shadowedSunCount++;
            else if (lit && !ok) wrongColorSunCount++;
          } else if (rune.type === 'sun_cyan') {
            sunsTotal++;
            ok = lc.cyan && !lc.white && !lc.amber;
            if (ok) sunsOk++;
            if (p > 0) shadowedSunCount++;
            else if (lit && !ok) wrongColorSunCount++;
          } else if (rune.type === 'trigger') {
            ok = p >= 2;
          }
          runeStatus[idx] = ok;
        });

        const totalTargets = moonsTotal + eclipsesTotal + sunsTotal;
        const allSolved = totalTargets > 0 &&
          moonsOk === moonsTotal &&
          eclipsesOk === eclipsesTotal &&
          sunsOk === sunsTotal;

        return {
          ...pass,
          effPower,
          effSources,
          effStoneSources,
          washedShadow,
          hasGates,
          gateOpen,
          gateParadox,
          glassOnlyEclipseCount,
          wrongColorSunCount,
          needWhiteSynthesisCount,
          moonsTotal,
          moonsOk,
          eclipsesTotal,
          eclipsesOk,
          sunsTotal,
          sunsOk,
          washedMoonCount,
          shadowedSunCount,
          halfOnlyMoonCount,
          runeStatus,
          allSolved
        };
      }

      // -----------------------------------------------------------------------
      // Deterministic Daily Eclipse Generator
      // -----------------------------------------------------------------------
      function mulberry32(seed) {
        return function () {
          let t = seed += 0x6D2B79F5;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function todayString() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      }

      function computeDailyStreak() {
        let streak = 0;
        const base = new Date();
        for (let i = 0; i < 365; i++) {
          const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i);
          const ds = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          if (saveData.dailyHistory[ds] || (i === 0 && saveData.lastDailyDate === ds)) {
            streak++;
          } else if (i === 0) {
            // Today not solved yet; check if yesterday's streak is active
            continue;
          } else {
            break;
          }
        }
        return streak;
      }

      function renderDailyCalendarStrip() {
        const el = document.getElementById('dailyCalendarStrip');
        if (!el) return;
        if (!activeLevel || !activeLevel.isDaily) {
          el.classList.remove('visible');
          return;
        }
        el.classList.add('visible');
        const now = new Date();
        const today = todayString();
        let html = '';
        for (let i = 6; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
          const ds = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          const solvedOrbs = saveData.dailyHistory[ds] || (saveData.lastDailyDate === ds ? 3 : 0);
          const cls = 'cal-day-pill' + (solvedOrbs ? ' done' : '') + (ds === today ? ' today' : '');
          const label = ds.slice(5);
          html += '<div class="' + cls + '"><span>' + label + '</span><span>' + (solvedOrbs ? '🌕' : '🌑') + '</span></div>';
        }
        el.innerHTML = html;
      }

      function buildDailyLevel(dateStr, extraOffset) {
        let hash = 2166136261 ^ (extraOffset || 0);
        for (let i = 0; i < dateStr.length; i++) {
          hash ^= dateStr.charCodeAt(i);
          hash = Math.imul(hash, 16777619);
        }
        const rand = mulberry32(hash >>> 0);
        const N = 5;
        const archetype = Math.floor(rand() * 3); // 0: Penumbra/Eclipse, 1: Rotary Mirror, 2: Shadow Key & Bronze Gate

        if (archetype === 1) {
          // Archetype 1: Rotary Mirror + Movable Pillar (3 ideal moves)
          const row = 1 + Math.floor(rand() * 2); // 1 or 2
          const mCol = 2 + Math.floor(rand() * 2); // 2 or 3
          const solvedLanterns = [{ id: 'DL1', side: 'left', pos: row }];
          const solvedBlocks = [
            { id: 'DRM1', r: row, c: mCol, kind: 'mirror', slash: '\\', movable: false, rotatable: true },
            { id: 'DF1', r: row + 1, c: mCol, kind: 'pillar', dots: 1, movable: false },
            { id: 'DB1', r: row, c: 1, kind: 'pillar', dots: 1, movable: true }
          ];
          // Check row,1 != row,mCol (mCol is 2 or 3, so col 1 is always distinct!)
          const runes = [
            { r: row, c: 0, type: 'sun' },
            { r: row, c: 2, type: 'moon' },
            { r: row + 2, c: mCol, type: 'moon' }
          ];
          if (mCol === 2) {
            // If mirror is at col 2, put DB1 at (row, 0) -> moon at (row, 1), sun at (row+1? no, DF1 is at row+1). If row+2 < 4, sun at (row+3, mCol)!
            solvedBlocks[2].c = 0;
            runes[0] = { r: 4, c: mCol, type: 'sun' }; // row is 1 -> DF1 at 2 -> moon at 3 -> sun at 4!
            if (row === 2) {
              // row=2 -> DF1 at 3 -> moon at 4; put sun on row 2 before mirror? DB1(1) at 0 -> moon at 1 -> emerges at 2(mirror)! Put sun at (0,0)? No, flip DRM1 to '/' going UP!
              solvedBlocks[0].slash = '/';
              solvedBlocks[1].r = 1;
              runes[2] = { r: 0, c: mCol, type: 'moon' };
              runes[0] = { r: 2, c: 3, type: 'moon' }; // wait if mirror at 2, no light at 3
              runes.splice(0, 1);
            }
            runes[runes.length - 2] = { r: row, c: 1, type: 'moon' };
          }
          const targetSlash = solvedBlocks[0].slash;
          const startLanterns = [{ id: 'DL1', side: 'left', pos: (row + 2) % N }];
          const startBlocks = [
            { ...solvedBlocks[0], slash: targetSlash === '\\' ? '/' : '\\' },
            { ...solvedBlocks[1] },
            { ...solvedBlocks[2], r: 4, c: 0 }
          ];
          const dl1 = {
            id: 'daily', isDaily: true, world: 2, size: N, idealMoves: 3,
            title: 'Günlük Tutulma (' + dateStr + ')',
            titleEn: 'Daily Eclipse (' + dateStr + ')',
            lesson: 'Günün Döner Usturlap Bulmacası! Feneri, taşı ve 🔄 Döner Ayna\'yı 3 hamlede hizalayın.',
            lessonEn: 'Today\'s Rotary Astrolabe Eclipse! Align the lantern, pillar, and 🔄 Rotary Mirror in 3 moves.',
            winNote: 'Bugünün döner aynalı Günlük Tutulma bulmacasını çözdünüz!',
            winNoteEn: 'You solved today\'s rotary-mirror Daily Eclipse!',
            rails: ['left'], lanterns: startLanterns, blocks: startBlocks, runes,
            hints: [
              { pieceId: 'DL1', targetPos: row, text: 'Sol feneri hedef satıra kaydırın.', textEn: 'Slide the left lantern to the target row.' },
              { pieceId: 'DB1', targetR: solvedBlocks[2].r, targetC: solvedBlocks[2].c, text: 'Hareketli taşı fenerin önüne yerleştirin.', textEn: 'Place the movable pillar in front of the lantern.' },
              { pieceId: 'DRM1', targetSlash, text: 'Döner Ayna\'ya dokunarak 90° çevirin.', textEn: 'Tap the Rotary Mirror to pivot it 90°.' }
            ]
          };
          if (evaluatePhysicsFor(dl1, solvedLanterns, solvedBlocks).allSolved && !evaluatePhysicsFor(dl1, startLanterns, startBlocks).allSolved) {
            return dl1;
          }
        } else if (archetype === 2) {
          // Archetype 2: Shadow Key + Bronze Gate (3 ideal moves)
          const gCol = 3 + Math.floor(rand() * 2); // 3 or 4
          const kRow = 1 + Math.floor(rand() * 2); // 1 or 2
          const solvedLanterns = [
            { id: 'DL1', side: 'left', pos: kRow },
            { id: 'DL2', side: 'top', pos: gCol }
          ];
          const solvedBlocks = [
            { id: 'DGT', r: 1, c: gCol, kind: 'gate', movable: false },
            { id: 'DF1', r: 3, c: gCol, kind: 'pillar', dots: 1, movable: false },
            { id: 'DB1', r: kRow, c: 0, kind: 'pillar', dots: 2, movable: true }
          ];
          const runes = [
            { r: kRow, c: 1, type: 'trigger' },
            { r: kRow, c: 2, type: 'moon' },
            { r: 4, c: gCol, type: 'moon' },
            { r: 0, c: gCol, type: 'sun' }
          ];
          const startLanterns = [
            { id: 'DL1', side: 'left', pos: 4 },
            { id: 'DL2', side: 'top', pos: 0 }
          ];
          const startBlocks = [
            { ...solvedBlocks[0] },
            { ...solvedBlocks[1] },
            { ...solvedBlocks[2], r: 4, c: 1 }
          ];
          const dl2 = {
            id: 'daily', isDaily: true, world: 4, size: N, idealMoves: 3,
            title: 'Günlük Tutulma (' + dateStr + ')',
            titleEn: 'Daily Eclipse (' + dateStr + ')',
            lesson: 'Günün Mekanik Kule Tutulması! ◈ Gölge Anahtarı\'nı örterek bronz kapıyı açın ve tüm mühürleri 3 hamlede çözün.',
            lessonEn: 'Today\'s Clockwork Eclipse! Shadow the ◈ Key to open the bronze gate and awaken all seals in 3 moves.',
            winNote: 'Bugünün mekanik kapılı Günlük Tutulma bulmacasını çözdünüz!',
            winNoteEn: 'You solved today\'s clockwork-gate Daily Eclipse!',
            rails: ['left', 'top'], lanterns: startLanterns, blocks: startBlocks, runes,
            hints: [
              { pieceId: 'DB1', targetR: kRow, targetC: 0, text: '2 noktalı taşı sol kenara yerleştirin.', textEn: 'Place the 2-gem pillar at the left edge.' },
              { pieceId: 'DL1', targetPos: kRow, text: 'Sol feneri kaydırarak anahtarı gölgeleyin ve kapıyı açın.', textEn: 'Slide the left lantern to shadow the key and open the gate.' },
              { pieceId: 'DL2', targetPos: gCol, text: 'Üst feneri açılan kapının sütununa hizalayın.', textEn: 'Align the top lantern with the unlocked gate column.' }
            ]
          };
          if (evaluatePhysicsFor(dl2, solvedLanterns, solvedBlocks).allSolved && !evaluatePhysicsFor(dl2, startLanterns, startBlocks).allSolved) {
            return dl2;
          }
        }

        for (let attempt = 0; attempt < 80; attempt++) {
          const topCol = 1 + Math.floor(rand() * 3);
          const leftRow = 1 + Math.floor(rand() * 3);
          const solvedLanterns = [
            { id: 'DL1', side: 'top', pos: topCol },
            { id: 'DL2', side: 'left', pos: leftRow }
          ];

          const b1Dots = rand() < 0.5 ? 1 : 2;
          const b2Kind = rand() < 0.45 ? 'glass' : 'pillar';
          const b2Dots = b2Kind === 'glass' ? 1 : (rand() < 0.5 ? 1 : 2);

          const solvedBlocks = [
            { id: 'DB1', r: 0, c: topCol, kind: 'pillar', dots: b1Dots, movable: true },
            { id: 'DB2', r: leftRow, c: 0, kind: b2Kind, dots: b2Dots, movable: true },
            { id: 'DF1', r: (leftRow + 2) % N, c: (topCol + 2) % N, kind: 'pillar', dots: 1, movable: false }
          ];

          const keySet = new Set(solvedBlocks.map(b => b.r + ',' + b.c));
          if (keySet.size !== solvedBlocks.length) continue;

          const tempLvl = { size: N, runes: [] };
          const phys = evaluatePhysicsFor(tempLvl, solvedLanterns, solvedBlocks);

          const runes = [];
          for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
              if (keySet.has(r + ',' + c)) continue;
              const p = phys.effPower[r][c];
              const s = phys.effSources[r][c];
              const st = phys.effStoneSources[r][c];
              if (p >= 3 && s >= 2 && st >= 1) runes.push({ r, c, type: 'eclipse' });
              else if (p >= 2) runes.push({ r, c, type: 'moon' });
            }
          }
          const litCandidates = [];
          for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
              if (!keySet.has(r + ',' + c) && phys.directLight[r][c]) litCandidates.push({ r, c });
            }
          }
          if (runes.length < 2 || litCandidates.length < 2) continue;
          runes.push({ r: litCandidates[0].r, c: litCandidates[0].c, type: 'sun' });
          runes.push({ r: litCandidates[litCandidates.length - 1].r, c: litCandidates[litCandidates.length - 1].c, type: 'sun' });

          const runeSet = new Set(runes.map(ru => ru.r + ',' + ru.c));
          const freeCells = [];
          for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
              const k = r + ',' + c;
              if (!runeSet.has(k) && !keySet.has(k)) freeCells.push({ r, c });
            }
          }
          if (freeCells.length < 2) continue;

          const startLanterns = [
            { id: 'DL1', side: 'top', pos: (topCol + 2) % N },
            { id: 'DL2', side: 'left', pos: (leftRow + 3) % N }
          ];
          const startBlocks = [
            { ...solvedBlocks[0], r: freeCells[0].r, c: freeCells[0].c },
            { ...solvedBlocks[1], r: freeCells[freeCells.length - 1].r, c: freeCells[freeCells.length - 1].c },
            { ...solvedBlocks[2] }
          ];

          const fullLvl = {
            id: 'daily',
            isDaily: true,
            world: (attempt % 12) + 1,
            title: 'Günlük Tutulma (' + dateStr + ')',
            titleEn: 'Daily Eclipse (' + dateStr + ')',
            size: N,
            idealMoves: 4,
            lesson: 'Günün özel tutulma bulmacası! Tüm Hilal, Tutulma ve Güneş mühürlerini 4 ideal hamlede uyandırın.',
            lessonEn: 'Today\'s special eclipse puzzle! Awaken all Moon, Deep Eclipse, and Sun seals within 4 ideal moves.',
            winNote: 'Bugünün Günlük Tutulma bulmacasını ustalıkla çözdünüz!',
            winNoteEn: 'You masterfully solved today\'s Daily Eclipse puzzle!',
            rails: ['top', 'left'],
            lanterns: startLanterns,
            blocks: startBlocks,
            runes,
            hints: [
              { pieceId: 'DB1', targetR: 0, targetC: topCol, text: 'İlk hareketli sütunu üstteki hedef sütunun başına yerleştirin.', textEn: 'Place the first movable pillar at the top of its target column.' },
              { pieceId: 'DB2', targetR: leftRow, targetC: 0, text: 'İkinci hareketli sütunu sol satırın başına yerleştirin.', textEn: 'Place the second movable pillar at the start of its target row.' },
              { pieceId: 'DL1', targetPos: topCol, text: 'Üst feneri doğru sütuna kaydırın.', textEn: 'Slide the top lantern to the aligned column.' },
              { pieceId: 'DL2', targetPos: leftRow, text: 'Sol feneri doğru satıra kaydırarak tutulmayı tamamlayın.', textEn: 'Slide the left lantern to the aligned row to complete the eclipse.' }
            ]
          };

          if (!evaluatePhysicsFor(fullLvl, startLanterns, startBlocks).allSolved) return fullLvl;
        }
        return LEVELS[4];
      }

      // -----------------------------------------------------------------------
      // Active Session, Shockwaves, Constellation Finale & Particles
      // -----------------------------------------------------------------------
      let activeView = 'menu';
      let activeLevel = LEVELS[0];
      let currentCampaignIdx = 0;
      let isTestingCustom = false;

      let state = {
        lanterns: [],
        blocks: [],
        moves: 0,
        history: [],
        selectedId: null,
        activeHint: null,
        won: false,
        winAnim: 0,
        gateAnim: 0,
        boardSettle: 0,
        prevGateOpen: false,
        prevRuneStatus: {}
      };

      let particles = [];
      let shockwaves = [];
      let latestPhysics = null;

      function spawnParticles(x, y, color, count) {
        if (!highParticles) return;
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 0.7 + Math.random() * 2.8;
          particles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 0.45,
            life: 1.0,
            decay: 0.016 + Math.random() * 0.018,
            size: 2.2 + Math.random() * 3.2,
            color
          });
        }
      }

      function spawnShockwave(x, y, color, maxR) {
        if (!highParticles) return;
        shockwaves.push({
          x,
          y,
          r: 6,
          maxR: maxR || 54,
          life: 1.0,
          color: color || '#ffe28a'
        });
      }

      // -----------------------------------------------------------------------
      // Ambient Firefly & Stardust Background Canvas
      // -----------------------------------------------------------------------
      const bgCanvas = document.getElementById('bgCanvas');
      const bgCtx = bgCanvas.getContext('2d');
      const bgMotes = Array.from({ length: 44 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.0003,
        vy: -0.00018 - Math.random() * 0.00035,
        phase: Math.random() * Math.PI * 2
      }));

      function resizeBgCanvas() {
        if (!window.innerWidth || !window.innerHeight) return;
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
      }

      function applyWorldTheme(worldId) {
        const wid = worldId || 1;
        const w = WORLDS[wid - 1] || WORLDS[0];
        const backdrop = document.getElementById('worldBackdrop');
        backdrop.style.backgroundImage = 'url("' + w.art + '")';
        if (currentThemeWorldId !== wid) {
          currentThemeWorldId = wid;
          if (musicEnabled && !appInBackground && !adOverlayActive) {
            startZenMusic();
          }
        }
      }

      function getActiveCosmetic() {
        return COSMETIC_PACKS.find(c => c.id === saveData.equippedCosmetic) || COSMETIC_PACKS[0];
      }

      function isFirstTempleAdFree() {
        return !!(activeLevel && activeLevel.world === 1 && !activeLevel.isDaily);
      }

      function renderBgCanvas(tick) {
        const w = bgCanvas.width;
        const h = bgCanvas.height;
        bgCtx.clearRect(0, 0, w, h);
        if (!highParticles) return;

        for (const m of bgMotes) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const alpha = 0.16 + 0.2 * Math.sin(tick * 0.025 + m.phase);
          bgCtx.fillStyle = 'rgba(255, 228, 158, ' + alpha.toFixed(3) + ')';
          bgCtx.beginPath();
          bgCtx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
          bgCtx.fill();
        }
      }

      // -----------------------------------------------------------------------
      // Views & Illustrated World Map Builder
      // -----------------------------------------------------------------------
      const views = {
        menu: document.getElementById('viewMenu'),
        worlds: document.getElementById('viewWorlds'),
        game: document.getElementById('viewGame'),
        editor: document.getElementById('viewEditor'),
        achievements: document.getElementById('viewAchievements')
      };

      function showToast(msg) {
        const t = document.getElementById('toastBanner');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => t.classList.remove('show'), 2500);
      }

      let suppressHistoryPush = false;
      function pushNavState(viewName) {
        if (suppressHistoryPush) return;
        try {
          if (window.history && window.history.pushState) {
            window.history.pushState({ umbraView: viewName }, '');
          }
        } catch (e) {}
      }

      function syncFirstTempleAdFreeTopBar() {
        const topCos = document.getElementById('btnTopCosmetics');
        if (topCos) {
          topCos.style.display = (activeView === 'game' && isFirstTempleAdFree()) ? 'none' : 'inline-flex';
        }
      }

      function switchView(name) {
        const changed = activeView !== name;
        activeView = name;
        Object.entries(views).forEach(([k, el]) => el.classList.toggle('active', k === name));
        closeModals();
        syncFirstTempleAdFreeTopBar();
        if (changed) pushNavState(name);
        if (name === 'menu') {
          applyWorldTheme(1);
          refreshMenuStats();
        } else if (name === 'worlds') {
          applyWorldTheme(1);
          renderWorldsMap();
        } else if (name === 'game') {
          requestAnimationFrame(() => {
            resizeCanvas();
            renderBoard();
          });
        } else if (name === 'editor') {
          applyWorldTheme(2);
          requestAnimationFrame(() => {
            resizeEditorCanvas();
            renderEditorBoard();
          });
        } else if (name === 'achievements') {
          renderAchievementsView();
        }
      }

      function getNextUnsolvedIdx() {
        const idx = LEVELS.findIndex(l => !saveData.solved[l.id]);
        return idx === -1 ? 0 : idx;
      }

      function makeOrbDotsHTML(orbs) {
        let html = '<span class="orb-dots">';
        for (let i = 1; i <= 3; i++) {
          html += '<span class="orb-dot' + (i <= orbs ? ' lit' : '') + '"></span>';
        }
        return html + '</span>';
      }

      function refreshMenuStats() {
        const totalOrbs = Object.values(saveData.solved).reduce((a, b) => a + b, 0);
        const totalSolved = Object.keys(saveData.solved).filter(k => saveData.solved[k] > 0).length;
        document.getElementById('menuStarsPill').textContent = '🌕 ' + totalOrbs + ' / ' + TOTAL_ORBS + ' ' + t('orbsUnit');
        document.getElementById('menuSolvedPill').textContent = '✦ ' + totalSolved + ' / ' + LEVELS.length + ' ' + t('levelsUnit');
        const curStreak = computeDailyStreak();
        document.getElementById('menuStreakPill').textContent = '🔥 ' + t('dailyPill') + ': ' + Math.max(curStreak, saveData.dailyWins > 0 ? 1 : 0);

        const nextIdx = getNextUnsolvedIdx();
        const nextLvl = LEVELS[nextIdx];
        const w = WORLDS[nextLvl.world - 1];
        document.getElementById('continueLabel').textContent = locField(w, 'shortName') + ' • ' + locField(nextLvl, 'title');

        const today = todayString();
        document.getElementById('dailyCardDesc').textContent = saveData.lastDailyDate === today
          ? t('dailySolvedDesc')
          : t('dailyUnsolvedDesc', { date: today });

        const unlockedCount = ACHIEVEMENTS.filter(a => a.check(saveData)).length;
        document.getElementById('achCardDesc').textContent = t('achSummaryDesc', { u: unlockedCount, t: ACHIEVEMENTS.length });
      }

      let selectedWorldFilter = 0; // 0 = All 12 temples, 1..12 = single temple focus

      function renderWorldsMap() {
        const totalOrbs = Object.values(saveData.solved).reduce((a, b) => a + b, 0);
        document.getElementById('mapTotalOrbs').textContent = '🌕 ' + totalOrbs + ' / ' + TOTAL_ORBS;

        const quickNav = document.getElementById('worldQuickNav');
        if (quickNav) {
          quickNav.innerHTML = '';
          const allChip = document.createElement('button');
          allChip.type = 'button';
          allChip.className = 'world-filter-chip' + (selectedWorldFilter === 0 ? ' active' : '');
          allChip.textContent = t('allTemplesChip');
          allChip.addEventListener('click', () => {
            sfxSelect();
            selectedWorldFilter = 0;
            renderWorldsMap();
          });
          quickNav.appendChild(allChip);

          WORLDS.forEach(w => {
            const wLvls = LEVELS.filter(l => l.world === w.id);
            const allCleared = wLvls.length > 0 && wLvls.every(l => (saveData.solved[l.id] || 0) > 0);
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'world-filter-chip' + (selectedWorldFilter === w.id ? ' active' : '') + (allCleared ? ' cleared' : '');
            chip.textContent = w.id + (allCleared ? ' ✦' : '');
            chip.title = locField(w, 'name');
            chip.addEventListener('click', () => {
              sfxSelect();
              selectedWorldFilter = (selectedWorldFilter === w.id) ? 0 : w.id;
              renderWorldsMap();
            });
            quickNav.appendChild(chip);
          });
        }

        const wrap = document.getElementById('worldsContainer');
        wrap.innerHTML = '';

        const visibleWorlds = selectedWorldFilter === 0
          ? WORLDS
          : WORLDS.filter(w => w.id === selectedWorldFilter);

        visibleWorlds.forEach(w => {
          const wLevels = LEVELS.filter(l => l.world === w.id);
          const wOrbs = wLevels.reduce((acc, l) => acc + (saveData.solved[l.id] || 0), 0);
          const wMaxOrbs = wLevels.length * 3;
          const wName = locField(w, 'name');
          const wMech = locField(w, 'mechanic');

          const card = document.createElement('div');
          card.className = 'world-card';

          const banner = document.createElement('div');
          banner.className = 'world-banner';
          banner.innerHTML =
            '<img class="world-banner-img" src="' + w.art + '" alt="' + wName + '" />' +
            '<div class="world-banner-shade"></div>' +
            '<div class="world-card-top">' +
              '<div><div class="world-name">' + wName + '</div><div class="world-mech">' + wMech + '</div></div>' +
              '<span class="world-orbs">🌕 ' + wOrbs + ' / ' + wMaxOrbs + '</span>' +
            '</div>';
          card.appendChild(banner);

          const row = document.createElement('div');
          row.className = 'world-levels-row';

          wLevels.forEach(lvl => {
            const idx = LEVELS.indexOf(lvl);
            const orbs = saveData.solved[lvl.id] || 0;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'lvl-pill' + (orbs > 0 ? ' solved' : '');
            btn.innerHTML = '<span>' + t('levelWord') + ' ' + lvl.id + '</span>' + makeOrbDotsHTML(orbs);
            btn.addEventListener('click', () => {
              sfxSelect();
              startCampaignLevel(idx);
            });
            row.appendChild(btn);
          });

          card.appendChild(row);
          wrap.appendChild(card);
        });
      }

      function renderAchievementsView() {
        const unlocked = ACHIEVEMENTS.filter(a => a.check(saveData));
        document.getElementById('achCountBadge').textContent = unlocked.length + ' / ' + ACHIEVEMENTS.length;
        document.getElementById('statTotalMoves').textContent = t('statMoves', { n: saveData.totalMoves });
        const perfects = Object.values(saveData.solved).filter(v => v === 3).length;
        document.getElementById('statPerfects').textContent = t('statPerfects', { n: perfects });
        document.getElementById('statDailyWins').textContent = t('statDaily', { n: saveData.dailyWins });

        const grid = document.getElementById('achGrid');
        grid.innerHTML = '';
        ACHIEVEMENTS.forEach(a => {
          const ok = a.check(saveData);
          const div = document.createElement('div');
          div.className = 'ach-card' + (ok ? ' unlocked' : '');
          div.innerHTML = '<div class="ach-icon">' + a.icon + '</div>' +
            '<div><div class="ach-title">' + locField(a, 'title') + (ok ? ' ✦' : '') + '</div>' +
            '<div class="ach-desc">' + locField(a, 'desc') + '</div></div>';
          grid.appendChild(div);
        });
      }

      // -----------------------------------------------------------------------
      // Starting & Managing Gameplay Levels
      // -----------------------------------------------------------------------
      function mirrorTargetAngle(slash) {
        return slash === '\\' ? (Math.PI / 4) : (-Math.PI / 4);
      }

      function clonePieces(lanterns, blocks) {
        return {
          lanterns: lanterns.map(l => ({
            ...l,
            visPos: l.visPos !== undefined ? l.visPos : l.pos
          })),
          blocks: blocks.map(b => ({
            ...b,
            visR: b.visR !== undefined ? b.visR : b.r,
            visC: b.visC !== undefined ? b.visC : b.c,
            visAng: b.visAng !== undefined ? b.visAng : (b.kind === 'mirror' ? mirrorTargetAngle(b.slash) : 0),
            rotFlash: 0,
            lift: 0
          }))
        };
      }

      function startLevelObject(lvlObj, customFlag) {
        activeLevel = lvlObj;
        isTestingCustom = !!customFlag;
        recomputeGeometry();
        applyWorldTheme(lvlObj.world || 1);

        const initL = lvlObj.lanterns.map(l => ({ ...l, visPos: l.pos }));
        const initB = lvlObj.blocks.map(b => ({
          ...b,
          visR: b.r,
          visC: b.c,
          visAng: b.kind === 'mirror' ? mirrorTargetAngle(b.slash) : 0,
          rotFlash: 0,
          lift: 0
        }));
        const initPhys = evaluatePhysicsFor(lvlObj, initL, initB);

        state = {
          lanterns: initL,
          blocks: initB,
          moves: 0,
          history: [],
          selectedId: null,
          activeHint: null,
          won: false,
          winAnim: 0,
          gateAnim: initPhys.gateOpen ? 1 : 0,
          boardSettle: 0,
          prevGateOpen: initPhys.gateOpen,
          prevRuneStatus: { ...initPhys.runeStatus },
          countedWinForAd: false
        };
        particles = [];
        shockwaves = [];
        dragState = null;

        document.getElementById('btnBackToEditor').style.display = isTestingCustom ? 'inline-flex' : 'none';
        document.getElementById('btnGameToMap').style.display = isTestingCustom ? 'none' : 'inline-flex';
        document.getElementById('btnHint').style.display = (lvlObj.hints && lvlObj.hints.length > 0) ? 'flex' : 'none';

        const w = WORLDS[(lvlObj.world || 1) - 1] || WORLDS[0];
        document.getElementById('worldTagBadge').textContent = lvlObj.isDaily
          ? t('dailyTag')
          : (isTestingCustom ? t('customTag') : locField(w, 'name'));

        btnHint.textContent = (isFirstTempleAdFree() || isTestingCustom) ? t('hintFreeBtn') : t('hintAdBtn');
        closeModals();
        switchView('game');
        renderLevelStrip();
        renderDailyCalendarStrip();
        updateHUD(true);
        setFeedback(t('fbDefault'), '');
      }

      function startCampaignLevel(idx) {
        currentCampaignIdx = idx;
        startLevelObject(LEVELS[idx], false);
      }

      // -----------------------------------------------------------------------
      // HUD & Level Strip
      // -----------------------------------------------------------------------
      const elLevelStrip = document.getElementById('levelStrip');
      const elLevelTitle = document.getElementById('levelTitle');
      const elLessonText = document.getElementById('lessonText');
      const elMoveBadge = document.getElementById('moveBadge');
      const elMoonBadge = document.getElementById('moonBadge');
      const elEclipseBadge = document.getElementById('eclipseBadge');
      const elSunBadge = document.getElementById('sunBadge');
      const elGateBadge = document.getElementById('gateBadge');
      const elFeedback = document.getElementById('feedbackBar');
      const btnUndo = document.getElementById('btnUndo');
      const btnReset = document.getElementById('btnReset');
      const btnHint = document.getElementById('btnHint');
      const btnRules = document.getElementById('btnRules');
      const btnCloseRules = document.getElementById('btnCloseRules');
      const btnSound = document.getElementById('btnSound');
      const elSoundIcon = document.getElementById('soundIcon');
      const rulesModal = document.getElementById('rulesModal');
      const settingsModal = document.getElementById('settingsModal');
      const privacyModal = document.getElementById('privacyModal');
      const shareModal = document.getElementById('shareModal');
      const winModal = document.getElementById('winModal');
      const cosmeticsModal = document.getElementById('cosmeticsModal');
      const backupModal = document.getElementById('backupModal');
      const adModal = document.getElementById('adModal');
      const btnInspect = document.getElementById('btnInspect');
      const btnNextLevel = document.getElementById('btnNextLevel');
      const elWinOrbs = document.getElementById('winOrbs');
      const elWinSummary = document.getElementById('winSummary');
      const elWinTitle = document.getElementById('winTitle');

      function setFeedback(msg, kind) {
        elFeedback.textContent = msg;
        elFeedback.className = 'feedback-bar' + (kind ? ' ' + kind : '');
      }

      function renderLevelStrip() {
        elLevelStrip.innerHTML = '';
        if (activeLevel.isDaily) {
          elLevelStrip.classList.add('strip-grid-mode');
          elLevelStrip.style.gridTemplateColumns = '1fr auto';
          const info = document.createElement('div');
          info.className = 'lvl-pill active';
          info.style.flexDirection = 'row';
          info.style.justifyContent = 'center';
          info.style.gap = '8px';
          info.innerHTML = '<span>◐ ' + locField(activeLevel, 'title') + '</span>';
          const newBtn = document.createElement('button');
          newBtn.type = 'button';
          newBtn.className = 'lvl-pill';
          newBtn.style.padding = '7px 12px';
          newBtn.innerHTML = '<span>' + t('newPractice') + '</span>';
          newBtn.addEventListener('click', () => {
            sfxSelect();
            dailyPracticeCounter++;
            startLevelObject(buildDailyLevel(todayString(), dailyPracticeCounter), false);
          });
          elLevelStrip.appendChild(info);
          elLevelStrip.appendChild(newBtn);
          return;
        }
        if (isTestingCustom) {
          elLevelStrip.classList.add('strip-grid-mode');
          elLevelStrip.style.gridTemplateColumns = '1fr';
          const info = document.createElement('div');
          info.className = 'lvl-pill active';
          info.innerHTML = '<span>' + t('customStrip') + '</span>';
          elLevelStrip.appendChild(info);
          return;
        }

        elLevelStrip.classList.remove('strip-grid-mode');
        elLevelStrip.style.gridTemplateColumns = '';
        const worldLevels = LEVELS.filter(l => l.world === activeLevel.world);
        let activeBtn = null;
        worldLevels.forEach(lvl => {
          const idx = LEVELS.indexOf(lvl);
          const orbs = saveData.solved[lvl.id] || 0;
          const isCur = lvl.id === activeLevel.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lvl-pill' + (isCur ? ' active' : '') + (orbs > 0 ? ' solved' : '');
          btn.innerHTML = '<span>' + t('levelWord') + ' ' + lvl.id + '</span>' + makeOrbDotsHTML(orbs);
          btn.addEventListener('click', () => {
            sfxSelect();
            consumePendingInterstitial(() => startCampaignLevel(idx));
          });
          if (isCur) activeBtn = btn;
          elLevelStrip.appendChild(btn);
        });
        if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
          try { activeBtn.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
        }
      }

      function updateHUD(silent) {
        const lvl = activeLevel;
        latestPhysics = evaluatePhysicsFor(lvl, state.lanterns, state.blocks);

        if (!silent) {
          if (latestPhysics.gateOpen !== state.prevGateOpen) {
            sfxGate();
            triggerHaptic([14, 24, 16]);
            lvl.blocks.filter(b => b.kind === 'gate').forEach(g => {
              const pt = cellCenter(g.r, g.c);
              spawnShockwave(pt.x, pt.y, '#5ce6ff', boardGeom.cell * 0.9);
              spawnParticles(pt.x, pt.y, '#5ce6ff', 14);
            });
          }
          lvl.runes.forEach((ru, idx) => {
            if (latestPhysics.runeStatus[idx] && !state.prevRuneStatus[idx]) {
              const pt = cellCenter(ru.r, ru.c);
              const col = ru.type === 'trigger' ? '#5ce6ff' : (ru.type === 'eclipse' ? '#d4adff' : getActiveCosmetic().particleColor);
              spawnShockwave(pt.x, pt.y, col, boardGeom.cell * 0.85);
              spawnParticles(pt.x, pt.y, col, 16);
              sfxRuneChime();
              triggerHaptic(14);
            }
          });
        }
        state.prevGateOpen = latestPhysics.gateOpen;
        state.prevRuneStatus = { ...latestPhysics.runeStatus };

        const wInfo = WORLDS[(lvl.world || 1) - 1] || WORLDS[0];
        document.getElementById('worldTagBadge').textContent = lvl.isDaily
          ? t('dailyTag')
          : (isTestingCustom ? t('customTag') : locField(wInfo, 'name'));
        elLevelTitle.textContent = isTestingCustom ? t('customLvlTitle') : locField(lvl, 'title');
        elLessonText.textContent = isTestingCustom ? t('customLvlLesson') : locField(lvl, 'lesson');
        elMoveBadge.textContent = lvl.idealMoves
          ? t('movesFmt', { m: state.moves, i: lvl.idealMoves })
          : t('movesNoIdeal', { m: state.moves });

        if (latestPhysics.moonsTotal > 0) {
          elMoonBadge.style.display = 'inline-flex';
          elMoonBadge.textContent = '🌙 ' + latestPhysics.moonsOk + '/' + latestPhysics.moonsTotal;
          elMoonBadge.className = 'badge' + (latestPhysics.moonsOk === latestPhysics.moonsTotal ? ' ok' : '');
        } else {
          elMoonBadge.style.display = 'none';
        }

        if (latestPhysics.eclipsesTotal > 0) {
          elEclipseBadge.style.display = 'inline-flex';
          elEclipseBadge.textContent = '🌑 ' + latestPhysics.eclipsesOk + '/' + latestPhysics.eclipsesTotal;
          elEclipseBadge.className = 'badge' + (latestPhysics.eclipsesOk === latestPhysics.eclipsesTotal ? ' ok' : '');
        } else {
          elEclipseBadge.style.display = 'none';
        }

        if (latestPhysics.sunsTotal > 0) {
          elSunBadge.style.display = 'inline-flex';
          elSunBadge.textContent = '☀️ ' + latestPhysics.sunsOk + '/' + latestPhysics.sunsTotal;
          elSunBadge.className = 'badge' + (latestPhysics.sunsOk === latestPhysics.sunsTotal ? ' ok' : '');
        } else {
          elSunBadge.style.display = 'none';
        }

        if (latestPhysics.hasGates) {
          elGateBadge.style.display = 'inline-flex';
          elGateBadge.textContent = latestPhysics.gateOpen ? t('gateOpen') : t('gateLocked');
          elGateBadge.className = 'badge' + (latestPhysics.gateOpen ? ' ok' : '');
        } else {
          elGateBadge.style.display = 'none';
        }

        btnUndo.disabled = state.history.length === 0;

        if (!state.activeHint && !state.won) {
          if (latestPhysics.gateParadox) {
            setFeedback(t('fbParadox'), 'warn');
          } else if (latestPhysics.washedMoonCount > 0) {
            setFeedback(t('fbWashed'), 'warn');
          } else if (latestPhysics.shadowedSunCount > 0) {
            setFeedback(t('fbShadowSun'), 'warn');
          } else if (latestPhysics.wrongColorSunCount > 0) {
            setFeedback(t('fbWrongColorSun'), 'warn');
          } else if (latestPhysics.needWhiteSynthesisCount > 0) {
            setFeedback(t('fbNeedWhiteSun'), 'warn');
          } else if (latestPhysics.glassOnlyEclipseCount > 0) {
            setFeedback(t('fbGlassEclipse'), 'warn');
          } else if (latestPhysics.halfOnlyMoonCount > 0) {
            setFeedback(t('fbHalfMoon'), '');
          }
        }
      }

      let pendingInterstitialAd = false;
      let lastVictoryShareText = '';

      function checkVictoryAfterMove() {
        updateHUD(false);
        if (latestPhysics.allSolved && !state.won) {
          state.won = true;
          state.winAnim = 0.01;
          state.selectedId = null;
          state.activeHint = null;
          const lvl = activeLevel;
          triggerHaptic([18, 36, 24, 36, 42]);

          spawnShockwave(cssSize / 2, cssSize / 2, '#ffe28a', cssSize * 0.48);
          lvl.runes.forEach(ru => {
            const pt = cellCenter(ru.r, ru.c);
            spawnShockwave(pt.x, pt.y, '#ffe28a', boardGeom.cell * 1.2);
            spawnParticles(pt.x, pt.y, '#ffe28a', 20);
            spawnParticles(pt.x, pt.y, '#5ce6ff', 10);
          });

          const ideal = lvl.idealMoves || Math.max(1, state.moves);
          let orbs = 1;
          if (state.moves <= ideal) orbs = 3;
          else if (state.moves <= ideal + 2) orbs = 2;

          const beforeAch = ACHIEVEMENTS.filter(a => a.check(saveData)).length;

          if (isTestingCustom) {
            saveData.customSolved++;
            // Mario-Maker style Studio Verification: seal idealMoves from creator's actual solution!
            editorLevel.verifiedIdeal = Math.max(1, state.moves);
            updateEditorVerifyBanner();
          } else if (lvl.isDaily) {
            const td = todayString();
            if (saveData.lastDailyDate !== td) {
              saveData.dailyWins++;
              saveData.lastDailyDate = td;
            }
            if (!saveData.dailyHistory[td] || orbs > saveData.dailyHistory[td]) {
              saveData.dailyHistory[td] = orbs;
            }
            renderDailyCalendarStrip();
            if (window.UmbraPlayGames && typeof window.UmbraPlayGames.submitDailyScore === 'function') {
              try { window.UmbraPlayGames.submitDailyScore(state.moves); } catch (e) {}
            }
          } else {
            if (!saveData.solved[lvl.id] || orbs > saveData.solved[lvl.id]) {
              saveData.solved[lvl.id] = orbs;
            }
            // AD RULE: World 1 is 100% ad-free! In Worlds 2-5, show an interstitial every 5 completed levels!
            if (lvl.world > 1 && !state.countedWinForAd) {
              state.countedWinForAd = true;
              saveData.adPostW1Counter = (saveData.adPostW1Counter || 0) + 1;
              if (saveData.adPostW1Counter % 5 === 0) {
                pendingInterstitialAd = true;
              }
            }
          }
          persistSaveData();
          if (window.UmbraYT && typeof window.UmbraYT.sendTotalOrbsScore === 'function') {
            const totalOrbsNow = Object.values(saveData.solved).reduce((a, b) => a + b, 0);
            window.UmbraYT.sendTotalOrbsScore(totalOrbsNow);
          }

          // Build spoiler-free Wordle-style victory share card!
          const orbStr = '🌕'.repeat(orbs) + '🌑'.repeat(3 - orbs);
          const runeIcons = lvl.runes.map(r =>
            r.type === 'moon' ? '🌙'
              : (r.type === 'eclipse' ? '🌑'
                : (r.type === 'trigger' ? '◈'
                  : (r.type === 'sun_amber' ? '🟠'
                    : (r.type === 'sun_cyan' ? '🔵' : '☀️'))))
          ).join('');
          if (lvl.isDaily) {
            lastVictoryShareText = 'UMBRA ◐ ' + todayString() + '\n' +
              state.moves + '/' + ideal + ' • ' + orbStr + '\n' +
              runeIcons + ' • ' + t('streakLabel', { n: Math.max(1, computeDailyStreak()) });
          } else {
            lastVictoryShareText = 'UMBRA ✦ ' + (isTestingCustom ? t('customLvlTitle') : locField(lvl, 'title')) + '\n' +
              state.moves + (lvl.idealMoves ? '/' + ideal : '') + ' • ' + orbStr + '\n' + runeIcons;
          }

          const afterUnlocked = ACHIEVEMENTS.filter(a => a.check(saveData));
          if (afterUnlocked.length > beforeAch) {
            showToast(t('toastNewAch'));
            if (window.UmbraPlayGames && typeof window.UmbraPlayGames.unlockAchievement === 'function') {
              afterUnlocked.forEach(a => {
                try { window.UmbraPlayGames.unlockAchievement(a.id); } catch (e) {}
              });
            }
          }

          renderLevelStrip();
          setFeedback(t('fbWin'), 'win');
          sfxWin();

          setTimeout(() => {
            if (!state.won) return;
            const solvedTitle = isTestingCustom ? t('customLvlTitle') : locField(lvl, 'title');
            elWinTitle.textContent = solvedTitle + t('winSolvedSuffix');
            elWinOrbs.textContent = '🌕 '.repeat(orbs) + '🌑 '.repeat(3 - orbs);
            const moveMsg = state.moves <= ideal
              ? t('winPerfectFmt', { m: state.moves })
              : t('winMovesFmt', { m: state.moves, i: ideal });
            const wNote = isTestingCustom ? t('customLvlWin') : locField(lvl, 'winNote');
            elWinSummary.textContent = moveMsg + (wNote ? ' ' + wNote : '');

            if (isTestingCustom) {
              btnNextLevel.textContent = t('backEditor');
            } else if (lvl.isDaily) {
              btnNextLevel.textContent = t('btnNextPractice');
            } else {
              btnNextLevel.textContent = currentCampaignIdx < LEVELS.length - 1
                ? t('btnNext')
                : t('mapShort');
            }
            winModal.classList.add('open');
          }, 680);
        }
      }

      function anyModalOpen() {
        return rulesModal.classList.contains('open') ||
          settingsModal.classList.contains('open') ||
          privacyModal.classList.contains('open') ||
          shareModal.classList.contains('open') ||
          cosmeticsModal.classList.contains('open') ||
          backupModal.classList.contains('open') ||
          adModal.classList.contains('open') ||
          winModal.classList.contains('open');
      }

      function closeModals() {
        rulesModal.classList.remove('open');
        settingsModal.classList.remove('open');
        privacyModal.classList.remove('open');
        shareModal.classList.remove('open');
        cosmeticsModal.classList.remove('open');
        backupModal.classList.remove('open');
        winModal.classList.remove('open');
      }

      // -----------------------------------------------------------------------
      // Redesigned Sacred Sunbeam Renderer + High-Clarity Selection Indicators!
      // -----------------------------------------------------------------------
      const canvas = document.getElementById('gameCanvas');
      const container = document.getElementById('canvasContainer');
      const ctx = canvas.getContext('2d');

      let cssSize = 380;
      let boardGeom = { N: 4, pad: 62, cell: 64, gridSpan: 256, ox: 62, oy: 62 };
      let animTick = 0;

      function resizeCanvas() {
        const rect = container.getBoundingClientRect();
        if (rect.width < 20) return;
        const size = Math.max(240, Math.floor(Math.min(rect.width, rect.height || rect.width)));
        cssSize = size;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.floor(size * dpr);
        canvas.height = Math.floor(size * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        recomputeGeometry();
      }

      function recomputeGeometry() {
        const N = activeLevel.size;
        const pad = Math.round(cssSize * 0.168);
        const gridSpan = cssSize - pad * 2;
        const cell = gridSpan / N;
        boardGeom = { N, pad, cell, gridSpan, ox: pad, oy: pad };
      }

      function cellCenter(r, c, geomOverride) {
        const g = geomOverride || boardGeom;
        return {
          x: g.ox + (c + 0.5) * g.cell,
          y: g.oy + (r + 0.5) * g.cell
        };
      }

      function lanternCenter(side, pos, geomOverride) {
        const g = geomOverride || boardGeom;
        const railOffset = g.pad * 0.53;
        if (side === 'left') return { x: g.ox - railOffset, y: g.oy + (pos + 0.5) * g.cell };
        if (side === 'right') return { x: g.ox + g.gridSpan + railOffset, y: g.oy + (pos + 0.5) * g.cell };
        if (side === 'top') return { x: g.ox + (pos + 0.5) * g.cell, y: g.oy - railOffset };
        return { x: g.ox + (pos + 0.5) * g.cell, y: g.oy + g.gridSpan + railOffset };
      }

      function roundRect(c2d, x, y, w, h, rad) {
        const r = Math.min(rad, w / 2, h / 2);
        c2d.beginPath();
        c2d.moveTo(x + r, y);
        c2d.arcTo(x + w, y, x + w, y + h, r);
        c2d.arcTo(x + w, y + h, x, y + h, r);
        c2d.arcTo(x, y + h, x, y, r);
        c2d.arcTo(x, y, x + w, y, r);
        c2d.closePath();
      }

      function chamferRectPath(c2d, x, y, w, h, cut) {
        const k = Math.min(cut, w * 0.35, h * 0.35);
        c2d.beginPath();
        c2d.moveTo(x + k, y);
        c2d.lineTo(x + w - k, y);
        c2d.lineTo(x + w, y + k);
        c2d.lineTo(x + w, y + h - k);
        c2d.lineTo(x + w - k, y + h);
        c2d.lineTo(x + k, y + h);
        c2d.lineTo(x, y + h - k);
        c2d.lineTo(x, y + k);
        c2d.closePath();
      }

      // =======================================================================
      // REDESIGNED ARCHITECTURAL SUNBEAM ("KUTSAL GÜNEŞ KUMAŞI")
      // Continuous non-overlapping collimated solar ribbon with sharp twin
      // golden boundary threads, central laser filament, drifting sun-streaks,
      // shadow-horizon crest, and lit stone contact bar!
      // =======================================================================
      function drawArchitecturalSunbeams(c2d, spans, flares, geom, wTheme) {
        const { ox, oy, cell } = geom;
        const ribbonW = Math.max(11, cell * 0.27);
        const auraW = ribbonW * 2.15;

        c2d.save();
        for (const sp of spans) {
          const x1 = ox + (sp.fromC + 0.5) * cell;
          const y1 = oy + (sp.fromR + 0.5) * cell;
          const x2 = ox + (sp.toC + 0.5) * cell;
          const y2 = oy + (sp.toR + 0.5) * cell;
          const len = Math.hypot(x2 - x1, y2 - y1);
          if (len < 1.5) continue;
          const ang = Math.atan2(y2 - y1, x2 - x1);

          c2d.save();
          c2d.translate(x1, y1);
          c2d.rotate(ang);
          c2d.globalCompositeOperation = 'lighter';

          // Chromatic Color or Equipped Cosmetic Beam Palette
          const cos = getActiveCosmetic();
          let bAura = (cos.beamOverride && cos.beamOverride.beamAura) || wTheme.beamAura;
          let bEdge = (cos.beamOverride && cos.beamOverride.beamEdge) || wTheme.beamEdge;
          let bMid = (cos.beamOverride && cos.beamOverride.beamFillMid) || wTheme.beamFillMid;
          let bCore = (cos.beamOverride && cos.beamOverride.beamCore) || wTheme.beamCore;
          if (sp.color === 'amber') {
            bAura = 'rgba(255, 145, 0, 0.28)';
            bEdge = 'rgba(255, 165, 28, 0.95)';
            bMid = 'rgba(255, 190, 92, 0.44)';
            bCore = '#fff0d4';
          } else if (sp.color === 'cyan') {
            bAura = 'rgba(0, 229, 255, 0.28)';
            bEdge = 'rgba(64, 240, 255, 0.95)';
            bMid = 'rgba(132, 248, 255, 0.44)';
            bCore = '#e8fdff';
          }

          // 1. Soft transverse warm solar aura
          const auraGrad = c2d.createLinearGradient(0, -auraW / 2, 0, auraW / 2);
          auraGrad.addColorStop(0, 'rgba(255, 200, 90, 0)');
          auraGrad.addColorStop(0.5, bAura);
          auraGrad.addColorStop(1, 'rgba(255, 200, 90, 0)');
          c2d.fillStyle = auraGrad;
          c2d.fillRect(0, -auraW / 2, len, auraW);

          // 2. Crisp collimated Solar Silk Ribbon
          const ribGrad = c2d.createLinearGradient(0, -ribbonW / 2, 0, ribbonW / 2);
          ribGrad.addColorStop(0, bEdge);
          ribGrad.addColorStop(0.18, bMid);
          ribGrad.addColorStop(0.5, 'rgba(255, 250, 228, 0.58)');
          ribGrad.addColorStop(0.82, bMid);
          ribGrad.addColorStop(1, bEdge);
          c2d.fillStyle = ribGrad;
          c2d.fillRect(0, -ribbonW / 2, len, ribbonW);

          // 3. Razor-sharp twin outer golden tailor-thread rails + pure center core
          c2d.strokeStyle = bEdge;
          c2d.lineWidth = 1.25;
          c2d.beginPath();
          c2d.moveTo(0, -ribbonW / 2);
          c2d.lineTo(len, -ribbonW / 2);
          c2d.moveTo(0, ribbonW / 2);
          c2d.lineTo(len, ribbonW / 2);
          c2d.stroke();

          c2d.strokeStyle = bCore;
          c2d.lineWidth = 1.9;
          c2d.beginPath();
          c2d.moveTo(0, 0);
          c2d.lineTo(len, 0);
          c2d.stroke();

          // 4. Animated traveling elongated golden light-fibers inside the sunbeam
          if (highParticles && len > 12) {
            c2d.save();
            c2d.beginPath();
            c2d.rect(0, -ribbonW / 2, len, ribbonW);
            c2d.clip();

            const spacing = 34;
            const shift = (animTick * 1.15) % spacing;
            c2d.strokeStyle = 'rgba(255, 255, 240, 0.62)';
            c2d.lineWidth = 1.3;
            for (let sx = -spacing + shift; sx < len; sx += spacing) {
              c2d.beginPath();
              c2d.moveTo(sx, -ribbonW * 0.23);
              c2d.lineTo(sx + 10, -ribbonW * 0.23);
              c2d.moveTo(sx + 15, ribbonW * 0.23);
              c2d.lineTo(sx + 25, ribbonW * 0.23);
              c2d.stroke();
            }
            c2d.restore();
          }

          // 5. Crisp Shadow-Horizon Emergence Crest (where light re-ignites past a shadow)
          if (sp.startKind === 'emerge') {
            c2d.strokeStyle = wTheme.beamCore;
            c2d.lineWidth = 2;
            c2d.beginPath();
            c2d.moveTo(0.5, -ribbonW * 0.56);
            c2d.lineTo(0.5, ribbonW * 0.56);
            c2d.stroke();
          }

          c2d.restore();
        }

        // 6. Crisp Terminations: Lit-Wall Contact Rim Bar & Prismatic Mirror Diamond
        for (const fl of flares) {
          const fx = ox + (fl.c + 0.5) * cell;
          const fy = oy + (fl.r + 0.5) * cell;
          c2d.save();
          c2d.globalCompositeOperation = 'lighter';

          if (fl.kind === 'hit') {
            // Flat illuminated light-bar flush across the struck stone face (matches chromatic beam color)!
            const barHalf = ribbonW * 0.72;
            const g = c2d.createRadialGradient(fx, fy, 1, fx, fy, barHalf * 1.4);
            if (fl.color === 'amber') {
              g.addColorStop(0, 'rgba(255, 224, 175, 0.85)');
              g.addColorStop(1, 'rgba(255, 145, 0, 0)');
            } else if (fl.color === 'cyan') {
              g.addColorStop(0, 'rgba(210, 253, 255, 0.85)');
              g.addColorStop(1, 'rgba(0, 229, 255, 0)');
            } else {
              g.addColorStop(0, 'rgba(255, 248, 215, 0.75)');
              g.addColorStop(1, 'rgba(255, 200, 90, 0)');
            }
            c2d.fillStyle = g;
            c2d.beginPath();
            c2d.arc(fx, fy, barHalf * 1.4, 0, Math.PI * 2);
            c2d.fill();

            c2d.strokeStyle = fl.color === 'amber' ? '#ffe0b2' : (fl.color === 'cyan' ? '#e0ffff' : '#ffffff');
            c2d.lineWidth = 2.6;
            c2d.lineCap = 'round';
            c2d.beginPath();
            if (fl.dc !== 0) {
              // Horizontal beam hitting vertical stone wall
              c2d.moveTo(fx, fy - barHalf);
              c2d.lineTo(fx, fy + barHalf);
            } else {
              // Vertical beam hitting horizontal stone wall
              c2d.moveTo(fx - barHalf, fy);
              c2d.lineTo(fx + barHalf, fy);
            }
            c2d.stroke();
          } else if (fl.kind === 'mirror') {
            // Sharp Prismatic Refraction Diamond & 4-Point Astrolabe Glint (matches chromatic beam color)
            const r = cell * 0.22;
            const g = c2d.createRadialGradient(fx, fy, 0.5, fx, fy, r * 1.25);
            g.addColorStop(0, '#ffffff');
            if (fl.color === 'amber') {
              g.addColorStop(0.45, '#ffb74d');
              g.addColorStop(1, 'rgba(255, 145, 0, 0)');
            } else {
              g.addColorStop(0.45, '#8cf2ff');
              g.addColorStop(1, 'rgba(92, 230, 255, 0)');
            }
            c2d.fillStyle = g;
            c2d.beginPath();
            c2d.arc(fx, fy, r * 1.25, 0, Math.PI * 2);
            c2d.fill();

            c2d.strokeStyle = '#ffffff';
            c2d.lineWidth = 1.6;
            c2d.beginPath();
            c2d.moveTo(fx - r, fy);
            c2d.lineTo(fx + r, fy);
            c2d.moveTo(fx, fy - r);
            c2d.lineTo(fx, fy + r);
            c2d.stroke();
          }
          c2d.restore();
        }
        c2d.restore();
      }

      // =======================================================================
      // HIGH-CLARITY SELECTION RETICLE (CORNER CLAMPS + DIRECTION ARROWS + BADGE)
      // Makes selected stones, glass pillars, mirrors, and lanterns 100% clear!
      // =======================================================================
      function drawHighClaritySelection(c2d, cx, cy, boxW, boxH, pulse, labelText, axisMode) {
        const expand = 5 + Math.sin(pulse * 2.6) * 2.4;
        const left = cx - boxW / 2 - expand;
        const top = cy - boxH / 2 - expand;
        const w = boxW + expand * 2;
        const h = boxH + expand * 2;
        const leg = Math.max(9, Math.min(w, h) * 0.26);

        c2d.save();

        // 1. Bright outer cyan-gold glow frame
        c2d.strokeStyle = 'rgba(92, 230, 255, 0.45)';
        c2d.lineWidth = 1.5;
        c2d.setLineDash([4, 3]);
        c2d.strokeRect(left + 2, top + 2, w - 4, h - 4);
        c2d.setLineDash([]);

        // 2. Four Bold Chiseled L-Shaped Astrolabe Corner Clamps (Dual Stroke: Dark Outline + Bright Gold/Cyan)
        const drawCorners = (strokeCol, lw) => {
          c2d.strokeStyle = strokeCol;
          c2d.lineWidth = lw;
          c2d.lineCap = 'square';
          c2d.beginPath();
          // Top-Left
          c2d.moveTo(left, top + leg); c2d.lineTo(left, top); c2d.lineTo(left + leg, top);
          // Top-Right
          c2d.moveTo(left + w - leg, top); c2d.lineTo(left + w, top); c2d.lineTo(left + w, top + leg);
          // Bottom-Right
          c2d.moveTo(left + w, top + h - leg); c2d.lineTo(left + w, top + h); c2d.lineTo(left + w - leg, top + h);
          // Bottom-Left
          c2d.moveTo(left + leg, top + h); c2d.lineTo(left, top + h); c2d.lineTo(left, top + h - leg);
          c2d.stroke();
        };

        drawCorners('rgba(6, 10, 18, 0.9)', 5.5);
        c2d.shadowColor = '#5ce6ff';
        c2d.shadowBlur = 12;
        drawCorners('#ffe89e', 2.8);
        c2d.shadowBlur = 0;

        // 3. Cardinal Directional Movement Arrow Pips
        const arrDist = 6.5;
        const arrSize = 4.6;
        c2d.fillStyle = '#5ce6ff';
        c2d.strokeStyle = '#08101d';
        c2d.lineWidth = 1.2;

        const drawTri = (px, py, dx, dy) => {
          const px2 = -dy, py2 = dx;
          c2d.beginPath();
          c2d.moveTo(px + dx * arrSize, py + dy * arrSize);
          c2d.lineTo(px - dx * arrSize * 0.5 + px2 * arrSize * 0.85, py - dy * arrSize * 0.5 + py2 * arrSize * 0.85);
          c2d.lineTo(px - dx * arrSize * 0.5 - px2 * arrSize * 0.85, py - dy * arrSize * 0.5 - py2 * arrSize * 0.85);
          c2d.closePath();
          c2d.fill();
          c2d.stroke();
        };

        if (axisMode !== 'none' && axisMode !== 'horiz') {
          drawTri(cx, top - arrDist, 0, -1);
          drawTri(cx, top + h + arrDist, 0, 1);
        }
        if (axisMode !== 'none' && axisMode !== 'vert') {
          drawTri(left - arrDist, cy, -1, 0);
          drawTri(left + w + arrDist, cy, 1, 0);
        }

        // 4. Floating High-Contrast Selection Tag ("SEÇİLİ" / "AYNA SEÇİLİ")
        if (labelText) {
          c2d.font = '800 9.5px system-ui, -apple-system, Roboto, sans-serif';
          const tw = c2d.measureText(labelText).width;
          const bw = tw + 14;
          const bh = 16;
          const bx = Math.max(4, Math.min(cssSize - bw - 4, cx - bw / 2));
          const by = top - 24 > 4 ? top - 24 : top + h + 11;

          c2d.fillStyle = '#0b1322';
          c2d.strokeStyle = '#ffe28a';
          c2d.lineWidth = 1.5;
          chamferRectPath(c2d, bx, by, bw, bh, 4);
          c2d.fill();
          c2d.stroke();

          c2d.fillStyle = '#fff4cc';
          c2d.textAlign = 'center';
          c2d.textBaseline = 'middle';
          c2d.fillText(labelText, bx + bw / 2, by + bh / 2 + 0.5);
        }

        c2d.restore();
      }

      function drawSacredMagicRing(c2d, cx, cy, rad, active, color, speedDir) {
        c2d.save();
        c2d.translate(cx, cy);
        c2d.rotate(animTick * (active ? 0.022 : 0.005) * (speedDir || 1));
        c2d.strokeStyle = color;
        c2d.lineWidth = active ? 1.5 : 1;
        c2d.setLineDash([4, 3]);
        c2d.beginPath();
        c2d.arc(0, 0, rad * 1.28, 0, Math.PI * 2);
        c2d.stroke();
        c2d.restore();
      }

      function drawMoonRune(c2d, cx, cy, radius, active, washed) {
        const ringCol = active ? 'rgba(255, 226, 138, 0.72)' : (washed ? 'rgba(255, 130, 110, 0.55)' : 'rgba(130, 102, 62, 0.35)');
        drawSacredMagicRing(c2d, cx, cy, radius, active, ringCol, 1);

        c2d.save();
        if (active) {
          c2d.shadowColor = '#ffe082';
          c2d.shadowBlur = 18;
        }
        c2d.fillStyle = active ? '#ffe89c' : (washed ? '#ff8e7a' : 'rgba(126, 98, 58, 0.55)');
        c2d.strokeStyle = active ? '#ffffff' : (washed ? '#ff8e7a' : 'rgba(110, 84, 48, 0.75)');
        c2d.lineWidth = 1.8;
        c2d.beginPath();
        c2d.arc(cx, cy, radius * 0.94, 0.25 * Math.PI, 1.75 * Math.PI, false);
        c2d.arc(cx + radius * 0.4, cy - radius * 0.07, radius * 0.77, 1.66 * Math.PI, 0.34 * Math.PI, true);
        c2d.closePath();
        c2d.fill();
        c2d.stroke();
        c2d.restore();
      }

      function drawEclipseRune(c2d, cx, cy, radius, active, partial) {
        const ringCol = active ? 'rgba(216, 178, 255, 0.85)' : (partial ? 'rgba(185, 147, 255, 0.5)' : 'rgba(115, 90, 145, 0.38)');
        drawSacredMagicRing(c2d, cx, cy, radius, active, ringCol, -1.2);

        c2d.save();
        if (active) {
          c2d.shadowColor = '#d4adff';
          c2d.shadowBlur = 20;
        }
        c2d.strokeStyle = active ? '#f0e2ff' : (partial ? '#c79bff' : 'rgba(115, 88, 145, 0.75)');
        c2d.fillStyle = active ? '#9b6dff' : 'rgba(85, 62, 120, 0.25)';
        c2d.lineWidth = 2;
        c2d.beginPath();
        c2d.arc(cx, cy, radius * 0.72, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();

        c2d.strokeStyle = active ? '#ffe89c' : 'rgba(165, 132, 85, 0.65)';
        c2d.lineWidth = 1.8;
        c2d.beginPath();
        c2d.arc(cx - radius * 0.25, cy, radius * 0.7, 0.55 * Math.PI, 1.45 * Math.PI);
        c2d.stroke();
        c2d.beginPath();
        c2d.arc(cx + radius * 0.25, cy, radius * 0.7, -0.45 * Math.PI, 0.45 * Math.PI);
        c2d.stroke();
        c2d.restore();
      }

      function drawTriggerRune(c2d, cx, cy, radius, active) {
        const ringCol = active ? 'rgba(92, 230, 255, 0.85)' : 'rgba(65, 130, 150, 0.4)';
        drawSacredMagicRing(c2d, cx, cy, radius, active, ringCol, 1.4);

        c2d.save();
        if (active) {
          c2d.shadowColor = '#5ce6ff';
          c2d.shadowBlur = 18;
        }
        c2d.strokeStyle = active ? '#b5f7ff' : 'rgba(62, 126, 146, 0.82)';
        c2d.fillStyle = active ? 'rgba(92, 230, 255, 0.48)' : 'rgba(62, 126, 146, 0.16)';
        c2d.lineWidth = 2;
        c2d.beginPath();
        c2d.moveTo(cx, cy - radius * 0.96);
        c2d.lineTo(cx + radius * 0.96, cy);
        c2d.lineTo(cx, cy + radius * 0.96);
        c2d.lineTo(cx - radius * 0.96, cy);
        c2d.closePath();
        c2d.fill();
        c2d.stroke();

        c2d.fillStyle = active ? '#ffffff' : 'rgba(62, 126, 146, 0.8)';
        c2d.beginPath();
        c2d.arc(cx, cy, radius * 0.28, 0, Math.PI * 2);
        c2d.fill();
        c2d.restore();
      }

      function drawContrastGlyph(c2d, x, y, ch) {
        if (!highContrastMode) return;
        c2d.save();
        c2d.font = '900 10px system-ui, sans-serif';
        c2d.fillStyle = '#070b14';
        c2d.strokeStyle = '#ffffff';
        c2d.lineWidth = 1.4;
        c2d.beginPath();
        c2d.arc(x, y, 7.5, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();
        c2d.fillStyle = '#ffffff';
        c2d.textAlign = 'center';
        c2d.textBaseline = 'middle';
        c2d.fillText(ch, x, y + 0.5);
        c2d.restore();
      }

      function drawSunRune(c2d, cx, cy, radius, active, shadowed, colorVariant) {
        const isAmber = colorVariant === 'amber';
        const isCyan = colorVariant === 'cyan';
        const ringCol = isAmber
          ? (active ? 'rgba(255, 152, 24, 0.92)' : 'rgba(210, 110, 20, 0.55)')
          : (isCyan
            ? (active ? 'rgba(0, 229, 255, 0.92)' : 'rgba(20, 165, 205, 0.58)')
            : (active ? 'rgba(255, 184, 48, 0.78)' : (shadowed ? 'rgba(255, 130, 110, 0.55)' : 'rgba(155, 116, 56, 0.35)')));
        drawSacredMagicRing(c2d, cx, cy, radius, active, ringCol, 1);

        c2d.save();
        if (active) {
          c2d.shadowColor = isAmber ? '#ff9100' : (isCyan ? '#00e5ff' : '#ffae19');
          c2d.shadowBlur = 18;
        }
        const col = isAmber
          ? (active ? '#ff7b00' : '#c96210')
          : (isCyan
            ? (active ? '#00b8d4' : '#128fa8')
            : (active ? '#e88b0c' : (shadowed ? '#ff8e7a' : 'rgba(148, 112, 54, 0.7)')));
        c2d.strokeStyle = col;
        c2d.fillStyle = isAmber
          ? (active ? '#ffb347' : 'rgba(255, 145, 0, 0.28)')
          : (isCyan
            ? (active ? '#7ef4ff' : 'rgba(0, 229, 255, 0.25)')
            : (active ? '#ffd86b' : (shadowed ? 'rgba(255,142,122,0.32)' : 'rgba(180, 140, 75, 0.22)')));
        c2d.lineWidth = 2.1;
        c2d.beginPath();
        c2d.arc(cx, cy, radius * 0.48, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();

        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI * 2) / 8 + (active ? animTick * 0.014 : 0);
          c2d.beginPath();
          c2d.moveTo(cx + Math.cos(ang) * radius * 0.65, cy + Math.sin(ang) * radius * 0.65);
          c2d.lineTo(cx + Math.cos(ang) * radius * 1.0, cy + Math.sin(ang) * radius * 1.0);
          c2d.stroke();
        }
        c2d.restore();

        if (isAmber || isCyan || highContrastMode) {
          const ch = isAmber ? 'A' : (isCyan ? 'C' : 'W');
          if (highContrastMode) {
            drawContrastGlyph(c2d, cx, cy, ch);
          } else {
            c2d.save();
            c2d.font = '900 8.5px system-ui, sans-serif';
            c2d.fillStyle = active ? '#0a101d' : '#ffffff';
            c2d.textAlign = 'center';
            c2d.textBaseline = 'middle';
            c2d.fillText(ch, cx, cy + 0.5);
            c2d.restore();
          }
        }
      }

      function drawOrnateBrazierLantern(c2d, x, y, side, cell, isSelected, pulse, isLinked) {
        const r = cell * 0.31;
        c2d.save();

        if (isLinked) {
          // Rotating brass gear cogwheel ring around geared twin lanterns!
          const gr = r * 1.34;
          c2d.save();
          c2d.translate(x, y);
          c2d.rotate(pulse * 0.35);
          c2d.strokeStyle = '#ffd97d';
          c2d.lineWidth = 2.1;
          c2d.setLineDash([4, 3.5]);
          c2d.beginPath();
          c2d.arc(0, 0, gr, 0, Math.PI * 2);
          c2d.stroke();
          c2d.restore();
        }

        // Additive warm brazier halo
        c2d.save();
        c2d.globalCompositeOperation = 'lighter';
        const halo = c2d.createRadialGradient(x, y, r * 0.15, x, y, r * (isSelected ? 2.6 : 2.1));
        halo.addColorStop(0, isSelected ? 'rgba(255, 240, 170, 0.72)' : 'rgba(255, 220, 130, 0.48)');
        halo.addColorStop(0.5, 'rgba(245, 172, 56, 0.18)');
        halo.addColorStop(1, 'rgba(245, 172, 56, 0)');
        c2d.fillStyle = halo;
        c2d.beginPath();
        c2d.arc(x, y, r * 2.5, 0, Math.PI * 2);
        c2d.fill();
        c2d.restore();

        // Directional brass lens aperture pointing into grid
        let nx = 0, ny = 0;
        if (side === 'left') nx = 1;
        else if (side === 'right') nx = -1;
        else if (side === 'top') ny = 1;
        else ny = -1;

        c2d.fillStyle = '#d9a443';
        c2d.strokeStyle = '#fff0be';
        c2d.lineWidth = 1.5;
        c2d.beginPath();
        c2d.arc(x + nx * r * 1.02, y + ny * r * 1.02, r * 0.34, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();

        // Chamfered octagonal brass brazier housing
        c2d.fillStyle = '#0d1422';
        chamferRectPath(c2d, x - r, y - r + 2.5, r * 2, r * 2, r * 0.48);
        c2d.fill();

        const brassG = c2d.createLinearGradient(x - r, y - r, x + r, y + r);
        brassG.addColorStop(0, isSelected ? '#4c6994' : '#324666');
        brassG.addColorStop(1, '#172236');
        c2d.fillStyle = brassG;
        c2d.strokeStyle = isSelected ? '#fff5cc' : '#f2c15a';
        c2d.lineWidth = isSelected ? 2.8 : 2.2;
        chamferRectPath(c2d, x - r, y - r, r * 2, r * 2, r * 0.48);
        c2d.fill();
        c2d.stroke();

        // Inner solar core
        const flicker = Math.sin(pulse * 1.7) * 0.05;
        const coreR = r * (0.54 + flicker);
        const fg = c2d.createRadialGradient(x, y, 0.8, x, y, coreR);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.48, '#ffe694');
        fg.addColorStop(0.88, '#f39c12');
        fg.addColorStop(1, 'rgba(230, 126, 34, 0)');
        c2d.fillStyle = fg;
        c2d.beginPath();
        c2d.arc(x, y, coreR, 0, Math.PI * 2);
        c2d.fill();

        if (isSelected) {
          const axisMode = (side === 'left' || side === 'right') ? 'vert' : 'horiz';
          drawHighClaritySelection(c2d, x, y, r * 2, r * 2, pulse, t('tagLantern'), axisMode);
        }
        c2d.restore();
      }

      // 2.5D Extruded Monument Block Renderer with Dramatic Selection State!
      function draw25DBlock(c2d, blk, cx, cy, cell, isSelected, phys, gateAnimVal, pulse) {
        const liftAmt = blk.lift || 0;
        const hoverBob = isSelected ? Math.sin((pulse || 0) * 2.2) * 2.4 : 0;
        const liftPx = liftAmt * 12 + hoverBob;
        const scale = 1 + liftAmt * 0.1;
        const pad = cell * 0.085;
        const w = (cell - pad * 2) * scale;
        const x = cx - w / 2;
        const y = cy - w / 2 - liftPx;
        const cliffH = Math.max(5, cell * 0.11);
        const shadowed = phys && !!phys.blockShadowed[blk.id] && !phys.blockLit[blk.id];

        c2d.save();

        if (blk.kind === 'gate') {
          const openAmt = gateAnimVal !== undefined ? gateAnimVal : (phys && phys.gateOpen ? 1 : 0);
          c2d.fillStyle = '#0f1622';
          c2d.strokeStyle = openAmt > 0.5 ? '#5ce6ff' : '#967046';
          c2d.lineWidth = 2.2;
          chamferRectPath(c2d, x + 2, cy - w / 2 + 2, w - 4, w - 4, 6);
          c2d.fill();
          c2d.stroke();

          c2d.strokeStyle = openAmt > 0.5 ? 'rgba(92, 230, 255, 0.72)' : 'rgba(92, 230, 255, 0.18)';
          c2d.lineWidth = 1.5;
          c2d.beginPath();
          c2d.moveTo(x + 6, cy);
          c2d.lineTo(x + w - 6, cy);
          c2d.stroke();

          const leafW = ((w - 8) / 2) * (1 - openAmt * 0.84);
          if (leafW > 2.2) {
            const bg = c2d.createLinearGradient(x, cy - w / 2, x, cy + w / 2);
            bg.addColorStop(0, '#b5834a');
            bg.addColorStop(1, '#6e4a24');
            c2d.fillStyle = bg;
            c2d.strokeStyle = '#f0c27b';
            c2d.lineWidth = 1.6;
            roundRect(c2d, x + 4, cy - w / 2 + 4, leafW, w - 8, 3);
            c2d.fill();
            c2d.stroke();
            roundRect(c2d, x + w - 4 - leafW, cy - w / 2 + 4, leafW, w - 8, 3);
            c2d.fill();
            c2d.stroke();
          }
          c2d.restore();
          return;
        }

        // If selected, draw glowing origin anchor imprint right on the floor tile!
        if (isSelected) {
          const baseW = cell - pad * 2;
          c2d.save();
          c2d.strokeStyle = 'rgba(92, 230, 255, 0.65)';
          c2d.fillStyle = 'rgba(92, 230, 255, 0.12)';
          c2d.lineWidth = 1.6;
          c2d.setLineDash([4, 3]);
          chamferRectPath(c2d, cx - baseW / 2 + 3, cy - baseW / 2 + 3, baseW - 6, baseW - 6, 5);
          c2d.fill();
          c2d.stroke();
          c2d.restore();
        }

        // Dynamic ground contact / deep levitation umbra shadow
        c2d.fillStyle = isSelected
          ? 'rgba(4, 7, 14, 0.62)'
          : 'rgba(7, 11, 19, 0.42)';
        const shOffset = isSelected ? 8 : 3;
        chamferRectPath(c2d, cx - w / 2 + 2, cy - w / 2 + cliffH + shOffset, w, w - 2, 7);
        c2d.fill();

        const capH = w - 3;

        if (blk.kind === 'pillar' || blk.kind === 'glass') {
          // 1) 2.5D Extruded Front Cliff Face
          if (blk.kind === 'glass') {
            c2d.fillStyle = shadowed ? 'rgba(36, 70, 96, 0.88)' : 'rgba(42, 118, 158, 0.92)';
          } else if (blk.movable) {
            const cosP = getActiveCosmetic().pillarColors;
            c2d.fillStyle = shadowed ? '#343b48' : (cosP ? cosP.cliff : '#8a6532');
          } else {
            c2d.fillStyle = shadowed ? '#1c222d' : '#403b36';
          }
          chamferRectPath(c2d, x, y + cliffH, w, capH, 7);
          c2d.fill();

          // 2) Raised Upper Cap (Chamfered Temple Tablet Geometry!)
          const g = c2d.createLinearGradient(x, y, x + w, y + capH);
          if (blk.kind === 'glass') {
            if (shadowed) {
              g.addColorStop(0, 'rgba(84, 138, 172, 0.82)');
              g.addColorStop(1, 'rgba(50, 90, 122, 0.88)');
            } else {
              g.addColorStop(0, isSelected ? '#c4f7ff' : 'rgba(166, 238, 255, 0.9)');
              g.addColorStop(0.5, 'rgba(92, 188, 228, 0.88)');
              g.addColorStop(1, 'rgba(58, 138, 184, 0.92)');
            }
            c2d.fillStyle = g;
            c2d.strokeStyle = isSelected ? '#ffffff' : (blk.movable ? '#e3fbff' : '#3d6b88');
            c2d.lineWidth = isSelected ? 3.2 : 2;
          } else if (blk.movable) {
            const cosP = getActiveCosmetic().pillarColors;
            if (shadowed) {
              g.addColorStop(0, isSelected ? '#8592ab' : '#636c7d');
              g.addColorStop(1, '#495160');
            } else if (cosP) {
              g.addColorStop(0, cosP.top0);
              g.addColorStop(0.55, cosP.topMid);
              g.addColorStop(1, cosP.top1);
            } else {
              g.addColorStop(0, isSelected ? '#fff0be' : '#f0d298');
              g.addColorStop(0.55, isSelected ? '#e7be74' : '#d5ad6b');
              g.addColorStop(1, '#b58845');
            }
            c2d.fillStyle = g;
            c2d.strokeStyle = isSelected ? '#ffffff' : (shadowed ? '#8590a6' : (cosP ? cosP.rim : '#fff1c2'));
            c2d.lineWidth = isSelected ? 3.2 : 2;
          } else {
            if (shadowed) {
              g.addColorStop(0, '#3c4556');
              g.addColorStop(1, '#29303d');
            } else {
              g.addColorStop(0, '#7c766d');
              g.addColorStop(1, '#555049');
            }
            c2d.fillStyle = g;
            c2d.strokeStyle = shadowed ? '#222936' : '#323a48';
            c2d.lineWidth = 2.4;
          }

          if (isSelected) {
            c2d.shadowColor = '#ffe28a';
            c2d.shadowBlur = 20;
          }
          chamferRectPath(c2d, x, y, w, capH, 7);
          c2d.fill();
          c2d.stroke();
          c2d.shadowBlur = 0;

          if (blk.kind === 'glass') {
            c2d.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            c2d.lineWidth = 1.8;
            c2d.beginPath();
            c2d.moveTo(x + 8, y + capH * 0.42);
            c2d.lineTo(x + w * 0.42, y + 8);
            c2d.moveTo(x + w * 0.55, y + capH - 8);
            c2d.lineTo(x + w - 8, y + capH * 0.55);
            c2d.stroke();
          } else if (blk.movable) {
            // Tailor's dashed golden stitch inlay on movable stone!
            c2d.save();
            c2d.strokeStyle = isSelected ? 'rgba(255, 255, 255, 0.7)' : (shadowed ? 'rgba(255,255,255,0.14)' : 'rgba(255, 248, 220, 0.44)');
            c2d.lineWidth = 1;
            c2d.setLineDash([3, 2.5]);
            chamferRectPath(c2d, x + 4.5, y + 4.5, w - 9, capH - 9, 4);
            c2d.stroke();
            c2d.restore();
          } else {
            c2d.fillStyle = 'rgba(22, 28, 38, 0.85)';
            const off = 6.5;
            [[x + off, y + off], [x + w - off, y + off], [x + off, y + capH - off], [x + w - off, y + capH - off]].forEach(([rx, ry]) => {
              c2d.beginPath();
              c2d.arc(rx, ry, 2.1, 0, Math.PI * 2);
              c2d.fill();
            });
          }

          // Glowing Light-Jewel Height Orbs on Cap
          const capCy = y + capH / 2;
          const dotR = Math.max(3.7, cell * 0.075);
          let coords = [];
          if (blk.dots === 1) coords = [[cx, capCy]];
          else if (blk.dots === 2) {
            const d = w * 0.2;
            coords = [[cx - d, capCy + d], [cx + d, capCy - d]];
          } else {
            const d = w * 0.21;
            coords = [[cx, capCy - d * 0.92], [cx - d, capCy + d * 0.82], [cx + d, capCy + d * 0.82]];
          }
          coords.forEach(([dx, dy]) => {
            c2d.fillStyle = 'rgba(14, 20, 32, 0.5)';
            c2d.beginPath();
            c2d.arc(dx, dy + 1, dotR + 1.3, 0, Math.PI * 2);
            c2d.fill();

            if (!shadowed || isSelected) {
              c2d.shadowColor = blk.kind === 'glass' ? '#9ef5ff' : '#ffe699';
              c2d.shadowBlur = 7;
            }
            c2d.fillStyle = (shadowed && !isSelected) ? 'rgba(200, 214, 232, 0.45)' : '#ffffff';
            c2d.beginPath();
            c2d.arc(dx, dy, dotR, 0, Math.PI * 2);
            c2d.fill();
            c2d.shadowBlur = 0;
          });
        } else if (blk.kind === 'mirror') {
          const isRot = !!blk.rotatable;
          const capCy = y + capH / 2;

          // 2.5D Octagonal Prism Pedestal (Distinct golden-astrolabe housing for Rotary Mirrors!)
          c2d.fillStyle = isRot ? '#241c14' : (blk.movable ? '#182538' : '#212631');
          chamferRectPath(c2d, x, y + cliffH, w, capH, 7);
          c2d.fill();

          const g = c2d.createLinearGradient(x, y, x + w, y + capH);
          if (isSelected) {
            g.addColorStop(0, isRot ? '#6b5331' : '#5d84b2');
            g.addColorStop(1, isRot ? '#2d243b' : '#2e4869');
          } else if (isRot) {
            g.addColorStop(0, '#3e3354');
            g.addColorStop(0.55, '#252c44');
            g.addColorStop(1, '#171d2e');
          } else {
            g.addColorStop(0, blk.movable ? '#456285' : '#535a69');
            g.addColorStop(1, blk.movable ? '#24364d' : '#323744');
          }
          c2d.fillStyle = g;
          c2d.strokeStyle = isSelected ? '#ffffff' : (isRot ? '#ffd97d' : (blk.movable ? '#ffe08d' : '#252c38'));
          c2d.lineWidth = isSelected ? 3.2 : (isRot ? 2.4 : 2.2);

          if (isSelected || (blk.rotFlash && blk.rotFlash > 0.05)) {
            c2d.shadowColor = isRot ? '#ffd97d' : '#5ce6ff';
            c2d.shadowBlur = 22;
          }
          chamferRectPath(c2d, x, y, w, capH, 7);
          c2d.fill();
          c2d.stroke();
          c2d.shadowBlur = 0;

          if (isRot) {
            // Engraved Golden Astrolabe Turntable Ring + Dual Curved 90° Rotation Arrows!
            const dialR = Math.min(w, capH) * 0.39;
            c2d.save();
            c2d.strokeStyle = 'rgba(255, 217, 125, 0.42)';
            c2d.lineWidth = 1.2;
            c2d.beginPath();
            c2d.arc(cx, capCy, dialR, 0, Math.PI * 2);
            c2d.stroke();

            // Two curved 90-degree rotation indicator arcs with arrowheads
            const arcCol = isSelected ? '#ffffff' : '#ffd97d';
            c2d.strokeStyle = arcCol;
            c2d.fillStyle = arcCol;
            c2d.lineWidth = 1.55;
            [0, Math.PI].forEach(baseA => {
              const a1 = baseA - 0.36;
              const a2 = baseA + 0.36;
              c2d.beginPath();
              c2d.arc(cx, capCy, dialR, a1, a2);
              c2d.stroke();
              // Tiny tangent arrowhead at a2
              const ax = cx + Math.cos(a2) * dialR;
              const ay = capCy + Math.sin(a2) * dialR;
              const tx = -Math.sin(a2);
              const ty = Math.cos(a2);
              c2d.beginPath();
              c2d.moveTo(ax + tx * 2.8, ay + ty * 2.8);
              c2d.lineTo(ax - tx * 2.2 - Math.cos(a2) * 2.6, ay - ty * 2.2 - Math.sin(a2) * 2.6);
              c2d.lineTo(ax - tx * 2.2 + Math.cos(a2) * 2.6, ay - ty * 2.2 + Math.sin(a2) * 2.6);
              c2d.closePath();
              c2d.fill();
            });
            c2d.restore();
          } else if (blk.movable) {
            c2d.save();
            c2d.strokeStyle = isSelected ? 'rgba(180, 248, 255, 0.7)' : 'rgba(255, 226, 138, 0.34)';
            c2d.lineWidth = 1;
            c2d.setLineDash([3, 2.5]);
            chamferRectPath(c2d, x + 4.5, y + 4.5, w - 9, capH - 9, 4);
            c2d.stroke();
            c2d.restore();
          }

          // Crystal Mirror Blade (Smoothly animated 90° angle via blk.visAng!)
          const bladeHalf = (Math.min(w, capH) * 0.5 - w * 0.18) * Math.SQRT2;
          const targetAng = mirrorTargetAngle(blk.slash);
          const ang = blk.visAng !== undefined ? blk.visAng : targetAng;

          c2d.save();
          c2d.translate(cx, capCy);
          c2d.rotate(ang);
          if (!shadowed || isSelected) {
            c2d.shadowColor = isRot ? '#ffe28a' : '#5ce6ff';
            c2d.shadowBlur = isSelected ? 18 : 13;
          }
          c2d.strokeStyle = (shadowed && !isSelected)
            ? 'rgba(135, 175, 198, 0.44)'
            : (isSelected ? '#bdf9ff' : (isRot ? '#9ef6ff' : '#7eeeff'));
          c2d.lineWidth = isSelected ? 8.5 : 6.5;
          c2d.lineCap = 'round';
          c2d.beginPath();
          c2d.moveTo(-bladeHalf, 0);
          c2d.lineTo(bladeHalf, 0);
          c2d.stroke();

          c2d.strokeStyle = (shadowed && !isSelected) ? 'rgba(220,240,255,0.32)' : '#ffffff';
          c2d.lineWidth = isSelected ? 3 : 2.2;
          c2d.stroke();

          // Central golden turntable pivot pin on Rotary Mirrors!
          if (isRot) {
            c2d.shadowBlur = 0;
            c2d.fillStyle = '#fff5cf';
            c2d.strokeStyle = '#9c6514';
            c2d.lineWidth = 1.6;
            c2d.beginPath();
            c2d.arc(0, 0, Math.max(3.2, cell * 0.058), 0, Math.PI * 2);
            c2d.fill();
            c2d.stroke();
          }
          c2d.restore();
        } else if (blk.kind === 'splitter') {
          // 2.5D Crystal Beam Splitter (Half-Silvered Prism: Diagonal Blade + Cross-Through Channel!)
          const capCy = y + capH / 2;
          const dimSp = shadowed && !isSelected;
          c2d.fillStyle = dimSp ? '#111822' : '#182b3a';
          chamferRectPath(c2d, x, y + cliffH, w, capH, 7);
          c2d.fill();

          const g = c2d.createLinearGradient(x, y, x + w, y + capH);
          if (dimSp) {
            g.addColorStop(0, '#273445');
            g.addColorStop(0.5, '#1c2633');
            g.addColorStop(1, '#1f1b2e');
          } else {
            g.addColorStop(0, isSelected ? '#7ce8ff' : '#3a6988');
            g.addColorStop(0.5, '#25445e');
            g.addColorStop(1, '#3b2e58');
          }
          c2d.fillStyle = g;
          c2d.strokeStyle = isSelected ? '#ffffff' : (dimSp ? '#68778c' : (blk.movable ? '#ffe89c' : '#8aa0b8'));
          c2d.lineWidth = isSelected ? 3.2 : 2.2;
          chamferRectPath(c2d, x, y, w, capH, 7);
          c2d.fill();
          c2d.stroke();

          // Cross-through translucent guide lines + half-mirror dashed prism blade
          const m = w * 0.18;
          c2d.save();
          c2d.strokeStyle = dimSp ? 'rgba(160, 175, 195, 0.28)' : 'rgba(255, 240, 185, 0.48)';
          c2d.lineWidth = 1.6;
          c2d.beginPath();
          c2d.moveTo(cx - w * 0.34, capCy); c2d.lineTo(cx + w * 0.34, capCy);
          c2d.moveTo(cx, capCy - capH * 0.34); c2d.lineTo(cx, capCy + capH * 0.34);
          c2d.stroke();

          c2d.strokeStyle = dimSp ? '#5b8291' : '#a8f9ff';
          c2d.lineWidth = 5.5;
          c2d.setLineDash([5, 3]);
          c2d.lineCap = 'round';
          c2d.beginPath();
          if (blk.slash === '\\') {
            c2d.moveTo(cx - w / 2 + m, capCy - capH / 2 + m);
            c2d.lineTo(cx + w / 2 - m, capCy + capH / 2 - m);
          } else {
            c2d.moveTo(cx + w / 2 - m, capCy - capH / 2 + m);
            c2d.lineTo(cx - w / 2 + m, capCy + capH / 2 - m);
          }
          c2d.stroke();
          c2d.setLineDash([]);

          // Central prism diamond
          c2d.fillStyle = '#ffffff';
          c2d.beginPath();
          c2d.moveTo(cx, capCy - 4.5); c2d.lineTo(cx + 4.5, capCy);
          c2d.lineTo(cx, capCy + 4.5); c2d.lineTo(cx - 4.5, capCy);
          c2d.closePath();
          c2d.fill();
          c2d.restore();
        } else if (blk.kind === 'filter') {
          // 2.5D Stained-Crystal Chromatic Filter Arch (Amber or Cyan!)
          const isAmb = (blk.filterColor || 'amber') === 'amber';
          const dimFl = shadowed && !isSelected;
          const capCy = y + capH / 2;
          c2d.fillStyle = dimFl ? '#1a202c' : (isAmb ? '#4a2508' : '#083648');
          chamferRectPath(c2d, x, y + cliffH, w, capH, 7);
          c2d.fill();

          const g = c2d.createLinearGradient(x, y, x + w, y + capH);
          if (dimFl) {
            g.addColorStop(0, isAmb ? '#7a5228' : '#2b6773');
            g.addColorStop(1, isAmb ? '#422a12' : '#173840');
          } else if (isAmb) {
            g.addColorStop(0, '#ffbe55');
            g.addColorStop(0.55, '#e87a14');
            g.addColorStop(1, '#9e4306');
          } else {
            g.addColorStop(0, '#88f7ff');
            g.addColorStop(0.55, '#00bcd4');
            g.addColorStop(1, '#006978');
          }
          c2d.fillStyle = g;
          c2d.strokeStyle = isSelected ? '#ffffff' : (dimFl ? '#657387' : (blk.movable ? '#fff3c4' : '#263244'));
          c2d.lineWidth = isSelected ? 3.2 : 2.2;
          chamferRectPath(c2d, x, y, w, capH, 7);
          c2d.fill();
          c2d.stroke();

          // Glowing faceted stained-glass jewel lens in center
          const lr = Math.min(w, capH) * 0.27;
          c2d.save();
          c2d.fillStyle = isAmb ? 'rgba(255, 240, 200, 0.85)' : 'rgba(220, 253, 255, 0.85)';
          c2d.strokeStyle = '#ffffff';
          c2d.lineWidth = 1.8;
          c2d.beginPath();
          if (isAmb) {
            // Triangle / diamond lens for Amber
            c2d.moveTo(cx, capCy - lr);
            c2d.lineTo(cx + lr, capCy + lr * 0.78);
            c2d.lineTo(cx - lr, capCy + lr * 0.78);
          } else {
            // Circle lens for Cyan
            c2d.arc(cx, capCy, lr * 0.9, 0, Math.PI * 2);
          }
          c2d.closePath();
          c2d.fill();
          c2d.stroke();
          c2d.restore();
        }

        if (highContrastMode) {
          const capCy2 = y + capH / 2;
          let sym = '';
          if (blk.kind === 'glass') sym = 'G';
          else if (blk.kind === 'pillar') sym = String(blk.dots || 1);
          else if (blk.kind === 'splitter') sym = 'S';
          else if (blk.kind === 'filter') sym = (blk.filterColor === 'cyan') ? 'C' : 'A';
          else if (blk.kind === 'mirror' && blk.rotatable) sym = 'R';
          if (sym) drawContrastGlyph(c2d, cx + w * 0.28, capCy2 - capH * 0.28, sym);
        }

        // Unmistakable High-Clarity Selection Brackets, Arrow Pips & Badge!
        if (isSelected) {
          let tag = t('tagStone');
          if (blk.kind === 'mirror') tag = blk.rotatable ? t('tagRotary') : t('tagMirror');
          else if (blk.kind === 'glass') tag = t('tagGlass');
          else if (blk.kind === 'splitter') tag = t('tagSplitter');
          else if (blk.kind === 'filter') tag = blk.filterColor === 'cyan' ? t('tagFilterCyan') : t('tagFilterAmber');
          const axisMode = (blk.kind === 'mirror' && blk.rotatable && !blk.movable) ? 'none' : 'all';
          drawHighClaritySelection(c2d, cx, y + (capH + cliffH) / 2, w, capH + cliffH, pulse || 0, tag, axisMode);
        }

        c2d.restore();
      }

      function stepSmoothAnimations() {
        for (const l of state.lanterns) {
          if (l.visPos === undefined) l.visPos = l.pos;
          l.visPos += (l.pos - l.visPos) * 0.25;
          if (Math.abs(l.pos - l.visPos) < 0.003) l.visPos = l.pos;
        }
        for (const b of state.blocks) {
          if (b.visR === undefined) b.visR = b.r;
          if (b.visC === undefined) b.visC = b.c;
          b.visR += (b.r - b.visR) * 0.25;
          b.visC += (b.c - b.visC) * 0.25;
          if (Math.abs(b.r - b.visR) < 0.003) b.visR = b.r;
          if (Math.abs(b.c - b.visC) < 0.003) b.visC = b.c;

          const wantLift = (state.selectedId === b.id && b.movable && !state.won) ? 1 : 0;
          b.lift = (b.lift || 0) + (wantLift - (b.lift || 0)) * 0.24;
          if (b.kind === 'mirror') {
            const tAng = mirrorTargetAngle(b.slash);
            if (b.visAng === undefined) b.visAng = tAng;
            b.visAng += (tAng - b.visAng) * 0.28;
            if (Math.abs(tAng - b.visAng) < 0.002) b.visAng = tAng;
            if (b.rotFlash) b.rotFlash = Math.max(0, b.rotFlash - 0.06);
          }
        }

        const targetGate = latestPhysics && latestPhysics.gateOpen ? 1 : 0;
        state.gateAnim += (targetGate - state.gateAnim) * 0.18;
        state.boardSettle *= 0.78;
        if (state.won && state.winAnim < 1) {
          state.winAnim = Math.min(1, state.winAnim + 0.025);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= p.decay;
          if (p.life <= 0) particles.splice(i, 1);
        }

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.r += (sw.maxR - sw.r) * 0.14;
          sw.life -= 0.032;
          if (sw.life <= 0) shockwaves.splice(i, 1);
        }
      }

      function renderBoard() {
        recomputeGeometry();
        stepSmoothAnimations();
        const lvl = activeLevel;
        const wTheme = WORLDS[(lvl.world || 1) - 1] || WORLDS[0];
        const phys = latestPhysics || evaluatePhysicsFor(lvl, state.lanterns, state.blocks);
        const { N, ox, oy, cell, gridSpan, pad } = boardGeom;
        const pulse = animTick * 0.06;

        ctx.clearRect(0, 0, cssSize, cssSize);
        ctx.save();
        if (Math.abs(state.boardSettle) > 0.05) {
          ctx.translate(0, state.boardSettle);
        }

        // 0. Sacred Astrolabe Mandala Engraved in Courtyard Background
        ctx.save();
        ctx.strokeStyle = 'rgba(242, 193, 90, 0.08)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(cssSize / 2, cssSize / 2, gridSpan * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(cssSize / 2, cssSize / 2, gridSpan * 0.71, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 1. Ornate Brass Rail Grooves
        ctx.save();
        const railOffset = pad * 0.53;
        for (const side of lvl.rails) {
          ctx.strokeStyle = 'rgba(6, 10, 18, 0.82)';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          if (side === 'left') {
            ctx.moveTo(ox - railOffset, oy + cell * 0.32);
            ctx.lineTo(ox - railOffset, oy + gridSpan - cell * 0.32);
          } else if (side === 'top') {
            ctx.moveTo(ox + cell * 0.32, oy - railOffset);
            ctx.lineTo(ox + gridSpan - cell * 0.32, oy - railOffset);
          } else if (side === 'right') {
            ctx.moveTo(ox + gridSpan + railOffset, oy + cell * 0.32);
            ctx.lineTo(ox + gridSpan + railOffset, oy + gridSpan - cell * 0.32);
          } else if (side === 'bottom') {
            ctx.moveTo(ox + cell * 0.32, oy + gridSpan + railOffset);
            ctx.lineTo(ox + gridSpan - cell * 0.32, oy + gridSpan + railOffset);
          }
          ctx.stroke();

          ctx.strokeStyle = 'rgba(242, 193, 90, 0.36)';
          ctx.lineWidth = 2.6;
          ctx.stroke();

          for (let i = 0; i < N; i++) {
            const pt = lanternCenter(side, i);
            ctx.fillStyle = '#0c1320';
            ctx.strokeStyle = 'rgba(242, 193, 90, 0.5)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.restore();

        // 2. Sunken Chamfered Temple Courtyard Base Frame
        ctx.save();
        ctx.fillStyle = wTheme.courtyardBg;
        ctx.strokeStyle = wTheme.frameStroke;
        ctx.lineWidth = 2.2;
        chamferRectPath(ctx, ox - 7, oy - 7, gridSpan + 14, gridSpan + 14, 12);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 232, 168, 0.16)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        chamferRectPath(ctx, ox - 3.5, oy - 3.5, gridSpan + 7, gridSpan + 7, 9);
        ctx.stroke();
        ctx.restore();

        // 3. 2.5D Beveled Temple Stone Tiles
        for (let r = 0; r < N; r++) {
          for (let c = 0; c < N; c++) {
            const tx = ox + c * cell;
            const ty = oy + r * cell;
            const p = phys.effPower[r][c];
            const s = phys.effSources[r][c];
            const stoneS = phys.effStoneSources ? phys.effStoneSources[r][c] : 1;
            const isLit = phys.directLight[r][c];
            const isWashed = phys.washedShadow[r][c];

            ctx.save();
            const tg = ctx.createLinearGradient(tx, ty, tx + cell, ty + cell);
            if (p >= 3 && s >= 2 && stoneS >= 1) {
              tg.addColorStop(0, wTheme.tileEclipseTop);
              tg.addColorStop(1, wTheme.tileEclipseBot);
            } else if (p >= 2) {
              tg.addColorStop(0, wTheme.tileShadowTop);
              tg.addColorStop(1, wTheme.tileShadowBot);
            } else if (p === 1) {
              tg.addColorStop(0, wTheme.tileHalfTop);
              tg.addColorStop(1, wTheme.tileHalfBot);
            } else if (isLit) {
              tg.addColorStop(0, wTheme.tileLitTop);
              tg.addColorStop(1, wTheme.tileLitBot);
            } else {
              tg.addColorStop(0, wTheme.tileAmbientTop);
              tg.addColorStop(1, wTheme.tileAmbientBot);
            }

            ctx.fillStyle = tg;
            chamferRectPath(ctx, tx + 2, ty + 2, cell - 4, cell - 4, 5);
            ctx.fill();

            ctx.strokeStyle = p >= 2
              ? 'rgba(130, 170, 235, 0.15)'
              : (isLit ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 248, 230, 0.34)');
            ctx.lineWidth = 1.1;
            ctx.stroke();

            if (p >= 3 && s >= 2 && stoneS >= 1) {
              const starA = 0.35 + 0.35 * Math.sin(animTick * 0.07 + r * 3 + c * 5);
              ctx.fillStyle = 'rgba(220, 195, 255, ' + starA.toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(tx + cell * 0.26, ty + cell * 0.28, 1.3, 0, Math.PI * 2);
              ctx.arc(tx + cell * 0.74, ty + cell * 0.7, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }

            if (isWashed) {
              ctx.save();
              chamferRectPath(ctx, tx + 2, ty + 2, cell - 4, cell - 4, 5);
              ctx.clip();
              ctx.strokeStyle = 'rgba(32, 48, 72, 0.24)';
              ctx.lineWidth = 3;
              for (let k = -cell; k < cell * 2; k += 10) {
                ctx.beginPath();
                ctx.moveTo(tx + k, ty);
                ctx.lineTo(tx + k - cell * 0.6, ty + cell);
                ctx.stroke();
              }
              ctx.restore();
            }
            ctx.restore();
          }
        }

        // 4. Stitched Destination Sockets When a Piece Is Selected!
        if (state.selectedId && !state.won) {
          const selL = state.lanterns.find(l => l.id === state.selectedId);
          if (selL) {
            for (let i = 0; i < N; i++) {
              if (isValidLanternPos(selL.side, i, selL.id)) {
                const pt = lanternCenter(selL.side, i);
                ctx.save();
                ctx.fillStyle = 'rgba(92, 230, 255, 0.28)';
                ctx.strokeStyle = '#5ce6ff';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 10.5 + Math.sin(pulse * 2) * 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
              }
            }
          }
          const selB = state.blocks.find(b => b.id === state.selectedId && b.movable);
          if (selB) {
            for (let r = 0; r < N; r++) {
              for (let c = 0; c < N; c++) {
                if (isValidBlockTarget(r, c, selB.id)) {
                  const tx = ox + c * cell;
                  const ty = oy + r * cell;
                  const pt = cellCenter(r, c);
                  ctx.save();
                  // Stitched target socket frame
                  ctx.strokeStyle = 'rgba(92, 230, 255, 0.78)';
                  ctx.fillStyle = 'rgba(92, 230, 255, 0.12)';
                  ctx.lineWidth = 1.6;
                  ctx.setLineDash([4, 3]);
                  chamferRectPath(ctx, tx + 7, ty + 7, cell - 14, cell - 14, 4);
                  ctx.fill();
                  ctx.stroke();
                  ctx.setLineDash([]);

                  // Center diamond pip
                  const dr = 4.2 + Math.sin(pulse * 2) * 0.8;
                  ctx.fillStyle = '#5ce6ff';
                  ctx.beginPath();
                  ctx.moveTo(pt.x, pt.y - dr);
                  ctx.lineTo(pt.x + dr, pt.y);
                  ctx.lineTo(pt.x, pt.y + dr);
                  ctx.lineTo(pt.x - dr, pt.y);
                  ctx.closePath();
                  ctx.fill();
                  ctx.restore();
                }
              }
            }
          }
        }

        // 5. Floor Runes
        lvl.runes.forEach((rune, idx) => {
          const { x, y } = cellCenter(rune.r, rune.c);
          const rad = cell * 0.245;
          const ok = phys.runeStatus[idx];
          if (rune.type === 'moon') {
            drawMoonRune(ctx, x, y, rad, ok, phys.washedShadow[rune.r][rune.c]);
          } else if (rune.type === 'eclipse') {
            drawEclipseRune(ctx, x, y, rad, ok, phys.effPower[rune.r][rune.c] >= 2);
          } else if (rune.type === 'trigger') {
            drawTriggerRune(ctx, x, y, rad, ok);
          } else if (rune.type === 'sun_amber') {
            drawSunRune(ctx, x, y, rad, ok, phys.effPower[rune.r][rune.c] > 0, 'amber');
          } else if (rune.type === 'sun_cyan') {
            drawSunRune(ctx, x, y, rad, ok, phys.effPower[rune.r][rune.c] > 0, 'cyan');
          } else {
            drawSunRune(ctx, x, y, rad, ok, phys.effPower[rune.r][rune.c] > 0, 'white');
          }
          if (highContrastMode) {
            const rSym = rune.type === 'moon' ? 'M'
              : (rune.type === 'eclipse' ? 'E'
                : (rune.type === 'sun_amber' ? 'A'
                  : (rune.type === 'sun_cyan' ? 'C'
                    : (rune.type === 'sun' ? 'W' : 'K'))));
            drawContrastGlyph(ctx, x, y + rad * 0.9, rSym);
          }
        });

        // 6. Redesigned Architectural Sunbeams (Drawn below blocks' lifted caps so pillars & mirrors cleanly intercept/reflect them!)
        drawArchitecturalSunbeams(ctx, phys.beamSpans, phys.flares, boardGeom, wTheme);

        // 7. Animated Hint Guide Path
        if (state.activeHint && !state.won) {
          const h = state.activeHint;
          let fromPt = null, toPt = null;
          const hl = state.lanterns.find(l => l.id === h.pieceId);
          if (hl) {
            fromPt = lanternCenter(hl.side, hl.visPos);
            toPt = lanternCenter(hl.side, h.targetPos);
          }
          const hb = state.blocks.find(b => b.id === h.pieceId);
          if (hb && h.targetSlash) {
            const rpt = cellCenter(hb.visR, hb.visC);
            const rr = cell * 0.42 + Math.sin(pulse * 2.5) * 2.5;
            ctx.save();
            ctx.strokeStyle = '#5ce6ff';
            ctx.fillStyle = '#5ce6ff';
            ctx.shadowColor = '#5ce6ff';
            ctx.shadowBlur = 12;
            ctx.lineWidth = 3.2;
            const startA = animTick * 0.04;
            const endA = startA + Math.PI * 1.35;
            ctx.beginPath();
            ctx.arc(rpt.x, rpt.y, rr, startA, endA);
            ctx.stroke();
            const ax = rpt.x + Math.cos(endA) * rr;
            const ay = rpt.y + Math.sin(endA) * rr;
            const tx = -Math.sin(endA);
            const ty = Math.cos(endA);
            ctx.beginPath();
            ctx.moveTo(ax + tx * 6, ay + ty * 6);
            ctx.lineTo(ax - tx * 4 - Math.cos(endA) * 5, ay - ty * 4 - Math.sin(endA) * 5);
            ctx.lineTo(ax - tx * 4 + Math.cos(endA) * 5, ay - ty * 4 + Math.sin(endA) * 5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else if (hb) {
            fromPt = cellCenter(hb.visR, hb.visC);
            toPt = cellCenter(h.targetR, h.targetC);
          }
          if (fromPt && toPt) {
            ctx.save();
            ctx.strokeStyle = '#5ce6ff';
            ctx.shadowColor = '#5ce6ff';
            ctx.shadowBlur = 10;
            ctx.lineWidth = 3.2;
            ctx.setLineDash([7, 5]);
            ctx.lineDashOffset = -animTick * 0.45;
            ctx.beginPath();
            ctx.moveTo(fromPt.x, fromPt.y);
            ctx.lineTo(toPt.x, toPt.y);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(92, 230, 255, 0.28)';
            ctx.beginPath();
            ctx.arc(toPt.x, toPt.y, cell * 0.29 + Math.sin(pulse * 2.2) * 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }

        // 8. 2.5D Blocks (Unselected row-sorted first, Selected floating piece always on top!)
        for (const blk of state.blocks) {
          if (blk.kind === 'gate') {
            const pt = cellCenter(blk.visR, blk.visC);
            draw25DBlock(ctx, blk, pt.x, pt.y, cell, false, phys, state.gateAnim, pulse);
          }
        }
        const sortedBlocks = state.blocks
          .filter(b => b.kind !== 'gate' && b.id !== state.selectedId)
          .sort((a, b) => a.visR - b.visR);
        for (const blk of sortedBlocks) {
          const pt = cellCenter(blk.visR, blk.visC);
          draw25DBlock(ctx, blk, pt.x, pt.y, cell, false, phys, state.gateAnim, pulse);
        }

        // 9. Geared Twin Connection Arc + Ornate Brazier Lanterns
        const linkedLans = state.lanterns.filter(l => l.linkedGroup);
        if (linkedLans.length >= 2) {
          const pA = lanternCenter(linkedLans[0].side, linkedLans[0].visPos);
          const pB = lanternCenter(linkedLans[1].side, linkedLans[1].visPos);
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 217, 125, 0.35)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 5]);
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();
          ctx.restore();
        }
        for (const lantern of state.lanterns) {
          if (lantern.id === state.selectedId) continue;
          const pt = lanternCenter(lantern.side, lantern.visPos);
          drawOrnateBrazierLantern(ctx, pt.x, pt.y, lantern.side, cell, false, pulse, !!lantern.linkedGroup);
        }

        if (state.selectedId) {
          const selBlk = state.blocks.find(b => b.id === state.selectedId && b.kind !== 'gate');
          if (selBlk) {
            const pt = cellCenter(selBlk.visR, selBlk.visC);
            draw25DBlock(ctx, selBlk, pt.x, pt.y, cell, true, phys, state.gateAnim, pulse);
          }
          const selLan = state.lanterns.find(l => l.id === state.selectedId);
          if (selLan) {
            const pt = lanternCenter(selLan.side, selLan.visPos);
            drawOrnateBrazierLantern(ctx, pt.x, pt.y, selLan.side, cell, true, pulse, !!selLan.linkedGroup);
          }
        }

        // 10. Victory Constellation Threads
        if (state.won && state.winAnim > 0 && lvl.runes.length >= 2) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = 'rgba(255, 228, 138, ' + (0.65 * Math.sin(state.winAnim * Math.PI)).toFixed(3) + ')';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          lvl.runes.forEach((ru, i) => {
            const pt = cellCenter(ru.r, ru.c);
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        }

        // 11. Shockwaves & Floating Stardust
        for (const sw of shockwaves) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = Math.max(0, sw.life * 0.75);
          ctx.lineWidth = 2.4 * sw.life;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        for (const p of particles) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.restore();
      }

      // -----------------------------------------------------------------------
      // Gameplay Move Validation & Tactile Input
      // -----------------------------------------------------------------------
      function isRuneCell(r, c) {
        return activeLevel.runes.some(ru => ru.r === r && ru.c === c);
      }

      function isOccupiedBlockCell(r, c, ignoreId) {
        return state.blocks.some(b => b.id !== ignoreId && b.r === r && b.c === c);
      }

      function isValidBlockTarget(r, c, blockId) {
        const N = activeLevel.size;
        if (r < 0 || r >= N || c < 0 || c >= N) return false;
        if (isRuneCell(r, c)) return false;
        if (isOccupiedBlockCell(r, c, blockId)) return false;
        return true;
      }

      function isValidLanternPos(side, pos, ignoreId) {
        const N = activeLevel.size;
        if (pos < 0 || pos >= N) return false;
        const movingL = state.lanterns.find(l => l.id === ignoreId);
        const group = movingL && movingL.linkedGroup;
        if (state.lanterns.some(l => l.id !== ignoreId && (!group || l.linkedGroup !== group) && l.side === side && l.pos === pos)) {
          return false;
        }
        if (group) {
          const partnerPos = (N - 1) - pos;
          for (const pl of state.lanterns) {
            if (pl.id !== ignoreId && pl.linkedGroup === group) {
              if (pl.side === side && partnerPos === pos) return false;
              if (state.lanterns.some(other => other.id !== pl.id && other.id !== ignoreId && other.side === pl.side && other.pos === partnerPos)) {
                return false;
              }
            }
          }
        }
        return true;
      }

      function applyLanternPositionSync(lantern, newPos) {
        const N = activeLevel.size;
        lantern.pos = newPos;
        if (lantern.linkedGroup) {
          const partnerPos = (N - 1) - newPos;
          state.lanterns.forEach(other => {
            if (other.id !== lantern.id && other.linkedGroup === lantern.linkedGroup) {
              other.pos = partnerPos;
            }
          });
        }
      }

      function triggerDropFeedback(x, y) {
        state.boardSettle = 1.8;
        spawnShockwave(x, y, 'rgba(242, 193, 90, 0.65)', boardGeom.cell * 0.62);
        spawnParticles(x, y, '#ffe28a', 6);
      }

      function pushHistory(snapshot) {
        state.history.push(snapshot);
        state.moves++;
        saveData.totalMoves++;
        persistSaveData();
        state.activeHint = null;
      }

      let dragState = null;

      function canvasCoords(e, targetCanvas, sizeVal) {
        const rect = targetCanvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (sizeVal / rect.width),
          y: (e.clientY - rect.top) * (sizeVal / rect.height)
        };
      }

      function hitTestLantern(x, y) {
        const hitR = boardGeom.cell * 0.45;
        for (const l of state.lanterns) {
          const pt = lanternCenter(l.side, l.visPos);
          if (Math.hypot(x - pt.x, y - pt.y) <= hitR) return l;
        }
        return null;
      }

      function hitTestRailSlot(x, y, side) {
        const N = boardGeom.N;
        let bestIdx = -1;
        let bestDist = boardGeom.cell * 0.62;
        for (let i = 0; i < N; i++) {
          const pt = lanternCenter(side, i);
          const d = Math.hypot(x - pt.x, y - pt.y);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        return bestIdx;
      }

      function hitTestGridCell(x, y, geomOverride) {
        const g = geomOverride || boardGeom;
        const c = Math.floor((x - g.ox) / g.cell);
        const r = Math.floor((y - g.oy) / g.cell);
        if (r >= 0 && r < g.N && c >= 0 && c < g.N) return { r, c };
        return null;
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (state.won) return;
        ensureAudio();
        const pt = canvasCoords(e, canvas, cssSize);

        const hitL = hitTestLantern(pt.x, pt.y);
        if (hitL) {
          canvas.setPointerCapture(e.pointerId);
          state.selectedId = hitL.id;
          sfxSelect();
          dragState = {
            pointerId: e.pointerId,
            kind: 'lantern',
            id: hitL.id,
            startPos: hitL.pos,
            snapshot: clonePieces(state.lanterns, state.blocks)
          };
          return;
        }

        function rotateMirrorBlock(blk) {
          const snap = clonePieces(state.lanterns, state.blocks);
          blk.slash = blk.slash === '\\' ? '/' : '\\';
          blk.rotFlash = 1.0;
          state.selectedId = blk.id;
          const rpt = cellCenter(blk.r, blk.c);
          spawnShockwave(rpt.x, rpt.y, '#ffd97d', boardGeom.cell * 0.68);
          spawnParticles(rpt.x, rpt.y, '#7eeeff', 8);
          pushHistory(snap);
          sfxRotate();
          triggerHaptic(14);
          setFeedback(t('fbRotated'), '');
          checkVictoryAfterMove();
        }

        const cellHit = hitTestGridCell(pt.x, pt.y);
        if (cellHit) {
          const blk = state.blocks.find(b => b.r === cellHit.r && b.c === cellHit.c);
          if (blk) {
            if (blk.kind === 'mirror' && blk.rotatable && !blk.movable) {
              rotateMirrorBlock(blk);
              return;
            }
            if (blk.movable) {
              canvas.setPointerCapture(e.pointerId);
              state.selectedId = blk.id;
              sfxSelect();
              dragState = {
                pointerId: e.pointerId,
                kind: 'block',
                id: blk.id,
                startR: blk.r,
                startC: blk.c,
                snapshot: clonePieces(state.lanterns, state.blocks)
              };
            } else {
              setFeedback(blk.kind === 'gate' ? t('fbGateInfo') : t('fbFixedInfo'), '');
            }
            return;
          }

          if (state.selectedId) {
            const selBlk = state.blocks.find(b => b.id === state.selectedId && b.movable);
            if (selBlk) {
              if (isValidBlockTarget(cellHit.r, cellHit.c, selBlk.id)) {
                const snap = clonePieces(state.lanterns, state.blocks);
                selBlk.r = cellHit.r;
                selBlk.c = cellHit.c;
                const destPt = cellCenter(selBlk.r, selBlk.c);
                triggerDropFeedback(destPt.x, destPt.y);
                pushHistory(snap);
                sfxSlide();
                triggerHaptic(10);
                checkVictoryAfterMove();
              } else if (isRuneCell(cellHit.r, cellHit.c)) {
                setFeedback(t('fbOnRune'), 'warn');
              } else {
                state.selectedId = null;
              }
              return;
            }
          }
        }

        if (state.selectedId) {
          const selL = state.lanterns.find(l => l.id === state.selectedId);
          if (selL) {
            const slotIdx = hitTestRailSlot(pt.x, pt.y, selL.side);
            if (slotIdx !== -1 && slotIdx !== selL.pos && isValidLanternPos(selL.side, slotIdx, selL.id)) {
              const snap = clonePieces(state.lanterns, state.blocks);
              applyLanternPositionSync(selL, slotIdx);
              const destPt = lanternCenter(selL.side, selL.pos);
              spawnShockwave(destPt.x, destPt.y, 'rgba(255, 224, 130, 0.7)', boardGeom.cell * 0.5);
              pushHistory(snap);
              sfxSlide();
              triggerHaptic(10);
              checkVictoryAfterMove();
              return;
            }
          }
          state.selectedId = null;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!dragState || dragState.pointerId !== e.pointerId || state.won) return;
        const pt = canvasCoords(e, canvas, cssSize);

        if (dragState.kind === 'lantern') {
          const lantern = state.lanterns.find(l => l.id === dragState.id);
          if (!lantern) return;
          const { ox, oy, cell, N } = boardGeom;
          const targetIdx = (lantern.side === 'left' || lantern.side === 'right')
            ? Math.max(0, Math.min(N - 1, Math.floor((pt.y - oy) / cell)))
            : Math.max(0, Math.min(N - 1, Math.floor((pt.x - ox) / cell)));
          if (targetIdx !== lantern.pos && isValidLanternPos(lantern.side, targetIdx, lantern.id)) {
            applyLanternPositionSync(lantern, targetIdx);
            sfxSlide();
            triggerHaptic(8);
            updateHUD(false);
          }
        } else if (dragState.kind === 'block') {
          const blk = state.blocks.find(b => b.id === dragState.id);
          if (!blk) return;
          const cellHit = hitTestGridCell(pt.x, pt.y);
          if (cellHit && (cellHit.r !== blk.r || cellHit.c !== blk.c)) {
            if (isValidBlockTarget(cellHit.r, cellHit.c, blk.id)) {
              blk.r = cellHit.r;
              blk.c = cellHit.c;
              sfxSlide();
              triggerHaptic(8);
              updateHUD(false);
            }
          }
        }
      });

      function finishPointerDrag(e) {
        if (!dragState || dragState.pointerId !== e.pointerId) return;
        try {
          if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        } catch (err) {}

        if (dragState.kind === 'lantern') {
          const lantern = state.lanterns.find(l => l.id === dragState.id);
          if (lantern && lantern.pos !== dragState.startPos) {
            const destPt = lanternCenter(lantern.side, lantern.pos);
            spawnShockwave(destPt.x, destPt.y, 'rgba(255, 224, 130, 0.65)', boardGeom.cell * 0.5);
            pushHistory(dragState.snapshot);
            checkVictoryAfterMove();
          }
        } else if (dragState.kind === 'block') {
          const blk = state.blocks.find(b => b.id === dragState.id);
          if (blk && (blk.r !== dragState.startR || blk.c !== dragState.startC)) {
            const destPt = cellCenter(blk.r, blk.c);
            triggerDropFeedback(destPt.x, destPt.y);
            pushHistory(dragState.snapshot);
            checkVictoryAfterMove();
          }
        }
        dragState = null;
      }

      canvas.addEventListener('pointerup', finishPointerDrag);
      canvas.addEventListener('pointercancel', finishPointerDrag);

      // -----------------------------------------------------------------------
      // Level Studio (Custom Level Editor with Redesigned Architectural Sunbeams!)
      // -----------------------------------------------------------------------
      const EDITOR_TOOLS = [
        { id: 'lantern', label: '🏮 Ray Feneri', labelEn: '🏮 Lantern' },
        { id: 'p1', label: '🟨 Taş (1)', labelEn: '🟨 Stone (1)' },
        { id: 'p2', label: '🟨 Taş (2)', labelEn: '🟨 Stone (2)' },
        { id: 'p3', label: '🟨 Taş (3)', labelEn: '🟨 Stone (3)' },
        { id: 'fp2', label: '⬛ Sabit (2)', labelEn: '⬛ Fixed (2)' },
        { id: 'g1', label: '💎 Cam (1)', labelEn: '💎 Glass (1)' },
        { id: 'm_back', label: '🪞 Ayna (\\)', labelEn: '🪞 Mirror (\\)' },
        { id: 'm_fwd', label: '🪞 Ayna (/)', labelEn: '🪞 Mirror (/)' },
        { id: 'rm_rot', label: '🔄 Döner Ayna', labelEn: '🔄 Rotary (90°)' },
        { id: 'sp_back', label: '🔀 Bölücü (\\)', labelEn: '🔀 Splitter (\\)' },
        { id: 'f_amber', label: '🟠 Filtre (A)', labelEn: '🟠 Amber Filter' },
        { id: 'f_cyan', label: '🔵 Filtre (C)', labelEn: '🔵 Cyan Filter' },
        { id: 'gate', label: '⛩ Kapı', labelEn: '⛩ Gate' },
        { id: 'moon', label: '🌙 Hilal', labelEn: '🌙 Moon' },
        { id: 'eclipse', label: '🌑 Çift Hilal', labelEn: '🌑 Eclipse' },
        { id: 'sun', label: '☀️ Güneş', labelEn: '☀️ Sun' },
        { id: 'sun_amber', label: '🟠 K. Güneş', labelEn: '🟠 Amber Sun' },
        { id: 'sun_cyan', label: '🔵 M. Güneş', labelEn: '🔵 Cyan Sun' },
        { id: 'trigger', label: '◈ Anahtar', labelEn: '◈ Key' },
        { id: 'erase', label: '🧹 Silgi', labelEn: '🧹 Eraser' }
      ];

      let editorTool = 'p1';
      let editorLevel = {
        size: 4,
        verifiedIdeal: 0,
        rails: ['top', 'left', 'right', 'bottom'],
        lanterns: [{ id: 'EL1', side: 'left', pos: 0 }],
        blocks: [{ id: 'EB1', r: 1, c: 1, kind: 'pillar', dots: 2, movable: true }],
        runes: [{ r: 1, c: 2, type: 'moon' }, { r: 1, c: 3, type: 'moon' }]
      };

      function markEditorDirty() {
        editorLevel.verifiedIdeal = 0;
        updateEditorVerifyBanner();
      }

      function updateEditorVerifyBanner() {
        const ban = document.getElementById('editorVerifyBanner');
        const txt = document.getElementById('editorVerifyText');
        if (!ban || !txt) return;
        if (editorLevel.verifiedIdeal > 0) {
          ban.classList.add('verified');
          txt.textContent = t('verifyOk', { m: editorLevel.verifiedIdeal });
        } else {
          ban.classList.remove('verified');
          txt.textContent = t('verifyLocked');
        }
      }

      const edCanvas = document.getElementById('editorCanvas');
      const edBox = document.getElementById('editorCanvasBox');
      const edCtx = edCanvas.getContext('2d');
      let edCssSize = 360;
      let edGeom = { N: 4, pad: 60, cell: 60, gridSpan: 240, ox: 60, oy: 60 };

      function buildEditorPalette() {
        const wrap = document.getElementById('editorPalette');
        wrap.innerHTML = '';
        EDITOR_TOOLS.forEach(t => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tool-chip' + (editorTool === t.id ? ' selected' : '');
          btn.textContent = locField(t, 'label');
          btn.addEventListener('click', () => {
            sfxSelect();
            editorTool = t.id;
            buildEditorPalette();
          });
          wrap.appendChild(btn);
        });
      }

      function resizeEditorCanvas() {
        const rect = edBox.getBoundingClientRect();
        if (rect.width < 20) return;
        const size = Math.max(240, Math.floor(Math.min(rect.width, rect.height || rect.width)));
        edCssSize = size;
        const dpr = window.devicePixelRatio || 1;
        edCanvas.width = Math.floor(size * dpr);
        edCanvas.height = Math.floor(size * dpr);
        edCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const N = editorLevel.size;
        const pad = Math.round(edCssSize * 0.168);
        const gridSpan = edCssSize - pad * 2;
        edGeom = { N, pad, cell: gridSpan / N, gridSpan, ox: pad, oy: pad };
      }

      function renderEditorBoard() {
        const N = editorLevel.size;
        const pad = Math.round(edCssSize * 0.168);
        const gridSpan = edCssSize - pad * 2;
        edGeom = { N, pad, cell: gridSpan / N, gridSpan, ox: pad, oy: pad };
        const { ox, oy, cell } = edGeom;
        const wTheme = WORLDS[1];

        const phys = evaluatePhysicsFor(editorLevel, editorLevel.lanterns, editorLevel.blocks);
        edCtx.clearRect(0, 0, edCssSize, edCssSize);

        ['top', 'left', 'right', 'bottom'].forEach(side => {
          for (let i = 0; i < N; i++) {
            const pt = lanternCenter(side, i, edGeom);
            edCtx.fillStyle = '#0c1320';
            edCtx.strokeStyle = 'rgba(242, 193, 90, 0.45)';
            edCtx.lineWidth = 1.6;
            edCtx.beginPath();
            edCtx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
            edCtx.fill();
            edCtx.stroke();
          }
        });

        edCtx.fillStyle = wTheme.courtyardBg;
        edCtx.strokeStyle = wTheme.frameStroke;
        edCtx.lineWidth = 2;
        chamferRectPath(edCtx, ox - 6, oy - 6, gridSpan + 12, gridSpan + 12, 11);
        edCtx.fill();
        edCtx.stroke();

        for (let r = 0; r < N; r++) {
          for (let c = 0; c < N; c++) {
            const tx = ox + c * cell;
            const ty = oy + r * cell;
            const p = phys.effPower[r][c];
            const s = phys.effSources[r][c];
            const stoneS = phys.effStoneSources ? phys.effStoneSources[r][c] : 1;
            edCtx.fillStyle = (p >= 3 && s >= 2 && stoneS >= 1) ? wTheme.tileEclipseTop
              : (p >= 2 ? wTheme.tileShadowTop : (p === 1 ? wTheme.tileHalfTop : (phys.directLight[r][c] ? wTheme.tileLitTop : wTheme.tileAmbientTop)));
            chamferRectPath(edCtx, tx + 2, ty + 2, cell - 4, cell - 4, 5);
            edCtx.fill();
          }
        }

        editorLevel.runes.forEach((rune, idx) => {
          const pt = cellCenter(rune.r, rune.c, edGeom);
          const rad = cell * 0.245;
          const ok = phys.runeStatus[idx];
          if (rune.type === 'moon') drawMoonRune(edCtx, pt.x, pt.y, rad, ok, false);
          else if (rune.type === 'eclipse') drawEclipseRune(edCtx, pt.x, pt.y, rad, ok, false);
          else if (rune.type === 'trigger') drawTriggerRune(edCtx, pt.x, pt.y, rad, ok);
          else if (rune.type === 'sun_amber') drawSunRune(edCtx, pt.x, pt.y, rad, ok, false, 'amber');
          else if (rune.type === 'sun_cyan') drawSunRune(edCtx, pt.x, pt.y, rad, ok, false, 'cyan');
          else drawSunRune(edCtx, pt.x, pt.y, rad, ok, false, 'white');
        });

        drawArchitecturalSunbeams(edCtx, phys.beamSpans, phys.flares, edGeom, wTheme);

        editorLevel.blocks.forEach(blk => {
          const pt = cellCenter(blk.r, blk.c, edGeom);
          draw25DBlock(edCtx, blk, pt.x, pt.y, cell, false, phys, phys.gateOpen ? 1 : 0, animTick * 0.06);
        });

        editorLevel.lanterns.forEach(lan => {
          const pt = lanternCenter(lan.side, lan.pos, edGeom);
          drawOrnateBrazierLantern(edCtx, pt.x, pt.y, lan.side, cell, false, animTick * 0.06);
        });
      }

      edCanvas.addEventListener('pointerdown', (e) => {
        ensureAudio();
        const pt = canvasCoords(e, edCanvas, edCssSize);
        const N = editorLevel.size;

        for (const side of ['top', 'left', 'right', 'bottom']) {
          for (let i = 0; i < N; i++) {
            const slotPt = lanternCenter(side, i, edGeom);
            if (Math.hypot(pt.x - slotPt.x, pt.y - slotPt.y) <= edGeom.cell * 0.38) {
              const existIdx = editorLevel.lanterns.findIndex(l => l.side === side && l.pos === i);
              if (existIdx !== -1) editorLevel.lanterns.splice(existIdx, 1);
              else if (editorTool !== 'erase') {
                editorLevel.lanterns.push({ id: 'EL' + Date.now() + Math.random().toString(16).slice(2, 5), side, pos: i });
              }
              markEditorDirty();
              sfxSelect();
              renderEditorBoard();
              return;
            }
          }
        }

        const cellHit = hitTestGridCell(pt.x, pt.y, edGeom);
        if (!cellHit) return;
        const { r, c } = cellHit;
        const existingAtCell = editorLevel.blocks.find(b => b.r === r && b.c === c);
        if (editorTool === 'rm_rot' && existingAtCell && existingAtCell.kind === 'mirror' && existingAtCell.rotatable) {
          existingAtCell.slash = existingAtCell.slash === '\\' ? '/' : '\\';
          markEditorDirty();
          sfxRotate();
          renderEditorBoard();
          return;
        }
        if (editorTool === 'sp_back' && existingAtCell && existingAtCell.kind === 'splitter') {
          existingAtCell.slash = existingAtCell.slash === '\\' ? '/' : '\\';
          markEditorDirty();
          sfxRotate();
          renderEditorBoard();
          return;
        }

        editorLevel.blocks = editorLevel.blocks.filter(b => !(b.r === r && b.c === c));
        editorLevel.runes = editorLevel.runes.filter(ru => !(ru.r === r && ru.c === c));

        const uid = 'E' + Date.now().toString(36) + Math.floor(Math.random() * 99);
        if (editorTool === 'p1') editorLevel.blocks.push({ id: uid, r, c, kind: 'pillar', dots: 1, movable: true });
        else if (editorTool === 'p2') editorLevel.blocks.push({ id: uid, r, c, kind: 'pillar', dots: 2, movable: true });
        else if (editorTool === 'p3') editorLevel.blocks.push({ id: uid, r, c, kind: 'pillar', dots: 3, movable: true });
        else if (editorTool === 'fp2') editorLevel.blocks.push({ id: uid, r, c, kind: 'pillar', dots: 2, movable: false });
        else if (editorTool === 'g1') editorLevel.blocks.push({ id: uid, r, c, kind: 'glass', dots: 1, movable: true });
        else if (editorTool === 'm_back') editorLevel.blocks.push({ id: uid, r, c, kind: 'mirror', slash: '\\', movable: true });
        else if (editorTool === 'm_fwd') editorLevel.blocks.push({ id: uid, r, c, kind: 'mirror', slash: '/', movable: true });
        else if (editorTool === 'rm_rot') editorLevel.blocks.push({ id: uid, r, c, kind: 'mirror', slash: '/', movable: false, rotatable: true });
        else if (editorTool === 'sp_back') editorLevel.blocks.push({ id: uid, r, c, kind: 'splitter', slash: '\\', movable: true });
        else if (editorTool === 'f_amber') editorLevel.blocks.push({ id: uid, r, c, kind: 'filter', filterColor: 'amber', movable: true });
        else if (editorTool === 'f_cyan') editorLevel.blocks.push({ id: uid, r, c, kind: 'filter', filterColor: 'cyan', movable: true });
        else if (editorTool === 'gate') editorLevel.blocks.push({ id: uid, r, c, kind: 'gate', movable: false });
        else if (['moon', 'eclipse', 'sun', 'sun_amber', 'sun_cyan', 'trigger'].includes(editorTool)) {
          editorLevel.runes.push({ r, c, type: editorTool });
        } else if (editorTool === 'lantern') {
          document.getElementById('editorStatus').textContent = t('editorStatusLantern');
        }

        markEditorDirty();
        sfxSlide();
        renderEditorBoard();
      });

      function setEditorGridSize(newSize) {
        if (editorLevel.size !== newSize) markEditorDirty();
        editorLevel.size = newSize;
        editorLevel.lanterns = editorLevel.lanterns.filter(l => l.pos < newSize);
        editorLevel.blocks = editorLevel.blocks.filter(b => b.r < newSize && b.c < newSize);
        editorLevel.runes = editorLevel.runes.filter(ru => ru.r < newSize && ru.c < newSize);
        document.getElementById('btnSize4').classList.toggle('active-toggle', newSize === 4);
        document.getElementById('btnSize5').classList.toggle('active-toggle', newSize === 5);
        document.getElementById('btnSize6').classList.toggle('active-toggle', newSize === 6);
        resizeEditorCanvas();
        renderEditorBoard();
      }

      // -----------------------------------------------------------------------
      // Wire All UI Controls
      // -----------------------------------------------------------------------
      let dailyPracticeCounter = 0;

      function consumePendingInterstitial(onProceed) {
        if (pendingInterstitialAd && !isFirstTempleAdFree() && !isTestingCustom) {
          pendingInterstitialAd = false;
          showAdExperience({
            mode: 'interstitial',
            kind: 'interstitial',
            onComplete: onProceed
          });
        } else {
          if (isFirstTempleAdFree()) pendingInterstitialAd = false;
          onProceed();
        }
      }

      function copyTextSafe(text) {
        const fallbackCopy = () => {
          try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          } catch (err) {}
        };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(fallbackCopy);
          } else {
            fallbackCopy();
          }
        } catch (e) {
          fallbackCopy();
        }
      }

      document.getElementById('brandHome').addEventListener('click', () => {
        sfxSelect();
        if (activeView === 'game') consumePendingInterstitial(() => switchView('menu'));
        else switchView('menu');
      });
      document.getElementById('brandHome').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          document.getElementById('brandHome').click();
        }
      });
      document.getElementById('btnContinuePlay').addEventListener('click', () => { sfxSelect(); startCampaignLevel(getNextUnsolvedIdx()); });
      document.getElementById('btnOpenWorlds').addEventListener('click', () => { sfxSelect(); switchView('worlds'); });

      document.getElementById('btnDailyMode').addEventListener('click', () => {
        sfxSelect();
        const today = todayString();
        const offset = saveData.lastDailyDate === today ? (++dailyPracticeCounter) : 0;
        startLevelObject(buildDailyLevel(today, offset), false);
      });

      document.getElementById('btnOpenEditor').addEventListener('click', () => {
        sfxSelect();
        buildEditorPalette();
        switchView('editor');
      });

      document.getElementById('btnOpenAchievements').addEventListener('click', () => { sfxSelect(); switchView('achievements'); });

      document.getElementById('btnBackFromWorlds').addEventListener('click', () => { sfxSelect(); switchView('menu'); });
      document.getElementById('btnGameToMenu').addEventListener('click', () => {
        sfxSelect();
        consumePendingInterstitial(() => switchView('menu'));
      });
      document.getElementById('btnGameToMap').addEventListener('click', () => {
        sfxSelect();
        consumePendingInterstitial(() => switchView('worlds'));
      });
      document.getElementById('btnBackToEditor').addEventListener('click', () => { sfxSelect(); switchView('editor'); });
      document.getElementById('btnBackFromEditor').addEventListener('click', () => { sfxSelect(); switchView('menu'); });
      document.getElementById('btnBackFromAch').addEventListener('click', () => { sfxSelect(); switchView('menu'); });

      document.getElementById('btnSize4').addEventListener('click', () => { sfxSelect(); setEditorGridSize(4); });
      document.getElementById('btnSize5').addEventListener('click', () => { sfxSelect(); setEditorGridSize(5); });
      document.getElementById('btnSize6').addEventListener('click', () => { sfxSelect(); setEditorGridSize(6); });

      document.getElementById('btnEditorClear').addEventListener('click', () => {
        sfxSelect();
        editorLevel.lanterns = [];
        editorLevel.blocks = [];
        editorLevel.runes = [];
        markEditorDirty();
        renderEditorBoard();
      });

      document.getElementById('btnEditorPlay').addEventListener('click', () => {
        const targetRunes = editorLevel.runes.filter(r => r.type !== 'trigger');
        if (editorLevel.lanterns.length === 0 || targetRunes.length === 0) {
          document.getElementById('editorStatus').textContent = t('editorNeedTarget');
          document.getElementById('editorStatus').className = 'feedback-bar warn';
          return;
        }
        const preCheck = evaluatePhysicsFor(editorLevel, editorLevel.lanterns, editorLevel.blocks);
        if (preCheck.allSolved) {
          document.getElementById('editorStatus').textContent = t('editorAlreadySolved');
          document.getElementById('editorStatus').className = 'feedback-bar warn';
          return;
        }
        document.getElementById('editorStatus').className = 'feedback-bar';
        const activeSides = Array.from(new Set(editorLevel.lanterns.map(l => l.side)));
        const customLvl = {
          id: 'custom',
          world: 2,
          title: t('customLvlTitle'),
          titleEn: UI_STRINGS.en.customLvlTitle,
          size: editorLevel.size,
          idealMoves: editorLevel.verifiedIdeal || 0,
          lesson: t('customLvlLesson'),
          lessonEn: UI_STRINGS.en.customLvlLesson,
          winNote: t('customLvlWin'),
          winNoteEn: UI_STRINGS.en.customLvlWin,
          rails: activeSides,
          lanterns: editorLevel.lanterns.map((l, idx) => ({ id: 'CL' + idx, side: l.side, pos: l.pos })),
          blocks: editorLevel.blocks.map((b, idx) => ({ ...b, id: 'CB' + idx })),
          runes: editorLevel.runes.map(r => ({ ...r })),
          hints: []
        };
        sfxSelect();
        startLevelObject(customLvl, true);
      });

      function encodeUtf8Base64(str) {
        const bytes = new TextEncoder().encode(str);
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin);
      }

      function decodeUtf8Base64(b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      }

      function sanitizeImportedLevel(rawObj) {
        if (!rawObj || typeof rawObj !== 'object') return null;
        const size = (rawObj.size === 4 || rawObj.size === 5 || rawObj.size === 6) ? rawObj.size : null;
        if (!size || !Array.isArray(rawObj.lanterns)) return null;

        const validSides = ['top', 'left', 'right', 'bottom'];
        const usedLanterns = new Set();
        const lanterns = [];
        for (const l of rawObj.lanterns.slice(0, size * 4)) {
          if (!l || !validSides.includes(l.side)) continue;
          const pos = Number.isInteger(l.pos) ? l.pos : -1;
          if (pos < 0 || pos >= size) continue;
          const key = l.side + ':' + pos;
          if (usedLanterns.has(key)) continue;
          usedLanterns.add(key);
          lanterns.push({ id: 'IL' + lanterns.length, side: l.side, pos });
        }

        const occupiedCells = new Set();
        const runes = [];
        const validRunes = ['moon', 'eclipse', 'sun', 'sun_amber', 'sun_cyan', 'trigger'];
        if (Array.isArray(rawObj.runes)) {
          for (const ru of rawObj.runes.slice(0, size * size)) {
            if (!ru || !validRunes.includes(ru.type)) continue;
            const r = Number.isInteger(ru.r) ? ru.r : -1;
            const c = Number.isInteger(ru.c) ? ru.c : -1;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const ck = r + ',' + c;
            if (occupiedCells.has(ck)) continue;
            occupiedCells.add(ck);
            runes.push({ r, c, type: ru.type });
          }
        }

        const blocks = [];
        const validKinds = ['pillar', 'glass', 'mirror', 'splitter', 'filter', 'gate'];
        if (Array.isArray(rawObj.blocks)) {
          for (const b of rawObj.blocks.slice(0, size * size)) {
            if (!b || !validKinds.includes(b.kind)) continue;
            const r = Number.isInteger(b.r) ? b.r : -1;
            const c = Number.isInteger(b.c) ? b.c : -1;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const ck = r + ',' + c;
            if (occupiedCells.has(ck)) continue;
            occupiedCells.add(ck);
            const clean = {
              id: 'IB' + blocks.length,
              r,
              c,
              kind: b.kind,
              movable: b.kind === 'gate' ? false : !!b.movable
            };
            if (b.kind === 'pillar' || b.kind === 'glass') {
              clean.dots = (b.dots === 1 || b.dots === 2 || b.dots === 3) ? b.dots : 1;
            } else if (b.kind === 'mirror' || b.kind === 'splitter') {
              clean.slash = b.slash === '/' ? '/' : '\\';
              if (b.kind === 'mirror' && b.rotatable) {
                clean.rotatable = true;
                clean.movable = false;
              }
            } else if (b.kind === 'filter') {
              clean.filterColor = b.filterColor === 'cyan' ? 'cyan' : 'amber';
            }
            blocks.push(clean);
          }
        }

        const verifiedIdeal = (Number.isInteger(rawObj.verifiedIdeal) && rawObj.verifiedIdeal > 0 && rawObj.verifiedIdeal <= 99)
          ? rawObj.verifiedIdeal
          : 0;

        return {
          size,
          verifiedIdeal,
          rails: ['top', 'left', 'right', 'bottom'],
          lanterns,
          blocks,
          runes
        };
      }

      document.getElementById('btnEditorShare').addEventListener('click', () => {
        sfxSelect();
        const box = document.getElementById('shareCodeBox');
        const copyBtn = document.getElementById('btnCopyCode');
        if (editorLevel.verifiedIdeal > 0) {
          box.value = encodeUtf8Base64(JSON.stringify(editorLevel));
          copyBtn.disabled = false;
        } else {
          box.value = '';
          box.placeholder = t('shareUnverifiedNotice');
          copyBtn.disabled = true;
        }
        shareModal.classList.add('open');
      });

      document.getElementById('btnCopyCode').addEventListener('click', () => {
        const box = document.getElementById('shareCodeBox');
        if (!box.value) return;
        box.select();
        copyTextSafe(box.value);
        showToast(t('toastCopied'));
      });

      document.getElementById('btnImportCode').addEventListener('click', () => {
        try {
          const raw = document.getElementById('shareCodeBox').value.trim();
          const parsed = JSON.parse(decodeUtf8Base64(raw));
          const safeLvl = sanitizeImportedLevel(parsed);
          if (safeLvl) {
            editorLevel = safeLvl;
            updateEditorVerifyBanner();
            setEditorGridSize(safeLvl.size);
            shareModal.classList.remove('open');
            showToast(t('toastImported'));
          } else {
            showToast(t('toastInvalidCode'));
          }
        } catch (e) {
          showToast(t('toastUnreadableCode'));
        }
      });

      document.getElementById('btnCloseShare').addEventListener('click', () => shareModal.classList.remove('open'));

      btnUndo.addEventListener('click', () => {
        if (state.history.length === 0) return;
        const prev = state.history.pop();
        state.lanterns = prev.lanterns;
        state.blocks = prev.blocks;
        state.moves = Math.max(0, state.moves - 1);
        state.won = false;
        state.winAnim = 0;
        state.activeHint = null;
        state.selectedId = null;
        closeModals();
        sfxSlide();
        updateHUD(true);
        setFeedback(t('fbUndone'), '');
      });

      btnReset.addEventListener('click', () => {
        sfxSelect();
        startLevelObject(activeLevel, isTestingCustom);
      });

      // -----------------------------------------------------------------------
      // Google Play Compliant Ad Engine (AdMob Bridge + Built-in Countdown Modal)
      // - World 1 (Temple 1): ZERO ADS EVER (neither interstitials nor hint ads!)
      // - Worlds 2-5: Interstitial once every 5 completed levels on Next Level click
      // - Hints (outside World 1) & Cosmetic Packs: Optional Rewarded Ads
      // -----------------------------------------------------------------------
      let adCountdownTimer = null;
      let activeAdCallbacks = null;

      function showAdExperience(opts) {
        // opts: { mode: 'interstitial' | 'rewarded', kind: 'interstitial' | 'hint' | 'cosmetic', onComplete, onCancel }
        const isRewarded = opts.mode === 'rewarded';

        // 1. Check Native Capacitor AdMob Bridge first (when integrated in Android Studio)
        const nativeAds = window.UmbraAds;
        if (nativeAds) {
          if (!isRewarded && typeof nativeAds.showInterstitial === 'function') {
            adOverlayActive = true;
            stopZenMusic();
            Promise.resolve(nativeAds.showInterstitial())
              .finally(() => {
                adOverlayActive = false;
                if (musicEnabled && !appInBackground) startZenMusic();
                if (opts.onComplete) opts.onComplete();
              });
            return;
          }
          if (isRewarded && typeof nativeAds.showRewarded === 'function') {
            adOverlayActive = true;
            stopZenMusic();
            Promise.resolve(nativeAds.showRewarded(opts.kind || 'reward'))
              .then(rewarded => {
                adOverlayActive = false;
                if (musicEnabled && !appInBackground) startZenMusic();
                if (rewarded && opts.onComplete) opts.onComplete();
                else if (!rewarded && opts.onCancel) opts.onCancel();
              })
              .catch(() => {
                adOverlayActive = false;
                if (musicEnabled && !appInBackground) startZenMusic();
                if (opts.onCancel) opts.onCancel();
              });
            return;
          }
        }

        // 2. Built-in Self-Contained Ad Showcase Modal (5-second compliant timer, mutes game audio!)
        if (adCountdownTimer) clearInterval(adCountdownTimer);
        adOverlayActive = true;
        stopZenMusic();

        const durationSec = 5;
        let remaining = durationSec;

        const elBadge = document.getElementById('adTypeBadge');
        const elTitle = document.getElementById('adModalTitle');
        const elDesc = document.getElementById('adModalDesc');
        const elFill = document.getElementById('adProgressFill');
        const elCnt = document.getElementById('adCountdownLabel');
        const btnCancel = document.getElementById('btnCancelAd');
        const btnFinish = document.getElementById('btnFinishAd');

        elBadge.textContent = isRewarded ? t('adBadgeRewarded') : t('adBadgeInterstitial');
        if (opts.kind === 'hint') {
          elTitle.textContent = t('adTitleHint');
          elDesc.textContent = t('adDescHint');
        } else if (opts.kind === 'cosmetic') {
          elTitle.textContent = t('adTitleCosmetic');
          elDesc.textContent = t('adDescCosmetic');
        } else {
          elTitle.textContent = t('adTitleInterstitial');
          elDesc.textContent = t('adDescInterstitial');
        }

        btnCancel.style.display = isRewarded ? 'inline-flex' : 'none';
        btnCancel.textContent = t('adCancelBtn');
        btnFinish.disabled = true;
        btnFinish.textContent = t('adWaitFmt', { s: remaining });
        elFill.style.width = '0%';
        elCnt.textContent = remaining + ' s';

        activeAdCallbacks = opts;
        adModal.classList.add('open');

        adCountdownTimer = setInterval(() => {
          remaining--;
          const pct = Math.min(100, Math.round(((durationSec - remaining) / durationSec) * 100));
          elFill.style.width = pct + '%';
          if (remaining > 0) {
            elCnt.textContent = remaining + ' s';
            btnFinish.textContent = t('adWaitFmt', { s: remaining });
          } else {
            clearInterval(adCountdownTimer);
            adCountdownTimer = null;
            elCnt.textContent = '✓';
            btnFinish.disabled = false;
            btnFinish.textContent = isRewarded ? t('adClaimReward') : t('adSkipContinue');
          }
        }, 1000);
      }

      function closeAdOverlay(completed) {
        if (adCountdownTimer) {
          clearInterval(adCountdownTimer);
          adCountdownTimer = null;
        }
        adModal.classList.remove('open');
        adOverlayActive = false;
        if (musicEnabled && !appInBackground) startZenMusic();
        const cb = activeAdCallbacks;
        activeAdCallbacks = null;
        if (cb) {
          if (completed && cb.onComplete) cb.onComplete();
          else if (!completed && cb.onCancel) cb.onCancel();
        }
      }

      document.getElementById('btnFinishAd').addEventListener('click', () => {
        if (document.getElementById('btnFinishAd').disabled) return;
        closeAdOverlay(true);
      });

      document.getElementById('btnCancelAd').addEventListener('click', () => {
        closeAdOverlay(false);
      });

      function revealNextHintNow() {
        const lvl = activeLevel;
        if (state.won || !lvl.hints || lvl.hints.length === 0) return;
        sfxHint();
        triggerHaptic(12);
        let chosen = null;
        for (const h of lvl.hints) {
          const lantern = state.lanterns.find(l => l.id === h.pieceId);
          if (lantern && lantern.pos !== h.targetPos) { chosen = h; break; }
          const blk = state.blocks.find(b => b.id === h.pieceId);
          if (blk) {
            if (h.targetSlash && blk.slash !== h.targetSlash) { chosen = h; break; }
            if (h.targetR !== undefined && (blk.r !== h.targetR || blk.c !== h.targetC)) { chosen = h; break; }
          }
        }
        if (!chosen) chosen = lvl.hints[0];
        if (chosen) {
          state.activeHint = chosen;
          state.selectedId = chosen.pieceId;
          setFeedback(t('hintPrefix') + locField(chosen, 'text'), 'hint');
        }
      }

      btnHint.addEventListener('click', () => {
        const lvl = activeLevel;
        if (state.won || !lvl.hints || lvl.hints.length === 0) return;
        // If hint is already shown on screen, re-focus it without re-charging an ad
        if (state.activeHint) {
          revealNextHintNow();
          return;
        }
        // World 1 (First Temple) & Studio Playtest are 100% AD-FREE!
        if (isFirstTempleAdFree() || isTestingCustom) {
          revealNextHintNow();
          return;
        }
        // Worlds 2-5 and Daily Eclipse use a Rewarded Ad to unlock the hint!
        showAdExperience({
          mode: 'rewarded',
          kind: 'hint',
          onComplete: () => {
            revealNextHintNow();
          }
        });
      });

      function renderCosmeticsModal() {
        const list = document.getElementById('cosmeticsList');
        if (!list) return;
        list.innerHTML = '';
        COSMETIC_PACKS.forEach(pack => {
          const unlocked = !!saveData.unlockedCosmetics[pack.id] || pack.adsNeeded === 0;
          const equipped = saveData.equippedCosmetic === pack.id;
          const prog = saveData.cosmeticAdProgress[pack.id] || 0;

          const row = document.createElement('div');
          row.className = 'cosmetic-card' + (equipped ? ' equipped' : '');

          const sw = document.createElement('div');
          sw.className = 'cosmetic-preview';
          sw.style.background = pack.swatch;
          row.appendChild(sw);

          const info = document.createElement('div');
          info.className = 'cosmetic-info';
          info.innerHTML = '<div class="cosmetic-name">' + locField(pack, 'name') + '</div>' +
            '<div class="cosmetic-desc">' + locField(pack, 'desc') + '</div>';
          row.appendChild(info);

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'icon-btn' + (equipped ? ' active-toggle' : '');
          if (unlocked) {
            btn.textContent = equipped ? t('cosmeticEquipped') : t('cosmeticUse');
            btn.addEventListener('click', () => {
              sfxSelect();
              saveData.equippedCosmetic = pack.id;
              persistSaveData();
              renderCosmeticsModal();
            });
          } else {
            btn.textContent = pack.adsNeeded === 1
              ? t('cosmeticWatch1')
              : t('cosmeticWatchN', { p: prog, n: pack.adsNeeded });
            btn.addEventListener('click', () => {
              sfxSelect();
              showAdExperience({
                mode: 'rewarded',
                kind: 'cosmetic',
                onComplete: () => {
                  const nextP = (saveData.cosmeticAdProgress[pack.id] || 0) + 1;
                  saveData.cosmeticAdProgress[pack.id] = nextP;
                  if (nextP >= pack.adsNeeded) {
                    saveData.unlockedCosmetics[pack.id] = true;
                    saveData.equippedCosmetic = pack.id;
                    sfxWin();
                    triggerHaptic([16, 30, 22]);
                    showToast(t('cosmeticUnlockedToast'));
                  } else {
                    sfxRuneChime();
                    showToast(t('cosmeticProgressToast', { p: nextP, n: pack.adsNeeded }));
                  }
                  persistSaveData();
                  renderCosmeticsModal();
                }
              });
            });
          }
          row.appendChild(btn);
          list.appendChild(row);
        });
      }

      function syncAudioButtons() {
        elSoundIcon.textContent = soundEnabled ? '🔊' : '🔇';
        btnSound.classList.toggle('active-toggle', soundEnabled);
        document.getElementById('btnToggleSfxModal').textContent = soundEnabled ? t('onText') : t('offText');
        document.getElementById('btnToggleSfxModal').classList.toggle('active-toggle', soundEnabled);

        const btnMusic = document.getElementById('btnMusic');
        btnMusic.classList.toggle('active-toggle', musicEnabled);
        document.getElementById('btnToggleMusicModal').textContent = musicEnabled ? t('onText') : t('offText');
        document.getElementById('btnToggleMusicModal').classList.toggle('active-toggle', musicEnabled);

        const btnPart = document.getElementById('btnToggleParticles');
        btnPart.textContent = highParticles ? t('highText') : t('offText');
        btnPart.classList.toggle('active-toggle', highParticles);

        const btnHap = document.getElementById('btnToggleHaptics');
        btnHap.textContent = hapticsEnabled ? t('onText') : t('offText');
        btnHap.classList.toggle('active-toggle', hapticsEnabled);

        const btnCon = document.getElementById('btnToggleContrast');
        btnCon.textContent = highContrastMode ? t('onText') : t('offText');
        btnCon.classList.toggle('active-toggle', highContrastMode);

        document.getElementById('langBadgeText').textContent = t('langBadge');
        document.getElementById('btnToggleLangModal').textContent = t('langFull');
      }

      function applyLanguage() {
        document.documentElement.lang = currentLang;
        document.title = t('docTitle');
        document.getElementById('brandTitleText').textContent = t('brandTitle');
        document.getElementById('topSubTitle').textContent = t('topSub');
        document.getElementById('btnRulesLabel').textContent = t('rulesBtn');
        document.getElementById('heroCrownSub').textContent = t('heroCrown');
        document.getElementById('heroTagline').textContent = t('heroTagline');
        document.getElementById('heroPlayTitle').textContent = t('playCta');
        document.getElementById('cardWorldsTitle').textContent = t('cardWorldsTitle');
        document.getElementById('cardWorldsDesc').textContent = t('cardWorldsDesc');
        document.getElementById('cardDailyTitle').textContent = t('cardDailyTitle');
        document.getElementById('cardEditorTitle').textContent = t('cardEditorTitle');
        document.getElementById('cardEditorDesc').textContent = t('cardEditorDesc');
        document.getElementById('cardAchTitle').textContent = t('cardAchTitle');
        document.getElementById('cardCosmeticsTitle').textContent = t('cardCosmeticsTitle');
        document.getElementById('cardCosmeticsDesc').textContent = t('cardCosmeticsDesc');
        document.getElementById('legalVersionText').textContent = t('legalVer');
        document.getElementById('btnMenuPrivacy').textContent = t('privacyLink');

        document.getElementById('btnBackFromWorlds').textContent = t('backMain');
        document.getElementById('worldsHeaderTitle').textContent = t('worldsHeader');
        document.getElementById('btnGameToMenu').textContent = t('backShort');
        document.getElementById('btnGameToMap').textContent = t('mapShort');
        document.getElementById('btnBackToEditor').textContent = t('backEditor');
        btnUndo.textContent = t('undoBtn');
        btnReset.textContent = t('resetBtn');
        btnHint.textContent = (isFirstTempleAdFree() || isTestingCustom) ? t('hintFreeBtn') : t('hintAdBtn');

        document.getElementById('legMovable').textContent = t('legMovable');
        document.getElementById('legFixed').textContent = t('legFixed');
        document.getElementById('legRotary').textContent = t('legRotary');
        document.getElementById('legGlass').textContent = t('legGlass');
        document.getElementById('legSplitter').textContent = t('legSplitter');
        document.getElementById('legFilter').textContent = t('legFilter');
        document.getElementById('legMoon').textContent = t('legMoon');
        document.getElementById('legEclipse').textContent = t('legEclipse');
        document.getElementById('legSun').textContent = t('legSun');

        document.getElementById('btnBackFromEditor').textContent = t('backMain');
        document.getElementById('editorHeaderTitle').textContent = t('editorHeader');
        document.getElementById('editorIntroText').innerHTML = t('editorIntro');
        document.getElementById('editorStatus').textContent = t('editorStatusDefault');
        document.getElementById('btnEditorClear').textContent = t('editorClearBtn');
        document.getElementById('btnEditorShare').textContent = t('editorShareBtn');
        document.getElementById('btnEditorPlay').textContent = t('editorPlayBtn');

        document.getElementById('btnBackFromAch').textContent = t('backMain');
        document.getElementById('achHeaderTitle').textContent = t('achHeader');

        document.getElementById('rulesTitle').textContent = t('rulesTitle');
        document.getElementById('btnCloseRules').textContent = t('rulesClose');
        document.getElementById('rulesListContainer').innerHTML = t('rulesItems')
          .map(item => '<div class="rule-item">' + item + '</div>').join('');

        document.getElementById('settingsTitle').textContent = t('settingsTitle');
        document.getElementById('lblSettingLang').textContent = t('lblLang');
        document.getElementById('lblSettingSfx').textContent = t('lblSfx');
        document.getElementById('lblSettingMusic').textContent = t('lblMusic');
        document.getElementById('lblSettingParticles').textContent = t('lblParticles');
        document.getElementById('lblSettingHaptics').textContent = t('lblHaptics');
        document.getElementById('lblSettingContrast').textContent = t('lblContrast');
        document.getElementById('lblSettingBackup').textContent = t('lblBackup');
        document.getElementById('btnOpenBackup').textContent = t('btnBackupOpen');
        document.getElementById('lblSettingPrivacy').textContent = t('lblPrivacy');
        document.getElementById('lblSettingReset').textContent = t('lblReset');
        document.getElementById('btnOpenPrivacy').textContent = t('viewPrivacyBtn');
        if (!confirmResetTap) {
          document.getElementById('btnResetProgress').textContent = t('resetBtnText');
        }
        document.getElementById('btnCloseSettings').textContent = t('closeText');

        document.getElementById('privacyTitle').textContent = t('privacyTitle');
        document.getElementById('privacyListContainer').innerHTML = t('privacyItems')
          .map(item => '<div class="rule-item">' + item + '</div>').join('');
        document.getElementById('btnClosePrivacy').textContent = t('okText');

        document.getElementById('shareTitle').textContent = t('shareTitle');
        document.getElementById('shareBodyText').textContent = t('shareBody');
        document.getElementById('btnCopyCode').textContent = t('copyBtn');
        document.getElementById('btnImportCode').textContent = t('importBtn');
        document.getElementById('btnCloseShare').textContent = t('closeText');

        document.getElementById('winCrownSub').textContent = t('winCrown');
        btnInspect.textContent = t('btnInspect');
        document.getElementById('btnShareVictory').textContent = t('btnShareResult');

        document.getElementById('cosmeticsTitle').textContent = t('cosmeticsTitle');
        document.getElementById('cosmeticsSubText').textContent = t('cosmeticsSub');
        document.getElementById('btnCloseCosmetics').textContent = t('closeText');

        document.getElementById('backupTitle').textContent = t('backupTitle');
        document.getElementById('backupBodyText').textContent = t('backupBody');
        document.getElementById('btnCopyBackup').textContent = t('btnCopyBackup');
        document.getElementById('btnRestoreBackup').textContent = t('btnRestoreBackup');
        document.getElementById('btnCloseBackup').textContent = t('closeText');

        syncAudioButtons();
        refreshMenuStats();
        buildEditorPalette();
        updateEditorVerifyBanner();
        renderCosmeticsModal();
        if (activeView === 'worlds') renderWorldsMap();
        if (activeView === 'achievements') renderAchievementsView();
        if (activeView === 'game') {
          renderLevelStrip();
          updateHUD(true);
          if (state.activeHint) {
            setFeedback(t('hintPrefix') + locField(state.activeHint, 'text'), 'hint');
          } else if (state.won) {
            setFeedback(t('fbWin'), 'win');
          } else if (latestPhysics) {
            if (latestPhysics.gateParadox) setFeedback(t('fbParadox'), 'warn');
            else if (latestPhysics.washedMoonCount > 0) setFeedback(t('fbWashed'), 'warn');
            else if (latestPhysics.shadowedSunCount > 0) setFeedback(t('fbShadowSun'), 'warn');
            else if (latestPhysics.wrongColorSunCount > 0) setFeedback(t('fbWrongColorSun'), 'warn');
            else if (latestPhysics.needWhiteSynthesisCount > 0) setFeedback(t('fbNeedWhiteSun'), 'warn');
            else if (latestPhysics.glassOnlyEclipseCount > 0) setFeedback(t('fbGlassEclipse'), 'warn');
            else if (latestPhysics.halfOnlyMoonCount > 0) setFeedback(t('fbHalfMoon'), '');
            else setFeedback(t('fbDefault'), '');
          } else {
            setFeedback(t('fbDefault'), '');
          }
        }
      }

      function toggleLanguage() {
        currentLang = currentLang === 'tr' ? 'en' : 'tr';
        sfxSelect();
        applyLanguage();
        persistSaveData();
        showToast(t('toastLangChanged'));
      }

      document.getElementById('btnLang').addEventListener('click', toggleLanguage);
      document.getElementById('btnToggleLangModal').addEventListener('click', toggleLanguage);

      btnSound.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        syncAudioButtons();
        persistSaveData();
        if (soundEnabled) sfxSelect();
      });

      document.getElementById('btnToggleSfxModal').addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        syncAudioButtons();
        persistSaveData();
        if (soundEnabled) sfxSelect();
      });

      function toggleMusic() {
        musicEnabled = !musicEnabled;
        syncAudioButtons();
        persistSaveData();
        if (musicEnabled) startZenMusic();
        else stopZenMusic();
      }

      document.getElementById('btnMusic').addEventListener('click', toggleMusic);
      document.getElementById('btnToggleMusicModal').addEventListener('click', toggleMusic);

      document.getElementById('btnToggleParticles').addEventListener('click', () => {
        highParticles = !highParticles;
        syncAudioButtons();
        persistSaveData();
      });

      document.getElementById('btnToggleHaptics').addEventListener('click', () => {
        hapticsEnabled = !hapticsEnabled;
        syncAudioButtons();
        persistSaveData();
        if (hapticsEnabled) triggerHaptic(15);
      });

      document.getElementById('btnToggleContrast').addEventListener('click', () => {
        highContrastMode = !highContrastMode;
        sfxSelect();
        syncAudioButtons();
        persistSaveData();
      });

      let confirmResetTap = false;
      document.getElementById('btnResetProgress').addEventListener('click', (e) => {
        if (!confirmResetTap) {
          confirmResetTap = true;
          e.currentTarget.textContent = t('resetConfirmText');
          setTimeout(() => {
            confirmResetTap = false;
            e.currentTarget.textContent = t('resetBtnText');
          }, 3000);
          return;
        }
        confirmResetTap = false;
        e.currentTarget.textContent = t('resetBtnText');
        saveData.solved = {};
        saveData.totalMoves = 0;
        saveData.dailyWins = 0;
        saveData.lastDailyDate = '';
        saveData.dailyHistory = {};
        saveData.customSolved = 0;
        saveData.adPostW1Counter = 0;
        saveData.equippedCosmetic = 'classic';
        saveData.unlockedCosmetics = { classic: true };
        saveData.cosmeticAdProgress = {};
        try {
          localStorage.removeItem('umbra_full_save_v1');
          localStorage.removeItem('umbra_proto_progress');
        } catch (err) {}
        refreshMenuStats();
        showToast(t('toastWiped'));
      });

      btnRules.addEventListener('click', () => { sfxSelect(); rulesModal.classList.add('open'); });
      btnCloseRules.addEventListener('click', () => { sfxSelect(); rulesModal.classList.remove('open'); });
      document.getElementById('btnSettings').addEventListener('click', () => { sfxSelect(); settingsModal.classList.add('open'); });
      document.getElementById('btnCloseSettings').addEventListener('click', () => { sfxSelect(); settingsModal.classList.remove('open'); });

      document.getElementById('btnOpenPrivacy').addEventListener('click', () => {
        sfxSelect();
        settingsModal.classList.remove('open');
        privacyModal.classList.add('open');
      });
      document.getElementById('btnMenuPrivacy').addEventListener('click', () => {
        sfxSelect();
        privacyModal.classList.add('open');
      });
      document.getElementById('btnClosePrivacy').addEventListener('click', () => {
        sfxSelect();
        privacyModal.classList.remove('open');
      });

      function openCosmetics() {
        sfxSelect();
        renderCosmeticsModal();
        cosmeticsModal.classList.add('open');
      }
      document.getElementById('btnOpenCosmetics').addEventListener('click', openCosmetics);
      document.getElementById('btnTopCosmetics').addEventListener('click', openCosmetics);
      document.getElementById('btnCloseCosmetics').addEventListener('click', () => {
        sfxSelect();
        cosmeticsModal.classList.remove('open');
      });

      document.getElementById('btnOpenBackup').addEventListener('click', () => {
        sfxSelect();
        settingsModal.classList.remove('open');
        document.getElementById('backupCodeBox').value = encodeUtf8Base64(JSON.stringify(saveData));
        backupModal.classList.add('open');
      });
      document.getElementById('btnCloseBackup').addEventListener('click', () => {
        sfxSelect();
        backupModal.classList.remove('open');
      });
      document.getElementById('btnCopyBackup').addEventListener('click', () => {
        const box = document.getElementById('backupCodeBox');
        box.select();
        copyTextSafe(box.value);
        showToast(t('toastBackupCopied'));
      });
      document.getElementById('btnRestoreBackup').addEventListener('click', () => {
        try {
          const raw = document.getElementById('backupCodeBox').value.trim();
          const parsed = JSON.parse(decodeUtf8Base64(raw));
          if (parsed && typeof parsed === 'object' && parsed.solved && typeof parsed.solved === 'object') {
            saveData.solved = {};
            Object.keys(parsed.solved).forEach(k => {
              const id = parseInt(k, 10);
              const v = parsed.solved[k];
              if (id >= 1 && id <= LEVELS.length && (v === 1 || v === 2 || v === 3)) {
                saveData.solved[id] = v;
              }
            });
            if (typeof parsed.totalMoves === 'number' && parsed.totalMoves >= 0) saveData.totalMoves = Math.floor(parsed.totalMoves);
            if (typeof parsed.dailyWins === 'number' && parsed.dailyWins >= 0) saveData.dailyWins = Math.floor(parsed.dailyWins);
            if (typeof parsed.lastDailyDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastDailyDate)) {
              saveData.lastDailyDate = parsed.lastDailyDate;
            }
            if (parsed.dailyHistory && typeof parsed.dailyHistory === 'object') {
              const cleanHist = {};
              Object.keys(parsed.dailyHistory).forEach(dk => {
                const dv = parsed.dailyHistory[dk];
                if (/^\d{4}-\d{2}-\d{2}$/.test(dk) && (dv === 1 || dv === 2 || dv === 3)) {
                  cleanHist[dk] = dv;
                }
              });
              saveData.dailyHistory = cleanHist;
            }
            if (typeof parsed.customSolved === 'number' && parsed.customSolved >= 0) saveData.customSolved = Math.floor(parsed.customSolved);
            if (typeof parsed.adPostW1Counter === 'number' && parsed.adPostW1Counter >= 0) saveData.adPostW1Counter = Math.floor(parsed.adPostW1Counter);
            if (parsed.unlockedCosmetics && typeof parsed.unlockedCosmetics === 'object') {
              const cleanUnlocks = { classic: true };
              COSMETIC_PACKS.forEach(cp => {
                if (parsed.unlockedCosmetics[cp.id]) cleanUnlocks[cp.id] = true;
              });
              saveData.unlockedCosmetics = cleanUnlocks;
            }
            if (parsed.cosmeticAdProgress && typeof parsed.cosmeticAdProgress === 'object') {
              const cleanProg = {};
              COSMETIC_PACKS.forEach(cp => {
                const pv = parsed.cosmeticAdProgress[cp.id];
                if (typeof pv === 'number' && pv >= 0) cleanProg[cp.id] = Math.floor(pv);
              });
              saveData.cosmeticAdProgress = cleanProg;
            }
            if (typeof parsed.equippedCosmetic === 'string' && COSMETIC_PACKS.some(c => c.id === parsed.equippedCosmetic) && saveData.unlockedCosmetics[parsed.equippedCosmetic]) {
              saveData.equippedCosmetic = parsed.equippedCosmetic;
            } else {
              saveData.equippedCosmetic = 'classic';
            }
            persistSaveData();
            refreshMenuStats();
            renderCosmeticsModal();
            if (activeView === 'worlds') renderWorldsMap();
            if (activeView === 'achievements') renderAchievementsView();
            if (activeView === 'game') { renderLevelStrip(); renderDailyCalendarStrip(); }
            backupModal.classList.remove('open');
            showToast(t('toastBackupRestored'));
          } else {
            showToast(t('toastBackupInvalid'));
          }
        } catch (e) {
          showToast(t('toastBackupInvalid'));
        }
      });

      document.getElementById('btnShareVictory').addEventListener('click', () => {
        sfxSelect();
        const text = lastVictoryShareText || 'UMBRA: Gölge Terzisi';
        copyTextSafe(text);
        showToast(t('toastResultCopied'));
      });

      [rulesModal, settingsModal, privacyModal, shareModal, cosmeticsModal, backupModal].forEach(m => {
        m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
      });

      btnInspect.addEventListener('click', () => { sfxSelect(); winModal.classList.remove('open'); });

      btnNextLevel.addEventListener('click', () => {
        sfxSelect();
        winModal.classList.remove('open');
        const proceedNext = () => {
          if (isTestingCustom) {
            switchView('editor');
          } else if (activeLevel.isDaily) {
            dailyPracticeCounter++;
            startLevelObject(buildDailyLevel(todayString(), dailyPracticeCounter), false);
          } else if (currentCampaignIdx < LEVELS.length - 1) {
            startCampaignLevel(currentCampaignIdx + 1);
          } else {
            switchView('worlds');
          }
        };

        consumePendingInterstitial(proceedNext);
      });

      window.addEventListener('keydown', (e) => {
        if (adModal.classList.contains('open')) return;
        if (e.key === 'Escape') { closeModals(); return; }
        if (activeView !== 'game') return;
        if (anyModalOpen()) return;

        if (e.key === 'z' || e.key === 'Z') { btnUndo.click(); return; }
        if (e.key === 'r' || e.key === 'R') { btnReset.click(); return; }
        if (e.key === 'h' || e.key === 'H') { btnHint.click(); return; }

        const selectable = [
          ...state.lanterns.map(l => l.id),
          ...state.blocks.filter(b => b.movable || b.rotatable).map(b => b.id)
        ];
        if (e.key === 'Tab' && selectable.length > 0) {
          e.preventDefault();
          const curIdx = selectable.indexOf(state.selectedId);
          state.selectedId = selectable[(curIdx + 1) % selectable.length];
          sfxSelect();
          return;
        }
        if (!state.selectedId || state.won) return;

        if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') {
          const rotBlk = state.blocks.find(b => b.id === state.selectedId && b.kind === 'mirror' && b.rotatable);
          if (rotBlk) {
            e.preventDefault();
            const snap = clonePieces(state.lanterns, state.blocks);
            rotBlk.slash = rotBlk.slash === '\\' ? '/' : '\\';
            rotBlk.rotFlash = 1.0;
            const rpt = cellCenter(rotBlk.r, rotBlk.c);
            spawnShockwave(rpt.x, rpt.y, '#ffd97d', boardGeom.cell * 0.68);
            pushHistory(snap);
            sfxRotate();
            setFeedback(t('fbRotated'), '');
            checkVictoryAfterMove();
            return;
          }
        }

        let dr = 0, dc = 0;
        if (e.key === 'ArrowUp' || e.key === 'w') dr = -1;
        else if (e.key === 'ArrowDown' || e.key === 's') dr = 1;
        else if (e.key === 'ArrowLeft' || e.key === 'a') dc = -1;
        else if (e.key === 'ArrowRight' || e.key === 'd') dc = 1;
        else return;

        e.preventDefault();
        const selL = state.lanterns.find(l => l.id === state.selectedId);
        if (selL) {
          const delta = (selL.side === 'left' || selL.side === 'right') ? dr : dc;
          if (delta !== 0 && isValidLanternPos(selL.side, selL.pos + delta, selL.id)) {
            const snap = clonePieces(state.lanterns, state.blocks);
            applyLanternPositionSync(selL, selL.pos + delta);
            pushHistory(snap);
            sfxSlide();
            checkVictoryAfterMove();
          }
          return;
        }
        const selB = state.blocks.find(b => b.id === state.selectedId && b.movable);
        if (selB && isValidBlockTarget(selB.r + dr, selB.c + dc, selB.id)) {
          const snap = clonePieces(state.lanterns, state.blocks);
          selB.r += dr;
          selB.c += dc;
          const destPt = cellCenter(selB.r, selB.c);
          triggerDropFeedback(destPt.x, destPt.y);
          pushHistory(snap);
          sfxSlide();
          checkVictoryAfterMove();
        }
      });

      let rafId = null;
      function loop() {
        if (appInBackground) {
          rafId = null;
          return;
        }
        animTick++;
        renderBgCanvas(animTick);
        if (activeView === 'game') renderBoard();
        else if (activeView === 'editor') renderEditorBoard();
        rafId = requestAnimationFrame(loop);
      }

      // Google Play Android Lifecycle Compliance: pause all audio & animation on background / lock screen
      function pauseForBackground() {
        if (appInBackground) return;
        appInBackground = true;
        stopZenMusic();
        if (audioCtx && audioCtx.state === 'running') {
          try { audioCtx.suspend(); } catch (e) {}
        }
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      function resumeFromBackground() {
        if (!appInBackground) return;
        appInBackground = false;
        if ((soundEnabled || musicEnabled) && !adOverlayActive && audioCtx && audioCtx.state === 'suspended') {
          try { audioCtx.resume(); } catch (e) {}
        }
        if (musicEnabled && !adOverlayActive) startZenMusic();
        if (!rafId) rafId = requestAnimationFrame(loop);
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) pauseForBackground();
        else resumeFromBackground();
      });
      window.addEventListener('pagehide', pauseForBackground);
      window.addEventListener('blur', () => {
        if (document.hidden) pauseForBackground();
      });
      window.addEventListener('focus', () => {
        if (!document.hidden) resumeFromBackground();
      });
      window.addEventListener('pageshow', resumeFromBackground);

      // Android Hardware / Gesture Back Button Integration (Web History + Capacitor App Plugin)
      let lastExitBackTap = 0;
      function handleBackAction() {
        if (adModal.classList.contains('open')) {
          const finishBtn = document.getElementById('btnFinishAd');
          if (finishBtn && !finishBtn.disabled) {
            closeAdOverlay(true);
          } else if (activeAdCallbacks && activeAdCallbacks.mode === 'rewarded') {
            // Optional rewarded ads can be cancelled cleanly via Android Back button without granting reward
            closeAdOverlay(false);
          }
          return true;
        }
        if (anyModalOpen()) {
          sfxSelect();
          closeModals();
          return true;
        }
        if (activeView === 'game' && isTestingCustom) {
          sfxSelect();
          suppressHistoryPush = true;
          switchView('editor');
          suppressHistoryPush = false;
          return true;
        }
        if (activeView !== 'menu') {
          sfxSelect();
          if (activeView === 'game') {
            consumePendingInterstitial(() => {
              suppressHistoryPush = true;
              switchView('menu');
              suppressHistoryPush = false;
            });
          } else {
            suppressHistoryPush = true;
            switchView('menu');
            suppressHistoryPush = false;
          }
          return true;
        }
        const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
        if (capApp && typeof capApp.exitApp === 'function') {
          const now = Date.now();
          if (now - lastExitBackTap < 2000) {
            capApp.exitApp();
          } else {
            lastExitBackTap = now;
            showToast(t('toastExitBack'));
          }
          return true;
        }
        return false;
      }

      window.addEventListener('popstate', () => {
        if (anyModalOpen() || activeView !== 'menu') {
          handleBackAction();
          pushNavState(activeView);
        }
      });

      document.addEventListener('backbutton', (e) => {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        handleBackAction();
      }, false);

      window.addEventListener('resize', () => {
        resizeBgCanvas();
        if (activeView === 'game') resizeCanvas();
        if (activeView === 'editor') resizeEditorCanvas();
      });

      window.onload = async function () {
        document.getElementById('heroArtImg').src = WORLD_IMAGES[1];
        resizeBgCanvas();
        applyWorldTheme(1);
        applyLanguage();
        renderBgCanvas(1);

        // Notify YouTube Playables SDK that first visual frame is rendered!
        if (window.UmbraYT && typeof window.UmbraYT.notifyFirstFrame === 'function') {
          window.UmbraYT.notifyFirstFrame();
        }

        // Connect YouTube Playables lifecycle, audio mute, cloud save & language if running inside YouTube!
        if (window.UmbraYT && typeof window.UmbraYT.bootstrap === 'function') {
          await window.UmbraYT.bootstrap({
            onAudioAllowed: (allowed) => {
              ytSystemMuted = !allowed;
              if (ytSystemMuted) {
                stopZenMusic();
                if (audioCtx && audioCtx.state === 'running') {
                  try { audioCtx.suspend(); } catch (e) {}
                }
              } else {
                if ((soundEnabled || musicEnabled) && !appInBackground && !adOverlayActive && audioCtx && audioCtx.state === 'suspended') {
                  try { audioCtx.resume(); } catch (e) {}
                }
                if (musicEnabled && !appInBackground && !adOverlayActive) startZenMusic();
              }
            },
            onPause: () => pauseForBackground(),
            onResume: () => resumeFromBackground(),
            onCloudData: (cloudObj) => {
              if (cloudObj && typeof cloudObj === 'object') {
                if (cloudObj.solved && typeof cloudObj.solved === 'object') {
                  Object.keys(cloudObj.solved).forEach(k => {
                    const v = cloudObj.solved[k];
                    if (!saveData.solved[k] || v > saveData.solved[k]) saveData.solved[k] = v;
                  });
                }
                if (typeof cloudObj.totalMoves === 'number') saveData.totalMoves = Math.max(saveData.totalMoves, cloudObj.totalMoves);
                if (typeof cloudObj.dailyWins === 'number') saveData.dailyWins = Math.max(saveData.dailyWins, cloudObj.dailyWins);
                if (typeof cloudObj.lastDailyDate === 'string' && cloudObj.lastDailyDate > saveData.lastDailyDate) {
                  saveData.lastDailyDate = cloudObj.lastDailyDate;
                }
                if (cloudObj.dailyHistory && typeof cloudObj.dailyHistory === 'object') {
                  Object.assign(saveData.dailyHistory, cloudObj.dailyHistory);
                }
                if (cloudObj.unlockedCosmetics && typeof cloudObj.unlockedCosmetics === 'object') {
                  Object.assign(saveData.unlockedCosmetics, cloudObj.unlockedCosmetics);
                }
                if (typeof cloudObj.equippedCosmetic === 'string') {
                  saveData.equippedCosmetic = cloudObj.equippedCosmetic;
                }
                if (typeof cloudObj.adPostW1Counter === 'number') {
                  saveData.adPostW1Counter = Math.max(saveData.adPostW1Counter, cloudObj.adPostW1Counter);
                }
                refreshMenuStats();
              }
            },
            onLanguage: (ytLangCode) => {
              if (ytLangCode) {
                currentLang = String(ytLangCode).toLowerCase().startsWith('tr') ? 'tr' : 'en';
                applyLanguage();
              }
            }
          });
        }

        pushNavState('menu');
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);

        // Notify YouTube Playables SDK that game is fully interactive!
        if (window.UmbraYT && typeof window.UmbraYT.notifyGameReady === 'function') {
          window.UmbraYT.notifyGameReady();
        }
      };
    })();
