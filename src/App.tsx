import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import type { RoutePath } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MethodPage } from './pages/MethodPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { QuotePage } from './pages/QuotePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

interface LocationState {
  path: RoutePath;
  search: string;
}

const VALID_PATHS: RoutePath[] = [
  '/',
  '/a-propos',
  '/nos-services',
  '/detail-service',
  '/nos-realisations',
  '/notre-methode',
  '/demande-de-devis',
  '/contact',
];

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'NOVA BÂT CONSTRUCTION | Entreprise Bâtiment TCE en Algérie',
  '/a-propos': 'À propos | SARL NOVA BÂT CONSTRUCTION',
  '/nos-services': 'Nos services | SARL NOVA BÂT CONSTRUCTION',
  '/detail-service': 'Détail des services | SARL NOVA BÂT CONSTRUCTION',
  '/nos-realisations': 'Nos réalisations | SARL NOVA BÂT CONSTRUCTION',
  '/notre-methode': 'Notre méthode | SARL NOVA BÂT CONSTRUCTION',
  '/demande-de-devis': 'Demande de devis | SARL NOVA BÂT CONSTRUCTION',
  '/contact': 'Contact | SARL NOVA BÂT CONSTRUCTION',
};

function parseLocation(): LocationState {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const normalizedPath = VALID_PATHS.includes(rawPath as RoutePath)
    ? (rawPath as RoutePath)
    : '/';
  return {
    path: normalizedPath,
    search: window.location.search,
  };
}

export default function App() {
  const [location, setLocation] = useState<LocationState>(() => parseLocation());

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = (VALID_PATHS.includes(url.pathname as RoutePath)
      ? url.pathname
      : '/') as RoutePath;
    const nextSearch = url.search;

    window.history.pushState({}, '', `${nextPath}${nextSearch}`);
    setLocation({ path: nextPath, search: nextSearch });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(parseLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[location.path];
  }, [location.path]);

  const searchParams = new URLSearchParams(location.search);
  const serviceParam = searchParams.get('service') || '01';
  const quoteTypeParam = searchParams.get('type') || '';

  const showFinalCta =
    location.path === '/' ||
    location.path === '/a-propos' ||
    location.path === '/nos-services' ||
    location.path === '/nos-realisations' ||
    location.path === '/notre-methode';

  const mainClassName =
    location.path === '/demande-de-devis' || location.path === '/contact' ? 'bg-light-gray' : '';

  return (
    <Layout
      currentPath={location.path}
      onNavigate={navigate}
      showFinalCta={showFinalCta}
      mainClassName={mainClassName}
    >
      {location.path === '/' && <HomePage onNavigate={navigate} />}
      {location.path === '/a-propos' && <AboutPage />}
      {location.path === '/nos-services' && <ServicesPage onNavigate={navigate} />}
      {location.path === '/detail-service' && (
        <ServiceDetailPage serviceCode={serviceParam} onNavigate={navigate} />
      )}
      {location.path === '/nos-realisations' && <PortfolioPage />}
      {location.path === '/notre-methode' && <MethodPage />}
      {location.path === '/demande-de-devis' && (
        <QuotePage initialServiceType={quoteTypeParam} />
      )}
      {location.path === '/contact' && <ContactPage />}
    </Layout>
  );
}
