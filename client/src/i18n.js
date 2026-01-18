import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations
const resources = {
    en: {
        translation: {
            "welcome": "Welcome",
            "login": "Login",
            "students": "Students",
            "dashboard": "Dashboard",
            "financials": "Financials",
            "archive": "Archive",
            "add_student": "Add Student",
            "name": "Name",
            "level": "Level",
            "course_type": "Course Type",
            "actions": "Actions",
            "save": "Save",
            "cancel": "Cancel",
            "total_students": "Total Students",
            "total_dues": "Total Dues",
            "sessions": "Sessions",
            "payments": "Payments",
            "logout": "Logout",
        }
    },
    ar: {
        translation: {
            "welcome": "مرحباً",
            "login": "تسجيل الدخول",
            "students": "الطلاب",
            "dashboard": "لوحة التحكم",
            "financials": "المالية",
            "archive": "الأرشيف",
            "add_student": "إضافة طالب",
            "name": "الاسم",
            "level": "المستوى",
            "course_type": "نوع الدورة",
            "actions": "إجراءات",
            "save": "حفظ",
            "cancel": "إلغاء",
            "total_students": "إجمالي الطلاب",
            "total_dues": "إجمالي المستحقات",
            "sessions": "الحصص",
            "payments": "المدفوعات",
            "logout": "تسجيل خروج",
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "ar", // Default to Arabic as per request context implication or standard, let's start with AR or EN. SOP says 'support both', user wrote SOP in Arabic. Defaulting to AR.
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
