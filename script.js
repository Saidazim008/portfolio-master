// 1. Iconlarni yaratish
lucide.createIcons();

// 2. Animatsiyalarni ishga tushirish (AOS)
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
        mirror: false,
        offset: 100
    });
}

// 3. Raqamlarni sanash animatsiyasi (Stats section uchun)
const stats = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const originalText = target.innerText;
            const countTo = parseInt(originalText.replace(/\D/g, ''));
            let current = 0;
            const duration = 2000;
            const stepTime = Math.max(Math.floor(duration / countTo), 50);

            const timer = setInterval(() => {
                current += 1;
                target.innerText = current + (originalText.includes('+') ? '+' : '');
                if (current >= countTo) {
                    target.innerText = originalText;
                    clearInterval(timer);
                }
            }, stepTime);
            observer.unobserve(target);
        }
    });
}, { threshold: 0.5 });
stats.forEach(stat => statsObserver.observe(stat));

// 4. Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// 5. MODAL MANTIQI (Haqimda qismidagi boxlar uchun)
const modal = document.getElementById("infoModal");
const closeModal = document.querySelector(".close-modal");
const hCards = document.querySelectorAll(".h-card");

// MODALDA CHIQADIGAN MA'LUMOTLAR:
const cardDetails = {
    "Clean Code": "Men yozgan kodlar SOLID prinsiplariga va toza arxitekturaga asoslanadi. Bu loyihani kelajakda xatosiz kengaytirish va boshqa dasturchilar bilan hamkorlikda ishlashni 2 baravar osonlashtiradi.",
    "UI/UX Design": "Foydalanuvchi interfeysi nafaqat chiroyli, balki intuitiv bo'lishi shart. Ranglar psixologiyasi va elementlar ierarxiyasiga tayanib, foydalanuvchiga zavq beruvchi dizaynlar yarataman.",
    "Tezkor Ishlash": "Veb-saytning yuklanish tezligi SEO va konversiya uchun muhim. Men kodingni optimallashtiraman, rasmlarni siqaman va kesh tizimlaridan foydalanib, 100/100 PageSpeed natijasiga intilaman.",
    "Jamoaviy ish": "Murakkab loyihalarda Git (GitHub/GitLab) orqali versiyalar nazorati, Agile metodologiyasi va jamoa a'zolari bilan doimiy muloqotda bo'lish orqali umumiy maqsadga tezroq erishaman."
};

hCards.forEach(card => {
    card.addEventListener("click", () => {
        const title = card.querySelector("h3").innerText;
        const iconHTML = card.querySelector(".h-icon-box").innerHTML;
        const iconClass = card.querySelector(".h-icon-box").classList.value;

        document.getElementById("modalTitle").innerText = title;
        document.getElementById("modalDescription").innerText = cardDetails[title] || "Batafsil ma'lumot tez orada qo'shiladi.";

        const modalIcon = document.getElementById("modalIcon");
        modalIcon.innerHTML = iconHTML;
        modalIcon.className = iconClass; // Ranglarni ham oladi

        modal.style.display = "flex";
    });
});

closeModal.onclick = () => { modal.style.display = "none"; }
window.onclick = (event) => { if (event.target == modal) { modal.style.display = "none"; } }

// 6. CONTACT FORMA VA TELEFON TEKSHIRUVI
const contactForm = document.getElementById('portfolioForm');
const telInput = document.getElementById('userPhone');

if (telInput) {
    telInput.value = '+998';
    telInput.addEventListener('input', () => {
        if (!telInput.value.startsWith('+998')) telInput.value = '+998';
        telInput.value = telInput.value.replace(/[^\d+]/g, '');
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = telInput.value.trim();

        if (phone.length !== 13) {
            alert('Telefon raqami noto\'g\'ri! (+998 va 9 ta raqam bo\'lishi kerak)');
            return;
        }

        const submitBtn = contactForm.querySelector('button');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Yuborilmoqda...';

        setTimeout(() => {
            alert('Ma\'lumot qabul qilindi. Siz bilan ishlashdan xursandman!');
            contactForm.reset();
            telInput.value = '+998';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });
}

// 7. Footer yili
const yearSpan = document.getElementById('year');
if (yearSpan) { yearSpan.textContent = new Date().getFullYear(); }