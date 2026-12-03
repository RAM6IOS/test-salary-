import { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';

interface QuotePageProps {
  initialServiceType?: string;
}

const SERVICE_OPTIONS = [
  'Construction',
  'Gros œuvre',
  'Rénovation',
  'Réhabilitation',
  'Résine époxy',
  'Revêtement de sol',
  'Faux plafond',
  'Peinture',
  'Étanchéité',
  'Aménagement intérieur',
  'Aménagement professionnel',
  'Plomberie',
  'Électricité',
  'Autre',
];

const BUILDING_OPTIONS = [
  'Maison',
  'Appartement',
  'Villa',
  'Bureau',
  'Commerce',
  'Local professionnel',
  'Bâtiment industriel',
  'Autre',
];

interface FieldErrors {
  name?: boolean;
  phone?: boolean;
  email?: boolean;
  service?: boolean;
  building?: boolean;
  location?: boolean;
  desc?: boolean;
}

export function QuotePage({ initialServiceType = '' }: QuotePageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(initialServiceType) ? initialServiceType : ''
  );
  const [building, setBuilding] = useState('');
  const [location, setLocation] = useState('');
  const [surface, setSurface] = useState('');
  const [budget, setBudget] = useState('');
  const [delay, setDelay] = useState('');
  const [desc, setDesc] = useState('');
  const [photosCount, setPhotosCount] = useState(0);
  const [docsCount, setDocsCount] = useState(0);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const errBannerRef = useRef<HTMLDivElement>(null);
  const okBannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialServiceType && SERVICE_OPTIONS.includes(initialServiceType)) {
      setService(initialServiceType);
    }
  }, [initialServiceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrorBanner(false);
    setShowSuccessBanner(false);

    const nextErrors: FieldErrors = {
      name: name.trim().length < 2,
      phone: !/^[+\d\s().-]{8,}$/.test(phone.trim()),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      service: service === '',
      building: building === '',
      location: location.trim().length < 2,
      desc: desc.trim().length < 10,
    };

    setErrors(nextErrors);
    const hasErrors = Object.values(nextErrors).some(Boolean);

    if (hasErrors) {
      setShowErrorBanner(true);
      setTimeout(() => {
        errBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 0);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setShowSuccessBanner(true);
      setTimeout(() => {
        okBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 0);
    }, 500);
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-on-deep-black py-16 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">
              PARLONS DE VOTRE PROJET
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Recevez une proposition adaptée à vos besoins.
          </h1>
          <p className="font-body text-body-lg text-concrete-gray max-w-2xl">
            Décrivez votre projet et notre équipe pourra étudier votre demande afin de vous
            orienter vers les prestations appropriées.
          </p>
        </div>
      </section>

      {/* Quotation Form + Direct Contact Sidebar */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-surface border border-concrete-gray rounded-sm p-6 md:p-10">
            <form id="quote-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
              {/* Error Banner */}
              {showErrorBanner && (
                <div
                  ref={errBannerRef}
                  id="form-error-banner"
                  className="bg-error-container text-on-error-container border border-error p-4 rounded-sm flex items-start gap-3"
                  role="alert"
                >
                  <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                    error
                  </span>
                  <p className="font-body text-body-md">
                    Veuillez vérifier les champs obligatoires signalés ci-dessous avant
                    d&apos;envoyer votre demande.
                  </p>
                </div>
              )}

              {/* Success Banner */}
              {showSuccessBanner && (
                <div
                  ref={okBannerRef}
                  id="form-success-banner"
                  className="bg-success-container text-on-success-container border border-success p-6 rounded-sm flex flex-col gap-2"
                  role="status"
                >
                  <div className="flex items-center gap-2 font-headline text-title-lg">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Demande de devis enregistrée</span>
                  </div>
                  <p className="font-body text-body-md">
                    Vos informations pour le projet ({service} — {building}, {location}) ont bien
                    été validées. Pour un traitement direct et immédiat, contactez-nous par
                    téléphone au <strong>{COMPANY_INFO.phoneDisplay}</strong>, sur WhatsApp ou par
                    e-mail à <strong>{COMPANY_INFO.email}</strong>.
                  </p>
                </div>
              )}

              {/* 1. Informations personnelles */}
              <fieldset className="flex flex-col gap-5">
                <legend className="font-headline text-headline-sm text-deep-black border-b border-concrete-gray pb-3 w-full">
                  01 · Informations personnelles
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">Nom complet *</span>
                    <input
                      type="text"
                      id="q-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom et prénom"
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.name ? 'border-error' : 'border-concrete-gray'
                      }`}
                    />
                    {errors.name && (
                      <span className="font-body text-body-sm text-error">
                        Ce champ est obligatoire.
                      </span>
                    )}
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Numéro de téléphone *
                    </span>
                    <input
                      type="tel"
                      id="q-phone"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0770 00 00 00"
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.phone ? 'border-error' : 'border-concrete-gray'
                      }`}
                    />
                    {errors.phone && (
                      <span className="font-body text-body-sm text-error">
                        Veuillez saisir un numéro de téléphone valide.
                      </span>
                    )}
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Adresse e-mail *
                    </span>
                    <input
                      type="email"
                      id="q-email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.dz"
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.email ? 'border-error' : 'border-concrete-gray'
                      }`}
                    />
                    {errors.email && (
                      <span className="font-body text-body-sm text-error">
                        Veuillez saisir une adresse e-mail valide.
                      </span>
                    )}
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Nom de l&apos;entreprise (facultatif)
                    </span>
                    <input
                      type="text"
                      id="q-company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Raison sociale"
                      className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                    />
                  </label>
                </div>
              </fieldset>

              {/* 2. Informations sur le projet */}
              <fieldset className="flex flex-col gap-5">
                <legend className="font-headline text-headline-sm text-deep-black border-b border-concrete-gray pb-3 w-full">
                  02 · Informations sur le projet
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Type de prestation *
                    </span>
                    <select
                      id="q-service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.service ? 'border-error' : 'border-concrete-gray'
                      }`}
                    >
                      <option value="">Sélectionner une prestation</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span className="font-body text-body-sm text-error">
                        Veuillez sélectionner un type de prestation.
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Type de bâtiment *
                    </span>
                    <select
                      id="q-building"
                      required
                      value={building}
                      onChange={(e) => setBuilding(e.target.value)}
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.building ? 'border-error' : 'border-concrete-gray'
                      }`}
                    >
                      <option value="">Sélectionner un type de bâtiment</option>
                      {BUILDING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.building && (
                      <span className="font-body text-body-sm text-error">
                        Veuillez sélectionner un type de bâtiment.
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Localisation du projet *
                    </span>
                    <input
                      type="text"
                      id="q-location"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Commune / Wilaya (ex. Boumerdès)"
                      className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                        errors.location ? 'border-error' : 'border-concrete-gray'
                      }`}
                    />
                    {errors.location && (
                      <span className="font-body text-body-sm text-error">
                        Veuillez indiquer la localisation du projet.
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Surface approximative (m²)
                    </span>
                    <input
                      type="text"
                      id="q-surface"
                      value={surface}
                      onChange={(e) => setSurface(e.target.value)}
                      placeholder="Ex. 120 m²"
                      className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Budget estimatif (facultatif)
                    </span>
                    <input
                      type="text"
                      id="q-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="Ex. Fourchette en DZD"
                      className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-black">
                      Délai souhaité (facultatif)
                    </span>
                    <input
                      type="text"
                      id="q-delay"
                      value={delay}
                      onChange={(e) => setDelay(e.target.value)}
                      placeholder="Ex. Dès que possible / 2 mois"
                      className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                    />
                  </label>
                </div>
              </fieldset>

              {/* 3. Description & Pièces jointes */}
              <fieldset className="flex flex-col gap-5">
                <legend className="font-headline text-headline-sm text-deep-black border-b border-concrete-gray pb-3 w-full">
                  03 · Description et pièces jointes
                </legend>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-black">
                    Description détaillée du projet *
                  </span>
                  <textarea
                    id="q-desc"
                    rows={5}
                    required
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Précisez la nature des travaux, l'état actuel des lieux et vos attentes..."
                    className={`w-full bg-surface border rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black ${
                      errors.desc ? 'border-error' : 'border-concrete-gray'
                    }`}
                  />
                  {errors.desc && (
                    <span className="font-body text-body-sm text-error">
                      Veuillez décrire votre projet (au moins 10 caractères).
                    </span>
                  )}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2 border border-dashed border-concrete-gray bg-light-gray p-4 rounded-sm cursor-pointer hover:border-deep-black">
                    <span className="font-label text-label-lg text-deep-black flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary" aria-hidden="true">
                        add_a_photo
                      </span>
                      <span>Upload de photos</span>
                    </span>
                    <span id="photos-label" className="font-body text-body-sm text-on-surface-variant">
                      {photosCount > 0
                        ? `${photosCount} fichier(s) sélectionné(s)`
                        : 'Formats JPG, PNG (optionnel)'}
                    </span>
                    <input
                      type="file"
                      id="q-photos"
                      multiple
                      accept="image/*"
                      onChange={(e) => setPhotosCount(e.target.files?.length || 0)}
                      className="sr-only"
                    />
                  </label>

                  <label className="flex flex-col gap-2 border border-dashed border-concrete-gray bg-light-gray p-4 rounded-sm cursor-pointer hover:border-deep-black">
                    <span className="font-label text-label-lg text-deep-black flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary" aria-hidden="true">
                        upload_file
                      </span>
                      <span>Upload de plans ou documents</span>
                    </span>
                    <span id="docs-label" className="font-body text-body-sm text-on-surface-variant">
                      {docsCount > 0
                        ? `${docsCount} document(s) sélectionné(s)`
                        : 'PDF, DWG, DOC (optionnel)'}
                    </span>
                    <input
                      type="file"
                      id="q-docs"
                      multiple
                      accept=".pdf,.doc,.docx,.dwg,image/*"
                      onChange={(e) => setDocsCount(e.target.files?.length || 0)}
                      className="sr-only"
                    />
                  </label>
                </div>
              </fieldset>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  id="q-submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-sm font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-70 whitespace-nowrap"
                >
                  <span>{submitting ? 'Vérification en cours...' : 'Envoyer ma demande'}</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <span className="font-body text-body-sm text-on-surface-variant">
                  * Champs obligatoires
                </span>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-deep-black text-on-deep-black p-8 rounded-sm flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-on-deep-black">
                Contact direct
              </span>
              <h2 className="font-headline text-headline-md text-on-deep-black">
                Échangeons directement sur votre projet.
              </h2>
              <p className="font-body text-body-md text-concrete-gray">
                Vous préférez nous appeler ou envoyer vos photos directement sur WhatsApp ?
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 bg-dark-charcoal px-4 py-3 rounded-sm hover:bg-outline transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-on-deep-black" aria-hidden="true">
                    call
                  </span>
                  <span className="font-mono text-mono-md tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-3 rounded-sm font-label text-label-lg hover:bg-primary-hover"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                  <span>Discuter sur WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-3 bg-dark-charcoal px-4 py-3 rounded-sm hover:bg-outline transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-on-deep-black" aria-hidden="true">
                    mail
                  </span>
                  <span className="font-body text-body-sm">{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="bg-surface border border-concrete-gray p-6 rounded-sm flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">Adresse</span>
              <p className="font-body text-body-md text-deep-black">{COMPANY_INFO.name}</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {COMPANY_INFO.address}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
