import { ResilientImage } from '../components/ResilientImage';
import { SERVICES_DATA } from '../data/siteData';

interface ServicesPageProps {
  onNavigate: (to: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-on-deep-black py-16 lg:py-20 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">
              NOS DOMAINES D&apos;INTERVENTION
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Des solutions complètes pour vos travaux de bâtiment.
          </h1>
          <p className="font-body text-body-md text-concrete-gray max-w-2xl">
            Catégories présentées à partir des communications publiques de l&apos;entreprise. La
            disponibilité et le périmètre exact de chaque prestation sont étudiés lors de
            l&apos;analyse de votre projet.
          </p>
        </div>
      </section>

      {/* 6 Services Editorial Sections */}
      <section className="bg-light-gray py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.code}
              className="bg-surface border border-concrete-gray rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 bg-surface-container">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full min-h-64 object-cover"
                  fallbackLabel={service.title}
                />
              </div>
              <div className="lg:col-span-7 p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-md text-primary bg-light-gray px-2.5 py-1 border border-concrete-gray rounded-sm tabular-nums">
                      {service.code}
                    </span>
                    <h2 className="font-headline text-headline-md text-deep-black">
                      {service.title}
                    </h2>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body text-body-md text-on-surface-variant">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-concrete-gray flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`/detail-service?service=${service.code}`}
                    onClick={(e) => go(e, `/detail-service?service=${service.code}`)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover"
                  >
                    <span>Découvrir ce service</span>
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <span className="font-label text-label-sm uppercase text-outline">
                    Illustration du type de prestation
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
