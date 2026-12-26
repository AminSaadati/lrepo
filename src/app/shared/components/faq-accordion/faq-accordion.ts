import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import type { Faq } from '../../../core/models/faq.model';
import { IconComponent } from '../icon/icon';

/** Monotonic seed, so each accordion instance produces unique panel ids. */
let uidSeed = 0;

/**
 * Accessible single-open accordion. Uses `aria-expanded` / `aria-controls` and a
 * `grid-template-rows` transition, which animates without measuring the content.
 */
@Component({
  selector: 'app-faq-accordion',
  imports: [IconComponent],
  templateUrl: './faq-accordion.html',
  styleUrl: './faq-accordion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqAccordionComponent {
  /** Questions to render; the first one starts open. */
  readonly items = input.required<readonly Faq[]>();

  /** Unique prefix for the generated `id`/`aria-controls` pairs. */
  protected readonly uid = `faq-${(uidSeed += 1)}`;

  /** Index of the open panel, or `null` when everything is collapsed. */
  protected readonly openIndex = signal<number | null>(0);

  /** Opens the clicked panel, or closes it when it is already open. */
  protected toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
