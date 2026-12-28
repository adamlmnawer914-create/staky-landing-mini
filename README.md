# STAKY Landing Mini

قالب Landing Page احترافي مخصص لعرض منتج واحد أو خدمة واحدة ضمن باقة **Landing Mini (350 DH)**، مصمم بأسلوب:

**Premium Colorful 3D Glassmorphism + Minimalist Colorful Explainer Motion Graphics**

## المزايا الرئيسية

- تصميم **RTL عربي** متكامل بخطوط حديثة (`Cairo` + `Plus Jakarta Sans`).
- أربع أقسام رئيسية مركزة فقط (وفق حدود باقة Landing Mini):
  1. **Product Hero**: شعار العميل، اسم المنتج، السعر، زر «اطلب الآن»، وصورة منتج بارزة مع مجسمات 3D عائمة.
  2. **Product Features**: 3 إلى 4 بطاقات مميزات ملونة بتأثير Glassmorphism مع Stagger Animation.
  3. **Product Details**: معرض صور تفاعلي، الفوائد، طريقة الاستخدام، ومحتويات العرض.
  4. **Order & Contact**: ملخص العرض، السعر، زر WhatsApp برسالة تلقائية، معلومات الاتصال، وتذييل STAKY الأصلي.
- **Motion Design متكامل** عبر Framer Motion مع دعم `reducedMotion="user"`.
- **قابلية إعادة الاستخدام**: ملف إعدادات واحد لتخصيص كل عميل بدون إعادة برمجة.

## تخصيص القالب لأي عميل جديد

افتح الملف:

```
src/config/site.config.ts
```

ويمكنك تعديل كل شيء من مكان واحد:

- اسم النشاط التجاري والشعار (`business`)
- اسم المنتج، الوصف، السعر، والصور (`product`)
- المميزات والأيقونات (`featuresSection`)
- التفاصيل، الفوائد، خطوات الاستخدام، ومحتويات العلبة (`detailsSection`)
- رقم WhatsApp وقالب الرسالة التلقائية ومعلومات الاتصال (`orderSection`)
- ألوان التصميم (`theme`)
- إظهار أو إخفاء أي عنصر أو قسم (`visibility`)
- بيانات SEO (`seo`)

> **ملاحظة**: يجب الإبقاء على شعار STAKY الأصلي (`public/staky-logo.jpg`) وعبارة **Make Ideas Move.** كما هي دون أي تعديل.

## التشغيل المحلي

```bash
npm install
npm run dev
```

## النشر

- **GitHub Repository**: `staky-landing-mini`
- **Vercel Project**: `staky-landing-mini`
- **Live URL**: https://staky-landing-mini.vercel.app

---

Designed & Developed by **STAKY**. — *Make Ideas Move.*
