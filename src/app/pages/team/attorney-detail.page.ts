import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findAttorney } from '../../core/data/attorneys.data';
import { insightsByAuthor } from '../../core/data/insights.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { toPersianDigits } from '../../core/utils/persian-format.util';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { IconComponent } from '../../shared/components/icon/icon';
import { InsightCardComponent } from '../../shared/components/insight-card/insight-card';

/** Editorial profile for one attorney, with their published articles. */
@Component({
  selector: 'app-attorney-detail-page',
  imports: [RouterLink, RevealDirective, IconComponent, InsightCardComponent, CtaBandComponent],
  templateUrl: './attorney-detail.page.html',
  styleUrl: './attorney-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttorneyDetailPage {
  private readonly seo = inject(SeoService);

  /** Attorney slug from the URL. */
  readonly slug = input.required<string>();

  /** Resolved attorney, or `null` for an unknown slug. */
  protected readonly attorney = computed(() => findAttorney(this.slug()));

  /** Articles authored by this attorney. */
  protected readonly articles = computed(() => {
    const attorney = this.attorney();
    return attorney ? insightsByAuthor(attorney.slug) : [];
  });

  /** Years of experience in Persian digits. */
  protected readonly years = computed(() => toPersianDigits(this.attorney()?.yearsExperience ?? 0));

  constructor() {
    effect(() => {
      const attorney = this.attorney();
      if (!attorney) {
        return;
      }
      this.seo.update({
        title: `${attorney.fullName} | دفتر حقوقی پارس و همکاران`,
        description: `${attorney.role} با ${attorney.yearsExperience} سال سابقه در ${attorney.expertise.join('، ')}.`,
      });
    });
  }
}
