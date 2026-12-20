/**
 * CV Studio Dubai — Lightweight Tactile A4 Template Deck & Sample Modal
 * Zero WebGL overhead — instant 60fps transitions & crisp A4 typography.
 */
(function () {
  var DECK_PROFILES = {
    finance: {
      name: 'Fatima Al Mansoori',
      title: 'Senior Accountant · IFRS & UAE VAT',
      contact: 'Dubai, UAE · +971 50 XXX XXXX\nfatima.mansoori@email.com',
      visa: 'UAE Resident Visa',
      notice: 'Notice: 30 Days',
      loc: '6+ Years UAE Experience',
      summary: 'ACCA-qualified Senior Accountant with 6+ years in UAE corporate finance, FTA VAT compliance, and multi-entity IFRS financial consolidation.',
      role1: 'Senior Accountant — Al Noor Holdings, Dubai',
      date1: '2022 – Present',
      b1: 'Cut month-end close from 9 to 5 days across an AED 45M general ledger.',
      b2: 'Managed 100% zero-penalty UAE FTA VAT filings and annual Big-4 audit prep.',
      skills: ['IFRS Consolidation', 'UAE FTA VAT', 'SAP FICO', 'Financial Modeling', 'Audit Prep'],
      atsNote: 'Parsed Sections: Contact (Verified) · Visa & Notice (Indexed) · Metrics (2 quantified) · Keywords: 100% match'
    },
    cyber: {
      name: 'Tariq Haddad',
      title: 'Cybersecurity & SOC Analyst · ISO 27001 / NESA',
      contact: 'Abu Dhabi, UAE · +971 52 XXX XXXX\ntariq.haddad@email.com',
      visa: 'Employment Visa',
      notice: 'Available Immediately',
      loc: '5+ Years GCC Tech',
      summary: 'SOC & GRC Specialist with 5+ years hardening government and enterprise cloud environments against ISO 27001 and UAE NESA controls.',
      role1: 'Cybersecurity Analyst — Emirates Tech Solutions',
      date1: '2022 – Present',
      b1: 'Reduced SIEM false-positive escalations by 42% using Splunk SOAR playbooks.',
      b2: 'Led quarterly incident response drills with 100% UAE NESA compliance.',
      skills: ['ISO 27001', 'UAE NESA', 'Splunk SIEM', 'CrowdStrike EDR', 'Zero Trust'],
      atsNote: 'Parsed Sections: Contact (Verified) · Security Frameworks (Indexed) · Metrics (42% / 100%) · Clean single-column XML'
    },
    aviation: {
      name: 'Sana Aziz',
      title: 'Airport Services & VIP Operations Lead',
      contact: 'Dubai, UAE · +971 55 XXX XXXX\nsana.aziz@email.com',
      visa: 'UAE Residence Visa',
      notice: 'Notice: 30 Days',
      loc: 'DXB Hub Operations',
      summary: 'Aviation Operations Specialist with 5+ years in high-volume DXB turnaround coordination, VIP lounge hospitality, and IATA safety standards.',
      role1: 'Airport Services Coordinator — DXB Hub',
      date1: '2021 – Present',
      b1: 'Sustained 99.2% on-time departure dispatch across 40+ daily wide-body flights.',
      b2: 'Resolved Tier-1 VIP passenger escalations achieving 97% post-flight satisfaction.',
      skills: ['DXB Hub Ops', 'VIP Hospitality', 'IATA Safety', 'Load Control', 'Bilingual EN/AR'],
      atsNote: 'Parsed Sections: Aviation KPIs (99.2% OTP / 97% CSAT) · Visa & Language signals clearly positioned in top fold'
    },
    ops: {
      name: 'Ahmed Khan',
      title: 'Security Operations Supervisor · SIRA Certified',
      contact: 'Dubai, UAE · +971 56 XXX XXXX\nahmed.khan@email.com',
      visa: 'Employment Visa',
      notice: 'Notice: 30 Days',
      loc: 'UAE Driving Licence',
      summary: 'SIRA-certified Security Supervisor with 7+ years leading 24/7 hospitality and luxury residential tower operations across Dubai.',
      role1: 'Security Supervisor — Marina Tower, Dubai',
      date1: '2021 – Present',
      b1: 'Supervised 8 SIRA-licensed officers across 3 shifts; cut incident report time by 30%.',
      b2: 'Directed VIP access control, CCTV control room logs, and Civil Defence drills.',
      skills: ['SIRA Licence', 'CCTV Operations', 'Access Control', 'Incident Reporting', 'Shift Leadership'],
      atsNote: 'Parsed Sections: SIRA & UAE Driving Licence (Verified) · Action verbs & measurable team headcount detected'
    }
  };

  var TEMPLATE_PREVIEWS = {
    executive: {
      title: 'The DIFC Executive — Finance & Management A4 Sample',
      profileKey: 'finance'
    },
    modern: {
      title: 'The Modern UAE ATS — Technology & Engineering A4 Sample',
      profileKey: 'cyber'
    },
    aviation: {
      title: 'The Aviation & Client-Facing Brief — Hospitality & VIP A4 Sample',
      profileKey: 'aviation'
    }
  };

  var activeKey = 'finance';
  var activeView = 'recruiter'; // 'recruiter' | 'ats'

  function $(id) { return document.getElementById(id); }

  function renderDeck(animate) {
    var d = DECK_PROFILES[activeKey];
    var sheet = $('a4Sheet');
    if (!d || !sheet) return;

    if (animate) {
      sheet.classList.add('switching');
      setTimeout(function () { sheet.classList.remove('switching'); }, 150);
    }

    if ($('a4Name')) $('a4Name').textContent = d.name;
    if ($('a4Title')) $('a4Title').textContent = d.title;
    if ($('a4Contact')) $('a4Contact').innerHTML = d.contact.replace('\n', '<br>');
    if ($('a4Visa')) $('a4Visa').textContent = d.visa;
    if ($('a4Notice')) $('a4Notice').textContent = d.notice;
    if ($('a4Loc')) $('a4Loc').textContent = d.loc;
    if ($('a4Summary')) $('a4Summary').textContent = d.summary;
    if ($('a4Role1')) $('a4Role1').textContent = d.role1;
    if ($('a4Date1')) $('a4Date1').textContent = d.date1;
    if ($('a4B1')) $('a4B1').textContent = d.b1;
    if ($('a4B2')) $('a4B2').textContent = d.b2;
    if ($('a4Skills')) {
      $('a4Skills').innerHTML = d.skills.map(function (s) { return '<span>' + s + '</span>'; }).join('');
    }
    if ($('a4AtsPanel')) $('a4AtsPanel').textContent = d.atsNote;

    sheet.classList.toggle('show-pins', activeView === 'recruiter');
    sheet.classList.toggle('show-ats', activeView === 'ats');
  }

  function openTemplateModal(tplKey) {
    var meta = TEMPLATE_PREVIEWS[tplKey];
    if (!meta) return;
    var p = DECK_PROFILES[meta.profileKey];
    var modal = $('tplModal');
    var body = $('tplModalBody');
    var titleEl = $('tplModalTitle');
    if (!modal || !body) return;

    if (titleEl) titleEl.textContent = meta.title;
    body.innerHTML =
      '<div class="a4-sheet" style="box-shadow:none">' +
        '<div class="a4-header">' +
          '<div><div class="a4-name">' + p.name + '</div><div class="a4-title">' + p.title + '</div></div>' +
          '<div class="a4-contact">' + p.contact.replace('\n', '<br>') + '</div>' +
        '</div>' +
        '<div class="a4-uae-strip"><span>' + p.visa + '</span><span>·</span><span>' + p.notice + '</span><span>·</span><span>' + p.loc + '</span></div>' +
        '<div class="a4-sec-title">Executive Summary</div>' +
        '<p class="a4-summary">' + p.summary + '</p>' +
        '<div class="a4-sec-title">Professional Experience</div>' +
        '<div class="a4-role-row"><b>' + p.role1 + '</b><span>' + p.date1 + '</span></div>' +
        '<ul class="a4-bullets"><li>' + p.b1 + '</li><li>' + p.b2 + '</li></ul>' +
        '<div class="a4-sec-title">Core Competencies</div>' +
        '<div class="a4-skills">' + p.skills.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
        '<div style="margin-top:16px;padding-top:10px;border-top:1px dashed rgba(20,22,25,.15);display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:.66rem;color:#666D77">' +
          '<span>SAMPLE A4 LAYOUT · FICTIONAL CANDIDATE</span><span>CV STUDIO DUBAI</span>' +
        '</div>' +
      '</div>';

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-deck-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeKey = btn.getAttribute('data-deck-key');
        document.querySelectorAll('[data-deck-key]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderDeck(true);
      });
    });

    document.querySelectorAll('[data-deck-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeView = btn.getAttribute('data-deck-view');
        document.querySelectorAll('[data-deck-view]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderDeck(false);
      });
    });

    document.querySelectorAll('[data-open-tpl]').forEach(function (el) {
      el.addEventListener('click', function () {
        openTemplateModal(el.getAttribute('data-open-tpl'));
      });
    });

    renderDeck(false);
  });
})();
