// =====================================================
// MOBILE MENU
//
// هذا الجزء مسؤول عن قائمة الموقع في الهاتف.
// عند الضغط على زر ☰ تفتح القائمة.
// وعند الضغط مرة ثانية تغلق.
// =====================================================


// نجيب زر القائمة من HTML

const menuButton =
    document.getElementById("menuButton");


// نجيب قائمة الروابط من HTML

const menu =
    document.getElementById("menu");


// ننتظر أن المستخدم يضغط على زر القائمة

menuButton.addEventListener("click", function () {

    /*
    classList.toggle()

    إذا كانت class "open" غير موجودة:
    يضيفها.

    وإذا كانت موجودة:
    يحذفها.

    وبسبب CSS:
    إضافة open = فتح القائمة.
    حذف open = إغلاق القائمة.
    */

    menu.classList.toggle("open");

});



// =====================================================
// CONTACT FORM
//
// هذا الجزء مسؤول عن نموذج التواصل.
// يتأكد أن المستخدم كتب:
// الاسم + الإيميل + الرسالة.
// =====================================================


// نجيب الـ Form من HTML

const form =
    document.getElementById("contactForm");


// ننتظر ضغط Send Message

form.addEventListener("submit", function (event) {


    /*
    preventDefault()

    تمنع الصفحة من إعادة التحميل
    عندما نضغط على زر الإرسال.
    */

    event.preventDefault();



    // نأخذ الاسم الذي كتبه المستخدم

    const name =
        document.getElementById("name").value;



    // نأخذ الإيميل

    const email =
        document.getElementById("email").value;



    // نأخذ الرسالة

    const message =
        document.getElementById("message").value;



    // نجيب المكان الذي سنعرض فيه النتيجة

    const result =
        document.getElementById("result");



    /*
    if

    نستخدمها لفحص البيانات.

    إذا كان أي حقل فارغًا
    تظهر رسالة للمستخدم.
    */

    if (
        name === "" ||
        email === "" ||
        message === ""
    ) {


        result.textContent =
            "Please fill in all fields.";


        result.style.color =
            "#e99b9b";

    }


    /*
    إذا كانت جميع الحقول ممتلئة.
    */

    else {


        result.textContent =
            "Message sent successfully!";


        result.style.color =
            "#d8c3a5";


        /*
        reset()

        يمسح البيانات التي كتبها المستخدم
        بعد الإرسال.
        */

        form.reset();

    }

});



// =====================================================
// CURRENT YEAR
//
// هذا الجزء يضع السنة الحالية تلقائيًا
// في الـ Footer.
// =====================================================


// نجيب العنصر الذي id تبعه year

document.getElementById("year").textContent =

    /*
    Date()
    يحصل على التاريخ الحالي.

    getFullYear()
    يأخذ السنة فقط.
    */

    new Date().getFullYear();