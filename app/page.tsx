"use client";

import { useEffect, useRef, useState } from "react";
import "./nav-footer.css";

const PHONE_DISPLAY = "01335 990044";
const PHONE_LINK = "tel:+8801335990044";
const EMAIL = "hello@graceskinandlaser.com";
const IG_CLINIC = "https://www.instagram.com/graceskinandlaserbd/";
const IG_DOCTOR = "https://www.instagram.com/skinfix.maria/";
const FACEBOOK = "https://www.facebook.com/graceskinandlaser";
const FACEBOOK_DOCTOR = "https://www.facebook.com/DrSyedaMariaAdnin/";
const WHATSAPP =
  "https://wa.me/8801335990044?text=" +
  encodeURIComponent("Hello Grace Skin and Laser, I would like to book a consultation with Dr. Syeda Maria Adnin.");
const MAPS = "https://maps.app.goo.gl/m5X7xsDFGaVSkxSs9";

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6V14h2.7v8h3.2z" />
    </svg>
  );
}

const socialLinks = [
  { href: IG_CLINIC, label: "Grace on Instagram", Icon: InstagramIcon },
  { href: FACEBOOK, label: "Grace on Facebook", Icon: FacebookIcon },
  { href: WHATSAPP, label: "Grace on WhatsApp", Icon: WhatsAppIcon },
];

// Hero photos, shown one after another. Swap the paths to use other images.
const heroImages = [
  "/heros/hero-001.jpg",
  "/heros/hero-002.jpg",
  "/heros/hero-003.jpg",
  "/heros/hero-004.jpg",
];
const HERO_DELAY = 5000; // milliseconds each photo stays on screen

const trustItems = [
  { big: "5 years", label: "Clinical experience in dermatology & aesthetic medicine" },
  { big: "King's College", label: "MSc in Clinical Dermatology, London" },
  { big: "ILAMED", label: "Fellowship in Aesthetic Medicine, Germany" },
  { big: "BMDC", label: "Registration & certificates displayed in clinic" },
  { big: "ARKA", label: "Fashion Week '26 partner — backstage skin care" },
];

const doctorGallery = [
  { src: "/images/hero-maria.jpg", alt: "Dr. Syeda Maria Adnin studio portrait", caption: "Dr. Syeda Maria Adnin — founder, Grace" },
  { src: "/images/doctor-maria.jpg", alt: "Dr. Syeda Maria Adnin in a white coat", caption: "Consultant dermatologist" },
  { src: "/images/experience-maria.jpg", alt: "Dr. Syeda Maria Adnin in a white floral saree at Grace", caption: "The Grace experience" },
  { src: "/images/gallery-maria-outdoor.jpg", alt: "Dr. Syeda Maria Adnin outdoors in a blazer", caption: "The doctor behind Grace" },
  { src: "/images/educator-maria.jpg", alt: "Dr. Syeda Maria Adnin at a dermatology conference skincare exhibition", caption: "Always learning — DSCON conference" },
  { src: "/images/gallery-community.jpg", alt: "Dr. Syeda Maria Adnin at a community skin-education event", caption: "Skin education beyond the clinic" },
];

const concerns = [
  {
    id: "acne",
    label: "Acne & scars",
    title: "Start with the cause, not just the spot.",
    text: "A doctor-led assessment looks at your skin, routine and triggers first — then a plan is made for active acne, marks and scarring, step by step.",
    points: ["Skin assessment first", "Personalised routine guidance", "Treatment only if suitable"],
  },
  {
    id: "pigmentation",
    label: "Pigmentation",
    title: "Even tone, approached gently.",
    text: "Pigmentation in South Asian skin needs a careful, gradual approach. Your consultation maps the type of pigmentation before any treatment is suggested.",
    points: ["Type of pigmentation identified", "Sun-protection guidance", "Gradual, monitored plan"],
  },
  {
    id: "hair",
    label: "Hair loss",
    title: "Hair and scalp health, medically assessed.",
    text: "Hair fall has many causes. A consultation reviews your scalp, history and lifestyle so the plan treats the reason — not just the symptom.",
    points: ["Scalp examination", "Cause-led planning", "Honest expectations"],
  },
  {
    id: "ageing",
    label: "Ageing",
    title: "Refreshed, never overdone.",
    text: "Rejuvenation at Grace is about natural-looking results — skin quality, texture and glow first, with laser or injectable options discussed only where appropriate.",
    points: ["Natural-looking goal", "Skin quality first", "Options explained clearly"],
  },
];

const serviceGroups = [
  {
    n: "01",
    title: "Injectables & Regenerative",
    img: "/images/service-injectables.jpg",
    alt: "Doctor treating a patient at Grace Skin and Laser",
    text: "Doctor-administered, subtle and natural-looking — explained clearly before you decide.",
    items: ["Botox — upper face, masseter & chin", "Lip filler", "Under-eye filler", "Threads, incl. nose threads", "PDRN / Rejuran skin boosters", "Lemon Bottle fat-dissolving"],
  },
  {
    n: "02",
    title: "Skin Treatments",
    img: "/images/service-skin.jpg",
    alt: "Woman gently applying skincare cream to her cheek",
    text: "For acne, scars, pigmentation and glow — matched to your skin after assessment.",
    items: ["HydraFacial", "Chemical peels, incl. glycolic peel", "Cosmelan depigmentation", "Microneedling", "Skin analysis before treatment"],
  },
  {
    n: "03",
    title: "Laser & Devices",
    img: "/images/service-laser.jpg",
    alt: "Laser hair removal device in use at Grace",
    text: "Device-based care discussed only where suitable for your skin type and concern.",
    items: ["Laser hair removal — 3-wavelength diode", "PCOS facial hair care", "HIFU — ultrasound skin lifting", "BBL laser", "LED / red light therapy"],
  },
  {
    n: "04",
    title: "Hair & Scalp",
    img: "/images/service-hair.jpg",
    alt: "Hair and scalp assessment at Grace",
    text: "Hair fall has many causes — the plan starts with finding yours.",
    items: ["Exosome Hair Therapy", "Scalp examination", "Cause-led hair plan", "Progress review & follow-up"],
  },
  {
    n: "05",
    title: "IV & Wellness",
    img: "/images/service-iv.jpg",
    alt: "IV drip relaxation corner with recliners and city view",
    text: "Rest while you recharge, in a dedicated relaxation corner with a city view.",
    items: ["IV drip therapy", "IV relaxation corner"],
  },
  {
    n: "06",
    title: "Bridal & Dentistry",
    img: "/images/service-bridal.jpg",
    alt: "Grace backstage skin preparation at Arka Fashion Week",
    text: "Planned preparation for your big day — and dentistry, now at Grace.",
    items: ["The Bridal Skin Reset", "Pre-wedding skin, hair & laser prep", "Dentistry at Grace — Dr. Nabeel has joined the team"],
  },
];

const gallery = [
  { src: "/images/clinic-interior.jpg", alt: "Inside Grace Skin and Laser — pendant lights, beige wall with GRACE sign and city-view window", caption: "Inside Grace — calm beige walls, daylight, city view" },
  { src: "/images/gallery-hydrafacial.jpg", alt: "HydraFacial treatment being performed at Grace", caption: "HydraFacial — gentle, doctor-guided glow" },
  { src: "/images/gallery-led.jpg", alt: "Patient wearing an LED light therapy mask at Grace", caption: "LED light therapy at Grace" },
  { src: "/images/gallery-microneedling.jpg", alt: "Microneedling device held in a blue-gloved hand at Grace", caption: "Microneedling — precision, millimetre by millimetre" },
];

const carouselSlides = [
  {
    src: "/images/carousel-1-meet-doctor.jpg",
    title: "Meet the doctor",
    alt: "Meet the doctor behind Grace — Dr. Syeda Maria Adnin in a white coat. MBBS (DU), MSc in Clinical Dermatology from King's College London, Fellowship in Aesthetic Medicine at ILAMED Germany, Advanced Aesthetics Training in the United Kingdom.",
  },
  {
    src: "/images/carousel-2-specialization.jpg",
    title: "Areas of specialization",
    alt: "Areas of specialization: acne and acne scars, pigmentation, hair and scalp health; skin rejuvenation and anti-ageing, laser and injectables; regenerative aesthetic medicine.",
  },
  {
    src: "/images/carousel-3-what-makes-her-different.jpg",
    title: "What makes her different",
    alt: "What makes her different: five years of clinical experience in dermatology and aesthetic medicine. She treats the cause, not just the symptom — blending international training with a real understanding of South Asian skin. BBL treatment shown.",
  },
  {
    src: "/images/carousel-4-why-patients-feel-safe.jpg",
    title: "Why patients feel safe",
    alt: "Why patients feel safe with her: her recommendations are grounded in medical judgment, realistic outcomes, and made with long-term results in mind. Only treatments that are truly appropriate for you are advised.",
  },
  {
    src: "/images/carousel-5-dm-to-book.jpg",
    title: "DM to book",
    alt: "DM to book a consultation with Dr. Syeda Maria Adnin at Grace Skin and Laser, Ventura Mall, Level 5, Gulshan, Dhaka.",
  },
];

const faqs = [
  {
    q: "How do I book a consultation?",
    a: `Call ${PHONE_DISPLAY} or send a DM to @graceskinandlaserbd on Instagram. The clinic is at Ventura Mall, Level 5, beside Pink City, Gulshan 2, Dhaka.`,
  },
  {
    q: "Will I be sold a package at my first visit?",
    a: "No. Your skin is assessed first, then a plan is made for you. Treatment is only suggested where it is suitable for your skin.",
  },
  {
    q: "Who will I see at Grace?",
    a: "Grace is doctor-led by Dr. Syeda Maria Adnin, a dermatologist with an MSc in Clinical Dermatology from King's College London.",
  },
  {
    q: "Will I know which products are used on my skin?",
    a: "Yes. Grace practises product transparency — products and expiry dates are shown to patients, and Dr. Syeda Maria Adnin's registration and certificates are displayed in the clinic.",
  },
  {
    q: "Does Grace offer dentistry too?",
    a: "Yes, dentistry services have launched at Grace alongside skin, hair and laser care. Call or DM the clinic to ask about dental appointments.",
  },
  {
    q: "I am not sure which treatment I need. Where do I start?",
    a: "Start with a consultation. Bring your current skincare routine if you can — understanding your skin first is what makes the plan work.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeConcern, setActiveConcern] = useState(concerns[0]);
  const [openFaq, setOpenFaq] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [stripSent, setStripSent] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    // Load all photos up front so there is no blank flash when they change.
    heroImages.forEach((src) => {
      new Image().src = src;
    });
    const timer = window.setInterval(() => setHeroIndex((i) => (i + 1) % heroImages.length), HERO_DELAY);
    return () => window.clearInterval(timer);
  }, []);
  const [activeSection, setActiveSection] = useState("");

  const goToSlide = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(carouselSlides.length - 1, i));
    const slide = track.children[next] as HTMLElement | undefined;
    if (!slide) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
    setSlideIndex(next);
  };

  const onTrackScroll = () => {
    if (scrollRaf.current) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = 0;
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setSlideIndex(best);
    });
  };

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Highlight the menu item for the section currently on screen.
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
      });
      // The five-slide story belongs to "Dr. Maria".
      setActiveSection(current === "story" ? "doctor" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navLinks = [
    ["Treatments", "#treatments"],
    ["Find your concern", "#concerns"],
    ["Dr. Maria", "#doctor"],
    ["Why Grace", "#why"],
    ["Doctor's Gallery", "#doctor-gallery"],
    ["Inside Grace", "#gallery"],
    ["FAQ", "#faq"],
  ] as const;

  return (
    <main>
      <div className="topbar">
        <span>Grace Skin and Laser · Ventura Mall, Level 5, Gulshan 2, Dhaka</span>
        <a href={MAPS} target="_blank" rel="noreferrer">Get directions</a>
      </div>

      <header className="nav">
        <a className="brand" href="#top" aria-label="Grace Skin and Laser home">
          <span className="brand-mark">G</span>
          <span className="brand-text">
            GRACE
            <small>SKIN &amp; LASER</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} aria-current={href === `#${activeSection}` ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href={PHONE_LINK} aria-label={`Call Grace Skin and Laser on ${PHONE_DISPLAY}`}>
            <PhoneIcon /> <span>{PHONE_DISPLAY}</span>
          </a>
          <a className="nav-wa" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat with Grace Skin and Laser on WhatsApp">
            <WhatsAppIcon />
          </a>
          <a className="btn btn-dark nav-cta" href="#booking">Book consultation</a>
        </div>
        <button
          className="menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
      </header>
      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} aria-current={href === `#${activeSection}` ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href="#booking" onClick={() => setMenuOpen(false)}>Book a consultation</a>
          <a href={PHONE_LINK}>Call {PHONE_DISPLAY}</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp the clinic</a>
        </nav>
      )}

      <section className="hero" id="top">
        <img
          key={heroIndex}
          className="hero-bg hero-fade"
          src={heroImages[heroIndex]}
          alt="Dr. Syeda Maria Adnin, dermatologist and founder of Grace Skin and Laser"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy reveal in">
            <p className="eyebrow light">Doctor-led · Ventura Mall, Gulshan 2</p>
            <h1>
              Skin, hair &amp; laser care,
              <span className="hero-accent">led by a doctor.</span>
            </h1>
            <p className="lead">
              Grace Skin and Laser is a calm, doctor-led clinic for acne and
              scars, pigmentation, hair loss, ageing, laser and injectables —
              with a focus on natural-looking results.
            </p>
            <div className="hero-actions">
              <a className="btn btn-teal" href="#booking">Book a consultation</a>
              <a className="btn btn-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={19} /> WhatsApp the clinic
              </a>
            </div>
            <div className="hero-card">
              <strong>Consultation with Dr. Syeda Maria Adnin</strong>
              <p>Your skin is assessed first — then a plan is made for you, not a package sold to you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="booking-strip-wrap" aria-label="Quick booking">
        <form
          className="booking-strip reveal"
          onSubmit={(e) => {
            e.preventDefault();
            setStripSent(true);
          }}
        >
          <div className="strip-field">
            <label htmlFor="strip-treatment">Treatment</label>
            <select id="strip-treatment" name="treatment" defaultValue="Consultation with Dr. Syeda Maria Adnin">
              <option>Consultation with Dr. Syeda Maria Adnin</option>
              <option>Acne &amp; scars</option>
              <option>Pigmentation</option>
              <option>Hair loss</option>
              <option>Laser hair removal</option>
              <option>HIFU skin lifting</option>
              <option>HydraFacial</option>
              <option>Injectables</option>
              <option>IV therapy</option>
              <option>Bridal Skin Reset</option>
              <option>Dentistry</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="strip-field">
            <label htmlFor="strip-day">Preferred day</label>
            <input id="strip-day" name="day" type="text" placeholder="e.g. Saturday" />
          </div>
          <div className="strip-field">
            <label htmlFor="strip-time">Preferred time</label>
            <input id="strip-time" name="time" type="text" placeholder="e.g. Afternoon" />
          </div>
          <div className="strip-actions">
            <button className="btn btn-dark" type="submit">Request slot</button>
            <a className="btn btn-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={19} /> WhatsApp
            </a>
          </div>
          <p className="strip-note">
            Sample booking strip — nothing is sent from this demo. For a real slot,
            WhatsApp or call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>.
          </p>
          {stripSent && (
            <p className="form-success strip-success" role="status">
              This is a sample, so nothing was sent. To book for real, WhatsApp{" "}
              <a href={WHATSAPP} target="_blank" rel="noreferrer">the clinic</a> or call{" "}
              <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>.
            </p>
          )}
        </form>
      </section>

      <section className="trust-bar" aria-label="Dr. Syeda Maria Adnin's credentials">
        <div className="trust-grid">
          {trustItems.map((t) => (
            <div className="trust-item reveal" key={t.big}>
              <strong>{t.big}</strong>
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="concerns">
        <div className="section-head reveal">
          <p className="eyebrow">Find your concern</p>
          <h2>What brings you <em>to Grace?</em></h2>
          <p>Choose your main concern — this is how a consultation at Grace begins: understanding first, treatment second.</p>
        </div>
        <div className="concern-tabs" role="tablist" aria-label="Skin concerns">
          {concerns.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={activeConcern.id === c.id}
              className={activeConcern.id === c.id ? "tab active" : "tab"}
              onClick={() => setActiveConcern(c)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <article className="concern-card reveal in" key={activeConcern.id}>
          <div>
            <h3>{activeConcern.title}</h3>
            <p>{activeConcern.text}</p>
            <a className="text-link" href="#booking">Book a consultation for {activeConcern.label.toLowerCase()} →</a>
          </div>
          <ul>
            {activeConcern.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section alt" id="treatments">
        <div className="section-head reveal">
          <p className="eyebrow">Services</p>
          <h2>Care for skin, hair <em>&amp; confidence</em></h2>
          <p>Every treatment begins with a doctor-led assessment and skin analysis, so what is suggested is suitable for your skin — and only that. Prices are confirmed at consultation.</p>
        </div>
        <div className="grid-3">
          {serviceGroups.map((g) => (
            <article className="card service-card reveal" key={g.n}>
              <img src={g.img} alt={g.alt} loading="lazy" />
              <span className="card-num">{g.n}</span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="text-link" href="#booking">Ask about this →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section split" id="doctor">
        <div className="split-media reveal">
          <div className="arch small">
            <img src="/images/doctor-maria.jpg" alt="Dr. Syeda Maria Adnin, dermatologist and founder of Grace Skin and Laser" />
          </div>
          <p className="photo-note">Photo of Dr. Syeda Maria Adnin from her Instagram, for this private sample — to confirm or replace before launch.</p>
        </div>
        <div className="split-copy reveal">
          <p className="eyebrow">Meet your doctor</p>
          <h2>Dr. Syeda Maria Adnin — dermatologist <em>&amp; skin educator</em></h2>
          <p>
            Grace Skin and Laser was founded by Dr. Syeda Maria Adnin, a
            consultant dermatologist with five years of clinical experience,
            known for honest, evidence-based skin education and a natural
            approach to aesthetic medicine. Her philosophy is simple: treat
            the cause, not just the symptom, respect South Asian skin, and
            never overdo it.
          </p>
          <ul className="cred-list">
            <li>MSc in Clinical Dermatology — King&apos;s College London</li>
            <li>MBBS — University of Dhaka</li>
            <li>Fellowship in Aesthetic Medicine — ILAMED, Germany</li>
            <li>Advanced Aesthetics Training — UK</li>
            <li>Certified in Laser, Botox, Fillers &amp; Threads — UK, India, Germany</li>
            <li>Five years of clinical experience</li>
            <li>BMDC registration &amp; certificates displayed in clinic</li>
            <li>Founder, Grace Skin and Laser, Gulshan 2</li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#booking">Book with Dr. Maria</a>
            <a className="btn btn-ghost" href={IG_DOCTOR} target="_blank" rel="noreferrer">
              @skinfix.maria
            </a>
          </div>
        </div>
      </section>

      <section className="section carousel-section" id="story">
        <div className="section-head center reveal">
          <p className="eyebrow">The Grace standard</p>
          <h2>The doctor behind <em>Grace, in five slides</em></h2>
          <p>Swipe through Dr. Syeda Maria Adnin&apos;s story — her training, her specializations, and the philosophy behind every consultation.</p>
        </div>
        <div
          className="carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Dr. Syeda Maria Adnin and the Grace standard — photo slides"
        >
          <div
            className="carousel-track"
            ref={trackRef}
            tabIndex={0}
            aria-label="Slides — swipe, or use the arrow keys"
            onScroll={onTrackScroll}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                goToSlide(slideIndex + 1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                goToSlide(slideIndex - 1);
              }
            }}
          >
            {carouselSlides.map((s, i) => (
              <figure
                className={i === slideIndex ? "carousel-slide active" : "carousel-slide"}
                key={s.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${carouselSlides.length}: ${s.title}`}
              >
                <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
              </figure>
            ))}
          </div>
          <div className="carousel-controls">
            <button
              className="carousel-btn"
              aria-label="Previous slide"
              disabled={slideIndex === 0}
              onClick={() => goToSlide(slideIndex - 1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <div className="carousel-dots">
              {carouselSlides.map((s, i) => (
                <button
                  key={s.src}
                  className={i === slideIndex ? "carousel-dot active" : "carousel-dot"}
                  aria-label={`Go to slide ${i + 1}: ${s.title}`}
                  aria-current={i === slideIndex ? "true" : undefined}
                  onClick={() => goToSlide(i)}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
            <span className="carousel-count" aria-hidden="true">
              {slideIndex + 1} / {carouselSlides.length}
            </span>
            <button
              className="carousel-btn"
              aria-label="Next slide"
              disabled={slideIndex === carouselSlides.length - 1}
              onClick={() => goToSlide(slideIndex + 1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            Slide {slideIndex + 1} of {carouselSlides.length}: {carouselSlides[slideIndex].title}
          </p>
        </div>
        <p className="photo-note">Slides from Dr. Syeda Maria Adnin&apos;s and Grace&apos;s Instagram for this private sample — to confirm or replace before launch.</p>
      </section>

      <section className="section dark-band" id="why">
        <div className="section-head reveal">
          <p className="eyebrow light">Why Grace</p>
          <h2>A clinic built to feel <em>calm, not clinical-cold</em></h2>
        </div>
        <div className="grid-3">
          {[
            ["1 · Assess", "Your skin, scalp, routine and history are reviewed before anything is recommended."],
            ["2 · Plan", "You get a personalised plan with honest expectations — what helps, what to skip, and why."],
            ["3 · Treat & review", "Treatment only where suitable, with follow-up so progress is monitored, not guessed."],
          ].map(([title, text]) => (
            <article className="card reveal" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="experience reveal">
          <img src="/images/experience-maria.jpg" alt="Dr. Syeda Maria Adnin at Grace Skin and Laser" />
          <div>
            <h3>The Grace experience</h3>
            <p>
              A comforting, minimalist space in Ventura Mall designed around how
              patients actually feel — unhurried consultations, clear
              explanations, and care that treats causes, not just symptoms.
            </p>
            <div className="chips">
              <span>Doctor-led, always</span>
              <span>Evidence-based</span>
              <span>South Asian skin expertise</span>
              <span>Product transparency</span>
              <span>Skin analysis first</span>
              <span>ARKA Fashion Week partner</span>
              <span>Mask &amp; Matcha workshops</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="section-head reveal">
          <p className="eyebrow">Inside Grace</p>
          <h2>A space designed to <em>put you at ease</em></h2>
          <p>Curved beige walls, daylight and city views at Ventura Mall, Gulshan 2 — a comforting clinic, not a cold one.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((g) => (
            <figure className="gallery-item reveal" key={g.src}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="photo-note">Photos from Dr. Syeda Maria Adnin&apos;s and Grace&apos;s Instagram for this private sample — to confirm or replace before launch.</p>
      </section>

      <section className="section alt" id="doctor-gallery">
        <div className="section-head reveal">
          <p className="eyebrow">Doctor&apos;s Gallery</p>
          <h2>Dr. Syeda Maria Adnin, <em>in pictures</em></h2>
          <p>The dermatologist behind Grace — in clinic, at conferences, and teaching skin health beyond the treatment room.</p>
        </div>
        <div className="doctor-gallery-grid">
          {doctorGallery.map((g, i) => (
            <figure className={i === 0 ? "doctor-gallery-item featured reveal" : "doctor-gallery-item reveal"} key={g.src + g.caption}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="photo-note">Photos of Dr. Syeda Maria Adnin from her Instagram for this private sample — to confirm or replace before launch.</p>
      </section>

      <section className="section split reverse">
        <div className="split-copy reveal">
          <p className="eyebrow">Learn before you treat</p>
          <h2>Good skin starts with <em>understanding it</em></h2>
          <p>
            As a skin educator, Dr. Syeda Maria Adnin believes informed patients get better
            results. At your consultation you will learn what your skin needs —
            and what it does not — before any treatment decision.
          </p>
          <ul className="cred-list">
            <li>Why your routine may be helping — or quietly harming</li>
            <li>What results are realistic, and on what timeline</li>
            <li>How to protect your results at home</li>
          </ul>
          <a className="text-link" href={IG_DOCTOR} target="_blank" rel="noreferrer">
            Learn with @skinfix.maria on Instagram →
          </a>
        </div>
        <div className="split-media reveal">
          <div className="arch small">
            <img src="/images/educator-maria.jpg" alt="Dr. Syeda Maria Adnin learning at a dermatology conference skincare exhibition" />
          </div>
          <p className="photo-note">Photo of Dr. Syeda Maria Adnin from her Instagram, for this private sample — to confirm or replace before launch.</p>
        </div>
      </section>

      <section className="section alt" id="reviews">
        <div className="section-head reveal">
          <p className="eyebrow">Patient stories</p>
          <h2>In their <em>own words</em></h2>
        </div>
        <div className="grid-3">
          {[1, 2, 3].map((i) => (
            <article className="card review reveal" key={i}>
              <div className="stars" aria-hidden="true">★★★★★</div>
              <p>[Add real review here]</p>
              <span>[Patient name]</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="faq">
        <div className="section-head reveal">
          <p className="eyebrow">Questions</p>
          <h2>Before your <em>first visit</em></h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className={openFaq === i ? "faq open" : "faq"} key={f.q}>
              <button
                className="faq-q"
                aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                {f.q}
                <span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="section booking" id="booking">
        <div className="booking-grid">
          <div className="reveal">
            <p className="eyebrow light">Book a consultation</p>
            <h2>Your skin, <em>understood first.</em></h2>
            <p>
              Call, DM, or send the sample form — the clinic will confirm your
              slot. Grace Skin and Laser, Ventura Mall, Level 5 (beside Pink
              City), Gulshan 2, Dhaka.
            </p>
            <div className="contact-actions">
              <a className="btn btn-light" href={PHONE_LINK}><PhoneIcon /> Call {PHONE_DISPLAY}</a>
              <a className="btn btn-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={19} /> WhatsApp the clinic
              </a>
              <a className="btn btn-outline-light" href={IG_CLINIC} target="_blank" rel="noreferrer">
                DM @graceskinandlaserbd
              </a>
              <a className="btn btn-outline-light" href={MAPS} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </div>
            <p className="booking-note">
              Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              Prefer Facebook?{" "}
              <a href={FACEBOOK} target="_blank" rel="noreferrer">facebook.com/graceskinandlaser</a>
            </p>
          </div>
          <form
            className="booking-form reveal"
            onSubmit={(e) => {
              e.preventDefault();
              setFormSent(true);
            }}
          >
            <h3>Request a consultation</h3>
            <p className="form-note">Sample form — this demo does not send or store anything.</p>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" placeholder="Full name" required />
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" placeholder="01XXXXXXXXX" required />
            <label htmlFor="concern">Main concern</label>
            <select id="concern" name="concern" defaultValue="Acne & scars">
              <option>Acne &amp; scars</option>
              <option>Pigmentation</option>
              <option>Hair loss</option>
              <option>Ageing &amp; rejuvenation</option>
              <option>Laser</option>
              <option>HIFU skin lifting</option>
              <option>Injectables</option>
              <option>HydraFacial</option>
              <option>IV therapy</option>
              <option>Bridal preparation</option>
              <option>Dentistry</option>
              <option>Not sure yet</option>
            </select>
            <label htmlFor="message">Anything we should know? (optional)</label>
            <textarea id="message" name="message" rows={3} placeholder="Tell us briefly about your concern" />
            <button className="btn btn-dark full" type="submit">Request consultation</button>
            {formSent && (
              <p className="form-success" role="status">
                This is a sample form, so nothing was sent. To book for real, call{" "}
                <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or DM{" "}
                <a href={IG_CLINIC} target="_blank" rel="noreferrer">@graceskinandlaserbd</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner reveal">
          <p className="eyebrow light">Grace Skin and Laser · Gulshan 2</p>
          <h2>Ready to understand <em>your skin?</em></h2>
          <p>
            Book a consultation with Dr. Syeda Maria Adnin at Ventura Mall,
            Level 5, beside Pink City, Gulshan 2, Dhaka. DM or call to book —
            your skin is assessed first, then a plan is made for you.
          </p>
          <div className="hero-actions center">
            <a className="btn btn-teal" href="#booking">Book a consultation</a>
            <a className="btn btn-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={19} /> WhatsApp {PHONE_DISPLAY}
            </a>
            <a className="btn btn-outline-light" href={PHONE_LINK}>
              <PhoneIcon /> Call the clinic
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark">G</span>
              <span className="brand-text">GRACE<small>SKIN &amp; LASER</small></span>
            </a>
            <p>Doctor-led skin, hair and laser care in Gulshan 2, Dhaka — founded and led by Dr. Syeda Maria Adnin, consultant dermatologist.</p>
            <div className="social-links">
              {socialLinks.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Visit</h4>
            <p>Ventura Mall, Level 5<br />Beside Pink City, Gulshan 2<br />Dhaka, Bangladesh<br />
              <a href={MAPS} target="_blank" rel="noreferrer">Open in Google Maps</a><br />
              DM or call to book
            </p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>
              <a href={PHONE_LINK}>{PHONE_DISPLAY}</a><br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
              <a href={IG_CLINIC} target="_blank" rel="noreferrer">@graceskinandlaserbd</a><br />
              <a href={IG_DOCTOR} target="_blank" rel="noreferrer">@skinfix.maria</a><br />
              <a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook — Grace</a><br />
              <a href={FACEBOOK_DOCTOR} target="_blank" rel="noreferrer">Facebook — Dr. Maria</a>
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <p>
              <a href="#treatments">Treatments</a><br />
              <a href="#doctor">Dr. Maria</a><br />
              <a href="#gallery">Inside Grace</a><br />
              <a href="#faq">FAQ</a><br />
              <a href="#booking">Book a consultation</a>
            </p>
          </div>
        </div>
        {/* <div className="footer-bottom">
          <span>Sample design — not the official site.</span>
          <span>Photos from Dr. Syeda Maria Adnin&apos;s and the clinic&apos;s Instagram for this private sample — to confirm or replace before launch.</span>
        </div> */}
      </footer>

      <a
        className="floating-wa"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Grace Skin and Laser on WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>

      <div className="mobile-bar">
        <a className="mobile-bar-btn" href={PHONE_LINK}>
          <PhoneIcon size={19} /> Call
        </a>
        <a className="mobile-bar-btn primary" href="#booking">Book consultation</a>
        <a className="mobile-bar-btn wa" href={WHATSAPP} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={19} /> WhatsApp
        </a>
      </div>
    </main>
  );
}