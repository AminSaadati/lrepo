/** Red/gray palette used by the monogram portrait tiles. */
export type PortraitTone = 'burgundy' | 'slate' | 'rose';

/** A lawyer presented on the team page and their own profile page. */
export interface Attorney {
  /** URL segment, e.g. `saeed-parsa`. */
  readonly slug: string;
  /** Full name including any title, e.g. «دکتر سعید پارسا». */
  readonly fullName: string;
  /** Position in the firm. */
  readonly role: string;
  /** Bar licence number in Persian digits. */
  readonly barNumber: string;
  /** Years in practice. */
  readonly yearsExperience: number;
  /** Specialities shown as pills. */
  readonly expertise: readonly string[];
  /** Biography paragraphs. */
  readonly bio: readonly string[];
  /** Academic background, strongest first. */
  readonly education: readonly string[];
  /** Working languages. */
  readonly languages: readonly string[];
  /** Monogram letters rendered inside the square portrait. */
  readonly initials: string;
  /** Red/gray tone applied to this person's portrait. */
  readonly portraitTone: PortraitTone;
  /** Professional email. */
  readonly email: string;
}
