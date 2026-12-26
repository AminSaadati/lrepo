import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ATTORNEYS } from '../../core/data/attorneys.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { AttorneyCardComponent } from '../../shared/components/attorney-card/attorney-card';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';

/** Index of every lawyer in the firm. */
@Component({
  selector: 'app-team-page',
  imports: [RouterLink, RevealDirective, AttorneyCardComponent, CtaBandComponent],
  templateUrl: './team.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamPage {
  private readonly seo = inject(SeoService);

  /** The full roster. */
  protected readonly attorneys = ATTORNEYS;

  constructor() {
    this.seo.update({
      title: 'وکلای دفتر | دفتر حقوقی پارس و همکاران',
      description:
        'وکلای پایه یک دفتر حقوقی پارس و همکاران در حوزه‌های شرکتی، ملکی، خانواده، کیفری اقتصادی، کار و مالکیت فکری.',
    });
  }
}
