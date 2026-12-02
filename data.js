/* ==========================================================================
   CREA SKIN & HAIR — STRUCTURED CLINICAL DATA (DEMO PRACTICE CONTENT)
   ========================================================================== */

const CLINIC_DATA = {
  clinicName: "Crea Skin & Hair",
  phone: "+91 22 4890 3210",
  whatsappNumber: "919820012345",
  email: "appointments@creaskinhair.example",
  address: "Suite 402, Aurelia Medical Pavilion, Linking Road, Bandra West, Mumbai 400050",
  hours: "Monday – Saturday: 9:30 AM – 7:00 PM | Sunday: Closed",

  doctors: [
    {
      id: "dr-ananya-deshmukh",
      name: "Dr. Ananya Deshmukh",
      credentials: "MBBS, MD (Dermatology, Venereology & Leprology) — Demo Credential",
      role: "Founder & Chief Medical Dermatologist",
      specialization: "Clinical Dermatology, Acne, Pigmentation & Skin Barrier Restoration",
      experience: "14 Years Clinical Experience",
      timings: "Mon, Tue, Thu, Sat — 10:00 AM to 5:30 PM",
      portrait: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80",
      shortBio: "Specialises in evidence-based medical dermatology, complex acne management, and pigmentary disorders in South Asian skin.",
      fullBio: [
        "Dr. Ananya Deshmukh founded Crea Skin & Hair with a clear clinical philosophy: dermatological care should begin with unhurried diagnostic evaluation rather than rushed product recommendations.",
        "Over 14 years in hospital and private practice, she has focused on chronic acne, melasma, post-inflammatory hyperpigmentation, and conservative procedural dermatology tailored for diverse skin phototypes.",
        "She emphasises long-term skin barrier health, realistic expectations, and transparent discussion of medical risks and alternatives."
      ],
      focusAreas: ["Acne Consultation", "Pigmentation Consultation", "General Dermatology", "Chemical Peels", "Anti-Ageing Consultation"]
    },
    {
      id: "dr-kabir-malhotra",
      name: "Dr. Kabir Malhotra",
      credentials: "MBBS, MD (Dermatology), Fellowship in Trichology — Demo Credential",
      role: "Senior Dermatologist & Hair Restoration Specialist",
      specialization: "Trichology, Hair Fall Evaluation, Scalp Disorders & Hair Transplant Planning",
      experience: "11 Years Clinical Experience",
      timings: "Mon, Wed, Fri, Sat — 11:00 AM to 6:30 PM",
      portrait: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80",
      shortBio: "Focuses on diagnostic trichoscopy, patterned hair loss management, inflammatory scalp conditions, and surgical hair restoration counselling.",
      fullBio: [
        "Dr. Kabir Malhotra leads the Hair & Scalp Division at Crea Skin & Hair. His clinical work centres on identifying the underlying systemic, nutritional, hormonal, or follicular drivers of hair thinning.",
        "Using digital trichoscopy and structured medical histories, he builds stepwise care plans ranging from topical and oral medical therapy to procedural scalp support and transplant candidacy assessments."
      ],
      focusAreas: ["Hair Fall Consultation", "Hair Restoration", "Scalp Consultation", "Hair Transplant Consultation", "Hair Health Assessment"]
    },
    {
      id: "dr-meera-kulkarni",
      name: "Dr. Meera Kulkarni",
      credentials: "MBBS, DNB (Dermatology), Laser & Dermatosurgery Training — Demo Credential",
      role: "Consultant Procedural & Laser Dermatologist",
      specialization: "Acne Scar Revision, Medical Lasers & Non-Surgical Skin Rejuvenation",
      experience: "9 Years Clinical Experience",
      timings: "Tue, Wed, Thu, Fri — 10:30 AM to 6:00 PM",
      portrait: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80",
      shortBio: "Dedicated to energy-based dermatological devices, multi-modal acne scar care, and conservative skin rejuvenation protocols.",
      fullBio: [
        "Dr. Meera Kulkarni oversees procedural dermatology and laser safety protocols at Crea Skin & Hair. She works closely with patients experiencing atrophic acne scarring, uneven texture, and photo-ageing.",
        "Every procedural recommendation follows a patch-tested, medically supervised protocol designed around skin tone safety and predictable recovery windows."
      ],
      focusAreas: ["Acne Scar Treatment", "Laser Treatment Consultation", "Skin Rejuvenation", "Chemical Peels"]
    }
  ],

  skinTreatments: [
    {
      slug: "acne-consultation",
      category: "Skin",
      title: "Acne Consultation",
      summary: "Structured medical evaluation of adolescent, adult, and hormonal acne to address active inflammation and reduce scarring risk.",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-deshmukh",
      overview: "Acne is a multifactorial inflammatory condition of the pilosebaceous unit. Our acne consultations evaluate lesion type, severity, hormonal influences, current skincare habits, and potential triggers before establishing a medical care plan.",
      process: [
        "Comprehensive dermatological examination and acne grading",
        "Review of medical history, medications, and lifestyle factors",
        "Prescription topical or systemic therapy where clinically indicated",
        "Scheduled follow-up reviews to monitor tolerance and response"
      ],
      treatmentInfo: "Care plans may combine prescription-strength retinoids, antimicrobial washes, barrier-supportive moisturisers, and—when appropriate—in-clinic medical peels. Timelines vary by individual skin response, typically reviewed over 8 to 12 weeks.",
      faqs: [
        { q: "Will I need blood tests for adult acne?", a: "Hormonal or metabolic screening is only suggested if clinical signs indicate an underlying endocrine factor." },
        { q: "Should I stop my current skincare before the visit?", a: "Bring a list or photos of your current products so your dermatologist can evaluate them accurately." }
      ]
    },
    {
      slug: "acne-scar-treatment",
      category: "Skin",
      title: "Acne Scar Treatment",
      summary: "Individualised procedural planning for rolling, boxcar, and ice-pick acne scars once active breakouts are controlled.",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-meera-kulkarni",
      overview: "Post-acne scarring varies in depth and morphology. Because no single device suits every scar pattern, we map each patient's scar architecture before recommending staged procedural care.",
      process: [
        "Active acne clearance check prior to scar procedures",
        "Tangential lighting and clinical scar-type mapping",
        "Discussion of staged options, expected downtime, and realistic improvement",
        "Post-procedure sun protection and barrier recovery guidance"
      ],
      treatmentInfo: "Depending on scar depth and skin phototype, options discussed may include subcision, microneedling radiofrequency, targeted chemical reconstruction, or fractional laser therapy. Gradual improvement occurs over multiple spaced sessions.",
      faqs: [
        { q: "Can acne scars be completely erased?", a: "Medical scar treatments aim to soften depth and improve overall texture; complete erasure is rarely realistic and outcomes vary per individual." },
        { q: "How much downtime should I expect?", a: "Downtime ranges from 24 hours of mild redness to 4–5 days depending on the modality selected." }
      ]
    },
    {
      slug: "pigmentation-consultation",
      category: "Skin",
      title: "Pigmentation Consultation",
      summary: "Diagnostic evaluation for melasma, post-inflammatory hyperpigmentation, sun spots, and uneven skin tone.",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-deshmukh",
      overview: "Pigmentary conditions require accurate depth assessment—epidermal versus dermal—because aggressive or mismatched treatments can worsen discolouration, particularly in melanin-rich skin.",
      process: [
        "Wood's lamp and dermoscopic pigment depth evaluation",
        "Assessment of UV exposure, heat triggers, and prior topical steroid use",
        "Stepwise depigmenting prescription regimen and photoprotection plan",
        "Optional supervised superficial peels if clinically suitable"
      ],
      treatmentInfo: "Management prioritises strict broad-spectrum sun protection alongside dermatologist-prescribed brightening agents. Maintenance is essential, especially for chronic conditions such as melasma.",
      faqs: [
        { q: "Why does melasma return after fading?", a: "Melasma is sensitive to UV light, visible light, and hormonal shifts, so ongoing sun protection and maintenance care are important." }
      ]
    },
    {
      slug: "skin-rejuvenation",
      category: "Skin",
      title: "Skin Rejuvenation",
      summary: "Conservative medical protocols designed to support skin clarity, hydration, and barrier resilience.",
      image: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-meera-kulkarni",
      overview: "Designed for patients experiencing dullness, uneven texture, or environmental fatigue, our rejuvenation consultations focus on medically grounded care rather than trend-driven facials.",
      process: [
        "Baseline skin hydration and sensitivity assessment",
        "Customised clinical protocol selection",
        "Gentle in-clinic medical exfoliation or light-based support",
        "Simplified home skincare maintenance plan"
      ],
      treatmentInfo: "Protocols are calibrated to your skin sensitivity and schedule, emphasising barrier integrity and minimal disruption to daily routines.",
      faqs: [
        { q: "Is this suitable for sensitive skin?", a: "Yes. Every protocol is adjusted after evaluating your barrier function and allergy history." }
      ]
    },
    {
      slug: "chemical-peels",
      category: "Skin",
      title: "Chemical Peels",
      summary: "Physician-supervised medical exfoliation using calibrated acids for acne, pigment, and texture refinement.",
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-deshmukh",
      overview: "Medical-grade chemical peels use controlled concentrations of alpha-hydroxy, beta-hydroxy, or combination acids to encourage orderly epidermal renewal under clinical supervision.",
      process: [
        "Pre-peel priming assessment (7–14 days prior where needed)",
        "Controlled in-clinic application and timed neutralisation",
        "Post-peel soothing barrier application",
        "Clear written aftercare and sunscreen instructions"
      ],
      treatmentInfo: "Formulations such as salicylic, glycolic, mandelic, or lactic peels are chosen strictly based on clinical indication and skin tone safety.",
      faqs: [
        { q: "Will my skin visibly peel?", a: "Many superficial medical peels cause minimal to mild flaking rather than heavy sheet peeling." }
      ]
    },
    {
      slug: "laser-treatment-consultation",
      category: "Skin",
      title: "Laser Treatment Consultation",
      summary: "Safety-first evaluation for laser hair reduction, pigment lasers, and fractional resurfacing.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-meera-kulkarni",
      overview: "Energy-based devices require careful parameter selection tailored to melanin content and clinical goals. Every laser pathway at Crea begins with a dermatologist-led suitability assessment.",
      process: [
        "Fitzpatrick skin phototype evaluation",
        "Review of photosensitising medications and recent sun exposure",
        "Test patch where clinically appropriate",
        "Session scheduling and post-laser cooling/aftercare guidance"
      ],
      treatmentInfo: "We use calibrated, medical-grade wavelengths suited for Indian and diverse skin types, prioritising safety margins over aggressive single-session settings.",
      faqs: [
        { q: "How many sessions are typically discussed?", a: "Session counts vary by indication—for example, laser hair reduction typically spans multiple cycles aligned with hair growth phases." }
      ]
    },
    {
      slug: "anti-ageing-consultation",
      category: "Skin",
      title: "Anti-Ageing Consultation",
      summary: "Thoughtful, restrained guidance on photo-ageing, fine lines, and long-term collagen support.",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-deshmukh",
      overview: "Our approach to ageing skin respects natural facial anatomy and expression. Consultations explore preventive skincare, prescription retinoids, and conservative in-clinic options.",
      process: [
        "Detailed assessment of sun damage, elasticity, and facial dynamics",
        "Evidence-based topical longevity plan",
        "Transparent discussion of non-surgical procedural options",
        "Long-term preventive follow-up schedule"
      ],
      treatmentInfo: "We focus on subtle, natural-looking skin health rather than over-corrected or artificial aesthetic trends.",
      faqs: [
        { q: "Do I have to undergo injectable procedures?", a: "Not at all. Many patients begin solely with medical-grade topical care and sun protection." }
      ]
    },
    {
      slug: "general-dermatology",
      category: "Skin",
      title: "General Dermatology",
      summary: "Clinical diagnosis and medical management of eczema, psoriasis, rosacea, urticaria, and skin infections.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-deshmukh",
      overview: "General dermatology forms the medical core of our practice. We evaluate acute and chronic skin, nail, and mucosal conditions across all age groups.",
      process: [
        "Thorough clinical history and physical skin examination",
        "Dermoscopic evaluation of moles or suspicious lesions",
        "Targeted diagnostic investigations when necessary",
        "Evidence-based medical treatment and flare-prevention counselling"
      ],
      treatmentInfo: "Covers atopic dermatitis, contact allergies, fungal and bacterial skin conditions, vitiligo, nail disorders, and routine mole checks.",
      faqs: [
        { q: "Do you consult paediatric dermatology cases?", a: "Yes, we provide clinical dermatology consultations for children, adolescents, and adults." }
      ]
    }
  ],

  hairTreatments: [
    {
      slug: "hair-fall-consultation",
      category: "Hair",
      title: "Hair Fall Consultation",
      summary: "Medical root-cause investigation for acute shedding (telogen effluvium) and patterned hair thinning.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-kabir-malhotra",
      overview: "Excessive hair shedding can stem from nutritional deficiencies, post-illness stress, thyroid or hormonal shifts, or androgenetic alopecia. Accurate diagnosis prevents wasted time on unproven remedies.",
      process: [
        "Digital trichoscopy to evaluate hair shaft diameter and follicular density",
        "Detailed dietary, stress, medical, and family history review",
        "Targeted blood panel recommendations if clinically indicated",
        "Structured medical therapy and 3-month progress review"
      ],
      treatmentInfo: "Management focuses on stabilising shedding and supporting follicular health through evidence-based medical formulations and lifestyle adjustments.",
      faqs: [
        { q: "How soon do hair fall treatments show change?", a: "Because hair cycles move slowly, clinical reassessment is typically planned at 12 to 16 weeks." }
      ]
    },
    {
      slug: "hair-restoration",
      category: "Hair",
      title: "Hair Restoration",
      summary: "Non-surgical medical and procedural pathways to support hair density in eligible patients.",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-kabir-malhotra",
      overview: "For patients experiencing progressive thinning with viable follicles, structured restoration protocols combine medical therapy with in-clinic follicular support procedures.",
      process: [
        "Baseline clinical photography and density measurement",
        "Assessment of follicular viability via trichoscopy",
        "Discussion of medical + procedural combination options",
        "Objective photographic tracking across follow-up visits"
      ],
      treatmentInfo: "Suitability depends on the stage of hair thinning and scalp health. All options are discussed with transparent expectations and maintenance requirements.",
      faqs: [
        { q: "Is maintenance needed after hair restoration?", a: "Patterned hair loss is an ongoing biological process, so long-term medical maintenance is usually discussed." }
      ]
    },
    {
      slug: "scalp-consultation",
      category: "Hair",
      title: "Scalp Consultation",
      summary: "Clinical care for stubborn dandruff, seborrhoeic dermatitis, scalp psoriasis, itching, and folliculitis.",
      image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-kabir-malhotra",
      overview: "A healthy scalp environment is foundational to comfortable skin and resilient hair. We diagnose inflammatory, fungal, and sensitivity-related scalp conditions with precision.",
      process: [
        "Magnified scalp examination for scaling, erythema, and follicular plugging",
        "Differentiation between seborrhoeic dermatitis, psoriasis, and contact allergy",
        "Targeted medicated cleansers and soothing scalp lotions",
        "Guidance on hair-wash frequency and product selection"
      ],
      treatmentInfo: "Aims to calm inflammation, reduce flaking, and establish a sustainable, non-irritating scalp hygiene routine.",
      faqs: [
        { q: "Can oiling worsen dandruff?", a: "In conditions like seborrhoeic dermatitis, heavy scalp oiling can sometimes feed yeast overgrowth and increase flaking." }
      ]
    },
    {
      slug: "hair-transplant-consultation",
      category: "Hair",
      title: "Hair Transplant Consultation",
      summary: "Unbiased medical candidacy evaluation, donor area assessment, and realistic surgical planning.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-kabir-malhotra",
      overview: "Not every individual with hair thinning is an immediate candidate for hair transplantation. Our surgical consultation provides honest medical guidance on timing, donor reserves, and hairline design.",
      process: [
        "Donor zone density and scalp laxity evaluation",
        "Norwood/Ludwig staging and future hair-loss projection",
        "Review of medical stabilisation prior to any surgical step",
        "Detailed explanation of recovery timeline and realistic coverage"
      ],
      treatmentInfo: "We prioritise ethical, age-appropriate hairline planning and ensure patients understand both medical and surgical aspects before making a decision.",
      faqs: [
        { q: "Do I still need medical care after a transplant?", a: "Transplanted hair is generally durable, while native surrounding hair may still benefit from ongoing medical stabilisation." }
      ]
    },
    {
      slug: "hair-health-assessment",
      category: "Hair",
      title: "Hair Health Assessment",
      summary: "Preventive trichoscopy and hair shaft evaluation for breakage, dryness, and chemical or heat stress.",
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-kabir-malhotra",
      overview: "Ideal for individuals noticing progressive fragility, split ends, or changes in hair texture after colouring, smoothing treatments, or postpartum shifts.",
      process: [
        "Microscopic hair shaft and cuticle inspection",
        "Evaluation of mechanical, thermal, and chemical hair stressors",
        "Nutritional and lifestyle review",
        "Practical, minimalist hair care blueprint"
      ],
      treatmentInfo: "Focuses on preserving shaft integrity and preventing avoidable traction or heat-related damage.",
      faqs: [
        { q: "Is this useful even if I don't have severe hair loss?", a: "Yes, baseline trichoscopy helps establish your normal density and catch early thinning promptly." }
      ]
    }
  ],

  technology: [
    {
      title: "Digital Dermoscopy & Trichoscopy",
      category: "Diagnostic Imaging",
      description: "High-magnification polarised imaging used to inspect pigment depth, suspicious skin lesions, and follicular density without invasive sampling."
    },
    {
      title: "Multi-Wavelength Medical Laser Platform",
      category: "Energy-Based Care",
      description: "Calibrated wavelengths with integrated epidermal cooling designed to support safe treatment parameters across diverse melanin profiles."
    },
    {
      title: "Fractional Microneedling RF",
      category: "Scar & Texture Support",
      description: "Controlled dermal energy delivery utilised in staged acne scar protocols while preserving the upper skin surface."
    },
    {
      title: "Hospital-Grade Sterilisation Suite",
      category: "Clinical Safety",
      description: "Autoclave sterilisation, single-use consumables, and documented infection-control protocols in every procedural room."
    }
  ],

  consultationSteps: [
    {
      step: "01",
      title: "Unhurried Clinical History",
      description: "We begin by listening—reviewing your symptoms, past treatments, medications, lifestyle, and goals without rushing."
    },
    {
      step: "02",
      title: "Diagnostic Examination",
      description: "Your dermatologist examines the skin or scalp using clinical lighting and digital dermoscopy or trichoscopy where appropriate."
    },
    {
      step: "03",
      title: "Clear Medical Plan",
      description: "You receive a structured, written explanation of your diagnosis, prescription care, and optional procedures—with realistic timelines."
    },
    {
      step: "04",
      title: "Guided Follow-Up",
      description: "Dermatology is a process. Scheduled reviews allow us to track objective progress and gently adjust your routine as your skin responds."
    }
  ],

  gallery: [
    {
      id: 1,
      category: "Clinic Interiors",
      title: "Reception & Patient Lounge",
      desc: "Calm, daylight-filled waiting area designed for privacy and comfort. (Illustrative clinic imagery)",
      img: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      category: "Diagnostics",
      title: "Consultation & Dermoscopy Suite",
      desc: "Dedicated medical consultation room equipped for detailed skin and scalp assessment. (Illustrative imagery)",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      category: "Skin Care",
      title: "Clinical Dermatology Room",
      desc: "Sterile procedural environment for supervised chemical peels and skin care. (Consent-based illustrative demonstration)",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      category: "Hair & Scalp",
      title: "Trichology Evaluation Space",
      desc: "Structured scalp and hair density evaluation setup. (Consent-based illustrative demonstration)",
      img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 5,
      category: "Diagnostics",
      title: "Procedural Safety & Lasers",
      desc: "Calibrated clinical instruments maintained under hospital-grade hygiene standards. (Illustrative imagery)",
      img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 6,
      category: "Skin Care",
      title: "Post-Procedure Recovery Care",
      desc: "Quiet recovery corner with barrier-supportive post-treatment guidance. (Consent-based illustrative demonstration)",
      img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  testimonials: [
    {
      quote: "Dr. Deshmukh took nearly twenty-five minutes just to understand my history with adult acne before suggesting a very simple three-step prescription. For the first time, I didn't feel pressured to buy expensive products.",
      author: "R. Nair",
      service: "Acne Consultation — Demo Patient Review"
    },
    {
      quote: "The clinic feels calm and genuinely medical. Dr. Malhotra explained my scalp trichoscopy images clearly and was honest about how long hair regrowth takes to evaluate.",
      author: "S. Kulkarni",
      service: "Hair Fall Consultation — Demo Patient Review"
    },
    {
      quote: "I appreciated how transparent Dr. Kulkarni was about acne scar expectations and downtime. Every follow-up felt organised, respectful, and unhurried.",
      author: "A. Mehta",
      service: "Acne Scar Treatment — Demo Patient Review"
    },
    {
      quote: "Clean, quiet, and deeply professional. My melasma routine is finally manageable because the focus was on sun protection and patience rather than quick fixes.",
      author: "P. Sharma",
      service: "Pigmentation Consultation — Demo Patient Review"
    }
  ],

  articles: [
    {
      slug: "understanding-skin-barrier-health",
      category: "Skin Science",
      readTime: "4 min read",
      date: "November 2026",
      author: "Dr. Ananya Deshmukh",
      title: "Why Restoring Your Skin Barrier Often Comes Before Active Treatments",
      excerpt: "Over-exfoliation and multi-step routines are among the most common triggers of redness and breakouts we see in clinic.",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
      content: [
        "The stratum corneum—the outermost layer of your skin—acts as a selective shield that retains hydration and keeps environmental irritants out. When compromised by harsh cleansers, frequent scrubs, or layered acids, skin often reacts with stinging, flaking, and paradoxical oiliness.",
        "In clinical dermatology, simplifying a routine to a gentle cleanser, ceramide-rich moisturiser, and broad-spectrum sunscreen frequently improves skin comfort before prescription actives are even introduced.",
        "If your skin feels tight after washing or burns when applying plain moisturiser, pausing exfoliants and seeking a dermatological evaluation can save months of irritation."
      ]
    },
    {
      slug: "telogen-effluvium-vs-pattern-hair-loss",
      category: "Hair & Scalp",
      readTime: "5 min read",
      date: "October 2026",
      author: "Dr. Kabir Malhotra",
      title: "Acute Hair Shedding vs. Patterned Thinning: How Dermatologists Tell the Difference",
      excerpt: "Not all hair fall behaves the same way. Understanding the hair growth cycle explains why diagnosis matters before starting therapy.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      content: [
        "Patients often arrive worried after noticing sudden hair shedding on their pillow or in the shower. In many cases, this reflects telogen effluvium—a temporary shift triggered 2 to 3 months after fever, nutritional depletion, surgery, or major stress.",
        "By contrast, androgenetic (patterned) hair thinning develops gradually, with progressive miniaturisation of individual hair shafts along the part line or temples.",
        "A trichoscopic examination allows your dermatologist to measure shaft diameter variation and distinguish between temporary shedding and chronic thinning—or identify when both coexist."
      ]
    },
    {
      slug: "sunscreen-and-pigmentation-in-indian-skin",
      category: "Pigmentation",
      readTime: "4 min read",
      date: "September 2026",
      author: "Dr. Meera Kulkarni",
      title: "Visible Light, UV Exposure, and Managing Melasma in Year-Round Sunlight",
      excerpt: "Why consistent photoprotection remains the cornerstone of every clinical pigmentation plan.",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
      content: [
        "Even the most carefully prescribed depigmenting regimen struggles without consistent daily sun protection. In melanin-rich skin, both UVA rays and high-energy visible light can stimulate pigment-producing cells.",
        "Using an adequate quantity of broad-spectrum SPF 30 or higher—and considering iron-oxide tinted formulations for melasma—helps protect clinical gains achieved in the clinic.",
        "Reapplication during outdoor exposure, alongside physical shade such as hats, remains one of the simplest evidence-based habits for even skin tone."
      ]
    }
  ],

  faqs: [
    {
      q: "Do I need a referral to book a consultation at Crea Skin & Hair?",
      a: "No referral is required. You may directly book a skin or hair consultation online, by phone, or via our clinic WhatsApp desk."
    },
    {
      q: "Will a procedure be performed on my very first visit?",
      a: "Not necessarily. Your first appointment focuses on medical diagnosis and discussion. Procedures are only recommended when clinically appropriate and after reviewing safety, preparation, and costs."
    },
    {
      q: "How long does a typical consultation take?",
      a: "Initial consultations generally last 20 to 30 minutes to allow for history taking, examination, dermoscopy or trichoscopy if needed, and answering your questions."
    },
    {
      q: "Are treatment results guaranteed?",
      a: "In ethical medical practice, outcomes cannot be guaranteed because skin and hair biology varies between individuals. Your dermatologist will share realistic expectations and evidence-based timelines."
    },
    {
      q: "What should I bring to my appointment?",
      a: "Please bring a list or photos of your current skincare or haircare products, any recent blood test reports (within 6 months), and details of ongoing medications."
    },
    {
      q: "Do you sell skincare products online?",
      a: "No. Crea Skin & Hair is a medical dermatology clinic, not an online beauty store. Prescriptions are provided strictly following clinical evaluation."
    }
  ]
};