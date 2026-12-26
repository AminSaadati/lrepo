import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INSIGHTS, INSIGHT_CATEGORIES } from '../../core/data/insights.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { InsightCardComponent } from '../../shared/components/insight-card/insight-card';

/** Article index with client-side category filtering. */
@Component({
  selector: 'app-insights-page',
  imports: [RouterLink, RevealDirective, InsightCardComponent, CtaBandComponent],
  templateUrl: './insights.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InsightsPage {
  private readonly seo = inject(SeoService);

  /** Categories available as filter chips. */
  protected readonly categories = INSIGHT_CATEGORIES;

  /** Currently selected category, or `null` for "all". */
  protected readonly active = signal<string | null>(null);

  /** Articles matching the active filter. */
  protected readonly articles = computed(() => {
    const active = this.active();
    return active === null ? INSIGHTS : INSIGHTS.filter((article) => article.category === active);
  });

  constructor() {
    this.seo.update({
      title: 'مقالات حقوقی | دفتر حقوقی پارس و همکاران',
      description:
        'یادداشت‌های کاربردی وکلا درباره قراردادها، دعاوی ملکی، حقوق کار، مالکیت فکری و پرونده‌های کیفری اقتصادی.',
    });
  }

  /** Applies a category filter, or clears it when the same chip is clicked again. */
  protected select(category: string | null): void {
    this.active.update((current) => (current === category ? null : category));
  }
}
