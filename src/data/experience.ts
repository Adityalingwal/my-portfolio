/**
 * Work Experience page copy — kept as typed data so content edits never touch markup.
 * Layout is the tick-rule timeline from scratchpad/work-exp-v3-directions.template.html
 * (#dirK2). Text locked Dec 2026 (job-hunt-2026/profiles-update/portfolio.md).
 */

import type { KeywordColor } from '@/components/Segments';

export interface ExperienceEntry {
  id: 'arka' | 'shipstation';
  chapter: string;
  role: string;
  company: string;
  companyKeyword: KeywordColor;
  /** External link for the company name (e.g. LinkedIn). Omit to render a plain span. */
  companyHref?: string;
  /** Mono meta line under the head row: type · dates · place. */
  meta: string;
  /** Opening paragraph (first stop on the rail). */
  intro: string;
  /** Optional bullet points (second stop on the rail). */
  bullets?: string[];
}

export interface ExperienceContent {
  eyebrow: string;
  lead: string;
  entries: ExperienceEntry[];
}

export const experienceContent: ExperienceContent = {
  eyebrow: 'WORK EXPERIENCE',
  lead: "Where I've worked.",
  entries: [
    {
      id: 'arka',
      chapter: 'CH.01',
      role: 'Founding Engineer',
      company: 'Arka AI',
      companyKeyword: 'blue',
      companyHref: 'https://www.linkedin.com/company/arkaai/posts/?feedView=all',
      meta: 'FULL-TIME · OCT 2024 – JUL 2026 · SAN FRANCISCO BAY AREA · REMOTE',
      intro:
        'Joined as the first engineer, when Arka was a hiring tool for recruiters. Then it pivoted to voice agents, first for interviewing candidates, and later narrowed down to immigration law firms, where the agents handled visa enquiries. Voice AI was new back then, so the work started with a lot of research and trying out different models.',
      bullets: [
        'Built the real-time voice pipeline (speech-to-text, LLM, text-to-speech) with interruption handling, and brought reply latency down to 1.5–2 seconds.',
        'The agents took thousands of real calls over phone and WhatsApp.',
        "Favourite part: several agents working together inside one call. A router agent hands the caller to the right specialist, and memory keeps a returning caller's history. Took thousands of prompt iterations.",
        'Evals on production calls: an LLM judge scored each call on routing, lead qualification, frustration, requests for a human, and hallucinations. Failing calls were replayed by an AI caller to catch regressions.',
        'Also handled the talks with the law firms: what they needed and what to build.',
      ],
    },
    {
      id: 'shipstation',
      chapter: 'CH.02',
      role: 'Full-stack Developer intern',
      company: 'Shipstation.ai',
      companyKeyword: 'yellow',
      meta: 'INTERNSHIP · AUG – SEP 2024',
      intro:
        'Started my journey here as a newbie. Spent a month integrating PayPal payments, was nervous the whole time, but it worked in the end.',
    },
  ],
};
