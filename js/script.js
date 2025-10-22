document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    
    // Toggle du menu mobile
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    // Fermer le menu au clic sur un lien
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Changement de style de la navbar au scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Afficher/masquer le bouton de retour en haut
        const backToTop = document.querySelector('.back-to-top');
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Animation des compétences au défilement
    const skills = document.querySelectorAll('.skill-level');
    
    function animateSkills() {
        skills.forEach(skill => {
            const width = skill.style.width;
            skill.style.width = '0';
            setTimeout(() => {
                skill.style.width = width;
            }, 100);
        });
    }
    
    // Observer pour l'animation des compétences
    const skillsSection = document.querySelector('#apropos .about-skills');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Gestion du formulaire de rendez-vous
    const appointmentForm = document.getElementById('appointment-form');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs du formulaire
            const formData = new FormData(appointmentForm);
            const formValues = Object.fromEntries(formData.entries());
            
            // Ici, vous pouvez ajouter la logique pour envoyer les données à un serveur
            console.log('Données du formulaire :', formValues);
            
            // Affichage d'un message de confirmation
            alert('Votre demande de rendez-vous a bien été envoyée. Nous vous contacterons rapidement pour confirmation.');
            
            // Réinitialisation du formulaire
            appointmentForm.reset();
        });
    }
    
    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs du formulaire
            const formData = new FormData(contactForm);
            const formValues = Object.fromEntries(formData.entries());
            
            // Ici, vous pouvez ajouter la logique pour envoyer les données à un serveur
            console.log('Message de contact :', formValues);
            
            // Affichage d'un message de confirmation
            alert('Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.');
            
            // Réinitialisation du formulaire
            contactForm.reset();
        });
    }
    
    // Animation au défilement des sections
    const sections = document.querySelectorAll('section');
    
    function checkScroll() {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialisation de l'animation des sections
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Vérification au chargement de la page
    checkScroll();
    
    // Vérification au défilement
    window.addEventListener('scroll', checkScroll);
    
    // Fonction pour le défilement fluide vers les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Gestion du bouton de retour en haut
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Initialisation de la galerie d'images (lightbox)
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;
            
            // Création de la lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="close-lightbox">&times;</span>
                    <img src="${imgSrc}" alt="${imgAlt}">
                    <p>${imgAlt}</p>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.classList.add('no-scroll');
            
            // Fermeture de la lightbox
            const closeBtn = lightbox.querySelector('.close-lightbox');
            
            closeBtn.addEventListener('click', function() {
                lightbox.remove();
                document.body.classList.remove('no-scroll');
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.remove();
                    document.body.classList.remove('no-scroll');
                }
            });
            
            // Fermeture avec la touche Échap
            document.addEventListener('keydown', function closeOnEscape(e) {
                if (e.key === 'Escape') {
                    lightbox.remove();
                    document.body.classList.remove('no-scroll');
                    document.removeEventListener('keydown', closeOnEscape);
                }
            });
        });
    });
    
    // Style pour la lightbox
    const lightboxStyle = document.createElement('style');
    lightboxStyle.textContent = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            animation: fadeIn 0.3s forwards;
        }
        
        @keyframes fadeIn {
            to { opacity: 1; }
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90vh;
            text-align: center;
        }
        
        .lightbox img {
            max-height: 80vh;
            max-width: 100%;
            border-radius: 8px;
        }
        
        .lightbox p {
            color: white;
            margin-top: 1rem;
            font-size: 1.2rem;
        }
        
        .close-lightbox {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 2.5rem;
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .close-lightbox:hover {
            color: var(--primary-color);
        }
        
        .no-scroll {
            overflow: hidden;
        }
    `;
    
    document.head.appendChild(lightboxStyle);
    
    // Animation des chiffres (statistiques)
    const stats = document.querySelectorAll('.stat-number');
    
    if (stats.length > 0) {
        const animateStats = () => {
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 secondes
                const step = (target / duration) * 10;
                let current = 0;
                
                const updateNumber = () => {
                    current += step;
                    
                    if (current < target) {
                        stat.textContent = Math.ceil(current);
                        requestAnimationFrame(updateNumber);
                    } else {
                        stat.textContent = target;
                    }
                };
                
                updateNumber();
            });
        };
        
        // Observer pour déclencher l'animation des statistiques
        const statsSection = document.querySelector('.stats-section');
        
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            statsObserver.observe(statsSection);
        }
    }
    
    // Initialisation du carrousel de témoignages
    const testimonials = document.querySelectorAll('.testimonial');
    let currentTestimonial = 0;
    
    if (testimonials.length > 1) {
        // Masquer tous les témoignages sauf le premier
        testimonials.forEach((testimonial, index) => {
            if (index !== 0) {
                testimonial.style.display = 'none';
            }
        });
        
        // Fonction pour afficher le témoignage suivant
        function showNextTestimonial() {
            testimonials[currentTestimonial].style.display = 'none';
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            testimonials[currentTestimonial].style.display = 'block';
        }
        
        // Changer de témoignage toutes les 5 secondes
        setInterval(showNextTestimonial, 2500);
    }
});
