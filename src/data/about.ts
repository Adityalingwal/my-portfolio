/**
 * About Me page copy — kept as typed data so content edits never touch markup.
 * Text locked Dec 2026 (job-hunt-2026/profiles-update/portfolio.md).
 */

export interface AboutContent {
  leadPrefix: string;
  leadName: string;
  leadSuffix: string;
  /** Body paragraph, split around the highlighted "Umi" keyword. */
  bodyPrefix: string;
  bodyKeyword: string;
  bodySuffix: string;
  umiLinkLabel: string;
  umiHref: string;
  /** Pill under the paragraph (green dot). */
  status: string;
}

export const aboutContent: AboutContent = {
  leadPrefix: 'Hi, I am ',
  leadName: 'Aditya Lingwal',
  leadSuffix: ', an AI engineer who loves designing and building AI products.',
  bodyPrefix:
    'These days, figuring out a new interface to work with AI, where voice, text, and visuals come together. Progress so far: ',
  bodyKeyword: 'Umi',
  bodySuffix:
    ', a personal voice assistant for your Mac. Ask about anything on your screen, and it explains with voice, pointers, and drawings. ',
  umiLinkLabel: 'See Umi on GitHub',
  umiHref: 'https://github.com/Adityalingwal/umi',
  status: 'OPEN TO AI ENGINEER ROLES',
};
