/**
 * ProGlaze Tub & Tile — Bilingual (EN / ES-MX), Liquid Glass Glint,
 * Interactive Surface & Glaze Studio, Refinish vs. Replace Toggle,
 * Live SMS Quote Preview, & One-Tap vCard
 */

// ============================================================================
// FORM CONFIGURATION (Zero-backend SMS by default — easy swap to Formspree/Web3Forms)
// ============================================================================
const FORM_CONFIG = {
  // 'sms'      -> Opens the visitor's texting app pre-filled to (915) 240-1612 (default, $0 backend)
  // 'endpoint' -> Submits directly to Formspree or Web3Forms via fetch()
  mode: 'sms',
  smsPhone: '+19152401612',
  // To switch to Formspree or Web3Forms later:
  // 1. Change mode above from 'sms' to 'endpoint'
  // 2. Paste your endpoint URL below:
  //    - Formspree : 'https://formspree.io/f/YOUR_FORM_ID'
  //    - Web3Forms : 'https://api.web3forms.com/submit'
  endpointUrl: '',
  // Only required if using Web3Forms (leave empty for Formspree)
  web3formsAccessKey: '',
};

// ============================================================================
// INTERACTIVE FINISH SWATCHES (Live Porcelain Glaze Simulator)
// ============================================================================
const FINISH_SWATCHES = {
  white: {
    en: 'Gloss White',
    es: 'Blanco Brillante',
    bg: 'linear-gradient(145deg, #FFFFFF 0%, #F4F9FA 58%, #E4F0F2 100%)',
    swatch: '#FFFFFF',
    fleck: false,
  },
  biscuit: {
    en: 'Soft Biscuit',
    es: 'Hueso Suave',
    bg: 'linear-gradient(145deg, #FAF6EE 0%, #F1E9DA 60%, #E4D9C5 100%)',
    swatch: '#F3ECE0',
    fleck: false,
  },
  almond: {
    en: 'Classic Almond',
    es: 'Almendra Clásica',
    bg: 'linear-gradient(145deg, #F3E5D0 0%, #E7D4B9 62%, #D7C09E 100%)',
    swatch: '#E8D5BA',
    fleck: false,
  },
  gray: {
    en: 'Mist Gray',
    es: 'Gris Niebla',
    bg: 'linear-gradient(145deg, #ECEFF1 0%, #D8E0E5 60%, #C3CFD6 100%)',
    swatch: '#D7E0E5',
    fleck: false,
  },
  fleck: {
    en: 'Light Stone Fleck',
    es: 'Granito Claro',
    bg: 'linear-gradient(145deg, #F4F6F7 0%, #DFE5E8 58%, #CDD5DA 100%)',
    swatch: 'radial-gradient(circle at 30% 30%, #FFFFFF, #CBD5E1)',
    fleck: true,
  },
};

// ============================================================================
// INTERACTIVE SERVICE SPOTLIGHT DATA (Accurate general copy — no invented claims)
// ============================================================================
const SERVICE_SPOTLIGHT = {
  bathtubs: {
    en: {
      title: 'Bathtubs',
      desc: 'Restores dull, stained, yellowed, or outdated tubs to a deep, mirror-gloss finish right in place—no tear-out or plumbing changes.',
      tags: ['Mirror-Gloss Finish', 'Covers Stains & Wear', 'Stays in Place'],
    },
    es: {
      title: 'Tinas',
      desc: 'Devuelve el brillo tipo espejo a tinas opacas, manchadas o amarillentas en su mismo lugar, sin demolición ni cambios de plomería.',
      tags: ['Acabado Espejo', 'Cubre Manchas y Desgaste', 'Sin Demolición'],
    },
  },
  sinks: {
    en: {
      title: 'Sinks',
      desc: 'Refreshes worn bathroom and kitchen basins, sealing away dullness and discoloration for a clean, easy-to-wipe porcelain look.',
      tags: ['Smooth Non-Porous Glaze', 'Easy to Clean', 'Bright Refresh'],
    },
    es: {
      title: 'Lavabos',
      desc: 'Renueva lavabos desgastados u opacos con un esmaltado liso y brillante que se limpia muy fácil todos los días.',
      tags: ['Esmalte Liso', 'Fácil de Limpiar', 'Brillo Renovado'],
    },
  },
  'tile-walls': {
    en: {
      title: 'Tile Walls',
      desc: 'Transforms dated or discolored ceramic tile surrounds and seals over grout lines for a bright, uniform, modern bathroom wall.',
      tags: ['Seals Grout Lines', 'Modernizes Old Colors', 'Uniform Gloss'],
    },
    es: {
      title: 'Paredes de Azulejo',
      desc: 'Renueva azulejos viejos o manchados y sella las boquillas para lograr paredes limpias, uniformes y modernas.',
      tags: ['Sella Boquillas', 'Actualiza Colores', 'Brillo Uniforme'],
    },
  },
  showers: {
    en: {
      title: 'Showers',
      desc: 'Renews shower pans, stalls, and tiled enclosures with a sleek, water-shedding finish without removing glass doors or framing.',
      tags: ['Stalls & Pans', 'Water-Shedding Gloss', 'No Remodeling Mess'],
    },
    es: {
      title: 'Regaderas',
      desc: 'Renueva pisos, cabinas y paredes de regadera con un acabado brillante y limpio sin tener que remodelar todo el baño.',
      tags: ['Cabinas y Pisos', 'Acabado Brillante', 'Sin Escombro'],
    },
  },
  countertops: {
    en: {
      title: 'Countertops',
      desc: 'Gives tired kitchen and bathroom countertops a fresh solid or stone-fleck refinished look without ripping out cabinets.',
      tags: ['Solid or Stone-Fleck', 'Kitchen & Bath', 'Keep Existing Cabinets'],
    },
    es: {
      title: 'Cubiertas',
      desc: 'Renueva cubiertas de baño o cocina en tono sólido o efecto granito sin quitar tus gabinetes actuales.',
      tags: ['Sólido o Efecto Granito', 'Baño y Cocina', 'Conserva tus Gabinetes'],
    },
  },
  'fiberglass-porcelain': {
    en: {
      title: 'Fiberglass & Porcelain',
      desc: 'Specialized bonding and spray coatings engineered for both lightweight fiberglass units and classic glazed porcelain fixtures.',
      tags: ['Fiberglass Surrounds', 'Glazed Porcelain', 'Strong Adhesion'],
    },
    es: {
      title: 'Fibra de Vidrio y Porcelana',
      desc: 'Esmaltado profesional en spray formulado tanto para unidades de fibra de vidrio como para superficies clásicas de porcelana.',
      tags: ['Fibra de Vidrio', 'Porcelana Esmaltada', 'Gran Adherencia'],
    },
  },
  'cast-iron': {
    en: {
      title: 'Cast Iron Tubs',
      desc: 'Preserves heavy, irreplaceable vintage and built-in cast iron tubs by restoring a thick, bright, factory-smooth enamel surface.',
      tags: ['Keep Solid Cast Iron', 'Restores Enamel Shine', 'Built-In & Clawfoot'],
    },
    es: {
      title: 'Tinas de Hierro Fundido',
      desc: 'Conserva la solidez de tu tina de hierro fundido clásica devolviéndole un esmalte liso, brillante y como nuevo.',
      tags: ['Conserva el Hierro', 'Restaura el Brillo', 'Empotradas y Clásicas'],
    },
  },
};

// ============================================================================
// INTERACTIVE REFINISH VS. REPLACE METRICS (Qualitative — no invented stats/prices)
// ============================================================================
const COMPARE_DATA = {
  refinish: {
    en: [
      { label: 'Budget Friendly', value: 'Major savings vs. replacement', pct: 92 },
      { label: 'Clean & Mess-Free', value: 'Zero demolition or tear-out', pct: 95 },
      { label: 'Turnaround Speed', value: 'Fast completion, minimal downtime', pct: 90 },
      { label: 'Surface Finish', value: 'Seamless, factory-smooth gloss', pct: 96 },
    ],
    es: [
      { label: 'Ahorro Real', value: 'Gran ahorro frente a reemplazar', pct: 92 },
      { label: 'Limpio y Sin Escombro', value: 'Sin demolición ni tiradero', pct: 95 },
      { label: 'Rapidez', value: 'Trabajo rápido y menos espera', pct: 90 },
      { label: 'Acabado Final', value: 'Brillo liso tipo fábrica', pct: 96 },
    ],
  },
  replace: {
    en: [
      { label: 'Budget Friendly', value: 'High fixture, plumbing & tile costs', pct: 26 },
      { label: 'Clean & Mess-Free', value: 'Heavy tear-out, dust & debris', pct: 20 },
      { label: 'Turnaround Speed', value: 'Extended multi-trade remodeling', pct: 24 },
      { label: 'Surface Finish', value: 'New fixture requires full reinstall', pct: 72 },
    ],
    es: [
      { label: 'Ahorro Real', value: 'Alto costo en materiales, plomería y obra', pct: 26 },
      { label: 'Limpio y Sin Escombro', value: 'Demolición, polvo y mucho escombro', pct: 20 },
      { label: 'Rapidez', value: 'Varios días o semanas de remodelación', pct: 24 },
      { label: 'Acabado Final', value: 'Requiere instalación completa desde cero', pct: 72 },
    ],
  },
};

// ============================================================================
// BILINGUAL DICTIONARY — English & Mexican Spanish (Español MX)
// ============================================================================
const TRANSLATIONS = {
  en: {
    pageTitle: 'ProGlaze Tub & Tile | Bath, Tile & Countertop Refinishing',
    pageDescription:
      'Professional spray refinishing for bathtubs, sinks, tile walls, showers, countertops, fiberglass, porcelain, and cast iron tubs. Call or text (915) 240-1612 for a free estimate.',

    // Nav
    navServices: 'Services',
    navWhy: 'Why Refinish',
    navWork: 'Recent Work',
    navQuote: 'Free Quote',
    headerPhoneAria: 'Call ProGlaze Tub & Tile at (915) 240-1612',

    // Hero
    heroTitle: 'Make Your Tub, Tile & Countertops Look Brand New',
    heroSubtitle:
      'Professional spray refinishing that restores a glossy, like-new finish—without the cost or mess of replacement.',
    ctaCall: 'Call Now',
    ctaText: 'Text for a Quote',
    heroMetaEstimate: 'Free Estimates',
    heroMetaBilingual: 'Hablamos Español',

    // Services + Interactive Glaze Studio
    servicesEyebrow: 'Our Services',
    servicesTitle: 'Surfaces We Refinish',
    servicesDesc: 'Tap any surface below to inspect finish options and add it to your quick quote.',
    svcBathtubs: 'Bathtubs',
    svcSinks: 'Sinks',
    svcTileWalls: 'Tile Walls',
    svcShowers: 'Showers',
    svcCountertops: 'Countertops',
    svcFiberglassPorcelain: 'Fiberglass & Porcelain',
    svcCastIron: 'Cast Iron Tubs',
    studioEyebrow: 'Interactive Surface & Glaze Studio',
    studioFinishLabel: 'Preview Finish:',
    studioSheenTag: 'High-Gloss Glaze',
    studioAddBtn: 'Add to Quick Quote',

    // Why Refinish + Interactive Comparison
    whyEyebrow: 'Why Refinish?',
    whyTitle: 'A Fresh, Glossy Surface Without Remodeling',
    whyDesc: 'Restore worn, dull, or dated bathroom and kitchen surfaces quickly and cleanly.',
    whyPoint1Title: 'Save Money vs. Full Replacement',
    whyPoint1Body:
      'Keep your existing fixtures in place and avoid demolition, plumbing work, and costly replacement materials.',
    whyPoint2Title: 'Fast Turnaround, Glossy Finish',
    whyPoint2Body:
      'Professional spray application creates a bright, factory-smooth finish without weeks of construction.',
    whyPoint3Title: 'Works Across Every Surface',
    whyPoint3Body:
      'Built to renew porcelain, fiberglass, cast iron, ceramic tile walls, showers, sinks, and countertops.',
    compareHeading: 'Compare Refinishing vs. Replacement',
    compareTabRefinish: 'ProGlaze Refinishing',
    compareTabReplace: 'Full Replacement',

    // Real ProGlaze Work Showcase
    galleryEyebrow: 'Recent Work',
    galleryTitle: 'Real ProGlaze Results',
    galleryDesc:
      'Actual tubs, tile walls, countertops, and sinks restored to a bright, mirror-smooth gloss. Drag Before & After sliders or tap any photo to inspect.',
    filterAll: 'All Work',
    filterBa: 'Before & After',
    filterTubsTile: 'Tubs & Tile',
    filterCountertops: 'Countertops',
    filterSinks: 'Sinks',
    workBadgeGlossWhite: 'Finished Work · High-Gloss White',
    workBa2Title: 'Tub & Tile Surround — Before & After',
    workBa2Desc:
      'Slide to compare dated beige tile and a worn tub transformed into a crisp, seamless high-gloss white surround.',
    workBaTitle: 'Bathtub Restoration — Before & After',
    workBaDesc:
      'Slide left or right to see a worn, patched tub transformed into a smooth, factory-gloss white finish in place.',
    work1Title: 'Bathtub & Tile Wall Surround',
    work1Desc:
      'Full tub, ceramic tile walls, and built-in soap dish spray-refinished in bright, seamless high-gloss white.',
    work2Title: 'Vanity Countertop & Integrated Sink',
    work2Desc:
      'Seamless vanity countertop, backsplash, and oval basin restored to a crisp, mirror-smooth porcelain look without removing cabinets.',
    work3Title: 'Double-Basin Kitchen Sink',
    work3Desc:
      'Worn double-bowl kitchen sink restored to a bright, smooth, easy-to-clean glossy white porcelain finish right in place.',
    work4Title: 'Kitchen Countertop & Backsplash',
    work4Desc:
      'Dated kitchen counter and backsplash renewed in a clean, bright mirror-gloss white finish without replacing cabinets.',
    work5Title: 'Breakfast Bar & Pass-Through',
    work5Desc:
      'Matching mirror-gloss spray finish across the serving bar and main kitchen counter for a cohesive, bright kitchen refresh.',
    work6Title: 'Compact Vanity & Drop-In Sink',
    work6Desc:
      'Clean white gloss finish uniting the countertop, backsplash, and oval drop-in sink for an instant guest-bath upgrade.',
    work7Title: 'Tile-In Porcelain Sink',
    work7Desc:
      'Built-in vintage porcelain basin restored to bright mirror-gloss white while keeping the surrounding original tile intact.',
    workInspectBtn: 'Inspect Finish',
    workQuoteSimilarBtn: 'Quote Similar',

    // Coming Soon Gallery Showcase
    comingEyebrow: 'Project Gallery',
    comingTitle: 'Before & After Photos Coming Soon',
    comingDesc:
      'We are putting together fresh local before-and-after project photos. In the meantime, text us a photo of your surface for a quick free estimate.',
    comingBadge: 'Coming Soon',
    comingCard1Title: 'Bathtubs & Tile Walls',
    comingCard1Desc:
      'Real before-and-after tub and ceramic tile surround transformations coming soon.',
    comingCard2Title: 'Showers & Cast Iron Tubs',
    comingCard2Desc:
      'Fresh fiberglass, porcelain, shower stall, and cast iron restoration photos on the way.',
    comingCard3Title: 'Countertops & Sinks',
    comingCard3Desc:
      'Kitchen and bathroom vanity countertop and sink refinishing photos coming soon.',
    comingBannerText:
      'Want a fast estimate today? Text us a quick photo of your tub, tile, sink, or countertop.',
    comingBannerBtn: 'Text Us a Photo',

    // Estimate Form + Live SMS Preview
    formEyebrow: 'Free Estimate',
    formTitle: 'Get a Quick Quote',
    formDesc: 'Pick your surfaces below and preview your text message live before sending.',
    labelName: 'Name',
    placeholderName: 'Your full name',
    labelPhone: 'Phone Number',
    placeholderPhone: '(915) 555-0199',
    labelServices: 'Service Needed',
    labelDetails: 'Short Details',
    placeholderDetails: 'Tell us about the surface (color, chips/wear, or best time to reach you)...',
    btnSubmitSms: 'Text Estimate Request',
    btnSubmitEndpoint: 'Send Estimate Request',
    formHelperSms: 'Opens your messaging app pre-filled to (915) 240-1612. Attach a photo before sending if you like.',
    formHelperEndpoint: 'We will review your request and follow up promptly.',
    smsPreviewPill: 'Live Text Preview',
    smsPreviewTip: 'Tip: Once your messaging app opens, you can snap or attach a quick photo of your tub, tile, or countertop.',

    // Validation & Feedback
    errMissingFields: 'Please enter your name and phone number so we can reply with your estimate.',
    smsReadyTitle: 'Your text message is ready!',
    smsReadyBody:
      'If your messaging app did not open automatically, tap "Open Messages" or copy the message and send it to (915) 240-1612.',
    btnOpenSms: 'Open Messages',
    btnCopyMsg: 'Copy Message',
    btnCopied: 'Copied!',
    endpointSending: 'Sending your request...',
    endpointSuccessTitle: 'Estimate request received!',
    endpointSuccessBody: 'Thank you! We will contact you shortly. Need an immediate answer? Call or text (915) 240-1612.',
    endpointErrorTitle: 'Could not send right now',
    endpointErrorBody: 'Please call or text us directly at (915) 240-1612 so we can help right away.',

    // SMS template labels
    smsGreeting: 'Hi ProGlaze Tub & Tile, I would like a free estimate:',
    smsLabelName: 'Name',
    smsLabelPhone: 'Phone',
    smsLabelServices: 'Service(s)',
    smsLabelFinish: 'Preferred Finish',
    smsLabelDetails: 'Details',
    smsServiceFallback: 'General refinishing inquiry',
    smsPlaceholderName: '[Your Name]',
    smsPlaceholderPhone: '[Your Phone]',

    // Footer & vCard
    footerArea: 'Serving El Paso & Surrounding Areas · Free Estimates',
    footerSaveContact: 'Save Contact (vCard)',
    footerSavedFeedback: 'Contact card downloaded!',
    footerCopyright: 'ProGlaze Tub & Tile. All rights reserved.',
    galleryBefore: 'Before',
    galleryAfter: 'After',

    // Sticky Mobile Dock
    stickyCall: 'Call (915) 240-1612',
    stickyText: 'Text Now',
  },

  es: {
    pageTitle: 'ProGlaze Tub & Tile | Esmaltado de Tinas, Azulejos y Cubiertas',
    pageDescription:
      'Esmaltado profesional en spray para tinas, lavabos, paredes de azulejo, regaderas, cubiertas, fibra de vidrio, porcelana y tinas de hierro fundido en El Paso y alrededores. Llama o manda mensaje al (915) 240-1612.',

    // Nav
    navServices: 'Servicios',
    navWhy: 'Beneficios',
    navWork: 'Trabajos',
    navQuote: 'Cotización',
    headerPhoneAria: 'Llamar a ProGlaze Tub & Tile al (915) 240-1612',

    // Hero
    heroTitle: 'Deja tus Tinas, Azulejos y Cubiertas Como Nuevos',
    heroSubtitle:
      'Esmaltado profesional en spray que devuelve un acabado brillante tipo fábrica, sin el costo ni el tiradero de reemplazar.',
    ctaCall: 'Llamar Ahora',
    ctaText: 'Enviar Mensaje',
    heroMetaEstimate: 'Presupuestos Gratis',
    heroMetaBilingual: 'English & Español',

    // Services + Interactive Glaze Studio
    servicesEyebrow: 'Nuestros Servicios',
    servicesTitle: 'Superficies que Renovamos',
    servicesDesc: 'Toca cualquier superficie para ver opciones de acabado y agregarla a tu cotización.',
    svcBathtubs: 'Tinas',
    svcSinks: 'Lavabos',
    svcTileWalls: 'Paredes de Azulejo',
    svcShowers: 'Regaderas',
    svcCountertops: 'Cubiertas',
    svcFiberglassPorcelain: 'Fibra de Vidrio y Porcelana',
    svcCastIron: 'Tinas de Hierro Fundido',
    studioEyebrow: 'Estudio Interactivo de Acabados',
    studioFinishLabel: 'Prueba el acabado:',
    studioSheenTag: 'Brillo Tipo Fábrica',
    studioAddBtn: 'Agregar a mi Cotización',

    // Why Refinish + Interactive Comparison
    whyEyebrow: '¿Por Qué Esmaltar?',
    whyTitle: 'Un Acabado Brillante sin Remodelar',
    whyDesc: 'Renueva superficies desgastadas, opacas o pasadas de moda de forma rápida y limpia.',
    whyPoint1Title: 'Ahorra Frente a un Reemplazo Total',
    whyPoint1Body:
      'Conserva tu tina y azulejos actuales y evita demolición, trabajos de plomería y altos costos de reemplazo.',
    whyPoint2Title: 'Trabajo Rápido y Acabado Brillante',
    whyPoint2Body:
      'Aplicación profesional en spray que deja una superficie lisa y brillante tipo fábrica sin semanas de obra.',
    whyPoint3Title: 'Funciona en Múltiples Superficies',
    whyPoint3Body:
      'Ideal para renovar porcelana, fibra de vidrio, hierro fundido, paredes de azulejo, regaderas, lavabos y cubiertas.',
    compareHeading: 'Compara Esmaltado vs. Reemplazo',
    compareTabRefinish: 'Esmaltado ProGlaze',
    compareTabReplace: 'Reemplazo Total',

    // Real ProGlaze Work Showcase
    galleryEyebrow: 'Trabajos Recientes',
    galleryTitle: 'Resultados Reales ProGlaze',
    galleryDesc:
      'Tinas, azulejos, cubiertas y lavabos reales renovados con brillo liso tipo espejo. Desliza los controles de Antes y Después o toca cualquier foto.',
    filterAll: 'Todos',
    filterBa: 'Antes y Después',
    filterTubsTile: 'Tinas y Azulejos',
    filterCountertops: 'Cubiertas',
    filterSinks: 'Lavabos y Tarjas',
    workBadgeGlossWhite: 'Trabajo Terminado · Blanco Brillante',
    workBa2Title: 'Tina y Paredes de Azulejo — Antes y Después',
    workBa2Desc:
      'Desliza para ver cómo un azulejo beige desgastado y una tina opaca se transforman en blanco brillante uniforme.',
    workBaTitle: 'Restauración de Tina — Antes y Después',
    workBaDesc:
      'Desliza hacia los lados para ver una tina desgastada y resanada transformada en un acabado blanco brillante tipo fábrica.',
    work1Title: 'Tina y Paredes de Azulejo',
    work1Desc:
      'Tina completa, paredes de azulejo y jabonera empotrada renovadas en blanco brillante uniforme.',
    work2Title: 'Cubierta de Baño y Lavabo Integrado',
    work2Desc:
      'Cubierta, zoclo y lavabo ovalado renovados con acabado liso tipo porcelana sin quitar tus gabinetes.',
    work3Title: 'Tarja Doble de Cocina',
    work3Desc:
      'Tarja doble desgastada renovada en su lugar con un acabado blanco brillante, liso y muy fácil de limpiar.',
    work4Title: 'Cubierta de Cocina y Zoclo',
    work4Desc:
      'Cubierta de cocina renovada con un acabado blanco brillante tipo espejo sin cambiar tus gabinetes actuales.',
    work5Title: 'Barra Desayunadora de Cocina',
    work5Desc:
      'Acabado blanco brillante uniforme en la barra desayunadora y cubierta principal para darle nueva vida a toda la cocina.',
    work6Title: 'Tocador Compacto y Lavabo',
    work6Desc:
      'Acabado blanco brillante que unifica la cubierta, el zoclo y el lavabo ovalado para un baño renovado al instante.',
    work7Title: 'Lavabo Empotrado en Azulejo',
    work7Desc:
      'Lavabo clásico de porcelana restaurado en blanco brillante tipo espejo sin dañar el azulejo original que lo rodea.',
    workInspectBtn: 'Ver Acabado',
    workQuoteSimilarBtn: 'Cotizar Algo Similar',

    // Coming Soon Gallery Showcase
    comingEyebrow: 'Galería de Trabajos',
    comingTitle: 'Fotos de Antes y Después Muy Pronto',
    comingDesc:
      'Estamos preparando nuevas fotos locales de antes y después. Mientras tanto, mándanos una foto de tu superficie para cotizarte rápido y sin compromiso.',
    comingBadge: 'Próximamente',
    comingCard1Title: 'Tinas y Paredes de Azulejo',
    comingCard1Desc:
      'Fotos reales de antes y después en tinas y paredes de azulejo muy pronto.',
    comingCard2Title: 'Regaderas y Hierro Fundido',
    comingCard2Desc:
      'Nuevas fotos de regaderas, fibra de vidrio, porcelana y tinas de hierro fundido en camino.',
    comingCard3Title: 'Cubiertas, Lavabos y Tarjas',
    comingCard3Desc:
      'Galería de cubiertas de cocina y baño, lavabos y tarjas próximamente.',
    comingBannerText:
      '¿Quieres un presupuesto rápido hoy mismo? Mándanos una foto de tu tina, azulejo, lavabo o cubierta.',
    comingBannerBtn: 'Mandar Foto por Mensaje',

    // Estimate Form + Live SMS Preview
    formEyebrow: 'Presupuesto Gratis',
    formTitle: 'Pide tu Cotización Rápida',
    formDesc: 'Elige tus superficies y ve tu mensaje listo en vivo antes de enviarlo.',
    labelName: 'Nombre',
    placeholderName: 'Tu nombre completo',
    labelPhone: 'Teléfono',
    placeholderPhone: '(915) 555-0199',
    labelServices: 'Servicio que Necesitas',
    labelDetails: 'Detalles Breves',
    placeholderDetails: 'Cuéntanos sobre la superficie (color, desgaste o mejor horario para contactarte)...',
    btnSubmitSms: 'Mandar Cotización por Mensaje',
    btnSubmitEndpoint: 'Enviar Solicitud de Cotización',
    formHelperSms:
      'Abre tu app de mensajes con el texto listo para el (915) 240-1612. Puedes adjuntar una foto antes de enviarlo.',
    formHelperEndpoint: 'Revisaremos tu solicitud y te contactaremos muy pronto.',
    smsPreviewPill: 'Vista Previa',
    smsPreviewTip: 'Tip: Cuando se abra tu app de mensajes, puedes adjuntar una foto rápida de tu tina, azulejo o cubierta.',

    // Validation & Feedback
    errMissingFields: 'Por favor escribe tu nombre y teléfono para mandarte tu presupuesto.',
    smsReadyTitle: '¡Tu mensaje está listo!',
    smsReadyBody:
      'Si tu app de mensajes no se abrió automáticamente, toca "Abrir Mensajes" o copia el texto y mándalo al (915) 240-1612.',
    btnOpenSms: 'Abrir Mensajes',
    btnCopyMsg: 'Copiar Mensaje',
    btnCopied: '¡Copiado!',
    endpointSending: 'Enviando solicitud...',
    endpointSuccessTitle: '¡Recibimos tu solicitud!',
    endpointSuccessBody:
      '¡Gracias! Te contactamos muy pronto. ¿Prefieres atención inmediata? Llama o manda mensaje al (915) 240-1612.',
    endpointErrorTitle: 'No se pudo enviar en este momento',
    endpointErrorBody: 'Por favor llámanos o mándanos mensaje directo al (915) 240-1612 para atenderte de inmediato.',

    // SMS template labels
    smsGreeting: 'Hola ProGlaze Tub & Tile, me gustaría un presupuesto gratis:',
    smsLabelName: 'Nombre',
    smsLabelPhone: 'Teléfono',
    smsLabelServices: 'Servicio(s)',
    smsLabelFinish: 'Acabado de Interés',
    smsLabelDetails: 'Detalles',
    smsServiceFallback: 'Consulta general de esmaltado',
    smsPlaceholderName: '[Tu Nombre]',
    smsPlaceholderPhone: '[Tu Teléfono]',

    // Footer & vCard
    footerArea: 'Atendemos en El Paso y alrededores · Presupuestos gratis',
    footerSaveContact: 'Guardar Contacto (vCard)',
    footerSavedFeedback: '¡Contacto descargado!',
    footerCopyright: 'ProGlaze Tub & Tile. Todos los derechos reservados.',
    galleryBefore: 'Antes',
    galleryAfter: 'Después',

    // Sticky Mobile Dock
    stickyCall: 'Llamar (915) 240-1612',
    stickyText: 'Mensaje',
  },
};

const SERVICE_KEYS = {
  bathtubs: 'svcBathtubs',
  sinks: 'svcSinks',
  'tile-walls': 'svcTileWalls',
  showers: 'svcShowers',
  countertops: 'svcCountertops',
  'fiberglass-porcelain': 'svcFiberglassPorcelain',
  'cast-iron': 'svcCastIron',
};

let currentLang = 'en';
let activeServiceId = 'bathtubs';
let activeFinishId = 'white';
let activeCompareMode = 'refinish';

// ============================================================================
// LANGUAGE SWITCHING
// ============================================================================
function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem('proglaze_lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch (_) {}
  return 'en';
}

function applyLanguage(lang) {
  currentLang = lang === 'es' ? 'es' : 'en';
  const dict = TRANSLATIONS[currentLang];

  document.documentElement.lang = currentLang === 'es' ? 'es-MX' : 'en';
  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.pageDescription);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  const submitLabel = document.getElementById('submit-btn-label');
  const helperEl = document.getElementById('form-helper-text');
  if (submitLabel) {
    submitLabel.textContent =
      FORM_CONFIG.mode === 'endpoint' ? dict.btnSubmitEndpoint : dict.btnSubmitSms;
  }
  if (helperEl) {
    helperEl.textContent =
      FORM_CONFIG.mode === 'endpoint' ? dict.formHelperEndpoint : dict.formHelperSms;
  }

  const switchWrap = document.getElementById('lang-switch');
  if (switchWrap) switchWrap.setAttribute('data-active-lang', currentLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Sync interactive widgets into the new language
  renderServiceSpotlight();
  renderFinishPreview();
  renderComparison();
  updateLiveSmsPreview();

  try {
    window.localStorage.setItem('proglaze_lang', currentLang);
  } catch (_) {}
}

// ============================================================================
// INTERACTIVE SURFACE & GLAZE STUDIO
// ============================================================================
function renderServiceSpotlight() {
  const data = (SERVICE_SPOTLIGHT[activeServiceId] || SERVICE_SPOTLIGHT.bathtubs)[currentLang];
  const titleEl = document.getElementById('studio-service-title');
  const descEl = document.getElementById('studio-service-desc');
  const tagsEl = document.getElementById('studio-service-tags');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (tagsEl) {
    tagsEl.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'studio-tag';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });
  }

  document.querySelectorAll('.service-card[data-service-id]').forEach((card) => {
    const isSel = card.getAttribute('data-service-id') === activeServiceId;
    card.classList.toggle('is-selected', isSel);
    card.setAttribute('aria-pressed', String(isSel));
  });
}

function renderFinishPreview() {
  const finish = FINISH_SWATCHES[activeFinishId] || FINISH_SWATCHES.white;
  const specimen = document.getElementById('glaze-specimen');
  const nameEl = document.getElementById('glaze-finish-name');

  if (specimen) {
    specimen.style.background = finish.bg;
    specimen.classList.toggle('has-fleck', Boolean(finish.fleck));
  }
  if (nameEl) {
    nameEl.textContent = finish[currentLang];
  }

  document.querySelectorAll('.swatch-btn[data-finish-id]').forEach((btn) => {
    const id = btn.getAttribute('data-finish-id');
    const isActive = id === activeFinishId;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
    if (id && FINISH_SWATCHES[id]) {
      btn.setAttribute('aria-label', FINISH_SWATCHES[id][currentLang]);
    }
  });

  updateLiveSmsPreview();
}

// ============================================================================
// INTERACTIVE REFINISH VS. REPLACE COMPARISON
// ============================================================================
function renderComparison() {
  const panel = document.getElementById('compare-panel');
  const grid = document.getElementById('compare-metrics');
  if (!panel || !grid) return;

  panel.setAttribute('data-mode', activeCompareMode);
  document.querySelectorAll('.compare-tab[data-compare-mode]').forEach((tab) => {
    const isActive = tab.getAttribute('data-compare-mode') === activeCompareMode;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  const rows = COMPARE_DATA[activeCompareMode][currentLang];
  grid.innerHTML = '';
  rows.forEach((row) => {
    const item = document.createElement('div');
    item.className = 'metric-item';
    item.innerHTML = `
      <div class="metric-top">
        <span class="metric-label"></span>
        <span class="metric-value"></span>
      </div>
      <div class="metric-track">
        <div class="metric-fill" style="width: ${row.pct}%"></div>
      </div>
    `;
    item.querySelector('.metric-label').textContent = row.label;
    item.querySelector('.metric-value').textContent = row.value;
    grid.appendChild(item);
  });
}

// ============================================================================
// SMS LINK BUILDER & LIVE PREVIEW BUBBLE
// ============================================================================
function buildSmsUrl(phone, body) {
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const separator = isIOS ? '&' : '?';
  return `sms:${phone}${separator}body=${encodeURIComponent(body)}`;
}

function getFormValues() {
  const name = (document.getElementById('quote-name')?.value || '').trim();
  const phone = (document.getElementById('quote-phone')?.value || '').trim();
  const details = (document.getElementById('quote-details')?.value || '').trim();
  const selectedServiceIds = Array.from(
    document.querySelectorAll('input[name="services"]:checked')
  ).map((input) => input.value);
  return { name, phone, details, selectedServiceIds };
}

function buildQuoteMessage(name, phone, selectedServiceIds, details, forLivePreview = false) {
  const dict = TRANSLATIONS[currentLang];
  const finish = FINISH_SWATCHES[activeFinishId] || FINISH_SWATCHES.white;
  const serviceNames = selectedServiceIds
    .map((id) => dict[SERVICE_KEYS[id]] || id)
    .join(', ');

  const lines = [
    dict.smsGreeting,
    `${dict.smsLabelName}: ${name || (forLivePreview ? dict.smsPlaceholderName : '')}`,
    `${dict.smsLabelPhone}: ${phone || (forLivePreview ? dict.smsPlaceholderPhone : '')}`,
    `${dict.smsLabelServices}: ${serviceNames || dict.smsServiceFallback}`,
    `${dict.smsLabelFinish}: ${finish[currentLang]}`,
  ];

  if (details) {
    lines.push(`${dict.smsLabelDetails}: ${details}`);
  }

  return lines.join('\n');
}

function updateLiveSmsPreview() {
  const bubble = document.getElementById('sms-live-bubble');
  if (!bubble) return;
  const { name, phone, details, selectedServiceIds } = getFormValues();
  bubble.textContent = buildQuoteMessage(name, phone, selectedServiceIds, details, true);
}

// ============================================================================
// QUICK ESTIMATE FORM SUBMIT
// ============================================================================
function renderFeedback({ isError = false, title, message, previewText = '', smsUrl = '' }) {
  const box = document.getElementById('form-feedback');
  if (!box) return;

  const dict = TRANSLATIONS[currentLang];
  box.hidden = false;
  box.classList.toggle('is-error', isError);
  box.innerHTML = '';

  const titleEl = document.createElement('p');
  titleEl.className = 'feedback-title';
  titleEl.textContent = title;
  box.appendChild(titleEl);

  const msgEl = document.createElement('p');
  msgEl.className = 'feedback-message';
  msgEl.textContent = message;
  box.appendChild(msgEl);

  if (smsUrl || previewText) {
    const actions = document.createElement('div');
    actions.className = 'feedback-actions';

    if (smsUrl) {
      const openLink = document.createElement('a');
      openLink.href = smsUrl;
      openLink.className = 'btn btn-primary btn-compact';
      openLink.textContent = dict.btnOpenSms;
      actions.appendChild(openLink);
    }

    if (previewText) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-glass btn-compact';
      copyBtn.textContent = dict.btnCopyMsg;
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(previewText);
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = previewText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        copyBtn.textContent = TRANSLATIONS[currentLang].btnCopied;
        setTimeout(() => {
          copyBtn.textContent = TRANSLATIONS[currentLang].btnCopyMsg;
        }, 2200);
      });
      actions.appendChild(copyBtn);
    }

    box.appendChild(actions);
  }
}

async function handleEstimateSubmit(event) {
  event.preventDefault();
  const dict = TRANSLATIONS[currentLang];
  const { name, phone, details, selectedServiceIds } = getFormValues();

  if (!name || !phone) {
    renderFeedback({
      isError: true,
      title: dict.formTitle,
      message: dict.errMissingFields,
    });
    if (!name) document.getElementById('quote-name')?.focus();
    else document.getElementById('quote-phone')?.focus();
    return;
  }

  const formattedMessage = buildQuoteMessage(name, phone, selectedServiceIds, details, false);

  // Mode 1: Zero-backend SMS handoff (Default)
  if (FORM_CONFIG.mode !== 'endpoint' || !FORM_CONFIG.endpointUrl) {
    const smsUrl = buildSmsUrl(FORM_CONFIG.smsPhone, formattedMessage);
    renderFeedback({
      isError: false,
      title: dict.smsReadyTitle,
      message: dict.smsReadyBody,
      previewText: formattedMessage,
      smsUrl,
    });
    const isMobileDevice =
      /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isMobileDevice) {
      window.location.href = smsUrl;
    }
    return;
  }

  // Mode 2: Optional Formspree / Web3Forms endpoint submission
  const submitBtn = document.getElementById('quote-submit-btn');
  const submitLabel = document.getElementById('submit-btn-label');
  if (submitBtn) submitBtn.disabled = true;
  if (submitLabel) submitLabel.textContent = dict.endpointSending;

  try {
    const finish = FINISH_SWATCHES[activeFinishId] || FINISH_SWATCHES.white;
    const payload = {
      name,
      phone,
      services: selectedServiceIds.map((id) => dict[SERVICE_KEYS[id]] || id).join(', '),
      finish: finish[currentLang],
      details,
      language: currentLang,
    };

    if (FORM_CONFIG.web3formsAccessKey) {
      payload.access_key = FORM_CONFIG.web3formsAccessKey;
      payload.subject = `New Estimate Request — ProGlaze Tub & Tile (${name})`;
    }

    const res = await fetch(FORM_CONFIG.endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Endpoint returned non-200');

    renderFeedback({
      isError: false,
      title: dict.endpointSuccessTitle,
      message: dict.endpointSuccessBody,
    });
    event.target.reset();
    updateLiveSmsPreview();
  } catch (_) {
    renderFeedback({
      isError: true,
      title: dict.endpointErrorTitle,
      message: dict.endpointErrorBody,
      previewText: formattedMessage,
      smsUrl: buildSmsUrl(FORM_CONFIG.smsPhone, formattedMessage),
    });
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (submitLabel) {
      submitLabel.textContent =
        FORM_CONFIG.mode === 'endpoint' ? dict.btnSubmitEndpoint : dict.btnSubmitSms;
    }
  }
}

// ============================================================================
// VCARD GENERATOR — One-tap "Save Contact (vCard)"
// ============================================================================
function downloadVCard() {
  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:ProGlaze Tub & Tile',
    'N:Tub & Tile;ProGlaze;;;',
    'ORG:ProGlaze Tub & Tile',
    'TEL;TYPE=CELL,VOICE:+19152401612',
    'NOTE:Bathtub, Sink, Tile Wall, Shower & Countertop Refinishing (English & Español)',
    'END:VCARD',
  ];

  const blob = new Blob([vcardLines.join('\r\n') + '\r\n'], {
    type: 'text/vcard;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ProGlaze-Tub-and-Tile.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);

  const btnLabel = document.getElementById('vcard-btn-label');
  if (btnLabel) {
    btnLabel.textContent = TRANSLATIONS[currentLang].footerSavedFeedback;
    setTimeout(() => {
      btnLabel.textContent = TRANSLATIONS[currentLang].footerSaveContact;
    }, 2400);
  }
}

// ============================================================================
// LIQUID GLASS POINTER GLINT & SCROLL REVEAL
// ============================================================================
function setupLiquidGlint() {
  document.querySelectorAll('.glass-glint, #glaze-specimen').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x.toFixed(1)}%`);
      el.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
}

function setupScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// ============================================================================
// INIT
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // EN | ES toggle
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) applyLanguage(targetLang);
    });
  });

  // Service cards -> update Interactive Surface Spotlight & check in form
  document.querySelectorAll('.service-card[data-service-id]').forEach((card) => {
    const activate = () => {
      const id = card.getAttribute('data-service-id');
      if (!id) return;
      activeServiceId = id;
      renderServiceSpotlight();
      const checkbox = document.querySelector(`input[name="services"][value="${id}"]`);
      if (checkbox) {
        checkbox.checked = true;
        updateLiveSmsPreview();
      }
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  // Studio "Add to Quick Quote" CTA
  const studioAddBtn = document.getElementById('studio-add-quote-btn');
  if (studioAddBtn) {
    studioAddBtn.addEventListener('click', () => {
      const checkbox = document.querySelector(
        `input[name="services"][value="${activeServiceId}"]`
      );
      if (checkbox) checkbox.checked = true;
      updateLiveSmsPreview();
      document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Interactive Glaze Swatch Picker
  document.querySelectorAll('.swatch-btn[data-finish-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-finish-id');
      if (id && FINISH_SWATCHES[id]) {
        activeFinishId = id;
        renderFinishPreview();
      }
    });
  });

  // Interactive Refinish vs. Replace Toggle
  document.querySelectorAll('.compare-tab[data-compare-mode]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-compare-mode');
      if (mode && COMPARE_DATA[mode]) {
        activeCompareMode = mode;
        renderComparison();
      }
    });
  });

  // Live SMS bubble sync on any form input or checkbox change
  const form = document.getElementById('estimate-form');
  if (form) {
    form.addEventListener('input', updateLiveSmsPreview);
    form.addEventListener('change', updateLiveSmsPreview);
    form.addEventListener('submit', handleEstimateSubmit);
  }

  // vCard download
  document.getElementById('save-vcard-btn')?.addEventListener('click', downloadVCard);

  // Interactive Portfolio Category Filter Tabs
  const galleryGrid = document.getElementById('gallery-grid');
  document.querySelectorAll('[data-gallery-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-gallery-filter') || 'all';
      document.querySelectorAll('[data-gallery-filter]').forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      let visibleCount = 0;
      document.querySelectorAll('#gallery-grid .work-card').forEach((card) => {
        const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (galleryGrid) {
        galleryGrid.classList.toggle('is-two-up', visibleCount === 2);
      }
    });
  });

  // Real Work Gallery Lightbox & Quote Similar (matches data-lightbox-index 0..6)
  const GALLERY_ITEMS = [
    {
      titleKey: 'work1Title',
      descKey: 'work1Desc',
      services: ['bathtubs', 'tile-walls'],
      finish: 'white',
    },
    {
      titleKey: 'work4Title',
      descKey: 'work4Desc',
      services: ['countertops'],
      finish: 'white',
    },
    {
      titleKey: 'work5Title',
      descKey: 'work5Desc',
      services: ['countertops'],
      finish: 'white',
    },
    {
      titleKey: 'work2Title',
      descKey: 'work2Desc',
      services: ['countertops', 'sinks'],
      finish: 'white',
    },
    {
      titleKey: 'work6Title',
      descKey: 'work6Desc',
      services: ['countertops', 'sinks'],
      finish: 'white',
    },
    {
      titleKey: 'work3Title',
      descKey: 'work3Desc',
      services: ['sinks', 'fiberglass-porcelain'],
      finish: 'white',
    },
    {
      titleKey: 'work7Title',
      descKey: 'work7Desc',
      services: ['sinks', 'fiberglass-porcelain'],
      finish: 'white',
    },
  ];

  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lightboxIndex = 0;

  function applyQuotePreset(servicesList, finishId) {
    servicesList.forEach((svc) => {
      const cb = document.querySelector(`input[name="services"][value="${svc}"]`);
      if (cb) cb.checked = true;
    });
    if (finishId && FINISH_SWATCHES[finishId]) {
      activeFinishId = finishId;
      renderFinishPreview();
    } else {
      updateLiveSmsPreview();
    }
    document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderLightboxSlide(index) {
    lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lightboxIndex];
    const dict = TRANSLATIONS[currentLang];
    const cardImg = document.querySelector(
      `.work-photo-btn[data-lightbox-index="${lightboxIndex}"] img`
    );
    if (lightboxImg && cardImg) {
      lightboxImg.src = cardImg.getAttribute('src') || '';
      lightboxImg.alt = cardImg.getAttribute('alt') || dict[item.titleKey] || '';
    }
    if (lightboxTitle) lightboxTitle.textContent = dict[item.titleKey] || '';
    if (lightboxCaption) lightboxCaption.textContent = dict[item.descKey] || '';
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!lightbox.classList.contains('is-open')) lightbox.hidden = true;
    }, 220);
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-lightbox-index') || '0');
      openLightbox(idx);
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () =>
    renderLightboxSlide(lightboxIndex - 1)
  );
  document.getElementById('lightbox-next')?.addEventListener('click', () =>
    renderLightboxSlide(lightboxIndex + 1)
  );
  document.getElementById('lightbox-quote-btn')?.addEventListener('click', () => {
    const item = GALLERY_ITEMS[lightboxIndex];
    closeLightbox();
    if (item) applyQuotePreset(item.services, item.finish);
  });

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightboxSlide(lightboxIndex - 1);
    else if (e.key === 'ArrowRight') renderLightboxSlide(lightboxIndex + 1);
  });

  document.querySelectorAll('[data-quote-services]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const services = (btn.getAttribute('data-quote-services') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const finish = btn.getAttribute('data-quote-finish') || 'white';
      applyQuotePreset(services, finish);
    });
  });

  // Interactive Draggable Before & After Sliders (auto-activates when any [data-ba-slider] card is uncommented)
  document.querySelectorAll('[data-ba-slider]').forEach((slider) => {
    const range = slider.querySelector('.ba-range');
    if (!range) return;
    const sync = () => slider.style.setProperty('--ba-pos', `${range.value}%`);
    range.addEventListener('input', sync);
    range.addEventListener('change', sync);
    sync();
  });

  // Liquid Glass pointer sheen + scroll reveal
  setupLiquidGlint();
  setupScrollReveal();

  // Initialize default language (English unless previously toggled)
  applyLanguage(getSavedLanguage());
});
