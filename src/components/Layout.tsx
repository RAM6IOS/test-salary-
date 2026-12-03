import { useEffect, useState, type ReactNode } from 'react';
import { COMPANY_INFO, IMAGES, SERVICES_DATA, type RoutePath } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (to: string) => void;
  showFinalCta?: boolean;
  mainClassName?: string;
  children: ReactNode;
}

const NAV_LINKS: { path: RoutePath; label: string }[] = [
  { path: '/', label: 'Accueil' },
  { path: '/a-propos', label: 'À propos' },
  { path: '/nos-services', label: 'Nos services' },
  { path: '/nos-realisations', label: 'Réalisations' },
  { path: '/notre-methode', label: 'Notre méthode' },
  { path: '/contact', label: 'Contact' },
];

export function Layout({
  currentPath,
  onNavigate,
  showFinalCta = false,
  mainClassName = '',
  children,
}: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(to);
  };

  const isServicesActive = currentPath === '/nos-services' || currentPath === '/detail-service';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header */}
      <header
        id="site-header"
        className="sticky top-0 z-50 bg-surface border-b border-concrete-gray transition-colors duration-state-change"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label="Accueil NOVA BÂT CONSTRUCTION"
          >
            <ResilientImage
              src={IMAGES.logo}
              alt="SARL NOVA BÂT CONSTRUCTION — Entreprise Bâtiment TCE"
              className="h-12 md:h-14 w-auto object-contain"
              fallbackLabel="NOVA BÂT"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.path === '/nos-services' ? isServicesActive : currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'font-label text-label-lg text-primary border-b-2 border-primary py-1 whitespace-nowrap shrink-0'
                      : 'font-label text-label-lg text-deep-black hover:text-primary transition-colors duration-state-change py-1 whitespace-nowrap shrink-0'
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/demande-de-devis"
              onClick={(e) => handleLinkClick(e, '/demande-de-devis')}
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              Demander un devis
            </a>

            <button
              id="mobile-menu-open"
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-surface text-deep-black border border-concrete-gray rounded-sm transition-colors duration-state-change hover:border-deep-black"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
        >
          <div
            id="mobile-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-deep-black/70"
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-surface border-l border-concrete-gray p-6 flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-concrete-gray pb-4">
                <ResilientImage
                  src={IMAGES.logo}
                  alt="NOVA BÂT CONSTRUCTION"
                  className="h-10 w-auto object-contain"
                  fallbackLabel="NOVA BÂT"
                />
                <button
                  id="mobile-menu-close"
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Fermer le menu"
                  className="inline-flex items-center justify-center w-11 h-11 bg-surface text-deep-black border border-concrete-gray rounded-sm"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav className="flex flex-col gap-2" aria-label="Navigation mobile">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.path === '/nos-services' ? isServicesActive : currentPath === item.path;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className={
                        isActive
                          ? 'px-4 py-3 font-label text-label-lg text-primary bg-light-gray border-l-2 border-primary'
                          : 'px-4 py-3 font-label text-label-lg text-deep-black hover:bg-light-gray'
                      }
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>
            <div className="pt-6 border-t border-concrete-gray flex flex-col gap-3">
              <a
                href="/demande-de-devis"
                onClick={(e) => handleLinkClick(e, '/demande-de-devis')}
                className="w-full inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-primary-hover"
              >
                Demander un devis
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-deep-black text-on-deep-black px-6 py-3.5 rounded-sm font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp : {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${mainClassName}`}>{children}</main>

      {/* Final CTA Section */}
      {showFinalCta && (
        <section className="bg-primary text-on-primary py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance">
                Votre prochain projet commence ici.
              </h2>
              <p className="font-body text-body-lg text-on-primary/90 text-pretty">
                Vous envisagez des travaux de construction, de rénovation ou d&apos;aménagement ?
                Présentez-nous votre projet et échangeons sur vos besoins.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="/demande-de-devis"
                onClick={(e) => handleLinkClick(e, '/demande-de-devis')}
                className="inline-flex items-center justify-center gap-2 bg-deep-black text-on-deep-black px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-dark-charcoal whitespace-nowrap"
              >
                <span>Demander un devis</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 bg-surface text-deep-black px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-light-gray whitespace-nowrap"
              >
                <span>Nous contacter</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Dark Footer */}
      <footer className="bg-deep-black text-on-deep-black border-t border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <div className="bg-surface p-3 rounded-sm inline-block w-fit">
              <ResilientImage
                src={IMAGES.logo}
                alt="SARL NOVA BÂT CONSTRUCTION"
                className="h-12 w-auto object-contain"
                fallbackLabel="NOVA BÂT"
              />
            </div>
            <p className="font-body text-body-sm text-concrete-gray text-pretty">
              NOVA BÂT CONSTRUCTION vous accompagne dans vos travaux de bâtiment, rénovation,
              revêtements et aménagements professionnels.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-concrete-gray">Navigation</h3>
            <nav
              className="flex flex-col gap-2 font-body text-body-sm text-concrete-gray"
              aria-label="Liens de pied de page"
            >
              <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-on-deep-black">
                Accueil
              </a>
              <a
                href="/a-propos"
                onClick={(e) => handleLinkClick(e, '/a-propos')}
                className="hover:text-on-deep-black"
              >
                À propos
              </a>
              <a
                href="/nos-services"
                onClick={(e) => handleLinkClick(e, '/nos-services')}
                className="hover:text-on-deep-black"
              >
                Nos services
              </a>
              <a
                href="/nos-realisations"
                onClick={(e) => handleLinkClick(e, '/nos-realisations')}
                className="hover:text-on-deep-black"
              >
                Nos réalisations
              </a>
              <a
                href="/notre-methode"
                onClick={(e) => handleLinkClick(e, '/notre-methode')}
                className="hover:text-on-deep-black"
              >
                Notre méthode
              </a>
              <a
                href="/demande-de-devis"
                onClick={(e) => handleLinkClick(e, '/demande-de-devis')}
                className="hover:text-on-deep-black"
              >
                Demande de devis
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="hover:text-on-deep-black"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-concrete-gray">Nos Services</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-concrete-gray">
              {SERVICES_DATA.map((service) => (
                <li key={service.code}>
                  <a
                    href={`/detail-service?service=${service.code}`}
                    onClick={(e) => handleLinkClick(e, `/detail-service?service=${service.code}`)}
                    className="hover:text-on-deep-black"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-concrete-gray">Contact</h3>
            <div className="flex flex-col gap-2.5 font-body text-body-sm text-concrete-gray">
              <p>{COMPANY_INFO.address}</p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="hover:text-on-deep-black font-mono text-mono-md tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a href={COMPANY_INFO.emailHref} className="hover:text-on-deep-black">
                {COMPANY_INFO.email}
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase hover:bg-primary-hover whitespace-nowrap"
                >
                  WhatsApp
                </a>
                <a
                  href={COMPANY_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-dark-charcoal text-on-deep-black rounded-sm font-label text-label-sm uppercase hover:bg-outline whitespace-nowrap"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-dark-charcoal">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-concrete-gray">
            <p>© 2026 {COMPANY_INFO.name}. Tous droits réservés.</p>
            <p>Entreprise Bâtiment Tous Corps d&apos;État — Boumerdès</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
