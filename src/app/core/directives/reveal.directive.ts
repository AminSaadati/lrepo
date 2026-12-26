import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Fraction of the viewport the element must cross before it is revealed. */
const VISIBILITY_THRESHOLD = 0.12;

/** Keep the reveal slightly inside the viewport so it never fires at the edge. */
const ROOT_MARGIN = '0px 0px -12% 0px';

/**
 * Reveals an element once when it scrolls into view.
 *
 * Adds the global `reveal` class itself, so markup only needs the attribute:
 * `<section appReveal [appRevealDelay]="120">`.
 *
 * Users who asked their OS for reduced motion get the final state immediately
 * and no observer is ever created.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  /** Optional stagger in milliseconds, applied through a CSS custom property. */
  readonly revealDelay = input<number>(0, { alias: 'appRevealDelay' });

  ngOnInit(): void {
    const element = this.host.nativeElement;

    if (this.prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      element.classList.add('reveal', 'is-visible');
      return;
    }

    element.classList.add('reveal');

    const delay = this.revealDelay();
    if (delay > 0) {
      element.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          entry.target.classList.add('is-visible');
          // One-shot: stop tracking as soon as the element has been revealed.
          this.observer?.unobserve(entry.target);
        }
      },
      { threshold: VISIBILITY_THRESHOLD, rootMargin: ROOT_MARGIN },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  /** Reads the OS-level motion preference, guarding for non-browser runtimes. */
  private prefersReducedMotion(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
