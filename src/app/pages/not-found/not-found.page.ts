import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { IconComponent } from '../../shared/components/icon/icon';

/** Catch-all 404 page. */
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, IconComponent],
  templateUrl: './not-found.page.html',
  styleUrl: './not-found.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.update({
      title: 'صفحه پیدا نشد | دفتر حقوقی پارس و همکاران',
      description: 'نشانی واردشده در این سایت وجود ندارد.',
    });
  }
}
