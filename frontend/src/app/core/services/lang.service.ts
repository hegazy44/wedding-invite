import { Injectable, signal, effect } from '@angular/core';

export type Lang = 'ar' | 'en';

const DICT: Record<string, { ar: string; en: string }> = {
  tapToOpen: { ar: 'اضغط لفتح دعوتك', en: 'Tap to open your invitation' },
  gettingMarried: { ar: 'حفل زفافنا', en: "We're Getting Married" },
  and: { ar: 'و', en: '&' },
  welcomeTitle: { ar: 'بكل حب ندعوكم', en: 'With Love, We Invite You' },
  groomFamily: { ar: 'عائلة العريس', en: "Groom's Family" },
  brideFamily: { ar: 'عائلة العروسة', en: "Bride's Family" },
  countdownTitle: { ar: 'العد التنازلي لفرحتنا', en: 'Counting Down to Our Big Day' },
  days: { ar: 'يوم', en: 'Days' },
  hours: { ar: 'ساعة', en: 'Hours' },
  minutes: { ar: 'دقيقة', en: 'Minutes' },
  seconds: { ar: 'ثانية', en: 'Seconds' },
  ourMoments: { ar: 'لحظاتنا', en: 'Our Moments' },
  eventDetails: { ar: 'تفاصيل الحفل', en: 'Event Details' },
  date: { ar: 'التاريخ', en: 'Date' },
  time: { ar: 'الموعد', en: 'Time' },
  venue: { ar: 'المكان', en: 'Venue' },
  dressCode: { ar: 'الزي المناسب', en: 'Dress Code' },
  location: { ar: 'الموقع', en: 'Location' },
  viewOnMaps: { ar: 'مشاهدة على الخريطة', en: 'View on Maps' },
  contactUs: { ar: 'تواصل معنا', en: 'Contact Us' },
  footerThanks: { ar: 'بحضوركم تكتمل فرحتنا', en: 'Your presence completes our joy' },
  adminLogin: { ar: 'تسجيل دخول لوحة التحكم', en: 'Admin Login' },
  username: { ar: 'اسم المستخدم', en: 'Username' },
  password: { ar: 'كلمة المرور', en: 'Password' },
  login: { ar: 'دخول', en: 'Log In' },
  dashboard: { ar: 'لوحة التحكم', en: 'Dashboard' },
  logout: { ar: 'تسجيل الخروج', en: 'Log Out' },
  saveChanges: { ar: 'حفظ التغييرات', en: 'Save Changes' },
  viewSite: { ar: 'معاينة الموقع', en: 'View Site' },
  guestbookTitle: { ar: 'رسايل التهنئة', en: 'Well Wishes' },
  guestbookSubtitle: { ar: 'سيبولنا رسالة حلوة هنفتكرها دايماً', en: 'Leave us a sweet message to remember' },
  guestNamePlaceholder: { ar: 'اسمك', en: 'Your name' },
  guestMessagePlaceholder: { ar: 'اكتب رسالتك هنا...', en: 'Write your message here...' },
  guestbookSend: { ar: 'إرسال', en: 'Send' },
  guestbookThanks: { ar: '✓ شكراً على رسالتك الحلوة!', en: '✓ Thank you for your sweet message!' },
  guestbookEmpty: { ar: 'كن أول من يترك رسالة تهنئة!', en: 'Be the first to leave a message!' },
};

@Injectable({ providedIn: 'root' })
export class LangService {
  current = signal<Lang>((localStorage.getItem('wedding_lang') as Lang) || 'ar');

  constructor() {
    effect(() => {
      const lang = this.current();
      localStorage.setItem('wedding_lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    });
  }

  toggle(): void {
    this.current.set(this.current() === 'ar' ? 'en' : 'ar');
  }

  set(lang: Lang): void {
    this.current.set(lang);
  }

  t(key: string): string {
    const entry = DICT[key];
    if (!entry) return key;
    return entry[this.current()];
  }

  isAr(): boolean {
    return this.current() === 'ar';
  }
}
