export const SITE = {
  domain: 'pawful.dev',
  brand: 'pawful',
  brandTld: '.dev',
  bootlegSub: '/ bootleg',
  title: 'Luna Gurnee (BOOTLEG EDITION) — pawful.dev',
  description:
    'The most deliberate bootleg clone of pawful.dev. Portfolio of Luna Gurnee, restyled with tame.gg CSS. Not affiliated.',
  originals: [
    { label: 'pawful.dev', href: 'https://pawful.dev' },
    { label: 'bunni.me', href: 'https://bunni.me' },
  ],
  stolenFrom: [
    { label: 'tame.gg', href: 'https://tame.gg' },
    { label: 'tame.gg/projects', href: 'https://tame.gg/projects' },
  ],
  compare: {
    originalLabel: 'Original',
    originalName: 'pawful',
    originalTld: '.dev',
    originalNote: "Luna's real site. You're not supposed to be on the bootleg.",
    bootlegLabel: 'Bootleg (you are here)',
    bootlegName: 'pawful',
    bootlegTld: '.dev',
    bootlegNote: 'Same domain name, wrong vibes. tame.gg gold glass slapped on top. Obviously fake.',
  },
  person: {
    name: 'Luna Gurnee',
    firstName: 'Luna',
    handle: 'luna',
    alias: 'pawful',
    location: 'Los Angeles, California',
    email: 'luna@pawful.dev',
    tagline:
      'I architect secure clusters, automate deployments, and write high-performance systems.',
    statusLabel: 'Available',
    statusClass: '',
    contactLead:
      'Whether you have a question about infrastructure, need a systems expert, or just want to talk tech, my inbox is open.',
    realSiteHref: 'https://pawful.dev',
    realSiteLabel: 'the real pawful.dev',
  },
  footerTagline:
    'A bootleg of pawful.dev hosted at pawful.dev. Portfolio content belongs to Luna Gurnee. Visual design belongs to tame.gg. Meta chaos.',
  est: 'EST. BOOTLEG 2026',
} as const;
