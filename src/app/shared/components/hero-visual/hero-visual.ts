import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { IconComponent } from '../icon/icon';

/**
 * Statue-of-justice hero visual.
 *
 * Owns the arch frame, the statue, the rotating gold seal and the floating case
 * card, plus the pointer interaction: a 3D tilt of the frame, layered parallax
 * and a spotlight that follows the cursor. All motion is disabled for users who
 * asked for reduced motion or who are on a coarse (touch) pointer.
 *
 * Parallax offsets are published as the `--px` / `--py` CSS custom properties on
 * the host element via `style.setProperty`. This is deliberate: a template
 * binding such as `[style.--px]` is not reliable in Angular.
 */
@Component({
  selector: 'app-hero-visual',
  imports: [IconComponent],
  templateUrl: './hero-visual.html',
  styleUrl: './hero-visual.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroVisualComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  /** True while the statue caption is revealed by a click or tap. */
  protected readonly captionOpen = signal(false);

  /** Whether tilt and spotlight should run at all on this device. */
  private readonly motionEnabled = this.supportsFineHover();

  private frame = 0;
  private nextX = 0;
  private nextY = 0;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.frame) {
        cancelAnimationFrame(this.frame);
      }
    });
  }

  /**
   * Tracks the pointer and schedules one frame of movement.
   *
   * @param event Pointer event fired over the visual.
   */
  @HostListener('pointermove', ['$event'])
  protected onPointerMove(event: PointerEvent): void {
    if (!this.motionEnabled) {
      return;
    }

    const rect = this.host.nativeElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    // Normalise the position to the -1…1 range around the centre of the visual.
    this.nextX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.nextY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    if (this.frame) {
      return;
    }

    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.writeOffsets(this.nextX, this.nextY);
    });
  }

  /** Eases the visual back to rest when the pointer leaves. */
  @HostListener('pointerleave')
  protected onPointerLeave(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
    this.writeOffsets(0, 0);
  }

  /** Shows or hides the caption under the frame. */
  protected toggleCaption(): void {
    this.captionOpen.update((open) => !open);
  }

  private writeOffsets(x: number, y: number): void {
    const style = this.host.nativeElement.style;
    style.setProperty('--px', x.toFixed(3));
    style.setProperty('--py', y.toFixed(3));
  }

  /** Requires both a motion-friendly setting and a precise pointer. */
  private supportsFineHover(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }

    return (
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }
}
