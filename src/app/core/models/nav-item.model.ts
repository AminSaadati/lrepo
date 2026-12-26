/** One entry of the primary navigation, optionally with a dropdown. */
export interface NavItem {
  /** Persian label. */
  readonly label: string;
  /** Router link target. */
  readonly path: string;
  /** Child links rendered in the desktop panel and the mobile drawer. */
  readonly children?: readonly NavLink[];
}

/** A leaf link inside a navigation dropdown. */
export interface NavLink {
  /** Persian label. */
  readonly label: string;
  /** Router link target. */
  readonly path: string;
}
