import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../../core/data/firm.data';
import { IconComponent } from '../icon/icon';

/**
 * Sticky call/consult bar for small screens. Hiring a lawyer often starts on a
 * phone in a hurry, so the primary action never requires scrolling back up.
 */
@Component({
  selector: 'app-mobile-call-bar',
  imports: [RouterLink, IconComponent],
  templateUrl: './mobile-call-bar.html',
  styleUrl: './mobile-call-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileCallBarComponent {
  /** Firm contact details used for the call action. */
  protected readonly firm = FIRM;
}
