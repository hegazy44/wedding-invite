# موقع دعوة الزفاف - يوسف وآية (Rose Gold Luxury)

موقع دعوة زفاف كامل، ثنائي اللغة (عربي/إنجليزي)، بتصميم "روز جولد فاخر"، مبني بـ:

- **Backend**: Java 17 + Spring Boot 3.3 + Spring Security (JWT) + Spring Data JPA + قاعدة بيانات H2 محلياً (وPostgreSQL تلقائياً لو اشتغل على السحابة)
- **Frontend**: Angular 18 (standalone components) + SCSS
- **لوحة تحكم (Dashboard)** محمية بتسجيل دخول، تقدر تعدل منها: أسماء العروسين، العائلات، الرسالة الترحيبية، التاريخ والموعد، مكان الحفل ورابط الخريطة، الزي المناسب، رقم الواتساب، فيديو الخلفية، موسيقى الخلفية، والصور (رفع/حذف/ترتيب)، ومراجعة/حذف رسايل التهنئة.
- **رسايل تهنئة (Guestbook)**: أي حد بيفتح الرابط يقدر يسيب اسمه ورسالة تهنئة، وتتعرض لكل الزوار.
- **موسيقى خلفية** بتشتغل تلقائي أول ما الضيف يفتح الدعوة، مع زرار كتم/تشغيل.
- **تمرير سينمائي بطيء (Slow scroll)** من أول الصفحة لآخرها أول ما تدوس "اضغط لفتح دعوتك".

كل البيانات (النصوص + الصور + الفيديو + رسايل التهنئة) بتتخزن في مجلد `backend/data/` محلياً (قاعدة بيانات H2 + ملفات مرفوعة)، فمش محتاج سيرفر قاعدة بيانات منفصل للتشغيل المحلي.

---

## ✅ اتبنى واتجرب فعلاً

الموقع اتبنى (`mvn clean package` و `ng build`) واشتغل فعلياً على جهاز حقيقي وشغال بنجاح محلياً على `localhost:8080`. لو حصل أي خطأ جديد بعد أي تعديل، ابعتلي رسالة الخطأ كاملة وهصلحها فوراً.

---

## هيكل المشروع

```
wedding-invite/
├── backend/          # Spring Boot API + لوحة التحكم (auth)
├── frontend/         # Angular app (الموقع العام + لوحة التحكم UI)
├── build.sh          # يبني الفرونت إند ويحطه جوه الباك إند وينتج jar واحد
├── Dockerfile         # بناء متعدد المراحل -> صورة واحدة تشغل كل حاجة
└── docker-compose.yml # أسهل طريقة تشغيل/نشر محلي أو على أي سيرفر
```

---

## التشغيل للتطوير (Development)

### 1. شغّل الباك إند
```bash
cd backend
mvn spring-boot:run
```
هيشتغل على `http://localhost:8080`. أول مرة هيتعمل تلقائياً:
- حساب أدمن افتراضي: **username: `admin`** / **password: `ChangeMe123!`** (هتلاقيها مطبوعة في الـ console كمان)
- بيانات دعوة افتراضية (زي المثال: يوسف وآية) تقدر تعدلها فوراً من الداشبورد

### 2. شغّل الفرونت إند (في تيرمنال تاني)
```bash
cd frontend
npm install
npm start
```
هيفتح على `http://localhost:4200` وبيعمل proxy تلقائي لأي `/api` أو `/uploads` لـ `localhost:8080` (الإعداد موجود في `proxy.conf.json`).

افتح المتصفح على `http://localhost:4200` للموقع، و `http://localhost:4200/admin/login` للوحة التحكم.

---

## بناء نسخة واحدة جاهزة للنشر (jar واحد يشغل كل حاجة)

```bash
./build.sh
```

الاسكريبت ده بيعمل:
1. بناء الأنجولار (`ng build`)
2. نسخ الناتج جوه `backend/src/main/resources/static`
3. بناء الباك إند (`mvn package`) بحيث السيرفر الواحد بيقدم الـ API والموقع من نفس الـ port

بعد كده:
```bash
java -jar backend/target/wedding-invite.jar
```
وافتح `http://localhost:8080` — هتلاقي الموقع والداشبورد شغالين من نفس الرابط، مفيش مشاكل CORS خالص.

---

## النشر ببلاش من غير Docker على جهازك (الطريقة الموصى بيها)

لو جهازك مش بيدعم Virtualization (زي أجهزة الشغل المحدودة) مش هتقدر تشغّل Docker محلي، وده مش مشكلة — الطريقة دي بتخلي **Render.com** يبني الـ Docker image بنفسه على سيرفراته هو، إنت مش محتاج Docker خالص على جهازك. وعشان البيانات (النصوص والصور) متتمسحش كل ما السيرفر يعيد تشغيل نفسه، بنستخدم قاعدة بيانات وتخزين صور بره السيرفر نفسه، وكلهم مجانيين دايماً:

| الخدمة | الاستخدام | ليه مجانية دايماً |
|---|---|---|
| [Neon.tech](https://neon.tech) | قاعدة بيانات PostgreSQL | خطة مجانية بدون تاريخ انتهاء |
| [Cloudinary](https://cloudinary.com) | تخزين الصور والفيديو | خطة مجانية سخية (25GB) |
| [Render.com](https://render.com) | استضافة الموقع نفسه | خطة Web Service مجانية |

### الخطوات

**1. ارفع الكود على GitHub** (لو معندكش حساب، اعمل واحد مجاني على [github.com](https://github.com)):
   - اعمل repository جديد (private أو public، مش فارق)
   - ارفعله كل محتويات مجلد `wedding-invite` (من جوه المجلد نفسه، مش المجلد نفسه كـ subfolder)

**2. اعمل قاعدة بيانات على Neon:**
   - سجل في [neon.tech](https://neon.tech) (تقدر تسجل بحساب GitHub مباشرة)
   - اعمل مشروع جديد (Project) — هيديك تلقائي **Connection String** زي كده:
     `postgresql://user:password@ep-xxx.neon.tech/dbname?sslmode=require`
   - من الرابط ده استخرج 3 حاجات (هتحتاجهم بعدين): الـ host+dbname (كل اللي قبل الـ `?`)، الـ username، والـ password

**3. اعمل حساب تخزين على Cloudinary:**
   - سجل في [cloudinary.com](https://cloudinary.com) (مجاني)
   - من الصفحة الرئيسية للـ Dashboard، هتلاقي **"API Environment variable"** شكله كده:
     `CLOUDINARY_URL=cloudinary://123456789:abcXYZ@your-cloud-name`
   - انسخ القيمة دي كاملة (من `cloudinary://` وطالع)

**4. اعمل الموقع على Render:**
   - سجل في [render.com](https://render.com) (تقدر بحساب GitHub)
   - **New +** → **Blueprint** → اختار الـ repository اللي رفعته (فيه ملف `render.yaml` جاهز، Render هيتعرف عليه لوحده)
   - Render هيسألك تملى القيم دي (كلها من الخطوات اللي فاتت):
     - `SPRING_DATASOURCE_URL` → `jdbc:postgresql://ep-xxx.neon.tech/dbname?sslmode=require` (لاحظ إضافة `jdbc:` في الأول)
     - `SPRING_DATASOURCE_USERNAME` → username بتاع Neon
     - `SPRING_DATASOURCE_PASSWORD` → password بتاع Neon
     - `CLOUDINARY_URL` → القيمة اللي نسختها من Cloudinary
     - `APP_ADMIN_DEFAULTPASSWORD` → اختار باسورد قوي لحسابك كأدمن
   - دوس **Apply** — Render هيبني الـ Docker image ويشغله، وده بياخد كذا دقيقة أول مرة

بعد ما يخلص هيديك رابط زي `https://wedding-invite-xxxx.onrender.com` — ده رابط موقعك النهائي، ابعته لأي حد.

**ملاحظة:** الخطة المجانية في Render بتنام بعد 15 دقيقة من غير زيارات، وأول زيارة بعد كده بتاخد حوالي 30-50 ثانية لحد ما يصحى. عادي جداً لموقع دعوة زفاف.

### لو عايز تشغّله محلي بـ Docker (لو عندك جهاز تاني بيدعم Virtualization)
```bash
docker compose up --build
```
هيبني كل حاجة ويشغل الموقع على `http://localhost:8080` (وده بيستخدم H2 والتخزين المحلي زي المعتاد، مش محتاج Neon/Cloudinary للتشغيل المحلي).

---

## استخدام لوحة التحكم

1. افتح `/admin/login`
2. سجل دخول بالـ username/password الافتراضيين
3. من تبويب **"بيانات الدعوة"**: عدّل الأسماء، العائلات، التاريخ، المكان، رابط الخريطة (خد الرابط من Google Maps → Share → Embed a map)، وارفع فيديو الخلفية
4. من تبويب **"الصور"**: ارفع صور الجاليري، رتّبها بالأسهم، أو احذف أي صورة
5. من تبويب **"الإعدادات"**: غيّر كلمة المرور (اعملها أول حاجة!)

كل تعديل بيظهر فوراً على الموقع العام من غير ما تحتاج تعمل build تاني، لأن البيانات جايه لايف من قاعدة البيانات.

---

## ملاحظات تقنية

- **الأمان**: تسجيل الدخول بـ JWT، الباسورد متخزن مشفر (BCrypt)، الـ endpoints بتاعة التعديل (`/api/admin/**`) محمية ومحتاجة توكن صالح.
- **قاعدة البيانات**: محلياً H2 كملف (`backend/data/weddingdb.mv.db`) — بسيطة ومفيش سيرفر منفصل. لما تشغل بـ `SPRING_PROFILES_ACTIVE=prod` (زي إعداد Render)، بيستخدم PostgreSQL تلقائياً بدل H2 (شوف `application-prod.properties`).
- **الصور والفيديو**: محلياً بتتخزن في `backend/data/uploads/`. لما متغير البيئة `CLOUDINARY_URL` يكون موجود، بترفع تلقائياً على Cloudinary بدل التخزين المحلي (شوف `FileStorageService`) — عشان تفضل موجودة حتى لو السيرفر اتعمله restart.
