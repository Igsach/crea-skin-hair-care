/* ==========================================================================
   CREA SKIN & HAIR — MULTI-PAGE ROUTER, BOOKING SYSTEM & INTERACTIVITY
   ========================================================================== */

(function () {
  const app = document.getElementById("app");
  const mainNav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  const allTreatments = [...CLINIC_DATA.skinTreatments, ...CLINIC_DATA.hairTreatments];

  const getDoctorById = (id) => CLINIC_DATA.doctors.find((d) => d.id === id) || CLINIC_DATA.doctors[0];
  const getTreatmentBySlug = (slug) => allTreatments.find((t) => t.slug === slug);
  const getArticleBySlug = (slug) => CLINIC_DATA.articles.find((a) => a.slug === slug);

  /* ---------------- Mobile Menu ---------------- */
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  function closeMobileMenu() {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  /* ---------------- Reusable Components ---------------- */
  function renderTreatmentCard(t) {
    return `
      <article class="card">
        <div class="card-img">
          <img src="${t.image}" alt="${t.title}" loading="lazy" />
        </div>
        <span class="card-tag">${t.category} Dermatology</span>
        <h3>${t.title}</h3>
        <p>${t.summary}</p>
        <div class="card-footer">
          <a href="#/treatment/${t.slug}" class="link-arrow">View Clinical Details &rarr;</a>
        </div>
      </article>
    `;
  }

  function renderDoctorCard(doc) {
    return `
      <article class="card">
        <div class="card-img doctor-img">
          <img src="${doc.portrait}" alt="${doc.name}" loading="lazy" />
        </div>
        <span class="credential-badge">${doc.credentials}</span>
        <h3>${doc.name}</h3>
        <p style="color:var(--sage-dark);font-weight:500;margin-bottom:8px;">${doc.role}</p>
        <p>${doc.shortBio}</p>
        <div class="card-footer" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <a href="#/doctor/${doc.id}" class="link-arrow">Full Profile &rarr;</a>
          <a href="#/booking?doctor=${doc.id}" class="btn btn-outline btn-sm">Consult</a>
        </div>
      </article>
    `;
  }

  function renderFaqItems(items) {
    return `
      <div class="faq-list">
        ${items
          .map(
            (item, idx) => `
          <div class="faq-item ${idx === 0 ? "open" : ""}">
            <button class="faq-question" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${item.q}</span>
              <span class="faq-icon">+</span>
            </button>
            <div class="faq-answer"><p>${item.a}</p></div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderCtaBand(title = "Begin with a Thoughtful Clinical Consultation", subtitle = "Schedule an in-person dermatology or hair assessment with our specialist physicians.") {
    return `
      <section class="cta-band">
        <div class="container">
          <span class="eyebrow">Appointments</span>
          <h2>${title}</h2>
          <p>${subtitle}</p>
          <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;">
            <a href="#/booking" class="btn btn-champagne">Book a Consultation</a>
            <a href="#/contact" class="btn btn-outline" style="color:var(--white);border-color:rgba(255,255,255,0.4);">Contact Clinic Desk</a>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------------- Page Views (15 Pages) ---------------- */

  // 1. HOME
  function renderHome() {
    return `
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-text">
            <span class="eyebrow">Medical Dermatology &amp; Hair Care</span>
            <h1>Expert Skin &amp; Hair Care. Thoughtful Medical Attention.</h1>
            <p class="hero-lead">
              Crea Skin &amp; Hair is a specialist dermatology clinic dedicated to accurate clinical diagnosis, evidence-based medical care, and restrained procedural dermatology.
            </p>
            <div class="hero-actions">
              <a href="#/booking" class="btn btn-primary">Book a Consultation</a>
              <a href="#/skin-treatments" class="btn btn-outline">Explore Treatments</a>
            </div>
            <div class="hero-meta">
              <div><strong>Physician-Led</strong><span>Every consultation by MD dermatologists</span></div>
              <div><strong>Diagnostic First</strong><span>Digital dermoscopy &amp; trichoscopy</span></div>
              <div><strong>Ethical Care</strong><span>Evidence-based plans, no exaggerated claims</span></div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-img-wrap">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80" alt="Crea Skin and Hair Specialist Clinic" />
            </div>
            <div class="hero-caption-card">
              <strong>Calm, Clinical Precision</strong>
              <span>Private consultation suites designed for unhurried skin and scalp evaluation.</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Clinic Introduction -->
      <section class="section bg-white">
        <div class="container split-grid">
          <div class="split-img">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80" alt="Crea Dermatology Consultation Room" loading="lazy" />
          </div>
          <div>
            <span class="eyebrow">About Crea Skin &amp; Hair</span>
            <h2>A Medical Practice Built on Clarity, Not Trends</h2>
            <p style="margin-top:16px;">
              Skin and hair concerns deserve the same diagnostic rigour as any other branch of medicine. At Crea Skin &amp; Hair, we replace rushed beauty-counter advice with structured dermatological assessment.
            </p>
            <p>
              Whether you are visiting for persistent acne, melasma, chronic scalp inflammation, or patterned hair thinning, our clinicians focus on identifying root causes and guiding you through realistic, sustainable care.
            </p>
            <div style="margin-top:24px;">
              <a href="#/about" class="link-arrow">Read Our Clinical Philosophy &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Skin Care Services -->
      <section class="section bg-ivory">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Skin Dermatology</span>
            <h2>Clinical Skin Services</h2>
            <p>Individualised medical and procedural dermatology tailored for diverse skin phototypes.</p>
          </div>
          <div class="grid-4">
            ${CLINIC_DATA.skinTreatments.slice(0, 4).map(renderTreatmentCard).join("")}
          </div>
          <div style="margin-top:36px;">
            <a href="#/skin-treatments" class="btn btn-outline">View All 8 Skin Treatments</a>
          </div>
        </div>
      </section>

      <!-- Hair Care Services -->
      <section class="section bg-white">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Hair &amp; Scalp Division</span>
            <h2>Medical Hair Care Services</h2>
            <p>Diagnostic trichology and evidence-based restoration pathways led by specialist dermatologists.</p>
          </div>
          <div class="grid-3">
            ${CLINIC_DATA.hairTreatments.slice(0, 3).map(renderTreatmentCard).join("")}
          </div>
          <div style="margin-top:36px;">
            <a href="#/hair-treatments" class="btn btn-outline">View All 5 Hair Treatments</a>
          </div>
        </div>
      </section>

      <!-- Featured Dermatologists -->
      <section class="section bg-ivory">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Medical Team</span>
            <h2>Our Specialist Dermatologists</h2>
            <p>Experienced clinicians committed to ethical, transparent skin and hair medicine.</p>
          </div>
          <div class="grid-3">
            ${CLINIC_DATA.doctors.map(renderDoctorCard).join("")}
          </div>
        </div>
      </section>

      <!-- Clinic Technology -->
      <section class="section bg-white">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Technology &amp; Safety</span>
            <h2>Diagnostic &amp; Clinical Infrastructure</h2>
            <p>Medical-grade instruments selected for diagnostic accuracy and skin-tone safety.</p>
          </div>
          <div class="grid-4">
            ${CLINIC_DATA.technology
              .map(
                (tech) => `
              <div class="card card-ivory">
                <span class="card-tag">${tech.category}</span>
                <h3>${tech.title}</h3>
                <p>${tech.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
          <div style="margin-top:32px;">
            <a href="#/technology" class="link-arrow">Explore Clinic Facilities &rarr;</a>
          </div>
        </div>
      </section>

      <!-- Consultation Journey -->
      <section class="section bg-ivory">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow">Patient Journey</span>
            <h2>What to Expect at Your Consultation</h2>
            <p>A calm, four-step clinical process designed around listening and diagnostic precision.</p>
          </div>
          <div class="grid-4">
            ${CLINIC_DATA.consultationSteps
              .map(
                (s) => `
              <div class="step-card">
                <div class="step-num">${s.step}</div>
                <h3>${s.title}</h3>
                <p style="margin-top:8px;font-size:0.92rem;color:var(--text-muted);">${s.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Treatment Gallery Preview -->
      <section class="section bg-white">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Clinic Environment</span>
            <h2>Gallery &amp; Visual Experience</h2>
            <p>Inside our consultation rooms, diagnostic suites, and consent-based illustrative care environments.</p>
          </div>
          <div class="gallery-grid">
            ${CLINIC_DATA.gallery
              .slice(0, 3)
              .map(
                (item, idx) => `
              <div class="gallery-item" data-lightbox-index="${idx}">
                <div class="gallery-thumb"><img src="${item.img}" alt="${item.title}" loading="lazy" /></div>
                <div class="gallery-meta">
                  <h4>${item.title}</h4>
                  <span>${item.category}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <div style="margin-top:32px;">
            <a href="#/gallery" class="btn btn-outline">Open Full Gallery</a>
          </div>
        </div>
      </section>

      <!-- Patient Testimonials -->
      <section class="section bg-ivory">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Patient Perspectives</span>
            <h2>Words From Our Patients</h2>
            <p>Illustrative demonstration testimonials reflecting our focus on calm, transparent medical care.</p>
          </div>
          <div class="grid-2">
            ${CLINIC_DATA.testimonials
              .slice(0, 2)
              .map(
                (t) => `
              <div class="card">
                <div class="quote-mark">&ldquo;</div>
                <p style="color:var(--charcoal);font-size:0.98rem;">${t.quote}</p>
                <div class="testimonial-author">
                  <strong>${t.author}</strong>
                  <span>${t.service}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <div style="margin-top:28px;">
            <a href="#/testimonials" class="link-arrow">Read More Patient Experiences &rarr;</a>
          </div>
        </div>
      </section>

      <!-- Educational Articles -->
      <section class="section bg-white">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Patient Education</span>
            <h2>Dermatology Journal &amp; Guides</h2>
            <p>Physician-authored articles to help you make informed decisions about skin and hair health.</p>
          </div>
          <div class="grid-3">
            ${CLINIC_DATA.articles
              .map(
                (a) => `
              <article class="card">
                <div class="card-img"><img src="${a.image}" alt="${a.title}" loading="lazy" /></div>
                <span class="card-tag">${a.category} &bull; ${a.readTime}</span>
                <h3>${a.title}</h3>
                <p>${a.excerpt}</p>
                <div class="card-footer">
                  <a href="#/blog/${a.slug}" class="link-arrow">Read Article &rarr;</a>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- FAQs Preview -->
      <section class="section bg-ivory">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          ${renderFaqItems(CLINIC_DATA.faqs.slice(0, 4))}
          <div style="margin-top:28px;">
            <a href="#/faq" class="link-arrow">View All FAQs &rarr;</a>
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 2. ABOUT THE CLINIC
  function renderAbout() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>About the Clinic</span></div>
          <h1>About Crea Skin &amp; Hair</h1>
          <p>Founded as a calm, specialist dermatology practice where medical diagnosis guides every conversation.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container split-grid">
          <div>
            <span class="eyebrow">Clinical Philosophy</span>
            <h2>Evidence-Based Dermatology Without Pressure</h2>
            <p style="margin-top:16px;">
              Modern skin and hair care is often crowded with conflicting advice and exaggerated promises. Crea Skin &amp; Hair was created as an antidote: a quiet, physician-led clinic grounded in peer-reviewed dermatology.
            </p>
            <p>
              We do not operate as a retail beauty store or promise overnight transformations. Instead, our specialists spend time understanding your medical history, examining skin and scalp health with diagnostic tools, and outlining clear, realistic plans.
            </p>
            <ul class="check-list" style="margin-top:20px;">
              <li>Direct consultations with qualified dermatologists (demo credentials labelled)</li>
              <li>Transparent discussion of expected timelines, maintenance, and risks</li>
              <li>Hospital-grade hygiene and conservative procedural protocols</li>
              <li>Respectful privacy in quiet, appointment-only suites</li>
            </ul>
          </div>
          <div class="split-img">
            <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80" alt="Crea Clinic Interior" />
          </div>
        </div>
      </section>

      <section class="section bg-white">
        <div class="container">
          <div class="grid-3">
            <div class="card card-ivory">
              <span class="card-tag">01 / Diagnosis</span>
              <h3>Root-Cause Focus</h3>
              <p>Every skin or hair concern is evaluated for underlying inflammatory, hormonal, environmental, or lifestyle triggers.</p>
            </div>
            <div class="card card-ivory">
              <span class="card-tag">02 / Restraint</span>
              <h3>Conservative Care</h3>
              <p>We recommend the least invasive, clinically appropriate option first—protecting your long-term skin barrier.</p>
            </div>
            <div class="card card-ivory">
              <span class="card-tag">03 / Continuity</span>
              <h3>Long-Term Partnership</h3>
              <p>Skin and hair health evolve with age and seasons. Our follow-ups adapt your care steadily and safely.</p>
            </div>
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 3. DERMATOLOGISTS DIRECTORY
  function renderDermatologists() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Dermatologists</span></div>
          <h1>Our Dermatologists</h1>
          <p>Meet the specialist clinicians guiding medical skin care, procedural dermatology, and trichology at Crea Skin &amp; Hair.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-3">
            ${CLINIC_DATA.doctors.map(renderDoctorCard).join("")}
          </div>
          <div class="disclaimer-box" style="margin-top:36px;">
            <strong>Credential Notice:</strong> Crea Skin &amp; Hair is a fictional specialist clinic demonstration. All clinician profiles and medical qualifications shown above are clearly labelled demo credentials created for presentation purposes.
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 4. INDIVIDUAL DOCTOR PROFILE
  function renderDoctorProfile(id) {
    const doc = getDoctorById(id);
    const docTreatments = allTreatments.filter((t) => t.specialistId === doc.id);

    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <a href="#/dermatologists">Dermatologists</a> / <span>${doc.name}</span></div>
          <h1>${doc.name}</h1>
          <p>${doc.role}</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container detail-layout">
          <div>
            <div class="detail-block">
              <span class="credential-badge">${doc.credentials}</span>
              <h2>Clinical Biography</h2>
              ${doc.fullBio.map((p) => `<p>${p}</p>`).join("")}
            </div>

            <div class="detail-block">
              <h2>Clinical Focus Areas</h2>
              <ul class="check-list">
                ${doc.focusAreas.map((area) => `<li>${area}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-block">
              <h2>Associated Consultations</h2>
              <div class="grid-2" style="margin-top:16px;">
                ${docTreatments
                  .map(
                    (t) => `
                  <div class="card card-ivory" style="padding:20px;">
                    <span class="card-tag">${t.category}</span>
                    <h4 style="margin-bottom:8px;">${t.title}</h4>
                    <a href="#/treatment/${t.slug}" class="link-arrow">View Service &rarr;</a>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <aside class="sticky-sidebar">
            <div class="card">
              <div class="card-img doctor-img">
                <img src="${doc.portrait}" alt="${doc.name}" />
              </div>
              <h3>${doc.name}</h3>
              <p style="font-size:0.86rem;color:var(--sage-dark);margin-bottom:12px;">${doc.experience}</p>
              <p style="font-size:0.86rem;"><strong>Specialization:</strong> ${doc.specialization}</p>
              <p style="font-size:0.86rem;"><strong>Consultation Timings:</strong><br/>${doc.timings}</p>
              <a href="#/booking?doctor=${doc.id}" class="btn btn-primary" style="width:100%;margin-top:12px;">Book with ${doc.name.split(" ")[0]} ${doc.name.split(" ")[1]}</a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  // 5. SKIN TREATMENTS
  function renderSkinTreatments() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Skin Treatments</span></div>
          <h1>Skin Treatments &amp; Consultations</h1>
          <p>Medical and procedural dermatology focused on diagnostic accuracy, barrier health, and safe protocols for diverse skin tones.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-3">
            ${CLINIC_DATA.skinTreatments.map(renderTreatmentCard).join("")}
          </div>
          <div class="disclaimer-box" style="margin-top:36px;">
            All dermatological treatments are recommended strictly following an in-person clinical evaluation. Individual outcomes vary depending on medical diagnosis, skin biology, and adherence to aftercare.
          </div>
        </div>
      </section>

      ${renderCtaBand("Unsure Which Skin Consultation You Need?", "Book a general dermatology evaluation and our specialist will guide your care plan.")}
    `;
  }

  // 6. HAIR TREATMENTS
  function renderHairTreatments() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Hair Treatments</span></div>
          <h1>Hair &amp; Scalp Treatments</h1>
          <p>Specialist trichology consultations addressing hair fall, scalp conditions, density restoration, and transplant candidacy.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-3">
            ${CLINIC_DATA.hairTreatments.map(renderTreatmentCard).join("")}
          </div>
          <div class="disclaimer-box" style="margin-top:36px;">
            Hair and scalp care requires accurate diagnosis via trichoscopy and medical history review. We do not guarantee uniform regrowth outcomes, as response varies by follicular viability and underlying cause.
          </div>
        </div>
      </section>

      ${renderCtaBand("Start with a Diagnostic Scalp & Hair Evaluation", "Meet our trichology specialist to understand the root cause of hair thinning or scalp discomfort.")}
    `;
  }

  // 7. INDIVIDUAL TREATMENT PAGE
  function renderTreatmentDetail(slug) {
    const t = getTreatmentBySlug(slug);
    if (!t) return renderNotFound();
    const doc = getDoctorById(t.specialistId);
    const parentRoute = t.category === "Skin" ? "#/skin-treatments" : "#/hair-treatments";
    const parentLabel = t.category === "Skin" ? "Skin Treatments" : "Hair Treatments";

    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a> / <a href="${parentRoute}">${parentLabel}</a> / <span>${t.title}</span>
          </div>
          <span class="eyebrow">${t.category} Dermatology</span>
          <h1>${t.title}</h1>
          <p>${t.summary}</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container detail-layout">
          <div>
            <div class="detail-block" style="padding:0;overflow:hidden;">
              <img src="${t.image}" alt="${t.title}" style="width:100%;max-height:380px;object-fit:cover;" />
            </div>

            <div class="detail-block">
              <h2>Clinical Overview</h2>
              <p>${t.overview}</p>
            </div>

            <div class="detail-block">
              <h2>Consultation Process</h2>
              <ul class="check-list">
                ${t.process.map((step) => `<li>${step}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-block">
              <h2>Treatment Information</h2>
              <p>${t.treatmentInfo}</p>
              <div class="disclaimer-box">
                <strong>Clinical Transparency:</strong> Recommendations are personalised following medical examination. Results vary between individuals and no procedure or medication can guarantee identical outcomes.
              </div>
            </div>

            <div class="detail-block">
              <h2>Common Questions</h2>
              ${renderFaqItems(t.faqs)}
            </div>
          </div>

          <aside class="sticky-sidebar">
            <div class="card" style="margin-bottom:24px;">
              <span class="card-tag">Available Specialist</span>
              <div style="display:flex;gap:14px;align-items:center;margin:10px 0 14px;">
                <img src="${doc.portrait}" alt="${doc.name}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;" />
                <div>
                  <h4 style="margin-bottom:2px;">${doc.name}</h4>
                  <span style="font-size:0.8rem;color:var(--text-muted);">${doc.role}</span>
                </div>
              </div>
              <p style="font-size:0.84rem;margin-bottom:14px;">${doc.timings}</p>
              <a href="#/doctor/${doc.id}" class="link-arrow">View Doctor Profile &rarr;</a>
            </div>

            <div class="card bg-charcoal" style="border-color:var(--charcoal);">
              <span class="eyebrow">Appointment</span>
              <h3>Schedule ${t.title}</h3>
              <p style="color:#D2CEC4;font-size:0.9rem;margin-top:8px;">
                Book an unhurried clinical evaluation with our specialist team.
              </p>
              <a href="#/booking?type=${t.category}&treatment=${encodeURIComponent(t.title)}&doctor=${doc.id}" class="btn btn-champagne" style="width:100%;margin-top:10px;">
                Book This Consultation
              </a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  // 8. CONSULTATION PROCESS
  function renderConsultationProcess() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Consultation Process</span></div>
          <h1>Our Consultation Process</h1>
          <p>How we structure every appointment to ensure diagnostic clarity, patient comfort, and realistic planning.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-2">
            ${CLINIC_DATA.consultationSteps
              .map(
                (s) => `
              <div class="step-card">
                <div class="step-num">${s.step}</div>
                <h3>${s.title}</h3>
                <p style="margin-top:10px;color:var(--text-muted);">${s.description}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="detail-block" style="margin-top:36px;">
            <h2>Preparing for Your First Visit</h2>
            <ul class="check-list">
              <li>Arrive with clean skin (or minimal makeup) if visiting for a facial skin evaluation.</li>
              <li>Avoid washing your hair right before a scalp dandruff evaluation so clinical signs remain visible.</li>
              <li>Carry photos or names of skincare, haircare, and prescription medicines used over the last 3 months.</li>
              <li>Bring recent blood test reports if you have them; we only advise additional labs when medically relevant.</li>
            </ul>
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 9. TECHNOLOGY & FACILITIES
  function renderTechnology() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Technology &amp; Facilities</span></div>
          <h1>Technology &amp; Clinical Facilities</h1>
          <p>Calibrated diagnostic tools and sterile treatment rooms designed for safe, evidence-based dermatology.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-2">
            ${CLINIC_DATA.technology
              .map(
                (t) => `
              <div class="card">
                <span class="card-tag">${t.category}</span>
                <h3>${t.title}</h3>
                <p>${t.description}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="split-grid" style="margin-top:56px;">
            <div class="split-img">
              <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1000&q=80" alt="Clinical Safety Standards" />
            </div>
            <div>
              <span class="eyebrow">Safety Protocols</span>
              <h2>Hygiene &amp; Skin-Tone Safety First</h2>
              <p style="margin-top:14px;">
                Every energy-based device and diagnostic instrument at Crea Skin &amp; Hair undergoes routine calibration and is operated under dermatologist supervision.
              </p>
              <p>
                Our procedural suites follow strict sterilisation logs, single-use consumable standards, and pre-procedure patch testing where indicated.
              </p>
            </div>
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 10. GALLERY
  function renderGallery() {
    const categories = ["All", "Clinic Interiors", "Skin Care", "Hair & Scalp", "Diagnostics"];
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Gallery</span></div>
          <h1>Clinic &amp; Treatment Gallery</h1>
          <p>Explore our consultation rooms, clinical spaces, and consent-based illustrative demonstration imagery.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="filter-tabs" id="galleryFilters">
            ${categories
              .map(
                (cat, i) => `
              <button type="button" class="filter-btn ${i === 0 ? "active" : ""}" data-category="${cat}">${cat}</button>
            `
              )
              .join("")}
          </div>

          <div class="gallery-grid" id="galleryGrid">
            ${CLINIC_DATA.gallery
              .map(
                (item, idx) => `
              <div class="gallery-item" data-category="${item.category}" data-lightbox-index="${idx}">
                <div class="gallery-thumb">
                  <img src="${item.img}" alt="${item.title}" loading="lazy" />
                </div>
                <div class="gallery-meta">
                  <h4>${item.title}</h4>
                  <span>${item.category} &bull; Click to enlarge</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="disclaimer-box" style="margin-top:36px;">
            <strong>Visual Note:</strong> Images displayed are consent-based illustrative demonstration photography representing clinic ambience and care settings, not guaranteed patient before-and-after outcomes.
          </div>
        </div>
      </section>
    `;
  }

  // 11. PATIENT TESTIMONIALS
  function renderTestimonials() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Patient Testimonials</span></div>
          <h1>Patient Testimonials</h1>
          <p>Reflections on our unhurried consultations, diagnostic clarity, and calm clinic environment.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-2">
            ${CLINIC_DATA.testimonials
              .map(
                (t) => `
              <div class="card">
                <div class="quote-mark">&ldquo;</div>
                <p style="color:var(--charcoal);font-size:1rem;">${t.quote}</p>
                <div class="testimonial-author">
                  <strong>${t.author}</strong>
                  <span>${t.service}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="disclaimer-box" style="margin-top:32px;">
            Testimonials shown are labelled demonstration reviews reflecting patient experience with clinic care and communication. Clinical outcomes vary individually.
          </div>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  // 12. APPOINTMENT BOOKING
  function renderBooking(queryParams) {
    const preType = queryParams.get("type") || "Skin";
    const preDoctor = queryParams.get("doctor") || "";
    const preTreatment = queryParams.get("treatment") || "";
    const today = new Date().toISOString().split("T")[0];
    const slots = ["10:00 AM", "11:00 AM", "12:15 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Appointment Booking</span></div>
          <h1>Book a Consultation</h1>
          <p>Select your consultation category, preferred dermatologist, and convenient time slot. Demo booking submissions generate an instant confirmation reference.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container detail-layout">
          <div class="form-card" id="bookingContainer">
            <form id="bookingForm" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label for="consultType">Consultation Category *</label>
                  <select id="consultType" class="form-control" required>
                    <option value="Skin" ${preType === "Skin" ? "selected" : ""}>Skin Consultation</option>
                    <option value="Hair" ${preType === "Hair" ? "selected" : ""}>Hair &amp; Scalp Consultation</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="treatmentSelect">Specific Service *</label>
                  <select id="treatmentSelect" class="form-control" data-preselect="${preTreatment}" required></select>
                </div>

                <div class="form-group">
                  <label for="doctorSelect">Preferred Dermatologist</label>
                  <select id="doctorSelect" class="form-control">
                    <option value="First Available Specialist">First Available Specialist</option>
                    ${CLINIC_DATA.doctors
                      .map(
                        (d) => `<option value="${d.name}" ${preDoctor === d.id ? "selected" : ""}>${d.name} (${d.role.split("&")[0].trim()})</option>`
                      )
                      .join("")}
                  </select>
                </div>

                <div class="form-group">
                  <label for="apptDate">Preferred Date *</label>
                  <input type="date" id="apptDate" class="form-control" min="${today}" required />
                </div>

                <div class="form-group full">
                  <label>Preferred Time Slot *</label>
                  <div class="time-slots" id="timeSlots">
                    ${slots
                      .map(
                        (slot, i) => `<button type="button" class="slot-btn ${i === 0 ? "selected" : ""}" data-slot="${slot}">${slot}</button>`
                      )
                      .join("")}
                  </div>
                  <input type="hidden" id="selectedSlot" value="${slots[0]}" />
                </div>

                <div class="form-group">
                  <label for="patientName">Full Name *</label>
                  <input type="text" id="patientName" class="form-control" placeholder="e.g., Priya Deshpande" required />
                </div>

                <div class="form-group">
                  <label for="patientPhone">Phone Number *</label>
                  <input type="tel" id="patientPhone" class="form-control" placeholder="+91 98XXX XXXXX" required />
                </div>

                <div class="form-group full">
                  <label for="patientEmail">Email Address *</label>
                  <input type="email" id="patientEmail" class="form-control" placeholder="name@example.com" required />
                </div>

                <div class="form-group full">
                  <label for="patientNotes">Brief Concern / Clinical Notes (Optional)</label>
                  <textarea id="patientNotes" rows="3" class="form-control" placeholder="Share duration of concern or any specific questions for the doctor..."></textarea>
                </div>

                <div class="form-group full">
                  <label style="display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:0.84rem;">
                    <input type="checkbox" id="consentCheck" required style="margin-top:4px;" />
                    <span>I understand this is a demonstration clinic booking form and that clinical advice is provided only during an in-person consultation.</span>
                  </label>
                </div>

                <div class="form-group full" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;">
                  <button type="submit" class="btn btn-primary">Confirm Demo Appointment</button>
                  <button type="button" id="whatsappBookingBtn" class="btn btn-whatsapp">Enquire via WhatsApp</button>
                </div>
              </div>
              <p id="bookingError" style="color:#9B2C2C;font-size:0.86rem;margin-top:14px;display:none;"></p>
            </form>
          </div>

          <aside class="sticky-sidebar">
            <div class="card" style="margin-bottom:20px;">
              <span class="card-tag">Clinic Desk</span>
              <h3>Need Assistance?</h3>
              <p style="font-size:0.9rem;">Our patient coordinators can help match you with the appropriate specialist.</p>
              <p style="font-size:0.88rem;color:var(--charcoal);"><strong>Phone:</strong> ${CLINIC_DATA.phone}</p>
              <p style="font-size:0.88rem;color:var(--charcoal);"><strong>Hours:</strong> ${CLINIC_DATA.hours}</p>
            </div>

            <div class="card card-ivory">
              <span class="card-tag">WhatsApp Desk</span>
              <h4>Direct Clinic Enquiry</h4>
              <p style="font-size:0.86rem;">Prefer messaging? Send your consultation preference directly to our front desk.</p>
              <a href="https://wa.me/${CLINIC_DATA.whatsappNumber}?text=${encodeURIComponent("Hello Crea Skin & Hair, I would like to enquire about a dermatology consultation.")}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="margin-top:8px;">
                Open WhatsApp Chat
              </a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  // 13. BLOG & SKIN EDUCATION
  function renderBlog() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Blog &amp; Skin Education</span></div>
          <h1>Blog &amp; Skin Education</h1>
          <p>Evidence-based articles written by our dermatologists to clarify common skin, hair, and scalp questions.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          <div class="grid-3">
            ${CLINIC_DATA.articles
              .map(
                (a) => `
              <article class="card">
                <div class="card-img"><img src="${a.image}" alt="${a.title}" loading="lazy" /></div>
                <span class="card-tag">${a.category} &bull; ${a.readTime}</span>
                <h3>${a.title}</h3>
                <p>${a.excerpt}</p>
                <div class="card-footer">
                  <a href="#/blog/${a.slug}" class="link-arrow">Read Full Article &rarr;</a>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderArticleDetail(slug) {
    const article = getArticleBySlug(slug);
    if (!article) return renderNotFound();

    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <a href="#/blog">Blog</a> / <span>${article.category}</span></div>
          <span class="eyebrow">${article.category} &bull; ${article.date} &bull; ${article.readTime}</span>
          <h1>${article.title}</h1>
          <p>By ${article.author}</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container" style="max-width:820px;">
          <div class="detail-block" style="padding:0;overflow:hidden;">
            <img src="${article.image}" alt="${article.title}" style="width:100%;max-height:400px;object-fit:cover;" />
          </div>
          <div class="detail-block">
            ${article.content.map((p) => `<p style="font-size:1.02rem;line-height:1.8;">${p}</p>`).join("")}
            <div class="disclaimer-box">
              This educational article is for general patient awareness and does not replace an individual medical dermatology consultation.
            </div>
            <div style="margin-top:28px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
              <a href="#/blog" class="link-arrow">&larr; Back to All Articles</a>
              <a href="#/booking" class="btn btn-primary btn-sm">Book a Consultation</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // 14. FAQ
  function renderFaqPage() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>FAQ</span></div>
          <h1>Frequently Asked Questions</h1>
          <p>Clear answers regarding appointments, first visits, clinical philosophy, and preparing for your consultation.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container">
          ${renderFaqItems(CLINIC_DATA.faqs)}
        </div>
      </section>

      ${renderCtaBand("Still Have a Question?", "Reach out to our clinic desk or schedule a direct consultation with a specialist.")}
    `;
  }

  // 15. CONTACT
  function renderContact() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <span>Contact</span></div>
          <h1>Contact Crea Skin &amp; Hair</h1>
          <p>Connect with our patient reception desk for appointment scheduling, directions, or clinical enquiries.</p>
        </div>
      </section>

      <section class="section bg-ivory">
        <div class="container split-grid" style="align-items:start;">
          <div>
            <div class="detail-block">
              <span class="eyebrow">Clinic Address</span>
              <h2>Visit Our Practice</h2>
              <p style="margin-top:12px;"><strong>${CLINIC_DATA.clinicName}</strong><br/>${CLINIC_DATA.address}</p>
              <p><strong>Telephone:</strong> ${CLINIC_DATA.phone}</p>
              <p><strong>Email:</strong> ${CLINIC_DATA.email}</p>
              <p><strong>Clinic Hours:</strong> ${CLINIC_DATA.hours}</p>
              <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
                <a href="#/booking" class="btn btn-primary btn-sm">Book Online</a>
                <a href="https://wa.me/${CLINIC_DATA.whatsappNumber}?text=${encodeURIComponent("Hello Crea Skin & Hair, I have a general enquiry.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp Desk</a>
              </div>
            </div>
          </div>

          <div class="form-card" id="contactFormWrap">
            <h3 style="margin-bottom:16px;">Send a Patient Enquiry</h3>
            <form id="contactForm">
              <div class="form-grid">
                <div class="form-group full">
                  <label for="cName">Your Name *</label>
                  <input type="text" id="cName" class="form-control" required />
                </div>
                <div class="form-group">
                  <label for="cPhone">Phone *</label>
                  <input type="tel" id="cPhone" class="form-control" required />
                </div>
                <div class="form-group">
                  <label for="cEmail">Email *</label>
                  <input type="email" id="cEmail" class="form-control" required />
                </div>
                <div class="form-group full">
                  <label for="cMsg">Message *</label>
                  <textarea id="cMsg" rows="4" class="form-control" required></textarea>
                </div>
                <div class="form-group full">
                  <button type="submit" class="btn btn-primary">Send Demo Enquiry</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderNotFound() {
    return `
      <section class="section bg-ivory" style="text-align:center;">
        <div class="container">
          <span class="eyebrow">Page Not Found</span>
          <h1>We Could Not Find That Page</h1>
          <p style="margin:14px auto 28px;max-width:480px;">The page you requested may have moved. Return to our homepage or browse our skin and hair services.</p>
          <a href="#/" class="btn btn-primary">Return Home</a>
        </div>
      </section>
    `;
  }

  /* ---------------- Interactive Binders ---------------- */
  function bindFaqAccordions() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCat = document.getElementById("lightboxCategory");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");
  let currentLightboxIdx = 0;

  function openLightbox(idx) {
    currentLightboxIdx = (idx + CLINIC_DATA.gallery.length) % CLINIC_DATA.gallery.length;
    const item = CLINIC_DATA.gallery[currentLightboxIdx];
    lbImg.src = item.img;
    lbImg.alt = item.title;
    lbCat.textContent = item.category;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => openLightbox(currentLightboxIdx - 1));
  document.getElementById("lightboxNext").addEventListener("click", () => openLightbox(currentLightboxIdx + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentLightboxIdx - 1);
    if (e.key === "ArrowRight") openLightbox(currentLightboxIdx + 1);
  });

  function bindGallery() {
    document.querySelectorAll("[data-lightbox-index]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(Number(el.dataset.lightboxIndex)));
    });

    const filterBtns = document.querySelectorAll("#galleryFilters .filter-btn");
    const items = document.querySelectorAll("#galleryGrid .gallery-item");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.category;
        items.forEach((item) => {
          item.style.display = cat === "All" || item.dataset.category === cat ? "block" : "none";
        });
      });
    });
  }

  function bindBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const consultType = document.getElementById("consultType");
    const treatmentSelect = document.getElementById("treatmentSelect");
    const preselect = treatmentSelect.dataset.preselect;

    function populateTreatments() {
      const list = consultType.value === "Skin" ? CLINIC_DATA.skinTreatments : CLINIC_DATA.hairTreatments;
      treatmentSelect.innerHTML = list
        .map((t) => `<option value="${t.title}" ${t.title === preselect ? "selected" : ""}>${t.title}</option>`)
        .join("");
    }
    populateTreatments();
    consultType.addEventListener("change", populateTreatments);

    // Time slots
    const slotBtns = document.querySelectorAll(".slot-btn");
    const selectedSlot = document.getElementById("selectedSlot");
    slotBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        slotBtns.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedSlot.value = btn.dataset.slot;
      });
    });

    // WhatsApp Enquiry
    document.getElementById("whatsappBookingBtn").addEventListener("click", () => {
      const msg = `Hello Crea Skin & Hair, I would like to request a ${consultType.value} consultation (${treatmentSelect.value}) with ${document.getElementById("doctorSelect").value} on ${document.getElementById("apptDate").value || "an upcoming date"} at ${selectedSlot.value}.`;
      window.open(`https://wa.me/${CLINIC_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });

    // Demo Submit
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = document.getElementById("bookingError");
      const name = document.getElementById("patientName").value.trim();
      const phone = document.getElementById("patientPhone").value.trim();
      const email = document.getElementById("patientEmail").value.trim();
      const date = document.getElementById("apptDate").value;
      const consent = document.getElementById("consentCheck").checked;

      if (!name || !phone || !email || !date || !consent) {
        err.textContent = "Please complete all required fields and confirm the acknowledgement checkbox.";
        err.style.display = "block";
        return;
      }

      const refId = "CREA-" + Math.floor(100000 + Math.random() * 900000);
      const container = document.getElementById("bookingContainer");
      container.innerHTML = `
        <div class="confirmation-box">
          <span class="eyebrow">Demo Appointment Confirmed</span>
          <h2 style="margin-bottom:10px;">Thank You, ${name}</h2>
          <p>Your demonstration consultation request has been recorded with reference <strong>${refId}</strong>.</p>
          <ul class="check-list" style="margin:18px 0;">
            <li><strong>Category:</strong> ${consultType.value} Consultation &mdash; ${treatmentSelect.value}</li>
            <li><strong>Preferred Specialist:</strong> ${document.getElementById("doctorSelect").value}</li>
            <li><strong>Requested Date &amp; Time:</strong> ${date} at ${selectedSlot.value}</li>
            <li><strong>Contact:</strong> ${phone} &bull; ${email}</li>
          </ul>
          <p style="font-size:0.85rem;color:var(--text-muted);">
            Note: This is a front-end demonstration confirmation. No real clinical appointment or personal data has been transmitted.
          </p>
          <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
            <a href="#/" class="btn btn-primary btn-sm">Return Home</a>
            <a href="#/booking" class="btn btn-outline btn-sm" onclick="window.location.reload()">New Demo Booking</a>
          </div>
        </div>
      `;
    });
  }

  function bindContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      document.getElementById("contactFormWrap").innerHTML = `
        <div class="confirmation-box">
          <span class="eyebrow">Demo Enquiry Received</span>
          <h3>Thank you, ${name}</h3>
          <p style="margin-top:8px;">Our patient reception desk would normally respond within one business day. (Demo submission confirmation)</p>
          <a href="#/" class="btn btn-primary btn-sm" style="margin-top:14px;">Back to Home</a>
        </div>
      `;
    });
  }

  /* ---------------- Hash Router ---------------- */
  function updateActiveNav(path) {
    document.querySelectorAll(".nav-list a[data-route]").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === path);
    });
  }

  function router() {
    closeMobileMenu();
    const rawHash = window.location.hash.replace(/^#/, "") || "/";
    const [pathPart, queryPart] = rawHash.split("?");
    const path = pathPart.endsWith("/") && pathPart.length > 1 ? pathPart.slice(0, -1) : pathPart;
    const queryParams = new URLSearchParams(queryPart || "");

    let html = "";
    if (path === "/") html = renderHome();
    else if (path === "/about") html = renderAbout();
    else if (path === "/dermatologists") html = renderDermatologists();
    else if (path.startsWith("/doctor/")) html = renderDoctorProfile(path.replace("/doctor/", ""));
    else if (path === "/skin-treatments") html = renderSkinTreatments();
    else if (path === "/hair-treatments") html = renderHairTreatments();
    else if (path.startsWith("/treatment/")) html = renderTreatmentDetail(path.replace("/treatment/", ""));
    else if (path === "/consultation-process") html = renderConsultationProcess();
    else if (path === "/technology") html = renderTechnology();
    else if (path === "/gallery") html = renderGallery();
    else if (path === "/testimonials") html = renderTestimonials();
    else if (path === "/booking") html = renderBooking(queryParams);
    else if (path === "/blog") html = renderBlog();
    else if (path.startsWith("/blog/")) html = renderArticleDetail(path.replace("/blog/", ""));
    else if (path === "/faq") html = renderFaqPage();
    else if (path === "/contact") html = renderContact();
    else html = renderNotFound();

    app.innerHTML = html;
    updateActiveNav(path);
    bindFaqAccordions();
    bindGallery();
    bindBookingForm();
    bindContactForm();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", router);
  window.addEventListener("DOMContentLoaded", router);
})();