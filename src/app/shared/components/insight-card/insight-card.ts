import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Insight } from '../../../core/models/insight.model';
import { formatPersianDate, toPersianDigits } from '../../../core/utils/persian-format.util';
import { IconComponent } from '../icon/icon';

/** Article tile: category pill, Jalali date, headline, excerpt and reading time. */
@Component({
  selector: 'app-insight-card',
  imports: [RouterLink, IconComponent],
  templateUrl: './insight-card.html',
  styleUrl: './insight-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InsightCardComponent {
  /** The article this tile represents. */
  readonly insight = input.required<Insight>();

  /** Publication date rendered in the Jalali calendar. */
  protected readonly date = computed(() => formatPersianDate(this.insight().publishedAt));

  /** Reading time in Persian digits. */
  protected readonly reading = computed(() => toPersianDigits(this.insight().readingMinutes));
}
