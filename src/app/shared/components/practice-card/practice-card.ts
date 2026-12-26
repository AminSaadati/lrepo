import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { PracticeArea } from '../../../core/models/practice-area.model';
import { IconComponent } from '../icon/icon';

/** Practice-area tile: icon, title, outcome line, entry price and a quiet link. */
@Component({
  selector: 'app-practice-card',
  imports: [RouterLink, IconComponent],
  templateUrl: './practice-card.html',
  styleUrl: './practice-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeCardComponent {
  /** The practice this tile represents. */
  readonly practice = input.required<PracticeArea>();
}
