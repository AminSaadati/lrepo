import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRACTICE_AREAS } from '../../core/data/practices.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { PracticeCardComponent } from '../../shared/components/practice-card/practice-card';

/** Index of every practice area. */
@Component({
  selector: 'app-practices-page',
  imports: [RouterLink, RevealDirective, PracticeCardComponent, CtaBandComponent],
  templateUrl: './practices.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticesPage {
  private readonly seo = inject(SeoService);

  /** All practice areas, each linking to its own page. */
  protected readonly practices = PRACTICE_AREAS;

  constructor() {
    this.seo.update({
      title: 'حوزه‌های فعالیت | دفتر حقوقی پارس و همکاران',
      description:
        'شش حوزه تخصصی دفتر: حقوق شرکت‌ها، دعاوی ملکی، حقوق خانواده، کیفری اقتصادی، حقوق کار و مالکیت فکری.',
    });
  }
}
