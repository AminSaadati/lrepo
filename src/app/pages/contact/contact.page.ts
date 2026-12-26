import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../core/data/firm.data';
import { PRACTICE_AREAS } from '../../core/data/practices.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { ConsultationService } from '../../core/services/consultation.service';
import { SeoService } from '../../core/services/seo.service';
import { ToastService } from '../../core/services/toast.service';
import { IconComponent } from '../../shared/components/icon/icon';

/** Persian digits in order, used to normalise numbers typed on a Persian keyboard. */
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Arabic-Indic digits, also common on phones. */
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/**
 * Converts Persian and Arabic-Indic digits to ASCII so the same validator works
 * whichever keyboard the visitor used.
 *
 * @param value Raw input text.
 * @returns Text with `۰-۹` and `٠-٩` replaced by ASCII digits.
 */
function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

/** Strips separators and converts the number to its canonical `09xxxxxxxxx` form. */
function normaliseMobile(value: string): string {
  return toLatinDigits(value).replace(/[\s-]/g, '');
}

/** Accepts only Iranian mobile numbers, allowing Persian digits and separators. */
function mobileValidator(control: AbstractControl): ValidationErrors | null {
  const raw = String(control.value ?? '').trim();
  if (!raw) {
    // Emptiness is the `required` validator's concern, not this one.
    return null;
  }
  return /^09\d{9}$/.test(normaliseMobile(raw)) ? null : { mobile: true };
}

/** Contact page: consultation form plus office details. */
@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, ReactiveFormsModule, RevealDirective, IconComponent],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly consultation = inject(ConsultationService);
  private readonly toast = inject(ToastService);
  private readonly seo = inject(SeoService);

  /** Firm contact details and opening hours. */
  protected readonly firm = FIRM;

  /** Practice areas offered in the subject dropdown. */
  protected readonly practices = PRACTICE_AREAS;

  /** Busy flag owned by the submission service. */
  protected readonly submitting = this.consultation.isSubmitting;

  /** Consultation form. */
  protected readonly form = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, mobileValidator]],
    email: ['', [Validators.email]],
    practiceSlug: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(20)]],
    consent: [false, [Validators.requiredTrue]],
  });

  constructor() {
    this.seo.update({
      title: 'تماس با ما | دفتر حقوقی پارس و همکاران',
      description:
        'درخواست مشاوره حقوقی، تلفن دفتر، نشانی و ساعت کاری دفتر حقوقی پارس و همکاران در تهران.',
    });
  }

  /** True once a control is invalid and the user has interacted with it. */
  protected showError(control: AbstractControl): boolean {
    return control.invalid && (control.touched || control.dirty);
  }

  /** Validates, submits and reports the result through the toast host. */
  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('لطفاً موارد مشخص‌شده در فرم را اصلاح کنید.');
      return;
    }

    const value = this.form.getRawValue();

    await this.consultation.submit({
      fullName: value.fullName.trim(),
      phone: normaliseMobile(value.phone),
      email: value.email.trim(),
      practiceSlug: value.practiceSlug,
      message: value.message.trim(),
    });

    this.toast.success(
      'درخواست شما ثبت شد؛ کارشناسان ما در اولین فرصت کاری با شما تماس می‌گیرند.',
    );

    this.form.reset({
      fullName: '',
      phone: '',
      email: '',
      practiceSlug: '',
      message: '',
      consent: false,
    });
  }
}
