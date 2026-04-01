lucide.createIcons();

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
        mirror: false,
        offset: 100
    });
}

// 3. Raqamlarni sanash animatsiyasi (Stats section uchun)
const stats = document.querySelectorAll('.stat-value');
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const countTo = parseInt(target.innerText.replace('+', ''));
            let current = 0;
            const duration = 2000; // 
            const stepTime = Math.abs(Math.floor(duration / countTo));

            const timer = setInterval(() => {
                current += 1;
                target.innerText = current + (target.innerText.includes('+') ? '+' : '');
                if (current >= countTo) {
                    target.innerText = countTo + (target.innerText.includes('+') ? '+' : '');
                    clearInterval(timer);
                }
            }, stepTime);

            observer.unobserve(target);
        }
    });
}, observerOptions);

stats.forEach(stat => statsObserver.observe(stat));

// 4. Smooth Scrolling (Navigatsiya havolalari uchun)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Header uchun joy qoldiramiz
                behavior: 'smooth'
            });
        }
    });
});

// 5. Forma yuborish mantiqi (React-dagi handleSubmit o'rniga)
const contactForm = document.getElementById('portfolioForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Tugmani yuklanish holatiga o'tkazish
        const submitBtn = contactForm.querySelector('button');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Yuborilmoqda...';

        // Serverga yuborish simulyatsiyasi (React logic)
        setTimeout(() => {
            alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beramiz.');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });
}

// 6. Footer yilini avtomatik yangilash
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
