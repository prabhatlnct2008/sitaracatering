import Image from "next/image";
import {
  AREAS,
  BARTENDING_HI,
  DEFAULT_WA_MESSAGE,
  FAQS,
  HEAD_HALWAI,
  MENU,
  NONVEG_HI,
  PHONE_DISPLAY,
  PHONE_E164,
  SERVICES,
  SITE_NAME,
  whatsappLink,
} from "@/lib/site";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

function WhatsAppButton({
  message = DEFAULT_WA_MESSAGE,
  children,
  className = "",
}: {
  message?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={`btn ${className}`}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  );
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    additionalType: "https://schema.org/CateringService",
    name: SITE_NAME,
    description:
      "Caterers in South Delhi for weddings, parties, pooja and corporate events.",
    telephone: PHONE_E164,
    address: {
      "@type": "PostalAddress",
      addressLocality: "South Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: AREAS.map((name) => ({ "@type": "Place", name: `${name}, South Delhi` })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "reservations",
      availableLanguage: ["en", "hi"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand-star" aria-hidden="true">✦</span> {SITE_NAME}
        </a>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#menu">Menu</a>
          <a href="#bartending">Bartending</a>
          <a href="#areas">Areas</a>
          <a href="#faq">FAQ</a>
        </nav>
        <WhatsAppButton className="btn-small">WhatsApp</WhatsAppButton>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Caterers in South Delhi</p>
            <h1>Fresh, home-style catering for every occasion in South Delhi</h1>
            <p className="lead">
              Weddings, birthdays, pooja, house parties and office lunches — cooked fresh
              and served across Saket, Greater Kailash, Hauz Khas, Vasant Kunj, Defence
              Colony and nearby.
            </p>
            <div className="hero-cta">
              <WhatsAppButton>Get a quote on WhatsApp</WhatsAppButton>
              <p className="phone">
                or message <a href={whatsappLink(DEFAULT_WA_MESSAGE)}>{PHONE_DISPLAY}</a>
              </p>
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src="/images/fresh-prep.jpg"
              alt="Sitara Catering team member cutting fresh red carrots for gajar ka halwa"
              width={901}
              height={1260}
              priority
              sizes="(max-width: 800px) 100vw, 45vw"
            />
            <p className="photo-tag">Fresh carrots, cut by hand for gajar ka halwa</p>
          </div>
        </section>

        <section id="services" className="section">
          <p className="eyebrow">What we do</p>
          <h2>Catering services in South Delhi</h2>
          <ul className="cards">
            {SERVICES.map((s) => (
              <li key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" className="section section-tint">
          <p className="eyebrow">Sample menu</p>
          <h2>North Indian food, made the way it is made at home</h2>
          <div className="menu">
            {MENU.map((m) => (
              <div key={m.title} className="menu-col">
                <h3>{m.title}</h3>
                <ul>
                  {m.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="sub-head" lang="hi">चिकन और मटन के व्यंजन</h3>
          <div className="menu" lang="hi">
            {NONVEG_HI.map((m) => (
              <div key={m.title} className="menu-col">
                <h3>{m.title}</h3>
                <ul>
                  {m.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="note">
            Every menu is customised to your occasion and budget.{" "}
            <a href={whatsappLink("Hi Sitara Catering, please share your catering menu and rates.")}>
              Ask for the full menu on WhatsApp →
            </a>
          </p>
        </section>

        <section id="bartending" className="section bar" lang="hi">
          <p className="eyebrow">Bartending</p>
          <h2>{BARTENDING_HI.title}</h2>
          <p className="lead">{BARTENDING_HI.text}</p>
          <ul className="ticks">
            {BARTENDING_HI.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <WhatsAppButton message={BARTENDING_HI.waMessage}>{BARTENDING_HI.cta}</WhatsAppButton>
        </section>

        <section id="team" className="section">
          <p className="eyebrow">Our kitchen</p>
          <h2>The people behind your food</h2>
          <figure className="halwai">
            <Image
              src="/images/head-halwai.jpg"
              alt="The main halwai of Sitara Catering, Khirki Extension, South Delhi"
              width={520}
              height={520}
              sizes="220px"
            />
            <figcaption>
              <p className="eyebrow">{HEAD_HALWAI.role}</p>
              <blockquote>“{HEAD_HALWAI.quote}”</blockquote>
            </figcaption>
          </figure>
          <div className="gallery">
            <figure>
              <Image
                src="/images/team.jpg"
                alt="Sitara Catering team in the kitchen in South Delhi"
                width={901}
                height={2000}
                sizes="(max-width: 800px) 100vw, 33vw"
              />
              <figcaption>The team in the kitchen</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/fresh-prep.jpg"
                alt="Fresh vegetables being prepared by hand for a catering order"
                width={901}
                height={1260}
                sizes="(max-width: 800px) 100vw, 33vw"
              />
              <figcaption>Prep done fresh, on the day</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/kitchen-candid.jpg"
                alt="Sitara Catering team members together"
                width={901}
                height={2000}
                sizes="(max-width: 800px) 100vw, 33vw"
              />
              <figcaption>A team that works like family</figcaption>
            </figure>
            {[1, 2, 3].map((n) => (
              <figure key={n}>
                <Image
                  src={`/images/team-member-${n}.jpg`}
                  alt="Sitara Catering team member"
                  width={[543, 747, 900][n - 1]}
                  height={[1133, 953, 1167][n - 1]}
                  sizes="(max-width: 800px) 100vw, 33vw"
                />
                <figcaption>
                  {["Taking your orders", "Planning the next menu", "Part of the Sitara family"][n - 1]}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="areas" className="section section-tint">
          <p className="eyebrow">Areas we serve</p>
          <h2>Caterers near you in South Delhi</h2>
          <p className="lead">Tap your area to message us on WhatsApp.</p>
          <ul className="chips">
            {AREAS.map((a) => (
              <li key={a}>
                <a
                  href={whatsappLink(
                    `Hi Sitara Catering, I need catering in ${a}, South Delhi.\nDate: \nGuests: \nOccasion: `
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Caterers in ${a}, South Delhi`}
                >
                  Caterers in {a}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="section">
          <p className="eyebrow">Questions</p>
          <h2>Booking catering in South Delhi</h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <h2>Planning a function in South Delhi?</h2>
          <p>Send us your date, area and guest count. We will reply with a menu and quote.</p>
          <WhatsAppButton className="btn-light">Message {PHONE_DISPLAY}</WhatsAppButton>
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>{SITE_NAME}</strong> · Catering services in South Delhi, New Delhi
        </p>
        <p>
          WhatsApp: <a href={whatsappLink(DEFAULT_WA_MESSAGE)}>{PHONE_DISPLAY}</a>
        </p>
      </footer>

      <a
        className="wa-float"
        href={whatsappLink(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${SITE_NAME} on WhatsApp`}
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
