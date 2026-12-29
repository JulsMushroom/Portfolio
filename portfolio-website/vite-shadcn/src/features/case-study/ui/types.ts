// Props contract for the case study page. The screen's content implements it.

/** A paragraph: plain strings with optional bold and italic runs. */
export type RichText = ReadonlyArray<string | { strong: string } | { em: string }>;

export type CaseImage = { file: string; alt: string; width: number; height: number };

export type Caption = { strong?: string; text: string };

export type Media =
  | { type: "figure"; image: CaseImage; caption?: Caption; /** "full" runs edge to edge. */
      size?: "full" | "medium" | "small";
      /** A composed showcase with its own backdrop: both gallery columns, no panel. */
      wide?: boolean }
  | { type: "pair"; images: readonly [CaseImage, CaseImage]; caption: Caption };

export type Block =
  | Media
  | { type: "paragraph"; text: RichText }
  | { type: "diagram"; label: string; steps: readonly string[] };

export type SectionMeta = { id: string; badge: string; title: string };

export type Term = { term: string; description: string; emphasis?: boolean };

export type Decision = { tag: string; title: string; terms: readonly Term[]; after: readonly Block[] };

export type Lead = { strong: string; text: string };

export type CaseStudy = {
  documentTitle: string;
  imageBase: string;
  back: { label: string; href: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    meta: readonly Term[];
    image?: CaseImage;
  };
  /** `figure` is a large number shown in place of the icon. */
  impactStrip: readonly { icon?: "launch" | "tokens" | "safety" | "speed" | "replaced"; figure?: string; title?: string; text?: string }[];
  context: SectionMeta & { intro: string; quotes: readonly string[]; outro: string };
  problem: SectionMeta & { text: string };
  role: SectionMeta & { paragraphs: readonly RichText[]; media: Media };
  turningPoint: SectionMeta & { text: string };
  method: SectionMeta & {
    intro: string;
    questions: readonly (Lead & { icon: "bar" | "twist" | "budget" })[];
    patternIntro: string;
    columns: readonly [string, string, string];
    rows: readonly (readonly [string, string, string])[];
  };
  decisions: SectionMeta & { items: readonly Decision[] };
  /** A wide composition shown under the impact cards. */
  showcase?: Media;
  solution: SectionMeta & { intro: string; gallery: readonly Media[]; closing: Media };
  reality: SectionMeta & { paragraphs: readonly string[] };
  impact: SectionMeta & {
    image: CaseImage;
    quote: string;
    source: string;
    points: readonly string[];
    links: readonly { label: string; href: string }[];
  };
  reflection: SectionMeta & { text: string };
  footer: { thanks: string; signature: string };
};
