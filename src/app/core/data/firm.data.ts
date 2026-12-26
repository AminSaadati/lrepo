import type { Firm } from '../models/firm.model';

/**
 * Firm-wide content. Every page reads contact details, hours and headline
 * figures from here so the demo can be re-branded by editing one file.
 */
export const FIRM: Firm = {
  name: 'پارس و همکاران',
  legalName: 'دفتر حقوقی پارس و همکاران',
  tagline: 'وکالت تخصصی برای تصمیم‌های دشوار',
  foundedYear: '۱۳۸۵',
  intro:
    'دفتر حقوقی پارس و همکاران از سال ۱۳۸۵ با تمرکز بر حقوق کسب‌وکار و دعاوی پیچیده ملکی فعالیت می‌کند. باور ما این است که بهترین نتیجه حقوقی، نتیجه‌ای است که پیش از طرح دعوا طراحی شده باشد؛ به همین دلیل هر پرونده با یک جلسه ارزیابی و یک نقشه راه مکتوب آغاز می‌شود.',

  phone: {
    label: 'تلفن دفتر',
    value: '۰۲۱ - ۸۸۷۷۴۴۵۵',
    href: 'tel:+982188774455',
    icon: 'phone',
  },
  mobile: {
    label: 'خط مشاوره',
    value: '۰۹۱۲ ۳۴۵ ۶۷۸۹',
    href: 'tel:+989123456789',
    icon: 'mobile',
  },
  email: {
    label: 'رایانامه',
    value: 'info@parslegal.ir',
    href: 'mailto:info@parslegal.ir',
    icon: 'mail',
  },
  address: {
    label: 'نشانی دفتر',
    value: 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، برج نگین، طبقه نهم، واحد ۹۰۲',
    href: 'https://neshan.org/maps',
    icon: 'pin',
  },

  hours: [
    { days: 'شنبه تا چهارشنبه', hours: '۹:۰۰ تا ۱۸:۰۰' },
    { days: 'پنجشنبه', hours: '۹:۰۰ تا ۱۳:۰۰' },
    { days: 'جمعه و تعطیلات رسمی', hours: 'تعطیل' },
  ],

  socials: [
    { label: 'لینکدین', href: 'https://www.linkedin.com', icon: 'linkedin' },
    { label: 'اینستاگرام', href: 'https://www.instagram.com', icon: 'instagram' },
    { label: 'تلگرام', href: 'https://telegram.org', icon: 'telegram' },
  ],

  stats: [
    { value: '۱۸+', label: 'سال تجربه حقوقی' },
    { value: '۱۲۰۰+', label: 'پرونده مختومه' },
    { value: '۹۸٪', label: 'رضایت موکلان' },
    { value: '۱۲', label: 'وکیل و کارشناس' },
  ],

  credentials: [
    { title: 'کانون وکلای دادگستری تهران', detail: 'پروانه پایه یک' },
    { title: 'مرکز وکلای قوه قضائیه', detail: 'عضو رسمی' },
    { title: 'انجمن حقوق شرکت‌ها', detail: 'عضو هیئت مدیره' },
    { title: 'داوری اتاق بازرگانی ایران', detail: 'داور پذیرفته‌شده' },
    { title: 'کمیته حقوقی انجمن فناوری', detail: 'مشاور ارشد' },
  ],
};
