<!-- cover-section:start -->
<p align="center"><img src="docs/cover.png" alt="شات بوت عربي للأعمال — Arabic AI Chatbot" width="100%"></p>

## شات بوت عربي للأعمال — Arabic AI Chatbot

**Live demo:** https://alrfide.github.io/arabic-ai-chatbot/


شات بوت عربي للصيدليات والمطاعم والمحلات والعيادات يرد على العملاء عن الأسعار والدوام والتوصيل والموقع.

### المشكلة
أسئلة متكررة طوال اليوم ورد متأخر يعني مبيعات ضائعة.

### الحل
بوت يفهم العربية كما يكتبها العميل حتى مع اختلاف الإملاء، يرد فوراً على مدار الساعة، ويحوّل ما لا يعرفه إلى واتساب بدل اختراع إجابة.

### أمثلة ومميزات
- «كم سعر الدواء؟» → سعر + موعد توصيل
- «وين موقعكم؟» → العنوان والموقع
- تصعيد ذكي لواتساب.

**التقنيات:** Python، معالجة نص عربي، واجهة RTL.

> Arabic chatbot for pharmacies, restaurants, shops and clinics. Answers prices, hours, delivery and location instantly, understands real-world Arabic spelling, and hands off unknown questions to WhatsApp instead of inventing answers. Tech: Python, Arabic text processing, RTL UI.

---
<!-- cover-section:end -->

# Arabic AI Chatbot — شات بوت عربي للأعمال

شات بوت عربي جاهز للصيدليات والمطاعم والمحلات والعيادات: يرد على عملائك بالعربية
عن الأسعار والدوام والتوصيل والموقع، ويفهم كتابتهم الحقيقية حتى مع اختلاف الإملاء،
ويحوّل ما لا يعرفه إلى واتساب بدل أن يخترع إجابة.

An Arabic chatbot for pharmacies, restaurants, shops, and clinics: answers customers
in Arabic about prices, hours, delivery, and location, understands real typing with
spelling variants, and hands off what it doesn't know to WhatsApp instead of inventing answers.

## المزايا / Features
- **قاعدة معرفة قابلة للتحرير** في `data/knowledge.json` — غيّر الأسئلة والإجابات دون لمس الكود
- **تطبيع عربي ذكي**: «الإسعار» و«الاسعار» و«مواعيــد» كلها تُفهم (همزات، ة/ه، ى/ي، تشكيل، أرقام عربية)
- **احتياطي ذكاء اصطناعي اختياري**: ضع `OPENAI_API_KEY` في البيئة فيجيب النموذج من معلومات عملك فقط
- **تحويل واتساب** عند عدم المعرفة — لا إجابات مخترعة أبداً
- **بلا تبعيات**: Node.js فقط، واجهة محادثة عربية RTL بأزرار أسئلة سريعة
- اختبارات آلية للمحرك (`npm test`)

- **Editable knowledge base** in `data/knowledge.json` — change Q&A without touching code
- **Smart Arabic normalization**: hamza/ة/ى variants, diacritics, tatweel, Arabic-Indic digits
- **Optional AI fallback**: set `OPENAI_API_KEY` and the model answers from your business info only
- **WhatsApp handoff** when it doesn't know — never invents answers
- **Zero dependencies**: Node.js only, Arabic RTL chat UI with quick-question buttons
- Automated engine tests (`npm test`)

## التشغيل / Run it
```bash
npm start            # http://localhost:3000
npm test             # engine tests
# اختياري: OPENAI_API_KEY=... npm start
```

## مثال محادثة / Example
> العميل: هل يوجد توصيل؟
> البوت: نوصل داخل ذمار خلال ساعة برسوم 500 ريال، والتوصيل مجاني للطلبات فوق 10000 ريال…

لقطة الواجهة: صفحة محادثة داكنة أنيقة بالعربية RTL، فقاعات ذهبية للعميل، وأزرار
أسئلة سريعة (الدوام، التوصيل، الأسعار، الموقع). شغّله وجرّبه بنفسك.

Screenshot description: an elegant dark Arabic RTL chat page, gold customer bubbles,
quick-question buttons (hours, delivery, prices, location). Run it and try it yourself.

## تحتاج شات بوت لعملك؟ / Want one for your business?
أنا عبد العليم الرفيد، مطور عربي من ذمار، اليمن. أبني شات بوت عربياً لموقعك أو واتساب
بمعلومات عملك أنت — سعر إطلاق 50$ لأول العملاء.

I'm Abdulaleem Al-Rofaid, an Arabic developer from Dhamar, Yemen. I build Arabic
chatbots for your website or WhatsApp with your own business knowledge — $50 launch price.

- Ureed: https://app.ureed.com/profile/251260
- Upwork: https://www.upwork.com/freelancers/~01c649544d95f430ce
- GitHub: https://github.com/alrfide

## الترخيص / License
MIT — استخدمه بحرية. / MIT — use it freely.

---

## اطلب نظاماً مشابهاً لنشاطك

أبني مواقع وأنظمة عربية RTL للمطاعم والمتاجر والعيادات والمعاهد: صفحة طلب واتساب، منيو QR، حجز مواعيد، لوحة تحكم، أو شات بوت دعم — بتصميم بهوية نشاطك وتسليم سريع.

- واتساب: https://wa.me/967771796368
- ملفي وخدماتي على Contra: https://contra.com/abdulaleem_alrfide_gvhbctkn
