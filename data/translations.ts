export type Lang = 'en' | 'ur';

export const translations = {
  en: {
    brandName: 'ALVI CONSTRUCTION',
    brandSub: 'Builders & Civil Contractors',
    nav: {
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Book Free Site Visit',
    },
    limitedBanner: 'Limited monthly site visit slots available in Karachi.',
    hero: {
      eyebrow: 'Karachi builder and developer',
      h1: 'From Empty Plot to Finished Home',
      h2: 'One engineering team for drawings, BOQ, grey structure and finishing.',
      primaryBtn: 'Book Free Site Visit',
      secondaryBtn: 'See Our Work',
    },
    stats: [
      { value: 20, suffix: '+', label: 'Years Experience' },
      { value: 196, suffix: '+', label: 'Team Members' },
      { value: 6, suffix: '', label: 'Service Areas' },
      { value: 0, suffix: '', label: 'Free Site Visit', displayText: 'Free' },
    ],
    brandsStripLabel: 'Specified Material Brands',
    brands: ['Amreli Steels', 'Falcon Cement', 'Pakistan Cables', 'Master Tiles', 'ICI Dulux', 'Popular Pipes'],
    about: {
      eyebrow: 'About Us',
      title: 'Meet the Engineer Behind Every Build',
      story:
        'Alvi Construction Company is a Karachi-based builder, developer and civil engineering contractor delivering residential, commercial, industrial and infrastructure projects across Pakistan. Working alongside R.N Alvi Construction Company & Engineering Works, our team handles planning, 3D maps, BOQ, grey structure, turnkey finishing, renovation, steel fabrication and solar installation.',
      founderName: 'Engineer Rizwan Mahmood Alvi',
      founderRole: 'Founder & Principal Civil Engineer',
      founderBio:
        'Trained in Civil Engineering at NED University with hands-on field experience in Pakistan and the UAE. Every site is supervised with structural discipline, clear documentation, and direct accountability.',
      missionLabel: 'Our Mission',
      mission:
        'Build safe, durable, well-finished spaces on schedule with honest communication and accountable site supervision.',
      visionLabel: 'Our Vision',
      vision:
        'Be a go-to Pakistani construction partner known for engineering integrity, dependable delivery and long-term client trust.',
    },
    problemSolution: {
      eyebrow: 'The Industry Problem',
      title: 'Why Do Projects Run Late?',
      problems: [
        'No BOQ',
        'Too many contractors',
        'Rate surprises',
        'No engineer on site',
      ],
      solutionEyebrow: 'Our Solution',
      solutionTitle: 'One Team, Plot to Keys',
      receiveLabel: 'What you receive',
      steps: [
        {
          num: '01',
          title: 'Visit and Scope',
          desc: 'Free site visit in Karachi to inspect your plot, levels, and requirements.',
          receive: 'Site assessment & feasibility brief',
        },
        {
          num: '02',
          title: 'Design and BOQ',
          desc: 'Architectural floor plans, 3D maps, and a clear Bill of Quantities before work starts.',
          receive: '3D elevations, structural drawings & itemized BOQ',
        },
        {
          num: '03',
          title: 'Engineered Construction',
          desc: 'One responsible team executing grey structure and finishing with branded materials.',
          receive: 'Weekly progress updates & engineer supervision',
        },
        {
          num: '04',
          title: 'Inspection and Handover',
          desc: 'Stage-wise quality checks, testing, and final key handover.',
          receive: 'Tested systems & final keys in hand',
        },
      ],
    },
    services: {
      eyebrow: 'What We Do',
      title: 'Complete Construction & Engineering Services',
      items: [
        {
          title: 'Residential & Commercial',
          desc: 'Custom homes, bungalows, and commercial buildings engineered for Karachi conditions.',
        },
        {
          title: 'Grey Structure & Turnkey',
          desc: 'Earthquake-resistant RCC grey structure or complete key-in-hand luxury finishing.',
        },
        {
          title: 'Architecture, 3D Maps & BOQ',
          desc: 'Practical floor plans, 3D elevations, structural drawings, and itemized BOQs.',
        },
        {
          title: 'Renovation & Interiors',
          desc: 'Structural remodeling, modern kitchens, bathrooms, tile work, and interior upgrades.',
        },
        {
          title: 'Solar & Steel Fabrication',
          desc: 'Residential and commercial solar installations alongside custom structural steel work.',
        },
        {
          title: 'Civil Works',
          desc: 'Site development, excavation, roadworks, boundary walls, and industrial civil contracting.',
        },
      ],
      enquire: 'Enquire on WhatsApp',
    },
    projects: {
      eyebrow: 'Previous Projects',
      title: 'Real Site Work Across Karachi',
      subtitle: 'Add your project photos to /public/projects and update projects.json anytime.',
      filters: {
        all: 'All',
        homes: 'Homes',
        commercial: 'Commercial',
      },
    },
    machinery: {
      eyebrow: 'Own Machinery & Fleet',
      title: 'In-House Equipment for Faster, Controlled Execution',
      items: ['Excavators', 'Dumpers', 'Tractors', 'Dozers', 'Total Station'],
    },
    packages: {
      eyebrow: 'Construction Packages',
      title: 'Clear Scope Options (Customized After Site Visit)',
      items: [
        {
          name: 'Grey Structure',
          desc: 'Complete structural shell including excavation, RCC framing, brickwork, plastering, and water tanks.',
          cta: 'Request Grey Structure BOQ',
        },
        {
          name: 'Turnkey',
          desc: 'End-to-end construction from foundation to final paint, tiles, woodwork, electrical, and sanitary fittings.',
          cta: 'Request Turnkey BOQ',
        },
        {
          name: 'Renovation',
          desc: 'Targeted structural extensions, waterproofing, and modern interior finishing for existing properties.',
          cta: 'Book Renovation Visit',
        },
      ],
    },
    finder: {
      eyebrow: '3-Question Project Finder',
      title: 'Get a Tailored Consultation on WhatsApp',
      subtitle: 'Answer 3 quick questions and send your plot details directly to Engineer Rizwan Mahmood Alvi.',
      q1: '1. What is your plot size?',
      q1Options: ['120 Sq. Yards', '240 Sq. Yards', '400 Sq. Yards', '500+ Sq. Yards / Commercial'],
      q2: '2. Which service do you need?',
      q2Options: ['Grey Structure', 'Complete Turnkey', 'Architecture & BOQ', 'Renovation / Solar'],
      q3: '3. When do you plan to start?',
      q3Options: ['Immediately', 'Within 1–3 Months', 'Just Planning / Exploring'],
      cta: 'Send Answers to WhatsApp',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'How is the construction cost calculated?',
          a: 'Cost depends on your plot size, covered area, number of stories, structural design, and finishing material choices. We prepare a transparent, itemized BOQ after inspecting your plot.',
        },
        {
          q: 'How is the project timeline decided?',
          a: 'Timelines are determined by project scope, covered area, and whether you choose Grey Structure or Turnkey finishing. A clear stage-wise schedule is agreed upon before work begins.',
        },
        {
          q: 'Which materials do you use?',
          a: 'We specify established brands such as Amreli Steels, Falcon Cement, and Pakistan Cables, with exact grades documented in your written BOQ.',
        },
        {
          q: 'How do payment stages work?',
          a: 'Payments are linked to verified construction milestones—such as foundation, slab pours, brickwork, plastering, and finishing—documented clearly in your contract.',
        },
        {
          q: 'Who supervises the construction site?',
          a: 'Every project is supervised by qualified civil engineers under the direct oversight of Engineer Rizwan Mahmood Alvi (NED University Alumni).',
        },
        {
          q: 'Do you provide architectural 3D maps and structural drawings?',
          a: 'Yes. We handle architectural floor plans, 3D elevations, structural drawings, and itemized BOQs before construction starts.',
        },
        {
          q: 'What happens during the free site visit?',
          a: 'Our engineering team visits your plot in Karachi to check access, levels, and surroundings, discusses your requirements, and outlines the next steps.',
        },
        {
          q: 'Do you handle renovation and solar installation?',
          a: 'Yes. We undertake residential and commercial renovations, interior upgrades, structural steel fabrication, and solar installations.',
        },
      ],
    },
    ps: {
      label: 'P.S.',
      text: 'The most expensive mistake in construction is starting without a clear BOQ and engineering drawings—it leads to mid-project rate hikes, material compromises, and months of delay. Book your free site visit first and see your plan on paper before spending a single rupee on site.',
      cta: 'Book Free Site Visit on WhatsApp',
    },
    footer: {
      about: 'Karachi-based builder, developer and civil engineering contractor led by Engineer Rizwan Mahmood Alvi.',
      locationsLabel: 'Offices',
      contactLabel: 'Contact',
      copyright: '© 2026 Alvi Construction Company. All rights reserved.',
    },
    testimonials: {
      eyebrow: 'Client Feedback',
      title: 'Verified Client Experiences',
      items: [],
    },
  },
  ur: {
    brandName: 'علوی کنسٹرکشن',
    brandSub: 'بلڈرز اینڈ سول کنٹریکٹرز',
    nav: {
      about: 'ہمارے بارے میں',
      services: 'سروسز',
      projects: 'پروجیکٹس',
      faq: 'سوالات',
      contact: 'رابطہ',
      cta: 'مفت سائٹ وزٹ بُک کریں',
    },
    limitedBanner: 'کراچی میں اس ماہ محدود مفت سائٹ وزٹ دستیاب ہیں۔',
    hero: {
      eyebrow: 'کراچی بلڈر اینڈ ڈویلپر',
      h1: 'خالی پلاٹ سے اپنے گھر تک',
      h2: 'نقشے، BOQ، گرے اسٹرکچر اور مکمل فنشنگ کے لیے ایک ہی انجینئرنگ ٹیم۔',
      primaryBtn: 'مفت سائٹ وزٹ بُک کریں',
      secondaryBtn: 'ہمارا کام دیکھیں',
    },
    stats: [
      { value: 20, suffix: '+', label: 'سالہ تجربہ' },
      { value: 196, suffix: '+', label: 'ٹیم ممبرز' },
      { value: 6, suffix: '', label: 'سروس ایریاز' },
      { value: 0, suffix: '', label: 'مفت سائٹ وزٹ', displayText: 'مفت' },
    ],
    brandsStripLabel: 'معیاری تعمیراتی برانڈز',
    brands: ['امریلی اسٹیلز', 'فالکن سیمنٹ', 'پاکستان کیبلز', 'ماسٹر ٹائلز', 'آئی سی آئی ڈولکس', 'پاپولر پائپس'],
    about: {
      eyebrow: 'ہمارے بارے میں',
      title: 'ہر تعمیر کے پیچھے موجود انجینئر سے ملیں',
      story:
        'علوی کنسٹرکشن کمپنی کراچی میں قائم ایک مستند بلڈر، ڈویلپر اور سول انجینئرنگ کنٹریکٹر ہے جو پاکستان بھر میں رہائشی، کمرشل، صنعتی اور انفراسٹرکچر پروجیکٹس مکمل کرتی ہے۔ آر این علوی کنسٹرکشن کمپنی اینڈ انجینئرنگ ورکس کے ساتھ مل کر ہماری ٹیم پلاننگ، تھری ڈی نقشے، BOQ، گرے اسٹرکچر، ٹرن کی فنشنگ، رینویشن، اسٹیل فیبریکیشن اور سولر انسٹالیشن کی مکمل خدمات فراہم کرتی ہے۔',
      founderName: 'انجینئر رضوان محمود علوی',
      founderRole: 'بانی اور پرنسپل سول انجینئر',
      founderBio:
        'این ای ڈی یونیورسٹی سے سول انجینئرنگ کی تربیت یافتہ اور پاکستان و متحدہ عرب امارات کا عملی تجربہ۔ ہر سائٹ کی نگرانی مکمل انجینئرنگ اصولوں اور شفاف دستاویزات کے ساتھ کی جاتی ہے۔',
      missionLabel: 'ہمارا مشن',
      mission:
        'ایماندارانہ رابطے اور ذمہ دار سائٹ نگرانی کے ساتھ مقررہ وقت پر محفوظ، پائیدار اور معیاری عمارتیں تعمیر کرنا۔',
      visionLabel: 'ہمارا وژن',
      vision:
        'ایک ایسا قابلِ اعتماد پاکستانی تعمیراتی شراکت دار بننا جو انجینئرنگ دیانتداری اور معیاری کام کے لیے جانا جائے۔',
    },
    problemSolution: {
      eyebrow: 'بنیادی مسئلہ',
      title: 'پروجیکٹس تاخیر کا شکار کیوں ہوتے ہیں؟',
      problems: [
        'BOQ کے بغیر آغاز',
        'بہت سے ٹھیکیدار',
        'ریٹس میں اچانک اضافہ',
        'سائٹ پر انجینئر کی عدم موجودگی',
      ],
      solutionEyebrow: 'ہمارا حل',
      solutionTitle: 'ایک ٹیم، پلاٹ سے چابی تک',
      receiveLabel: 'آپ کو کیا ملتا ہے',
      steps: [
        {
          num: '01',
          title: 'سائٹ وزٹ اور جائزہ',
          desc: 'کراچی میں آپ کے پلاٹ کا مفت معائنہ اور ضروریات کی تفصیل۔',
          receive: 'سائٹ کا مکمل جائزہ اور ابتدائی رہنمائی',
        },
        {
          num: '02',
          title: 'ڈیزائن اور BOQ',
          desc: 'تعمیر سے پہلے فلور پلان، تھری ڈی نقشے اور مکمل لاگت کا تخمینہ۔',
          receive: 'تھری ڈی ایلیویشن، اسٹرکچرل ڈرائنگز اور BOQ',
        },
        {
          num: '03',
          title: 'انجینئرڈ تعمیر',
          desc: 'ایک ذمہ دار ٹیم کے ذریعے معیاری میٹریل کے ساتھ گرے اسٹرکچر اور فنشنگ۔',
          receive: 'ہفتہ وار اپڈیٹس اور انجینئر کی نگرانی',
        },
        {
          num: '04',
          title: 'معائنہ اور حوالگی',
          desc: 'ہر مرحلے پر کوالٹی چیک اور مکمل جانچ کے بعد چابی کی حوالگی۔',
          receive: 'مکمل جانچ کے بعد گھر کی چابیاں',
        },
      ],
    },
    services: {
      eyebrow: 'ہماری خدمات',
      title: 'مکمل تعمیراتی اور انجینئرنگ سروسز',
      items: [
        {
          title: 'رہائشی اور کمرشل تعمیرات',
          desc: 'کراچی کے ماحول کے مطابق جدید گھر، بنگلے اور کمرشل عمارتیں۔',
        },
        {
          title: 'گرے اسٹرکچر اور ٹرن کی',
          desc: 'زلزلہ مزاحم آر سی سی گرے اسٹرکچر یا مکمل لگژری فنشنگ۔',
        },
        {
          title: 'آرکیٹیکچر، 3D نقشے اور BOQ',
          desc: 'عملی فلور پلان، تھری ڈی ایلیویشن، اسٹرکچرل ڈرائنگز اور BOQ۔',
        },
        {
          title: 'رینویشن اور انٹیریئرز',
          desc: 'موجودہ گھروں کی جدید کاری، کچن، باتھ روم اور ٹائل ورک۔',
        },
        {
          title: 'سولر اور اسٹیل فیبریکیشن',
          desc: 'گھریلو و کمرشل سولر سسٹمز اور کسٹم اسٹیل فیبریکیشن۔',
        },
        {
          title: 'سول ورکس',
          desc: 'سائٹ ڈویلپمنٹ، کھدائی، روڈ ورکس اور صنعتی سول کنٹریکٹنگ۔',
        },
      ],
      enquire: 'واٹس ایپ پر رابطہ کریں',
    },
    projects: {
      eyebrow: 'سابقہ پروجیکٹس',
      title: 'کراچی میں ہمارا عملی کام',
      subtitle: 'آپ /public/projects میں اپنی تصاویر شامل کر کے projects.json اپڈیٹ کر سکتے ہیں۔',
      filters: {
        all: 'تمام',
        homes: 'گھر',
        commercial: 'کمرشل',
      },
    },
    machinery: {
      eyebrow: 'اپنی مشینری اور آلات',
      title: 'تیز اور معیاری کام کے لیے ذاتی مشینری',
      items: ['ایکسکیویٹرز', 'ڈمپرز', 'ٹریکٹرز', 'ڈوزرز', 'ٹوٹل اسٹیشن'],
    },
    packages: {
      eyebrow: 'تعمیراتی پیکجز',
      title: 'واضح تعمیراتی آپشنز (سائٹ وزٹ کے بعد حتمی BOQ)',
      items: [
        {
          name: 'گرے اسٹرکچر',
          desc: 'کھدائی، آر سی سی فریم، چنائی، پلاسٹر اور پانی کے ٹینک سمیت مکمل بنیادی ڈھانچہ۔',
          cta: 'گرے اسٹرکچر BOQ طلب کریں',
        },
        {
          name: 'ٹرن کی (مکمل تیاری)',
          desc: 'بنیاد سے لے کر پینٹ، ٹائلز، لکڑی کے کام، بجلی اور سینیٹری تک مکمل تعمیر۔',
          cta: 'ٹرن کی BOQ طلب کریں',
        },
        {
          name: 'رینویشن',
          desc: 'موجودہ گھروں اور عمارتوں کی توسیع، واٹر پروفنگ اور جدید انٹیریئر فنشنگ۔',
          cta: 'رینویشن وزٹ بُک کریں',
        },
      ],
    },
    finder: {
      eyebrow: '3 سوالات پر مشتمل پروجیکٹ فائنڈر',
      title: 'واٹس ایپ پر فوری مشاورت حاصل کریں',
      subtitle: '3 آسان سوالات کے جواب دیں اور اپنے پلاٹ کی تفصیلات براہِ راست انجینئر رضوان محمود علوی کو بھیجیں۔',
      q1: '1. آپ کے پلاٹ کا سائز کیا ہے؟',
      q1Options: ['120 گز', '240 گز', '400 گز', '500+ گز / کمرشل'],
      q2: '2. آپ کو کون سی سروس درکار ہے؟',
      q2Options: ['گرے اسٹرکچر', 'مکمل ٹرن کی', 'نقشہ اور BOQ', 'رینویشن / سولر'],
      q3: '3. آپ کب کام شروع کرنا چاہتے ہیں؟',
      q3Options: ['فوری طور پر', '1 سے 3 ماہ میں', 'ابھی صرف معلومات درکار ہیں'],
      cta: 'جوابات واٹس ایپ پر بھیجیں',
    },
    faq: {
      eyebrow: 'عام سوالات',
      title: 'اکثر پوچھے جانے والے سوالات',
      items: [
        {
          q: 'تعمیر کی لاگت کا حساب کیسے لگایا جاتا ہے؟',
          a: 'لاگت کا انحصار پلاٹ کے سائز، کورڈ ایریا، منزلوں کی تعداد اور فنشنگ کے معیار پر ہوتا ہے۔ ہم پلاٹ کے معائنے کے بعد مکمل BOQ تیار کرتے ہیں۔',
        },
        {
          q: 'پروجیکٹ مکمل ہونے کا وقت کیسے طے ہوتا ہے؟',
          a: 'مدت کا تعین کام کی نوعیت اور کورڈ ایریا کے مطابق کیا جاتا ہے اور معاہدے میں مرحلہ وار شیڈول شامل ہوتا ہے۔',
        },
        {
          q: 'آپ کون سا میٹریل استعمال کرتے ہیں؟',
          a: 'ہم امریلی اسٹیلز، فالکن سیمنٹ اور پاکستان کیبلز جیسے مستند برانڈز استعمال کرتے ہیں جن کی تفصیل BOQ میں درج ہوتی ہے۔',
        },
        {
          q: 'ادائیگی کے مراحل کیسے کام کرتے ہیں؟',
          a: 'ادائیگیاں تعمیر کے واضح مراحل (مثلاً بنیاد، چھت، چنائی، پلاسٹر اور فنشنگ) سے منسلک ہوتی ہیں۔',
        },
        {
          q: 'سائٹ کی نگرانی کون کرتا ہے؟',
          a: 'ہر پروجیکٹ کی نگرانی انجینئر رضوان محمود علوی (این ای ڈی یونیورسٹی) کی براہِ راست زیرِ نگرانی مستند سول انجینئرز کرتے ہیں۔',
        },
        {
          q: 'کیا آپ 3D نقشے اور اسٹرکچرل ڈرائنگز فراہم کرتے ہیں؟',
          a: 'جی ہاں، تعمیر شروع کرنے سے پہلے فلور پلان، تھری ڈی ایلیویشن، اسٹرکچرل ڈرائنگز اور BOQ تیار کیے جاتے ہیں۔',
        },
        {
          q: 'مفت سائٹ وزٹ میں کیا ہوتا ہے؟',
          a: 'ہماری انجینئرنگ ٹیم کراچی میں آپ کے پلاٹ کا معائنہ کرتی ہے، آپ کی ضروریات سنتی ہے اور اگلے مراحل کی رہنمائی کرتی ہے۔',
        },
        {
          q: 'کیا آپ رینویشن اور سولر انسٹالیشن بھی کرتے ہیں؟',
          a: 'جی ہاں، ہم رہائشی و کمرشل رینویشن، اسٹیل فیبریکیشن اور سولر سسٹمز کی تنصیب بھی کرتے ہیں۔',
        },
      ],
    },
    ps: {
      label: 'نوٹ',
      text: 'تعمیر میں سب سے مہنگی غلطی واضح BOQ اور انجینئرنگ نقشوں کے بغیر کام شروع کرنا ہے—جس سے بعد میں ریٹس بڑھتے ہیں اور کام تاخیر کا شکار ہوتا ہے۔ پہلے اپنا مفت سائٹ وزٹ بُک کریں اور کاغذ پر مکمل منصوبہ دیکھیں۔',
      cta: 'واٹس ایپ پر مفت سائٹ وزٹ بُک کریں',
    },
    footer: {
      about: 'انجینئر رضوان محمود علوی کی زیرِ قیادت کراچی کا مستند بلڈر، ڈویلپر اور سول انجینئرنگ کنٹریکٹر۔',
      locationsLabel: 'دفاتر',
      contactLabel: 'رابطہ',
      copyright: '© 2026 علوی کنسٹرکشن کمپنی۔ جملہ حقوق محفوظ ہیں۔',
    },
    testimonials: {
      eyebrow: 'کلائنٹس کی رائے',
      title: 'مصدقہ کلائنٹ تجربات',
      items: [],
    },
  },
} as const;
