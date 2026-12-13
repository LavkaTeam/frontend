export interface PageLink {
  label: string;
  href: string;
}

interface InfoPageData {
  slug: string;
  path: string;
  title: string;
  lead: string;
  seo: { title: string; description: string };
  cta?: PageLink[];
}

export interface DocumentSection {
  h2: string;
  paragraphs?: string[];
  /** Bulleted list. */
  list?: string[];
  /** Numbered list. */
  steps?: string[];
}

export interface DocumentPageData extends InfoPageData {
  /** Shown as "Last updated: …" when present. */
  updatedAt?: string;
  sections: DocumentSection[];
}

export interface FaqGroup {
  title: string;
  items: { q: string; a: string }[];
}

export interface FaqPageData extends InfoPageData {
  groups: FaqGroup[];
}
