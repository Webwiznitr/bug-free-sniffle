export interface Sponsor {
  name: string;
  logo: string;
  url: string;
  /** True intrinsic size of the asset, so next/image gets the right ratio. */
  width: number;
  height: number;
  /**
   * Overrides the generated alt text. Devfolio's brand-integration verifier
   * scans the landing page for an <img> whose alt tag is "DEVFOLIO LOGO", so
   * that exact string has to survive verbatim.
   */
  alt?: string;
  /**
   * Skip lazy-loading. Set for Devfolio so the logo resolves even if their
   * verifier renders the page without scrolling to the sponsors section.
   */
  eager?: boolean;
}

export interface SponsorTier {
  id: string;
  /** Text inside the cream pill above the row. */
  label: string;
  /** Stamped on the cassette spine, in Press Start 2P. */
  cassetteLabel: string;
  runtime: string;
  /** Cassette shell colour, taken from the Figma design. */
  shell: string;
  sponsors: Sponsor[];
  /** Total cassettes in the row; unfilled ones render as blank tapes. */
  slots: number;
}

export const sponsorTiers: SponsorTier[] = [
  {
    id: 'platinum',
    label: 'Platinum Sponsors',
    cassetteLabel: 'PLATINUM',
    runtime: '90 MIN',
    shell: '#a83320',
    slots: 4,
    sponsors: [
      {
        name: 'Devfolio',
        logo: '/sponsors/devfolio.svg',
        url: 'https://devfolio.co',
        width: 619,
        height: 129,
        alt: 'DEVFOLIO LOGO',
        eager: true,
      },
      {
        name: 'CampusKarma',
        logo: '/sponsors/campuskarma.svg',
        url: 'https://campuskarma.in',
        width: 854,
        height: 233,
      },
      {
        name: 'Cyberwave',
        logo: '/sponsors/cyberwave.svg',
        url: 'https://cyberwave.com/',
        width: 1306,
        height: 240,
      },
      {
        name: 'Adaption',
        logo: '/sponsors/adaption.svg',
        url: 'https://adaptionlabs.ai/',
        width: 835,
        height: 154,
      },
    ],
  },
  {
    id: 'gold',
    label: 'Gold Sponsors',
    cassetteLabel: 'GOLD',
    runtime: '60 MIN',
    shell: '#5e7a3d',
    slots: 4,
    sponsors: [
      {
        name: 'Fueler',
        logo: '/sponsors/fueler.svg',
        url: 'https://fueler.io/',
        width: 605,
        height: 162,
      },
      {
        // Supplied on a navy background; background removed and the white
        // lettering recoloured so it reads against the cream tape window.
        name: 'ArgosX',
        logo: '/sponsors/argosx.svg',
        url: 'https://getargosx.com',
        width: 1013,
        height: 234,
      },
      {
        // Supplied as a light-on-dark wordmark; white recoloured to dark navy,
        // green dot kept.
        name: 'Prune',
        logo: '/sponsors/prune.svg',
        url: 'https://withprune.com',
        width: 3856,
        height: 896,
      },
      {
        // Supplied as white on green; recoloured to the brand green so it
        // reads against the cream tape window.
        name: 'Graphify',
        logo: '/sponsors/graphify.svg',
        url: 'https://graphify.com',
        width: 1280,
        height: 315,
      },
      {
        // Full-colour logo; white lettering on the cube is intentional.
        name: 'Sasthi Infotech',
        logo: '/sponsors/sasthi.svg',
        url: '', // TODO: add the sponsor's website
        width: 454,
        height: 185,
      },
    ],
  },
  {
    id: 'silver',
    label: 'Silver Sponsors',
    cassetteLabel: 'SILVER',
    runtime: '45 MIN',
    shell: '#d4a017',
    slots: 4,
    sponsors: [
      {
        name: 'Featherless',
        logo: '/sponsors/featherless.svg',
        url: 'https://featherless.ai/',
        width: 493,
        height: 107,
      },
      {
        name: 'Buildory',
        logo: '/sponsors/buildory.svg',
        url: 'https://buildory.online/events/hackodisha-6-0',
        width: 701,
        height: 152,
      },
      {
        name: 'ResumeFit',
        logo: '/sponsors/resumefit.svg',
        url: 'https://resumefit.cc',
        width: 1012,
        height: 200,
      },
      {
        name: 'Livefolio',
        logo: '/sponsors/livefolio.svg',
        url: 'https://livefolio.me',
        width: 499,
        height: 144,
      },

      {
        name: 'Teamski',
        logo: '/sponsors/teamski.svg',
        url: 'https://teamski.in',
        width: 738,
        height: 243,
      },
    ],
  },
];

export const sponsorAssets = {
  heading: '/sponsors/sponsors-heading.svg',
  pixelEdge:
    'https://res.cloudinary.com/dijqg8l3m/image/upload/q_auto/f_auto/v1781073644/sponsors_footer_zbeniy.png',
} as const;
