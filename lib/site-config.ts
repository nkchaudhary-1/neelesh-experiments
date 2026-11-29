import type { CategoryDefinition } from '@/lib/content/types'

/**
 * Site-wide constants. Edit this file to change contact links, copy that appears
 * on several pages, or to introduce a new category.
 */
export const siteConfig = {
  name: 'After office hours',
  shortName: 'After office hours',
  description:
    'A public archive of prototypes, interfaces, AI experiments, motion studies and unfinished investigations by Neelesh.',
  /** Small label above the home heading and on the share card. */
  kicker: 'Experiment archive',
  /** The line under the home heading. */
  tagline: 'Interfaces, AI and interaction experiments I build once the day job is done.',
  /** A second, quieter line under the tagline: how the work gets made. */
  method: 'One loop: design it, build it with AI, write down what happened.',
  author: 'Neelesh',
  /** Shown as CURRENTLY EXPLORING on the home page. */
  exploring: ['AI', 'Interaction', 'Motion', 'Web'],
  links: {
    github: 'https://github.com/nkchaudhary-1',
    linkedin: 'https://www.linkedin.com/in/nkchaudhary01',
    portfolio: 'https://neelesh.one',
    /** Leave empty to hide the email link everywhere. */
    email: '',
  },
  /**
   * Vercel Web Analytics (cookie-free page views, referrers, countries). Turn it on in the Vercel
   * dashboard first (project, Analytics, Enable), then set this to true. While it is on but not
   * enabled in Vercel, every page logs a failed request for /_vercel/insights/script.js.
   */
  analytics: false,
  /**
   * true: show each entry's cover on the home page, the directory and the entry hero.
   * false: no covers; cards and heroes are text only.
   */
  showCovers: true,
  /**
   * false: leave out the images and captions inside entry articles (the detail images).
   * true: show them. Covers are controlled separately by showCovers.
   */
  showImages: false,
  /** An empty visual block in every page's hero banner, until real visuals exist. */
  showPlaceholders: true,
  theme: {
    /**
     * false: first visits always open in dark (the brand default).
     * true: first visits follow prefers-color-scheme; dark stays the final fallback.
     * An explicit choice made with the header control always wins.
     */
    followSystem: false,
  },
} as const

/**
 * Controlled category list. Frontmatter categories must match one of these names
 * (case-insensitive); a typo fails the build instead of silently creating a new category.
 */
export const categoryDefinitions: readonly CategoryDefinition[] = [
  {
    name: 'AI',
    slug: 'ai',
    description: 'Experiments exploring interfaces and workflows around artificial intelligence.',
  },
  {
    name: 'UI',
    slug: 'ui',
    description:
      'Interface studies: layout, density, components and the small decisions that make a screen feel considered.',
  },
  {
    name: 'UX',
    slug: 'ux',
    description:
      'Flows, structures and behaviours. Experiments in how products are understood and used.',
  },
  {
    name: 'Interaction',
    slug: 'interaction',
    description: 'How interfaces respond: controls, feedback and the feel of acting on a system.',
  },
  {
    name: 'Motion',
    slug: 'motion',
    description: 'Transitions, easing and timing as part of how an interface communicates.',
  },
  {
    name: 'Web',
    slug: 'web',
    description: 'Websites and browser-native builds. Things made to live at a URL.',
  },
  {
    name: 'Tools',
    slug: 'tools',
    description: 'Small utilities and workflows built to make my own work faster.',
  },
  {
    name: 'Experimental',
    slug: 'experimental',
    description: 'Open-ended investigations without a clear brief. Some go nowhere on purpose.',
  },
  {
    name: 'Other',
    slug: 'other',
    description: 'Everything that does not sit cleanly in another category.',
  },
]
