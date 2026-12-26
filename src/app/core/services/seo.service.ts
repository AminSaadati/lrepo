import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** The per-page metadata the router-level pages are responsible for setting. */
export interface PageMeta {
  /** Full document title, e.g. «حوزه‌های فعالیت | دفتر حقوقی پارس و همکاران». */
  readonly title: string;
  /** Meta description, one sentence, Persian. */
  readonly description: string;
}

/**
 * Small wrapper over Angular's `Title` and `Meta` services so each routed page
 * updates the document head with a single call.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  /**
   * Applies the page title plus the description and Open Graph tags.
   *
   * @param page Title/description pair for the active route.
   */
  update(page: PageMeta): void {
    this.titleService.setTitle(page.title);
    this.metaService.updateTag({ name: 'description', content: page.description });
    this.metaService.updateTag({ property: 'og:title', content: page.title });
    this.metaService.updateTag({ property: 'og:description', content: page.description });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
  }
}
