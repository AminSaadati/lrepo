/** One stage of the firm's intake-to-resolution workflow. */
export interface ProcessStep {
  /** Pre-formatted Persian numeral (e.g. «۰۱») so no digit conversion is needed. */
  readonly order: string;
  /** Stage title. */
  readonly title: string;
  /** One or two sentences describing what happens and what the client gets. */
  readonly text: string;
}
