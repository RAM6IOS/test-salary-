import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_INFO, SERVICES_DATA } from '../data/siteData';

interface ServiceDetailPageProps {
  serviceCode: string;
  onNavigate: (to: string) => void;
}

export function ServiceDetailPage({ serviceCode, onNavigate }: ServiceDetailPageProps) {
  const activeService =
    SERVICES_DATA.find((s) => s.code === serviceCode) || SERVICES_DATA[0];

  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <>
      {/* Contextual Breadcrumb + Category Switcher */}
      <section className="bg-light-gray border-b border-concrete-gray py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-5">
          <div className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
            <a
              href="/nos-services"
              onClick={(e) => go(e, '/nos-services')}
              className="inline-flex items-center gap-1 hover:text-primary font-label text-label-lg text-deep-black"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
              <span>Nos services</span>
            </a>
            <span aria-hidden="true">/</span>
            <span id="breadcrumb-title" className="text-primary font-label text-label-lg">
              {activeService.title}
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Sélectionner une catégorie de service"
          >
            {SERVICES_DATA.map((service) => {
              const isActive = service.code === activeService.code;
              return (
                <button
                  key={service.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onNavigate(`/detail-service?service=${service.code}`)}
                  className={`px-4 py-2 rounded-sm font-label text-label-lg border transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-deep-black border-concrete-gray hover:border-deep-black'
                  }`}
                >
                  {service.tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reusable Service Detail Content */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span
                id="detail-number"
                className="font-mono text-mono-md text-on-primary bg-primary px-3 py-1 rounded-sm tabular-nums"
              >
                {activeService.code}
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                FICHE TECHNIQUE PRESTATION
              </span>
            </div>
            <h1
              id="detail-title"
              className="font-display text-display-md-mobile md:text-display-lg text-deep-black text-balance"
            >
              {activeService.title}
            </h1>
            <p
              id="detail-desc"
              className="font-body text-body-lg text-on-surface-variant text-pretty"
            >
              {activeService.detailDesc}
            </p>

            <div className="border border-concrete-gray bg-light-gray p-6 rounded-sm flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-deep-black">
                Prestations incluses dans cette catégorie
              </h2>
              <ul
                id="detail-list"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-md text-deep-black"
              >
                {activeService.detailItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                id="detail-quote-link"
                href={`/demande-de-devis?type=${encodeURIComponent(activeService.quoteType)}`}
                onClick={(e) =>
                  go(
                    e,
                    `/demande-de-devis?type=${encodeURIComponent(activeService.quoteType)}`
                  )
                }
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-7 py-3.5 rounded-sm font-label text-label-lg hover:bg-primary-hover whitespace-nowrap"
              >
                <span>Demander un devis pour ce service</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-deep-black text-on-deep-black px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-dark-charcoal whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Échanger sur WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <figure className="border border-concrete-gray rounded-sm overflow-hidden bg-light-gray">
              <ResilientImage
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel={activeService.title}
              />
              <figcaption className="px-4 py-3 bg-surface border-t border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant">
                Illustration du type de prestation
              </figcaption>
            </figure>

            <div className="border border-concrete-gray p-6 rounded-sm bg-surface flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">Informations</span>
              <p className="font-body text-body-sm text-on-surface-variant">
                Cette fiche présente les prestations issues des communications publiques de SARL NOVA
                BÂT CONSTRUCTION. Chaque projet fait l&apos;objet d&apos;une étude spécifique après
                prise de contact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
