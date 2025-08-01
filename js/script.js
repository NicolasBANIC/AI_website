
document.addEventListener('DOMContentLoaded', function() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    initMobileNavigation();
    
    initTestimonialsSlider();
    
    initPortfolioFilter();
    
    initContactForm();
    
    initChatbox();
    
    initFAQAccordion();
    
    initSmoothScrolling();
    
    initProjectModal();
});

function initMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('nav-open');
            });
        });

        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    }
}

function initTestimonialsSlider() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    
    if (testimonialCards.length === 0) return;
    
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }
    
    function prevTestimonial() {
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);
    
    setInterval(nextTestimonial, 5000);
}

function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterBtns.length === 0 || portfolioItems.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            portfolioItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const fileInput = document.getElementById('photos');
    const filePreview = document.getElementById('filePreview');
    
    if (!contactForm) return;
    
    if (fileInput && filePreview) {
        fileInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            filePreview.innerHTML = '';
            
            files.slice(0, 5).forEach((file, index) => {
                if (file.type.startsWith('image/')) {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'file-preview-item';
                    previewItem.innerHTML = `
                        <span>${file.name}</span>
                        <button type="button" class="file-preview-remove" data-index="${index}">×</button>
                    `;
                    filePreview.appendChild(previewItem);
                }
            });
            
            filePreview.querySelectorAll('.file-preview-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const dt = new DataTransfer();
                    const files = Array.from(fileInput.files);
                    
                    files.forEach((file, i) => {
                        if (i !== index) dt.items.add(file);
                    });
                    
                    fileInput.files = dt.files;
                    this.parentElement.remove();
                });
            });
        });
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });
    
    function validateForm() {
        let isValid = true;
        const requiredFields = ['nom', 'prenom', 'email', 'telephone'];
        
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
        document.querySelectorAll('.error').forEach(field => {
            field.classList.remove('error');
        });
        
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            const errorElement = document.getElementById(fieldName + '-error');
            
            if (!field.value.trim()) {
                field.classList.add('error');
                if (errorElement) errorElement.textContent = 'Ce champ est obligatoire';
                isValid = false;
            }
        });
        
        const email = document.getElementById('email');
        const emailError = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email.value && !emailRegex.test(email.value)) {
            email.classList.add('error');
            if (emailError) emailError.textContent = 'Veuillez saisir un email valide';
            isValid = false;
        }
        
        const telephone = document.getElementById('telephone');
        const telephoneError = document.getElementById('telephone-error');
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        
        if (telephone.value && !phoneRegex.test(telephone.value.replace(/\s/g, ''))) {
            telephone.classList.add('error');
            if (telephoneError) telephoneError.textContent = 'Veuillez saisir un numéro de téléphone valide';
            isValid = false;
        }
        
        const travauxCheckboxes = document.querySelectorAll('input[name="travaux[]"]:checked');
        const travauxError = document.getElementById('travaux-error');
        
        if (travauxCheckboxes.length === 0) {
            if (travauxError) travauxError.textContent = 'Veuillez sélectionner au moins un type de travaux';
            isValid = false;
        }
        
        const rgpdCheckbox = document.querySelector('input[name="rgpd"]');
        const rgpdError = document.getElementById('rgpd-error');
        
        if (!rgpdCheckbox.checked) {
            if (rgpdError) rgpdError.textContent = 'Vous devez accepter la politique de confidentialité';
            isValid = false;
        }
        
        return isValid;
    }
    
    function submitForm() {
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        const formSuccess = document.getElementById('formSuccess');
        
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            formSuccess.scrollIntoView({ behavior: 'smooth' });
            
            console.log('Form would be submitted to /api/contact endpoint');
        }, 2000);
    }
}

function initChatbox() {
    const chatboxToggle = document.getElementById('chatboxToggle');
    const chatbox = document.getElementById('chatbox');
    const chatboxClose = document.getElementById('chatboxClose');
    
    if (!chatboxToggle || !chatbox) return;
    
    chatboxToggle.addEventListener('click', function() {
        chatbox.classList.add('active');
        chatbox.style.display = 'block';
    });
    
    if (chatboxClose) {
        chatboxClose.addEventListener('click', function() {
            chatbox.classList.remove('active');
            setTimeout(() => {
                chatbox.style.display = 'none';
            }, 300);
        });
    }
    
    document.addEventListener('click', function(e) {
        if (!chatbox.contains(e.target) && !chatboxToggle.contains(e.target)) {
            chatbox.classList.remove('active');
            setTimeout(() => {
                chatbox.style.display = 'none';
            }, 300);
        }
    });
}

function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = this.classList.contains('active');
            
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initProjectModal() {
    const portfolioBtns = document.querySelectorAll('.portfolio-btn');
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal) return;
    
    const projectData = {
        1: {
            title: 'Rénovation complète après incendie',
            location: 'Lyon',
            category: 'Maçonnerie • Peinture',
            description: 'Rénovation complète d\'un appartement de 80m² suite à un incendie. Travaux de maçonnerie, électricité, peinture et décoration.',
            details: [
                'Surface : 80m²',
                'Durée : 6 semaines',
                'Budget : 45 000€',
                'Équipe : 4 artisans'
            ],
            images: ['images/realisation-1.jpg', 'images/realisation-1-after.jpg']
        },
        2: {
            title: 'Salle de bain après dégât des eaux',
            location: 'Marseille',
            category: 'Plomberie • Carrelage',
            description: 'Rénovation complète d\'une salle de bain suite à un dégât des eaux. Nouvelle plomberie, carrelage et mobilier.',
            details: [
                'Surface : 12m²',
                'Durée : 3 semaines',
                'Budget : 15 000€',
                'Équipe : 2 artisans'
            ],
            images: ['images/realisation-2.jpg', 'images/realisation-2-after.jpg']
        },
        3: {
            title: 'Isolation et peinture',
            location: 'Toulouse',
            category: 'Isolation • Peinture',
            description: 'Amélioration de l\'isolation thermique et rénovation peinture d\'une maison individuelle.',
            details: [
                'Surface : 120m²',
                'Durée : 4 semaines',
                'Budget : 25 000€',
                'Équipe : 3 artisans'
            ],
            images: ['images/realisation-3.jpg', 'images/realisation-3-after.jpg']
        },
        4: {
            title: 'Réparation mur porteur',
            location: 'Nantes',
            category: 'Maçonnerie • Gros œuvre',
            description: 'Réparation et renforcement d\'un mur porteur fissuré suite à un affaissement de terrain.',
            details: [
                'Longueur : 8m',
                'Durée : 2 semaines',
                'Budget : 12 000€',
                'Équipe : 2 maçons'
            ],
            images: ['images/realisation-4.jpg', 'images/realisation-4-after.jpg']
        },
        5: {
            title: 'Pose parquet après sinistre',
            location: 'Bordeaux',
            category: 'Parquet • Finitions',
            description: 'Pose de parquet massif chêne dans un salon-séjour suite à un dégât des eaux.',
            details: [
                'Surface : 45m²',
                'Durée : 1 semaine',
                'Budget : 8 000€',
                'Équipe : 1 parqueteur'
            ],
            images: ['images/realisation-5.jpg', 'images/realisation-5-after.jpg']
        },
        6: {
            title: 'Rénovation façade',
            location: 'Lille',
            category: 'Façade • Peinture',
            description: 'Rénovation complète de façade avec nettoyage, réparation et peinture.',
            details: [
                'Surface : 200m²',
                'Durée : 3 semaines',
                'Budget : 18 000€',
                'Équipe : 3 façadiers'
            ],
            images: ['images/realisation-6.jpg', 'images/realisation-6-after.jpg']
        }
    };
    
    portfolioBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const project = projectData[projectId];
            
            if (project) {
                modalBody.innerHTML = `
                    <div class="project-detail">
                        <h2>${project.title}</h2>
                        <p class="project-meta">${project.category} • ${project.location}</p>
                        <p class="project-description">${project.description}</p>
                        
                        <div class="project-details">
                            <h3>Détails du projet</h3>
                            <ul>
                                ${project.details.map(detail => `<li>${detail}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="project-images">
                            ${project.images.map(img => `
                                <img src="${img}" alt="${project.title}" loading="lazy" 
                                     onerror="this.src='data:image/svg+xml,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 400 300\\"><rect fill=\\"%23f0f0f0\\" width=\\"400\\" height=\\"300\\"/><text x=\\"200\\" y=\\"150\\" text-anchor=\\"middle\\" fill=\\"%23999\\" font-family=\\"Arial\\" font-size=\\"16\\">Image non disponible</text></svg>'">
                            `).join('')}
                        </div>
                    </div>
                `;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('scroll', debounce(function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}, 10));

if (!document.querySelector('style[data-header-scroll]')) {
    const style = document.createElement('style');
    style.setAttribute('data-header-scroll', 'true');
    style.textContent = `
        .header.scrolled {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        .header.scrolled .nav-logo h1 {
            color: #1f1f1f;
        }
        .header.scrolled .nav-link {
            color: #1f1f1f;
        }
        .header.scrolled .nav-link:hover {
            color: #ff6600;
        }
    `;
    document.head.appendChild(style);
}
