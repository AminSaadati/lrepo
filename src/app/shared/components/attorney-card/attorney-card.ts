import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Attorney } from '../../../core/models/attorney.model';
import { toPersianDigits } from '../../../core/utils/persian-format.util';

/** Editorial attorney tile: soft-cornered square monogram portrait above the credentials. */
@Component({
  selector: 'app-attorney-card',
  imports: [RouterLink],
  templateUrl: './attorney-card.html',
  styleUrl: './attorney-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttorneyCardComponent {
  /** The attorney this tile represents. */
  readonly attorney = input.required<Attorney>();

  /** Years of experience in Persian digits. */
  protected readonly years = computed(() => toPersianDigits(this.attorney().yearsExperience));
}
