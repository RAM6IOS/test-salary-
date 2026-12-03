import { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { PORTFOLIO_FILTERS, PORTFOLIO_ITEMS, type PortfolioItem } from '../data/siteData';

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeFilter));

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-on-deep-black py-16 lg:py-20 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">
              NOS RÉALISATIONS
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Découvrez notre savoir-faire en images.
          </h1>
          <p className="font-body text-body-md text-concrete-gray max-w-2xl">
            Structure de galerie conçue pour présenter les prestations de l&apos;entreprise. En
            l&apos;absence de photographies de chantier fournies, les visuels ci-dessous sont
            présentés à titre d&apos;illustration du type de prestation.
          </p>
        </div>
      </section>

      {/* Category Filters + Asymmetric Editorial Grid */}
      <section className="bg-surface py-16 lg:py-24 border-b border-concrete-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 rounded-sm font-label text-label-lg border transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-deep-black border-concrete-gray hover:border-deep-black'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div id="portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isWide = activeFilter === 'all' && item.wide;
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Agrandir : ${item.modalTitle}`}
                  className={`group border border-concrete-gray rounded-sm overflow-hidden bg-surface cursor-pointer transition-colors duration-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`${
                      isWide ? 'aspect-video' : 'aspect-[4/3]'
                    } overflow-hidden bg-light-gray`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4 border-t border-concrete-gray">
                    <div>
                      <span className="font-label text-label-sm uppercase text-primary block">
                        Illustration du type de prestation
                      </span>
                      <h2 className="font-headline text-title-lg text-deep-black">{item.title}</h2>
                    </div>
                    <span
                      className="material-symbols-outlined text-deep-black group-hover:text-primary shrink-0"
                      aria-hidden="true"
                    >
                      zoom_in
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          id="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
          className="fixed inset-0 z-50 bg-deep-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de l'image"
        >
          <div className="bg-surface border border-concrete-gray rounded-sm max-w-4xl w-full overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-concrete-gray gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-primary block">
                  Illustration du type de prestation · {selectedItem.catLabel}
                </span>
                <h3 className="font-headline text-title-lg text-deep-black">
                  {selectedItem.modalTitle}
                </h3>
              </div>
              <button
                id="lightbox-close"
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fermer l'aperçu"
                className="w-10 h-10 inline-flex items-center justify-center border border-concrete-gray rounded-sm hover:border-deep-black shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="bg-deep-black">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.modalTitle}
                className="w-full max-h-[70vh] object-contain mx-auto"
                fallbackLabel={selectedItem.modalTitle}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
