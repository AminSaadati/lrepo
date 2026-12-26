import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { attorneysBySlugs } from '../../core/data/attorneys.data';
import { findPractice } from '../../core/data/practices.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { AttorneyCardComponent } from '../../shared/components/attorney-card/attorney-card';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { FaqAccordionComponent } from '../../shared/components/faq-accordion/faq-accordion';
import { IconComponent } from '../../shared/components/icon/icon';

/**
 * One practice area. The route parameter arrives through
 * `withComponentInputBinding()`, and the page renders an in-place fallback when
 * the slug is unknown rather than navigating away mid-render.
 */
@Component({
  selector: 'app-practice-detail-page',
  imports: [
    RouterLink,
    RevealDirective,
    IconComponent,
    AttorneyCardComponent,
    FaqAccordionComponent,
    CtaBandComponent,
  ],
  templateUrl: './practice-detail.page.html',
  styleUrl: './practice-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeDetailPage {
  private readonly seo = inject(SeoService);

  /** Practice slug from the URL. */
  readonly slug = input.required<string>();

  /** Resolved practice, or `null` for an unknown slug. */
  protected readonly practice = computed(() => findPractice(this.slug()));

  /** Attorneys who lead this practice. */
  protected readonly attorneys = computed(() => {
    const practice = this.practice();
    return practice ? attorneysBySlugs(practice.attorneys) : [];
  });

  constructor() {
    effect(() => {
      const practice = this.practice();
      if (!practice) {
        return;
      }
      this.seo.update({
        title: `${practice.title} | دفتر حقوقی پارس و همکاران`,
        description: practice.outcome,
      });
    });
  }
}
