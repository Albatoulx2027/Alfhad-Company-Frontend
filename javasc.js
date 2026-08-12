

// ==========================================================================
// 1. كود القائمة المنسدلة (المنيو) للجوال - يعمل في جميع الصفحات
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// ==========================================================================
// 2. كود تحريك شعارات العملاء بشكل تلقائي ودائري لانهائي - يعمل في الرئيسية فقط
// ==========================================================================
const logosContainer = document.querySelector('.clients-logos');

if (logosContainer) {
    logosContainer.style.flexWrap = 'nowrap';
    logosContainer.style.justifyContent = 'flex-start';
    logosContainer.style.overflowX = 'hidden';
    
    if (logosContainer.parentElement) { // تأكيد أمان لوجود العنصر الأب
        logosContainer.parentElement.style.overflow = 'hidden';
    }

    logosContainer.innerHTML += logosContainer.innerHTML;

    let speed = 1;

    function startMarquee() {
        logosContainer.scrollLeft -= speed;
        if (Math.abs(logosContainer.scrollLeft) >= logosContainer.scrollWidth / 2) {
            logosContainer.scrollLeft = 0;
        }
        requestAnimationFrame(startMarquee);
    }
    startMarquee();
}

//  كود تفعيل نموذج إرسال الرسالة في الفوتر
const contactForm = document.getElementById('footerContactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        
        if (submitBtn) { // تأكيد أمان لوجود الزر حتى لا يتوقف الكود في بقية الصفحات
            submitBtn.innerText = "جاري الإرسال...";
            submitBtn.style.backgroundColor = "var(--primary)";
            submitBtn.disabled = true;
        }

        setTimeout(() => {
            alert("شكراً لتواصلك معنا! تم إرسال رسالتك بنجاح وسنقوم بالرد عليك في أقرب وقت.");
            contactForm.reset();
            if (submitBtn) { // إعادة تعيين الزر بأمان
                submitBtn.innerText = "ارسل";
                submitBtn.style.backgroundColor = "transparent";
                submitBtn.disabled = false;
            }
        }, 1500); 
    });
}
// ==========================================================================
// 4. كود تصنيف وتصفية المشاريع (الكل، تجارة، صناعة، مقاولات)
// ==========================================================================
const filterTabs = document.querySelectorAll('.filter-tabs li');
const workItems = document.querySelectorAll('.work-item');

if (filterTabs.length > 0 && workItems.length > 0) {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // يغير اللون الأحمر للزر النشط
            const activeTab = document.querySelector('.filter-tabs li.active');
            if (activeTab) activeTab.classList.remove('active');
            tab.classList.add('active');

            // يجيب نوع القطاع المختار
            const filterValue = tab.getAttribute('data-filter');

            // يخفي ويظهر الصور على حسب الاختيار
            workItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}
