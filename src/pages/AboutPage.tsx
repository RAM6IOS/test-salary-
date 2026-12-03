import { ResilientImage } from '../components/ResilientImage';
import { COMMITMENTS, IMAGES } from '../data/siteData';

export function AboutPage() {
  return (
    <>
      {/* Page Banner */}
      <section className="bg-deep-black text-on-deep-black py-16 lg:py-20 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">
              À PROPOS DE NOVA BÂT
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Une entreprise polyvalente au service de vos projets.
          </h1>
          <p className="font-body text-body-lg text-concrete-gray max-w-2xl">
            SARL NOVA BÂT CONSTRUCTION — Entreprise Bâtiment Tous Corps d&apos;État basée à
            Boumerdès, Algérie.
          </p>
        </div>
      </section>

      {/* Company Description & Visuals */}
      <section className="bg-surface py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg text-deep-black">
              Construire, rénover et transformer vos espaces.
            </h2>
            <div className="flex flex-col gap-4 font-body text-body-md text-on-surface-variant text-pretty">
              <p>
                SARL NOVA BÂT CONSTRUCTION est une entreprise spécialisée dans les travaux de
                bâtiment tous corps d&apos;état, la rénovation, les travaux de finition et
                l&apos;aménagement des espaces.
              </p>
              <p>
                L&apos;entreprise propose des prestations adaptées aux besoins des particuliers et
                des professionnels, depuis les travaux de construction et de rénovation jusqu&apos;aux
                solutions de revêtement, de décoration et d&apos;aménagement intérieur.
              </p>
              <p>
                Son offre couvre plusieurs spécialités du bâtiment, permettant d&apos;accompagner
                différents types de projets résidentiels et professionnels.
              </p>
            </div>

            <div className="border-t border-concrete-gray pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-light-gray border border-concrete-gray rounded-sm flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-primary">Clientèle</span>
                <span className="font-headline text-title-lg text-deep-black">
                  Particuliers &amp; Professionnels
                </span>
              </div>
              <div className="p-4 bg-light-gray border border-concrete-gray rounded-sm flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-primary">Localisation</span>
                <span className="font-headline text-title-lg text-deep-black">
                  Boumerdès, Algérie
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="sm:col-span-2 border border-concrete-gray rounded-sm overflow-hidden bg-light-gray">
              <ResilientImage
                src={IMAGES.aboutConstruction}
                alt="Exécution de travaux de bâtiment — Illustration du type de prestation"
                className="w-full aspect-video object-cover"
                fallbackLabel="Travaux de bâtiment"
              />
              <figcaption className="px-4 py-2.5 bg-surface border-t border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant">
                Illustration du type de prestation
              </figcaption>
            </figure>
            <figure className="border border-concrete-gray rounded-sm overflow-hidden bg-light-gray">
              <ResilientImage
                src={IMAGES.servicePeinture}
                alt="Travaux de finition intérieure — Illustration du type de prestation"
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Finition intérieure"
              />
              <figcaption className="px-3 py-2 bg-surface border-t border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant">
                Illustration du type de prestation
              </figcaption>
            </figure>
            <figure className="border border-concrete-gray rounded-sm overflow-hidden bg-light-gray">
              <ResilientImage
                src={IMAGES.serviceEpoxy}
                alt="Revêtements et sols techniques — Illustration du type de prestation"
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Sols techniques"
              />
              <figcaption className="px-3 py-2 bg-surface border-t border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant">
                Illustration du type de prestation
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Nos Engagements */}
      <section className="bg-light-gray py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">NOS ENGAGEMENTS</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
              Une approche professionnelle pour chaque projet.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMITMENTS.map((item) => (
              <article
                key={item.code}
                className="bg-surface border border-concrete-gray p-6 rounded-sm flex flex-col gap-4"
              >
                <header className="flex items-center justify-between border-b border-concrete-gray pb-3">
                  <h3 className="font-headline text-title-lg text-deep-black">{item.title}</h3>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {item.code}
                  </span>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
