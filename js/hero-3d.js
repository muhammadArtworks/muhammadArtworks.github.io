/**
 * CV Studio Dubai — True 3D WebGL ATS Studio (Three.js + 60fps Fallback)
 * Renders floating glass-and-paper Resume Artifact, Emerald Scanner Gate,
 * Chaos -> Clarity Morph shards, and Orbiting Keyword Nodes.
 */
(function () {
  var PROFILES = {
    finance: {
      av: 'FM',
      name: 'Fatima Al Mansoori',
      role: 'Senior Accountant · Dubai, UAE',
      visa: 'UAE Resident\nNotice: 30 Days',
      score: '96%',
      parseTime: '0.38s',
      summary: 'ACCA-qualified Senior Accountant with 6+ years in UAE corporate finance, FTA VAT compliance & IFRS consolidation.',
      b1: 'Cut month-end close from 9 to 5 days across AED 45M multi-entity ledger.',
      b2: 'Led 100% zero-penalty UAE FTA VAT filings & annual Big-4 audit prep.',
      tags: ['IFRS', 'UAE VAT', 'SAP FICO', 'Audit Prep'],
      orbit: ['IFRS', 'UAE Visa', 'AED 45M', '96% Match'],
      json: {
        candidate: 'Fatima Al Mansoori',
        target_role: 'Senior Accountant',
        uae_visa: 'Resident (Verified)',
        notice_days: 30,
        metrics_found: 4,
        ats_score: '96% MATCH'
      }
    },
    cyber: {
      av: 'TH',
      name: 'Tariq Haddad',
      role: 'Cybersecurity Analyst · Abu Dhabi, UAE',
      visa: 'Employment Visa\nImmediate Join',
      score: '98%',
      parseTime: '0.31s',
      summary: 'SOC & GRC Specialist with 5+ years hardening government & enterprise cloud stacks to ISO 27001 & UAE NESA.',
      b1: 'Cut SIEM false positives by 42% across 300+ endpoints using Splunk SOAR.',
      b2: 'Directed quarterly incident drills achieving 100% NESA audit compliance.',
      tags: ['ISO 27001', 'UAE NESA', 'Splunk SIEM', 'Zero Trust'],
      orbit: ['NESA', 'ISO 27001', 'Splunk', '98% Match'],
      json: {
        candidate: 'Tariq Haddad',
        target_role: 'Cybersecurity Analyst',
        uae_visa: 'Employment Visa',
        notice_days: 0,
        metrics_found: 5,
        ats_score: '98% MATCH'
      }
    },
    aviation: {
      av: 'SA',
      name: 'Sana Aziz',
      role: 'Airport Services & VIP Lead · Dubai, UAE',
      visa: 'UAE Resident\nNotice: 30 Days',
      score: '95%',
      parseTime: '0.40s',
      summary: 'Aviation Operations Specialist with 5+ years in DXB hub turnaround coordination, VIP lounge service & safety compliance.',
      b1: 'Maintained 99.2% on-time gate dispatch across 40+ daily wide-body flights.',
      b2: 'Resolved Tier-1 VIP passenger escalations with 97% CSAT rating.',
      tags: ['DXB Hub Ops', 'VIP Service', 'IATA Safety', 'Bilingual'],
      orbit: ['DXB Ops', 'IATA', '99.2% OTP', '95% Match'],
      json: {
        candidate: 'Sana Aziz',
        target_role: 'Airport Services Lead',
        uae_visa: 'UAE Resident',
        notice_days: 30,
        metrics_found: 4,
        ats_score: '95% MATCH'
      }
    },
    ops: {
      av: 'AK',
      name: 'Ahmed Khan',
      role: 'Security Operations Supervisor · Dubai, UAE',
      visa: 'Employment Visa\nNotice: 30 Days',
      score: '94%',
      parseTime: '0.42s',
      summary: 'SIRA-certified Security Supervisor with 7+ years leading 24/7 luxury hospitality & residential tower protection.',
      b1: 'Led 8 SIRA-licensed officers across 3 shifts; cut incident turnaround by 30%.',
      b2: 'Managed VIP access control, CCTV telemetry & UAE Civil Defence drills.',
      tags: ['SIRA Certified', 'Access Control', 'CCTV Ops', 'UAE Driving'],
      orbit: ['SIRA', 'UAE Visa', '30% Faster', '94% Match'],
      json: {
        candidate: 'Ahmed Khan',
        target_role: 'Security Supervisor',
        uae_visa: 'Employment Visa',
        notice_days: 30,
        metrics_found: 3,
        ats_score: '94% MATCH'
      }
    }
  };

  var state = {
    industry: 'finance',
    viewMode: 'recruiter', // 'recruiter' | 'xray'
    morph: 100 // 0 = chaos, 100 = clarity
  };

  function $(id) { return document.getElementById(id); }

  function updateDomCard() {
    var p = PROFILES[state.industry];
    if (!p) return;

    if ($('cvAv')) $('cvAv').textContent = p.av;
    if ($('cvName')) $('cvName').textContent = p.name;
    if ($('cvRole')) $('cvRole').textContent = p.role;
    if ($('cvVisa')) $('cvVisa').innerHTML = p.visa.replace('\n', '<br>');
    if ($('cvSummary')) $('cvSummary').textContent = p.summary;
    if ($('cvB1')) $('cvB1').textContent = p.b1;
    if ($('cvB2')) $('cvB2').textContent = p.b2;
    if ($('cvTags')) {
      $('cvTags').innerHTML = p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    }
    if ($('xrayJson')) {
      $('xrayJson').textContent = JSON.stringify(p.json, null, 2);
    }

    if ($('orbit1')) $('orbit1').innerHTML = '<b>NODE</b> ' + p.orbit[0];
    if ($('orbit2')) $('orbit2').innerHTML = '<b>ATS</b> ' + p.orbit[3];
    if ($('orbit3')) $('orbit3').innerHTML = '<b>UAE</b> ' + p.orbit[1];
    if ($('orbit4')) $('orbit4').innerHTML = '<b>PARSE</b> ' + p.parseTime;

    var card = $('artifactCard');
    if (card) {
      card.classList.toggle('xray-mode', state.viewMode === 'xray');
      card.classList.toggle('chaos-mode', state.morph < 45);
    }

    var badge = $('morphBadge');
    if (badge) {
      if (state.morph >= 70) {
        badge.textContent = p.score + ' CLARITY';
      } else if (state.morph >= 35) {
        badge.textContent = 'SCANNING...';
      } else {
        badge.textContent = 'CHAOS / RAW';
      }
    }
  }

  function initThreeStudio() {
    var canvas = $('webglCanvas');
    var viewport = $('studioViewport');
    var card = $('artifactCard');
    if (!viewport) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pointerX = 0;
    var pointerY = 0;

    viewport.addEventListener('pointermove', function (e) {
      if (reduced) return;
      var r = viewport.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (card) {
        var chaosJitter = state.morph < 45 ? -2.5 : 0;
        card.style.transform = 'perspective(900px) rotateY(' + (pointerX * 7).toFixed(2) + 'deg) rotateX(' + (-pointerY * 5 + chaosJitter).toFixed(2) + 'deg)';
      }
    });
    viewport.addEventListener('pointerleave', function () {
      pointerX = 0;
      pointerY = 0;
      if (card) card.style.transform = '';
    });

    if (!canvas || typeof window.THREE === 'undefined') return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: window.innerWidth >= 640, powerPreference: 'high-performance' });
    } catch (err) {
      return; // Graceful DOM/CSS fallback active
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, viewport.clientWidth / viewport.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    var dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.35 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(viewport.clientWidth, viewport.clientHeight, false);

    // Ambient + Emerald Optical Rim Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.7));
    var dirLight = new THREE.DirectionalLight(0x25d3a2, 1.8);
    dirLight.position.set(4, 5, 5);
    scene.add(dirLight);
    var rimLight = new THREE.PointLight(0x38bdf8, 1.3, 18);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    // Central Group: Glass Backing Frame + Scanner Gate + Chaos->Clarity Shards
    var studioGroup = new THREE.Group();
    scene.add(studioGroup);

    // Translucent Glass Backing Plate
    var plateGeo = new THREE.BoxGeometry(3.4, 4.4, 0.08);
    var plateMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1422,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.55
    });
    var plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.z = -0.35;
    studioGroup.add(plate);

    // Emerald Wireframe Gate
    var gateGeo = new THREE.BoxGeometry(3.75, 0.06, 0.55);
    var gateMat = new THREE.MeshBasicMaterial({ color: 0x25d3a2, transparent: true, opacity: 0.85 });
    var scannerGate = new THREE.Mesh(gateGeo, gateMat);
    studioGroup.add(scannerGate);

    // Chaos -> Clarity Floating Shards (12 horizontal precision bars)
    var shards = [];
    var shardGeo = new THREE.BoxGeometry(2.5, 0.12, 0.06);
    for (var i = 0; i < 12; i++) {
      var sMat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0x25d3a2 : 0x38bdf8,
        transparent: true,
        opacity: 0.42
      });
      var mesh = new THREE.Mesh(shardGeo, sMat);
      var targetY = 1.65 - i * 0.30;
      mesh.userData = {
        targetY: targetY,
        chaosX: (Math.sin(i * 2.1) * 1.6),
        chaosY: (Math.cos(i * 1.7) * 1.8),
        chaosZ: (Math.sin(i * 3.3) * 0.9) - 0.6,
        chaosRotZ: (i % 2 === 0 ? 1 : -1) * (0.35 + (i % 4) * 0.12)
      };
      studioGroup.add(mesh);
      shards.push(mesh);
    }

    // Orbiting ATS Keyword Nodes (Rings + Glowing Spheres)
    var orbitRingGeo = new THREE.TorusGeometry(2.75, 0.012, 12, 80);
    var orbitRingMat = new THREE.MeshBasicMaterial({ color: 0x25d3a2, transparent: true, opacity: 0.28 });
    var orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = 1.15;
    orbitRing.rotation.y = 0.28;
    scene.add(orbitRing);

    var nodes = [];
    var nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    for (var n = 0; n < 4; n++) {
      var nMat = new THREE.MeshBasicMaterial({ color: n % 2 === 0 ? 0x25d3a2 : 0x38bdf8 });
      var node = new THREE.Mesh(nodeGeo, nMat);
      node.userData = { angle: (n * Math.PI) / 2, radius: 2.75 };
      scene.add(node);
      nodes.push(node);
    }

    function onResize() {
      if (!viewport) return;
      var w = viewport.clientWidth;
      var h = viewport.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', onResize);

    var clock = new THREE.Clock();
    var rafId = 0;
    function animate() {
      rafId = requestAnimationFrame(animate);
      var t = clock.getElapsedTime();

      // Smoothly follow pointer + gentle float
      var targetRotY = pointerX * 0.28 + Math.sin(t * 0.55) * 0.08;
      var targetRotX = -pointerY * 0.18 + Math.cos(t * 0.45) * 0.05;
      if (!reduced) {
        studioGroup.rotation.y += (targetRotY - studioGroup.rotation.y) * 0.06;
        studioGroup.rotation.x += (targetRotX - studioGroup.rotation.x) * 0.06;
        scannerGate.position.y = Math.sin(t * 1.4) * 2.05;
        orbitRing.rotation.z = t * 0.12;
      }

      // Chaos -> Clarity morph interpolation (0..1)
      var clarity = Math.max(0, Math.min(1, state.morph / 100));
      var chaos = 1 - clarity;
      shards.forEach(function (m, idx) {
        var d = m.userData;
        m.position.x = d.chaosX * chaos;
        m.position.y = d.targetY * clarity + d.chaosY * chaos;
        m.position.z = -0.5 * clarity + d.chaosZ * chaos;
        m.rotation.z = d.chaosRotZ * chaos;
        m.material.color.setHex(state.viewMode === 'xray' ? 0x25d3a2 : (idx % 3 === 0 ? 0x25d3a2 : 0x38bdf8));
      });

      // Orbit nodes
      nodes.forEach(function (node, idx) {
        var a = node.userData.angle + (reduced ? 0 : t * 0.42);
        var r = node.userData.radius;
        node.position.x = Math.cos(a) * r;
        node.position.y = Math.sin(a) * r * 0.36 + Math.sin(t + idx) * 0.12;
        node.position.z = Math.sin(a) * r * 0.6 - 0.3;
      });

      renderer.render(scene, camera);
    }

    // Expose re-render hook for morph/industry triggers
    window.__cvStudio3DUpdate = function () {
      if (state.viewMode === 'xray') {
        plateMat.color.setHex(0x062922);
        plateMat.opacity = 0.72;
      } else {
        plateMat.color.setHex(0x0b1422);
        plateMat.opacity = 0.55;
      }
    };

    animate();

    // Pause WebGL loop when offscreen for battery & Lighthouse efficiency
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          if (!rafId) animate();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }).observe(viewport);
    }
  }

  function bindStudioControls() {
    document.querySelectorAll('[data-industry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.industry = btn.getAttribute('data-industry');
        document.querySelectorAll('[data-industry]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        updateDomCard();
      });
    });

    document.querySelectorAll('[data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.viewMode = btn.getAttribute('data-view');
        document.querySelectorAll('[data-view]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        updateDomCard();
        if (window.__cvStudio3DUpdate) window.__cvStudio3DUpdate();
      });
    });

    var morphSlider = $('morphRange');
    if (morphSlider) {
      morphSlider.addEventListener('input', function () {
        state.morph = Number(morphSlider.value);
        updateDomCard();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindStudioControls();
    updateDomCard();
    initThreeStudio();
  });
})();
