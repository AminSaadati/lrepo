import type { Faq } from './faq.model';
import type { IconName } from './icon.model';
import type { ProcessStep } from './process-step.model';

/** One practice area (حوزه فعالیت) with everything its detail page needs. */
export interface PracticeArea {
  /** URL segment, e.g. `corporate`. */
  readonly slug: string;
  /** Persian display title. */
  readonly title: string;
  /** One-sentence outcome statement shown on the card. */
  readonly outcome: string;
  /** Icon key resolved by the shared icon component. */
  readonly icon: IconName;
  /** Entry price label, e.g. «از ۳٫۵۰۰٫۰۰۰ تومان». */
  readonly startingPrice: string;
  /** Two-paragraph description for the detail page. */
  readonly description: readonly string[];
  /** Concrete services included in this practice. */
  readonly scope: readonly string[];
  /** How the team handles such a matter, from first call to outcome. */
  readonly process: readonly ProcessStep[];
  /** Practice-specific questions. */
  readonly faqs: readonly Faq[];
  /** Slugs of the attorneys who lead this practice. */
  readonly attorneys: readonly string[];
}
