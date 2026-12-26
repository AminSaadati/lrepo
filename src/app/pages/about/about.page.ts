import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../core/data/firm.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import type { IconName } from '../../core/models/icon.model';
import { SeoService } from '../../core/services/seo.service';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { IconComponent } from '../../shared/components/icon/icon';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading';

/** A firm value shown in the values grid. */
interface FirmValue {
  /** Value name. */
  readonly title: string;
  /** How the value shows up in daily work. */
  readonly text: string;
  /** Icon key. */
  readonly icon: IconName;
}

/** A single point on the firm's timeline. */
interface Milestone {
  /** Persian year. */
  readonly year: string;
  /** What happened. */
  readonly title: string;
  /** Why it mattered. */
  readonly text: string;
}

/** About page: story, values, timeline and office facts. */
@Component({
  selector: 'app-about-page',
  imports: [RouterLink, RevealDirective, IconComponent, SectionHeadingComponent, CtaBandComponent],
  templateUrl: './about.page.html',
  styleUrl: './about.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  private readonly seo = inject(SeoService);

  /** Firm identity and contact details. */
  protected readonly firm = FIRM;

  /** Quick facts panel. */
  protected readonly facts = [
    { label: 'سال تأسیس', value: FIRM.foundedYear },
    { label: 'وکیل و کارشناس', value: '۱۲ نفر' },
    { label: 'حوزه اصلی', value: 'حقوق کسب‌وکار و دعاوی ملکی' },
    { label: 'نشانی', value: 'تهران، ولیعصر، برج نگین' },
  ];

  /** Values rendered as cards. */
  protected readonly values: readonly FirmValue[] = [
    {
      title: 'صداقت در ارزیابی',
      text: 'اگر شانس موفقیت پرونده کم باشد، همان جلسه اول گفته می‌شود.',
      icon: 'scale',
    },
    {
      title: 'یک وکیل مسئول',
      text: 'برای هر پرونده یک نفر پاسخگو است؛ نه یک تیم بی‌نام.',
      icon: 'users',
    },
    {
      title: 'محرمانگی کامل',
      text: 'اسناد و گفت‌وگوها فقط در دسترس وکیل همان پرونده است.',
      icon: 'shield',
    },
    {
      title: 'پاسخ در ۲۴ ساعت',
      text: 'هر پرسش موکل، حداکثر تا پایان روز کاری بعد پاسخ می‌گیرد.',
      icon: 'clock',
    },
  ];

  /** Firm history, oldest first. */
  protected readonly milestones: readonly Milestone[] = [
    {
      year: '۱۳۸۵',
      title: 'آغاز کار با حقوق کسب‌وکار',
      text: 'دفتر با تمرکز بر قراردادهای تجاری و اختلاف سهامداران فعالیت خود را شروع کرد.',
    },
    {
      year: '۱۳۹۲',
      title: 'تشکیل تیم دعاوی ملکی',
      text: 'با اضافه شدن دو وکیل متخصص ثبتی، پرونده‌های ملکی و خلع ید به حوزه‌های اصلی اضافه شد.',
    },
    {
      year: '۱۳۹۸',
      title: 'راه‌اندازی واحد مالکیت فکری',
      text: 'همراه با رشد کسب‌وکارهای فناوری، ثبت برند و قراردادهای فناوری به خدمات دفتر اضافه شد.',
    },
    {
      year: '۱۴۰۲',
      title: 'پذیرش در فهرست داوران',
      text: 'پذیرش به‌عنوان داور در اتاق بازرگانی، مسیر حل اختلاف خارج از دادگاه را هموارتر کرد.',
    },
    {
      year: '۱۴۰۴',
      title: 'دوازده وکیل و کارشناس',
      text: 'امروز شش حوزه تخصصی با تیمی از وکلا و کارشناسان مالی و ثبتی پوشش داده می‌شود.',
    },
  ];

  constructor() {
    this.seo.update({
      title: 'درباره ما | دفتر حقوقی پارس و همکاران',
      description:
        'دفتر حقوقی پارس و همکاران از سال ۱۳۸۵ با تمرکز بر حقوق کسب‌وکار و دعاوی ملکی فعالیت می‌کند؛ ارزش‌ها، مسیر و تیم دفتر.',
    });
  }
}
