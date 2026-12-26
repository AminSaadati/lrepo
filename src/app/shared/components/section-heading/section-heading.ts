import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon';

/** Standard section header: eyebrow label, `h2`, optional lead and trailing link. */
@Component({
  selector: 'app-section-heading',
  imports: [RouterLink, IconComponent],
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingComponent {
  /** Small label above the title. */
  readonly eyebrow = input('');

  /** Section title, rendered as `h2`. */
  readonly title = input.required<string>();

  /** Optional supporting paragraph. */
  readonly lead = input('');

  /** Horizontal alignment; `center` stacks the block. */
  readonly align = input<'start' | 'center'>('start');

  /** Optional trailing link label. */
  readonly linkLabel = input('');

  /** Target of the trailing link. */
  readonly linkPath = input('/', { transform: (value: string) => value });
}
