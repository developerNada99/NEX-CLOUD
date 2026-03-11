// أزرار التبديل بين نماذج التسجيل وتسجيل الدخول (للسطح المكتب)
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// أزرار التبديل للموبايل
const mobileSignUp = document.getElementById('mobileSignUp');
const mobileSignIn = document.getElementById('mobileSignIn');

// دالة للتبديل إلى نموذج إنشاء حساب
function switchToSignUp() {
    container.classList.add("right-panel-active");
}

// دالة للتبديل إلى نموذج تسجيل الدخول
function switchToSignIn() {
    container.classList.remove("right-panel-active");
}

// إضافة مستمعات الأحداث لأزرار السطح المكتب
if (signUpButton) {
    signUpButton.addEventListener('click', switchToSignUp);
}

if (signInButton) {
    signInButton.addEventListener('click', switchToSignIn);
}

// إضافة مستمعات الأحداث لأزرار الموبايل
if (mobileSignUp) {
    mobileSignUp.addEventListener('click', function(e) {
        e.preventDefault();
        switchToSignUp();
    });
}

if (mobileSignIn) {
    mobileSignIn.addEventListener('click', function(e) {
        e.preventDefault();
        switchToSignIn();
    });
}

// دالة للتحكم في Responsive Design
function handleResize() {
    // إذا كان عرض الشاشة أقل من أو يساوي 768px
    if (window.innerWidth <= 768) {
        // نتأكد أن المستخدم يرى نموذج تسجيل الدخول افتراضياً
        // يمكنك تغيير هذا حسب تفضيلاتك
        // container.classList.remove("right-panel-active"); // لإظهار تسجيل الدخول
        // container.classList.add("right-panel-active"); // لإظهار إنشاء حساب
    }
}

// إضافة مستمع حدث لتغيير حجم الشاشة
window.addEventListener('resize', handleResize);

// تنفيذ الدالة عند تحميل الصفحة
handleResize();

// منع انتقال النماذج إذا كان المستخدم يستخدم الموبايل بشكل غير مقصود
let isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

// إضافة تأثيرات بسيطة للحقول
const inputs = document.querySelectorAll('input');

inputs.forEach(input => {
    // إضافة تأثير عند التركيز على الحقل
    input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    // إزالة التأثير عند فقدان التركيز
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});

// منع إرسال النموذج (لأنه مجرد واجهة)
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('هذه واجهة تجريبية - النموذج لا يرسل بيانات');
        
        // رسالة منبثقة بسيطة للتوضيح (اختياري)
        if (window.innerWidth <= 768) {
            alert('هذه واجهة تجريبية للعرض فقط');
        }
    });
});

// التحقق من وجود عناصر الموبايل
console.log('تم تحميل التطبيق بنجاح');