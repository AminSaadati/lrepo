import type { IconName } from './icon.model';
import type { Stat } from './stat.model';

/** A phone, email, address or similar contact point. */
export interface ContactChannel {
  /** Human label, e.g. «تلفن دفتر». */
  readonly label: string;
  /** Display value in Persian digits. */
  readonly value: string;
  /** Actionable target: `tel:`, `mailto:` or a map URL. */
  readonly href: string;
  /** Icon used beside the channel. */
  readonly icon: IconName;
}

/** One row of the working-hours table. */
export interface OfficeHours {
  /** Days covered, e.g. «شنبه تا چهارشنبه». */
  readonly days: string;
  /** Time range in Persian digits. */
  readonly hours: string;
}

/** A professional credential shown in the strip under the hero. */
export interface Credential {
  /** Short name, e.g. «کانون وکلای دادگستری». */
  readonly title: string;
  /** Supporting detail, e.g. «پروانه پایه یک». */
  readonly detail: string;
}

/** An external profile link rendered in the footer. */
export interface SocialLink {
  /** Accessible name of the platform. */
  readonly label: string;
  /** Destination URL. */
  readonly href: string;
  /** Icon key. */
  readonly icon: IconName;
}

/** Static description of the firm, used across every page. */
export interface Firm {
  /** Short marketing name, e.g. «پارس و همکاران». */
  readonly name: string;
  /** Full legal name used in the wordmark and footer. */
  readonly legalName: string;
  /** One-line positioning statement. */
  readonly tagline: string;
  /** Persian founding year. */
  readonly foundedYear: string;
  /** Two or three sentences introducing the firm. */
  readonly intro: string;
  /** Main switchboard. */
  readonly phone: ContactChannel;
  /** Direct consultation line. */
  readonly mobile: ContactChannel;
  /** General inbox. */
  readonly email: ContactChannel;
  /** Registered office address. */
  readonly address: ContactChannel;
  /** Weekly opening hours. */
  readonly hours: readonly OfficeHours[];
  /** Social profiles. */
  readonly socials: readonly SocialLink[];
  /** Headline figures. */
  readonly stats: readonly Stat[];
  /** Bar admissions and memberships. */
  readonly credentials: readonly Credential[];
}
