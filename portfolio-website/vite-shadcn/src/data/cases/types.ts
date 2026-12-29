// Content model for the editorial case studies (/work/<slug>).
// Text may contain `backticks`, rendered as inline code.

export type ContrastVerdict = "fail" | "large" | "pass";

export type Contrast = {
  label: string;
  from: { ratio: string; verdict: ContrastVerdict };
  to: { ratio: string; verdict: ContrastVerdict };
};

export type Illustration = {
  id: string;
  title: string;
  /** What to draw. Shown only while `src` is missing. */
  brief: string;
  caption: string;
  /** e.g. "/cases/design-system/ill-02.webp" or an .mp4. */
  src?: string;
  /** Shown smaller, for tall or soft screenshots. */
  compact?: boolean;
  /** The image has its own transparent background: no white panel behind it. */
  transparent?: boolean;
  /** Sits on the dotted grey whiteboard of the hero instead of a white panel. */
  board?: boolean;
  /** Describes the picture when the caption does not. */
  alt?: string;
  /** Pixel size of the file, so the hero reserves its space. */
  width?: number;
  height?: number;
};

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "callout"; label: string; text: string }
  | { type: "contrast"; items: readonly Contrast[] }
  | { type: "figure"; figure: Illustration };

export type Decision = {
  context?: string;
  options?: string;
  choice?: string;
  why?: string;
  tradeOff?: string;
  outcome?: string;
};

export type CaseSection = {
  /** The headline: an assertion, kept exactly as written. */
  title: string;
  /** Present on "Decision N" sections. */
  decision?: Decision & { number: number };
  blocks: readonly Block[];
};

export type EditorialCase = {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  /** Short tags for the project. */
  scope: readonly string[];
  /** The full scope line on the case page. */
  scopeDetail: string;
  /** What the home-page project card shows, as on the other cards. */
  card: {
    industry: string;
    impact: string;
    thumbnail: { src: string; alt: string; width: number; height: number; board?: boolean };
  };
  categories: readonly "Design Systems"[];
  /** true = NDA card on the home page: blurred image and a label. */
  protected: boolean;
  featured: boolean;
  order: number;
  /** Open Graph image. */
  cover?: string;
  outcomes: readonly string[];
  hero: Illustration;
  sections: readonly CaseSection[];
};
