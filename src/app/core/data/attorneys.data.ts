import type { Attorney } from '../models/attorney.model';

/**
 * The lawyers shown on the team page. `portraitTone` picks one of the red/gray
 * portrait tones so the grid reads as an art-directed set, not identical tiles.
 */
export const ATTORNEYS: readonly Attorney[] = [
  {
    slug: 'saeed-parsa',
    fullName: 'دکتر سعید پارسا',
    role: 'مدیر دفتر و وکیل پایه یک',
    barNumber: '۱۲۳۴۵',
    yearsExperience: 18,
    expertise: ['حقوق شرکت‌ها', 'قراردادهای سرمایه‌گذاری', 'داوری تجاری'],
    bio: [
      'سعید پارسا دفتر را در سال ۱۳۸۵ با تمرکز بر حقوق کسب‌وکار بنیان گذاشت. او در هجده سال گذشته بیش از دویست قرارداد سرمایه‌گذاری و انتقال سهام را تنظیم یا بازنگری کرده است.',
      'رویکرد او این است که پرونده تجاری پیش از دادگاه و در اتاق جلسه حل شود؛ بخش زیادی از کار او حضور در مذاکرات و بازنویسی بندهایی است که بعدها به اختلاف تبدیل می‌شوند.',
    ],
    education: [
      'دکتری حقوق خصوصی، دانشگاه تهران',
      'کارشناسی ارشد حقوق تجارت بین‌الملل، دانشگاه شهید بهشتی',
    ],
    languages: ['فارسی', 'انگلیسی'],
    initials: 'س پ',
    portraitTone: 'burgundy',
    email: 's.parsa@parslegal.ir',
  },
  {
    slug: 'shirin-mousavi',
    fullName: 'شیرین موسوی',
    role: 'وکیل حقوق خانواده',
    barNumber: '۲۴۸۹۱',
    yearsExperience: 14,
    expertise: ['طلاق توافقی', 'حضانت', 'تقسیم اموال'],
    bio: [
      'شیرین موسوی چهارده سال است که در دادگاه خانواده و در جلسات سازش کار می‌کند. تمرکز او بر پرونده‌هایی است که در آن‌ها منافع فرزند، محور تصمیم است.',
      'او جلسات را جداگانه برگزار می‌کند و پیش از هر اقدام قضایی، تصویری واقع‌بینانه از زمان، هزینه و نتیجه احتمالی ارائه می‌دهد.',
    ],
    education: [
      'کارشناسی ارشد حقوق خصوصی، دانشگاه علامه طباطبایی',
      'دوره تخصصی میانجی‌گری خانواده، مرکز وکلا',
    ],
    languages: ['فارسی'],
    initials: 'ش م',
    portraitTone: 'slate',
    email: 's.mousavi@parslegal.ir',
  },
  {
    slug: 'amirhossein-rastegar',
    fullName: 'امیرحسین رستگار',
    role: 'وکیل دعاوی ملکی',
    barNumber: '۱۹۷۵۴',
    yearsExperience: 16,
    expertise: ['خلع ید', 'الزام به تنظیم سند', 'دعاوی پیمانکاری'],
    bio: [
      'امیرحسین رستگار شانزده سال است که پرونده‌های ملکی و ثبتی را پیگیری می‌کند؛ از پرونده‌های قدیمی با اسناد عادی تا اختلاف‌های پیمانکاری ساختمان.',
      'او هر پرونده را با بازدید میدانی و تأمین دلیل شروع می‌کند، چون معتقد است سرنوشت دعاوی ملکی در همان هفته‌های اول تعیین می‌شود.',
    ],
    education: [
      'کارشناسی ارشد حقوق خصوصی، دانشگاه تربیت مدرس',
      'دوره تخصصی کارشناسی رسمی املاک',
    ],
    languages: ['فارسی', 'انگلیسی'],
    initials: 'ا ر',
    portraitTone: 'rose',
    email: 'a.rastegar@parslegal.ir',
  },
  {
    slug: 'negar-tehrani',
    fullName: 'نگار تهرانی',
    role: 'وکیل کیفری اقتصادی',
    barNumber: '۳۱۲۶۷',
    yearsExperience: 11,
    expertise: ['جرایم مالیاتی', 'چک و اسناد تجاری', 'رفع توقیف اموال'],
    bio: [
      'نگار تهرانی در پرونده‌های کیفری اقتصادی و مالیاتی، مدیران و شرکت‌ها را نمایندگی می‌کند. او پیش از وکالت، در واحد حسابداری یک هلدینگ صنعتی کار کرده است.',
      'همین پیشینه باعث می‌شود دفاع او بر پایه بازسازی مستندات مالی و گردش حساب بنا شود، نه فقط استناد به متن قانون.',
    ],
    education: [
      'کارشناسی ارشد حقوق کیفری اقتصادی، دانشگاه تهران',
      'کارشناسی حسابداری، دانشگاه الزهرا',
    ],
    languages: ['فارسی', 'انگلیسی'],
    initials: 'ن ت',
    portraitTone: 'burgundy',
    email: 'n.tehrani@parslegal.ir',
  },
  {
    slug: 'bahram-kazemi',
    fullName: 'بهرام کاظمی',
    role: 'وکیل حقوق کار',
    barNumber: '۱۵۸۳۲',
    yearsExperience: 13,
    expertise: ['قرارداد کار', 'دعاوی اداره کار', 'بازرسی تأمین اجتماعی'],
    bio: [
      'بهرام کاظمی سیزده سال در مراجع حل اختلاف کار، هم در سمت کارفرما و هم در سمت کارگر پرونده داشته است. این تجربه دوطرفه، دید او را به ریسک‌های هر دو طرف دقیق‌تر کرده است.',
      'کار اصلی او بازنگری قراردادها و آیین‌نامه‌های داخلی است؛ چون بیشتر پرونده‌های اداره کار از یک سند ناقص شروع می‌شوند.',
    ],
    education: ['کارشناسی ارشد حقوق کار، دانشگاه شهید بهشتی'],
    languages: ['فارسی', 'انگلیسی'],
    initials: 'ب ک',
    portraitTone: 'slate',
    email: 'b.kazemi@parslegal.ir',
  },
  {
    slug: 'elham-sadeghi',
    fullName: 'الهام صادقی',
    role: 'وکیل مالکیت فکری',
    barNumber: '۲۸۷۴۰',
    yearsExperience: 9,
    expertise: ['ثبت برند', 'لایسنس فناوری', 'حفاظت نرم‌افزار'],
    bio: [
      'الهام صادقی بر ثبت و حفاظت از دارایی نامشهود تمرکز دارد: علامت تجاری، طرح صنعتی و قراردادهای فناوری. او با تیم‌های محصول و بازاریابی کار می‌کند تا نام برند پیش از هزینه تبلیغاتی، وضعیت حقوقی روشنی پیدا کند.',
      'بخشی از کار او پایش بازار و اقدام در برابر استفاده غیرمجاز از برندهای موکلان است.',
    ],
    education: [
      'کارشناسی ارشد حقوق مالکیت فکری، دانشگاه قم',
      'دوره تخصصی ثبت اختراع، سازمان ثبت اسناد',
    ],
    languages: ['فارسی', 'انگلیسی'],
    initials: 'ا ص',
    portraitTone: 'rose',
    email: 'e.sadeghi@parslegal.ir',
  },
];

/** Looks up an attorney by slug, or `null` when unknown. */
export function findAttorney(slug: string): Attorney | null {
  return ATTORNEYS.find((attorney) => attorney.slug === slug) ?? null;
}

/** Returns every attorney whose slug appears in the given list, preserving order. */
export function attorneysBySlugs(slugs: readonly string[]): readonly Attorney[] {
  return slugs
    .map((slug) => findAttorney(slug))
    .filter((attorney): attorney is Attorney => attorney !== null);
}
