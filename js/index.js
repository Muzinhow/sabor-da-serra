const whatsappButton = document.querySelector('.whatsapp-button');
const form = document.querySelector('form');
const emailInput = document.getElementById('email');
const telefoneInput = document.getElementById('telefone');

// Evita que o navegador tente restaurar a posição de rolagem ao recarregar a página
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

// Comportamento do carrossel e animações de scroll
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll('.slide-img');
    const infos = document.querySelectorAll('.slide-info');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const slideDelay = 10000;

    let currentIndex = 0;
    let autoSlideInterval;
    
    // Trocar slide do carrossel
    function changeSlide(index) {
        images[currentIndex].classList.remove('active');
        infos[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        if (currentIndex >= images.length) currentIndex = 0;
        if (currentIndex < 0) currentIndex = images.length - 1;

        images[currentIndex].classList.add('active');
        infos[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }

    function autoSlide(){
        clearInterval(autoSlideInterval);

        autoSlideInterval = setInterval(() => {
            changeSlide(currentIndex + 1);
        }, slideDelay);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener("click", () => {
            changeSlide(currentIndex + 1);
            autoSlide();
        });
        prevBtn.addEventListener("click", () => {
            changeSlide(currentIndex - 1);
            autoSlide();
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const targetIndex = parseInt(e.target.getAttribute('data-index'));
            changeSlide(targetIndex);
            autoSlide();
        });
    });

    autoSlide();

    // Observador de interseção para animações de scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.35 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
});

// Gerencia o envio do formulário de contato e validação simples de email
if (form) {
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            if (emailInput.validity.typeMismatch) {
                emailInput.setCustomValidity("Por favor, insira um endereço de email válido.");
            } else {
                emailInput.setCustomValidity("");
            }
        });
    }

    if (telefoneInput) {
        const validateTelefone = () => {
            const telefonePattern = /^\d{10,11}$/;
            if (!telefonePattern.test(telefoneInput.value)) {
                telefoneInput.setCustomValidity("Por favor, insira um número de telefone válido (apenas dígitos).");
            } else {
                telefoneInput.setCustomValidity("");
            }
        };

        telefoneInput.addEventListener('input', validateTelefone);
        telefoneInput.addEventListener('blur', validateTelefone);
    }

    function maskTelefone(){
        let value = telefoneInput.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{1})(\d{4})(\d{4}).*/, '($1) $2 $3-$4');
        } else {
            value = value.replace(/^(\d{2})(\d{4})(\d{4}).*/, '($1) $2-$3');
        }
        telefoneInput.value = value;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        alert('Mensagem enviada com sucesso! Entraremos em contato assim que possível.');
        form.reset();
    })
}