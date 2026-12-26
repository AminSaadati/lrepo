import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { IconName } from '../../../core/models/icon.model';

/** One stroke shape inside an icon. `filled` switches from stroke to fill. */
interface IconShape {
  /** SVG path data on a 24×24 grid. */
  readonly d: string;
  /** True for solid glyphs such as the quote mark and social dots. */
  readonly filled?: boolean;
}

/** Hand-drawn icon set. A `Record<IconName, …>` keeps it exhaustive at compile time. */
const ICONS: Record<IconName, readonly IconShape[]> = {
  contract: [
    { d: 'M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z' },
    { d: 'M14 3.5V8h4.5' },
    { d: 'M9 12.5h6' },
    { d: 'M9 16.5h4' },
  ],
  property: [
    { d: 'M3 10.5 12 3l9 7.5' },
    { d: 'M5.5 9.5V21h13V9.5' },
    { d: 'M9.5 21v-6h5v6' },
  ],
  family: [
    { d: 'M5.5 8a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0' },
    { d: 'M2.5 20a6.5 6.5 0 0 1 13 0' },
    { d: 'M15.2 9.5a2.3 2.3 0 1 0 4.6 0 2.3 2.3 0 1 0-4.6 0' },
    { d: 'M15 14.7a5.5 5.5 0 0 1 6.5 5' },
  ],
  shield: [
    { d: 'M12 3 5 6v6c0 4 3 7.4 7 9 4-1.6 7-5 7-9V6z' },
    { d: 'm9 12 2 2 4-4' },
  ],
  briefcase: [
    { d: 'M5 7.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2z' },
    { d: 'M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5' },
    { d: 'M3 12.5h18' },
  ],
  badge: [
    { d: 'M6.5 9a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0' },
    { d: 'm8.6 13.6-1.4 7.2 4.8-2.5 4.8 2.5-1.4-7.2' },
  ],
  phone: [
    {
      d: 'M6.4 3.5h3l1.5 4-2 1.6a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.4 5.7a2 2 0 0 1 2-2.2z',
    },
  ],
  mobile: [
    {
      d: 'M9.5 2.5h5a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.5-2.5V5a2.5 2.5 0 0 1 2.5-2.5z',
    },
    { d: 'M10.5 18.2h3' },
  ],
  mail: [
    { d: 'M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z' },
    { d: 'm3.6 7.4 8.4 5.9 8.4-5.9' },
  ],
  pin: [
    { d: 'M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z' },
    { d: 'M9.4 10a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0' },
  ],
  clock: [
    { d: 'M3.5 12a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0' },
    { d: 'M12 7.4V12l3.1 2' },
  ],
  arrow: [{ d: 'M20 12H4.5' }, { d: 'm10.5 6-6 6 6 6' }],
  plus: [{ d: 'M12 5.5v13M5.5 12h13' }],
  minus: [{ d: 'M5.5 12h13' }],
  close: [{ d: 'm6.5 6.5 11 11M17.5 6.5l-11 11' }],
  menu: [{ d: 'M4 7h16M4 12h16M4 17h16' }],
  chevron: [{ d: 'm6.5 9.5 5.5 5.5 5.5-5.5' }],
  quote: [
    {
      d: 'M9.6 6.2C6.9 7.4 5.2 9.9 5.2 12.9c0 2.6 1.5 4.3 3.6 4.3 1.9 0 3.3-1.3 3.3-3.1 0-1.7-1.2-3-2.9-3-.3 0-.6 0-.8.1.4-1.6 1.4-2.8 2.8-3.5z',
      filled: true,
    },
    {
      d: 'M17.4 6.2c-2.7 1.2-4.4 3.7-4.4 6.7 0 2.6 1.5 4.3 3.6 4.3 1.9 0 3.3-1.3 3.3-3.1 0-1.7-1.2-3-2.9-3-.3 0-.6 0-.8.1.4-1.6 1.4-2.8 2.8-3.5z',
      filled: true,
    },
  ],
  check: [{ d: 'm5 12.5 4.6 4.6L19 7.2' }],
  star: [{ d: 'm12 3.6 2.6 5.5 6 .8-4.3 4.1 1 5.9-5.3-2.9-5.3 2.9 1-5.9L3.4 9.9l6-.8z' }],
  scale: [
    { d: 'M12 3.6v16.6' },
    { d: 'M6.5 20.4h11' },
    { d: 'M6.8 6.4h10.4' },
    { d: 'M6.8 6.4 3.8 13.6h6z' },
    { d: 'M17.2 6.4l-3 7.2h6z' },
  ],
  users: [
    { d: 'M5.6 8.2a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0' },
    { d: 'M2.4 20.2a6.6 6.6 0 0 1 13.2 0' },
    { d: 'M16.2 5.3a3.4 3.4 0 0 1 0 5.8' },
    { d: 'M18.4 20.2a6.5 6.5 0 0 0-2.5-5.1' },
  ],
  linkedin: [
    { d: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z' },
    { d: 'M8.2 10.6v6.2' },
    { d: 'M8.2 7.4a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0', filled: true },
    { d: 'M12 16.8v-3.4a2.4 2.4 0 0 1 4.8 0v3.4' },
  ],
  instagram: [
    { d: 'M8.5 3.5h7a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5z' },
    { d: 'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0' },
    { d: 'M15.9 7.2a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0', filled: true },
  ],
  telegram: [
    {
      d: 'M21.4 4.3 2.7 11.4a.6.6 0 0 0 .1 1.1l4.6 1.5 1.7 5.4a.6.6 0 0 0 1.1.2l2.6-3.4 4.7 3.5a.6.6 0 0 0 .9-.3z',
    },
    { d: 'm7.4 14 11-9.2-8 10.2' },
  ],
};

/**
 * Renders one icon from the hand-drawn set. Decorative by default
 * (`aria-hidden`), so any meaningful icon must carry adjacent visible text.
 */
@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  /** Icon key from the closed `IconName` union. */
  readonly name = input.required<IconName>();

  /** Rendered square size in pixels. */
  readonly size = input(20);

  /** Stroke thickness on the 24×24 grid. */
  readonly strokeWidth = input(1.6);

  /** Shapes for the current icon. */
  protected readonly shapes = computed<readonly IconShape[]>(() => ICONS[this.name()]);
}
