import { BriefWizard } from "@/components/home/brief-wizard";
import { Spotlight } from "@/components/home/spotlight";
import { OrderTour } from "@/components/home/order-tour";
import {
  alfredHref,
  audiences,
  contactEmail,
  faqs,
  location,
  navigation,
  projects,
  serviceWhatsappHref,
  services,
  supportEmail,
  ticker,
  trustChips,
  whatsappHref,
  whatsappNumber,
  workSteps,
  zones,
} from "@/data/home";

function Nav() {
  return (
    <nav className="topnav glass" aria-label="Navegación principal">
      <a className="wordmark" href="#inicio" aria-label="NexFlow Labs, inicio">
        NexFlow Labs
      </a>
      <div className="topnav__links">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <a className="button button--small" href="#solicitud">
        Cuéntenos<span className="topnav__more">&nbsp;su proyecto</span>
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="hero__copy">
        <p className="hero__kicker">Mosquera · Sabana de Bogotá</p>
        <h1 className="hero__title spotlight">
          Páginas web, apps y soporte técnico para empresas de <span className="hero__accent">la Sabana</span>
        </h1>
        <p className="hero__lead">
          Sitios, aplicaciones, soluciones con IA y soporte para pymes, empresas medianas y startups.
        </p>
        <div className="actions hero__actions">
          <a className="button" href="#solicitud">
            Cuéntenos su proyecto
          </a>
          <a className="button button--glass glass" href={whatsappHref}>
            Escribir por WhatsApp
          </a>
        </div>
        <ul className="hero__chips" aria-label="Datos de NexFlow Labs">
          {trustChips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      </div>
      <HeroWork />
    </header>
  );
}

// Tres trabajos reales dibujados como ventanas, con los colores de NexFlow (sin capturas de terceros).
function HeroWork() {
  const items = [
    { name: "Alfred", kind: "Carta QR para restaurantes", href: "#alfred", tone: "alfred" },
    ...projects.map((item) => ({ name: item.name, kind: item.kind, href: "#proyectos", tone: item.domain.split(".")[0] })),
  ];
  return (
    <div className="hero__work" aria-label="Trabajos de NexFlow Labs">
      {items.map((item, index) => (
        <a className={`work-card glass work-card--${index + 1}`} href={item.href} key={item.name}>
          <span className="work-card__bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={`work-card__screen work-card__screen--${item.tone}`} aria-hidden="true">
            <b />
            <b />
            <b />
          </span>
          <span className="work-card__name">{item.name}</span>
          <span className="work-card__kind">{item.kind}</span>
        </a>
      ))}
    </div>
  );
}

function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker">
      <p className="sr-only">Servicios: {ticker.join(", ")}.</p>
      <div className="ticker__track" aria-hidden="true">
        {items.map((label, index) => (
          <span key={`${label}-${index}`} className="ticker__group">
            <span className={index % 2 ? "ticker__item ticker__item--outline" : "ticker__item"}>{label}</span>
            <span className="ticker__sep" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Alfred() {
  return (
    <section className="section container" id="alfred" aria-labelledby="alfred-title">
      <OrderTour />
    </section>
  );
}

function Services() {
  return (
    <section className="section container services" id="servicios" aria-labelledby="services-title">
      <div className="section__head reveal">
        <h2 className="section-title" id="services-title">
          Lo que hacemos
        </h2>
        <p className="section__sub">
          Para {audiences.join(", ").toLowerCase()}.
        </p>
      </div>
      <div className="services__grid">
        <span className="services__backdrop" aria-hidden="true">
          NexFlow
        </span>
        {services.map((item) => (
          <article className="service glass reveal" id={`servicio-${item.slug}`} key={item.slug}>
            <svg className="service__icon" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.icon} />
            </svg>
            <h3 className="service__name">{item.name}</h3>
            <p>{item.text}</p>
            <ul className="service__examples">
              {item.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
            <a className="service__cta" href={serviceWhatsappHref(item.name.toLowerCase())}>
              Consultar por WhatsApp<span className="sr-only">: {item.name}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section container projects" id="proyectos" aria-labelledby="projects-title">
      <div className="section__head reveal">
        <h2 className="section-title" id="projects-title">
          Proyectos para clientes
        </h2>
        <p className="section__sub">Sitios que hicimos para nuestros clientes.</p>
      </div>
      <div className="projects__grid">
        {projects.map((item) => (
          <article className="service project glass reveal" key={item.domain}>
            <p className="eyebrow">{item.kind}</p>
            <h3 className="service__name">{item.name}</h3>
            <p>{item.text}</p>
            <ul className="service__examples">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <a className="button button--glass button--small project__link" href={item.href} target="_blank" rel="noopener noreferrer">
              Ver {item.domain}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="band" id="como-trabajamos" aria-labelledby="process-title">
      <div className="section container process">
        <div className="section__head reveal">
          <h2 className="section-title" id="process-title">
            Cómo trabajamos
          </h2>
          <p className="section__sub">Tres pasos, con usted al tanto en cada uno.</p>
        </div>
        <div className="process__track" aria-hidden="true">
          <span className="process__line" />
        </div>
        <ol className="process__steps">
          {workSteps.map((step, index) => (
            <li className="process__step reveal" key={step.name}>
              <span className="process__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="process__when">{step.when}</span>
              <h3 className="process__name">{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Brief() {
  return (
    <section className="section container brief" id="solicitud" aria-labelledby="brief-title">
      <div className="brief__intro reveal">
        <h2 className="section-title" id="brief-title">
          Arme su solicitud
        </h2>
        <p className="section__sub">
          Tres preguntas y queda listo el mensaje. Lo envía usted por WhatsApp o por correo; aquí no guardamos nada.
        </p>
        <p className="note">
          También puede escribirnos a <a href={`mailto:${contactEmail}`}>{contactEmail}</a> o al {whatsappNumber}.
        </p>
      </div>
      <BriefWizard />
    </section>
  );
}

function Faq() {
  return (
    <section className="band" id="preguntas" aria-labelledby="faq-title">
      <div className="section container faq">
        <h2 className="faq__title reveal" id="faq-title">
          Preguntas frecuentes
        </h2>
        <div className="faq__list reveal">
          {faqs.map(([question, answer]) => (
            <details className="faq__item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Zones() {
  return (
    <section className="section container zones" id="zonas" aria-labelledby="zones-title">
      <div className="section__head reveal">
        <h2 className="section-title" id="zones-title">
          Dónde trabajamos
        </h2>
        <p className="section__sub">Estamos en {location}. Atendemos empresas de la Sabana y Bogotá.</p>
      </div>
      <ul className="zones__list reveal">
        {zones.map((zone) => (
          <li className="glass" key={zone}>
            {zone}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Closing() {
  const words = Array.from({ length: 6 }, () => "Hablemos de su proyecto");
  return (
    <section className="closing" id="contacto" aria-labelledby="closing-title">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...words, ...words].map((word, index) => (
            <span key={index}>
              {word}
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>
      <div className="closing__body container">
        <span className="glow" aria-hidden="true" />
        <div className="closing__card glass reveal">
          <h2 className="closing__title" id="closing-title">
            Hablemos de su proyecto
          </h2>
          <p className="section__sub">Cuéntenos qué necesita y le respondemos con una propuesta.</p>
          <div className="actions">
            <a className="button" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            <a className="button button--glass glass" href={whatsappHref}>
              WhatsApp {whatsappNumber}
            </a>
          </div>
          <p className="note">
            ¿Ya es cliente? <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__col">
            <p className="footer__brand">NexFlow Labs S.A.S.</p>
            <p>Desarrollo web, aplicaciones y soporte técnico desde {location}, Colombia.</p>
            {/* Pendiente: enlaces a redes sociales y perfil de Google cuando existan. */}
          </div>
          <nav className="footer__col" aria-label="Servicios">
            <p className="footer__heading">Servicios</p>
            <ul>
              {services.map((item) => (
                <li key={item.slug}>
                  <a href={`#servicio-${item.slug}`}>{item.name}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__col">
            <p className="footer__heading">Zonas</p>
            <ul>
              {zones.map((zone) => (
                <li key={zone}>{zone}</li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <p className="footer__heading">Contacto</p>
            <ul>
              <li>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
              <li>
                <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
              </li>
              <li>
                <a href={whatsappHref}>WhatsApp {whatsappNumber}</a>
              </li>
              <li>
                <a href={alfredHref}>Alfred</a>
              </li>
            </ul>
          </div>
        </div>
        {/* Tres capas: neón detrás, letras en sombra con relieve, y la tinta que el reflector revela de abajo hacia arriba. */}
        <svg className="footer__wordmark" viewBox="0 0 1000 150" role="img" aria-label="NexFlow Labs">
          <defs>
            <clipPath id="wordmark-reveal">
              <rect className="footer__reveal" width="1000" height="150" />
            </clipPath>
          </defs>
          {["neon", "shade", "lit"].map((layer) => (
            <text
              key={layer}
              className={`wordmark-${layer}`}
              x="0"
              y="122"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              clipPath={layer === "lit" ? "url(#wordmark-reveal)" : undefined}
            >
              NEXFLOW LABS
            </text>
          ))}
        </svg>
        <p className="footer__legal">
          © 2026 NexFlow Labs S.A.S.{" "}
          <small className="footer__credits">
            Todos los derechos reservados. Logotipo en{" "}
            <a href="https://www.behance.net/gallery/33808280/Elianto-Free-Font">Elianto</a>, de Emanuele Papale. Tipografía{" "}
            <a href="https://www.behance.net/gallery/26132489/Nidus-Sans-Font-Download">Nidus Sans</a>, de NiDBiLD (
            <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a>).
          </small>
        </p>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <div className="home">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Alfred />
        <Projects />
        <Process />
        <Brief />
        <Zones />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <Spotlight />
      <a className="whatsapp-float glass" href={whatsappHref} aria-label="Escribir a NexFlow Labs por WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6z" />
          <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" />
        </svg>
      </a>
    </div>
  );
}
