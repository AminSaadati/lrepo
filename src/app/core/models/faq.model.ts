/** A question/answer pair rendered by the shared accordion. */
export interface Faq {
  /** The client's question, phrased the way a real person would ask it. */
  readonly question: string;
  /** Short, direct Persian answer. */
  readonly answer: string;
}
