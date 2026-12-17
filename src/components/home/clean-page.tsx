import {
  alfredHref,
  contactEmail,
  location,
  projects,
  services,
  supportEmail,
  whatsappHref,
  whatsappNumber,
  workSteps,
} from "@/data/home";

// Opción limpia: pocas secciones, mucho espacio y una sola acción por bloque
// (patrones de estudios minimalistas: índice numerado de trabajos, lista corta de servicios, cierre de una línea).

const core = services.filter((item) => !item.slug.startsWith("ia-"));
const ai = services.filter((item) => item.slug.startsWith("ia-"));

const aiNames = ai.map((item, index) => {
  const name = item.name.replace(/ (con|de) IA$/, "");
  return index ? name.charAt(0).toLowerCase() + name.slice(1) : name;
});
const aiLine = `${aiNames.slice(0, -1).join(", ")} y ${aiNames.at(-1)}, con IA.`;

const work = [
  { name: "Alfred", kind: "Carta QR para restaurantes, cafés y bares", href: alfredHref, label: "alfred.nexflowlabs.co" },
  ...projects.map((item) => ({ name: item.name, kind: item.kind, href: item.href, label: item.domain })),
];

export function CleanPage() {
  return (
    <div className="clean">
      <header className="clean__nav clean__wrap">
        <a className="clean__brand" href="#inicio" aria-label="NexFlow Labs, inicio">
          NexFlow Labs
        </a>
        <nav className="clean__links" aria-label="Navegación principal">
          <a href="#trabajo">Trabajo</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="clean__hero clean__wrap" id="inicio" aria-labelledby="hero-title">
          <p className="clean__label">Mosquera, Cundinamarca</p>
          <h1 id="hero-title">Software a la medida para negocios de la Sabana.</h1>
          <p className="clean__lead">Sitios web, aplicaciones, soluciones con IA y soporte técnico para pymes, empresas medianas y startups.</p>
          <div className="clean__actions">
            <a className="clean__button" href={whatsappHref}>
              Escríbanos por WhatsApp
            </a>
            <a className="clean__textlink" href={`mailto:${contactEmail}`}>
              o al correo {contactEmail}
            </a>
          </div>
        </section>

        <section className="clean__section clean__wrap" id="trabajo" aria-labelledby="work-title">
          <h2 className="clean__label" id="work-title">
            Trabajo
          </h2>
          <ol className="clean__index">
            {work.map((item, index) => (
              <li key={item.name}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="clean__num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="clean__name">{item.name}</span>
                  <span className="clean__kind">{item.kind}</span>
                  <span className="clean__arrow" aria-hidden="true">
                    ↗
                  </span>
                  <span className="sr-only">(abre {item.label})</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="clean__section clean__wrap" id="servicios" aria-labelledby="services-title">
          <h2 className="clean__label" id="services-title">
            Servicios
          </h2>
          <div className="clean__services">
            {core.map((item) => (
              <div key={item.slug}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            ))}
            <div>
              <h3>Inteligencia artificial</h3>
              <p>{aiLine}</p>
            </div>
          </div>
        </section>

        <section className="clean__section clean__wrap" aria-labelledby="process-title">
          <h2 className="clean__label" id="process-title">
            Cómo trabajamos
          </h2>
          <ol className="clean__steps">
            {workSteps.map((step) => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="clean__closing clean__wrap" id="contacto" aria-labelledby="closing-title">
          <h2 id="closing-title">Hablemos de su proyecto.</h2>
          <ul className="clean__contact">
            <li>
              <a href={whatsappHref}>WhatsApp {whatsappNumber}</a>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </li>
            <li>
              ¿Ya es cliente? <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="clean__footer clean__wrap">
        <p>
          © 2026 NexFlow Labs S.A.S. · {location}, Colombia
        </p>
        <p className="clean__credits">
          Logotipo en <a href="https://www.behance.net/gallery/33808280/Elianto-Free-Font">Elianto</a>, de Emanuele Papale.
        </p>
      </footer>
    </div>
  );
}
