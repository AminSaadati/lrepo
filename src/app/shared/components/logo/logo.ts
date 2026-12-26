import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FIRM } from '../../../core/data/firm.data';

/**
 * Brand lockup: a thin-stroke scales mark in a hairline frame plus the wordmark.
 * The mark is drawn inline so it inherits `currentColor` and stays crisp.
 */
@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
  styleUrl: './logo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  /** Edge length of the mark in pixels. */
  readonly size = input(44);

  /** Hides the wordmark and renders the mark alone. */
  readonly wordmark = input(true);

  /** Switches the wordmark to paper-on-ink colours. */
  readonly inverted = input(false);

  /** Firm name shown next to the mark. */
  protected readonly firmName = FIRM.name;
}
