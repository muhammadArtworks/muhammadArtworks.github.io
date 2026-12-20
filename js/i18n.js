/**
 * CV Studio Dubai — Bilingual English / Arabic (RTL) Engine
 */
(function () {
  var AR_DICT = {
    // Header & Nav
    'brand.title': 'سي في ستوديو <b>دبي</b>',
    'nav.checker': 'فاحص السيرة المجاني',
    'nav.gallery': 'قبل وبعد',
    'nav.pricing': 'الأسعار',
    'nav.uae': 'معايير الإمارات',
    'nav.about': 'المؤسس',
    'nav.faq': 'الأسئلة',
    'nav.hub': 'مراجعة مجانية',
    'nav.cta': 'افحص سيرتي الآن',

    // Hero
    'hero.eyebrow': 'استوديو هندسة المسار المهني · دبي، الإمارات',
    'hero.title': 'هندسة سيرة ذاتية <span class="hl-grad">تجتاز أنظمة ATS وتفتح لك مقابلات دبي.</span>',
    'hero.sub': 'نحوّل سيرتك الذاتية من ملف عشوائي إلى وثيقة دقيقة مبنية لمعايير التوظيف في الإمارات وبوابات ATS المؤسسية.',
    'hero.ctaPrimary': 'افحص سيرتك مجاناً (نتيجة فورية)',
    'hero.ctaSecondary': 'استعرض الباقات',
    'hero.t1': 'توافق 96%+ مع أنظمة الفرز',
    'hero.t2': 'تسليم Word قابل للتعديل + PDF',
    'hero.t3': 'مصممة لمتطلبات التوظيف في الإمارات',

    // 3D Studio HUD
    'studio.status': 'مختبر ATS البصري · متصل',
    'studio.recruiter': 'نظرة مسؤول التوظيف',
    'studio.xray': 'أشعة ATS النصية',
    'studio.morph': 'التحول (فوضى ← وضوح)',
    'studio.clarity': 'واضح ومهيكل',
    'studio.raw': 'نص غير منسق',
    'studio.ind.finance': 'المالية والتدقيق',
    'studio.ind.cyber': 'الأمن السيبراني والتقنية',
    'studio.ind.aviation': 'الطيران والضيافة',
    'studio.ind.ops': 'العمليات والأمن',
    'studio.hotspot.title': '6ث: المسمى',
    'studio.hotspot.visa': '6ث: التأشيرة',
    'studio.hotspot.metrics': '6ث: الأرقام',

    // Trust Ribbon
    'cred.1.b': '3+ سنوات',
    'cred.1.s': 'استشارات مهنية وكتابة سير ذاتية',
    'cred.2.b': '24–48 ساعة',
    'cred.2.s': 'سرعة التسليم القياسية',
    'cred.3.b': '7–14 يوماً',
    'cred.3.s': 'متابعة وتعديلات بعد التسليم',
    'cred.4.b': 'الإمارات',
    'cred.4.s': 'موجهة لمديري التوظيف في الخليج',
    'sector.strip': 'خبرة مع مرشحين في <b>طيران الإمارات والمطارات</b> · <b>الأمن السيبراني الحكومي</b> · <b>مكاتب التمويل العليا</b> · <b>العمليات واللوجستيات</b>',

    // UAE Authority Bento & Timeline
    'uae.eyebrow': 'معايير سوق العمل الإماراتي',
    'uae.title': 'السيرة الذاتية في الإمارات ليست سيرة عامة.',
    'uae.lead': 'يمسح مسؤولو التوظيف في دبي وأبوظبي السيرة خلال 6 ثوانٍ. نضع الإشارات التي يبحثون عنها في المقدمة بدقة.',
    'bento.1.t': 'حالة التأشيرة والإقامة',
    'bento.1.p': 'وضوح نوع الإقامة (إقامة عمل، زيارة، إقامة ذهبية) لتسريع قرار التوظيف وتفادي الاستبعاد.',
    'bento.2.t': 'فترة الإشعار والجاهزية',
    'bento.2.p': 'إظهار مدة الإشعار أو الجاهزية الفورية للمباشرة لتسهيل جدولة المقابلات.',
    'bento.3.t': 'الخبرة المحلية في الإمارات',
    'bento.3.p': 'إبراز الخبرة الإماراتية والخليجية في الثلث العلوي من الصفحة الأولى.',
    'bento.4.t': 'فئة رخصة القيادة',
    'bento.4.p': 'تفصيل أساسي لوظائف العمليات الميدانية واللوجستيات والقيادة في الإمارات.',
    'bento.5.t': 'الصورة والجنسية: اختياري ذكي',
    'bento.5.p': 'نضيفها فقط عندما تخدم القطاع (مثل الضيافة والطيران) ونتجنبها في القطاعات التي تفضل السرية.',
    'timeline.eyebrow': 'منهجية العمل',
    'timeline.title': 'ثلاث خطوات واضحة من المسودة إلى المقابلة.',
    'step.1.n': '01 / الرفع',
    'step.1.t': 'ارفع سيرتك أو تفاصيلك',
    'step.1.p': 'أرسل ملفك الحالي عبر الموقع أو واتساب مع الوظائف المستهدفة في الإمارات.',
    'step.2.n': '02 / استراتيجية 15 دقيقة',
    'step.2.t': 'جلسة توجيه عبر واتساب',
    'step.2.p': 'نستخلص إنجازاتك الرقمية ونضبط المسمى الوظيفي والكلمات المفتاحية للقطاع.',
    'step.3.n': '03 / المسودة والتعديلات',
    'step.3.t': 'تسليم خلال 24–48 ساعة ودعم 14 يوماً',
    'step.3.p': 'تستلم ملف Word + PDF وتطلب أي تعديلات ضمن فترة المتابعة المجانية.',

    // Transformation Gallery
    'gal.eyebrow': 'معرض التحول · شاهد الفرق',
    'gal.title': 'من سيرة مرفوضة آلياً إلى ملف يجذب المقابلات.',
    'gal.lead': 'اختر المستوى الوظيفي والقطاع، ثم اسحب مؤشر الأشعة لمقارنة أخطاء الاستبعاد الحمراء بالحلول الخضراء.',
    'gal.lvl.mid': 'مستوى متوسط / أخصائي',
    'gal.lvl.senior': 'مدير / قيادي',
    'gal.ind.finance': 'المالية والتدقيق',
    'gal.ind.tech': 'التقنية والأمن',
    'gal.ind.ops': 'العمليات والضيافة',
    'gal.btn.before': 'قبل (استبعاد)',
    'gal.btn.compare': 'مقارنة 50/50',
    'gal.btn.after': 'بعد (معتمد)',
    'case.1.title': 'مشرف عمليات أمنية · دبي',
    'case.1.out': '+3 مقابلات في أسبوعين',
    'case.1.desc': 'إزالة البيانات الشخصية الحساسة وبناء نقاط إنجاز رقمية متوافقة مع شهادة SIRA.',
    'case.2.title': 'محلل أمن سيبراني · أبوظبي',
    'case.2.out': 'اجتياز فرز ATS حكومي',
    'case.2.desc': 'تنظيم مصفوفة ISO 27001 وNESA وSplunk مع خفض نسبة الضوضاء النصية.',
    'case.3.title': 'تحول فعلي من ملف عميل',
    'case.3.out': 'موثق ومخفي البيانات',
    'case.3.desc': 'اضغط على الصورة لمعاينة نموذج حقيقي بعد إعادة الهيكلة وتنظيف الجداول.',

    // Embedded Quick Scan
    'scan.eyebrow': 'فحص ATS المباشر (داخل المتصفح)',
    'scan.title': 'اختبر سيرتك الذاتية الآن في 3 ثوانٍ.',
    'scan.lead': 'ارفع ملف PDF أو DOCX دون إرساله لأي خادم. نحلل التوافق، الأرقام، التواريخ، وإشارات التوظيف الإماراتية فوراً.',
    'scan.drop.t': 'اسحب ملف السيرة هنا أو اضغط للاختيار',
    'scan.drop.s': 'PDF أو DOCX حتى 5 ميجابايت · خصوصية 100% على جهازك',
    'scan.jd.label': 'اختياري: الصق وصف الوظيفة لقياس تطابق الكلمات المفتاحية',
    'scan.jd.ph': 'الصق إعلان الوظيفة هنا…',
    'scan.wait.t': 'بانتظار سيرتك الذاتية',
    'scan.wait.s': 'ستظهر هنا درجة الجاهزية من 100 وأهم الثغرات التي يلاحظها نظام ATS ومسؤولو التوظيف.',
    'scan.full': 'فتح الفاحص الكامل في صفحة مستقلة ←',

    // Pricing & Addons
    'price.eyebrow': 'باقات شفافة',
    'price.title': 'استثمار واضح لبناء حضورك المهني في الإمارات.',
    'price.lead': 'ادفع عبر PayPal أو البطاقة (بما يعادلها بالدولار) أو اطلب مباشرة عبر واتساب للتحويل البنكي الإماراتي.',
    'plan.1.name': 'سيرة ذاتية احترافية',
    'plan.1.turn': '24–48 ساعة',
    'plan.1.cta': 'اختر واطلب الباقة',
    'plan.2.flag': 'الأكثر طلباً',
    'plan.2.name': 'كارير بلس',
    'plan.2.turn': 'أولوية 24–48 ساعة',
    'plan.2.cta': 'اختر كارير بلس',
    'plan.3.name': 'الملف التنفيذي الكامل',
    'plan.3.turn': 'نطاق مخصص',
    'plan.3.price': 'عرض مخصص',
    'plan.3.cta': 'احسب السعر وادفع',
    'addon.title': 'تخصيص إضافات سريعة',
    'addon.sub': 'أضف أي خدمة تكميلية لطلبك وسيتم احتساب الإجمالي تلقائياً:',
    'addon.cta': 'تابع بالاختيارات',

    // Founder, Reviews, FAQ, Hub
    'about.eyebrow': 'مؤسس الاستوديو',
    'about.title': 'مرحباً، أنا محمد نعمان.',
    'about.p': 'أساعد الكفاءات في الإمارات والخليج على انتزاع مقابلات عمل حقيقية منذ عام 2021 عبر هندسة السير الذاتية المتوافقة مع ATS، وإعادة صياغة لينكدإن، والتوجيه المهني المخصص. كل ملف يُكتب من الصفر حسب مسارك لا من قوالب جاهزة.',
    'rev.eyebrow': 'نتائج العملاء',
    'rev.title': 'تجارب موثقة من قطاعات حيوية في الإمارات.',
    'faq.eyebrow': 'الأسئلة الشائعة',
    'faq.title': 'كل ما تحتاج معرفته قبل البدء.',
    'hub.eyebrow': 'مراجعة مجانية وتواصل مباشر',
    'hub.title': 'هل تفضل مراجعة يدوية من فريقنا؟',
    'hub.tab1': 'رفع السيرة للمراجعة المجانية',
    'hub.tab2': 'إرسال رسالة مباشرة',
    'hub.consent': 'أوافق على استخدام سيرتي الذاتية حصرياً لغرض المراجعة والتواصل معي من قبل CV Studio Dubai دون مشاركتها علناً.',
    'hub.sendCv': 'إرسال السيرة للمراجعة',
    'hub.sendMsg': 'إرسال الرسالة',

    // Drawer
    'ck.title': 'إتمام الطلب',
    'ck.pp': 'الدفع عبر PayPal / البطاقة',
    'ck.wa': 'اطلب وأكّد عبر واتساب (تحويل بنكي / كاش)',
    'ck.note': 'تُعالج مدفوعات PayPal بما يعادلها بالدولار الأمريكي. للتحويل البنكي المحلي في الإمارات أو Wise أو الكاش، استخدم زر واتساب.'
  };

  var originals = new Map();
  var currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    var html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!originals.has(el)) {
        originals.set(el, el.innerHTML);
      }
      if (currentLang === 'ar' && AR_DICT[key]) {
        el.innerHTML = AR_DICT[key];
      } else {
        el.innerHTML = originals.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (!originals.has(el)) {
        originals.set(el, el.getAttribute('placeholder') || '');
      }
      el.setAttribute('placeholder', currentLang === 'ar' && AR_DICT[key] ? AR_DICT[key] : originals.get(el));
    });

    var langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.textContent = currentLang === 'ar' ? 'EN' : 'العربية';

    var arTitle = html.getAttribute('data-title-ar');
    if (!html.getAttribute('data-title-en')) {
      html.setAttribute('data-title-en', document.title);
    }
    if (currentLang === 'ar' && arTitle) {
      document.title = arTitle;
    } else if (html.getAttribute('data-title-en')) {
      document.title = html.getAttribute('data-title-en');
    }

    try { localStorage.setItem('cvs_lang', currentLang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('cvstudio:langchange', { detail: { lang: currentLang } }));
  }

  window.CV_I18N = {
    getLang: function () { return currentLang; },
    setLang: applyLanguage,
    t: function (key, fallback) {
      if (currentLang === 'ar' && AR_DICT[key]) return AR_DICT[key];
      return fallback !== undefined ? fallback : key;
    }
  };
})();
