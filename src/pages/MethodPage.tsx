import { ResilientImage } from '../components/ResilientImage';
import { IMAGES, PRO_SPACE_STEPS, WORKING_METHOD_STEPS } from '../data/siteData';

export function MethodPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-on-deep-black py-16 lg:py-20 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">
              NOTRE MÉTHODE
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Un accompagnement clair à chaque étape.
          </h1>
          <p className="font-body text-body-lg text-concrete-gray max-w-2xl">
            De l&apos;expression initiale de votre besoin jusqu&apos;aux finitions et à la
            présentation du résultat, chaque intervention suit une progression structurée.
          </p>
        </div>
      </section>

      {/* 6-Stage Process Timeline */}
      <section className="bg-surface py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKING_METHOD_STEPS.map((step) => (
            <article
              key={step.code}
              className="border border-concrete-gray p-8 rounded-sm flex flex-col gap-4 bg-surface"
            >
              <div className="flex items-center justify-between border-b border-concrete-gray pb-4">
                <span className="font-mono text-mono-md text-on-primary bg-primary px-3 py-1 rounded-sm tabular-nums">
                  {step.code}
                </span>
                <span className="material-symbols-outlined text-deep-black" aria-hidden="true">
                  {step.icon}
                </span>
              </div>
              <h2 className="font-headline text-headline-sm text-deep-black">{step.title}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Space Development Process */}
      <section className="bg-light-gray py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-sm uppercase text-primary">
              AMÉNAGEMENT DES ESPACES PROFESSIONNELS
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-black text-balance">
              Des espaces de travail pensés pour votre activité.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Pour les bureaux, commerces, showrooms et salles de réunion, notre approche intègre
              la conception 2D/3D, la fonctionnalité et l&apos;intégration du mobilier.
            </p>
            <ol className="flex flex-col gap-3 pt-2">
              {PRO_SPACE_STEPS.map((step) => (
                <li
                  key={step.code}
                  className="bg-surface border border-concrete-gray px-4 py-3 rounded-sm flex items-center gap-3 font-label text-label-lg text-deep-black"
                >
                  <span className="font-mono text-primary tabular-nums">{step.code}</span>
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <figure className="border border-concrete-gray rounded-sm overflow-hidden bg-surface">
              <ResilientImage
                src={IMAGES.proSpaceOffice}
                alt="Aménagement d'espace professionnel — Illustration du type de prestation"
                className="w-full aspect-video object-cover"
                fallbackLabel="Aménagement d'espace professionnel"
              />
              <figcaption className="px-4 py-3 border-t border-concrete-gray font-label text-label-sm uppercase text-on-surface-variant">
                Illustration du type de prestation
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
