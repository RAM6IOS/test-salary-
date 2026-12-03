import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  COMMITMENTS,
  IMAGES,
  PRO_SPACE_STEPS,
  SERVICES_DATA,
  WORKING_METHOD_STEPS,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (to: string) => void;
}

const PRO_SPACES = [
  'Bureaux & Open-spaces',
  'Salles de réunion',
  'Espaces commerciaux',
  'Showrooms & Accueil',
  'Plans 2D & 3D',
  'Intégration mobilier',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [sliderValue, setSliderValue] = useState(50);

  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <>
      {/* 05. HOMEPAGE HERO SECTION */}
      <section className="relative bg-deep-black text-on-deep-black overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroArchitecture}
            alt="Architecture contemporaine en béton et verre — Illustration du type de prestation"
            className="w-full h-full object-cover"
            fallbackLabel="NOVA BÂT CONSTRUCTION"
          />
          <div className="absolute inset-0 bg-deep-black/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 lg:py-32">
          <div className="max-w-3xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-deep-black">
                SARL NOVA BÂT CONSTRUCTION — ENTREPRISE BÂTIMENT TCE
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance">
              Donnez vie à vos projets de construction et de rénovation.
            </h1>
            <p className="font-body text-body-lg text-concrete-gray max-w-prose text-pretty">
              De la construction aux travaux de finition, NOVA BÂT CONSTRUCTION vous accompagne
              dans la réalisation, la rénovation et l&apos;aménagement de vos espaces résidentiels
              et professionnels.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/demande-de-devis"
                onClick={(e) => go(e, '/demande-de-devis')}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover whitespace-nowrap"
              >
                <span>Demander un devis</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="/nos-services"
                onClick={(e) => go(e, '/nos-services')}
                className="inline-flex items-center justify-center gap-2 bg-surface text-deep-black px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-light-gray whitespace-nowrap"
              >
                <span>Découvrir nos services</span>
              </a>
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <div className="mt-14 pt-6 border-t border-dark-charcoal flex items-center justify-between gap-4">
            <a
              href="#a-propos"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('a-propos')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-concrete-gray hover:text-on-deep-black transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-title-lg text-on-deep-black"
                aria-hidden="true"
              >
                south
              </span>
              <span>Construire, rénover et transformer vos espaces</span>
            </a>
            <span className="hidden sm:inline font-mono text-mono-md text-concrete-gray">
              BOUMERDÈS · ALGÉRIE
            </span>
          </div>
        </div>
      </section>

      {/* 06. ABOUT THE COMPANY */}
      <section id="a-propos" className="bg-surface py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-primary">
                À PROPOS DE NOVA BÂT
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
              Une entreprise polyvalente au service de vos projets.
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
            <div className="pt-2">
              <a
                href="/a-propos"
                onClick={(e) => go(e, '/a-propos')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-deep-black border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-state-change"
              >
                <span>En savoir plus sur l&apos;entreprise</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-concrete-gray bg-light-gray rounded-sm overflow-hidden">
              <ResilientImage
                src={IMAGES.aboutConstruction}
                alt="Travaux de structure et d'exécution sur chantier — Illustration du type de prestation"
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Travaux TCE"
              />
              <figcaption className="px-4 py-3 bg-surface border-t border-concrete-gray flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Illustration du type de prestation
                </span>
                <span className="font-mono text-mono-md text-primary">TCE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 07. OUR SERVICES (6 Categories) */}
      <section id="services" className="bg-light-gray py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-primary">
                  NOS DOMAINES D&apos;INTERVENTION
                </span>
              </div>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
                Des solutions complètes pour vos travaux de bâtiment.
              </h2>
            </div>
            <a
              href="/nos-services"
              onClick={(e) => go(e, '/nos-services')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-deep-black hover:text-primary transition-colors duration-state-change shrink-0 whitespace-nowrap"
            >
              <span>Voir tous les services</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.code}
                className="bg-surface border border-concrete-gray rounded-sm overflow-hidden flex flex-col justify-between h-full transition-colors duration-state-change hover:border-deep-black"
              >
                <div>
                  <div className="aspect-video bg-surface-container overflow-hidden border-b border-concrete-gray">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={service.title}
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {service.code}
                      </span>
                      <h3
                        className={
                          service.code === '03'
                            ? 'font-headline text-title-lg text-deep-black'
                            : 'font-headline text-headline-sm text-deep-black'
                        }
                      >
                        {service.code === '04'
                          ? 'Faux Plafonds & Aménagement'
                          : service.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {service.homeSummary}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2">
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
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 08. PROFESSIONAL SPACE DEVELOPMENT */}
      <section className="bg-deep-black text-on-deep-black py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-deep-black">
                AMÉNAGEMENT DES ESPACES PROFESSIONNELS
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-deep-black text-balance">
              Des espaces de travail pensés pour votre activité.
            </h2>
            <p className="font-body text-body-lg text-concrete-gray max-w-prose text-pretty">
              Nous accompagnons les professionnels dans la conception et la transformation de leurs
              espaces de travail, en combinant fonctionnalité, esthétique et organisation.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {PRO_SPACES.map((space) => (
                <div
                  key={space}
                  className="border border-dark-charcoal bg-dark-charcoal/50 px-4 py-3 rounded-sm font-label text-label-lg text-on-deep-black"
                >
                  {space}
                </div>
              ))}
            </div>
            <div className="pt-4">
              <a
                href="/demande-de-devis?type=Am%C3%A9nagement%20professionnel"
                onClick={(e) =>
                  go(e, '/demande-de-devis?type=Am%C3%A9nagement%20professionnel')
                }
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover"
              >
                <span>Étudier mon espace professionnel</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <figure className="border border-dark-charcoal rounded-sm overflow-hidden">
              <ResilientImage
                src={IMAGES.proSpaceOffice}
                alt="Aménagement d'espace professionnel moderne — Illustration du type de prestation"
                className="w-full aspect-video object-cover"
                fallbackLabel="Espaces Professionnels"
              />
              <figcaption className="px-4 py-2.5 bg-dark-charcoal text-concrete-gray font-label text-label-sm uppercase">
                Illustration du type de prestation
              </figcaption>
            </figure>
            <div className="border border-dark-charcoal bg-dark-charcoal/40 p-6 rounded-sm flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-on-deep-black">
                Démarche d&apos;aménagement
              </span>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body text-body-sm text-concrete-gray">
                {PRO_SPACE_STEPS.map((step) => (
                  <li key={step.code} className="flex items-center gap-2">
                    <span className="font-mono text-on-deep-black tabular-nums">{step.code}</span>
                    <span>{step.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 10. OUR WORKING PROCESS */}
      <section className="bg-surface py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-primary">
                  NOTRE MÉTHODE
                </span>
              </div>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
                Un accompagnement clair à chaque étape.
              </h2>
            </div>
            <a
              href="/notre-methode"
              onClick={(e) => go(e, '/notre-methode')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-deep-black hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Découvrir notre méthode</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKING_METHOD_STEPS.map((step) => (
              <div
                key={step.code}
                className="border border-concrete-gray p-6 rounded-sm flex flex-col gap-3 bg-surface"
              >
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {step.code}
                </span>
                <h3 className="font-headline text-title-lg text-deep-black">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. BEFORE & AFTER INTERACTIVE SLIDER */}
      <section className="bg-light-gray py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-primary">
                AVANT &amp; APRÈS
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
              Chaque espace possède un potentiel à révéler.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Faites glisser le curseur pour comparer un espace brut avant intervention et le
              résultat après rénovation complète, revêtement de sol, faux plafond et peinture de
              finition.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="px-3 py-1 bg-surface border border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant rounded-sm">
                Exemple illustratif — Illustration du type de prestation
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              id="ba-container"
              className="relative border border-concrete-gray rounded-sm overflow-hidden bg-deep-black select-none aspect-[4/3]"
            >
              <ResilientImage
                src={IMAGES.afterRenovation}
                alt="Après rénovation — Illustration du type de prestation"
                className="w-full h-full object-cover block"
                fallbackLabel="Après rénovation"
              />
              <div
                id="ba-before-layer"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <ResilientImage
                  src={IMAGES.beforeRenovation}
                  alt="Avant rénovation — Illustration du type de prestation"
                  className="w-full h-full object-cover block"
                  fallbackLabel="Avant rénovation"
                />
              </div>
              <div
                id="ba-divider"
                className="absolute inset-y-0 w-0.5 bg-primary pointer-events-none"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center border-2 border-surface">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    compare_arrows
                  </span>
                </div>
              </div>
              <span className="absolute top-4 left-4 bg-deep-black/85 text-on-deep-black px-3 py-1 font-label text-label-sm uppercase rounded-sm pointer-events-none">
                Avant
              </span>
              <span className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 font-label text-label-sm uppercase rounded-sm pointer-events-none">
                Après
              </span>
              <input
                id="ba-slider"
                type="range"
                min={5}
                max={95}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="Curseur de comparaison avant et après rénovation"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. WHY CHOOSE NOVA BÂT */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-primary">
                NOS ENGAGEMENTS
              </span>
            </div>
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
