/**
 * CV Studio Dubai — Client-Side ATS Parser & Scoring Engine (pdf.js + jszip)
 * Shared by the Homepage Embedded Quick-Scan Funnel and standalone checker.html.
 */
(function () {
  var MAX_BYTES = 5 * 1024 * 1024;
  var MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STRONG = /^(led|managed|delivered|increased|reduced|built|developed|implemented|designed|launched|supervised|trained|coordinated|achieved|improved|created|negotiated|streamlined|generated|maintained|oversaw|directed|organised|organized|resolved|prepared|monitored|audited|handled|processed|prevented|secured|enforced|conducted|investigated|installed|repaired|sold|served|opened|closed|ensured|reported|inspected|patrolled|issued|planned|analysed|analyzed|collaborated|mentored|recruited|reviewed|executed|operated|drove)$/;
  var NOTVERB = /^(skilled|experienced|qualified|motivated|dedicated|detailed|talented|certified|educated|seasoned|committed|related|based|limited|advanced|detail|united)$/;
  var WEAK = /^(responsible|duties|worked|helped|assisted|involved|tasked|participated|was|were|did|doing|taking|looking|checking|having)$/;
  var CLICHES = [
    'hard working', 'hardworking', 'hard-working', 'team player', 'good communication',
    'excellent communication', 'results-oriented', 'result oriented', 'self-motivated',
    'detail-oriented', 'detail oriented', 'dynamic', 'passionate', 'fast learner',
    'quick learner', 'honest', 'punctual', 'think outside the box', 'go-getter',
    'responsible for', 'references available', 'seeking a challenging', 'people person'
  ];
  var TITLE = /(manager|officer|engineer|supervisor|accountant|executive|assistant|coordinator|specialist|analyst|developer|designer|driver|technician|administrator|consultant|director|nurse|teacher|sales|receptionist|cashier|guard|agent|secretary|lead|representative|associate|intern|graduate|electrician|chef|barista|merchandiser|storekeeper|operator|inspector|clerk|controller|architect|auditor|pilot|cabin)/i;
  var EDU = /(bachelor|master|bsc|msc|b\.?com|m\.?com|mba|diploma|degree|university|college|school|matric|intermediate|certificate|graduat)/i;
  var STOP = /^(the|and|for|with|you|your|our|are|will|this|that|from|have|has|can|all|any|who|what|about|into|their|them|they|such|etc|also|other|more|must|should|would|able|ability|work|working|team|role|job|candidate|candidates|required|requirements|responsibilities|responsibility|experience|years|year|skills|skill|strong|knowledge|including|within|across|looking|join|company|position|plus|good|excellent|well|using|use|based|new|high|level|least|minimum|preferred|essential|duties|apply|hiring|seeking|opportunity|ensure|support|provide|related|not|one|two|its|than|may|both|each|day|time|full|part|degree|nationality|salary|benefits)$/;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function cut(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }
  function stem(w) {
    return w.replace(/[.\-]+$/, '').replace(/(ing|ed|es|s)$/, '');
  }

  function configureWorker() {
    if (window.pdfjsLib && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
  }

  function readPdf(buf) {
    configureWorker();
    return pdfjsLib.getDocument({ data: buf }).promise.then(function (doc) {
      var pages = [];
      var p = Promise.resolve();
      for (var n = 1; n <= doc.numPages; n++) {
        (function (i) {
          p = p.then(function () {
            return doc.getPage(i).then(function (pg) { return pg.getTextContent(); });
          }).then(function (tc) {
            var out = '';
            var ly = null;
            tc.items.forEach(function (t) {
              var y = t.transform[5];
              if (ly !== null && Math.abs(y - ly) > 3) out += '\n';
              else if (out && !/\s$/.test(out)) out += ' ';
              out += t.str;
              ly = y;
            });
            pages.push(out);
          });
        })(n);
      }
      return p.then(function () {
        return { text: pages.join('\n'), pages: doc.numPages };
      });
    });
  }

  function readDocx(buf) {
    return JSZip.loadAsync(buf).then(function (z) {
      var docXml = z.file('word/document.xml');
      if (!docXml) throw new Error('Invalid DOCX');
      return docXml.async('string');
    }).then(function (xml) {
      var t = xml
        .replace(/<\/w:p>/g, '\n')
        .replace(/<w:br[^>]*\/>/g, '\n')
        .replace(/<w:tab\/>/g, ' ')
        .replace(/<[^>]+>/g, '');
      var el = document.createElement('textarea');
      el.innerHTML = t;
      return {
        text: el.value,
        pages: Math.max(1, Math.round(el.value.split(/\s+/).length / 500))
      };
    });
  }

  function atsMatch(cv, jd) {
    var re = /[a-z][a-z+#.\-]{2,}/g;
    var jw = jd.toLowerCase().match(re) || [];
    var freq = {};
    jw.forEach(function (w) {
      w = w.replace(/[.\-]+$/, '');
      if (w.length < 3 || STOP.test(w)) return;
      var k = stem(w);
      (freq[k] = freq[k] || { n: 0, w: w }).n++;
    });
    var keys = Object.keys(freq).sort(function (a, b) { return freq[b].n - freq[a].n; }).slice(0, 25);
    var have = {};
    (cv.toLowerCase().match(re) || []).forEach(function (w) { have[stem(w)] = 1; });
    var hit = [];
    var miss = [];
    keys.forEach(function (k) { (have[k] ? hit : miss).push(freq[k].w); });
    return { pct: keys.length ? Math.round((hit.length / keys.length) * 100) : 0, hit: hit, miss: miss, n: keys.length };
  }

  function analyse(raw, pages, jd) {
    var nowD = new Date();
    var NOW = nowD.getFullYear() + nowD.getMonth() / 12;
    var M = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?,?\\s*';
    function fmtY(v) {
      var y = Math.floor(v);
      var m = Math.min(11, Math.max(0, Math.round((v - y) * 12)));
      return MN[m] + ' ' + y;
    }

    var text = raw.replace(/\b(0?[1-9]|1[0-2])[\/.](19|20)(\d\d)\b/g, function (_, m, a, b) {
      return MON[m - 1] + ' ' + a + b;
    });
    var lines = text.split('\n').map(function (l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var words = text.split(/\s+/).filter(Boolean).length;

    function head(re) {
      return lines.some(function (l) { return l.split(' ').length <= 5 && re.test(l); });
    }

    var hasExp = head(/\b(work experience|professional experience|experience|employment history|work history|employment|career history)\b/i);
    var hasEdu = head(/\b(education|qualifications?|academic)\b/i);
    var hasSkills = head(/\b(skills|competencies|technical skills|core skills)\b/i);
    var email = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    var phone = /(\+?\d[\d\s\-()]{8,}\d)/.test(text);
    var signals = [!!email, phone, hasExp, hasEdu, hasSkills].filter(Boolean).length;

    if (words < 120) {
      return {
        notCv: true,
        reason: 'We found only ' + words + ' readable words. If your CV is an image or scanned PDF, ATS parsers cannot read it. Export directly from Word or Google Docs.'
      };
    }
    if (signals < 3) {
      return {
        notCv: true,
        reason: 'This file does not look like a structured CV (missing clear Experience, Education, Skills, or contact sections).'
      };
    }

    var C = {
      contact: { n: 'Contact & UAE essentials', m: 20, g: 0 },
      content: { n: 'Content & impact', m: 30, g: 0 },
      lang: { n: 'Language & polish', m: 20, g: 20 },
      struct: { n: 'Structure & readability', m: 15, g: 0 },
      time: { n: 'Career timeline', m: 15, g: 0 }
    };
    var F = [];
    function f(sev, t, w, ev) { F.push({ s: sev, t: t, w: w, e: ev || [] }); }
    function ok(t) { F.push({ s: 'ok', t: t, w: '', e: [] }); }
    function pts(c, n) { C[c].g += n; }
    function sub(n) { C.lang.g = Math.max(0, C.lang.g - n); }

    if (email) {
      var bad = /(\d{4,}|cool|sexy|boy|girl|king|queen|princess|baby|love|hot|angel)/i.test(email[0].split('@')[0]);
      if (bad) {
        pts('contact', 2);
        f('low', 'Email address looks informal', 'Use a clean firstname.lastname@ email for UAE corporate roles.', [email[0]]);
      } else {
        pts('contact', 4);
        ok('Professional email address');
      }
    } else {
      f('high', 'No email address detected', 'Place your email in plain body text near the top—not inside a header graphic.');
    }

    if (phone) { pts('contact', 4); ok('Phone / WhatsApp number found'); }
    else { f('high', 'No phone number detected', 'UAE recruiters call or WhatsApp first. Add +971 or your active mobile number.'); }

    if (/(dubai|abu dhabi|sharjah|ajman|ras al|fujairah|umm al|\buae\b|u\.a\.e|united arab emirates)/i.test(lines.slice(0, 14).join(' '))) {
      pts('contact', 2);
      ok('UAE location shown at top');
    } else {
      f('low', 'No UAE city near header', 'Add "Dubai, UAE" or your target emirate under your name so location filters include you.');
    }

    if (/(visa|residence|resident|emirates id|golden|visit|cancelled|own transfer)/i.test(text)) {
      pts('contact', 5);
      ok('UAE visa / residency status listed');
    } else {
      f('med', 'Visa status is missing', 'UAE recruiters filter by availability to start. Add e.g. "UAE Employment Visa · Available to join".');
    }

    if (/(notice period|available (immediately|from|to join)|availability|joining|can join|immediate)/i.test(text)) {
      pts('contact', 3);
      ok('Notice period / availability included');
    } else {
      f('med', 'Notice period is missing', 'State "Notice period: 30 days" or "Immediate joining" clearly.');
    }

    if (/linkedin/i.test(text)) { pts('contact', 2); ok('LinkedIn profile link present'); }
    else { f('low', 'No LinkedIn URL detected', 'Include your LinkedIn URL in the header block.'); }

    var content = lines.filter(function (l) { return l.split(' ').length >= 4 && l.indexOf('@') < 0; });
    var nC = Math.max(1, content.length);
    var strong = 0, weak = 0, weakL = [], numN = 0, noNumStrong = [];

    content.forEach(function (l) {
      var w = l.replace(/^[^A-Za-z]+/, '').split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
      var isStrong = STRONG.test(w) || (/ed$/.test(w) && w.length > 4 && !NOTVERB.test(w) && !WEAK.test(w));
      var isWeak = WEAK.test(w);
      var hasNum = /\d/.test(l.replace(/(19|20)\d{2}/g, '').replace(/\b\d{1,2}[\/.]\d{1,2}\b/g, '').replace(/\+?\d[\d\s\-()]{7,}\d/g, ''));
      if (isStrong) strong++;
      if (isWeak) { weak++; if (weakL.length < 2) weakL.push(l); }
      if (hasNum) numN++;
      else if (isStrong && noNumStrong.length < 2) noNumStrong.push(l);
    });

    if (content.length < 4) {
      f('high', 'Minimal achievement detail', 'Add 3–5 concise achievement bullets per role.');
    } else {
      var sS = strong / nC;
      var wS = weak / nC;
      pts('content', Math.max(0, Math.min(10, Math.round(10 * (sS / 0.45) - 10 * wS))));
      if (wS >= 0.12) {
        f(wS >= 0.3 ? 'high' : 'med', 'Experience reads like job duties', 'Replace passive phrases ("Responsible for…") with outcomes you delivered.', weakL);
      } else if (sS < 0.25) {
        f('med', 'Few strong action verbs', 'Lead bullets with verbs like Delivered, Reduced, Led, or Automated.');
      } else {
        ok('Strong action verbs across bullets');
      }

      var r = numN / nC;
      pts('content', Math.round(12 * Math.min(1, r / 0.35)));
      if (r < 0.12) {
        f('high', 'Almost no quantified metrics', 'Only ' + numN + ' of ' + content.length + ' lines contain a number. Add AED budgets, %, team size, or turnaround times.', noNumStrong);
      } else if (r < 0.25) {
        f('med', 'Few measurable results', 'Quantify more bullets with volume, revenue, SLA, or cost savings.', noNumStrong);
      } else {
        ok('Metrics and quantified results present');
      }
    }

    var si = -1;
    lines.forEach(function (l, i) {
      if (si < 0 && l.split(' ').length <= 4 && /^(professional |career |personal )?(summary|profile|objective|about me|career objective)\b/i.test(l)) si = i;
    });
    var sumText = si >= 0 ? lines.slice(si + 1, si + 5).join(' ') : '';
    var clTotal = 0, clFound = [];
    CLICHES.forEach(function (c) {
      var n = text.toLowerCase().split(c).length - 1;
      if (n) { clTotal += n; clFound.push(n > 1 ? c + ' (x' + n + ')' : c); }
    });

    if (si < 0) {
      f('med', 'No executive summary at top', 'Add a sharp 3-line summary with your target title, years of experience, and UAE core strengths.');
    } else {
      pts('content', 3);
      var sl = sumText.toLowerCase();
      var gen = (CLICHES.filter(function (c) { return sl.indexOf(c) >= 0; }).length >= 2) ||
        /(seeking|looking for) (a|an) [^.]*(position|opportunity|role|job)/i.test(sumText) ||
        /^(to |a )?(obtain|get|secure|seek)/i.test(sumText);
      if (/\d/.test(sumText)) pts('content', 2);
      else f('low', 'Summary lacks specific numbers', 'Include years of experience or portfolio scale in your top summary.', [cut(sumText, 100)]);
      if (gen) f('high', 'Generic objective-style summary', 'Replace "seeking a challenging role" with what value you deliver to UAE employers.', [cut(sumText, 100)]);
      else { pts('content', 3); ok('Targeted summary at top'); }
    }

    var lp = (raw.match(/(^|[\s,(:|•-])(dubai|abu dhabi|sharjah|ajman|uae|english|arabic|urdu|hindi|pakistan|india|philippines|nepal|egypt)\b/g) || []).map(function (x) {
      return x.replace(/^[\s,(:|•-]+/, '');
    });
    if (lp.length) {
      sub(4);
      f('high', 'Capitalisation slips detected', 'Proper nouns like Dubai, UAE, and languages should be capitalised.', lp.slice(0, 3));
    } else {
      ok('Capitalisation looks clean');
    }

    if (clTotal >= 1) {
      sub(clTotal >= 6 ? 8 : clTotal >= 3 ? 5 : 2);
      f(clTotal >= 3 ? 'high' : 'med', 'Generic clichés weaken ATS ranking', 'Replace buzzwords ("hard working", "team player") with verifiable competencies.', clFound.slice(0, 5));
    } else {
      ok('Free of empty clichés');
    }

    var pers = (text.match(/\b(religion|father'?s? name|marital status|date of birth|d\.?o\.?b\.?|passport\s*(?:no|number)|age)\s*[:\-–]/gi) || []).map(function (x) {
      return x.toLowerCase().replace(/[:\-–\s]+$/, '');
    });
    if (pers.length) {
      sub(3);
      f('med', 'Unnecessary personal fields', 'Remove religion, passport number, father name, or marital status—they consume space and add privacy risk.', pers.filter(function (x, i) { return pers.indexOf(x) === i; }));
    }

    hasExp ? (pts('struct', 4), ok('Standard Experience heading')) : f('high', 'Missing clear Experience heading', 'Use "Professional Experience" or "Work Experience" so ATS parsers map your roles.');
    hasEdu ? (pts('struct', 3), ok('Education section parsed')) : f('med', 'Missing Education heading', 'Add an "Education" section with degree and institution.');
    hasSkills ? (pts('struct', 3), ok('Skills section parsed')) : f('med', 'Missing Skills heading', 'Add a dedicated "Core Skills" section with job-relevant keywords.');

    if (TITLE.test(lines.slice(0, 10).join(' '))) { pts('struct', 2); ok('Target job title near header'); }
    else { f('med', 'No target title near top', 'Place your exact target job title right below your name.'); }

    if ((pages === 1 || pages === 2) && words >= 250 && words <= 900) pts('struct', 3);
    else {
      pts('struct', 1);
      f('low', pages > 2 ? 'CV exceeds 2 pages (' + pages + ' pages)' : 'Word count outside ideal 300–850 range (' + words + ' words)', 'Keep CVs focused to 1–2 pages with crisp, scannable bullets.');
    }

    var rg = new RegExp('(' + M + ')?((?:19|20)\\d{2})\\s*(?:-|–|—|to|until|till)\\s*(?:(' + M + ')?((?:19|20)\\d{2})|(present|current|now|date|ongoing))', 'gi');
    var ranges = [], lastEnd = 0;
    lines.forEach(function (l) {
      if (EDU.test(l)) return;
      var m;
      rg.lastIndex = 0;
      while ((m = rg.exec(l))) {
        var s = +m[2] + (m[1] ? Math.max(0, MON.indexOf(m[1].slice(0, 3).toLowerCase())) / 12 : 0.5);
        var e = m[5] ? NOW : +m[4] + (m[3] ? Math.max(0, MON.indexOf(m[3].slice(0, 3).toLowerCase())) / 12 : 0.5);
        if (e >= s && s > 1980 && e <= NOW + 1) ranges.push({ s: s, e: e, now: !!m[5] });
      }
    });
    ranges.sort(function (a, b) { return a.s - b.s; });
    var gaps = [], cur = null;
    ranges.forEach(function (r) {
      if (!cur) cur = { s: r.s, e: r.e };
      else if (r.s <= cur.e) cur.e = Math.max(cur.e, r.e);
      else { if (r.s - cur.e > 1.2) gaps.push({ a: cur.e, b: r.s }); cur = { s: r.s, e: r.e }; }
      lastEnd = Math.max(lastEnd, r.e);
    });

    if (ranges.length >= 2) {
      pts('time', 6);
      ok('Dated career history parsed');
      if (!gaps.length) { pts('time', 5); ok('Continuous career timeline'); }
      else {
        pts('time', Math.max(0, 5 - gaps.length * 2.5));
        f('med', 'Timeline gap over 12 months', 'Briefly note study, relocation, or consulting to prevent recruiter assumptions.', gaps.slice(0, 2).map(function (g) { return fmtY(g.a) + ' → ' + fmtY(g.b); }));
      }
      if (lastEnd >= NOW - 0.9) pts('time', 4);
      else f('high', 'Most recent dated role ended ' + fmtY(lastEnd), 'Update with current activity, freelance work, or certifications.');
    } else {
      pts('time', 3);
      f('high', 'Incomplete job dates', 'Use consistent "Month Year – Month Year" dates for every role.');
    }

    var ats = null;
    if (jd && jd.split(/\s+/).length >= 20) {
      ats = atsMatch(raw, jd);
      if (ats.pct < 55) f('high', 'Low job-advert keyword match (' + ats.pct + '%)', 'Incorporate missing relevant keywords naturally.', ['Missing: ' + ats.miss.slice(0, 8).join(', ')]);
      else if (ats.pct < 78) f('med', 'Moderate keyword match (' + ats.pct + '%)', 'Add missing terms where accurate.', ['Missing: ' + ats.miss.slice(0, 8).join(', ')]);
      else ok('Strong job-advert keyword match (' + ats.pct + '%)');
    }

    var score = 0;
    Object.keys(C).forEach(function (k) { score += C[k].g; });
    score = Math.max(0, Math.min(100, Math.round(score)));
    var order = { high: 0, med: 1, low: 2, ok: 3 };
    F.sort(function (a, b) { return order[a.s] - order[b.s]; });

    var verdict = score >= 85 ? 'Interview-Ready Foundation' : score >= 70 ? 'Good, With Fixable Gaps' : score >= 52 ? 'Needs Strategic Rewriting' : 'High ATS Rejection Risk';
    var recPkg = score < 75 ? 'plus' : 'starter';

    return {
      notCv: false,
      score: score,
      verdict: verdict,
      recPkg: recPkg,
      cats: C,
      items: F,
      words: words,
      pages: pages,
      ats: ats,
      view: {
        name: cut(lines[0], 42),
        email: email ? email[0] : '',
        phone: phone,
        roles: ranges.length,
        sec: { Experience: hasExp, Education: hasEdu, Skills: hasSkills, Summary: si >= 0 },
        preview: lines.slice(0, 26).join('\n')
      }
    };
  }

  function processFile(file, jdText) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error('No file selected.'));
      var isPdf = /\.pdf$/i.test(file.name);
      var isDocx = /\.docx$/i.test(file.name);
      if (!isPdf && !isDocx) return reject(new Error('Please upload a PDF or DOCX file.'));
      if (file.size > MAX_BYTES) return reject(new Error('File exceeds the 5 MB limit.'));
      if ((isPdf && !window.pdfjsLib) || (isDocx && !window.JSZip)) {
        return reject(new Error('Document reader libraries are still loading or offline. Please retry.'));
      }
      var r = new FileReader();
      r.onerror = function () { reject(new Error('Could not read file from disk.')); };
      r.onload = function () {
        var job = isPdf ? readPdf(r.result) : readDocx(r.result);
        job.then(function (doc) {
          resolve({ raw: doc, analysis: analyse(doc.text, doc.pages, jdText || '') });
        }).catch(function () {
          reject(new Error('Could not parse this file. Ensure it is not password-protected or corrupted.'));
        });
      };
      r.readAsArrayBuffer(file);
    });
  }

  window.CV_ATS_ENGINE = {
    processFile: processFile,
    analyse: analyse,
    esc: esc
  };
})();
