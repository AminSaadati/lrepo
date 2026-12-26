import { DestroyRef, Injectable, inject, signal } from '@angular/core';

/** Visual tone of a message; maps to the two `.toast--*` modifiers. */
export type ToastTone = 'success' | 'error';

/** A single message currently on screen. */
export interface Toast {
  /** Monotonic identifier used for tracking and dismissal. */
  readonly id: number;
  /** Persian message text. */
  readonly message: string;
  /** Success or error styling. */
  readonly tone: ToastTone;
}

/** How long a message stays on screen when the caller does not override it. */
const DEFAULT_DURATION_MS = 4500;

/**
 * Signal-based toast queue. The app is zoneless, so every mutation goes through
 * a signal and Angular schedules change detection from that write.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly items = signal<readonly Toast[]>([]);
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private sequence = 0;

  /** Read-only view consumed by the toast host component. */
  readonly toasts = this.items.asReadonly();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearAllTimers());
  }

  /**
   * Pushes a message and schedules its automatic removal.
   *
   * @param message Persian text to display.
   * @param tone Success or error styling.
   * @param durationMs Lifetime in milliseconds.
   * @returns The identifier of the new message.
   */
  show(message: string, tone: ToastTone = 'success', durationMs = DEFAULT_DURATION_MS): number {
    this.sequence += 1;
    const toast: Toast = { id: this.sequence, message, tone };
    this.items.update((current) => [...current, toast]);

    const timer = setTimeout(() => this.dismiss(toast.id), durationMs);
    this.timers.set(toast.id, timer);

    return toast.id;
  }

  /** Convenience wrapper for a success message. */
  success(message: string, durationMs = DEFAULT_DURATION_MS): number {
    return this.show(message, 'success', durationMs);
  }

  /** Convenience wrapper for an error message. */
  error(message: string, durationMs = DEFAULT_DURATION_MS): number {
    return this.show(message, 'error', durationMs);
  }

  /**
   * Removes a message immediately (used by the close button).
   *
   * @param id Identifier returned by {@link show}.
   */
  dismiss(id: number): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
    this.items.update((current) => current.filter((toast) => toast.id !== id));
  }

  private clearAllTimers(): void {
    for (const timer of this.timers.values()) {
      clearTimeout(timer);
    }
    this.timers.clear();
  }
}
