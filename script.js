/* ==========================================================================
   ECHYB — Engineering Showcase, Real Quote Submission & Multi-Physics CAE Lab
   ========================================================================== */

(function () {
  'use strict';

  let currentLang = 'tr';
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let workbenchLangRefresh = null;

  /* ------------------------------------------------------------------------
     1. Fixed Header Scroll State, Back-to-Top & Mobile Drawer
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const drawerToggle = document.getElementById('drawerToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 32);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (drawerToggle && mobileDrawer) {
    drawerToggle.addEventListener('click', () => {
      mobileDrawer.hidden = false;
    });
  }
  if (drawerClose && mobileDrawer) {
    drawerClose.addEventListener('click', () => {
      mobileDrawer.hidden = true;
    });
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero 4-Slide Showcase + Glass Pill + Left-Opening Technical Hotspot
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const pillBtns = Array.from(document.querySelectorAll('.pill-btn'));
  const heroSlideTitle = document.getElementById('heroSlideTitle');
  const heroSlideDesc = document.getElementById('heroSlideDesc');
  const heroExploreBtn = document.getElementById('heroExploreBtn');
  const hotspotWrap = document.getElementById('heroHotspotWrap');
  const hotspotDot = document.getElementById('hotspotDot');
  const hotspotTag = document.getElementById('hotspotTag');
  const hotspotTitle = document.getElementById('hotspotTitle');
  const hotspotDesc = document.getElementById('hotspotDesc');

  const heroSlideContent = [
    {
      tr: {
        title: '3D Tasarım & CAD Modelleme',
        desc: 'CATIA, Siemens NX, SOLIDWORKS ve AutoCAD ortamlarında parametrik 3D parça, montaj tasarımı ve ISO/GD&T teknik dokümantasyon.',
        hTag: '3D CAD MODELLEME',
        hTitle: 'CATIA · Siemens NX · SOLIDWORKS',
        hDesc: '±0.01 mm GD&T hassasiyetinde parametrik 3D parça ve montaj tasarımı.'
      },
      en: {
        title: '3D Design & CAD Modeling',
        desc: 'Parametric 3D part, assembly, and ISO/GD&T technical documentation across CATIA, Siemens NX, SOLIDWORKS, and AutoCAD.',
        hTag: '3D CAD MODELING',
        hTitle: 'CATIA · Siemens NX · SOLIDWORKS',
        hDesc: 'Parametric 3D part and assembly modeling to ±0.01 mm GD&T standards.'
      }
    },
    {
      tr: {
        title: 'FEA Yapısal & Topoloji Analizi',
        desc: 'ANSYS Mechanical ile statik, doğrusal olmayan kontak, yorulma, modal titreşim ve topoloji optimizasyonu.',
        hTag: 'ANSYS MECHANICAL',
        hTitle: 'Von Mises & Topoloji',
        hDesc: 'Tasarım aşamasında yapısal mukavemet, titreşim ve kütle optimizasyonu.'
      },
      en: {
        title: 'FEA Structural & Topology Analysis',
        desc: 'Static, non-linear contact, fatigue life, modal vibration, and topology optimization in ANSYS Mechanical.',
        hTag: 'ANSYS MECHANICAL',
        hTitle: 'Von Mises & Topology',
        hDesc: 'Structural strength, vibration, and mass optimization at the design stage.'
      }
    },
    {
      tr: {
        title: 'CFD Akışkanlar & Isıl Yönetim',
        desc: 'ANSYS Fluent ve CFX ile aerodinamik, ısı değiştirici, türbomakine ve çok fazlı akış simülasyonları.',
        hTag: 'ANSYS FLUENT / CFX',
        hTitle: 'k-ω SST · CHT Akış',
        hDesc: 'Basınç kaybını azaltan ve ısı transferini optimize eden akış analizi.'
      },
      en: {
        title: 'CFD Fluid & Thermal Management',
        desc: 'Aerodynamics, heat exchanger, turbomachinery, and multiphase simulations in ANSYS Fluent and CFX.',
        hTag: 'ANSYS FLUENT / CFX',
        hTitle: 'k-ω SST · CHT Flow',
        hDesc: 'Flow simulations reducing pressure drop and optimizing thermal performance.'
      }
    },
    {
      tr: {
        title: 'Mühendislik Yazılımı & CAD Otomasyonu',
        desc: 'Python, C# ve CAD API ile tekrarlayan tasarım süreçlerini, BOM listelerini ve hesaplama araçlarını otomatikleştiriyoruz.',
        hTag: 'CAD API & YAZILIM',
        hTitle: 'Python · C# · CAD API',
        hDesc: 'SOLIDWORKS, NX ve CATIA için özel otomasyon eklentileri ve yazılımlar.'
      },
      en: {
        title: 'Engineering Software & CAD Automation',
        desc: 'Automating repetitive design variants, BOM extraction, and calculation tools via Python, C#, and CAD APIs.',
        hTag: 'CAD API & SOFTWARE',
        hTitle: 'Python · C# · CAD API',
        hDesc: 'Custom automation add-ins and tools for SOLIDWORKS, NX, and CATIA.'
      }
    }
  ];

  let activeSlide = 0;
  let heroInterval = null;

  function setHeroSlide(idx) {
    activeSlide = idx % heroSlides.length;
    const data = heroSlideContent[activeSlide][currentLang];
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === activeSlide));
    pillBtns.forEach((b, i) => {
      b.classList.toggle('active', i === activeSlide);
      b.setAttribute('aria-selected', String(i === activeSlide));
    });
    if (heroSlideTitle) heroSlideTitle.textContent = data.title;
    if (heroSlideDesc) heroSlideDesc.textContent = data.desc;
    if (heroExploreBtn) heroExploreBtn.setAttribute('data-project-open', String(activeSlide));
    if (hotspotTag) hotspotTag.textContent = data.hTag;
    if (hotspotTitle) hotspotTitle.textContent = data.hTitle;
    if (hotspotDesc) hotspotDesc.textContent = data.hDesc;
  }

  function startHeroAuto() {
    clearInterval(heroInterval);
    if (prefersReducedMotion) return;
    heroInterval = setInterval(() => setHeroSlide(activeSlide + 1), 7000);
  }

  pillBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setHeroSlide(Number(btn.getAttribute('data-slide') || 0));
      startHeroAuto();
    });
  });

  if (hotspotDot && hotspotWrap) {
    hotspotDot.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = hotspotWrap.classList.toggle('open');
      hotspotDot.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', (e) => {
      if (!hotspotWrap.contains(e.target)) {
        hotspotWrap.classList.remove('open');
        hotspotDot.setAttribute('aria-expanded', 'false');
      }
    });
  }
  startHeroAuto();

  /* ------------------------------------------------------------------------
     3. Word-by-Word Scroll Reveal (#aboutStatement)
     ------------------------------------------------------------------------ */
  const aboutStatement = document.getElementById('aboutStatement');
  let aboutRevealed = false;

  function splitAboutWords(text) {
    if (!aboutStatement) return;
    const words = text.trim().split(/\s+/);
    aboutStatement.innerHTML = words
      .map((w) => `<span class="animate-word${aboutRevealed ? ' revealed' : ''}">${w}</span>`)
      .join(' ');
  }

  if (aboutStatement) {
    splitAboutWords(aboutStatement.textContent);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !aboutRevealed) {
            aboutRevealed = true;
            aboutStatement.querySelectorAll('.animate-word').forEach((sp, i) => {
              setTimeout(() => sp.classList.add('revealed'), i * 35);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(aboutStatement);
  }

  /* ------------------------------------------------------------------------
     4. Standards & FAQ Accordions
     ------------------------------------------------------------------------ */
  function bindAccordion(rootSelector) {
    const items = Array.from(document.querySelectorAll(`${rootSelector} .acc-item`));
    items.forEach((item) => {
      const head = item.querySelector('.acc-head');
      if (!head) return;
      head.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        items.forEach((other) => {
          other.classList.remove('open');
          other.querySelector('.acc-head')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          head.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
  bindAccordion('#approachAccordion');
  bindAccordion('#faqAccordion');

  /* ------------------------------------------------------------------------
     5. Technical Detail Modal (4 Solutions + 3 Anonymized Case Studies)
     ------------------------------------------------------------------------ */
  const modalData = [
    {
      img: 'assets/real-turbine-stages.webp',
      tr: {
        tag: '01 · 3D CAD MODELLEME',
        title: 'Parametrik 3D Tasarım, Montaj ve Teknik Resim',
        desc: 'CATIA, Siemens NX, SOLIDWORKS ve AutoCAD ortamlarında mekanik parça, karmaşık montaj ve yüzey modelleme. Tersine mühendislik ve ISO/GD&T standartlarında teknik resim paketleri.',
        specs: [
          ['PLATFORMLAR', 'CATIA · Siemens NX · SOLIDWORKS · AutoCAD'],
          ['STANDARTLAR', '±0.01 mm · ISO 2768 / ASME GD&T'],
          ['TESLİMAT', 'STEP · IGES · X_T · Native CAD · DWG'],
          ['KAPSAM', 'Tasarım & Mühendislik Dokümantasyonu']
        ]
      },
      en: {
        tag: '01 · 3D CAD MODELING',
        title: 'Parametric 3D Design, Assembly & Technical Drawings',
        desc: 'Mechanical part, complex assembly, and surface modeling in CATIA, Siemens NX, SOLIDWORKS, and AutoCAD, including reverse engineering and ISO/GD&T drawings.',
        specs: [
          ['PLATFORMS', 'CATIA · Siemens NX · SOLIDWORKS · AutoCAD'],
          ['STANDARDS', '±0.01 mm · ISO 2768 / ASME GD&T'],
          ['DELIVERABLES', 'STEP · IGES · X_T · Native CAD · DWG'],
          ['SCOPE', 'Engineering Design & Documentation']
        ]
      }
    },
    {
      img: 'assets/hero-fea.webp',
      tr: {
        tag: '02 · FEA YAPISAL ANALİZ',
        title: 'ANSYS Mechanical Mukavemet ve Topoloji Optimizasyonu',
        desc: 'Statik, dinamik, doğrusal olmayan kontak, termal gerilme, yorulma ömrü ve modal/titreşim analizleri. Güvenlik katsayısını koruyarak yapısal optimizasyon.',
        specs: [
          ['ÇÖZÜCÜ', 'ANSYS Mechanical / Workbench'],
          ['ANALİZLER', 'Statik · Non-linear · Modal · Yorulma · Termal'],
          ['OPTİMİZASYON', 'Topoloji & Kütle Azaltımı'],
          ['ÇIKTI', 'Analiz Raporu & Revize 3D CAD']
        ]
      },
      en: {
        tag: '02 · FEA STRUCTURAL ANALYSIS',
        title: 'ANSYS Mechanical Strength & Topology Optimization',
        desc: 'Static, dynamic, non-linear contact, thermal stress, fatigue life, and modal/vibration simulations with structural mass optimization.',
        specs: [
          ['SOLVER', 'ANSYS Mechanical / Workbench'],
          ['ANALYSES', 'Static · Non-linear · Modal · Fatigue · Thermal'],
          ['OPTIMIZATION', 'Topology & Mass Reduction'],
          ['OUTPUT', 'Analysis Report & Revised 3D CAD']
        ]
      }
    },
    {
      img: 'assets/hero-cfd.webp',
      tr: {
        tag: '03 · CFD AKIŞKANLAR DİNAMİĞİ',
        title: 'ANSYS Fluent / CFX Akış ve Isıl Yönetim Analizi',
        desc: 'İç ve dış aerodinamik, ısı değiştiriciler, pompa/fan/türbin akış kanalları ve eşlenik ısı transferi (CHT) analizleri.',
        specs: [
          ['ÇÖZÜCÜ', 'ANSYS Fluent · ANSYS CFX'],
          ['FİZİK', 'Aerodinamik · Isı Transferi · Çok Fazlı Akış'],
          ['DOĞRULAMA', 'Mesh Bağımsızlık & Y+ Kontrolü'],
          ['ÇIKTI', 'Akış Görselleştirme & Performans Raporu']
        ]
      },
      en: {
        tag: '03 · CFD FLUID DYNAMICS',
        title: 'ANSYS Fluent / CFX Flow & Thermal Management',
        desc: 'Internal/external aerodynamics, heat exchangers, turbomachinery flow channels, and Conjugate Heat Transfer (CHT) simulations.',
        specs: [
          ['SOLVER', 'ANSYS Fluent · ANSYS CFX'],
          ['PHYSICS', 'Aerodynamics · Heat Transfer · Multiphase'],
          ['VALIDATION', 'Mesh Independence & Y+ Check'],
          ['OUTPUT', 'Flow Visualization & Performance Report']
        ]
      }
    },
    {
      img: 'assets/real-software-dark.webp',
      tr: {
        tag: '04 · MÜHENDİSLİK YAZILIMI & OTOMASYON',
        title: 'CAD API Otomasyonu ve Özel Mühendislik Yazılımları',
        desc: 'Tekrarlayan 3D parça varyasyonlarını ve malzeme listelerini (BOM) otomatikleştiren CAD eklentileri, hesaplama araçları ve kurumsal web yazılımları.',
        specs: [
          ['TEKNOLOJİ', 'Python · C# · CAD API · Web'],
          ['OTOMASYON', 'SOLIDWORKS / NX / CATIA API'],
          ['ENTEGRASYON', 'Excel / ERP BOM & Veri Panelleri'],
          ['TESLİMAT', 'Kaynak Kod, Dokümantasyon & Destek']
        ]
      },
      en: {
        tag: '04 · ENGINEERING SOFTWARE & AUTOMATION',
        title: 'CAD API Automation & Custom Engineering Software',
        desc: 'Custom CAD add-ins automating recurring part variants and BOMs, calculation tools, and modern enterprise web software.',
        specs: [
          ['TECH STACK', 'Python · C# · CAD API · Web'],
          ['AUTOMATION', 'SOLIDWORKS / NX / CATIA API'],
          ['INTEGRATION', 'Excel / ERP BOM & Data Dashboards'],
          ['DELIVERY', 'Source Code, Docs & Support']
        ]
      }
    },
    {
      img: 'assets/hero-fea.webp',
      tr: {
        tag: 'ÖRNEK ÇIKTI 01 · FEA & TERMAL DOĞRULAMA (NDA ANONİM)',
        title: 'Türbomakine Rotor Diski — Mukavemet & Yorulma Optimizasyonu',
        desc: 'Yüksek devirli Inconel 718 rotor diskinde santrifüj ve ısıl yükler altında kritik gerilme bölgeleri tespit edilerek kaburga/kök geometrisi yeniden tasarlandı ve modal ayrım marjı doğrulandı.',
        specs: [
          ['ÇALIŞMA KOŞULU', '22.000 RPM · 580 °C · Inconel 718'],
          ['DOĞRULAMA', 'Mesh Bağımsızlık (< %1.5) · SF ≥ 2.1'],
          ['KAZANIM', '%18 Kütle Azaltımı · Yorulma Ömrü Artışı'],
          ['TESLİM PAKETİ', 'Revize STEP · ANSYS Raporu · ISO/GD&T Resim']
        ]
      },
      en: {
        tag: 'SAMPLE DELIVERABLE 01 · FEA & THERMAL (NDA ANONYMIZED)',
        title: 'Turbomachinery Rotor Disk — Strength & Fatigue Optimization',
        desc: 'Identified peak stress regions in a high-speed Inconel 718 rotor disk under combined centrifugal and thermal loads, optimized fillet/hub geometry, and verified modal frequency margins.',
        specs: [
          ['OPERATING LOAD', '22,000 RPM · 580 °C · Inconel 718'],
          ['VERIFICATION', 'Mesh Independence (< 1.5%) · SF ≥ 2.1'],
          ['OUTCOME', '18% Mass Reduction · Extended Fatigue Margin'],
          ['DELIVERABLES', 'Revised STEP · ANSYS Report · ISO/GD&T Drawings']
        ]
      }
    },
    {
      img: 'assets/hero-cfd.webp',
      tr: {
        tag: 'ÖRNEK ÇIKTI 02 · CFD & ISIL YÖNETİM (NDA ANONİM)',
        title: 'Isı Değiştirici Manifoldu — Akış Dağılımı & CHT Optimizasyonu',
        desc: 'Çok kanallı manifold geometrisinde giriş yönlendiricileri ve kanal geçiş yarıçapları ANSYS Fluent (k-ω SST) ve eşlenik ısı transferi (CHT) iterasyonlarıyla optimize edildi.',
        specs: [
          ['ÇÖZÜCÜ & MODEL', 'ANSYS Fluent · k-ω SST · CHT · y+ < 1'],
          ['KAZANIM', '−%24 Basınç Kaybı · Homojen Debi Dağılımı'],
          ['DOĞRULAMA', 'Süreklilik & Enerji Kalıntı < 1e-6'],
          ['TESLİM PAKETİ', 'CFD Performans Raporu · Akış Görselleri · STEP']
        ]
      },
      en: {
        tag: 'SAMPLE DELIVERABLE 02 · CFD & THERMAL (NDA ANONYMIZED)',
        title: 'Heat Exchanger Manifold — Flow Distribution & CHT Optimization',
        desc: 'Optimized inlet guide geometry and branch transitions inside a multi-channel manifold using ANSYS Fluent (k-ω SST) and Conjugate Heat Transfer iterations.',
        specs: [
          ['SOLVER & MODEL', 'ANSYS Fluent · k-ω SST · CHT · y+ < 1'],
          ['OUTCOME', '−24% Pressure Drop · Uniform Channel Flow'],
          ['VERIFICATION', 'Continuity & Energy Residuals < 1e-6'],
          ['DELIVERABLES', 'CFD Report · Flow Visualizations · Revised STEP']
        ]
      }
    },
    {
      img: 'assets/real-software-dark.webp',
      tr: {
        tag: 'ÖRNEK ÇIKTI 03 · CAD API & OTOMASYON (NDA ANONİM)',
        title: 'Parametrik Montaj Konfigüratörü & Otomatik BOM Eklentisi',
        desc: 'Siparişe göre ölçü değiştiren mekanik ürün ailesi için geliştirilen CAD API eklentisi, tasarım parametrelerinden dakikalar içinde 3D montaj, teknik resim ve ERP uyumlu BOM üretir.',
        specs: [
          ['TEKNOLOJİ', 'C# · Python · SOLIDWORKS / NX API'],
          ['KAZANIM', '%80 Tasarım Süresi Kısalması · Sıfır BOM Hatası'],
          ['ENTEGRASYON', 'Excel / CSV / ERP Parça Kodu Eşleştirme'],
          ['TESLİM PAKETİ', 'Kurulum Paketi · Kaynak Kod · Kullanıcı Kılavuzu']
        ]
      },
      en: {
        tag: 'SAMPLE DELIVERABLE 03 · CAD API AUTOMATION (NDA ANONYMIZED)',
        title: 'Parametric Assembly Configurator & Automated BOM Add-in',
        desc: 'Custom CAD API add-in built for a configurable mechanical product family—generating 3D assemblies, drawings, and ERP-ready BOM tables from input parameters in minutes.',
        specs: [
          ['TECH STACK', 'C# · Python · SOLIDWORKS / NX API'],
          ['OUTCOME', '80% Faster Design Cycle · Zero Manual BOM Errors'],
          ['INTEGRATION', 'Excel / CSV / ERP Part-Number Mapping'],
          ['DELIVERABLES', 'Installer · Full Source Code · Documentation']
        ]
      }
    }
  ];

  const detailModal = document.getElementById('detailModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalCta = document.getElementById('modalCta');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  let activeDetailIdx = null;

  function openDetailModal(index) {
    const entry = modalData[index];
    if (!entry || !detailModal) return;
    activeDetailIdx = index;
    const d = entry[currentLang];
    modalImg.src = entry.img;
    modalImg.alt = d.title;
    modalTag.textContent = d.tag;
    modalTitle.textContent = d.title;
    modalDesc.textContent = d.desc;
    modalSpecs.innerHTML = d.specs
      .map(([k, v]) => `<div class="spec-cell"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
    detailModal.hidden = false;
  }

  function closeDetailModal() {
    if (detailModal) detailModal.hidden = true;
    activeDetailIdx = null;
  }

  document.querySelectorAll('[data-project-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openDetailModal(Number(el.getAttribute('data-project-open') || 0));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetailModal(Number(el.getAttribute('data-project-open') || 0));
      }
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeDetailModal);
  if (modalClose) modalClose.addEventListener('click', closeDetailModal);
  if (modalCta) modalCta.addEventListener('click', closeDetailModal);

  /* ------------------------------------------------------------------------
     6. Legal Modal (Real KVKK Disclosure & Mutual NDA / Confidentiality Policy)
     ------------------------------------------------------------------------ */
  const legalModal = document.getElementById('legalModal');
  const legalBackdrop = document.getElementById('legalBackdrop');
  const legalClose = document.getElementById('legalClose');
  const legalModalEyebrow = document.getElementById('legalModalEyebrow');
  const legalModalTitle = document.getElementById('legalModalTitle');
  const legalModalContent = document.getElementById('legalModalContent');
  let activeLegalKey = null;

  const legalDocs = {
    nda: {
      tr: {
        eyebrow: 'ECHYB · BİLGİ GÜVENLİĞİ',
        title: 'Gizlilik ve Karşılıklı NDA Politikası',
        html: `
          <p>ECHYB Mühendislik &amp; Yazılım olarak paylaştığınız tüm 3D CAD modelleri, teknik resimler, yük/sınır koşulları, analiz verileri ve yazılım gereksinimleri ticari sır ve gizli bilgi kapsamında değerlendirilir.</p>
          <h4>1. Karşılıklı Gizlilik Sözleşmesi (NDA)</h4>
          <ul>
            <li>Talep edilmesi halinde ilk teknik dosya paylaşımından önce karşılıklı Gizlilik Sözleşmesi (Mutual NDA) imzalanır.</li>
            <li>Paylaşılan veriler yalnızca teklif hazırlama ve sözleşmeli mühendislik hizmetinin yürütülmesi amacıyla kullanılır.</li>
          </ul>
          <h4>2. Veri Saklama ve Erişim Kontrolü</h4>
          <ul>
            <li>Müşteri dosyaları üçüncü taraflarla, harici imalatçılarla veya kamuya açık yapay zeka/bulut platformlarıyla paylaşılmaz.</li>
            <li>Proje teslimi sonrasında müşteri talebi üzerine tüm çalışma dosyaları ve ara analiz çıktıları kalıcı olarak silinir.</li>
          </ul>
          <h4>3. İletişim</h4>
          <p>Gizlilik ve NDA süreçleriyle ilgili talepleriniz için <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a> adresinden bizimle iletişime geçebilirsiniz.</p>
        `
      },
      en: {
        eyebrow: 'ECHYB · INFORMATION SECURITY',
        title: 'Confidentiality & Mutual NDA Policy',
        html: `
          <p>All 3D CAD assemblies, technical drawings, load/boundary conditions, simulation datasets, and software specifications shared with ECHYB Engineering &amp; Software are treated strictly as confidential proprietary information.</p>
          <h4>1. Mutual Non-Disclosure Agreement (NDA)</h4>
          <ul>
            <li>Upon request, a Mutual NDA is executed prior to any technical file exchange or design review.</li>
            <li>Submitted files are used solely to evaluate proposals and deliver the contracted engineering scope.</li>
          </ul>
          <h4>2. Data Handling &amp; Retention</h4>
          <ul>
            <li>Client CAD and CAE files are never disclosed to third parties, external manufacturers, or public cloud services.</li>
            <li>Upon project completion or client request, all working files and intermediate simulation data are permanently purged.</li>
          </ul>
          <h4>3. Contact</h4>
          <p>For NDA execution or security inquiries, contact <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a>.</p>
        `
      }
    },
    kvkk: {
      tr: {
        eyebrow: 'ECHYB · 6698 SAYILI KANUN',
        title: 'KVKK Aydınlatma Metni',
        html: `
          <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, web sitemizdeki Teknik Teklif Formu veya e-posta kanalıyla paylaştığınız iletişim verileri veri sorumlusu sıfatıyla ECHYB tarafından işlenmektedir.</p>
          <h4>1. İşlenen Kişisel Veriler ve Amaç</h4>
          <ul>
            <li>Ad-soyad, firma bilgisi, kurumsal e-posta adresi ve proje özeti bilgileri yalnızca teknik teklif değerlendirmesi ve iletişim süreçlerinin yürütülmesi amacıyla işlenir.</li>
            <li>Verileriniz açık rızanız olmaksızın pazarlama amaçlı kullanılmaz ve üçüncü kişilere aktarılmaz.</li>
          </ul>
          <h4>2. Hukuki Sebep ve Saklama Süresi</h4>
          <ul>
            <li>Veriler, bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m.5/2-c) ve meşru menfaat kapsamında işlenir; ilgili değerlendirme süresi sonunda silinir veya anonimleştirilir.</li>
          </ul>
          <h4>3. KVKK Madde 11 Kapsamındaki Haklarınız</h4>
          <p>Kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silme veya yok edilmesini talep etme haklarınızı kullanmak için <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a> adresine başvurabilirsiniz.</p>
        `
      },
      en: {
        eyebrow: 'ECHYB · DATA PROTECTION',
        title: 'Personal Data Protection (KVKK / Privacy) Notice',
        html: `
          <p>In accordance with Law No. 6698 on the Protection of Personal Data (KVKK), contact details submitted via our Technical Proposal Form or email are processed by ECHYB as data controller.</p>
          <h4>1. Data Collected &amp; Purpose</h4>
          <ul>
            <li>Your name, company name, corporate email address, and project brief are processed exclusively to respond to your engineering proposal request.</li>
            <li>Your information is never sold, used for unsolicited marketing, or shared with unauthorized third parties.</li>
          </ul>
          <h4>2. Legal Basis &amp; Retention</h4>
          <ul>
            <li>Data is processed for pre-contractual technical evaluation and retained only for the duration necessary to complete the inquiry or contractual obligation.</li>
          </ul>
          <h4>3. Your Rights</h4>
          <p>You may request access, correction, or deletion of your personal data at any time by emailing <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a>.</p>
        `
      }
    },
    cookies: {
      tr: {
        eyebrow: 'ECHYB · ÇEREZ POLİTİKASI',
        title: 'Çerez (Cookie) Politikası',
        html: `
          <p>echyb.com web sitesinde ziyaretçilerin gizliliğini korumayı esas alıyoruz. Sitemizde reklam, yeniden hedefleme veya davranışsal izleme amaçlı üçüncü taraf pazarlama çerezleri kullanılmamaktadır.</p>
          <h4>1. Kullanılan Teknolojiler</h4>
          <ul>
            <li><strong>Zorunlu Teknik Altyapı:</strong> Cloudflare güvenlik ve içerik dağıtım ağı (CDN) tarafından DDoS koruması ve sayfa teslimi için yalnızca teknik olarak zorunlu geçici kayıtlar kullanılabilir.</li>
            <li><strong>Pazarlama / Takip Çerezi Yoktur:</strong> Reklam pikseli, sosyal medya takipçisi veya üçüncü taraf izleme çerezi yerleştirilmez; bu nedenle rahatsız edici çerez onay penceresi gösterilmez.</li>
          </ul>
          <h4>2. Tarayıcı Tercihleri &amp; İletişim</h4>
          <p>Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman yönetebilirsiniz. Sorularınız için <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a> adresine ulaşabilirsiniz.</p>
        `
      },
      en: {
        eyebrow: 'ECHYB · COOKIE POLICY',
        title: 'Cookie & Tracking Policy',
        html: `
          <p>echyb.com follows a privacy-first architecture. We do not set advertising, behavioral profiling, retargeting, or third-party marketing cookies on your device.</p>
          <h4>1. Technical Infrastructure</h4>
          <ul>
            <li><strong>Strictly Necessary Delivery:</strong> Our CDN/security edge (Cloudflare) processes only strictly necessary technical telemetry required for DDoS mitigation and fast page delivery.</li>
            <li><strong>Zero Marketing Trackers:</strong> No advertising pixels or cross-site tracking cookies are loaded.</li>
          </ul>
          <h4>2. Questions</h4>
          <p>For privacy or cookie inquiries, contact <a href="mailto:echyb@echyb.com" style="color:#0ea5e9;text-decoration:underline;">echyb@echyb.com</a>.</p>
        `
      }
    }
  };

  function openLegalModal(key) {
    const doc = legalDocs[key];
    if (!doc || !legalModal) return;
    activeLegalKey = key;
    const loc = doc[currentLang];
    legalModalEyebrow.textContent = loc.eyebrow;
    legalModalTitle.textContent = loc.title;
    legalModalContent.innerHTML = loc.html;
    legalModal.hidden = false;
  }

  function closeLegalModal() {
    if (legalModal) legalModal.hidden = true;
    activeLegalKey = null;
  }

  document.querySelectorAll('[data-legal-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openLegalModal(btn.getAttribute('data-legal-open'));
    });
  });

  if (legalBackdrop) legalBackdrop.addEventListener('click', closeLegalModal);
  if (legalClose) legalClose.addEventListener('click', closeLegalModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeLegalModal();
      if (mobileDrawer) mobileDrawer.hidden = true;
      if (hotspotWrap) {
        hotspotWrap.classList.remove('open');
        hotspotDot?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ------------------------------------------------------------------------
     7. Complete Bilingual i18n (TR / EN)
     ------------------------------------------------------------------------ */
  const i18n = {
    tr: {
      'meta.title': 'ECHYB — 3D CAD Tasarım, FEA/CFD Analiz ve Mühendislik Yazılımları',
      'meta.desc': 'Echyb; 3D CAD modelleme, ANSYS FEA ve CFD mühendislik analizleri (CATIA, Siemens NX, SOLIDWORKS, AutoCAD) ve özel CAD API mühendislik yazılımları geliştirir.',
      'a11y.skip': 'İçeriğe Atla',
      'nav.about': 'Kurumsal',
      'nav.solutions': 'Çözümlerimiz',
      'nav.lab': '3D Simülasyon',
      'nav.process': 'Çıktılar & Süreç',
      'nav.contact': 'İletişim',
      'hero.headline': '3D Tasarım, Mühendislik Analizi\nve Yazılım Çözümleri',
      'hero.explore': 'İncele',
      'hero.try3d': '3D Simülasyon',
      'hero.skip': 'ATLA',
      'about.eyebrow': 'HAKKIMIZDA',
      'about.statement': 'Echyb; 3D CAD modelleme, ANSYS tabanlı FEA ve CFD mühendislik analizleri ile özel mühendislik yazılımları alanında hizmet veren bir mühendislik firmasıdır. Tasarım ve sayısal doğrulama odaklı çalışır, fiziksel imalat yerine doğrudan teknik mühendislik çıktısı üretiriz.',
      'about.m1': 'ISO / GD&T Tasarım Hassasiyeti',
      'about.m2': 'ANSYS Tabanlı Sayısal Analiz',
      'about.ndaVal': '%100 NDA',
      'about.m3': 'Gizlilik ve Veri Güvenliği',
      'about.cta': 'Çözümlerimiz',
      'about.capPdf': 'Yetkinlik Dosyası (PDF)',
      'sec.0.t': 'Savunma & Havacılık',
      'sec.0.d': 'Türbomakine, yüksek sıcaklık alaşımları ve yapısal doğrulama',
      'sec.1.t': 'Otomotiv & E-Mobilite',
      'sec.1.d': 'Batarya soğutma (CHT), şasi mukavemet ve topoloji optimizasyonu',
      'sec.2.t': 'Enerji & Türbomakine',
      'sec.2.d': 'Isı değiştirici, pompa/fan CFD akış ve basınç kaybı analizi',
      'sec.3.t': 'Endüstriyel Makine',
      'sec.3.d': 'Karmaşık 3D montaj, ISO/GD&T resim ve CAD API otomasyonu',
      'solutions.eyebrow': 'ÇÖZÜMLERİMİZ',
      'solutions.title': 'Tasarım, Analiz ve Yazılım Hizmetleri',
      'solutions.cta': 'Teklif Al',
      'srv.0.pill': '3D CAD MODELLEME',
      'srv.0.title': 'Parametrik 3D Tasarım, Montaj ve Teknik Resim',
      'srv.0.desc': 'Mekanik sistemler ve karmaşık parçalar için 3D modelleme, yüzey tasarımı, tersine mühendislik ve ISO/GD&T teknik dokümantasyon.',
      'srv.1.pill': 'FEA / CAE',
      'srv.1.title': 'Yapısal Mukavemet ve Topoloji Optimizasyonu',
      'srv.1.desc': 'Statik, doğrusal olmayan kontak, yorulma, modal titreşim ve termal gerilme analizleri.',
      'srv.2.pill': 'CFD ANALİZ',
      'srv.2.title': 'Akışkanlar Dinamiği ve Isıl Yönetim',
      'srv.2.desc': 'Aerodinamik, ısı değiştirici, türbomakine ve çok fazlı akış simülasyonları.',
      'srv.3.pill': 'YAZILIM & OTOMASYON',
      'srv.3.title': 'CAD Otomasyonu ve Özel Mühendislik Yazılımları',
      'srv.3.desc': 'SOLIDWORKS, Siemens NX ve CATIA için API eklentileri, otomatik BOM üretimi, hesaplama araçları ve kurumsal web yazılımları.',
      'lab.eyebrow': '3D SİMÜLASYON ORTAMI',
      'lab.title': 'İnteraktif CAD, FEA, Termal ve CFD İnceleme',
      'lab.loading': '3D CAE Motoru Hazırlanıyor...',
      'lab.mTurbine': 'Aksiyel Türbin',
      'lab.mBracket': 'Yapısal Braket',
      'lab.modeCad': 'CAD Katı',
      'lab.modeFea': 'FEA Gerilme',
      'lab.modeThermal': 'Termal (°C)',
      'lab.modeCfd': 'CFD Akış',
      'lab.treeTitle': 'MODEL AĞACI',
      'lab.partsLabel': 'Bileşenler',
      'lab.bcVectors': 'Yük & Sınır Vektörleri',
      'lab.matLabel': 'Malzeme Kütüphanesi',
      'mat.inconel': 'Inconel 718 (Süperalaşım)',
      'mat.titanium': 'Ti-6Al-4V (Grade 5)',
      'mat.al7075': 'Al 7075-T6 (Havacılık)',
      'mat.steel4340': 'AISI 4340 (Alaşımlı Çelik)',
      'lab.propYield': 'Akma (σy)',
      'lab.propModulus': 'Elastisite (E)',
      'lab.propDensity': 'Yoğunluk (ρ)',
      'lab.propMass': 'Kütle',
      'lab.sectionCut': 'Canlı Kesit (X-Düzlemi)',
      'lab.reset': 'Sıfırla',
      'lab.btnWire': 'Mesh Ağı',
      'lab.btnExplode': 'Montaj Ayır',
      'lab.btnSpin': 'Dönüş',
      'lab.solverTitle': 'ÇÖZÜCÜ & SONUÇLAR',
      'lab.tempLabel': 'Çalışma Sıcaklığı',
      'lab.k1': 'MAKS. VON MISES',
      'lab.k2': 'GÜVENLİK (SF)',
      'lab.k3': 'DEFORMASYON',
      'lab.k4': 'TEPE SICAKLIK',
      'lab.chartTitle': 'Gerilme / Yük Eğrisi',
      'lab.cta': 'Analiz Talebi Oluştur',
      'cases.eyebrow': 'ÖRNEK MÜHENDİSLİK ÇIKTILARI · NDA ANONİM',
      'cases.title': 'Teslimat Kapsamı ve Vaka Örnekleri',
      'cases.sub': 'Gizlilik sözleşmesi gereği müşteri bilgileri gizlenir; her projede revize 3D CAD, teknik resim ve doğrulama raporu birlikte teslim edilir.',
      'case.0.tag': '01 · FEA & TERMAL DOĞRULAMA',
      'case.0.metric': '%18 Kütle Azaltımı',
      'case.0.title': 'Türbomakine Rotor Diski — Mukavemet & Yorulma Optimizasyonu',
      'case.0.desc': 'Inconel 718 rotor geometrisinde 22.000 RPM santrifüj + termal yük altında topoloji optimizasyonu ve güvenlik katsayısı (SF ≥ 2.1) doğrulaması.',
      'case.0.del': 'Çıktı: Revize STEP · ANSYS Raporu · ISO/GD&T Resim',
      'case.1.tag': '02 · CFD & ISIL YÖNETİM',
      'case.1.metric': '−%24 Basınç Kaybı',
      'case.1.title': 'Isı Değiştirici Manifoldu — Akış Dağılımı & CHT Optimizasyonu',
      'case.1.desc': 'ANSYS Fluent k-ω SST ve eşlenik ısı transferi (CHT) modeli ile ölü akış bölgelerinin giderilmesi ve kanal içi akış homojenizasyonu.',
      'case.1.del': 'Çıktı: CFD Raporu · Akış Görselleri · Optimize CAD',
      'case.2.tag': '03 · CAD API & OTOMASYON',
      'case.2.metric': '%80 Süre Kazanımı',
      'case.2.title': 'Parametrik Montaj Konfigüratörü & Otomatik BOM Eklentisi',
      'case.2.desc': 'SOLIDWORKS / Siemens NX ortamında varyant parça üretimi, otomatik teknik resim çıktısı ve ERP uyumlu malzeme listesi (BOM) aktarımı.',
      'case.2.del': 'Çıktı: C# / Python Eklentisi · Kaynak Kod · Dokümantasyon',
      'wf.eyebrow': 'NASIL ÇALIŞIYORUZ?',
      'wf.title': 'Tekliften Teknik Teslimata 4 Adımlı Süreç',
      'wf.0.t': 'NDA & Veri Alımı',
      'wf.0.d': 'Karşılıklı gizlilik sözleşmesi, teknik isterler ve STEP / Native CAD dosyalarının alınması.',
      'wf.1.t': 'Modelleme & Mesh',
      'wf.1.d': 'Parametrik 3D tasarım, geometri iyileştirme, sınır koşulları ve mesh bağımsızlık kurulumu.',
      'wf.2.t': 'Çözüm & Doğrulama',
      'wf.2.d': 'ANSYS FEA/CFD çözümü, yakınsama kontrolleri ve tasarım revizyon döngüleri.',
      'wf.3.t': 'Rapor & CAD Teslimi',
      'wf.3.d': 'Revize 3D CAD paketleri, ISO/GD&T teknik resimler ve detaylı mühendislik raporu teslimi.',
      'stack.barLabel': 'PLATFORMLAR',
      'approach.eyebrow': 'ÇALIŞMA STANDARTLARIMIZ',
      'approach.title': 'Tasarım, Analiz ve Doğrulama Odaklı Çalışma',
      'approach.cta': 'İletişime Geçin',
      'acc.0.t': 'Yalnızca Mühendislik ve Yazılım Hizmeti',
      'acc.0.d': 'Firmamızda fiziksel imalat bulunmaz. Tüm kaynağımızı 3D CAD modelleme, ANSYS FEA/CFD analizleri, teknik resim hazırlama ve mühendislik yazılımlarına ayırıyoruz.',
      'acc.1.t': 'Standartlara Uygun Dokümantasyon ve Raporlama',
      'acc.1.d': 'Her FEA/CFD analizinde mesh kalitesi, sınır koşulları ve yakınsama kontrolleri raporlanır; 2D/3D teknik dokümantasyon ISO 2768 ve ASME GD&T kurallarına uygun teslim edilir.',
      'acc.2.t': 'CAD Otomasyonu ve Gizlilik (NDA)',
      'acc.2.d': 'Özel CAD API eklentileriyle tekrarlayan tasarım iş yükünü azaltıyor, tüm müşteri verilerini karşılıklı gizlilik sözleşmesi (NDA) kapsamında koruyoruz.',
      'faq.eyebrow': 'SIKÇA SORULAN SORULAR',
      'faq.title': 'Teknik Süreç, Gizlilik ve Teslimat',
      'faq.desc': 'Ar-Ge ve satın alma ekiplerinin proje başlangıcında en sık sorduğu sorulara doğrudan teknik yanıtlar.',
      'faq.pdfCta': 'Yetkinlik Dosyasını İndir (PDF)',
      'faq.0.q': 'Gizlilik (NDA) ve fikri mülkiyet (IP) nasıl korunuyor?',
      'faq.0.a': 'Talep edilmesi halinde ilk teknik dosya paylaşımından önce karşılıklı Gizlilik Sözleşmesi (Mutual NDA) imzalanır. CAD modelleriniz ve analiz verileriniz hiçbir üçüncü tarafla paylaşılmaz; proje tamamlandığında talebiniz üzerine kalıcı olarak silinir.',
      'faq.1.q': 'Tipik 3D CAD, FEA veya CFD projelerinin teslim süresi nedir?',
      'faq.1.a': 'Standart parça modelleme veya tekil yapısal/akış analizleri temiz CAD alımından itibaren ortalama 3–10 iş gününde tamamlanır. Çoklu tasarım optimizasyonu veya özel CAD API projeleri aşamalı teslim takvimiyle yürütülür.',
      'faq.2.q': 'Bir analiz veya tasarım projesine başlamak için hangi veriler gerekir?',
      'faq.2.a': 'Mevcut 3D CAD geometrisi (STEP, IGES, Parasolid veya native CAD), malzeme özellikleri, çalışma yükleri/sıcaklık/akış sınır koşulları ve hedef performans kriterleri yeterlidir. Geometriniz yoksa teknik eskizden 3D modelleme ile başlayabiliriz.',
      'faq.3.q': 'Mevcut CAD/PLM yazılım ortamımıza uyum sağlıyor musunuz?',
      'faq.3.a': 'Evet. CATIA, Siemens NX, SOLIDWORKS, AutoCAD ve ANSYS ekosistemlerinde hem native hem nötr (STEP, Parasolid, IGES, DWG) formatlarla çalışıyor; kurum içi klasörleme ve teknik resim şablonlarınıza birebir uyumlu teslimat yapıyoruz.',
      'faq.4.q': 'Fiziksel imalat veya prototip üretimi de yapıyor musunuz?',
      'faq.4.a': 'Hayır. Fiziksel imalat yapmıyoruz; tüm odağımız 3D CAD tasarım, FEA/CFD sayısal doğrulama, üretime hazır ISO/GD&T teknik dokümantasyon ve özel mühendislik yazılımlarıdır.',
      'contact.eyebrow': 'İLETİŞİM',
      'contact.title': 'Projeniz İçin Teklif Alın',
      'contact.desc': '3D CAD modelleme, ANSYS FEA/CFD analizi veya özel yazılım ihtiyaçlarınız için proje özetinizi iletin. 24 saat içinde teknik değerlendirme ile dönüş yapıyoruz.',
      'contact.emailLabel': 'KURUMSAL E-POSTA',
      'contact.slaLabel': 'TEKNİK DEĞERLENDİRME SÜRESİ',
      'contact.slaVal': '24 Saat İçinde Mühendislik Dönüşü',
      'contact.scopeLabel': 'HİZMET MODELİ',
      'contact.scopeVal': 'Türkiye & Uluslararası Uzaktan Mühendislik Hizmeti',
      'contact.fmt': 'DESTEKLENEN FORMATLAR',
      'contact.nda': 'GİZLİLİK',
      'contact.ndaVal': 'Tüm projelerde karşılıklı NDA sözleşmesi uygulanır.',
      'contact.capLabel': 'KURUMSAL BROŞÜR',
      'contact.capLink': 'Mühendislik Yetkinlik Dosyası (Görüntüle / PDF)',
      'form.title': 'Teknik Teklif Formu',
      'form.p0': '3D CAD',
      'form.p1': 'FEA Analiz',
      'form.p2': 'CFD Analiz',
      'form.p3': 'Yazılım / API',
      'form.name': 'Ad Soyad / Firma',
      'form.namePh': 'Adınız ve firma adı',
      'form.email': 'Kurumsal E-posta',
      'form.emailPh': 'ad@firma.com',
      'form.software': 'Tercih Edilen Platform',
      'form.opt0': 'Echyb Önerisi',
      'form.opt6': 'Özel Yazılım / CAD API',
      'form.file': 'Teknik Dosya Eki (Opsiyonel · Maks. 5 MB)',
      'form.message': 'Proje Özeti',
      'form.msgPh': 'Tasarım, analiz türü, hedef teslim süresi veya büyük CAD dosya linkinizi yazın...',
      'form.kvkkLink': 'KVKK Aydınlatma Metni',
      'form.consentMid': ' ve ',
      'form.ndaLink': 'Gizlilik & NDA Politikası',
      'form.consentEnd': ' kapsamında proje verilerimin teklif değerlendirmesi amacıyla işlenmesini onaylıyorum.',
      'form.submit': 'Teklif Talebi Gönder',
      'footer.sub': 'MÜHENDİSLİK & YAZILIM',
      'footer.platforms': 'Platformlar',
      'footer.s0': '3D Tasarım & CAD',
      'footer.s1': 'FEA Yapısal Analiz',
      'footer.s2': 'CFD Akışkanlar Analizi',
      'footer.s3': 'Mühendislik Yazılımları',
      'footer.l0': 'CAD Katı Görüntüleyici',
      'footer.l1': 'FEA & Termal Analiz',
      'footer.l2': 'CFD Akış Simülasyonu',
      'footer.about': 'Hakkımızda',
      'footer.cases': 'Vaka Örnekleri & Süreç',
      'footer.faq': 'Sıkça Sorulan Sorular',
      'footer.capStmt': 'Yetkinlik Dosyası (PDF)',
      'footer.contactNda': 'İletişim & NDA',
      'footer.quote': 'Teklif Talebi',
      'footer.copy': '© 2026 ECHYB Mühendislik & Yazılım. Tüm hakları saklıdır.',
      'footer.ndaPolicy': 'Gizlilik & NDA Politikası',
      'footer.kvkk': 'KVKK Aydınlatma Metni',
      'footer.cookies': 'Çerez Politikası',
      'modal.cta': 'Bu Alanda Teklif Al'
    },
    en: {
      'meta.title': 'ECHYB — 3D CAD Design, FEA/CFD Analysis & Engineering Software',
      'meta.desc': 'Echyb provides 3D CAD modeling, ANSYS FEA and CFD engineering simulations (CATIA, Siemens NX, SOLIDWORKS, AutoCAD), and custom CAD API software.',
      'a11y.skip': 'Skip to Content',
      'nav.about': 'Corporate',
      'nav.solutions': 'Solutions',
      'nav.lab': '3D Simulation',
      'nav.process': 'Deliverables & Process',
      'nav.contact': 'Contact',
      'hero.headline': '3D Design, Engineering Analysis\nand Software Solutions',
      'hero.explore': 'Explore',
      'hero.try3d': '3D Simulation',
      'hero.skip': 'SKIP',
      'about.eyebrow': 'ABOUT US',
      'about.statement': 'Echyb is an engineering firm specialized in 3D CAD modeling, ANSYS-based FEA and CFD simulations, and custom engineering software. We focus strictly on design and numerical validation rather than physical manufacturing.',
      'about.m1': 'ISO / GD&T Design Precision',
      'about.m2': 'ANSYS Numerical Simulation',
      'about.ndaVal': '100% NDA',
      'about.m3': 'Confidentiality & Data Security',
      'about.cta': 'Our Solutions',
      'about.capPdf': 'Capability Statement (PDF)',
      'sec.0.t': 'Aerospace & Defense',
      'sec.0.d': 'Turbomachinery, high-temp superalloys, and structural validation',
      'sec.1.t': 'Automotive & E-Mobility',
      'sec.1.d': 'Battery cooling (CHT), chassis strength, and topology optimization',
      'sec.2.t': 'Energy & Turbomachinery',
      'sec.2.d': 'Heat exchangers, pump/fan CFD flow, and pressure-drop analysis',
      'sec.3.t': 'Industrial Machinery',
      'sec.3.d': 'Complex 3D assemblies, ISO/GD&T drawings, and CAD API automation',
      'solutions.eyebrow': 'SOLUTIONS',
      'solutions.title': 'Design, Analysis & Software Services',
      'solutions.cta': 'Get a Quote',
      'srv.0.pill': '3D CAD MODELING',
      'srv.0.title': 'Parametric 3D Design, Assemblies & Technical Drawings',
      'srv.0.desc': '3D modeling, surfacing, reverse engineering, and ISO/GD&T drawing packages for mechanical systems.',
      'srv.1.pill': 'FEA / CAE',
      'srv.1.title': 'Structural Strength & Topology Optimization',
      'srv.1.desc': 'Static, non-linear contact, fatigue, modal vibration, and thermal stress analyses.',
      'srv.2.pill': 'CFD ANALYSIS',
      'srv.2.title': 'Fluid Dynamics & Thermal Management',
      'srv.2.desc': 'Aerodynamics, heat exchanger, turbomachinery, and multiphase flow simulations.',
      'srv.3.pill': 'SOFTWARE & AUTOMATION',
      'srv.3.title': 'CAD Automation & Custom Engineering Software',
      'srv.3.desc': 'API add-ins for SOLIDWORKS, Siemens NX, and CATIA, automated BOM generation, calculators, and web software.',
      'lab.eyebrow': '3D SIMULATION ENVIRONMENT',
      'lab.title': 'Interactive CAD, FEA, Thermal & CFD Workbench',
      'lab.loading': 'Loading 3D CAE Engine...',
      'lab.mTurbine': 'Axial Turbine',
      'lab.mBracket': 'Structural Bracket',
      'lab.modeCad': 'CAD Solid',
      'lab.modeFea': 'FEA Stress',
      'lab.modeThermal': 'Thermal (°C)',
      'lab.modeCfd': 'CFD Flow',
      'lab.treeTitle': 'MODEL TREE',
      'lab.partsLabel': 'Components',
      'lab.bcVectors': 'Load & BC Vectors',
      'lab.matLabel': 'Material Library',
      'mat.inconel': 'Inconel 718 (Superalloy)',
      'mat.titanium': 'Ti-6Al-4V (Grade 5)',
      'mat.al7075': 'Al 7075-T6 (Aerospace)',
      'mat.steel4340': 'AISI 4340 (Alloy Steel)',
      'lab.propYield': 'Yield (σy)',
      'lab.propModulus': 'Modulus (E)',
      'lab.propDensity': 'Density (ρ)',
      'lab.propMass': 'Mass',
      'lab.sectionCut': 'Live Section Cut (X-Plane)',
      'lab.reset': 'Reset',
      'lab.btnWire': 'Mesh Wireframe',
      'lab.btnExplode': 'Explode View',
      'lab.btnSpin': 'Auto-Spin',
      'lab.solverTitle': 'SOLVER & RESULTS',
      'lab.tempLabel': 'Operating Temp.',
      'lab.k1': 'MAX VON MISES',
      'lab.k2': 'SAFETY FACTOR',
      'lab.k3': 'DEFORMATION',
      'lab.k4': 'PEAK TEMP.',
      'lab.chartTitle': 'Stress / Load Curve',
      'lab.cta': 'Request Analysis',
      'cases.eyebrow': 'REPRESENTATIVE DELIVERABLES · NDA ANONYMIZED',
      'cases.title': 'Deliverable Scope & Sample Case Studies',
      'cases.sub': 'Client identities remain confidential under NDA; every project delivers revised 3D CAD, technical drawings, and a verification report.',
      'case.0.tag': '01 · FEA & THERMAL VALIDATION',
      'case.0.metric': '18% Mass Reduction',
      'case.0.title': 'Turbomachinery Rotor Disk — Strength & Fatigue Optimization',
      'case.0.desc': 'Topology optimization and safety factor validation (SF ≥ 2.1) for an Inconel 718 rotor under 22,000 RPM centrifugal and thermal loads.',
      'case.0.del': 'Output: Revised STEP · ANSYS Report · ISO/GD&T Drawings',
      'case.1.tag': '02 · CFD & THERMAL MANAGEMENT',
      'case.1.metric': '−24% Pressure Drop',
      'case.1.title': 'Heat Exchanger Manifold — Flow Distribution & CHT Optimization',
      'case.1.desc': 'Eliminating recirculation zones and balancing channel flow uniformity using ANSYS Fluent k-ω SST and Conjugate Heat Transfer.',
      'case.1.del': 'Output: CFD Report · Flow Plots · Optimized CAD',
      'case.2.tag': '03 · CAD API & AUTOMATION',
      'case.2.metric': '80% Time Saved',
      'case.2.title': 'Parametric Assembly Configurator & Automated BOM Add-in',
      'case.2.desc': 'Automated variant part generation, drawing creation, and ERP-ready BOM export inside SOLIDWORKS and Siemens NX.',
      'case.2.del': 'Output: C# / Python Add-in · Source Code · Documentation',
      'wf.eyebrow': 'HOW WE WORK',
      'wf.title': '4-Step Process from Proposal to Technical Delivery',
      'wf.0.t': 'NDA & Data Intake',
      'wf.0.d': 'Mutual NDA execution, technical requirements review, and STEP / Native CAD file intake.',
      'wf.1.t': 'Modeling & Meshing',
      'wf.1.d': 'Parametric 3D modeling, geometry cleanup, boundary conditions, and mesh independence setup.',
      'wf.2.t': 'Solving & Validation',
      'wf.2.d': 'ANSYS FEA/CFD simulation, residual convergence checks, and design revision iterations.',
      'wf.3.t': 'Report & CAD Delivery',
      'wf.3.d': 'Delivery of revised 3D CAD assemblies, ISO/GD&T drawings, and detailed engineering reports.',
      'stack.barLabel': 'PLATFORMS',
      'approach.eyebrow': 'OUR STANDARDS',
      'approach.title': 'Focused on Design, Analysis and Verification',
      'approach.cta': 'Contact Us',
      'acc.0.t': 'Dedicated Engineering & Software Only',
      'acc.0.d': 'We do not perform physical manufacturing. All engineering resources are dedicated strictly to 3D CAD, ANSYS FEA/CFD simulations, drafting, and software.',
      'acc.1.t': 'Standards-Compliant Documentation & Reporting',
      'acc.1.d': 'Every FEA/CFD study includes mesh quality, boundary condition, and convergence verification alongside ISO 2768 / ASME GD&T drawings.',
      'acc.2.t': 'CAD Automation & Mutual NDA Protection',
      'acc.2.d': 'Custom CAD API tools reduce repetitive modeling effort while mutual NDA agreements protect all project data.',
      'faq.eyebrow': 'FREQUENTLY ASKED QUESTIONS',
      'faq.title': 'Technical Process, IP Security & Delivery',
      'faq.desc': 'Direct engineering answers to the most common R&D and procurement onboarding questions.',
      'faq.pdfCta': 'Download Capability Statement (PDF)',
      'faq.0.q': 'How do you protect confidentiality (NDA) and intellectual property (IP)?',
      'faq.0.a': 'Upon request, we execute a Mutual NDA prior to any file transfer. All client CAD geometries and simulation datasets remain strictly confidential, are never shared with third parties, and can be permanently purged upon project completion.',
      'faq.1.q': 'What is the typical turnaround time for 3D CAD, FEA, or CFD projects?',
      'faq.1.a': 'Standard part modeling or single-physics structural/flow studies typically take 3–10 business days after receiving clean CAD inputs. Multi-iteration optimization or custom CAD API tools follow a milestone delivery schedule.',
      'faq.2.q': 'What inputs are required to start an analysis or design project?',
      'faq.2.a': 'Existing 3D CAD geometry (STEP, IGES, Parasolid, or native format), material specifications, operating loads/thermal/flow boundary conditions, and performance criteria. If CAD does not exist yet, we can start from technical sketches.',
      'faq.3.q': 'Can you align with our existing internal CAD/PLM environment?',
      'faq.3.a': 'Yes. We work across CATIA, Siemens NX, SOLIDWORKS, AutoCAD, and ANSYS in both native and neutral (STEP, Parasolid, IGES, DWG) formats, matching your drawing templates and naming conventions.',
      'faq.4.q': 'Do you provide physical manufacturing or prototyping?',
      'faq.4.a': 'No. We do not perform physical manufacturing—all engineering capacity is dedicated exclusively to 3D CAD design, ANSYS FEA/CFD verification, ISO/GD&T drawing packages, and custom engineering software.',
      'contact.eyebrow': 'CONTACT',
      'contact.title': 'Request a Proposal',
      'contact.desc': 'Share a brief overview of your 3D CAD, ANSYS FEA/CFD, or software requirements. We respond within 24 hours with a technical evaluation.',
      'contact.emailLabel': 'CORPORATE EMAIL',
      'contact.slaLabel': 'TECHNICAL EVALUATION SLA',
      'contact.slaVal': 'Engineering Response Within 24 Hours',
      'contact.scopeLabel': 'SERVICE COVERAGE',
      'contact.scopeVal': 'Türkiye & Remote Engineering Worldwide',
      'contact.fmt': 'SUPPORTED FORMATS',
      'contact.nda': 'CONFIDENTIALITY',
      'contact.ndaVal': 'Mutual NDA applies to all projects.',
      'contact.capLabel': 'CORPORATE BROCHURE',
      'contact.capLink': 'Engineering Capability Statement (View / PDF)',
      'form.title': 'Technical Proposal Form',
      'form.p0': '3D CAD',
      'form.p1': 'FEA Analysis',
      'form.p2': 'CFD Analysis',
      'form.p3': 'Software / API',
      'form.name': 'Full Name / Company',
      'form.namePh': 'Your name and company',
      'form.email': 'Corporate Email',
      'form.emailPh': 'name@company.com',
      'form.software': 'Preferred Platform',
      'form.opt0': 'Echyb Recommendation',
      'form.opt6': 'Custom Software / CAD API',
      'form.file': 'Technical Attachment (Optional · Max 5 MB)',
      'form.message': 'Project Brief',
      'form.msgPh': 'Describe your design/analysis scope, timeline, or paste a cloud link for large CAD files...',
      'form.kvkkLink': 'KVKK / Privacy Notice',
      'form.consentMid': ' and ',
      'form.ndaLink': 'Confidentiality & NDA Policy',
      'form.consentEnd': ' — I consent to processing my inquiry details for technical proposal evaluation.',
      'form.submit': 'Send Proposal Request',
      'footer.sub': 'ENGINEERING & SOFTWARE',
      'footer.platforms': 'Platforms',
      'footer.s0': '3D Design & CAD',
      'footer.s1': 'FEA Structural Analysis',
      'footer.s2': 'CFD Fluid Analysis',
      'footer.s3': 'Engineering Software',
      'footer.l0': 'CAD Solid Viewer',
      'footer.l1': 'FEA & Thermal Analysis',
      'footer.l2': 'CFD Flow Simulation',
      'footer.about': 'About Us',
      'footer.cases': 'Case Studies & Process',
      'footer.faq': 'Frequently Asked Questions',
      'footer.capStmt': 'Capability Statement (PDF)',
      'footer.contactNda': 'Contact & NDA',
      'footer.quote': 'Request Proposal',
      'footer.copy': '© 2026 ECHYB Engineering & Software. All rights reserved.',
      'footer.ndaPolicy': 'Confidentiality & NDA Policy',
      'footer.kvkk': 'KVKK / Privacy Notice',
      'footer.cookies': 'Cookie Policy',
      'modal.cta': 'Request Quote in This Area'
    }
  };

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];

    document.title = dict['meta.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (!dict[k]) return;
      if (k === 'hero.headline') el.innerHTML = dict[k].replace('\n', '<br />');
      else if (k === 'about.statement') splitAboutWords(dict[k]);
      else el.textContent = dict[k];
    });

    // Placeholders
    const qName = document.getElementById('qName');
    const qEmail = document.getElementById('qEmail');
    const qMsg = document.getElementById('qMsg');
    if (qName) qName.placeholder = dict['form.namePh'];
    if (qEmail) qEmail.placeholder = dict['form.emailPh'];
    if (qMsg) qMsg.placeholder = dict['form.msgPh'];

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
    document.querySelectorAll('.drawer-lang').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    setHeroSlide(activeSlide);
    if (activeDetailIdx !== null) openDetailModal(activeDetailIdx);
    if (activeLegalKey !== null) openLegalModal(activeLegalKey);
    if (typeof workbenchLangRefresh === 'function') workbenchLangRefresh();
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => setLanguage(currentLang === 'tr' ? 'en' : 'tr'));
  }
  document.querySelectorAll('.drawer-lang').forEach((b) => {
    b.addEventListener('click', () => setLanguage(b.getAttribute('data-lang')));
  });

  /* ------------------------------------------------------------------------
     8. Real Quote Form Submission (FormSubmit AJAX + File Validation + Mailto Fallback)
     ------------------------------------------------------------------------ */
  const servicePills = Array.from(document.querySelectorAll('.s-pill'));
  const qService = document.getElementById('qService');
  servicePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      servicePills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (qService) qService.value = pill.getAttribute('data-val') || '';
    });
  });

  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');
  const quoteSubmitBtn = document.getElementById('quoteSubmitBtn');
  const quoteSubmitText = document.getElementById('quoteSubmitText');

  if (quoteForm && formStatus) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = quoteForm.name.value.trim();
      const email = quoteForm.email.value.trim();
      const msg = quoteForm.message.value.trim();
      const platform = quoteForm.platform.value;
      const service = qService ? qService.value : '3D CAD Modelleme';
      const consent = document.getElementById('qConsent');
      const fileInput = document.getElementById('qFile');

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
        formStatus.style.color = '#f87171';
        formStatus.textContent =
          currentLang === 'tr'
            ? 'Lütfen ad/firma, geçerli kurumsal e-posta ve proje özeti alanlarını doldurun.'
            : 'Please fill in your name/company, a valid corporate email, and project brief.';
        return;
      }

      if (consent && !consent.checked) {
        formStatus.style.color = '#f87171';
        formStatus.textContent =
          currentLang === 'tr'
            ? 'Devam etmek için KVKK ve Gizlilik & NDA onay kutusunu işaretleyin.'
            : 'Please accept the Privacy & NDA notice checkbox before submitting.';
        return;
      }

      const attachedFile = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
      if (attachedFile && attachedFile.size > 5 * 1024 * 1024) {
        formStatus.style.color = '#f87171';
        formStatus.textContent =
          currentLang === 'tr'
            ? 'Dosya boyutu 5 MB sınırını aşıyor. Daha büyük CAD dosyaları için paylaşım linkini proje özetine ekleyebilirsiniz.'
            : 'Attachment exceeds the 5 MB limit. For larger CAD assemblies, please paste a cloud link in your project brief.';
        return;
      }

      if (quoteSubmitBtn) quoteSubmitBtn.disabled = true;
      if (quoteSubmitText) quoteSubmitText.textContent = currentLang === 'tr' ? 'Gönderiliyor...' : 'Sending...';
      formStatus.style.color = '#94a3b8';
      formStatus.textContent =
        currentLang === 'tr'
          ? 'Teknik talebiniz echyb@echyb.com adresine iletiliyor...'
          : 'Delivering your request to echyb@echyb.com...';

      try {
        let res;
        if (attachedFile) {
          const formData = new FormData(quoteForm);
          formData.set('_subject', `[ECHYB Teklif] ${service} — ${name}`);
          formData.set('_replyto', email);
          res = await fetch('https://formsubmit.co/ajax/echyb@echyb.com', {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: formData
          });
        } else {
          res = await fetch('https://formsubmit.co/ajax/echyb@echyb.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              service,
              name,
              email,
              platform,
              message: msg,
              kvkk_nda_consent: 'Onaylandı',
              _subject: `[ECHYB Teklif] ${service} — ${name}`,
              _replyto: email,
              _template: 'table',
              _captcha: 'false'
            })
          });
        }

        const data = await res.json().catch(() => ({}));
        const msgText = String((data && data.message) || '');
        const isActivation = /activat/i.test(msgText);

        if (isActivation) {
          formStatus.style.color = '#38bdf8';
          formStatus.textContent =
            currentLang === 'tr'
              ? 'FormSubmit aktivasyon e-postası echyb@echyb.com (Zoho Mail) adresine gönderildi. Gelen kutusu ve Spam/Gereksiz klasörünü kontrol edip aktivasyon linkine tıklayın.'
              : 'FormSubmit activation email was sent to echyb@echyb.com. Please check your Inbox and Spam folder and click the activation link.';
          return;
        }

        if (!res.ok || data.success === false || data.success === 'false') {
          throw new Error(msgText || `HTTP ${res.status}`);
        }

        formStatus.style.color = '#34d399';
        formStatus.textContent =
          currentLang === 'tr'
            ? '✓ Talebiniz echyb@echyb.com adresine iletildi. 24 saat içinde teknik değerlendirme ile dönüş yapılacaktır.'
            : '✓ Your request has been sent to echyb@echyb.com. We will respond within 24 hours with a technical evaluation.';
        quoteForm.reset();
        servicePills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
        if (qService) qService.value = '3D CAD Modelleme';
      } catch (_err) {
        const mailSubject = encodeURIComponent(`[ECHYB Teklif] ${service} — ${name}`);
        const mailBody = encodeURIComponent(
          `Ad / Firma: ${name}\nE-posta: ${email}\nHizmet: ${service}\nPlatform: ${platform}\n\nProje Özeti:\n${msg}`
        );
        const mailtoHref = `mailto:echyb@echyb.com?subject=${mailSubject}&body=${mailBody}`;

        formStatus.style.color = '#fbbf24';
        formStatus.innerHTML =
          currentLang === 'tr'
            ? `Bağlantı engellendi veya zaman aşımına uğradı. Talebinizi doğrudan e-posta ile göndermek için <a href="${mailtoHref}">buraya tıklayın (echyb@echyb.com)</a>.`
            : `Connection could not reach the form endpoint. Click to send directly via email: <a href="${mailtoHref}">echyb@echyb.com</a>.`;
      } finally {
        if (quoteSubmitBtn) quoteSubmitBtn.disabled = false;
        if (quoteSubmitText) quoteSubmitText.textContent = i18n[currentLang]['form.submit'];
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. THREE.JS MULTI-PHYSICS CAE WORKBENCH (Lazy-Loaded for Instant LCP)
     ------------------------------------------------------------------------ */
  const container = document.getElementById('webglContainer');
  const labSection = document.getElementById('laboratuvar');
  const wbLoadingOverlay = document.getElementById('wbLoadingOverlay');
  let threeLoaded = false;

  function loadThreeAndInit() {
    if (threeLoaded || !container) return;
    threeLoaded = true;
    if (typeof window.THREE !== 'undefined') {
      initWorkbench();
      return;
    }
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    sc.async = true;
    sc.onload = () => initWorkbench();
    sc.onerror = () => {
      if (wbLoadingOverlay) {
        wbLoadingOverlay.textContent = currentLang === 'tr' ? '3D WebGL yüklenemedi.' : '3D WebGL failed to load.';
      }
    };
    document.head.appendChild(sc);
  }

  if (labSection && 'IntersectionObserver' in window) {
    const labObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          labObs.disconnect();
          loadThreeAndInit();
        }
      },
      { rootMargin: '500px 0px' }
    );
    labObs.observe(labSection);
  } else {
    loadThreeAndInit();
  }

  document.querySelectorAll('a[href="#laboratuvar"]').forEach((link) => {
    link.addEventListener('click', loadThreeAndInit);
  });

  function initWorkbench() {
    if (!container || typeof THREE === 'undefined') return;
    if (wbLoadingOverlay) wbLoadingOverlay.classList.add('is-ready');

  const MATERIALS = {
    inconel: { name: 'Inconel 718', yield: 1035, E: 205, density: 8.19, k: 11.4, maxT: 700, hex: 0x9faab8, metal: 0.9, rough: 0.22 },
    titanium: { name: 'Ti-6Al-4V', yield: 880, E: 114, density: 4.43, k: 6.7, maxT: 480, hex: 0x8e9bab, metal: 0.86, rough: 0.26 },
    al7075: { name: 'Al 7075-T6', yield: 503, E: 71.7, density: 2.81, k: 130, maxT: 220, hex: 0xcbd5e1, metal: 0.92, rough: 0.17 },
    steel4340: { name: 'AISI 4340', yield: 710, E: 205, density: 7.85, k: 44.5, maxT: 450, hex: 0x737d8c, metal: 0.88, rough: 0.28 }
  };

  // Renderer & Scene
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, container.clientWidth / container.clientHeight, 0.1, 100);
  let camDistance = 5.6;
  camera.position.set(0, 1.15, camDistance);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.localClippingEnabled = true;
  container.insertBefore(renderer.domElement, container.firstChild);

  // Studio Environment Map for Metallic Reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0f17);
  const panelGeo = new THREE.PlaneGeometry(8, 8);
  const topPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
  topPanel.position.set(0, 6, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);
  const sideBlue = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
  sideBlue.position.set(-6, 1, 2);
  sideBlue.rotation.y = Math.PI / 2;
  envScene.add(sideBlue);
  const sideWarm = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide }));
  sideWarm.position.set(6, -1, -2);
  sideWarm.rotation.y = -Math.PI / 2;
  envScene.add(sideWarm);
  scene.environment = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();

  // Studio Lights & Reference Grid
  scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 0.65));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
  rimLight.position.set(-6, 2, -5);
  scene.add(rimLight);

  const floorGrid = new THREE.GridHelper(11, 28, 0x263142, 0x131922);
  floorGrid.position.y = -2.15;
  scene.add(floorGrid);

  const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 2.4);

  const matPrimary = new THREE.MeshStandardMaterial({
    color: 0x9faab8,
    metalness: 0.9,
    roughness: 0.22,
    clippingPlanes: [clipPlane],
    clipShadows: true,
    side: THREE.DoubleSide
  });
  const matSecondary = new THREE.MeshStandardMaterial({
    color: 0xbfc8d4,
    metalness: 0.92,
    roughness: 0.17,
    clippingPlanes: [clipPlane],
    side: THREE.DoubleSide
  });
  const matDarkAlloy = new THREE.MeshStandardMaterial({
    color: 0x455060,
    metalness: 0.85,
    roughness: 0.3,
    clippingPlanes: [clipPlane],
    side: THREE.DoubleSide
  });
  const matPhysics = new THREE.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.25,
    roughness: 0.42,
    clippingPlanes: [clipPlane],
    side: THREE.DoubleSide
  });
  const matCFDGhost = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.4,
    roughness: 0.2,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    clippingPlanes: [clipPlane],
    side: THREE.DoubleSide
  });
  const wireLineMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.34,
    clippingPlanes: [clipPlane]
  });

  function mapFEAColor(norm, outColor) {
    const t = Math.max(0, Math.min(1, norm));
    if (t < 0.25) {
      const k = t / 0.25;
      outColor.setRGB(0.08, 0.28 + k * 0.42, 0.88 + k * 0.08);
    } else if (t < 0.52) {
      const k = (t - 0.25) / 0.27;
      outColor.setRGB(0.06 + k * 0.08, 0.72 + k * 0.16, 0.96 - k * 0.56);
    } else if (t < 0.78) {
      const k = (t - 0.52) / 0.26;
      outColor.setRGB(0.14 + k * 0.82, 0.88 - k * 0.22, 0.4 - k * 0.34);
    } else {
      const k = (t - 0.78) / 0.22;
      outColor.setRGB(0.96, 0.66 - k * 0.54, 0.06 + k * 0.08);
    }
  }

  function mapThermalColor(norm, outColor) {
    const t = Math.max(0, Math.min(1, norm));
    if (t < 0.33) {
      const k = t / 0.33;
      outColor.setRGB(0.12 + k * 0.42, 0.08 + k * 0.05, 0.48 + k * 0.18);
    } else if (t < 0.68) {
      const k = (t - 0.33) / 0.35;
      outColor.setRGB(0.54 + k * 0.44, 0.13 + k * 0.38, 0.66 - k * 0.58);
    } else {
      const k = (t - 0.68) / 0.32;
      outColor.setRGB(0.98, 0.51 + k * 0.46, 0.08 + k * 0.56);
    }
  }

  function paintGeometryField(geo, mode, fieldFn) {
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const col = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const val = fieldFn(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (mode === 'thermal') mapThermalColor(val, col);
      else mapFEAColor(val, col);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.attributes.color.needsUpdate = true;
  }

  const assemblyRoot = new THREE.Group();
  assemblyRoot.rotation.set(0.24, -0.52, 0);
  scene.add(assemblyRoot);

  /* MODEL 1: 24-BLADE SHROUDED AXIAL TURBINE BLISK */
  const turbineRoot = new THREE.Group();
  assemblyRoot.add(turbineRoot);
  const turbineRotor = new THREE.Group();
  turbineRoot.add(turbineRotor);

  const turbineParts = { core: new THREE.Group(), detail: new THREE.Group(), outer: new THREE.Group(), vectors: new THREE.Group(), cfd: new THREE.Group() };
  turbineRotor.add(turbineParts.core, turbineParts.detail);
  turbineRoot.add(turbineParts.outer, turbineParts.vectors, turbineParts.cfd);

  const turbineMeshes = [];
  const turbineEdges = [];

  const tHubGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.26, -0.62), new THREE.Vector2(0.56, -0.62), new THREE.Vector2(0.56, -0.52),
      new THREE.Vector2(0.76, -0.50), new THREE.Vector2(0.80, -0.42), new THREE.Vector2(0.80, 0.42),
      new THREE.Vector2(0.74, 0.50), new THREE.Vector2(0.26, 0.50), new THREE.Vector2(0.26, -0.62)
    ],
    56
  );
  tHubGeo.rotateX(Math.PI / 2);
  const tHubMesh = new THREE.Mesh(tHubGeo, matPrimary);
  tHubMesh.userData = { role: 'core', solidMat: matPrimary, fieldFn: (x, y, z, lf) => Math.min(1, 0.65 + (0.8 - Math.hypot(x, y)) * 0.4 + 0.15 * lf) };
  turbineParts.core.add(tHubMesh);
  turbineMeshes.push(tHubMesh);

  const tConeGroup = new THREE.Group();
  const tConeGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.001, 1.24), new THREE.Vector2(0.24, 1.04), new THREE.Vector2(0.56, 0.72),
      new THREE.Vector2(0.72, 0.50), new THREE.Vector2(0.26, 0.50)
    ],
    48
  );
  tConeGeo.rotateX(Math.PI / 2);
  const tConeMesh = new THREE.Mesh(tConeGeo, matDarkAlloy);
  tConeMesh.userData = { role: 'core', solidMat: matDarkAlloy, fieldFn: (x, y, z, lf) => Math.min(1, 0.25 + (1.25 - z) * 0.35 + lf * 0.15) };
  tConeGroup.add(tConeMesh);
  turbineMeshes.push(tConeMesh);

  const hexBoltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.08, 6);
  hexBoltGeo.rotateX(Math.PI / 2);
  for (let b = 0; b < 10; b++) {
    const a = (b / 10) * Math.PI * 2;
    const bolt = new THREE.Mesh(hexBoltGeo, matSecondary);
    bolt.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.52);
    tConeGroup.add(bolt);
  }
  turbineParts.core.add(tConeGroup);

  const airfoil = new THREE.Shape();
  airfoil.moveTo(-0.22, 0);
  airfoil.quadraticCurveTo(-0.03, 0.088, 0.25, 0.014);
  airfoil.quadraticCurveTo(0.27, 0, 0.24, -0.016);
  airfoil.quadraticCurveTo(-0.02, -0.03, -0.22, 0);

  const bladeGeo = new THREE.ExtrudeGeometry(airfoil, {
    depth: 1.06, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2, steps: 14
  });
  const bp = bladeGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const x = bp.getX(i), y = bp.getY(i), span = bp.getZ(i);
    const twist = span * 0.68;
    const taper = 1.0 - span * 0.18;
    const rx = (x * Math.cos(twist) - y * Math.sin(twist)) * taper;
    const ry = (x * Math.sin(twist) + y * Math.cos(twist)) * taper;
    const sweepZ = Math.sin(span * 1.45) * 0.11;
    bp.setXYZ(i, ry, 0.74 + span, rx + sweepZ);
  }
  bladeGeo.computeVertexNormals();

  for (let i = 0; i < 24; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i / 24) * Math.PI * 2;
    const bm = new THREE.Mesh(bladeGeo, matSecondary);
    bm.userData = {
      role: 'detail',
      solidMat: matSecondary,
      sharedGeo: i > 0,
      fieldFn: (x, y, z, lf) => {
        const spanNorm = Math.max(0, Math.min(1, (y - 0.74) / 1.06));
        return Math.min(1, Math.max(0.06, (1 - spanNorm) * (0.72 + 0.32 * lf) + 0.08 * Math.cos(z * 5)));
      }
    };
    pivot.add(bm);
    turbineParts.detail.add(pivot);
    turbineMeshes.push(bm);
  }

  const tShroudGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(1.86, -0.58), new THREE.Vector2(2.08, -0.58), new THREE.Vector2(2.08, -0.44),
      new THREE.Vector2(1.98, -0.42), new THREE.Vector2(1.98, 0.42), new THREE.Vector2(2.08, 0.44),
      new THREE.Vector2(2.08, 0.56), new THREE.Vector2(1.86, 0.56), new THREE.Vector2(1.84, 0.0),
      new THREE.Vector2(1.86, -0.58)
    ],
    64
  );
  tShroudGeo.rotateX(Math.PI / 2);
  const tShroudMesh = new THREE.Mesh(tShroudGeo, matDarkAlloy);
  tShroudMesh.userData = { role: 'outer', solidMat: matDarkAlloy, fieldFn: (x, y, z, lf) => Math.min(0.65, 0.18 + Math.abs(z) * 0.25 + lf * 0.15) };
  turbineParts.outer.add(tShroudMesh);
  turbineMeshes.push(tShroudMesh);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const origin = new THREE.Vector3(Math.cos(a) * 1.32, Math.sin(a) * 1.32, 1.35);
    turbineParts.vectors.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), origin, 0.55, 0xef4444, 0.16, 0.09));
  }
  const fixedRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.028, 12, 32), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  fixedRing.position.z = -0.64;
  turbineParts.vectors.add(fixedRing);

  const tStreamCurves = [];
  for (let i = 0; i < 24; i++) {
    const baseAngle = (i / 24) * Math.PI * 2;
    const rad = 0.9 + (i % 3) * 0.34;
    const pts = [];
    for (let s = 0; s <= 18; s++) {
      const t = s / 18;
      const z = 2.2 - t * 4.4;
      const swirl = t > 0.36 ? (t - 0.36) * 1.55 : 0;
      const ang = baseAngle + swirl;
      pts.push(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    tStreamCurves.push(curve);
    turbineParts.cfd.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 36, 0.011, 6, false),
        new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0x38bdf8 : i % 3 === 1 ? 0x0284c7 : 0xf59e0b, transparent: true, opacity: 0.48 })
      )
    );
  }
  const T_PARTICLES = 420;
  const tpGeo = new THREE.BufferGeometry();
  const tpArr = new Float32Array(T_PARTICLES * 3);
  const tpMeta = [];
  for (let i = 0; i < T_PARTICLES; i++) {
    tpMeta.push({ cIdx: i % tStreamCurves.length, t: Math.random(), sp: 0.004 + Math.random() * 0.004 });
  }
  tpGeo.setAttribute('position', new THREE.BufferAttribute(tpArr, 3));
  turbineParts.cfd.add(new THREE.Points(tpGeo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.06, transparent: true, opacity: 0.95 })));
  turbineParts.cfd.visible = false;

  /* MODEL 2: AEROSPACE STRUCTURAL CLEVIS BRACKET */
  const bracketRoot = new THREE.Group();
  bracketRoot.visible = false;
  assemblyRoot.add(bracketRoot);

  const bracketParts = { core: new THREE.Group(), detail: new THREE.Group(), outer: new THREE.Group(), vectors: new THREE.Group(), cfd: new THREE.Group() };
  bracketRoot.add(bracketParts.core, bracketParts.detail, bracketParts.outer, bracketParts.vectors, bracketParts.cfd);

  const bracketMeshes = [];
  const bracketEdges = [];

  const basePlateGeo = new THREE.BoxGeometry(2.8, 0.28, 1.85, 20, 4, 14);
  const basePlateMesh = new THREE.Mesh(basePlateGeo, matPrimary);
  basePlateMesh.position.set(0, -0.95, 0);
  basePlateMesh.userData = { role: 'core', solidMat: matPrimary, fieldFn: (x, y, z, lf) => Math.min(1, 0.22 + (1.4 - Math.abs(x)) * 0.28 + lf * 0.15) };
  bracketParts.core.add(basePlateMesh);
  bracketMeshes.push(basePlateMesh);

  const wallShape = new THREE.Shape();
  wallShape.moveTo(-1.18, -0.82);
  wallShape.lineTo(1.18, -0.82);
  wallShape.lineTo(0.62, 0.65);
  wallShape.absarc(0, 0.72, 0.62, 0, Math.PI, false);
  wallShape.lineTo(-1.18, -0.82);

  const boreHole = new THREE.Path();
  boreHole.absarc(0, 0.72, 0.28, 0, Math.PI * 2, true);
  wallShape.holes.push(boreHole);

  const pocketL = new THREE.Path();
  pocketL.moveTo(-0.78, -0.58); pocketL.lineTo(-0.22, -0.58); pocketL.lineTo(-0.34, 0.08); pocketL.lineTo(-0.78, -0.58);
  wallShape.holes.push(pocketL);

  const pocketR = new THREE.Path();
  pocketR.moveTo(0.22, -0.58); pocketR.lineTo(0.78, -0.58); pocketR.lineTo(0.34, 0.08); pocketR.lineTo(0.22, -0.58);
  wallShape.holes.push(pocketR);

  const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
    depth: 0.24, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2, curveSegments: 28
  });

  [-0.56, 0.32].forEach((zOff, idx) => {
    const wm = new THREE.Mesh(wallGeo, matSecondary);
    wm.position.set(0, 0, zOff);
    wm.userData = {
      role: 'detail',
      solidMat: matSecondary,
      sharedGeo: idx > 0,
      fieldFn: (x, y, z, lf) => {
        const dBore = Math.hypot(x, y - 0.72);
        const neckHotspot = Math.exp(-Math.pow(dBore - 0.32, 2) * 5) * 0.92;
        const filletHotspot = Math.exp(-Math.pow(y + 0.78, 2) * 8) * (0.45 + 0.25 * Math.abs(x));
        return Math.min(1, Math.max(0.08, (neckHotspot + filletHotspot) * (0.68 + 0.38 * lf)));
      }
    };
    bracketParts.detail.add(wm);
    bracketMeshes.push(wm);
  });

  const spineGeo = new THREE.BoxGeometry(0.22, 0.92, 0.78, 4, 10, 8);
  const spineMesh = new THREE.Mesh(spineGeo, matPrimary);
  spineMesh.position.set(0, -0.36, 0);
  spineMesh.userData = { role: 'detail', solidMat: matPrimary, fieldFn: (x, y, z, lf) => Math.min(1, 0.45 + (0.2 - y) * 0.2 + lf * 0.25) };
  bracketParts.detail.add(spineMesh);
  bracketMeshes.push(spineMesh);

  const loadPinGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.56, 36);
  loadPinGeo.rotateX(Math.PI / 2);
  const loadPinMesh = new THREE.Mesh(loadPinGeo, matDarkAlloy);
  loadPinMesh.position.set(0, 0.72, 0);
  loadPinMesh.userData = { role: 'outer', solidMat: matDarkAlloy, baseY: 0.72, fieldFn: (x, y, z, lf) => Math.min(1, 0.52 + lf * 0.35) };
  bracketParts.outer.add(loadPinMesh);
  bracketMeshes.push(loadPinMesh);

  const mBoltGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.24, 6);
  const boltCoords = [[-1.12, -0.74, -0.68], [1.12, -0.74, -0.68], [-1.12, -0.74, 0.68], [1.12, -0.74, 0.68]];
  const mBolts = [];
  boltCoords.forEach(([bx, by, bz]) => {
    const mb = new THREE.Mesh(mBoltGeo, matDarkAlloy);
    mb.position.set(bx, by, bz);
    mb.userData = { role: 'outer', solidMat: matDarkAlloy, baseY: by, fieldFn: () => 0.38 };
    bracketParts.outer.add(mb);
    mBolts.push(mb);
    bracketMeshes.push(mb);

    const fixCone = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
    fixCone.position.set(bx, -1.24, bz);
    bracketParts.vectors.add(fixCone);
  });

  [-0.36, 0, 0.36].forEach((zPos) => {
    bracketParts.vectors.add(
      new THREE.ArrowHelper(new THREE.Vector3(0.32, -0.95, 0).normalize(), new THREE.Vector3(-0.32, 1.72, zPos), 0.72, 0xef4444, 0.18, 0.1)
    );
  });

  const bStreamCurves = [];
  for (let i = 0; i < 20; i++) {
    const y0 = -0.8 + (i % 5) * 0.52;
    const z0 = (Math.floor(i / 5) - 1.5) * 0.62;
    const pts = [];
    for (let s = 0; s <= 18; s++) {
      const x = -2.4 + (s / 18) * 4.8;
      const deflect = Math.exp(-(x * x) * 0.9) * (y0 >= -0.2 ? 0.55 : 0.15);
      pts.push(new THREE.Vector3(x, y0 + deflect, z0));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    bStreamCurves.push(curve);
    bracketParts.cfd.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.011, 6, false),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0x0284c7, transparent: true, opacity: 0.48 })
      )
    );
  }
  const B_PARTICLES = 320;
  const bpGeo = new THREE.BufferGeometry();
  const bpArr = new Float32Array(B_PARTICLES * 3);
  const bpMeta = [];
  for (let i = 0; i < B_PARTICLES; i++) {
    bpMeta.push({ cIdx: i % bStreamCurves.length, t: Math.random(), sp: 0.004 + Math.random() * 0.004 });
  }
  bpGeo.setAttribute('position', new THREE.BufferAttribute(bpArr, 3));
  bracketParts.cfd.add(new THREE.Points(bpGeo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.06, transparent: true, opacity: 0.95 })));
  bracketParts.cfd.visible = false;

  function attachEdges(list, edgeStore) {
    list.forEach((m) => {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 26), wireLineMat);
      e.visible = false;
      m.add(e);
      edgeStore.push(e);
    });
  }
  attachEdges(turbineMeshes, turbineEdges);
  attachEdges(bracketMeshes, bracketEdges);

  /* WORKBENCH STATE & PHYSICS SOLVER */
  let activeModel = 'turbine';
  let simMode = 'cad';
  let matKey = 'inconel';
  let turbineRpm = 16500;
  let bracketLoadKN = 75;
  let tempVal = 540;
  let wireframeOn = false;
  let explodedOn = false;
  let autoSpinOn = !prefersReducedMotion;
  let deformAmpIdx = 0;
  const deformAmps = [1, 5, 15];
  let isDragging3D = false;
  let prevX = 0;
  let prevY = 0;
  let targetRotX = 0.24;
  let targetRotY = -0.52;

  const wbMeshMeta = document.getElementById('wbMeshMeta');
  const vpModeLabel = document.getElementById('vpModeLabel');
  const vpStatsLabel = document.getElementById('vpStatsLabel');
  const proLegend = document.getElementById('proLegend');
  const legendUnit = document.getElementById('legendUnit');
  const legendGradient = document.getElementById('legendGradient');
  const legendTicks = document.getElementById('legendTicks');
  const probePill = document.getElementById('probePill');
  const probeTitle = document.getElementById('probeTitle');
  const probeVal = document.getElementById('probeVal');
  const probeCoords = document.getElementById('probeCoords');

  const lblCore = document.getElementById('lblCore');
  const lblDetail = document.getElementById('lblDetail');
  const lblOuter = document.getElementById('lblOuter');
  const chkCore = document.getElementById('chkCore');
  const chkDetail = document.getElementById('chkDetail');
  const chkOuter = document.getElementById('chkOuter');
  const chkVectors = document.getElementById('chkVectors');
  const materialSelect = document.getElementById('materialSelect');
  const mpYield = document.getElementById('mpYield');
  const mpModulus = document.getElementById('mpModulus');
  const mpDensity = document.getElementById('mpDensity');
  const mpMass = document.getElementById('mpMass');
  const clipSlider = document.getElementById('clipSlider');
  const clipStatus = document.getElementById('clipStatus');
  const btnResetClip = document.getElementById('btnResetClip');

  const loadSliderLabel = document.getElementById('loadSliderLabel');
  const loadReadout = document.getElementById('loadReadout');
  const rpmSlider = document.getElementById('rpmSlider');
  const tempSlider = document.getElementById('tempSlider');
  const tempReadout = document.getElementById('tempReadout');

  const kpiStress = document.getElementById('kpiStress');
  const kpiSafety = document.getElementById('kpiSafety');
  const kpiDeform = document.getElementById('kpiDeform');
  const kpiTemp = document.getElementById('kpiTemp');
  const kpi5Label = document.getElementById('kpi5Label');
  const kpi5Val = document.getElementById('kpi5Val');
  const kpi6Label = document.getElementById('kpi6Label');
  const kpi6Val = document.getElementById('kpi6Val');
  const solverStateBadge = document.getElementById('solverStateBadge');
  const stressCurvePath = document.getElementById('stressCurvePath');
  const stressOperatingDot = document.getElementById('stressOperatingDot');
  const yieldLine = document.getElementById('yieldLine');

  const btnWireframe = document.getElementById('btnWireframe');
  const btnExplode = document.getElementById('btnExplode');
  const btnAutoSpin = document.getElementById('btnAutoSpin');
  const btnDeformAmp = document.getElementById('btnDeformAmp');
  const btnResetCam = document.getElementById('btnResetCam');

  let computedMetrics = { maxStress: 412, sf: 2.38, deform: 0.12, flowVel: 142, pressure: 18.4, effectiveYield: 980, natFreq: 418, loadNorm: 0.48, massKg: '14.8' };

  function computePhysics() {
    const mat = MATERIALS[matKey];
    const loadNorm =
      activeModel === 'turbine'
        ? (turbineRpm - 6000) / (28000 - 6000)
        : (bracketLoadKN - 15) / (135 - 15);

    const thermalRatio = Math.max(0, (tempVal - mat.maxT * 0.45) / (mat.maxT * 1.1));
    const effectiveYield = Math.max(mat.yield * 0.35, mat.yield * (1 - thermalRatio * 0.38));

    let maxStress;
    if (activeModel === 'turbine') {
      const rpmRatio = turbineRpm / 16500;
      const densRatio = mat.density / 8.19;
      maxStress = Math.round(375 * densRatio * rpmRatio * rpmRatio + 68 * (tempVal / 540));
    } else {
      maxStress = Math.round(bracketLoadKN * 4.85 + 32 * (tempVal / 540));
    }

    const sf = Math.max(0.45, effectiveYield / Math.max(1, maxStress));
    const deform = (maxStress / (mat.E * 14.5)) * (activeModel === 'turbine' ? 0.85 : 1.35);
    const flowVel = Math.round(activeModel === 'turbine' ? 58 + loadNorm * 185 : 18 + loadNorm * 72);
    const pressure = Number((flowVel * flowVel * 0.00092).toFixed(1));
    const baseVolume = activeModel === 'turbine' ? 1.81 : 0.94;
    const massKg = (baseVolume * mat.density).toFixed(1);
    const baseFreq = activeModel === 'turbine' ? 418 : 286;
    const natFreq = Math.round(baseFreq * Math.sqrt((mat.E / 205) / (mat.density / 8.19)));

    computedMetrics = { maxStress, sf, deform, flowVel, pressure, effectiveYield, natFreq, loadNorm, massKg };
    return computedMetrics;
  }

  function repaintActivePhysicsColors() {
    if (simMode !== 'fea' && simMode !== 'thermal') return;
    const list = activeModel === 'turbine' ? turbineMeshes : bracketMeshes;
    const lf = computedMetrics.loadNorm;
    const tf = (tempVal - 25) / (850 - 25);

    list.forEach((m) => {
      if (m.userData.sharedGeo) return;
      paintGeometryField(m.geometry, simMode, (x, y, z) => {
        if (simMode === 'thermal') {
          if (activeModel === 'turbine') {
            const radial = Math.hypot(x, y);
            return Math.min(1, Math.max(0.08, (0.35 + tf * 0.65) * (0.45 + radial * 0.32 + z * 0.12)));
          }
          return Math.min(1, Math.max(0.08, (0.3 + tf * 0.7) * (0.55 + (y + 1) * 0.25)));
        }
        return m.userData.fieldFn(x, y, z, lf);
      });
    });
  }

  function updateLegend() {
    if (simMode === 'cad') {
      proLegend.classList.remove('visible');
      return;
    }
    proLegend.classList.add('visible');
    let maxV = 600;
    let minV = 0;
    if (simMode === 'fea') {
      legendUnit.textContent = 'MPa';
      maxV = computedMetrics.maxStress;
      legendGradient.style.background = 'linear-gradient(180deg, #ef4444 0%, #f59e0b 25%, #10b981 55%, #0ea5e9 80%, #1d4ed8 100%)';
    } else if (simMode === 'thermal') {
      legendUnit.textContent = '°C';
      maxV = tempVal;
      minV = Math.max(22, Math.round(tempVal * 0.28));
      legendGradient.style.background = 'linear-gradient(180deg, #fef08a 0%, #f97316 32%, #dc2626 62%, #581c87 100%)';
    } else {
      legendUnit.textContent = 'm/s';
      maxV = computedMetrics.flowVel;
      legendGradient.style.background = 'linear-gradient(180deg, #f59e0b 0%, #38bdf8 40%, #0284c7 75%, #1e3a8a 100%)';
    }
    const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => Math.round(minV + (maxV - minV) * f));
    legendTicks.innerHTML = ticks.map((t) => `<span>${t}</span>`).join('');
  }

  function updateStressChart() {
    if (!stressCurvePath || !stressOperatingDot || !yieldLine) return;
    const mat = MATERIALS[matKey];
    const maxScale = Math.max(1150, computedMetrics.maxStress * 1.15);
    const yYield = Math.max(8, Math.min(54, 56 - (computedMetrics.effectiveYield / maxScale) * 48));
    yieldLine.setAttribute('y1', yYield.toFixed(1));
    yieldLine.setAttribute('y2', yYield.toFixed(1));

    let d = '';
    for (let i = 0; i <= 20; i++) {
      const f = i / 20;
      const x = 8 + f * 244;
      const s =
        activeModel === 'turbine'
          ? 375 * (mat.density / 8.19) * Math.pow((6000 + f * 22000) / 16500, 2) + 68 * (tempVal / 540)
          : (15 + f * 120) * 4.85 + 32 * (tempVal / 540);
      const y = Math.max(6, Math.min(55, 56 - (s / maxScale) * 48));
      d += (i === 0 ? 'M' : 'L') + `${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    stressCurvePath.setAttribute('d', d);

    const opX = 8 + computedMetrics.loadNorm * 244;
    const opY = Math.max(6, Math.min(55, 56 - (computedMetrics.maxStress / maxScale) * 48));
    stressOperatingDot.setAttribute('cx', opX.toFixed(1));
    stressOperatingDot.setAttribute('cy', opY.toFixed(1));
  }

  function updateClipStatusText() {
    if (!clipSlider || !clipStatus) return;
    const v = Number(clipSlider.value);
    if (v >= 2.35) {
      clipStatus.textContent = currentLang === 'tr' ? 'Tam Gövde' : 'Full Body';
    } else {
      clipStatus.textContent = currentLang === 'tr' ? `Kesit X = ${v.toFixed(2)} m` : `Section X = ${v.toFixed(2)} m`;
    }
  }

  function updateDeformBtnText() {
    if (!btnDeformAmp) return;
    const mult = deformAmps[deformAmpIdx];
    btnDeformAmp.textContent = currentLang === 'tr' ? `Deformasyon ${mult}×` : `Deformation ${mult}×`;
  }

  function syncWorkbenchUI() {
    const mat = MATERIALS[matKey];
    const m = computePhysics();

    mpYield.textContent = `${mat.yield} MPa`;
    mpModulus.textContent = `${mat.E} GPa`;
    mpDensity.textContent = `${mat.density} g/cm³`;
    mpMass.textContent = `${m.massKg} kg`;

    matPrimary.color.setHex(mat.hex);
    matPrimary.metalness = mat.metal;
    matPrimary.roughness = mat.rough;

    const convWord = currentLang === 'tr' ? 'Yakınsama' : 'Convergence';
    if (activeModel === 'turbine') {
      loadSliderLabel.textContent = currentLang === 'tr' ? 'Çalışma Devri (RPM)' : 'Rotor Speed (RPM)';
      loadReadout.textContent = `${turbineRpm.toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US')} RPM`;
      wbMeshMeta.textContent = `Mesh: 1.84M Tet10 · ${convWord}: 1.0e-6`;
    } else {
      loadSliderLabel.textContent = currentLang === 'tr' ? 'Uygulanan Yük (kN)' : 'Applied Load (kN)';
      loadReadout.textContent = `${bracketLoadKN} kN`;
      wbMeshMeta.textContent = `Mesh: 960K Hex20 · ${convWord}: 1.0e-6`;
    }
    tempReadout.textContent = `${tempVal} °C`;

    kpiStress.textContent = `${m.maxStress} MPa`;
    kpiSafety.textContent = `${m.sf.toFixed(2)}×`;
    kpiSafety.className = m.sf >= 2.0 ? 'sf-ok' : m.sf >= 1.3 ? 'sf-warn' : 'sf-crit';
    kpiDeform.textContent = `${m.deform.toFixed(2)} mm`;
    kpiTemp.textContent = `${tempVal} °C`;

    // Mode-Accurate Bottom KPIs (No CFD velocity/pressure shown in Structural/Thermal modes!)
    if (simMode === 'cfd') {
      kpi5Label.textContent = currentLang === 'tr' ? 'AKIŞ HIZI (CFD)' : 'FLOW VELOCITY (CFD)';
      kpi5Val.textContent = `${m.flowVel} m/s`;
      kpi6Label.textContent =
        activeModel === 'turbine'
          ? (currentLang === 'tr' ? 'BASINÇ DÜŞÜMÜ' : 'PRESSURE DROP')
          : (currentLang === 'tr' ? 'DİNAMİK BASINÇ' : 'DYNAMIC PRESSURE');
      kpi6Val.textContent = `${m.pressure} kPa`;
    } else {
      kpi5Label.textContent = currentLang === 'tr' ? 'ETKİN AKMA (σy)' : 'EFF. YIELD (σy)';
      kpi5Val.textContent = `${Math.round(m.effectiveYield)} MPa`;
      kpi6Label.textContent = currentLang === 'tr' ? '1. DOĞAL FREKANS' : '1ST NATURAL FREQ.';
      kpi6Val.textContent = `${m.natFreq} Hz`;
    }

    if (solverStateBadge) {
      if (m.sf < 1.2) {
        solverStateBadge.textContent = currentLang === 'tr' ? 'KRİTİK YÜK' : 'CRITICAL LOAD';
        solverStateBadge.classList.add('warn');
      } else {
        solverStateBadge.textContent = currentLang === 'tr' ? 'YAKINSADI' : 'CONVERGED';
        solverStateBadge.classList.remove('warn');
      }
    }

    updateClipStatusText();
    updateDeformBtnText();
    repaintActivePhysicsColors();
    updateLegend();
    updateStressChart();
  }

  function applySimMode(mode) {
    simMode = mode;
    const meshes = activeModel === 'turbine' ? turbineMeshes : bracketMeshes;
    const edges = activeModel === 'turbine' ? turbineEdges : bracketEdges;
    const parts = activeModel === 'turbine' ? turbineParts : bracketParts;

    const showWire = wireframeOn || mode === 'fea';
    edges.forEach((e) => (e.visible = showWire));

    meshes.forEach((m) => {
      if (mode === 'cad') m.material = m.userData.solidMat;
      else if (mode === 'fea' || mode === 'thermal') m.material = matPhysics;
      else m.material = matCFDGhost;
    });

    parts.cfd.visible = mode === 'cfd';
    parts.vectors.visible = chkVectors.checked && mode !== 'cad';

    const matName = MATERIALS[matKey].name;
    const mdlName =
      activeModel === 'turbine'
        ? (currentLang === 'tr' ? '24 Kanatlı Aksiyel Türbin' : '24-Blade Axial Turbine')
        : (currentLang === 'tr' ? 'Havacılık Yapısal Braketi' : 'Aerospace Structural Bracket');

    if (mode === 'cad') {
      vpModeLabel.textContent = currentLang === 'tr' ? '3D Parametrik CAD Katı Model' : '3D Parametric CAD Solid Model';
      vpStatsLabel.textContent = `${matName} · ${mdlName} · ${currentLang === 'tr' ? 'PBR Metalik' : 'PBR Metallic'}`;
    } else if (mode === 'fea') {
      vpModeLabel.textContent = currentLang === 'tr' ? 'FEA Von Mises Eşdeğer Gerilme' : 'FEA Equivalent Von Mises Stress';
      vpStatsLabel.textContent = `ANSYS Mechanical · ${matName} · ${currentLang === 'tr' ? 'Yapısal Analiz' : 'Structural Analysis'}`;
    } else if (mode === 'thermal') {
      vpModeLabel.textContent = currentLang === 'tr' ? 'Kararlı Hal Termal Dağılım (°C)' : 'Steady-State Thermal Distribution (°C)';
      vpStatsLabel.textContent = `ANSYS Thermal · ${matName} · ${currentLang === 'tr' ? 'Isıl İletim' : 'Thermal Conduction'}`;
    } else {
      vpModeLabel.textContent = currentLang === 'tr' ? 'CFD 3D Akış Çizgileri ve Hız Alanı' : 'CFD 3D Streamlines & Velocity Field';
      vpStatsLabel.textContent = `ANSYS Fluent · ${currentLang === 'tr' ? 'k-ω SST Türbülans Modeli' : 'k-ω SST Turbulence Model'}`;
    }

    syncWorkbenchUI();
  }

  function syncSliderRangeForModel() {
    if (!rpmSlider) return;
    if (activeModel === 'turbine') {
      rpmSlider.min = '6000';
      rpmSlider.max = '28000';
      rpmSlider.step = '500';
      rpmSlider.value = String(turbineRpm);
    } else {
      rpmSlider.min = '15';
      rpmSlider.max = '135';
      rpmSlider.step = '5';
      rpmSlider.value = String(bracketLoadKN);
    }
  }

  function switchAssembly(modelName) {
    activeModel = modelName;
    turbineRoot.visible = modelName === 'turbine';
    bracketRoot.visible = modelName === 'bracket';
    syncSliderRangeForModel();

    if (modelName === 'turbine') {
      lblCore.textContent = currentLang === 'tr' ? 'Ana Gövde / Hub' : 'Main Hub & Spinner';
      lblDetail.textContent = currentLang === 'tr' ? '24 Türbin Kanadı' : '24 Turbine Blades';
      lblOuter.textContent = currentLang === 'tr' ? 'Dış Muhafaza (Shroud)' : 'Outer Shroud Casing';
    } else {
      lblCore.textContent = currentLang === 'tr' ? 'Taban Plakası' : 'Machined Base Plate';
      lblDetail.textContent = currentLang === 'tr' ? 'Kaburga ve Çatal Gövde' : 'Ribs & Clevis Webs';
      lblOuter.textContent = currentLang === 'tr' ? 'Yük Pimi ve Cıvatalar' : 'Load Pin & Bolts';
    }
    syncVisibilityTree();
    applySimMode(simMode);
  }

  function refreshWorkbenchLanguage() {
    switchAssembly(activeModel);
  }
  workbenchLangRefresh = refreshWorkbenchLanguage;

  function syncVisibilityTree() {
    const parts = activeModel === 'turbine' ? turbineParts : bracketParts;
    parts.core.visible = chkCore.checked;
    parts.detail.visible = chkDetail.checked;
    parts.outer.visible = chkOuter.checked;
    parts.vectors.visible = chkVectors.checked && simMode !== 'cad';
  }

  document.querySelectorAll('.wb-seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wb-seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      switchAssembly(btn.getAttribute('data-model'));
    });
  });

  document.querySelectorAll('.lab-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lab-mode-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      applySimMode(btn.getAttribute('data-mode'));
    });
  });

  [chkCore, chkDetail, chkOuter, chkVectors].forEach((c) => {
    if (c) c.addEventListener('change', syncVisibilityTree);
  });

  if (materialSelect) {
    materialSelect.addEventListener('change', () => {
      matKey = materialSelect.value;
      applySimMode(simMode);
    });
  }

  if (clipSlider) {
    clipSlider.addEventListener('input', () => {
      clipPlane.constant = Number(clipSlider.value);
      updateClipStatusText();
    });
  }
  if (btnResetClip) {
    btnResetClip.addEventListener('click', () => {
      clipSlider.value = '2.4';
      clipPlane.constant = 2.4;
      updateClipStatusText();
    });
  }

  if (rpmSlider) {
    rpmSlider.addEventListener('input', () => {
      const val = Number(rpmSlider.value);
      if (activeModel === 'turbine') turbineRpm = val;
      else bracketLoadKN = val;
      syncWorkbenchUI();
    });
  }
  if (tempSlider) {
    tempSlider.addEventListener('input', () => {
      tempVal = Number(tempSlider.value);
      syncWorkbenchUI();
    });
  }

  const camPresets = { iso: [0.24, -0.52], front: [0, 0], side: [0, -Math.PI / 2], top: [Math.PI / 2 - 0.05, 0] };
  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = camPresets[btn.getAttribute('data-cam')];
      if (p) {
        targetRotX = p[0];
        targetRotY = p[1];
      }
    });
  });

  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomOut = document.getElementById('btnZoomOut');
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => { camDistance = Math.max(3.6, camDistance - 0.55); });
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => { camDistance = Math.min(8.2, camDistance + 0.55); });

  if (btnWireframe) {
    btnWireframe.addEventListener('click', () => {
      wireframeOn = !wireframeOn;
      btnWireframe.classList.toggle('active', wireframeOn);
      applySimMode(simMode);
    });
  }
  if (btnExplode) {
    btnExplode.addEventListener('click', () => {
      explodedOn = !explodedOn;
      btnExplode.classList.toggle('active', explodedOn);
    });
  }
  if (btnAutoSpin) {
    btnAutoSpin.addEventListener('click', () => {
      autoSpinOn = !autoSpinOn;
      btnAutoSpin.classList.toggle('active', autoSpinOn);
    });
  }
  if (btnDeformAmp) {
    btnDeformAmp.addEventListener('click', () => {
      deformAmpIdx = (deformAmpIdx + 1) % deformAmps.length;
      updateDeformBtnText();
      btnDeformAmp.classList.toggle('active', deformAmps[deformAmpIdx] > 1);
    });
  }
  if (btnResetCam) {
    btnResetCam.addEventListener('click', () => {
      targetRotX = 0.24;
      targetRotY = -0.52;
      camDistance = 5.6;
      explodedOn = false;
      if (btnExplode) btnExplode.classList.remove('active');
      if (clipSlider) {
        clipSlider.value = '2.4';
        clipPlane.constant = 2.4;
        updateClipStatusText();
      }
    });
  }

  // Pointer Orbit & Live Raycaster Surface Probe
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();

  container.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    isDragging3D = true;
    prevX = e.clientX;
    prevY = e.clientY;
    container.setPointerCapture(e.pointerId);
  });

  container.addEventListener('pointermove', (e) => {
    const rect = container.getBoundingClientRect();
    if (isDragging3D) {
      targetRotY += (e.clientX - prevX) * 0.008;
      targetRotX = Math.max(-1.45, Math.min(1.45, targetRotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
      if (probePill) probePill.hidden = true;
      return;
    }

    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const isVisibleInTree = (obj) => {
      let cur = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };
    const targets = (activeModel === 'turbine' ? turbineMeshes : bracketMeshes).filter(isVisibleInTree);
    const hits = raycaster.intersectObjects(targets, false).filter((h) => clipPlane.distanceToPoint(h.point) >= 0);

    if (hits.length > 0 && probePill) {
      const hit = hits[0];
      const pt = hit.point;
      const localPt = hit.object.worldToLocal(pt.clone());
      const norm = hit.object.userData.fieldFn
        ? hit.object.userData.fieldFn(localPt.x, localPt.y, localPt.z, computedMetrics.loadNorm)
        : 0.5;

      if (simMode === 'fea') {
        probeTitle.textContent = 'VON MISES PROBE';
        probeVal.textContent = `${(norm * computedMetrics.maxStress).toFixed(1)} MPa`;
      } else if (simMode === 'thermal') {
        const minT = Math.max(22, tempVal * 0.28);
        probeTitle.textContent = currentLang === 'tr' ? 'TERMAL PROBE' : 'THERMAL PROBE';
        probeVal.textContent = `${(minT + norm * (tempVal - minT)).toFixed(1)} °C`;
      } else if (simMode === 'cfd') {
        probeTitle.textContent = currentLang === 'tr' ? 'AKIŞ HIZI PROBE' : 'VELOCITY PROBE';
        probeVal.textContent = `${(norm * computedMetrics.flowVel).toFixed(1)} m/s`;
      } else {
        probeTitle.textContent = currentLang === 'tr' ? 'CAD YÜZEY KOORDİNATI' : 'CAD SURFACE COORDS';
        probeVal.textContent = MATERIALS[matKey].name;
      }
      probeCoords.textContent = `X: ${(pt.x * 100).toFixed(1)}  Y: ${(pt.y * 100).toFixed(1)}  Z: ${(pt.z * 100).toFixed(1)} mm`;
      probePill.hidden = false;
    } else if (probePill) {
      probePill.hidden = true;
    }
  });

  container.addEventListener('pointerup', () => { isDragging3D = false; });
  container.addEventListener('pointerleave', () => { if (probePill) probePill.hidden = true; });

  // Synchronized 3D Axis Triad
  const triadCanvas = document.getElementById('axisTriad');
  const triadCtx = triadCanvas ? triadCanvas.getContext('2d') : null;

  function drawAxisTriad() {
    if (!triadCtx) return;
    triadCtx.clearRect(0, 0, 84, 84);
    const cx = 42, cy = 42;
    const axes = [
      { v: new THREE.Vector3(1, 0, 0), label: 'X', color: '#ef4444' },
      { v: new THREE.Vector3(0, 1, 0), label: 'Y', color: '#10b981' },
      { v: new THREE.Vector3(0, 0, 1), label: 'Z', color: '#38bdf8' }
    ];
    const euler = new THREE.Euler(assemblyRoot.rotation.x, assemblyRoot.rotation.y, 0, 'XYZ');
    triadCtx.font = '700 11px Urbanist, sans-serif';
    axes.forEach(({ v, label, color }) => {
      const r = v.clone().applyEuler(euler);
      const ex = cx + r.x * 26;
      const ey = cy - r.y * 26;
      triadCtx.beginPath();
      triadCtx.moveTo(cx, cy);
      triadCtx.lineTo(ex, ey);
      triadCtx.strokeStyle = color;
      triadCtx.lineWidth = 2;
      triadCtx.stroke();
      triadCtx.fillStyle = color;
      triadCtx.fillText(label, ex + (r.x >= 0 ? 4 : -10), ey + 4);
    });
  }

  window.addEventListener('resize', () => {
    if (!container.clientWidth || !container.clientHeight) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  // Initial Setup
  switchAssembly('turbine');

  let clock = 0;
  function animate3D() {
    requestAnimationFrame(animate3D);
    clock += 0.016;

    assemblyRoot.rotation.x += (targetRotX - assemblyRoot.rotation.x) * 0.1;
    assemblyRoot.rotation.y += (targetRotY - assemblyRoot.rotation.y) * 0.1;
    camera.position.z += (camDistance - camera.position.z) * 0.1;

    if (autoSpinOn) {
      if (activeModel === 'turbine') {
        turbineRotor.rotation.z -= 0.008 + computedMetrics.loadNorm * 0.05;
      } else {
        targetRotY += 0.004;
      }
    }

    tConeGroup.position.z += ((explodedOn ? 0.98 : 0) - tConeGroup.position.z) * 0.1;
    tShroudMesh.position.z += ((explodedOn ? -1.05 : 0) - tShroudMesh.position.z) * 0.1;
    loadPinMesh.position.y += ((explodedOn ? 1.55 : 0.72) - loadPinMesh.position.y) * 0.1;
    mBolts.forEach((mb) => {
      mb.position.y += ((explodedOn ? -0.18 : mb.userData.baseY) - mb.position.y) * 0.1;
    });

    const amp = deformAmps[deformAmpIdx];
    if (simMode === 'fea') {
      const delta = (0.004 + computedMetrics.loadNorm * 0.01) * (amp * 0.35);
      const pulse = 1 + Math.sin(clock * 4.5) * delta;
      turbineRotor.scale.set(pulse, pulse, 1);
      bracketRoot.scale.set(1 + (pulse - 1) * 0.6, 1 - (pulse - 1) * 0.8, 1);
    } else {
      turbineRotor.scale.set(1, 1, 1);
      bracketRoot.scale.set(1, 1, 1);
    }

    if (simMode === 'cfd') {
      const spMult = 0.65 + computedMetrics.loadNorm * 2.1;
      if (activeModel === 'turbine') {
        const arr = tpGeo.attributes.position.array;
        for (let i = 0; i < T_PARTICLES; i++) {
          const pm = tpMeta[i];
          pm.t = (pm.t + pm.sp * spMult) % 1;
          const pt = tStreamCurves[pm.cIdx].getPoint(pm.t);
          arr[i * 3] = pt.x;
          arr[i * 3 + 1] = pt.y;
          arr[i * 3 + 2] = pt.z;
        }
        tpGeo.attributes.position.needsUpdate = true;
      } else {
        const arr = bpGeo.attributes.position.array;
        for (let i = 0; i < B_PARTICLES; i++) {
          const pm = bpMeta[i];
          pm.t = (pm.t + pm.sp * spMult) % 1;
          const pt = bStreamCurves[pm.cIdx].getPoint(pm.t);
          arr[i * 3] = pt.x;
          arr[i * 3 + 1] = pt.y;
          arr[i * 3 + 2] = pt.z;
        }
        bpGeo.attributes.position.needsUpdate = true;
      }
    }

    drawAxisTriad();
    renderer.render(scene, camera);
  }

  if (btnAutoSpin) btnAutoSpin.classList.toggle('active', autoSpinOn);
  animate3D();
  }
})();
