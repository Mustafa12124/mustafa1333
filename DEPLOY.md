# دليل النشر على Render

## الخطوات:

### 1. رفع الكود على GitHub
- أنشئ حساب على GitHub (إذا لم يكن لديك)
- أنشئ مستودع جديد
- ارفع جميع ملفات المشروع إليه (باستثناء node_modules و prisma/dev.db)

### 2. إنشاء حساب على Render
- اذهب إلى https://render.com/
- سجل دخول باستخدام حساب GitHub

### 3. إنشاء Web Service على Render
1. اضغط على "New +" → "Web Service"
2. اختر المستودع الذي رفعت للتو على GitHub
3. اضبط الإعدادات:
   - Name: اسم التطبيق (مثل mobile-parts-store)
   - Region: اختر أقرب منطقة لك
   - Branch: main أو master
   - Runtime: Node
   - Build Command: `npm install && npx prisma generate`
   - Start Command: `npm start`
4. اضغط على "Create Web Service"

### 4. إضافة قاعدة البيانات PostgreSQL
1. في Render Dashboard، اضغط على "New +" → "PostgreSQL"
2. اسمها (مثل mobile-parts-db)
3. اضغط على "Create Database"

### 5. ربط قاعدة البيانات بالتطبيق
1. في صفحة Web Service الخاص بك، اضغط على "Environment"
2. اضغط على "Add Environment Variable"
3. اسم المتغير: `DATABASE_URL`
4. القيمة: انسخها من صفحة PostgreSQL (الجزء "External Database URL")
5. احفظ التغييرات

### 6. تشغيل Migrations
1. في صفحة Web Service، اضغط على "Shell"
2. اكتب: `npx prisma migrate deploy`
3. اضغط Enter

### 7. التطبيق جاهز!
ستجد رابط التطبيق في أعلى صفحة Web Service. يمكنك مشاركته مع أي شخص!
