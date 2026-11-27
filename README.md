# CV Website — Mohammad Banimostafa

سایت CV حرفه‌ای تک‌صفحه‌ای، آماده برای استقرار روی **GitHub Pages** به جای سایت فعلی `banimostafa.github.io`

## محتویات پوشه

```
banimostafa-cv-site/
├── index.html                            ← صفحه اصلی (کل محتوای CV)
├── style.css                             ← استایل (تم دارک تِک + تم روشن)
├── script.js                             ← انیمیشن‌ها، تایپینگ، سوییچ تم، فرم تماس
└── assets/
    └── Mohammad-Banimostafa-CV.pdf       ← فایل رزومه (دکمه Download CV به همین لینک است)
```

## نحوه استقرار روی GitHub Pages

سایت فعلی شما در ریپوی `banimostafa/banimostafa.github.io` قرار دارد. کافی است:

1. محتوای این پوشه را جایگزین فایل‌های فعلی ریپو کنید (فایل‌های قدیمی `index.html` و پوشه‌های `css/` و `js/` قبلی را حذف کنید تا تداخل پیش نیاید).
2. پوشه `assets` و فایل PDF داخل آن را هم کنار بقیه فایل‌ها بگذارید.
3. کامیت و پوش کنید:

```bash
git add .
git commit -m "Replace website with new professional CV"
git push origin main
```

4. بعد از یکی دو دقیقه، سایت جدید روی `https://banimostafa.github.io/` فعال می‌شود.

> اگر فایل PDF به‌روزشده‌ای دارید، فقط کافی است فایل `assets/Mohammad-Banimostafa-CV.pdf` را با نسخه جدید جایگزین کنید — دکمه «Download CV» به‌صورت خودکار از همان مسیر استفاده می‌کند.

## شخصی‌سازی سریع

| چه چیزی | کجا |
|---|---|
| متن‌ها، تجربه‌ها و گواهینامه‌ها | `index.html` — هر بخش با کامنت `<!-- ============ -->` جدا شده |
| رنگ‌ها و تم | `style.css` — متغیرهای `:root` (تم تیره) و `[data-theme="light"]` (تم روشن) |
| عنوان‌های چرخشی هیرو | `script.js` — آرایه `roles` |
| متن ترمینال هیرو | `script.js` — آرایه `terminalLines` |
| ایمیل مقصد فرم تماس | `script.js` — بخش Contact form |

## نکات فنی

- **بدون بک‌اند**: فرم تماس با `mailto:` کار می‌کند (برنامه ایمیل باز می‌شود) و کاملاً با GitHub Pages سازگار است.
- **تم روشن/تیره**: پیش‌فرض تم تیره است؛ انتخاب کاربر در `localStorage` ذخیره می‌شود.
- **فونت‌ها**: از Google Fonts (Space Grotesk / Inter / JetBrains Mono) استفاده می‌شود؛ اگر اینترنت کاربر قطع باشد، فونت جایگزین سیستم نمایش داده می‌شود.
- **رزپانسیو**: برای موبایل و تبلت بهینه شده و انیمیشن‌ها با `prefers-reduced-motion` غیرفعال می‌شوند.
- **SEO**: تگ‌های متا و Open Graph تنظیم شده‌اند.
