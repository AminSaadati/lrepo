import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../../core/data/firm.data';
import { NAV_ITEMS } from '../../../core/data/navigation.data';
import { PRACTICE_AREAS } from '../../../core/data/practices.data';
import { ToastService } from '../../../core/services/toast.service';
import { jalaliYear } from '../../../core/utils/persian-format.util';
import { IconComponent } from '../icon/icon';
import { LogoComponent } from '../logo/logo';

/**
 * Site footer: brand block with a newsletter form, practice links, quick links
 * and contact/hours — plus the copyright bar.
 */
@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, LogoComponent, IconComponent],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  private readonly toast = inject(ToastService);

  /** Firm contact details and hours. */
  protected readonly firm = FIRM;

  /** Practice areas listed in the first link column. */
  protected readonly practices = PRACTICE_AREAS;

  /** Navigation minus the practices entry, which has its own column. */
  protected readonly quickLinks = NAV_ITEMS.filter((item) => item.path !== '/practices');

  /** Jalali year shown in the copyright line. */
  protected readonly year = jalaliYear();

  /**
   * Handles the demo newsletter form: validates the address and reports the
   * outcome through the toast host, never inline.
   *
   * @param event Submit event, prevented so the page does not reload.
   * @param input The email field, cleared on success.
   */
  protected subscribe(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    const value = input.value.trim();

    if (!value) {
      this.toast.error('نشانی رایانامه را وارد کنید.');
      return;
    }

    this.toast.success('عضویت شما در خبرنامه ثبت شد.');
    input.value = '';
  }
}
