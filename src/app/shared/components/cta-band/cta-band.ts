import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon';

/** Full-bleed ink call-to-action band used at the foot of most pages. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, IconComponent],
  templateUrl: './cta-band.html',
  styleUrl: './cta-band.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBandComponent {
  /** Headline of the band. */
  readonly title = input.required<string>();

  /** Supporting sentence. */
  readonly text = input('');

  /** Primary button label. */
  readonly primaryLabel = input('درخواست مشاوره');

  /** Primary button target. */
  readonly primaryPath = input('/contact');

  /** Optional secondary button label; hidden when empty. */
  readonly secondaryLabel = input('حوزه‌های فعالیت');

  /** Secondary button target. */
  readonly secondaryPath = input('/practices');
}
