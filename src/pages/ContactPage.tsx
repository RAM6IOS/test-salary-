import { useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-on-deep-black py-16 border-b border-dark-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-deep-black">CONTACT</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance max-w-3xl">
            Contactez notre équipe
          </h1>
          <p className="font-body text-body-lg text-concrete-gray max-w-2xl">
            SARL NOVA BÂT CONSTRUCTION — Entreprise bâtiment tous corps d&apos;état à Boumerdès,
            Algérie.
          </p>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface border border-concrete-gray p-8 rounded-sm flex flex-col gap-6">
              <div>
                <span className="font-label text-label-sm uppercase text-primary">
                  Coordonnées officielles
                </span>
                <h2 className="font-headline text-headline-md text-deep-black mt-1">
                  {COMPANY_INFO.name}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Entreprise bâtiment tous corps d&apos;état.
                </p>
              </div>

              <div className="flex flex-col gap-4 border-t border-concrete-gray pt-6">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      Adresse
                    </span>
                    <p className="font-body text-body-md text-deep-black">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      Téléphone
                    </span>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono text-mono-md text-deep-black hover:text-primary tabular-nums"
                    >
                      {COMPANY_INFO.phoneFullDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      Adresse e-mail
                    </span>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="font-body text-body-md text-deep-black hover:text-primary"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-3 rounded-sm font-label text-label-lg hover:bg-primary-hover whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-deep-black text-on-deep-black px-5 py-3 rounded-sm font-label text-label-lg hover:bg-dark-charcoal whitespace-nowrap"
                >
                  <span>Facebook</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>

            {/* Location Block */}
            <div className="bg-deep-black text-on-deep-black border border-dark-charcoal p-8 rounded-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-on-deep-black">
                  Localisation
                </span>
                <span className="material-symbols-outlined text-on-deep-black" aria-hidden="true">
                  map
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-deep-black">
                Oued Tatarige, Boumerdès
              </h3>
              <p className="font-body text-body-sm text-concrete-gray">
                Coopérative Echourouk, Oued Tatarige, Boumerdès, Algérie — Interventions sur
                Boumerdès et les wilayas avoisinantes.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-surface border border-concrete-gray p-6 md:p-10 rounded-sm">
            <h2 className="font-headline text-headline-md text-deep-black mb-2">
              Envoyer un message
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Pour toute question générale ou prise de rendez-vous, complétez les champs ci-dessous.
            </p>

            {submitted && (
              <div
                id="c-success"
                className="mb-6 bg-success-container text-on-success-container border border-success p-4 rounded-sm font-body text-body-md"
                role="status"
              >
                Votre message a bien été enregistré. Pour un échange immédiat, appelez le{' '}
                <strong>{COMPANY_INFO.phoneDisplay}</strong> ou écrivez à{' '}
                <strong>{COMPANY_INFO.email}</strong>.
              </div>
            )}

            <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-black">Nom complet *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-black">Téléphone *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0770 00 00 00"
                    className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-black">Adresse e-mail *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@exemple.dz"
                  className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-black">Objet</span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex. Demande de renseignements"
                  className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-black">Message *</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Votre message..."
                  className="w-full bg-surface border border-concrete-gray rounded-sm px-4 py-3 font-body text-body-md text-deep-black focus:border-deep-black focus:ring-1 focus:ring-deep-black"
                />
              </label>
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-3.5 rounded-sm font-label text-label-lg hover:bg-primary-hover whitespace-nowrap"
                >
                  <span>Contactez notre équipe</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
