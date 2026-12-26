import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Stat } from '../../../core/models/stat.model';

/** A single headline figure: oversized gold value above its label. */
@Component({
  selector: 'app-stat-block',
  templateUrl: './stat-block.html',
  styleUrl: './stat-block.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatBlockComponent {
  /** The figure to render. */
  readonly stat = input.required<Stat>();
}
