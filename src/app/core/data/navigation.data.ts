import type { NavItem } from '../models/nav-item.model';
import { PRACTICE_AREAS } from './practices.data';

/** Primary navigation. Deliberately capped at six items — a shorter menu reads
 *  as a firm that knows what it does. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'خانه', path: '/' },
  { label: 'درباره ما', path: '/about' },
  {
    label: 'حوزه‌های فعالیت',
    path: '/practices',
    children: PRACTICE_AREAS.map((practice) => ({
      label: practice.title,
      path: `/practices/${practice.slug}`,
    })),
  },
  { label: 'وکلا', path: '/team' },
  { label: 'مقالات', path: '/insights' },
  { label: 'تماس با ما', path: '/contact' },
];
