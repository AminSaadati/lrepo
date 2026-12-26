/** A headline figure displayed in the statistics bands. */
export interface Stat {
  /** Pre-formatted value, Persian digits, e.g. «۱۲۰۰+». */
  readonly value: string;
  /** What the number measures. */
  readonly label: string;
  /** Optional clarifying line shown under the label. */
  readonly note?: string;
}
