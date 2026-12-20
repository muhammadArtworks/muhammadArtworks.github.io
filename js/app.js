/**
 * CV Studio Dubai — v4 Main Application Controller
 * Handles Theme, Currency (AED/USD), Language (EN/AR), GSAP/Lenis,
 * Transformation Gallery, Quick-Scan Funnel, Add-on Builder, Checkout Drawer,
 * and Tabbed Action Hub (Apps Script Upload + Web3Forms Contact).
 */
(function () {
  var CFG = window.CV_STUDIO_CONFIG || {};
  var AED_PER_USD = (CFG.currency && CFG.currency.aedPerUsd) || 3.6725;
  var currentCurrency = 'AED';
  var selectedAddons = new Set();
  var activePkgId = 'plus';
  var lastScanSummary = null;

  function $(id) { return document.getElementById(id); }
  function aedToUsd(aed) { return Math.max(1, Math.round(aed / AED_PER_USD)); }
  function formatMoney(aed) {
    if (currentCurrency === 'USD') {
      return '$' + aedToUsd(aed) + ' USD';
    }
    return 'AED ' + aed;
  }
  function formatSubMoney(aed) {
    if (currentCurrency === 'USD') {
      return 'Approx. AED ' + aed + ' · Billed in USD';
    }
    return 'Approx. $' + aedToUsd(aed) + ' USD via PayPal';
  }

  /* ========================================================================
     1. Theme, Currency & Language Controls
     ======================================================================== */
  function applyTheme(theme) {
    var t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#F4F7FB' : '#05080F');
    var btn = $('themeBtn');
    if (btn) btn.innerHTML = t === 'light' ? '&#9790;' : '&#9788;';
    try { localStorage.setItem('cvs_theme', t); } catch (e) {}
  }

  function refreshPrices() {
    document.querySelectorAll('[data-price-aed]').forEach(function (el) {
      var aed = Number(el.getAttribute('data-price-aed'));
      if (!isNaN(aed)) el.textContent = formatMoney(aed);
    });
    document.querySelectorAll('[data-eq-aed]').forEach(function (el) {
      var aed = Number(el.getAttribute('data-eq-aed'));
      if (!isNaN(aed)) el.textContent = formatSubMoney(aed);
    });
    updateAddonSummary();
    if ($('checkoutDrawer') && $('checkoutDrawer').classList.contains('open')) {
      renderDrawerTotals();
    }
  }

  function setCurrency(curr) {
    currentCurrency = curr === 'USD' ? 'USD' : 'AED';
    document.querySelectorAll('[data-curr]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-curr') === currentCurrency);
    });
    try { localStorage.setItem('cvs_curr', currentCurrency); } catch (e) {}
    refreshPrices();
  }

  /* ========================================================================
     2. GSAP + ScrollTrigger + Lenis + Magnetic CTAs
     ======================================================================== */
  function initMotion() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (typeof window.Lenis !== 'undefined') {
      try {
        var lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch (e) {}
    }

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      try {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.reveal-up').forEach(function (el) {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          });
        });
      } catch (e) {}
    }

    // Subtle magnetic CTA pull on desktop
    if (window.innerWidth >= 900) {
      document.querySelectorAll('.magnetic').forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          var dx = (e.clientX - r.left - r.width / 2) * 0.16;
          var dy = (e.clientY - r.top - r.height / 2) * 0.16;
          btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
        });
        btn.addEventListener('pointerleave', function () {
          btn.style.transform = '';
        });
      });
    }
  }

  /* ========================================================================
     3. Transformation Gallery (Level x Industry Switcher + X-Ray Slider)
     ======================================================================== */
  var GALLERY_DATA = {
    'mid:finance': {
      before: [
        { tag: 'REJECTED · HEADER', text: 'CURRICULUM VITAE OF rashed ali — Age: 29, Marital Status: Single, Religion: —' },
        { tag: 'REJECTED · OBJECTIVE', text: 'To obtain a challenging accounting position in a reputed Dubai company where I can grow.' },
        { tag: 'REJECTED · DUTIES', text: 'Worked as accountant 4 years. Handled daily invoices, petty cash and bank statements.' },
        { tag: 'REJECTED · UAE SIGNALS', text: 'Skills: hard working, punctual, MS Excel. Visa: ??? Notice: ???' }
      ],
      after: [
        { tag: 'FIXED · TITLE & UAE STATUS', text: 'Rashed Ali — Financial Accountant · Dubai, UAE | UAE Employment Visa · Notice: 30 Days' },
        { tag: 'FIXED · SUMMARY', text: 'ACCA-Part Qualified Accountant with 4+ years in UAE real estate & trading VAT compliance and IFRS closing.' },
        { tag: 'FIXED · METRICS', text: 'Cut monthly reconciliation backlog by 40%; filed 100% on-time UAE FTA VAT returns across AED 18M turnover.' },
        { tag: 'FIXED · ATS KEYWORDS', text: 'IFRS · UAE FTA VAT · Zoho Books · SAP FICO · Accounts Payable/Receivable · Audit Prep' }
      ]
    },
    'senior:finance': {
      before: [
        { tag: 'REJECTED · NOISE', text: '3-page narrative biography with photo table and two-column sidebar unreadable by Workday/Taleo.' },
        { tag: 'REJECTED · VAGUE SCOPE', text: 'Responsible for managing finance team and helping CFO with annual budgets and audits.' },
        { tag: 'REJECTED · MISSING SCALE', text: 'No AED portfolio size, no cost savings, no regulatory compliance frameworks named.' },
        { tag: 'REJECTED · TIMELINE', text: '2016–2024 listed only as years without months or clear promotion progression.' }
      ],
      after: [
        { tag: 'FIXED · EXECUTIVE BRIEF', text: 'Finance Manager · Abu Dhabi / Dubai | UAE Golden Visa · Immediate / 30-Day Transition' },
        { tag: 'FIXED · BOARD IMPACT', text: 'Directed 11-person finance function for AED 140M holding group; reduced DSO from 68 to 41 days.' },
        { tag: 'FIXED · COMPLIANCE', text: 'Led Big-4 IFRS external audits with zero material findings across 4 GCC subsidiaries.' },
        { tag: 'FIXED · PARSE READY', text: 'Single-column ATS architecture · Clean month/year progression · Executive KPIs in top 30%.' }
      ]
    },
    'mid:tech': {
      before: [
        { tag: 'REJECTED · FORMAT', text: 'Canva dark-blue graphics template with skill star-ratings (★★★★☆) that ATS parses as blank text.' },
        { tag: 'REJECTED · PASSIVE', text: 'Helped IT manager with network monitoring, tickets, firewall checks and user support.' },
        { tag: 'REJECTED · NO STACK', text: 'Missing specific SIEM, cloud, and UAE compliance terms required by government portals.' },
        { tag: 'REJECTED · LOCATION', text: 'No Emirates location or visa eligibility shown in header.' }
      ],
      after: [
        { tag: 'FIXED · PURE TEXT ATS', text: 'Tariq Haddad — SOC & Cybersecurity Analyst · Abu Dhabi, UAE | Residence Visa · Immediate' },
        { tag: 'FIXED · OUTCOMES', text: 'Triaged 1,200+ monthly alerts in Splunk; cut false-positive escalation rate by 42% via SOAR playbooks.' },
        { tag: 'FIXED · UAE FRAMEWORKS', text: 'Implemented ISO 27001 & UAE NESA controls across 300+ hybrid endpoints and Azure workloads.' },
        { tag: 'FIXED · STACK MATRIX', text: 'Splunk · CrowdStrike EDR · Azure Security · ISO 27001 · UAE NESA · Incident Response' }
      ]
    },
    'senior:tech': {
      before: [
        { tag: 'REJECTED · TOO TECHNICAL', text: 'Lists 60+ raw acronyms without leadership scope, SLA ownership, or business risk reduction.' },
        { tag: 'REJECTED · CLICHÉS', text: 'Self-motivated dynamic team player seeking senior cloud role in UAE.' },
        { tag: 'REJECTED · BURIED WINS', text: 'Key cloud migration achievement buried on bottom of Page 3.' },
        { tag: 'REJECTED · UNCLEAR JOINING', text: 'Relocation status and UAE notice period omitted.' }
      ],
      after: [
        { tag: 'FIXED · PRINCIPAL LEAD', text: 'Head of Cloud Security & GRC · Dubai, UAE | UAE Golden Visa · 30-Day Notice' },
        { tag: 'FIXED · ROI & RISK', text: 'Architected zero-trust AWS/Azure landing zone for 1.8M UAE users; passed ADHICS & NESA audit.' },
        { tag: 'FIXED · TEAM SCALE', text: 'Built and mentored 14-engineer DevSecOps & SOC division; cut MTTR from 4.5h to 28 minutes.' },
        { tag: 'FIXED · SIGNAL DENSITY', text: 'Cloud Architecture · Zero Trust · ADHICS / NESA · Board Risk Reporting · Budget Ownership' }
      ]
    },
    'mid:ops': {
      before: [
        { tag: 'REJECTED · HEADER', text: 'ahmed khan — Age: 31 — Religion: ---- — Passport No: XXXXX (Privacy & space waste).' },
        { tag: 'REJECTED · VAGUE', text: 'I worked as security guard in dubai 4 years. Did duty of checking people and doors.' },
        { tag: 'REJECTED · BUZZWORDS', text: 'good communication, honest, punctual, hard working, team player, hard working.' },
        { tag: 'REJECTED · MISSING', text: 'No SIRA licence status, no UAE driving licence, no visa/notice clarity.' }
      ],
      after: [
        { tag: 'FIXED · UAE READY', text: 'Ahmed Khan — Security Operations Supervisor · Dubai, UAE | SIRA Certified · Employment Visa' },
        { tag: 'FIXED · LEADERSHIP', text: 'Supervised 8 SIRA-licensed officers across 3 shifts at 45-storey Marina Tower; cut report time 30%.' },
        { tag: 'FIXED · COMPLIANCE', text: 'Managed VIP lobby access, CCTV control room audits & Civil Defence emergency drills.' },
        { tag: 'FIXED · UAE ESSENTIALS', text: 'SIRA Licence · UAE Manual Driving Licence · Notice: 30 Days · 7 Years UAE Experience' }
      ]
    },
    'senior:ops': {
      before: [
        { tag: 'REJECTED · GENERIC', text: 'Operations Manager responsible for daily branch activities, staff rosters and client issues.' },
        { tag: 'REJECTED · NO NUMBERS', text: 'Zero headcount, fleet size, SLA percentages, or AED cost savings quantified.' },
        { tag: 'REJECTED · FIRST PERSON', text: '"I managed the warehouse and I ensured deliveries were on time every day."' },
        { tag: 'REJECTED · OUTDATED', text: 'References available on request · Dated objective statement.' }
      ],
      after: [
        { tag: 'FIXED · DIRECTOR GRADE', text: 'Regional Operations & Logistics Manager · Dubai, UAE | UAE Residence Visa · 30-Day Notice' },
        { tag: 'FIXED · SCALE & COST', text: 'Scaled 65-driver UAE last-mile fleet to 98.4% on-time SLA while cutting fuel spend by AED 420K/yr.' },
        { tag: 'FIXED · THIRD PERSON', text: 'Action-led executive bullets covering KPIs, EHS compliance, and vendor SLA governance.' },
        { tag: 'FIXED · CLEAN EXIT', text: 'SIRA / HSE · Fleet & 3PL Ops · WMS / SAP · P&L Ownership · UAE Driving Licence' }
      ]
    }
  };

  var galLevel = 'mid';
  var galInd = 'ops';

  function renderGallery() {
    var data = GALLERY_DATA[galLevel + ':' + galInd] || GALLERY_DATA['mid:ops'];
    var beforeEl = $('xrayBeforeRows');
    var afterEl = $('xrayAfterRows');
    if (beforeEl) {
      beforeEl.innerHTML = data.before.map(function (r) {
        return '<div class="xray-row"><span class="callout-tag">' + r.tag + '</span><div class="xray-body">' + r.text + '</div></div>';
      }).join('');
    }
    if (afterEl) {
      afterEl.innerHTML = data.after.map(function (r) {
        return '<div class="xray-row"><span class="callout-tag">' + r.tag + '</span><div class="xray-body">' + r.text + '</div></div>';
      }).join('');
    }
  }

  function initGallery() {
    document.querySelectorAll('[data-gal-lvl]').forEach(function (b) {
      b.addEventListener('click', function () {
        galLevel = b.getAttribute('data-gal-lvl');
        document.querySelectorAll('[data-gal-lvl]').forEach(function (x) { x.classList.toggle('active', x === b); });
        renderGallery();
      });
    });
    document.querySelectorAll('[data-gal-ind]').forEach(function (b) {
      b.addEventListener('click', function () {
        galInd = b.getAttribute('data-gal-ind');
        document.querySelectorAll('[data-gal-ind]').forEach(function (x) { x.classList.toggle('active', x === b); });
        renderGallery();
      });
    });

    var stage = $('xrayStage');
    var range = $('xrayRange');
    if (stage && range) {
      var updateSplit = function (val) {
        stage.style.setProperty('--split', val + '%');
        document.querySelectorAll('[data-split-btn]').forEach(function (btn) {
          btn.classList.toggle('active', btn.getAttribute('data-split-btn') === String(val));
        });
      };
      range.addEventListener('input', function () { updateSplit(range.value); });
      document.querySelectorAll('[data-split-btn]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          range.value = btn.getAttribute('data-split-btn');
          updateSplit(range.value);
        });
      });
      updateSplit(range.value);
    }

    renderGallery();
  }

  /* ========================================================================
     4. Embedded Live ATS Quick-Scan Funnel (Homepage)
     ======================================================================== */
  function renderQuickScanResult(res) {
    var out = $('quickOutput');
    if (!out) return;

    if (res.notCv) {
      out.innerHTML = '<div class="gap-item"><b>Unable to score document</b><span>' + window.CV_ATS_ENGINE.esc(res.reason) + '</span></div>';
      return;
    }

    var issues = res.items.filter(function (i) { return i.s !== 'ok'; });
    var topIssues = issues.slice(0, 3);
    lastScanSummary = {
      score: res.score,
      gaps: topIssues.map(function (i) { return i.t; })
    };

    var recId = res.recPkg || 'plus';
    var recPkg = CFG.packages[recId];
    var recLabel = recPkg.name + ' — ' + formatMoney(recPkg.aed);

    var html = '';
    html += '<div class="score-header">';
    html += '  <div class="score-ring" style="--pct:' + res.score + '"><span>' + res.score + '</span></div>';
    html += '  <div><div class="mono" style="font-size:.75rem;color:var(--emerald)">ATS READINESS SCORE</div>';
    html += '  <h3 style="margin:2px 0">' + res.score + '/100 · ' + window.CV_ATS_ENGINE.esc(res.verdict) + '</h3>';
    html += '  <p class="muted" style="margin:0;font-size:.84rem">' + issues.length + ' gaps detected across ' + res.words + ' parsed words.</p></div>';
    html += '</div>';

    if (topIssues.length) {
      html += '<div class="gap-list">';
      topIssues.forEach(function (g) {
        html += '<div class="gap-item ' + g.s + '"><b>' + window.CV_ATS_ENGINE.esc(g.t) + '</b><span>' + window.CV_ATS_ENGINE.esc(g.w) + '</span></div>';
      });
      html += '</div>';
    } else {
      html += '<div class="status-msg ok" style="display:block">Strong ATS fundamentals detected. Only light tailoring needed for specific roles.</div>';
    }

    html += '<div class="smart-rec">';
    html += '  <div><b style="display:block;font-size:.92rem">Fix these gaps in 24–48h with ' + window.CV_ATS_ENGINE.esc(recLabel) + '</b>';
    html += '  <span class="muted" style="font-size:.8rem">Includes full UAE formatting, achievement rewrite &amp; 14-day revisions.</span></div>';
    html += '  <button class="btn btn-emerald btn-sm" type="button" id="quickFixBtn">Fix My CV Now →</button>';
    html += '</div>';

    out.innerHTML = html;
    var fixBtn = $('quickFixBtn');
    if (fixBtn) {
      fixBtn.addEventListener('click', function () {
        openCheckoutDrawer(recId);
      });
    }
  }

  function initQuickScan() {
    var fileInp = $('quickFile');
    var drop = $('quickDrop');
    var jd = $('quickJd');
    var out = $('quickOutput');
    if (!fileInp || !drop || !out) return;

    var currentFile = null;
    function runScan(f) {
      if (!f) return;
      currentFile = f;
      $('quickFileName').textContent = f.name + ' (' + Math.max(1, Math.round(f.size / 1024)) + ' KB)';
      out.innerHTML = '<p class="mono" style="color:var(--emerald);margin:0">Scanning PDF/DOCX structure inside your browser…</p>';
      window.CV_ATS_ENGINE.processFile(f, jd ? jd.value : '')
        .then(function (data) { renderQuickScanResult(data.analysis); })
        .catch(function (err) {
          out.innerHTML = '<div class="gap-item"><b>Scan error</b><span>' + window.CV_ATS_ENGINE.esc(err.message) + '</span></div>';
        });
    }

    fileInp.addEventListener('change', function (e) { runScan(e.target.files[0]); });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('dragover'); });
    });
    drop.addEventListener('drop', function (e) { runScan(e.dataTransfer.files[0]); });

    var timer;
    if (jd) {
      jd.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { if (currentFile) runScan(currentFile); }, 550);
      });
    }
  }

  /* ========================================================================
     5. Add-on Builder & Checkout Slide-Over Drawer
     ======================================================================== */
  function getAddonsTotalAed() {
    var sum = 0;
    (CFG.addons || []).forEach(function (a) {
      if (selectedAddons.has(a.id)) sum += a.aed;
    });
    return sum;
  }

  function getSelectedAddonLabels() {
    return (CFG.addons || []).filter(function (a) {
      return selectedAddons.has(a.id);
    }).map(function (a) { return a.label; });
  }

  function updateAddonSummary() {
    var totalEl = $('addonTotalPrice');
    if (totalEl) {
      var base = CFG.packages.plus.aed;
      var total = base + getAddonsTotalAed();
      totalEl.textContent = formatMoney(total);
    }
  }

  function getPayPalUrl(pkgId, usdAmount) {
    var pp = CFG.paypal || {};
    var handle = (pp.paypalMeHandle || '').trim().replace(/^@+/, '');
    if (pkgId === 'starter' && pp.starterLink && selectedAddons.size === 0) return pp.starterLink;
    if (pkgId === 'plus' && pp.plusLink && selectedAddons.size === 0) return pp.plusLink;
    if (pkgId === 'custom' && pp.customLink) return pp.customLink;
    if (handle) {
      return 'https://www.paypal.com/paypalme/' + encodeURIComponent(handle) + '/' + usdAmount + 'USD';
    }
    return '';
  }

  function renderDrawerTotals() {
    var pkg = CFG.packages[activePkgId] || CFG.packages.plus;
    var baseAed = pkg.custom ? Math.max(50, Number($('drawerCustomAed').value) || pkg.aed) : pkg.aed;
    var addonsAed = getAddonsTotalAed();
    var totalAed = baseAed + addonsAed;
    var totalUsd = aedToUsd(totalAed);

    var isAr = window.CV_I18N && window.CV_I18N.getLang() === 'ar';
    $('drawerPkgName').textContent = isAr && pkg.nameAr ? pkg.nameAr : pkg.name;
    $('drawerPkgDesc').textContent = isAr && pkg.descAr ? pkg.descAr : pkg.desc;
    $('drawerTotalAed').textContent = 'AED ' + totalAed;
    $('drawerTotalUsd').textContent = '~$' + totalUsd + ' USD via PayPal';

    if ($('drawerCustomCalc')) {
      $('drawerCustomCalc').hidden = !pkg.custom;
      if ($('drawerCustomUsd')) $('drawerCustomUsd').textContent = '= $' + aedToUsd(baseAed) + ' USD';
    }

    var addonsList = getSelectedAddonLabels();
    var addonSummary = addonsList.length ? ' + Add-ons: ' + addonsList.join(', ') : '';
    var scanCtx = lastScanSummary ? ' (ATS Score: ' + lastScanSummary.score + '/100)' : '';
    var waMsg = 'Hello CV Studio Dubai, I would like to order: ' + pkg.name + addonSummary + ' — Total: AED ' + totalAed + ' (~$' + totalUsd + ' USD)' + scanCtx + '.';

    if ($('drawerWaBtn')) {
      $('drawerWaBtn').href = CFG.whatsapp.baseUrl + encodeURIComponent(waMsg);
    }

    var ppUrl = getPayPalUrl(activePkgId, totalUsd);
    if ($('drawerPpBtn')) {
      $('drawerPpBtn').href = ppUrl || '#pricing';
      $('drawerPpBtn').dataset.hasUrl = ppUrl ? '1' : '0';
    }

    // Sync drawer addon checkboxes
    document.querySelectorAll('[data-drawer-addon]').forEach(function (inp) {
      inp.checked = selectedAddons.has(inp.getAttribute('data-drawer-addon'));
    });
  }

  function openCheckoutDrawer(pkgId) {
    activePkgId = CFG.packages[pkgId] ? pkgId : 'plus';
    if ($('drawerNotice')) $('drawerNotice').style.display = 'none';
    renderDrawerTotals();
    var d = $('checkoutDrawer');
    if (d) {
      d.classList.add('open');
      document.body.style.overflow = 'hidden';
      var closeBtn = d.querySelector('.close-x');
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeOverlays() {
    document.querySelectorAll('.drawer-backdrop.open, .modal-backdrop.open').forEach(function (el) {
      el.classList.remove('open');
    });
    document.body.style.overflow = '';
  }

  function initCheckoutAndAddons() {
    document.querySelectorAll('[data-addon-id]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var id = inp.getAttribute('data-addon-id');
        if (inp.checked) selectedAddons.add(id);
        else selectedAddons.delete(id);
        inp.closest('.addon-chip').classList.toggle('checked', inp.checked);
        // Sync any matching drawer checkbox
        document.querySelectorAll('[data-drawer-addon="' + id + '"]').forEach(function (dInp) {
          dInp.checked = inp.checked;
        });
        updateAddonSummary();
      });
    });

    document.querySelectorAll('[data-drawer-addon]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var id = inp.getAttribute('data-drawer-addon');
        if (inp.checked) selectedAddons.add(id);
        else selectedAddons.delete(id);
        document.querySelectorAll('[data-addon-id="' + id + '"]').forEach(function (mInp) {
          mInp.checked = inp.checked;
          mInp.closest('.addon-chip').classList.toggle('checked', inp.checked);
        });
        updateAddonSummary();
        renderDrawerTotals();
      });
    });

    document.querySelectorAll('[data-buy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openCheckoutDrawer(btn.getAttribute('data-buy'));
      });
    });

    if ($('drawerCustomAed')) {
      $('drawerCustomAed').addEventListener('input', renderDrawerTotals);
    }

    if ($('drawerPpBtn')) {
      $('drawerPpBtn').addEventListener('click', function (e) {
        if ($('drawerPpBtn').dataset.hasUrl !== '1') {
          e.preventDefault();
          var n = $('drawerNotice');
          if (n) {
            n.style.display = 'block';
            n.textContent = 'Direct PayPal checkout link is ready to be configured in js/config.js. Click "Order & Confirm on WhatsApp" below to receive your instant PayPal/Card or UAE Bank Transfer link directly.';
          }
        }
      });
    }

    document.querySelectorAll('.drawer-backdrop, .modal-backdrop').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target === el) closeOverlays();
      });
    });
    document.querySelectorAll('[data-close-overlay]').forEach(function (btn) {
      btn.addEventListener('click', closeOverlays);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeOverlays();
    });

    document.querySelectorAll('[data-zoom-img]').forEach(function (el) {
      el.addEventListener('click', function () {
        var modal = $('lightboxModal');
        var img = $('lightboxImg');
        if (modal && img) {
          img.src = el.getAttribute('data-zoom-img');
          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    updateAddonSummary();
  }

  /* ========================================================================
     6. Unified Tabbed Action Hub (Apps Script CV Upload + Web3Forms Contact)
     ======================================================================== */
  function initActionHub() {
    var tabs = document.querySelectorAll('[data-hub-tab]');
    function switchHub(name) {
      tabs.forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-hub-tab') === name); });
      if ($('hubUploadPanel')) $('hubUploadPanel').hidden = name !== 'upload';
      if ($('hubContactPanel')) $('hubContactPanel').hidden = name !== 'contact';
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { switchHub(t.getAttribute('data-hub-tab')); });
    });
    if (location.hash === '#contact') switchHub('contact');

    // Manual CV Upload -> Google Apps Script
    var cvFileInput = $('hubCvFile');
    var consentChk = $('hubConsent');
    var sendBtn = $('hubSendBtn');
    var dropBox = $('hubDrop');
    var pickedFile = null;
    var MAX = 5 * 1024 * 1024;

    if (cvFileInput && consentChk && sendBtn) {
      var refreshBtn = function () { sendBtn.disabled = !(pickedFile && consentChk.checked); };
      var showStatus = function (id, type, text) {
        var el = $(id);
        if (!el) return;
        el.className = 'status-msg ' + type;
        el.textContent = text;
      };

      var pickFile = function (f) {
        pickedFile = null;
        $('hubFileName').textContent = '';
        $('hubMsg').className = 'status-msg';
        if (f) {
          if (!/\.(pdf|docx)$/i.test(f.name)) {
            showStatus('hubMsg', 'err', 'Please select a PDF or DOCX file.');
          } else if (f.size > MAX) {
            showStatus('hubMsg', 'err', 'File is larger than 5 MB.');
          } else {
            pickedFile = f;
            $('hubFileName').textContent = f.name + ' (' + Math.max(1, Math.round(f.size / 1024)) + ' KB)';
          }
        }
        refreshBtn();
      };

      cvFileInput.addEventListener('change', function (e) { pickFile(e.target.files[0]); });
      consentChk.addEventListener('change', refreshBtn);

      if (dropBox) {
        ['dragenter', 'dragover'].forEach(function (ev) {
          dropBox.addEventListener(ev, function (e) { e.preventDefault(); dropBox.classList.add('dragover'); });
        });
        ['dragleave', 'drop'].forEach(function (ev) {
          dropBox.addEventListener(ev, function (e) { e.preventDefault(); dropBox.classList.remove('dragover'); });
        });
        dropBox.addEventListener('drop', function (e) { pickFile(e.dataTransfer.files[0]); });
      }

      sendBtn.addEventListener('click', function () {
        if (!pickedFile || !consentChk.checked) return;
        var endpoint = CFG.endpoints && CFG.endpoints.uploadAppsScript;
        if (!endpoint) {
          showStatus('hubMsg', 'info', 'Please send your CV directly on WhatsApp.');
          return;
        }
        sendBtn.disabled = true;
        var prog = $('hubProg');
        if (prog) { prog.style.display = 'block'; prog.firstElementChild.style.width = '18%'; }

        var reader = new FileReader();
        reader.onerror = function () {
          if (prog) prog.style.display = 'none';
          sendBtn.disabled = false;
          showStatus('hubMsg', 'err', 'Could not read your file. Please message us on WhatsApp instead.');
        };
        reader.onload = function () {
          var xhr = new XMLHttpRequest();
          xhr.open('POST', endpoint);
          xhr.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
          xhr.upload.onprogress = function (e) {
            if (e.lengthComputable && prog) {
              prog.firstElementChild.style.width = Math.round(15 + (e.loaded / e.total) * 80) + '%';
            }
          };
          xhr.onload = function () {
            if (prog) prog.style.display = 'none';
            var ok = false;
            try { ok = JSON.parse(xhr.responseText).ok === true; } catch (e) {}
            if (ok) {
              showStatus('hubMsg', 'ok', 'Thank you! Your CV has been received securely. Our team will review it shortly.');
              pickedFile = null;
              cvFileInput.value = '';
              consentChk.checked = false;
              $('hubFileName').textContent = '';
              refreshBtn();
            } else {
              sendBtn.disabled = false;
              showStatus('hubMsg', 'err', 'Upload failed. Please send your CV directly via WhatsApp.');
            }
          };
          xhr.onerror = reader.onerror;
          xhr.send(JSON.stringify({
            name: pickedFile.name,
            type: pickedFile.type,
            whatsapp: $('hubPhone') ? $('hubPhone').value : '',
            consent: true,
            data: String(reader.result).split(',')[1]
          }));
        };
        reader.readAsDataURL(pickedFile);
      });
    }

    // Contact Form -> Web3Forms
    var contactForm = $('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = $('contactSubmitBtn');
        var msg = $('contactMsg');
        btn.disabled = true;
        msg.className = 'status-msg';
        var fd = new FormData(contactForm);
        if (CFG.endpoints && CFG.endpoints.web3formsAccessKey) {
          fd.set('access_key', CFG.endpoints.web3formsAccessKey);
        }
        fetch((CFG.endpoints && CFG.endpoints.web3formsUrl) || contactForm.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: fd
        }).then(function (r) { return r.json(); }).then(function (j) {
          btn.disabled = false;
          if (j && j.success) {
            msg.className = 'status-msg ok';
            msg.textContent = 'Message sent! Muhammad Noman will reply within 24 hours.';
            contactForm.reset();
          } else {
            msg.className = 'status-msg err';
            msg.textContent = 'Could not send message. Please reach out on WhatsApp.';
          }
        }).catch(function () {
          btn.disabled = false;
          msg.className = 'status-msg err';
          msg.textContent = 'Network error. Please reach out on WhatsApp.';
        });
      });
    }
  }

  /* ========================================================================
     7. Initialization
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    // Restore saved theme, currency, language
    var savedTheme = null;
    var savedCurr = null;
    var savedLang = null;
    try {
      savedTheme = localStorage.getItem('cvs_theme');
      savedCurr = localStorage.getItem('cvs_curr');
      savedLang = localStorage.getItem('cvs_lang');
    } catch (e) {}

    applyTheme(savedTheme || 'dark');
    if (savedCurr) setCurrency(savedCurr);
    else refreshPrices();

    if ($('themeBtn')) {
      $('themeBtn').addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    document.querySelectorAll('[data-curr]').forEach(function (b) {
      b.addEventListener('click', function () { setCurrency(b.getAttribute('data-curr')); });
    });

    if ($('langBtn') && window.CV_I18N) {
      $('langBtn').addEventListener('click', function () {
        window.CV_I18N.setLang(window.CV_I18N.getLang() === 'ar' ? 'en' : 'ar');
        refreshPrices();
      });
    }
    if (savedLang === 'ar' && window.CV_I18N) {
      window.CV_I18N.setLang('ar');
      refreshPrices();
    }

    // Mobile Nav
    var burger = $('burgerBtn');
    var nav = $('mainNav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Floating WhatsApp hide when hero/footer CTAs visible
    var waFloat = $('waFloat');
    if (waFloat && 'IntersectionObserver' in window) {
      var visMap = {};
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visMap[entry.target.dataset.obsKey] = entry.isIntersecting;
        });
        var any = Object.keys(visMap).some(function (k) { return visMap[k]; });
        waFloat.classList.toggle('hidden', any);
      });
      document.querySelectorAll('.hero-ctas, .final-cta').forEach(function (el, idx) {
        el.dataset.obsKey = String(idx);
        obs.observe(el);
      });
    }

    initGallery();
    initQuickScan();
    initCheckoutAndAddons();
    initActionHub();
    initMotion();
  });
})();
