// V8 reviewed bilingual content and original asset references.
// Classic script: load before app.js; no network fetch or build dependency.

const ASSETS = {
  "cases": [
    {
      "id": "taajeer-finance",
      "pillar": "development",
      "logos": [
        {
          "src": "./assets/images/taajeer-finance-logo-1.jpg",
          "alt": "شعار Taajeer Finance",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/taajeer-finance-scene.jpg",
      "latin": true,
      "mark": "./assets/images/taajeer-finance-mark.png"
    },
    {
      "id": "scrubs-valley",
      "pillar": "development",
      "logos": [
        {
          "src": "./assets/images/scrubs-valley-logo-1.jpg",
          "alt": "شعار Scrub Valley",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/scrubs-valley-scene.jpg",
      "latin": true,
      "mark": "./assets/images/scrubs-valley-mark.png"
    },
    {
      "id": "saico",
      "pillar": "governance",
      "logos": [
        {
          "src": "./assets/images/saico-logo-1.jpg",
          "alt": "شعار SAICO Insurance",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/saico-scene.jpg",
      "latin": true,
      "mark": "./assets/images/saico-mark.png"
    },
    {
      "id": "taajeer-auto-ops",
      "pillar": "governance",
      "logos": [
        {
          "src": "./assets/images/taajeer-auto-ops-logo-1.jpg",
          "alt": "شعار Taajeer Auto Sales",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/taajeer-auto-ops-scene.jpg",
      "latin": true,
      "mark": "./assets/images/taajeer-auto-ops-mark.png"
    },
    {
      "id": "taajeer-auto-cx",
      "pillar": "strategy",
      "logos": [
        {
          "src": "./assets/images/taajeer-auto-ops-logo-1.jpg",
          "alt": "شعار Taajeer Auto Sales",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/taajeer-auto-cx-scene.jpg",
      "latin": true,
      "mark": "./assets/images/taajeer-auto-ops-mark.png"
    },
    {
      "id": "romansiah",
      "pillar": "enterprise",
      "logos": [
        {
          "src": "./assets/images/romansiah-logo-1.jpg",
          "alt": "شعار الرومانسية",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/romansiah-scene.jpg",
      "latin": false,
      "mark": "./assets/images/romansiah-mark.png"
    },
    {
      "id": "aloula-poultry",
      "pillar": "strategy",
      "logos": [
        {
          "src": "./assets/images/aloula-poultry-logo-1.jpg",
          "alt": "شعار الأولى للدواجن",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/aloula-poultry-scene.jpg",
      "latin": false,
      "mark": "./assets/images/aloula-poultry-mark.png"
    },
    {
      "id": "asool-poultry",
      "pillar": "strategy",
      "logos": [
        {
          "src": "./assets/images/asool-poultry-logo-1.png",
          "alt": "شعار الجمعية التعاونية لمنتجي الدواجن بمنطقة عسير",
          "kind": "original"
        },
        {
          "src": "./assets/images/asool-poultry-logo-2.png",
          "alt": "شعار دواجن أصول",
          "kind": "original"
        }
      ],
      "scene": "./assets/images/asool-poultry-scene.jpg",
      "latin": false,
      "mark": ""
    },
    {
      "id": "boursat-riyadh",
      "pillar": "development",
      "logos": [
        {
          "src": "./assets/images/boursat-riyadh-logo-1.jpg",
          "alt": "شعار بورصة الرياض",
          "kind": "reference"
        }
      ],
      "scene": "./assets/images/boursat-riyadh-scene.jpg",
      "latin": false,
      "mark": "./assets/images/boursat-riyadh-mark.png"
    }
  ],
  "products": [
    {
      "id": "smartpoultry",
      "brand": "smart",
      "logo": "./assets/images/smartpoultry-logo.png",
      "url": "https://smartpoultry.ai/"
    },
    {
      "id": "tuwayq",
      "brand": "tuwayq",
      "logo": "./assets/images/tuwayq-logo.png",
      "url": "https://tuwayq.com/"
    }
  ],
  "services": [
    {
      "id": "strategy",
      "icon": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"m12 8 2 4-4 2 2-6ZM12 2v2m0 16v2M2 12h2m16 0h2\"/>"
    },
    {
      "id": "enterprise",
      "icon": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"6\" rx=\"2\"/><rect x=\"3\" y=\"15\" width=\"18\" height=\"6\" rx=\"2\"/><path d=\"M7 6h.01M7 18h.01M12 9v6m-5-3h10\"/>"
    },
    {
      "id": "governance",
      "icon": "<path d=\"M12 2 3.5 6v6c0 5 4 8 8.5 10 4.5-2 8.5-5 8.5-10V6L12 2Z\"/><path d=\"m8 12 2.5 2.5 5-5\"/>"
    },
    {
      "id": "development",
      "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 8h18m-10 3-3 3 3 3m3-6 3 3-3 3\"/>"
    }
  ],
  "logo": "./assets/images/alareebict-logo.png"
};

const COPY = {
  "ar": {
    "nav": {
      "home": "الرئيسية",
      "services": "خدماتنا",
      "approach": "منهجيتنا",
      "success": "خبراتنا",
      "about": "عن الشركة",
      "contact": "تواصل معنا"
    },
    "hero": {
      "eyebrow": "شريكك في الاستشارات التقنية والتحول الرقمي",
      "title": "قرارات تقنية مدروسة.<br>تبدأ من <span class=\"accent\">فهم أعمالك.</span>",
      "desc": "نساعدك على تقييم جاهزية منشأتك الرقمية، وترتيب أولوياتها، وبناء خارطة طريق تربط التقنية بأهداف الأعمال. ونجمع الخبرة الاستشارية والابتكار وتطوير المشاريع التقنية لدعم خطواتك التالية.",
      "primary": "احجز جلسة",
      "secondary": "استكشف خدماتنا",
      "proof": [
        "شركة سعودية",
        "خبرة استشارية وتنفيذية",
        "حلول رقمية من تطويرنا"
      ],
      "art": "التحول يبدأ بفهم الأعمال."
    },
    "homeServices": {
      "eyebrow": "خدماتنا",
      "title": "استشارات توجّه القرار. وحلول تخدم الأعمال.",
      "desc": "ثلاث خدمات استشارية لتوجيه قراراتك، وخدمة الابتكار وتطوير المشاريع التقنية لتحويل الأفكار والفرص إلى مشاريع قابلة للتنفيذ والنمو."
    },
    "homeApproach": {
      "eyebrow": "منهجيتنا",
      "title": "وضوح في البداية.<br>وأولويات تقود العمل.",
      "desc": "نفهم التحدي، ونقيّم الوضع الحالي، ونحدد معك أولويات العمل."
    },
    "homeExperience": {
      "eyebrow": "خبرات عبر القطاعات",
      "title": "خبرة تنطلق من واقع الأعمال."
    },
    "homePlatforms": {
      "eyebrow": "من تطويرنا",
      "title": "حلول رقمية لاحتياجات متخصصة.",
      "desc": "نماذج تجمع فهم احتياجات القطاع بتصميم الحلول وتطويرها."
    },
    "band": {
      "title": "ما الخطوة التالية لأعمالك؟",
      "desc": "لنناقش أولويات منشأتك ونحدد نقطة الانطلاق المناسبة للتحول أو التطوير.",
      "cta": "ناقش أولوياتك معنا"
    },
    "servicesPage": {
      "title": "خدمات تقنية تنطلق من أهداف أعمالك",
      "desc": "من تقييم الجاهزية وتوجيه الاستثمار إلى استقرار الأنظمة والابتكار وتطوير المشاريع التقنية؛ نحدد معك مسار العمل المناسب لاحتياجاتك."
    },
    "serviceCommon": {
      "scope": "نطاق الخدمة",
      "scopeIntro": "نحدد نطاق العمل والمخرجات وفق أهداف منشأتك وواقعها التشغيلي والتقني.",
      "outputs": "مخرجات الخدمة",
      "start": "كيف نبدأ؟",
      "startText": "نبدأ بلقاء لفهم أهدافك وتحدياتك، ثم نتفق على نطاق العمل والمخرجات والخطوات التالية.",
      "sidebarTitle": "لنبدأ من أولوياتك",
      "sidebarDesc": "شاركنا تحديات منشأتك لنحدد معك مسار العمل المناسب.",
      "cta": "احجز جلسة"
    },
    "steps": [
      [
        "فهم الأعمال",
        "نفهم أهداف المنشأة وتحدياتها وطريقة عملها."
      ],
      [
        "تقييم الواقع",
        "نراجع العمليات والأنظمة والبيانات والجاهزية الرقمية."
      ],
      [
        "تحديد الأولويات",
        "نوازن بين الأثر المتوقع للمبادرات والجاهزية والمخاطر."
      ],
      [
        "بناء خارطة الطريق",
        "نحدد مراحل العمل والمسؤوليات وآلية متابعة التقدم."
      ]
    ],
    "approachPage": {
      "title": "نفهم الواقع. ونحدد الاتجاه.",
      "desc": "لكل منشأة نقطة انطلاق مختلفة. نربط تشخيص الوضع الحالي بقرارات عملية وخارطة طريق تخدم أهداف الأعمال.",
      "valueTitle": "ماذا يضيف هذا النهج؟",
      "valueDesc": "أساس واضح لاتخاذ القرار وتوجيه الجهد والاستثمار.",
      "values": [
        [
          "فهم مشترك للتحدي",
          "نربط متطلبات التقنية بأهداف المنشأة واحتياجات فرق العمل."
        ],
        [
          "أولويات تستند إلى التقييم",
          "نوضح الأثر المتوقع لكل مبادرة ومتطلباتها ومخاطرها لدعم القرار."
        ],
        [
          "خارطة عمل واضحة",
          "نحوّل التوصيات إلى مراحل ومبادرات ومسؤوليات محددة."
        ],
        [
          "حوكمة تدعم التقدم",
          "نتابع المبادرات ونراجع القرارات وفق نطاق العمل المتفق عليه."
        ]
      ]
    },
    "about": {
      "title": "الأريب الدولية لتقنية المعلومات | شركاؤك في التحول الرقمي",
      "desc": "خبرة سعودية تجمع فهم الأعمال بالاستشارات التقنية والابتكار وتطوير المشاريع التقنية.",
      "heading": "نفهم الأعمال.<br>ونوائم التقنية مع أهدافها.",
      "p1": "الأريب الدولية لتقنية المعلومات شركة استشارية وتقنية سعودية مقرها الخبر في المنطقة الشرقية. نعمل مع المنشآت لتقييم قدراتها الرقمية، وتحديد أولوياتها، ومواءمة الأنظمة والاستثمارات التقنية مع أهداف الأعمال.",
      "p2": "تشمل خدماتنا استراتيجية التحول الرقمي والذكاء الاصطناعي، واستقرار الأنظمة المؤسسية، والقيادة التقنية التنفيذية وحوكمة التحول، إلى جانب الابتكار وتطوير المشاريع التقنية من خلال AlareebICT Lab. وتعكس منصتا SmartPoultry.AI وطويق.كوم خبرتنا العملية في تطوير حلول متخصصة."
    },
    "contact": {
      "title": "لنناقش أولوياتك التقنية",
      "desc": "سواء كنت تخطط للتحول، أو تراجع أنظمتك الحالية، أو لديك فكرة أو مشروع تقني؛ نبدأ بفهم احتياجاتك وفرصك.",
      "question": "ما التحدي الذي ترغب في مناقشته؟",
      "help": "اختر مجال اهتمامك للتعرّف على الخدمة المناسبة لاحتياجك.",
      "label": "مجال الاهتمام",
      "placeholder": "اختر مجالًا",
      "other": "أحتاج إلى تحديد الأولويات",
      "button": "احجز جلسة",
      "note": "يمكنك تعديل الخدمة في صفحة الحجز.",
      "channels": "تواصل مباشر",
      "phone": "الجوال",
      "email": "البريد الإلكتروني",
      "location": "مقرنا",
      "address": "الخبر، المنطقة الشرقية"
    },
    "services": [
      {
        "id": "strategy",
        "name": "استراتيجية التحول الرقمي والذكاء الاصطناعي: التقييم وخارطة الطريق",
        "en": "Digital Transformation & AI Strategy Assessment & Roadmap",
        "short": "تقييم للجاهزية وخارطة طريق ترتّب المبادرات وفق قيمتها المتوقعة للأعمال.",
        "intro": "يبدأ الاستثمار في التقنية بفهم الجاهزية والأولويات. نقيّم قدرات منشأتك الرقمية واستعدادها للذكاء الاصطناعي، ونحدد الفرص ذات القيمة، ثم نبني استراتيجية وخارطة طريق تناسب أهدافها وقدراتها.",
        "scope": [
          "تقييم النضج الرقمي والجاهزية للذكاء الاصطناعي",
          "مراجعة العمليات والأنظمة والبيانات الحالية",
          "تحليل الفجوات والفرص والمخاطر",
          "تحديد حالات استخدام ذات قيمة متوقعة للأعمال",
          "ترتيب المبادرات وبناء خارطة الطريق"
        ],
        "out": [
          "تقييم واضح للوضع الحالي والفجوات",
          "مبادرات مرتّبة حسب الأثر المتوقع والجاهزية",
          "استراتيجية وخارطة طريق توجّهان مراحل العمل والاستثمار"
        ],
        "displayName": "استراتيجية التحول الرقمي والذكاء الاصطناعي: التقييم وخارطة الطريق"
      },
      {
        "id": "enterprise",
        "name": "استقرار أنظمة ERP والأنظمة المؤسسية",
        "en": "ERP & Enterprise Systems Stabilization",
        "short": "تشخيص للتعثر وخطة لتحسين استقرار الأنظمة ومدى استفادة الأعمال منها.",
        "intro": "تحتاج التحديات المتكررة في أنظمة تخطيط موارد المؤسسة (ERP) والأنظمة المؤسسية إلى تشخيص يربط التقنية بالعمليات والبيانات. نحدد أسباب التعثر، ونقيّم خيارات التحسين أو الاستبدال، وندعم قرارك وفق احتياجات الأعمال.",
        "scope": [
          "تقييم أنظمة ERP والأنظمة المؤسسية المرتبطة بها",
          "تحليل الفجوات الوظيفية والتقنية والتشغيلية",
          "مراجعة جودة البيانات والتكاملات",
          "تقييم مدى استخدام الأنظمة وتوافقها مع العمليات",
          "تحديد أولويات الاستقرار والتحسين وخيارات التطوير"
        ],
        "out": [
          "تشخيص لأسباب التعثر والفجوات",
          "توصيات تدعم قرار التحسين أو الاستبدال",
          "خطة مرحلية للاستقرار وتحسين الاستفادة من الأنظمة"
        ],
        "displayName": "استقرار أنظمة ERP والأنظمة المؤسسية"
      },
      {
        "id": "governance",
        "name": "القيادة التقنية التنفيذية الاستشارية وحوكمة التحول",
        "en": "Fractional CIO & Transformation Governance",
        "short": "دعم استشاري للقيادة التنفيذية يربط القرارات التقنية بالأولويات والحوكمة، ويستفيد من شراكتنا في البنية المؤسسية (EA).",
        "intro": "تحتاج قرارات التقنية إلى رؤية تجمع أهداف الأعمال والاستثمارات والمخاطر. نقدم دورًا استشاريًا للقيادة التقنية التنفيذية (Fractional CIO) لمساعدة القيادات على توجيه المبادرات، وتوضيح المسؤوليات، ومتابعة التحول. وتدعم شراكتنا مع BOC Group في البنية المؤسسية (EA) هذا النهج، بربط الخبرة الاستشارية بمنصات النمذجة المؤسسية المناسبة.",
        "scope": [
          "دعم القيادات التنفيذية في القرارات التقنية",
          "مواءمة التوجه التقني مع أهداف الأعمال",
          "مراجعة محفظة المبادرات وأولويات الاستثمار",
          "تقييم الخيارات التقنية والموردين",
          "تطوير أطر الحوكمة والمسؤوليات ومتابعة التقدم",
          "دعم مواءمة البنية المؤسسية (EA) مع أهداف التحول، والاستفادة من حلول BOC Group بحسب متطلبات المنشأة."
        ],
        "out": [
          "أولويات تقنية واضحة ومرتبطة بأهداف المنشأة",
          "أطر للحوكمة والمسؤوليات واتخاذ القرار",
          "آلية لمتابعة المبادرات والمخاطر والتقدم",
          "توصيات للبنية المؤسسية ومجالات الاستفادة من المنصات الداعمة للحوكمة والتحول وفق نطاق العمل."
        ],
        "displayName": "القيادة التقنية التنفيذية الاستشارية وحوكمة التحول",
        "subtitle": "شريك البنية المؤسسية – BOC Group"
      },
      {
        "id": "development",
        "name": "الابتكار وتطوير المشاريع التقنية",
        "en": "Innovation & Tech Venture Development",
        "short": "من احتضان الأفكار ودراسة الفرص إلى تطوير المنتجات التقنية وإطلاقها وتأهيلها للاستثمار.",
        "intro": "من خلال AlareebICT Lab، نعمل مع المبتكرين وأصحاب الأفكار في مختلف مراحلها، ورواد الأعمال والقيادات التنفيذية والمؤسسات، لتحويل الفرص إلى مشاريع تقنية قابلة للتنفيذ والنمو والاستثمار. نجمع الابتكار وتطوير المنتجات الرقمية والبرمجيات مع دراسة الجدوى والجاهزية الاستثمارية، من الفكرة إلى الإطلاق.",
        "scope": [
          "احتضان الأفكار والابتكار المؤسسي (Startup Incubation & Corporate Innovation) والتحقق من الفرص واحتياجات السوق (Market Validation).",
          "تطوير نماذج الأعمال (Business Model)، ودراسة الجدوى التقنية والتجارية والمالية، والنمذجة المالية (Financial Modeling) والعائد المتوقع على الاستثمار (ROI).",
          "تصميم المنتجات الرقمية وتجربة المستخدم (UX/UI)، وإثبات المفهوم (PoC)، وتطوير المنتج الأولي القابل للاستخدام (MVP).",
          "تطوير التطبيقات والمنصات والبرمجيات المخصصة، بما في ذلك حلول التقنية المالية (FinTech) وفق المتطلبات والضوابط ذات الصلة.",
          "تقييم وتطوير حلول الذكاء الاصطناعي (AI)، بما فيها وكلاء الذكاء الاصطناعي (AI Agents)، والذكاء الاصطناعي الوكيلي (Agentic AI)، والأنظمة متعددة الوكلاء (MAS)، والنماذج اللغوية الكبيرة (LLMs) بحسب احتياج المشروع.",
          "الأتمتة الذكية (Intelligent Automation)، وتكامل البيانات والأنظمة وواجهات البرمجة (APIs)، والاختبار والتحسين.",
          "التخطيط للإطلاق في السوق (Go-to-Market)، وإعداد خارطة للنمو والجاهزية الاستثمارية (Investment Readiness)."
        ],
        "out": [
          "فرصة تقنية مدروسة ونموذج أعمال واضح، مع تقييم الجدوى وخارطة طريق للتنفيذ.",
          "إثبات مفهوم (PoC) أو منتج أولي (MVP) أو منتج رقمي مطوّر وفق نطاق المشروع ومرحلته.",
          "مخرجات تقنية وتجربة استخدام ومراحل تنفيذ محددة، مع تقييم مؤشرات النجاح وقابلية النمو.",
          "الإطلاق والجاهزية الاستثمارية (Launch & Investment Readiness): تهيئة المشروع للإطلاق في السوق، ودعم الوصول إلى الفرص والمبادرات الاستثمارية والتمويلية المناسبة لتحويل الفكرة إلى مشروع قابل للنجاح والنمو والاستدامة."
        ],
        "displayName": "الابتكار وتطوير المشاريع التقنية",
        "subtitle": "من خلال AlareebICT Lab",
        "scopeIntro": "نحدد نطاق العمل وفق مرحلة الفكرة أو المشروع، ونربط احتياجات السوق بالجدوى التجارية والتقنية والمالية.",
        "startText": "شاركنا فكرتك، حتى لو كانت في بدايتها ولم تؤسس شركة بعد، أو تحديًا في مشروع قائم. نبدأ بلقاء لاستكشاف الفرصة، ثم نحدد معك نطاق الدراسة والتطوير ومراحل الإطلاق والجاهزية الاستثمارية بحسب الاحتياج.",
        "sidebarTitle": "ابدأ بفكرتك أو مشروعك",
        "sidebarDesc": "سواء كنت مبتكرًا في بداية الطريق، أو رائد أعمال، أو قائدًا تنفيذيًا، أو مستثمرًا يستكشف فرصة تقنية، نناقش معك الخطوة المناسبة.",
        "heroCta": "ناقش فكرتك أو مشروعك",
        "band": {
          "title": "من الفكرة إلى مشروع تقني قابل للنمو.",
          "desc": "لنستكشف فرصتك ونحدد معك مراحل التطوير والإطلاق والجاهزية الاستثمارية.",
          "cta": "ناقش فكرتك معنا"
        }
      }
    ]
  },
  "en": {
    "nav": {
      "home": "Home",
      "services": "Services",
      "approach": "Our Approach",
      "success": "Our Experience",
      "about": "About AlareebICT",
      "contact": "Contact"
    },
    "hero": {
      "eyebrow": "Technology consulting & digital transformation",
      "title": "Sound technology decisions.<br>Grounded in <span class=\"accent\">your business.</span>",
      "desc": "We help you assess your digital capabilities, set priorities and build a roadmap aligned with your business goals. Our consulting, innovation and technology venture development expertise supports your next steps.",
      "primary": "Book a Session",
      "secondary": "Explore our services",
      "proof": [
        "Saudi expertise",
        "Consulting and implementation experience",
        "Software developed by AlareebICT"
      ],
      "art": "Transformation starts with understanding your business."
    },
    "homeServices": {
      "eyebrow": "Our services",
      "title": "Advice that guides decisions. Solutions that serve your business.",
      "desc": "Three consulting services to guide technology decisions, complemented by innovation and tech venture development to turn ideas and opportunities into viable ventures."
    },
    "homeApproach": {
      "eyebrow": "Our approach",
      "title": "A clear starting point.<br>Priorities that guide action.",
      "desc": "We understand your challenge, assess the current state and work with you to set priorities."
    },
    "homeExperience": {
      "eyebrow": "Experience across sectors",
      "title": "Experience grounded in real business needs."
    },
    "homePlatforms": {
      "eyebrow": "Developed by AlareebICT",
      "title": "Digital solutions for specific business needs.",
      "desc": "Examples of how sector knowledge informs the design and development of our solutions."
    },
    "band": {
      "title": "What comes next for your business?",
      "desc": "Let’s discuss your challenges and identify the right starting point for transformation or software development.",
      "cta": "Discuss your priorities"
    },
    "servicesPage": {
      "title": "Technology services shaped by your business goals",
      "desc": "From assessing readiness and guiding investment to stabilizing enterprise systems and developing technology ventures, we help you choose a path that fits your needs."
    },
    "serviceCommon": {
      "scope": "Scope of the service",
      "scopeIntro": "We define the scope and deliverables around your business goals, operations and technology environment.",
      "outputs": "Service deliverables",
      "start": "How we begin",
      "startText": "We start with a discussion of your challenges and goals, then agree on the scope, deliverables and next steps.",
      "sidebarTitle": "Start with your priorities",
      "sidebarDesc": "Tell us about your current challenge so we can discuss the right approach.",
      "cta": "Book a Session"
    },
    "steps": [
      [
        "Understand the business",
        "Clarify your goals, challenges and operating model."
      ],
      [
        "Assess the current state",
        "Review processes, systems, data and digital readiness."
      ],
      [
        "Set priorities",
        "Weigh expected value, readiness and risk."
      ],
      [
        "Build the roadmap",
        "Define delivery phases, responsibilities and a way to track progress."
      ]
    ],
    "approachPage": {
      "title": "Understand your starting point. Set a clear direction.",
      "desc": "Every organization has a different starting point. Our approach turns an assessment of your current situation into practical decisions and a roadmap aligned with your business goals.",
      "valueTitle": "The value of this approach",
      "valueDesc": "A clear basis for decisions and for directing resources and investment.",
      "values": [
        [
          "A shared understanding",
          "Connect technology requirements with business goals and the needs of your teams."
        ],
        [
          "Well-founded priorities",
          "Clarify each initiative’s expected value, requirements and risks."
        ],
        [
          "A practical roadmap",
          "Translate recommendations into phases, initiatives and clear responsibilities."
        ],
        [
          "Governance that supports progress",
          "Track initiatives and review decisions within the agreed scope."
        ]
      ]
    },
    "about": {
      "title": "AlareebICT | Your digital transformation partners",
      "desc": "Saudi expertise in technology consulting, innovation and tech venture development, grounded in an understanding of business.",
      "heading": "We understand your business.<br>We align technology with its goals.",
      "p1": "AlareebICT is a Saudi consulting and technology company based in Al Khobar, in the Eastern Province. We help organizations assess their digital capabilities, define priorities and align systems and technology investments with business goals.",
      "p2": "Our services cover digital transformation and AI strategy, ERP and enterprise systems stabilization, fractional CIO advisory and transformation governance, and innovation and tech venture development through AlareebICT Lab. SmartPoultry.AI and Tuwayq.com are examples of the specialized digital solutions we have developed."
    },
    "contact": {
      "title": "Let’s discuss your technology priorities",
      "desc": "Whether you are planning transformation, reviewing your systems or exploring a technology idea or venture, we start by understanding your needs and opportunities.",
      "question": "What challenge would you like to discuss?",
      "help": "Choose an area of interest to see the related service.",
      "label": "Area of interest",
      "placeholder": "Choose an area",
      "other": "I need help setting priorities",
      "button": "Book a Session",
      "note": "You can change the service on the booking page.",
      "channels": "Get in touch",
      "phone": "Mobile",
      "email": "Email",
      "location": "Based in",
      "address": "Al Khobar, Eastern Province"
    },
    "services": [
      {
        "id": "strategy",
        "name": "Digital Transformation & AI Strategy Assessment & Roadmap",
        "en": "Digital Transformation & AI Strategy Assessment & Roadmap",
        "short": "Assess readiness and build a roadmap that prioritizes initiatives by their expected business value.",
        "intro": "Sound technology investment starts with a clear understanding of your readiness and priorities. We assess digital capabilities and readiness for artificial intelligence (AI), identify opportunities with business value, and develop a strategy and roadmap aligned with your organization’s goals and capabilities.",
        "scope": [
          "Assessment of digital maturity and AI readiness",
          "Review of current processes, systems and data",
          "Analysis of gaps, opportunities and risks",
          "Identification of use cases with expected business value",
          "Prioritization of initiatives and development of a roadmap"
        ],
        "out": [
          "An assessment of your current capabilities and gaps",
          "Initiatives prioritized by expected value and readiness",
          "A strategy and roadmap to guide delivery phases and investment"
        ],
        "displayName": "Digital Transformation & AI Strategy Assessment & Roadmap"
      },
      {
        "id": "enterprise",
        "name": "ERP & Enterprise Systems Stabilization",
        "en": "ERP & Enterprise Systems Stabilization",
        "short": "Diagnose system gaps and develop a plan to improve stability and the value your business gets from its systems.",
        "intro": "Recurring issues in enterprise systems call for a diagnosis that considers technology, processes and data. We assess enterprise resource planning (ERP) and related systems, identify the causes of underperformance and evaluate improvement or replacement options against your business needs.",
        "scope": [
          "Assessment of enterprise systems and ERP environments",
          "Analysis of functional, technical and operational gaps",
          "Review of data quality and system integrations",
          "Assessment of system use and alignment with business processes",
          "Priorities for system stabilization, improvement and further development"
        ],
        "out": [
          "A diagnosis of underlying issues and gaps",
          "Recommendations to support improvement or replacement decisions",
          "A phased plan to improve system stability and effective use"
        ],
        "displayName": "ERP & Enterprise Systems Stabilization"
      },
      {
        "id": "governance",
        "name": "Fractional CIO & Transformation Governance",
        "en": "Fractional CIO & Transformation Governance",
        "short": "Executive advisory support connecting technology decisions with priorities and governance, backed by our enterprise architecture (EA) partnership.",
        "intro": "Technology decisions require a clear view of business goals, investment priorities and risks. Through fractional chief information officer (CIO) advisory support, we help leaders direct initiatives, clarify responsibilities and oversee transformation. Our enterprise architecture (EA) partnership with BOC Group complements this approach by connecting advisory expertise with relevant enterprise modeling platforms.",
        "scope": [
          "Support for executive technology decisions",
          "Alignment of technology strategy with business goals",
          "Review of the initiative portfolio and investment priorities",
          "Assessment of technology options and vendors",
          "Governance structures, responsibilities and progress reviews",
          "Aligning enterprise architecture (EA) with transformation goals and exploring relevant BOC Group solutions according to organizational requirements."
        ],
        "out": [
          "Technology priorities aligned with organizational goals",
          "Clear governance, accountability and decision-making structures",
          "A process for tracking initiatives, risks and progress",
          "Enterprise architecture recommendations and opportunities to use platforms supporting governance and transformation, within the agreed scope."
        ],
        "displayName": "Fractional CIO & Transformation Governance",
        "subtitle": "Enterprise Architecture Partner — BOC Group"
      },
      {
        "id": "development",
        "name": "Innovation & Tech Venture Development",
        "en": "Innovation & Tech Venture Development",
        "short": "From idea incubation and opportunity assessment to technology product development, market launch and investment readiness.",
        "intro": "Through AlareebICT Lab, we work with innovators and idea owners at every stage, entrepreneurs, executive leaders and organizations to turn opportunities into viable, scalable technology ventures. We combine innovation, digital product and software development with feasibility assessment and investment readiness, from concept to launch.",
        "scope": [
          "Startup incubation, corporate innovation, opportunity assessment and market validation.",
          "Business model development, technical, commercial and financial feasibility, financial modeling and expected return on investment (ROI).",
          "Digital product and user experience design (UX/UI), proof of concept (PoC) and minimum viable product (MVP) development.",
          "Custom application, platform and software development, including FinTech solutions where appropriate to the requirements and applicable rules.",
          "Assessment and development of AI solutions, including AI agents, agentic AI, multi-agent systems (MAS) and large language models (LLMs), as relevant to the venture.",
          "Intelligent automation, data and systems integration, application programming interfaces (APIs), testing and refinement.",
          "Go-to-market planning and a roadmap for growth and investment readiness."
        ],
        "out": [
          "An assessed technology opportunity, a clear business model, feasibility findings and an execution roadmap.",
          "A proof of concept (PoC), minimum viable product (MVP) or developed digital product, depending on the agreed scope and venture stage.",
          "Defined technical deliverables, user experience and delivery milestones, with success indicators and scalability considerations.",
          "Launch & Investment Readiness: prepare the venture for market launch and support access to relevant investment and funding initiatives, helping turn the opportunity into a viable, sustainable and scalable venture."
        ],
        "displayName": "Innovation & Tech Venture Development",
        "subtitle": "by AlareebICT Lab",
        "scopeIntro": "We define the engagement around the stage of your idea or venture, connecting market needs with commercial, technical and financial feasibility.",
        "startText": "Share your idea, even if you are at the earliest stage and have not formed a company, or tell us about a challenge in an existing venture. We begin by exploring the opportunity and agree on the assessment, development, launch and investment-readiness milestones relevant to your needs.",
        "sidebarTitle": "Start with your idea or venture",
        "sidebarDesc": "Whether you are an early-stage innovator, entrepreneur, executive or investor exploring a technology opportunity, we can discuss the right next step.",
        "heroCta": "Discuss your idea or venture",
        "band": {
          "title": "From an idea to a scalable technology venture.",
          "desc": "Explore your opportunity and define the right development, launch and investment-readiness milestones.",
          "cta": "Discuss your idea with AlareebICT"
        }
      }
    ]
  }
};

const CASECOPY = {
  "ar": {
    "taajeer-finance": {
      "name": "Taajeer Finance",
      "sector": "التمويل | تطوير البرمجيات",
      "desc": "تطوير منتجات مالية رقمية وربطها بالخدمات البنكية والحكومية وحلول الدفع.",
      "summary": "دعمت الأريب الدولية لتقنية المعلومات شركة Taajeer Finance في تطوير منتجاتها المالية الرقمية، من إعداد بيئة التطوير والتسليم المستمر إلى تخطيط تطوير التطبيقات والتكاملات. وربط العمل بين احتياجات الأعمال ومتطلبات فرق التطوير والتشغيل.",
      "outputs": [
        "إعداد بيئة التطوير وعمليات التكامل المستمر والتسليم المستمر (CI/CD)",
        "بناء خارطة طريق للمنتجات الرقمية وتطبيقات الجوال",
        "تطوير إصدارات متتابعة وفق منهجية العمل المرن (Agile)",
        "تطوير تكاملات مع البنوك والخدمات الحكومية وحلول الدفع",
        "مراعاة متطلبات الحوكمة والامتثال ذات الصلة ضمن نطاق التطوير"
      ],
      "logo_alts": [
        "شعار Taajeer Finance"
      ]
    },
    "scrubs-valley": {
      "name": "Scrub Valley",
      "sector": "الرعاية الصحية | تطوير البرمجيات",
      "desc": "حل رقمي يدعم تخطيط الموارد والاستفادة من الكفاءات البشرية في قطاع الرعاية الصحية.",
      "summary": "طورت الأريب الدولية لتقنية المعلومات منصة Scrub Valley لدعم تخطيط الموارد والاستفادة من الكفاءات البشرية في قطاع الرعاية الصحية. وجمع التطوير بين بيئة للتكامل والتسليم المستمر وخارطة لتطوير المنتج وتطبيقات الجوال، وفق منهجية العمل المرن (Agile) وممارسات التطوير والتشغيل (DevOps).",
      "outputs": [
        "إعداد بيئة التطوير وعمليات التكامل المستمر والتسليم المستمر (CI/CD)",
        "تهيئة الاستضافة السحابية والمحلية",
        "إعداد خارطة طريق لتطوير المنتج وتطبيقات الجوال",
        "تطبيق منهجية العمل المرن (Agile) وممارسات التطوير والتشغيل (DevOps)",
        "تطوير إصدارات متتابعة وتحسين الحل بصورة مستمرة"
      ],
      "logo_alts": [
        "شعار Scrub Valley"
      ]
    },
    "saico": {
      "name": "SAICO Insurance",
      "sector": "التأمين | الحوكمة واستمرارية الأعمال",
      "desc": "تقييم الحوكمة والأمن السيبراني واستمرارية الأعمال، وتحديد أولويات التحسين.",
      "summary": "نفذت الأريب الدولية لتقنية المعلومات تقييمًا لحوكمة تقنية المعلومات والأمن السيبراني واستمرارية الأعمال لدى SAICO Insurance. شمل العمل الأطر والمعايير ذات الصلة ومكونات البيئة التقنية، مع توصيات وخارطة طريق للتحسين.",
      "outputs": [
        "تقييم حوكمة تقنية المعلومات وممارسات إدارة خدماتها",
        "تقييم الأمن السيبراني وأمن المعلومات",
        "تقييم استمرارية الأعمال",
        "مراجعة المراجع ذات الصلة: ISO 20000 وISO 27000 وISO 22301 وأطر SAMA لحوكمة التقنية والأمن السيبراني واستمرارية الأعمال",
        "تقييم قواعد البيانات وجدران الحماية وخدمة Active Directory، ومراجعة الثغرات الأمنية",
        "التوعية باستمرارية الأعمال والتدريب، وإعداد توصيات التحسين"
      ],
      "logo_alts": [
        "شعار SAICO Insurance"
      ]
    },
    "taajeer-auto-ops": {
      "name": "Taajeer Auto Sales",
      "subtitle": "تحسين العمليات التجارية",
      "sector": "السيارات | التميز التشغيلي",
      "desc": "تحليل عمليات المبيعات وما بعد البيع والصيانة لتحديد الهدر وفرص تحسين الكفاءة.",
      "summary": "عملت الأريب الدولية لتقنية المعلومات مع Taajeer Auto Sales على مراجعة العمليات التجارية باستخدام القياس والتحليل التشغيلي. شمل العمل المبيعات وخدمات ما بعد البيع والصيانة، لفهم تدفق العمل وأعباء الموارد وتحديد فرص التحسين.",
      "outputs": [
        "توثيق العمليات وقياس الزمن عبر مراحل العمل",
        "دراسة الوقت والحركة وتحليل تدفق القيمة",
        "تحديد مواطن الهدر وفرص التحسين باستخدام Lean Six Sigma",
        "تحليل أعباء العمل وتوزيع الموارد",
        "تصميم العمليات المستقبلية وخارطة طريق تفصيلية للتنفيذ، وتقييم المخاطر"
      ],
      "logo_alts": [
        "شعار Taajeer Auto Sales"
      ]
    },
    "taajeer-auto-cx": {
      "name": "Taajeer Auto Sales",
      "subtitle": "تطوير تجربة العميل",
      "sector": "السيارات | تجربة العميل والتحول الرقمي",
      "desc": "فهم احتياجات العملاء وتقييم الجاهزية الرقمية لبناء رحلات أكثر اتساقًا.",
      "summary": "دعمت الأريب الدولية لتقنية المعلومات تطوير تجربة العميل لدى Taajeer Auto Sales من خلال تحليل شرائح العملاء واحتياجاتها وتقييم النضج الرقمي. وحوّلت هذه المدخلات إلى خرائط لرحلات العملاء ومؤشرات لقياس التجربة عبر مجالات العمل.",
      "outputs": [
        "تحديد شرائح العملاء وبناء نماذج تمثّل شخصياتهم الرئيسية",
        "تحليل احتياجات كل شريحة وتوقعاتها",
        "تقييم النضج الرقمي وتحديد الفجوات",
        "تطوير خرائط رحلات العملاء عبر المجالات الوظيفية",
        "تحديد مؤشرات الأداء المستهدفة لتجربة العميل"
      ],
      "logo_alts": [
        "شعار Taajeer Auto Sales"
      ]
    },
    "romansiah": {
      "name": "الرومانسية",
      "sector": "المطاعم | الأنظمة المؤسسية",
      "desc": "تحديد متطلبات أنظمة ERP وCRM، وتقييم الحلول والتكلفة الإجمالية للملكية.",
      "summary": "ساعدت الأريب الدولية لتقنية المعلومات شركة الرومانسية على تحديد احتياجاتها من أنظمة تخطيط موارد المؤسسة (ERP) وإدارة علاقات العملاء (CRM)، وتقييم الخيارات المتاحة. جمع العمل بين متطلبات الأعمال والجوانب الوظيفية والتقنية والتجارية لدعم اختيار الحل والاستعداد للتنفيذ.",
      "outputs": [
        "تحليل وتوثيق متطلبات الأعمال والمتطلبات التقنية لأنظمة ERP وCRM",
        "إعداد طلبات المعلومات (RFI) وطلبات تقديم العروض (RFP)",
        "مراجعة العروض التوضيحية للحلول",
        "تقييم العروض الفنية والتجارية والتكلفة الإجمالية للملكية",
        "دعم تقييم الموردين والتفاوض وتحديد متطلبات الجاهزية للتنفيذ"
      ],
      "logo_alts": [
        "شعار الرومانسية"
      ]
    },
    "aloula-poultry": {
      "name": "الأولى للدواجن",
      "sector": "الدواجن والأغذية | استراتيجية الأعمال",
      "desc": "استراتيجية أعمال تربط التوجه التجاري بالعمليات والتقنية والتمويل.",
      "summary": "دعمت الأريب الدولية لتقنية المعلومات الأولى للدواجن في بناء استراتيجية أعمال متكاملة، تجمع بين المحاور التجارية والتشغيلية والرقمية. ركز العمل على ترابط هذه المحاور وتوجيهها نحو أولويات الشركة وخططها المستقبلية.",
      "outputs": [
        "استراتيجية التسويق والمبيعات والتوزيع",
        "استراتيجية النقل وإدارة الأسطول",
        "استراتيجية الإنتاج",
        "استراتيجية إدارة سلسلة التوريد",
        "الاستراتيجية الرقمية وتقنية المعلومات",
        "استراتيجية التمويل"
      ],
      "logo_alts": [
        "شعار الأولى للدواجن"
      ]
    },
    "asool-poultry": {
      "name": "الجمعية التعاونية لمنتجي الدواجن بمنطقة عسير (دواجن أصول)",
      "sector": "الدواجن | استراتيجية الأعمال والتحول الرقمي",
      "desc": "استراتيجية لخمس سنوات تربط تقييم الأعمال والجاهزية الرقمية بالمبادرات وخارطة التنفيذ.",
      "summary": "عملت الأريب الدولية لتقنية المعلومات مع الجمعية التعاونية لمنتجي الدواجن بمنطقة عسير (دواجن أصول) على بناء استراتيجية أعمال لخمس سنوات. شمل العمل دراسة السوق والقدرات الحالية والتقييم الرقمي، ثم تحديد المبادرات وخارطة تنفيذها والسيناريوهات المالية المرتبطة بها.",
      "outputs": [
        "ورش عمل لفهم التوجهات وبناء إطار الاستراتيجية",
        "دراسة السوق والمنافسة وتحليل نقاط القوة والضعف والفرص والتهديدات (SWOT)",
        "تقييم الوضع الرقمي وتقنية المعلومات",
        "إعداد بطاقات المبادرات وخارطة طريق للتنفيذ",
        "بناء نماذج للسيناريوهات المالية"
      ],
      "logo_alts": [
        "شعار الجمعية التعاونية لمنتجي الدواجن بمنطقة عسير",
        "شعار دواجن أصول"
      ]
    },
    "boursat-riyadh": {
      "name": "بورصة الرياض",
      "sector": "العقار والبناء | تطوير المواقع",
      "desc": "موقع إلكتروني يترجم احتياجات الشركة إلى محتوى واضح وتجربة تصفح عملية.",
      "summary": "طورت الأريب الدولية لتقنية المعلومات الموقع الإلكتروني لبورصة الرياض انطلاقًا من أهداف الشركة واحتياجات جمهورها. شمل العمل وظائف الموقع ومحتواه ومتطلبات التكامل، لتسهيل التعرّف على الخدمات والتواصل مع الشركة.",
      "outputs": [
        "تحليل احتياجات الشركة والجمهور المستهدف",
        "تحديد وظائف الواجهة الأمامية والخلفية وتطويرها",
        "تنظيم المحتوى النصي والمرئي للموقع",
        "معالجة متطلبات التكامل مع الأنظمة وواجهات البرمجة ذات الصلة",
        "تصميم مسارات واضحة للتصفح والوصول إلى قنوات التواصل"
      ],
      "logo_alts": [
        "شعار بورصة الرياض"
      ]
    }
  },
  "en": {
    "taajeer-finance": {
      "name": "Taajeer Finance",
      "sector": "Finance | Software development",
      "desc": "Development of digital financial products and integrations with banking, government and payment services.",
      "summary": "AlareebICT supported Taajeer Finance in developing digital financial products, establishing development and delivery processes, and defining application roadmaps and integrations. The engagement aligned business requirements with the needs of development and operations teams.",
      "outputs": [
        "Development environments and continuous integration and continuous delivery (CI/CD) processes",
        "Roadmaps for digital products and mobile applications",
        "Iterative product development and releases using Agile methods",
        "Integrations with banks, government services and payment providers",
        "Consideration of relevant governance and compliance requirements within the development scope"
      ],
      "logo_alts": [
        "Taajeer Finance logo"
      ]
    },
    "scrubs-valley": {
      "name": "Scrub Valley",
      "sector": "Healthcare | Software development",
      "desc": "A digital solution supporting resource planning and healthcare workforce needs.",
      "summary": "AlareebICT developed Scrub Valley as a digital solution for hospitals and healthcare providers, supporting resource planning and workforce needs. The project combined software development with iterative delivery using Agile and DevOps practices.",
      "outputs": [
        "Development environments for continuous integration and continuous delivery (CI/CD)",
        "Cloud and on-premises hosting",
        "Product and mobile application development roadmaps",
        "Agile and DevOps practices to support continuous delivery",
        "Ongoing releases and product improvements"
      ],
      "logo_alts": [
        "Scrub Valley logo"
      ]
    },
    "saico": {
      "name": "SAICO Insurance",
      "sector": "Insurance | Governance and business continuity",
      "desc": "Assessment of IT governance, cybersecurity and business continuity, with priorities for improvement.",
      "summary": "AlareebICT assessed IT governance, cybersecurity and business continuity at SAICO Insurance. The scope covered relevant frameworks, standards and technology components, with recommendations and an improvement roadmap.",
      "outputs": [
        "Assessment of IT governance and IT service management practices",
        "Assessment of cybersecurity and information security",
        "Business continuity assessment",
        "Review of relevant references: ISO 20000, ISO 27000, ISO 22301, and SAMA frameworks for IT governance, cybersecurity and business continuity",
        "Assessment of databases, firewalls and Active Directory, including a review of security vulnerabilities",
        "Business continuity awareness, training and improvement recommendations"
      ],
      "logo_alts": [
        "SAICO Insurance logo"
      ]
    },
    "taajeer-auto-ops": {
      "name": "Taajeer Auto Sales",
      "subtitle": "Business Process Improvement",
      "sector": "Automotive | Operational excellence",
      "desc": "Analysis of sales, aftersales and maintenance processes to identify waste and opportunities to improve efficiency.",
      "summary": "AlareebICT worked with Taajeer Auto Sales to review business processes through operational measurement and analysis. The scope covered sales, aftersales and maintenance workflows, including time, workload and resource allocation.",
      "outputs": [
        "Process documentation and time measurement across workflow stages",
        "Time and motion studies and value stream mapping",
        "Identification of waste and improvement opportunities using Lean Six Sigma",
        "Analysis of workloads and resource allocation",
        "Future-state process design, an implementation roadmap and risk assessment"
      ],
      "logo_alts": [
        "Taajeer Auto Sales logo"
      ]
    },
    "taajeer-auto-cx": {
      "name": "Taajeer Auto Sales",
      "subtitle": "Customer Experience Development",
      "sector": "Automotive | Customer experience and digital transformation",
      "desc": "Assessment of customer needs and digital maturity to inform more consistent customer journeys.",
      "summary": "AlareebICT supported customer experience development at Taajeer Auto Sales by analyzing customer segments and needs alongside digital maturity. These findings informed customer journey maps and performance measures across business functions.",
      "outputs": [
        "Customer segmentation and development of key customer personas",
        "Analysis of each segment’s needs and expectations",
        "Assessment of digital maturity and gaps",
        "Customer journey maps across business functions",
        "Definition of target customer experience key performance indicators (KPIs)"
      ],
      "logo_alts": [
        "Taajeer Auto Sales logo"
      ]
    },
    "romansiah": {
      "name": "alRomansiah",
      "sector": "Restaurants | Enterprise systems",
      "desc": "ERP and CRM requirements, solution evaluation and total cost of ownership assessment.",
      "summary": "AlareebICT helped alRomansiah define its needs for enterprise resource planning (ERP) and customer relationship management (CRM) systems and evaluate available options. The engagement considered business, functional, technical and commercial requirements to support solution selection and implementation readiness.",
      "outputs": [
        "Analysis and documentation of business and technical requirements for ERP and CRM systems",
        "Preparation of requests for information (RFIs) and requests for proposals (RFPs)",
        "Review of solution demonstrations",
        "Evaluation of technical and commercial proposals, including total cost of ownership",
        "Support for vendor evaluation, negotiations and implementation readiness"
      ],
      "logo_alts": [
        "alRomansiah logo"
      ]
    },
    "aloula-poultry": {
      "name": "Al-Oula Poultry",
      "sector": "Poultry and food | Business strategy",
      "desc": "An integrated business strategy covering commercial priorities, operations, technology and financing.",
      "summary": "AlareebICT supported Al-Oula Poultry in developing an integrated business strategy across commercial, operational and digital areas. The work aligned these areas with the company’s priorities and future plans.",
      "outputs": [
        "Marketing, sales and distribution strategy",
        "Transport and fleet management strategy",
        "Production strategy",
        "Supply chain management strategy",
        "Digital and IT strategy",
        "Financing strategy"
      ],
      "logo_alts": [
        "Al-Oula Poultry logo"
      ]
    },
    "asool-poultry": {
      "name": "Cooperative Association of Poultry Producers in Asir (OSOUL Poultry)",
      "sector": "Poultry | Business strategy and digital transformation",
      "desc": "A five-year business strategy informed by business and digital assessments, with initiatives and an implementation roadmap.",
      "summary": "AlareebICT worked with the Cooperative Association of Poultry Producers in Asir (OSOUL Poultry) on a five-year business strategy. The scope combined market research, a review of current capabilities and digital assessment to define initiatives, an implementation roadmap and financial scenarios.",
      "outputs": [
        "Workshops to clarify priorities and establish the strategy framework",
        "Market research, competitor assessment and SWOT (strengths, weaknesses, opportunities and threats) analysis",
        "Digital and IT assessment",
        "Initiative briefs and an implementation roadmap",
        "Financial scenario modeling"
      ],
      "logo_alts": [
        "Cooperative Association of Poultry Producers in Asir logo",
        "OSOUL Poultry logo"
      ]
    },
    "boursat-riyadh": {
      "name": "Boursat Riyadh",
      "sector": "Real estate and construction | Website development",
      "desc": "A website built around business needs, clear content and straightforward navigation.",
      "summary": "AlareebICT developed Boursat Riyadh’s website around the company’s objectives and audience needs. The scope covered website functionality, content and integration requirements to help visitors understand the company’s services and get in touch.",
      "outputs": [
        "Analysis of company requirements and the target audience",
        "Definition and development of frontend and backend functionality",
        "Organization of website copy and visual content",
        "Integration requirements for relevant systems and application programming interfaces (APIs)",
        "Clear navigation and access to contact channels"
      ],
      "logo_alts": [
        "Boursat Riyadh logo"
      ]
    }
  }
};

const UI = {
  "ar": {
    "skip": "انتقل إلى المحتوى",
    "homeLabel": "الأريب الدولية لتقنية المعلومات — الرئيسية",
    "brand": "الأريب الدولية لتقنية المعلومات",
    "navigation": "التنقل الرئيسي",
    "menu": "فتح القائمة",
    "closeMenu": "إغلاق القائمة",
    "bookShort": "احجز جلسة",
    "footerLine": "نفهم الأعمال. نوائم التقنية. نمكّن التحول.",
    "footerDesc": "شريك سعودي للاستشارات التقنية والتحول الرقمي والابتكار وتطوير المشاريع التقنية.",
    "explore": "تعرّف علينا",
    "call": "الجوال: +966556546652",
    "contactLink": "لنناقش أولويات أعمالك",
    "tagline": "شركاؤك في التحول الرقمي",
    "consultingKind": "استشارات تقنية",
    "developmentKind": "الابتكار والمنتجات التقنية",
    "serviceDetails": "تعرّف على الخدمة",
    "viewExperience": "تعرّف على نطاق المشروع",
    "developedBy": "من تطويرنا",
    "discoverPlatform": "تعرّف على المنصة",
    "developmentService": "استكشف خدمة الابتكار وتطوير المشاريع التقنية",
    "breadcrumb": "مسار التنقل",
    "serviceHeroCta": "ناقش احتياجات منشأتك",
    "heroAlt": "مشهد توضيحي لبيئة سعودية حديثة يجمع العمارة والتقنية بألوان هوية الأريب الدولية لتقنية المعلومات",
    "archAlt": "مشهد معماري سعودي معاصر يعكس بيئة الأعمال في الرياض",
    "allServices": "جميع خدماتنا",
    "howWeWork": "كيف نعمل",
    "exploreExperience": "استكشف خبراتنا",
    "servicesCategory": "خدماتنا",
    "serviceCategories": {
      "strategy": "الاستراتيجية وخارطة الطريق",
      "enterprise": "الأنظمة المؤسسية",
      "governance": "القيادة التقنية والحوكمة",
      "development": "الابتكار وتطوير المشاريع التقنية"
    },
    "serviceCtas": {
      "strategy": "ناقش خارطة طريقك",
      "enterprise": "ناقش تحديات أنظمتك",
      "governance": "ناقش أولويات التحول",
      "development": "ناقش فكرتك أو مشروعك"
    },
    "otherServices": "خدمات أخرى",
    "developmentNote": "يتحدد نطاق العمل وفق دراسة الفرصة والاتفاق على مراحل المشروع. الجاهزية الاستثمارية لا تعني ضمان التمويل.",
    "advisoryNote": "نقيّم الخيارات وفق احتياجات الأعمال، دون افتراض منتج أو مورد محدد.",
    "platformsHeading": "منصات طوّرناها",
    "experienceTitle": "خبرات متنوعة. وفهم أعمق للأعمال.",
    "experienceDesc": "من الاستراتيجية والأنظمة المؤسسية إلى الحوكمة والابتكار وتطوير المشاريع التقنية، نستعرض نماذج من أعمالنا ونطاق ما قدمناه لقطاعات مختلفة.",
    "projectsHeading": "خبراتنا الاستشارية والتقنية",


    "experienceOverview": "عن المشروع",
    "projectScope": "نطاق العمل",
    "relatedService": "الخدمة ذات الصلة",
    "caseRelevance": {
      "strategy": "نربط فهم السوق والعمليات والجاهزية بتحديد المبادرات وخارطة العمل.",
      "enterprise": "نحوّل متطلبات الأعمال إلى أسس واضحة لتقييم الأنظمة والخيارات المتاحة.",
      "governance": "نربط التقييم والتحليل بتوضيح الأولويات والمسؤوليات وتوجيه القرارات.",
      "development": "نربط فهم احتياجات القطاع بتقييم الفرص وتصميم المنتجات الرقمية وتطويرها."
    },
    "exploreService": "استكشف الخدمة المرتبطة",
    "sector": "القطاع والمجال",
    "expertise": "محور الخبرة",
    "similarChallenge": "هل لديك تحدٍ مشابه؟",
    "similarDesc": "لنناقش واقع منشأتك ومتطلباتها، ونحدد معك مسار العمل المناسب.",
    "discussChallenge": "ناقش تحديات منشأتك",
    "aboutSolution": "عن الحل الرقمي",
    "solutionValue": "ما الذي تقدمه المنصة؟",
    "productSidebar": "شاركنا احتياج أعمالك للحل الرقمي، لنحدد متطلباته وخطوات تطويره.",
    "discussProject": "ناقش مشروعك",
    "developmentBand": {
      "title": "من الفكرة إلى مشروع تقني قابل للنمو.",
      "desc": "لنستكشف فرصتك ونحدد معك مراحل التطوير والإطلاق والجاهزية الاستثمارية.",
      "cta": "ناقش فكرتك معنا"
    },
    "whoWeAre": "من نحن",

    "recommendationOther": "نبدأ بلقاء لفهم واقع المنشأة وتحدياتها، ثم نحدد معك أولويات التقييم والعمل.",
    "notFoundTitle": "هذه الصفحة غير متاحة",
    "notFoundDesc": "يمكنك العودة إلى الرئيسية أو استكشاف خدماتنا من القائمة.",
    "languageStatus": "يُعرض الموقع الآن بالعربية",
    "artLabel": "الأعمال × التقنية"
  },
  "en": {
    "skip": "Skip to content",
    "homeLabel": "AlareebICT — Home",
    "brand": "AlareebICT",
    "navigation": "Main navigation",
    "menu": "Open menu",
    "closeMenu": "Close menu",
    "bookShort": "Book a Session",
    "footerLine": "We understand your business, align technology and enable transformation.",
    "footerDesc": "A Saudi partner for technology consulting, digital transformation, innovation and tech venture development.",
    "explore": "Explore AlareebICT",
    "call": "Call AlareebICT on +966556546652",
    "contactLink": "Let’s discuss your business priorities",
    "tagline": "Your digital transformation partners",
    "consultingKind": "Technology advisory",
    "developmentKind": "Innovation & digital products",
    "serviceDetails": "Explore the service",
    "viewExperience": "View the project scope",
    "developedBy": "Developed by AlareebICT",
    "discoverPlatform": "Explore the platform",
    "developmentService": "Explore Innovation & Tech Venture Development",
    "breadcrumb": "Breadcrumb",
    "serviceHeroCta": "Discuss your organization’s needs",
    "heroAlt": "A conceptual illustration of a modern Saudi business environment, combining architecture and technology in the AlareebICT visual identity",
    "archAlt": "Contemporary Saudi architecture representing the business environment in Riyadh",
    "allServices": "View all services",
    "howWeWork": "How we work",
    "exploreExperience": "Explore our experience",
    "servicesCategory": "AlareebICT services",
    "serviceCategories": {
      "strategy": "Strategy & roadmap",
      "enterprise": "Enterprise systems",
      "governance": "Technology leadership & governance",
      "development": "Innovation & Tech Venture Development"
    },
    "serviceCtas": {
      "strategy": "Discuss your roadmap",
      "enterprise": "Discuss your system challenges",
      "governance": "Discuss your transformation priorities",
      "development": "Discuss your idea or venture"
    },
    "otherServices": "Other AlareebICT services",
    "developmentNote": "The scope follows an opportunity assessment and agreed milestones. Investment readiness does not guarantee funding.",
    "advisoryNote": "We assess options against business needs, without starting from a preferred product or vendor.",
    "platformsHeading": "Platforms built by AlareebICT",
    "experienceTitle": "Diverse experience. A deeper understanding of business.",
    "experienceDesc": "Explore selected projects across strategy, enterprise systems, governance, innovation and tech venture development.",
    "projectsHeading": "Our advisory and technology experience",


    "experienceOverview": "About the project",
    "projectScope": "Scope of work",
    "relatedService": "Related service",
    "caseRelevance": {
      "strategy": "We use an understanding of the market, operations and digital readiness to define initiatives and a roadmap.",
      "enterprise": "We translate business requirements into a clear basis for evaluating enterprise systems and available options.",
      "governance": "We use assessment and analysis to clarify priorities, responsibilities and technology decisions.",
      "development": "We apply sector knowledge to opportunity assessment, digital product design and development."
    },
    "exploreService": "Explore the related service",
    "sector": "Sector & focus",
    "expertise": "Area of expertise",
    "similarChallenge": "Facing a similar challenge?",
    "similarDesc": "Let’s discuss your business needs and priorities to determine the right approach.",
    "discussChallenge": "Discuss your challenge",
    "aboutSolution": "About the digital solution",
    "solutionValue": "What the platform offers",
    "productSidebar": "Tell us about the solution your business needs so we can define its requirements and development stages.",
    "discussProject": "Discuss your project",
    "developmentBand": {
      "title": "From an idea to a scalable technology venture.",
      "desc": "Explore your opportunity and define the right development, launch and investment-readiness milestones.",
      "cta": "Discuss your idea with AlareebICT"
    },
    "whoWeAre": "Who we are",

    "recommendationOther": "We start with a discussion of your organization and its challenges, then work with you to prioritize assessment and next steps.",
    "notFoundTitle": "This page is unavailable",
    "notFoundDesc": "Return to the home page or explore AlareebICT’s services from the menu.",
    "languageStatus": "The website is now displayed in English",
    "artLabel": "BUSINESS × TECHNOLOGY"
  }
};

const PRODUCTCOPY = {
  "ar": {
    "smartpoultry": {
      "name": "SmartPoultry.AI",
      "sector": "التقنيات الزراعية | قطاع الدواجن",
      "logoAlt": "الشعار الرسمي لمنصة SmartPoultry.AI",
      "desc": "حل رقمي متكامل لقطاع الدواجن، طورته الأريب الدولية لتقنية المعلومات لمتابعة العمليات والبيانات والمؤشرات التشغيلية في المزارع.",
      "value": "تعكس منصة SmartPoultry.AI خبرة الأريب الدولية لتقنية المعلومات في تحويل احتياجات قطاع متخصص إلى حل عملي. تجمع المنصة البيانات والمتابعة التشغيلية لدعم فهم أداء المزرعة واتخاذ القرار.",
      "features": [
        "حل متخصص لاحتياجات قطاع الدواجن",
        "متابعة البيانات والمؤشرات التشغيلية",
        "رؤية أوضح للعمليات تدعم اتخاذ القرار"
      ],
      "label": "زيارة SmartPoultry.AI"
    },
    "tuwayq": {
      "name": "طويق.كوم",
      "sector": "التجارة الرقمية | مواد البناء",
      "logoAlt": "الشعار الرسمي لمنصة طويق.كوم",
      "desc": "منصة متخصصة في مواد البناء طورتها الأريب الدولية لتقنية المعلومات، تجمع المنتجات والموردين لتسهيل البحث والمقارنة والشراء.",
      "value": "تعكس طويق.كوم خبرة الأريب الدولية لتقنية المعلومات في تطوير منصات التجارة الرقمية المتخصصة. تربط المنصة احتياجات العملاء بخيارات المنتجات والموردين ضمن رحلة شراء واضحة ومترابطة.",
      "features": [
        "منصة متخصصة في مواد البناء",
        "استعراض خيارات المنتجات والموردين",
        "رحلة رقمية للبحث والمقارنة والشراء"
      ],
      "label": "زيارة طويق.كوم"
    }
  },
  "en": {
    "smartpoultry": {
      "name": "SmartPoultry.AI",
      "sector": "AgriTech | Poultry",
      "logoAlt": "Official SmartPoultry.AI logo",
      "desc": "An integrated digital solution developed by AlareebICT for the poultry sector, supporting the monitoring of farm operations, data and operational indicators.",
      "value": "SmartPoultry.AI demonstrates AlareebICT’s experience in developing practical solutions for specialized sectors. The platform combines data and operational monitoring to help teams understand farm performance and make informed decisions.",
      "features": [
        "A solution designed for the poultry sector",
        "Monitoring of operational data and indicators",
        "Operational visibility to support decision-making"
      ],
      "label": "Visit SmartPoultry.AI"
    },
    "tuwayq": {
      "name": "Tuwayq.com",
      "sector": "Digital commerce | Building materials",
      "logoAlt": "Official Tuwayq.com logo",
      "desc": "A building materials marketplace developed by AlareebICT, bringing products and suppliers together to support search, comparison and purchasing.",
      "value": "Tuwayq.com demonstrates AlareebICT’s experience in developing specialized digital commerce platforms. It connects customers with product and supplier options through a clear, connected purchasing journey.",
      "features": [
        "A marketplace dedicated to building materials",
        "Access to product and supplier options",
        "Support for search, comparison and purchasing"
      ],
      "label": "Visit Tuwayq.com"
    }
  }
};

const FACEBOOK_URL = "https://www.facebook.com/alareebict/";
