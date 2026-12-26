/**
 * Every icon the UI is allowed to render. Keeping this a closed union means the
 * shared icon component can switch exhaustively and a typo in a data file
 * becomes a compile error instead of a silently missing glyph.
 */
export type IconName =
  | 'contract'
  | 'property'
  | 'family'
  | 'shield'
  | 'briefcase'
  | 'badge'
  | 'phone'
  | 'mobile'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'arrow'
  | 'plus'
  | 'minus'
  | 'close'
  | 'menu'
  | 'chevron'
  | 'quote'
  | 'check'
  | 'star'
  | 'scale'
  | 'users'
  | 'linkedin'
  | 'instagram'
  | 'telegram';
