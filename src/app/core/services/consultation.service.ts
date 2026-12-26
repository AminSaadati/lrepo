import { Injectable, signal } from '@angular/core';

/** Payload collected by the consultation form on the contact page. */
export interface ConsultationRequest {
  /** Client's full name. */
  readonly fullName: string;
  /** Contact phone number, digits as typed. */
  readonly phone: string;
  /** Optional email address. */
  readonly email: string;
  /** Slug of the practice area the matter belongs to. */
  readonly practiceSlug: string;
  /** Free-text description of the matter. */
  readonly message: string;
}

/** Simulated round-trip latency, so the busy state is actually visible. */
const SIMULATED_LATENCY_MS = 900;

/**
 * Demo submission client. The site is a static sample, so the request is held in
 * memory and resolved after a short delay instead of hitting a backend. The
 * shape of this service is what a real `HttpClient` call would replace.
 */
@Injectable({ providedIn: 'root' })
export class ConsultationService {
  private readonly pending = signal(false);
  private readonly submitted = signal<readonly ConsultationRequest[]>([]);

  /** True while a submission is in flight; drives the button's busy state. */
  readonly isSubmitting = this.pending.asReadonly();

  /** Everything submitted during this browser session. */
  readonly submissions = this.submitted.asReadonly();

  /**
   * Records a consultation request.
   *
   * @param request Validated form payload.
   * @returns A promise that resolves when the (simulated) request completes.
   */
  async submit(request: ConsultationRequest): Promise<void> {
    this.pending.set(true);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
      this.submitted.update((current) => [...current, request]);
    } finally {
      this.pending.set(false);
    }
  }
}
