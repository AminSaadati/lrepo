/** A client quote shown in the results/testimonials band. */
export interface Testimonial {
  /** The quote itself, kept short enough to read in one glance. */
  readonly quote: string;
  /** Client name, already anonymised where required (e.g. «ر. کاظمی»). */
  readonly author: string;
  /** Client role or company descriptor. */
  readonly role: string;
  /** The matter type, used as a pill on the card. */
  readonly matterType: string;
}
