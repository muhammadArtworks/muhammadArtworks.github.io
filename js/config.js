/**
 * CV Studio Dubai — Central Configuration
 * Edit PayPal links, package prices, add-ons, WhatsApp number, and API endpoints here.
 */
window.CV_STUDIO_CONFIG = {
  brand: {
    name: 'CV Studio Dubai',
    founder: 'Muhammad Noman',
    domain: 'https://cvstudio.qzz.io',
    linkedin: 'https://www.linkedin.com/in/muhammadartworks',
    instagram: 'https://www.instagram.com/nomanexplore/'
  },

  whatsapp: {
    number: '971566601998',
    display: '+971 56 660 1998',
    baseUrl: 'https://wa.me/971566601998?text='
  },

  endpoints: {
    uploadAppsScript: 'https://script.google.com/macros/s/AKfycbyG0NPCVl__SQllNiFmHWxE7q4ggCimHKQLJ-C6wAUHgISL7Ymoq3e-MZkYWmTvi3z5/exec',
    web3formsUrl: 'https://api.web3forms.com/submit',
    web3formsAccessKey: '7d1caaca-bd82-4513-8630-b614b5c66cbe'
  },

  currency: {
    defaultCurrency: 'AED',
    aedPerUsd: 3.6725
  },

  paypal: {
    /* Option 1: Set your PayPal.me handle (e.g. 'MuhammadNoman'). Leave '' if using direct Payment Links below. */
    paypalMeHandle: '',
    /* Option 2: Paste exact PayPal Payment Link URLs from paypal.com/buttons or PayPal Payment Links */
    starterLink: '',
    plusLink: '',
    customLink: ''
  },

  packages: {
    starter: {
      id: 'starter',
      name: 'Professional CV',
      nameAr: 'سيرة ذاتية احترافية',
      desc: 'ATS-conscious CV rewrite · Editable Word + PDF · 24–48h',
      descAr: 'إعادة كتابة متوافقة مع ATS · ملف Word + PDF · 24–48 ساعة',
      aed: 99,
      custom: false
    },
    plus: {
      id: 'plus',
      name: 'Career Plus',
      nameAr: 'كارير بلس',
      desc: 'ATS CV + Cover Letter + LinkedIn Rewrite · 14-day revisions',
      descAr: 'سيرة ATS + رسالة تغطية + تحديث لينكدإن · تعديلات 14 يوماً',
      aed: 199,
      popular: true,
      custom: false
    },
    custom: {
      id: 'custom',
      name: 'Complete Executive Profile',
      nameAr: 'الملف المهني التنفيذي الكامل',
      desc: 'Full CV + LinkedIn Optimisation + 1-on-1 Roadmap & Interview Prep',
      descAr: 'سيرة تنفيذية + تحسين لينكدإن + خارطة طريق وتحضير للمقابلات',
      aed: 299,
      custom: true
    }
  },

  addons: [
    { id: 'rush', label: '+24h Priority Rush', labelAr: '+أولوية تسليم 24 ساعة', aed: 49 },
    { id: 'cover', label: '+Tailored Cover Letter', labelAr: '+رسالة تغطية مخصصة', aed: 49 },
    { id: 'linkedin', label: '+LinkedIn Full Rewrite', labelAr: '+إعادة كتابة لينكدإن', aed: 79 },
    { id: 'interview', label: '+Mock Interview Prep (30m)', labelAr: '+جلسة محاكاة مقابلة (30 د)', aed: 99 }
  ]
};
