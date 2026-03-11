const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

const mobileSignUp = document.getElementById('mobileSignUp');
const mobileSignIn = document.getElementById('mobileSignIn');

function switchToSignUp() {
    container.classList.add("right-panel-active");
}

function switchToSignIn() {
    container.classList.remove("right-panel-active");
}

if (signUpButton) {
    signUpButton.addEventListener('click', switchToSignUp);
}

if (signInButton) {
    signInButton.addEventListener('click', switchToSignIn);
}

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

function handleResize() {
    if (window.innerWidth <= 768) {
    }
}

window.addEventListener('resize', handleResize);

handleResize();

let isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

const inputs = document.querySelectorAll('input');

inputs.forEach(input => {

    input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});

const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('هذه واجهة تجريبية - النموذج لا يرسل بيانات');
        
        if (window.innerWidth <= 768) {
            alert('هذه واجهة تجريبية للعرض فقط');
        }
    });
});

console.log('تم تحميل التطبيق بنجاح');