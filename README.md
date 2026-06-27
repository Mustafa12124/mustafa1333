# متجر قطع غيار الموبايل - النسخة الأونلاين

## كيفية تشغيل التطبيق:

1. قم بتثبيت Node.js (إذا لم يكن مثبتاً) من: https://nodejs.org/
2. افتح Terminal/Command Prompt في مجلد المشروع
3. قم بتثبيت التبعيات (Dependencies):
   ```bash
   npm install
   ```
4. قم بإنشاء قاعدة البيانات (Prisma Migrate):
   ```bash
   npx prisma migrate dev --name init
   ```
5. تشغيل الخادم:
   ```bash
   npm start
   ```
6. افتح المتصفح واذهب إلى: http://localhost:3000

## المعلومات الافتراضية:
- اسم المستخدم: admin
- كلمة المرور: admin123
