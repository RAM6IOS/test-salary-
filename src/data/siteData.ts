export type RoutePath =
  | '/'
  | '/a-propos'
  | '/nos-services'
  | '/detail-service'
  | '/nos-realisations'
  | '/notre-methode'
  | '/demande-de-devis'
  | '/contact';

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAHhh3pItyut8S7ob1s0JdbXNSKfyY3Qf_qtKAgehlXWjy-on2D0X8HGNHUlQzsnqVgH7hEnkyq0SdGj0yyXce3K6wefQeymiPFNpa7wjETBYJMGzJYXtk6mA2HbG6b3eHUn2SXpZ0T9_FU0wrveiQLGldgbm4IsLMIBtufmnYiM1CojyWLPIrUOnwJ1PdsSZEgFksEqdFYhWjXyHOhVkl2IyG6iD_QnSXoZRtB8X975K8jPpaYwedH',
  heroArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrANMrtEtja7Wa-_a8KCHdMy-ftEUmK7Mr81hUklifRbYax1zFT7C0cgY5AYYgdm4oNYGqxQxP9L9t88Tgz5m7lo454u0hO4M7lDdxYxmgSn18VnADe19Fga7wrRfM5iv84WwD39BmjpbHgl6GQRCFzgimasNZJcd_i78DkI_WOC6JPkoG6x_CCtuKDe-mhPZ3e95tDRCB6srxICzjPZRCOepcyGgFcLc6tw8HLpb1DtKh5Dl1YqkqtI4MvC',
  aboutConstruction:
    'https://lh3.googleusercontent.com/aida/ALJJyrDlHJM2iNRROZp6IzXgT3Raubp8wWASqEUCQjP3-ZBtTzvr0rH5BJU3Je7OkySLSf3JP2G29Fg9awuyTrEBY3KPqvhv5CEs_r9j-cKr8St5q2NQZzpaq0wk6LtrUvSM_glyCcWbRVP1ZcOPhbv-ypbwAPDmUNyg8f2avLJu51GQWmu2THDSfhz_RVmkAOcFF4LX2RP7QZz4iLiZ_zpojlewK96MB8ss_B-DIS_U3QlF3r0m9XzhWDqXRTCfEg',
  serviceGrosOeuvre:
    'https://lh3.googleusercontent.com/aida/ALJJyrCon5U7o_ZDk6VJ0L9cphD4Wij17v0de7T92F43XgX9lu0xu_BRpL3FNXFP5NSI9JzT_vCgo57b6O06zFqBBQFSPiI8tZkgQSgpHulTqqyQFZusq6y6b3-jFA51LVHX0BxB3PSufO89Vmm9KzTRUYqETDFjcureUssyndGNkTsS8cves7O4xrGzrW_Z7AUWr_AZGk8uSQCSjhDgTxqHcBTYkt82elUwG1RUfi3lnLmVKlSA0UnQRYvBv8doFprK',
  serviceRenovation:
    'https://lh3.googleusercontent.com/aida/ALJJyrBeAu5_u2j1oe8X8dfRDYqq7gA6_iLb6MGwY0wMfpYwSNe3G6vs3YpV7basSG7ub0sw2d2hdUMTeVxzbCFsADAFiYHFdEfHSSjkuhZhvjP8CefOkOWFOBwlpRhy4r0iQ0J4frk6cEUcm6IVdGzmJBdezaOG5rda5iCS1rDPLQWP7xCumryMYtyxP978bGqL8B5ULKzb3CrMti-6IKWhfR1uXyHJdjNk3NBxSf9t30ZXd4bNWRSSMFRuCogiOcU',
  serviceEpoxy:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbQkz1x1NfeE8ju77KQeezp0sf2qHelbUWODHyzGQ7dhcR8XkadRSh3zDjyrEJEfqWDTmo3oU-Vb5JjIenXp3LEsJlgKZcMAe-RVY-ugWkwtUWY-PrI8btVT1sDyvvq_vrAoCi_-GautWinLIEw3NkQDQ94fXo2POWTVToUAlWSUUUzALpmXos14waQPTNe01qcw2zetDLb5FHgA5582mz0DKyc7azXhZMVgXaNqY6IN3TRGubqUc',
  servicePlafonds:
    'https://lh3.googleusercontent.com/aida/ALJJyrCedXWdwRDFZ_Zsd9xtCltl_wbRCt8MnbBmRYCgR9yXP1gWWxJZJg1TKjJ9nhzEexxEwElbdWuo8DWM73CuYc3ITrwgrobq4M4LSEWsJHHzCzDqPJTbRArkH6SAW8qsIUuGcGtHEuiJN-PMBRkdnOVdFVB0fRvEpSntrER2yPCjB1T3v5zfTRE80a7MvgL-aUn6Gmvtg5JPewhQG3jV3FmtHWCIDBmRYt5V3j6fN8G03TYW9eu5GColkDQ',
  servicePeinture:
    'https://lh3.googleusercontent.com/aida/ALJJyrAMUbdNiEEI2BQKQN6-x3sgPI6s993Th7w9iMEAvJIAN4toGYMNakOKCQP7rBYUgPyy8WRfEFfhAp6XpC-YXUlornZ9eflnuKD0G6iQpK-qxf-SUKPBBXQzODFgStbw8XqIZc8TJoFvxB3hSWRrb4JEU4O3Uv0yk0eZPSpESDhnfoff3NiwKX1Pmw3rBlohZl_DlR8kv7RGW20PqiIpIKYcD9CIYGy-vcyrrMQsO_V_-zMFlSpTzSBFgdY',
  serviceEtancheite:
    'https://lh3.googleusercontent.com/aida/ALJJyrBC9YpSt0H3f5K4FNoputLz-atCDJOC-J8Vr-X6lbDML1-NWutX-D1cwBRzP03t53n_97tXIJyTH_BoHp9Z8vv5nzouQaIPdFuSxgW8ehnt5Slfl0L14qt5sNdAIUNib49dznbNtPuYc0Gb85cP3wwLi5-fdDKZ6pFG8baIySZfXqWaoAs56U0WF5HxwQj2mc0devbAr8y-YLsbHiiW3fTFjuwxBLOPT3u6lS7YkOVi4x3B5SLfu131nlif3QM',
  proSpaceOffice:
    'https://lh3.googleusercontent.com/aida/ALJJyrBK3IxPVPGefck5v2uV7aNCUObljojG77jP2bbItL4kopHJvZ-6t4AdBBKrjgzhgHRi1nZ62mxFWohk3If_wWQpu5wtCd1-fkamyYS6T8uk_jI-7N9xyi7ESzjlKekltfwUSXqjVX9tNxbgHPhnKC2QxdBPfJbDzERJYA88OpfBV2ODzVfYVjqQIu8r5YFjP2joO-keSA2a5LPHAx11jjMo0SFOd72sXMUD801CHT6Zl_OBO1h0fnjU5T5W',
  afterRenovation:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdBEmb2b2rISlBlwCga4RT1BAkXi5s-x16RtKizVdiR1kSnXup_v7Z419IkPE5Mr-eqHuxUBpVlCpLtff4Z9AmyCZp4PXLE1uwRD9Lpo5JlT-pQlqcTEsz4ZBYqyAvAqkDxmV9PQ0UT8ZESI85U2qttGxm4CeL72CX3aVRdo2t6ABxiSFiztnviOQA0LJeqTn6nKU2ZBRgZ6ZI7MLdr2KegVO7JVBFrtppNXaC0uCxzy-KSa-ftRYBGxeT',
  beforeRenovation:
    'https://lh3.googleusercontent.com/aida/ALJJyrATt32PArrczJT6bJ7HDOpsQQVNW4ZXeMYe16ISuoeZx6By8OcUU6PfgvRXV_7Cy6jP5_Sl0tDahY3i72GX_o32KslIoBsC2IInJLAEaSLzhHZGFH65Q_iKqZNSwlFjrSfvDmhMIAI9r81XHtU_AJKGtGpB7TuMqedhGlTnFcHKTGn_mFnd6sUtJwLOfv93LnxRBu6ulC9JAczZJPmYXnxnoiwbrNI5KEEgoL3sEHV3Kr9-bdpM6OxisHYa_Q',
} as const;

export interface ServiceItem {
  code: string;
  tabLabel: string;
  title: string;
  shortTitle: string;
  homeSummary: string;
  detailDesc: string;
  image: string;
  imageAlt: string;
  quoteType: string;
  items: string[];
  detailItems: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    code: '01',
    tabLabel: '01 · Gros Œuvre',
    title: 'Construction & Gros Œuvre',
    shortTitle: 'Construction & Gros Œuvre',
    homeSummary:
      "Travaux de bâtiment tous corps d'état, maçonnerie générale, fondations, dalles en béton et structures en béton armé.",
    detailDesc:
      "Réalisation de travaux de bâtiment tous corps d'état, depuis les fondations et la maçonnerie générale jusqu'aux ouvrages en béton armé et structures résidentielles.",
    image: IMAGES.serviceGrosOeuvre,
    imageAlt: 'Construction et gros œuvre — Illustration du type de prestation',
    quoteType: 'Construction',
    items: [
      "Travaux de bâtiment tous corps d'état",
      'Maçonnerie générale',
      'Gros œuvre',
      'Fondations',
      'Dalles en béton',
      'Béton armé',
      'Construction résidentielle',
      'Travaux de structure',
    ],
    detailItems: [
      "Travaux de bâtiment tous corps d'état",
      'Maçonnerie générale',
      'Gros œuvre',
      'Fondations',
      'Dalles en béton',
      'Béton armé',
      'Construction résidentielle',
      'Travaux de structure',
    ],
  },
  {
    code: '02',
    tabLabel: '02 · Rénovation',
    title: 'Rénovation & Réhabilitation',
    shortTitle: 'Rénovation & Réhabilitation',
    homeSummary:
      'Rénovation complète de maisons, appartements et villas, réaménagement intérieur et transformation des espaces existants.',
    detailDesc:
      "Transformation complète d'espaces résidentiels et professionnels : démolition, préparation, réaménagement intérieur et restauration de maisons, appartements et villas.",
    image: IMAGES.serviceRenovation,
    imageAlt: 'Rénovation et réhabilitation — Illustration du type de prestation',
    quoteType: 'Rénovation',
    items: [
      'Rénovation complète',
      'Rénovation de maisons',
      "Rénovation d'appartements",
      'Rénovation de villas',
      'Réaménagement intérieur',
      'Restauration des espaces',
      'Démolition et préparation',
      'Transformation des espaces existants',
    ],
    detailItems: [
      'Rénovation complète',
      'Rénovation de maisons',
      "Rénovation d'appartements",
      'Rénovation de villas',
      'Réaménagement intérieur',
      'Restauration des espaces',
      'Démolition et préparation',
      'Transformation des espaces existants',
    ],
  },
  {
    code: '03',
    tabLabel: '03 · Sols & Époxy',
    title: 'Revêtements de Sols & Résine Époxy',
    shortTitle: 'Sols & Résine Époxy',
    homeSummary:
      'Fourniture et pose de résine époxy décorative, effets métallisés, finitions brillantes ou satinées, carrelage, faïence et parquet.',
    detailDesc:
      'Fourniture et pose de solutions de sols techniques et décoratifs : résine époxy brillante, satinée ou métallisée, revêtements antidérapants, carrelage, faïence et parquet.',
    image: IMAGES.serviceEpoxy,
    imageAlt: 'Revêtements de sols et résine époxy — Illustration du type de prestation',
    quoteType: 'Résine époxy',
    items: [
      'Fourniture et pose de résine époxy',
      'Résine époxy décorative',
      'Effets métallisés',
      'Finitions brillantes & satinées',
      'Revêtements antidérapants',
      'Carrelage & Faïence',
      'Parquet',
      'Revêtements muraux',
    ],
    detailItems: [
      'Fourniture et pose de résine époxy',
      'Résine époxy décorative',
      'Effets métallisés',
      'Finitions brillantes',
      'Finitions satinées',
      'Revêtements antidérapants',
      'Carrelage & Faïence',
      'Parquet & Revêtements muraux',
    ],
  },
  {
    code: '04',
    tabLabel: '04 · Faux Plafonds',
    title: 'Faux Plafonds & Aménagement Intérieur',
    shortTitle: 'Faux Plafonds & Aménagement',
    homeSummary:
      'Faux plafonds BA13, plafonds démontables et PVC, staff, plâtrerie, cloisons et décoration intérieure des espaces.',
    detailDesc:
      'Conception et pose de faux plafonds BA13, démontables ou PVC, travaux de staff et plâtrerie, cloisonnement et aménagement sur mesure des espaces intérieurs.',
    image: IMAGES.servicePlafonds,
    imageAlt: 'Faux plafonds et aménagement intérieur — Illustration du type de prestation',
    quoteType: 'Faux plafond',
    items: [
      'Faux plafonds en plaques de plâtre (BA13)',
      'Plafonds démontables',
      'Plafonds PVC',
      'Staff & Plâtrerie',
      'Cloisons',
      'Décoration intérieure',
      'Aménagement des espaces',
    ],
    detailItems: [
      'Faux plafonds en plaques de plâtre',
      'BA13',
      'Plafonds démontables',
      'Plafonds PVC',
      'Staff',
      'Plâtrerie',
      'Cloisons',
      'Décoration & Aménagement des espaces',
    ],
  },
  {
    code: '05',
    tabLabel: '05 · Peinture',
    title: 'Peinture & Travaux de Finition',
    shortTitle: 'Peinture & Finitions',
    homeSummary:
      'Peinture intérieure, extérieure et décorative, enduits, préparation des surfaces, traitement des fissures et béton ciré.',
    detailDesc:
      'Travaux de peinture intérieure, extérieure et décorative, préparation soignée des supports, enduits, traitement des fissures et application de béton ciré.',
    image: IMAGES.servicePeinture,
    imageAlt: 'Peinture et travaux de finition — Illustration du type de prestation',
    quoteType: 'Peinture',
    items: [
      'Peinture intérieure & extérieure',
      'Peinture décorative',
      'Enduits & Préparation des surfaces',
      'Traitement des fissures',
      'Finitions murales',
      'Revêtements décoratifs',
      'Béton ciré',
    ],
    detailItems: [
      'Peinture intérieure',
      'Peinture extérieure',
      'Peinture décorative',
      'Enduits',
      'Préparation des surfaces',
      'Traitement des fissures',
      'Finitions murales & Revêtements décoratifs',
      'Béton ciré',
    ],
  },
  {
    code: '06',
    tabLabel: '06 · Étanchéité',
    title: 'Étanchéité & Installations Techniques',
    shortTitle: 'Étanchéité & Installations',
    homeSummary:
      "Étanchéité des toitures et terrasses, traitement de l'humidité, protection des façades, plomberie, électricité, climatisation et chauffage.",
    detailDesc:
      "Protection des toitures, terrasses, salles de bain et façades contre l'humidité, accompagnée des travaux techniques de plomberie, électricité, climatisation et chauffage.",
    image: IMAGES.serviceEtancheite,
    imageAlt: 'Étanchéité et installations techniques — Illustration du type de prestation',
    quoteType: 'Étanchéité',
    items: [
      'Étanchéité des toitures & terrasses',
      "Traitement de l'humidité",
      'Étanchéité des salles de bain',
      'Protection des façades',
      'Plomberie',
      'Électricité',
      'Climatisation & Chauffage',
    ],
    detailItems: [
      'Étanchéité des toitures',
      'Étanchéité des terrasses',
      "Traitement de l'humidité",
      'Étanchéité des salles de bain',
      'Protection des façades',
      'Plomberie',
      'Électricité',
      'Climatisation & Chauffage',
    ],
  },
];

export const WORKING_METHOD_STEPS = [
  {
    code: '01',
    icon: 'forum',
    title: 'Premier contact',
    desc: 'Comprendre vos besoins et la nature de votre projet.',
  },
  {
    code: '02',
    icon: 'architecture',
    title: 'Analyse du projet',
    desc: 'Étudier les contraintes, les espaces et les prestations nécessaires.',
  },
  {
    code: '03',
    icon: 'description',
    title: 'Proposition & Devis',
    desc: 'Préparer une proposition adaptée aux travaux demandés.',
  },
  {
    code: '04',
    icon: 'inventory_2',
    title: 'Préparation du chantier',
    desc: 'Organiser les interventions et préparer les ressources nécessaires.',
  },
  {
    code: '05',
    icon: 'construction',
    title: 'Réalisation des travaux',
    desc: 'Exécuter les prestations et assurer le suivi du chantier.',
  },
  {
    code: '06',
    icon: 'verified',
    title: 'Finitions & Livraison',
    desc: 'Finaliser les travaux et présenter le résultat au client.',
  },
];

export const PRO_SPACE_STEPS = [
  { code: '01', label: 'Analyse des besoins' },
  { code: '02', label: "Étude de l'espace" },
  { code: '03', label: 'Conception et aménagement' },
  { code: '04', label: 'Réalisation des travaux' },
  { code: '05', label: 'Finitions' },
];

export const COMMITMENTS = [
  {
    code: '01',
    title: 'Polyvalence',
    desc: 'Plusieurs spécialités du bâtiment réunies autour de vos besoins.',
  },
  {
    code: '02',
    title: 'Solutions adaptées',
    desc: 'Des prestations pensées selon la nature de chaque projet.',
  },
  {
    code: '03',
    title: 'Finitions soignées',
    desc: 'Une attention particulière aux matériaux, aux surfaces et aux détails.',
  },
  {
    code: '04',
    title: 'Accompagnement',
    desc: 'Un échange direct pour comprendre votre besoin et préparer votre projet.',
  },
];

export interface PortfolioItem {
  id: string;
  categories: string[];
  title: string;
  modalTitle: string;
  catLabel: string;
  image: string;
  alt: string;
  wide?: boolean;
}

export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'construction', label: 'Construction' },
  { id: 'renovation', label: 'Rénovation' },
  { id: 'residentiel', label: 'Résidentiel' },
  { id: 'professionnel', label: 'Espaces professionnels' },
  { id: 'epoxy', label: 'Résine époxy' },
  { id: 'plafonds', label: 'Faux plafonds' },
  { id: 'peinture', label: 'Peinture' },
  { id: 'etancheite', label: 'Étanchéité' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'construction-structure',
    categories: ['construction', 'residentiel'],
    title: 'Construction & Structure Bâtiment',
    modalTitle: 'Construction & Structure Bâtiment',
    catLabel: 'Construction · Résidentiel',
    image: IMAGES.heroArchitecture,
    alt: 'Illustration du type de prestation — Construction',
    wide: true,
  },
  {
    id: 'resine-epoxy',
    categories: ['epoxy', 'professionnel'],
    title: 'Revêtement en Résine Époxy',
    modalTitle: 'Revêtement de Sol en Résine Époxy',
    catLabel: 'Résine époxy · Espaces professionnels',
    image: IMAGES.serviceEpoxy,
    alt: 'Illustration du type de prestation — Résine époxy',
  },
  {
    id: 'renovation-interieure',
    categories: ['renovation', 'residentiel'],
    title: 'Rénovation Intérieure',
    modalTitle: 'Rénovation Intérieure Résidentielle',
    catLabel: 'Rénovation · Résidentiel',
    image: IMAGES.serviceRenovation,
    alt: 'Illustration du type de prestation — Rénovation',
  },
  {
    id: 'faux-plafonds',
    categories: ['plafonds', 'professionnel'],
    title: 'Faux Plafonds BA13',
    modalTitle: 'Faux Plafonds BA13 & Éclairage',
    catLabel: 'Faux plafonds · Espaces professionnels',
    image: IMAGES.servicePlafonds,
    alt: 'Illustration du type de prestation — Faux plafonds',
  },
  {
    id: 'peinture-finitions',
    categories: ['peinture'],
    title: 'Peinture & Finitions',
    modalTitle: 'Peinture & Finitions Murales',
    catLabel: 'Peinture · Aménagement intérieur',
    image: IMAGES.servicePeinture,
    alt: 'Illustration du type de prestation — Peinture',
  },
  {
    id: 'etancheite-terrasses',
    categories: ['etancheite'],
    title: 'Étanchéité Terrasses',
    modalTitle: 'Étanchéité Toitures & Terrasses',
    catLabel: 'Étanchéité',
    image: IMAGES.serviceEtancheite,
    alt: 'Illustration du type de prestation — Étanchéité',
  },
  {
    id: 'amenagement-pro',
    categories: ['professionnel'],
    title: 'Aménagement de Bureaux & Showrooms',
    modalTitle: "Aménagement d'Espaces Professionnels",
    catLabel: 'Espaces professionnels · Aménagement intérieur',
    image: IMAGES.proSpaceOffice,
    alt: 'Illustration du type de prestation — Espaces professionnels',
    wide: true,
  },
];

export const COMPANY_INFO = {
  name: 'SARL NOVA BÂT CONSTRUCTION',
  subtitle: "Entreprise Bâtiment Tous Corps d'État",
  address: 'Coopérative Echourouk, Oued Tatarige, Boumerdès, Algérie',
  phoneDisplay: '0770 83 47 20',
  phoneFullDisplay: '0770 83 47 20 (+213 770 83 47 20)',
  phoneHref: 'tel:+213770834720',
  whatsappHref: 'https://wa.me/213770834720',
  email: 'sarl.nova.bat@gmail.com',
  emailHref: 'mailto:sarl.nova.bat@gmail.com',
  facebookHref: 'https://www.facebook.com/profile.php?id=61552949852414&locale=ar_AR',
};
