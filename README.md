# afghanistan-kit

Small, dependency-free JavaScript helpers for apps made for Afghanistan:

- the 34 provinces in Farsi, Pashto and English
- Solar Hijri dates with Afghan month names (حمل، ثور، جوزا)
- Afghan mobile number validation
- Farsi and Latin digit conversion

Built and maintained by [Diwal](https://diwal.af/en), Afghanistan's online classifieds marketplace.

## Install

```bash
npm install github:andishmandorg/afghanistan-kit
```

## Use

```js
import { provinces, toAfghanDate, normalizeAfghanMobile, toFarsiDigits } from 'afghanistan-kit';

provinces.find((p) => p.id === 'herat').ps;       // 'هرات'
toAfghanDate(new Date(2026, 2, 21)).text;          // '1 حمل 1405'
toAfghanDate(new Date(2026, 10, 25), 'en').text;   // '4 Qaws 1405'
normalizeAfghanMobile('۰۷۰۱۲۳۴۵۶۷');               // '+93701234567'
toFarsiDigits(1405);                               // '۱۴۰۵'
```

Dates come from the JavaScript runtime's built-in Persian calendar, so it needs full `Intl` support (Node 18+ and current browsers).

## Test

```bash
npm test
```

## Where it comes from

These are the things every Afghan app needs and has to get right. You can see them at work on Diwal:

- [Ads in Afghanistan](https://diwal.af/en/listings): [cars](https://diwal.af/en/listings/vehicles/cars), [real estate](https://diwal.af/en/listings/real-estate), [mobile phones](https://diwal.af/en/listings/electronics/mobile-phones), [jobs](https://diwal.af/en/listings/jobs)
- [Car prices](https://diwal.af/en/reports/car-prices) and [property prices](https://diwal.af/en/reports/property)
- [Afghanistan market data](https://diwal.af/en/data)
- [Diwal app](https://diwal.af/en/app)

## فارسی

ابزارهای کوچک برای برنامه‌سازان افغانستان: ولایت‌ها، تاریخ با نام ماه‌های افغانی، بررسی شماره موبایل و اعداد فارسی. ساخته [دیوال](https://diwal.af).

## پښتو

د افغانستان د پروګرام جوړونکو لپاره کوچني وسایل: ولایتونه، د افغاني میاشتو سره نېټه، د موبایل شمېرې کتنه او فارسي شمېرې. د [دیوال](https://diwal.af/ps) لخوا جوړ شوی.

## License

MIT
