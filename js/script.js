// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');
const navList = document.querySelector('.nav-list');

if (mobileMenuToggle && nav) {
    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close menu when clicking on a link
if (navList) {
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Get header height for offset
            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = targetPosition - headerHeight; // 10px extra spacing
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (nav) {
                nav.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.classList.remove('active');
                }
            }
        }
    });
});


// Google Forms Integration
// Instructions for setup are in GOOGLE_FORMS_SETUP.md

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    // Set custom validation messages in English
    const nameInput = contactForm.querySelector('#name');
    const phoneInput = contactForm.querySelector('#phone');
    const typeSelect = contactForm.querySelector('#type');
    
    if (nameInput) {
        nameInput.addEventListener('invalid', function(e) {
            if (nameInput.validity.valueMissing) {
                nameInput.setCustomValidity('Please enter your name');
            } else {
                nameInput.setCustomValidity('');
            }
        });
        nameInput.addEventListener('input', function() {
            nameInput.setCustomValidity('');
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('invalid', function(e) {
            if (phoneInput.validity.valueMissing) {
                phoneInput.setCustomValidity('Please enter your phone number');
            } else {
                phoneInput.setCustomValidity('');
            }
        });
        phoneInput.addEventListener('input', function() {
            phoneInput.setCustomValidity('');
        });
    }
    
    if (typeSelect) {
        typeSelect.addEventListener('invalid', function(e) {
            if (typeSelect.validity.valueMissing) {
                typeSelect.setCustomValidity('Please select a service type');
            } else {
                typeSelect.setCustomValidity('');
            }
        });
        typeSelect.addEventListener('change', function() {
            typeSelect.setCustomValidity('');
        });
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            type: formData.get('type'),
            name: formData.get('name'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };

        console.log('📝 Form data collected:', data);
        
        // Show loading state
        const submitButton = contactForm.querySelector('.btn-submit');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Google Forms Submission
        const GOOGLE_FORM_ID = '1FAIpQLSeD48TbMH5xGZFdV6zH17r8IKywGpiJLZUSZMvkmVsz3Ikffw';
        const FIELD_IDS = {
            type: 'entry.631037491',
            name: 'entry.954221093',
            phone: 'entry.1032918611',
            message: 'entry.2063418756'
        };
        
        const googleFormUrl = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`;
        
        console.log('🔗 Google Form URL:', googleFormUrl);
        console.log('📤 Data being sent:', {
            [FIELD_IDS.type]: data.type,
            [FIELD_IDS.name]: data.name,
            [FIELD_IDS.phone]: data.phone,
            [FIELD_IDS.message]: data.message
        });
        
        // Используем более надежный метод через скрытую форму и iframe
        // Это обходит проблемы с CORS и HTTP 400 ошибками
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = googleFormUrl;
        form.target = 'hidden_iframe_' + Date.now();
        form.style.display = 'none';
        
        // Добавляем все поля в форму
        const fields = {
            [FIELD_IDS.type]: data.type || '',
            [FIELD_IDS.name]: data.name || '',
            [FIELD_IDS.phone]: data.phone || '',
            [FIELD_IDS.message]: data.message || ''
        };
        
        Object.entries(fields).forEach(([name, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            input.value = value;
            form.appendChild(input);
        });
        
        // Создаем скрытый iframe для отправки
        const iframe = document.createElement('iframe');
        iframe.name = form.target;
        iframe.style.display = 'none';
        iframe.style.width = '0';
        iframe.style.height = '0';
        document.body.appendChild(iframe);
        
        // Добавляем форму на страницу и отправляем
        document.body.appendChild(form);
        form.submit();
        
        // Удаляем форму и iframe после отправки
        setTimeout(() => {
            if (form.parentNode) {
                document.body.removeChild(form);
            }
            if (iframe.parentNode) {
                document.body.removeChild(iframe);
            }
        }, 2000);
        
        // Показываем успех
        console.log('✅ Form submitted via iframe method');
        showSuccessMessage('Request submitted successfully! We usually respond within about 10 minutes during active hours.');
        resetForm();
        
        // Сохраняем в localStorage как резервную копию
        const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push({
            ...data,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
        console.log('💾 Saved to localStorage as backup');
        
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        function showSuccessMessage(message) {
            // Create success notification
            const notification = document.createElement('div');
            notification.className = 'form-notification success';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #10B981;
                color: white;
                padding: 1.5rem 2rem;
                border-radius: 10px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                z-index: 10000;
                max-width: 400px;
                animation: slideIn 0.3s ease;
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }
        
        function showErrorMessage(message) {
            const notification = document.createElement('div');
            notification.className = 'form-notification error';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #EF4444;
                color: white;
                padding: 1.5rem 2rem;
                border-radius: 10px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                z-index: 10000;
                max-width: 400px;
                animation: slideIn 0.3s ease;
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }
        
        function resetForm() {
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        }
        
        lastScroll = currentScroll;
    });
}

// Animate on scroll (simple fade-in)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.problem-card, .step, .trust-item, .stat-item, .faq-item, .service-card, .about-content, .contact-form, .info-card, .discount-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

function updateActiveNavLink() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.style.color = 'var(--primary-light)';
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const answer = faqItem.querySelector('.faq-answer');
            const toggle = this.querySelector('.faq-toggle');
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    const otherAnswer = item.querySelector('.faq-answer');
                    const otherToggle = item.querySelector('.faq-toggle');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0';
                    }
                    if (otherToggle) {
                        otherToggle.textContent = '+';
                    }
                }
            });
            
            // Toggle current item
            if (isActive) {
                faqItem.classList.remove('active');
                if (answer) {
                    answer.style.maxHeight = '0';
                }
                if (toggle) {
                    toggle.textContent = '+';
                }
            } else {
                faqItem.classList.add('active');
                if (answer) {
                    // Set max-height to actual content height
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
                if (toggle) {
                    toggle.textContent = '−';
                }
            }
        });
    });
});
