// التأكد أن الصفحة حملت
document.addEventListener("DOMContentLoaded", function () {
    // نجيب كل الأزرار اللي لها كلاس toggle-btn
    const toggleButtons = document.querySelectorAll(".toggle-btn");

    toggleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const contentBox = this.nextElementSibling;

            // إذا كان مفتوح أغلقه، وإذا مغلق افتحه
            if (contentBox.style.display === "block") {
                contentBox.style.display = "none";
            } else {
                contentBox.style.display = "block";
            }
        });
    });
});
/*arts.html*/

/*
function toggleForm() {
    document.getElementById('login-box').classList.toggle('hidden');
    document.getElementById('signup-box').classList.toggle('hidden');
}

// التحقق من التسجيل
document.getElementById('signup-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const pass = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm-password').value;

    if (name.length < 3) return alert("الاسم يجب أن يكون 3 أحرف على الأقل.");
    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) return alert("البريد الإلكتروني غير صالح.");
    if (pass.length < 6) return alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
    if (pass !== confirm) return alert("كلمة المرور وتأكيدها غير متطابقين.");

    alert("تم إنشاء الحساب بنجاح!");
    e.target.reset();
});

// التحقق من تسجيل الدخول
document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;
    if (!email || !pass) return alert("الرجاء ملء جميع الحقول.");
    alert("تم تسجيل الدخول بنجاح!");
    e.target.reset();
});


let counter = 1;
setInterval(function () {
    document.getElementById('radio' + counter).checked = true;
    counter++;
    if (counter > 3) {
        counter = 1;
    }
}, 3000); // كل 3 ثواني

*/
