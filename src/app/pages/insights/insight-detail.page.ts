import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findAttorney } from '../../core/data/attorneys.data';
import { findInsight, relatedInsights } from '../../core/data/insights.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { formatPersianDate, toPersianDigits } from '../../core/utils/persian-format.util';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { IconComponent } from '../../shared/components/icon/icon';
import { InsightCardComponent } from '../../shared/components/insight-card/insight-card';

/** A single article, with its author box and related reading. */
@Component({
  selector: 'app-insight-detail-page',
  imports: [RouterLink, RevealDirective, IconComponent, InsightCardComponent, CtaBandComponent],
  templateUrl: './insight-detail.page.html',
  styleUrl: './insight-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InsightDetailPage {
  private readonly seo = inject(SeoService);

  /** Article slug from the URL. */
  readonly slug = input.required<string>();

  /** Resolved article, or `null` for an unknown slug. */
  protected readonly insight = computed(() => findInsight(this.slug()));

  /** Author of the current article. */
  protected readonly author = computed(() => {
    const insight = this.insight();
    return insight ? findAttorney(insight.authorSlug) : null;
  });

  /** Three further articles, same category first. */
  protected readonly related = computed(() => {
    const insight = this.insight();
    return insight ? relatedInsights(insight.slug, 3) : [];
  });

  /** Publication date in the Jalali calendar. */
  protected readonly date = computed(() => {
    const insight = this.insight();
    return insight ? formatPersianDate(insight.publishedAt) : '';
  });

  /** Reading time in Persian digits. */
  protected readonly reading = computed(() => toPersianDigits(this.insight()?.readingMinutes ?? 0));

  constructor() {
    effect(() => {
      const insight = this.insight();
      if (!insight) {
        return;
      }
      this.seo.update({
        title: `${insight.title} | دفتر حقوقی پارس و همکاران`,
        description: insight.excerpt,
      });
    });
  }
}
