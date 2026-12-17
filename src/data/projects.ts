/**
 * Personal Projects page copy — kept as typed data so content edits never
 * touch markup, mirroring src/data/experience.ts. Card look comes from
 * scratchpad/projects-directions.template.html (#dirE, "Teardown Sheets").
 * Text locked Dec 2026 (job-hunt-2026/profiles-update/portfolio.md).
 */

export interface EvidenceLink {
  label: string;
  href: string;
}

export interface ProjectSheet {
  id: 'umi' | 'stayfree' | 'fusion' | 'brand-visibility';
  name: string;
  category: string;
  statusLabel: string;
  /** Shows the green dot inside the status pill (work in progress). */
  live?: boolean;
  text: string;
  source: EvidenceLink;
}

export interface ProjectsContent {
  eyebrow: string;
  leadPrefix: string;
  leadBold: string;
  sheets: ProjectSheet[];
}

export const projectsContent: ProjectsContent = {
  eyebrow: 'PERSONAL PROJECTS',
  leadPrefix: 'What I build ',
  leadBold: 'in my own time',
  sheets: [
    {
      id: 'umi',
      name: 'Umi',
      category: 'VOICE ASSISTANT FOR MAC',
      statusLabel: 'In progress',
      live: true,
      text: 'Personal voice assistant for Mac. Sees your screen and explains with pointers and drawings. Next: voice, text, and visuals together in real time, so making software feels like working with a buddy.',
      source: {
        label: 'View on GitHub',
        href: 'https://github.com/Adityalingwal/umi',
      },
    },
    {
      id: 'stayfree',
      name: 'StayFree',
      category: 'OFFLINE DICTATION FOR MAC',
      statusLabel: 'Shipped',
      text: "Hold a key, speak English or Hinglish, text lands in your app in 200–300 ms. Runs on an 80 MB on-device model, 2–4x faster than the cloud API. Also fine-tuned Llama 3.1 to clean up the dictation. Wasn't good enough, so didn't use it.",
      source: {
        label: 'View on GitHub',
        href: 'https://github.com/Adityalingwal/Stayfree',
      },
    },
    {
      id: 'fusion',
      name: 'Fusion',
      category: 'CLAUDE CODE PLUGIN',
      statusLabel: 'Daily driver',
      text: "While working through a problem with one model, it misses certain things. So I made a Claude Code plugin where Claude and GPT models plan together to solve it. It's my daily driver now. Planning on adding the Gemini models.",
      source: {
        label: 'View on GitHub',
        href: 'https://github.com/Adityalingwal/Fusion',
      },
    },
    {
      id: 'brand-visibility',
      name: 'AI Brand Visibility',
      category: 'APIFY ACTOR',
      statusLabel: 'Paused',
      text: 'Built it for an Apify hackathon, back when AI visibility was trending. Checks if a brand shows up in answers from OpenAI and Gemini. 112 people found it on their own, zero marketing. Made $30 from it. Paused now, ran out of API credits.',
      source: {
        label: 'View on Apify Store',
        href: 'https://apify.com/adityalingwal/ai-brand-visibility',
      },
    },
  ],
};
