import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ATTORNEYS } from '../../core/data/attorneys.data';
import { FIRM } from '../../core/data/firm.data';
import { GENERAL_FAQS } from '../../core/data/faqs.data';
import { latestInsights } from '../../core/data/insights.data';
import { PRACTICE_AREAS } from '../../core/data/practices.data';
import { PROCESS_STEPS } from '../../core/data/process.data';
import { TESTIMONIALS } from '../../core/data/testimonials.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { AttorneyCardComponent } from '../../shared/components/attorney-card/attorney-card';
import { CtaBandComponent } from '../../shared/components/cta-band/cta-band';
import { FaqAccordionComponent } from '../../shared/components/faq-accordion/faq-accordion';
import { HeroVisualComponent } from '../../shared/components/hero-visual/hero-visual';
import { IconComponent } from '../../shared/components/icon/icon';
import { InsightCardComponent } from '../../shared/components/insight-card/insight-card';
import { PracticeCardComponent } from '../../shared/components/practice-card/practice-card';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading';
import { StatBlockComponent } from '../../shared/components/stat-block/stat-block';

/** The firm's working principles, shown in the ink band. */
interface Principle {
  /** Short principle name. */
  readonly title: string;
  /** One sentence explaining what it means in practice. */
  readonly text: string;
}

/** Home page: the full narrative from promise to consultation request. */
@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    RevealDirective,
    HeroVisualComponent,
    IconComponent,
    SectionHeadingComponent,
    PracticeCardComponent,
    AttorneyCardComponent,
    InsightCardComponent,
    StatBlockComponent,
    FaqAccordionComponent,
    CtaBandComponent,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly seo = inject(SeoService);

  /** Firm identity, contact details and headline figures. */
  protected readonly firm = FIRM;

  /** All six practice areas. */
  protected readonly practices = PRACTICE_AREAS;

  /** First three headline figures, used in the hero trust row. */
  protected readonly heroFacts = FIRM.stats.slice(0, 3);

  /** Working method, four stages. */
  protected readonly steps = PROCESS_STEPS;

  /** Four attorneys previewed on the home page. */
  protected readonly attorneys = ATTORNEYS.slice(0, 4);

  /** Three client quotes. */
  protected readonly testimonials = TESTIMONIALS.slice(0, 3);

  /** Three most recent articles. */
  protected readonly insights = latestInsights(3);

  /** The five most common questions. */
  protected readonly faqs = GENERAL_FAQS.slice(0, 5);

  /** Principles rendered in the dark band. */
  protected readonly principles: readonly Principle[] = [
    {
      title: 'ارزیابی صادقانه',
      text: 'اگر پرونده شما مسیر روشنی نداشته باشد، همان جلسه اول گفته می‌شود؛ نه شش ماه بعد.',
    },
    {
      title: 'نقشه راه مکتوب',
      text: 'پیش از هر اقدام، مسیر، زمان و هزینه به‌صورت مکتوب در اختیار شما قرار می‌گیرد.',
    },
    {
      title: 'گزارش مستمر',
      text: 'در هر مرحله از پرونده، گزارش پیشرفت و تصمیم بعدی را دریافت می‌کنید.',
    },
  ];

  constructor() {
    this.seo.update({
      title: 'دفتر حقوقی پارس و همکاران | وکالت تخصصی در تهران',
      description:
        'وکالت تخصصی حقوق شرکت‌ها، دعاوی ملکی، خانواده، کیفری اقتصادی، کار و مالکیت فکری؛ با ارزیابی صادقانه پرونده و نقشه راه مکتوب.',
    });
  }
}
