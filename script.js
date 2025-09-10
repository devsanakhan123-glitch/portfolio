// Advanced smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile navigation toggle with enhanced animations
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    if (hamburger.classList.contains('active')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        bars[0].style.transform = 'rotate(0) translate(0, 0)';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'rotate(0) translate(0, 0)';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    navMenu?.classList.remove('active');
    
    // Reset hamburger bars
    const bars = hamburger?.querySelectorAll('.bar');
    if (bars) {
        bars[0].style.transform = 'rotate(0) translate(0, 0)';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'rotate(0) translate(0, 0)';
    }
}));

// Enhanced navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Advanced Intersection Observer for staggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const staggeredObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.classList.add('animate-in');
            }, index * 100);
        }
    });
}, observerOptions);

// Observe elements for staggered animation
document.querySelectorAll('.skill-category, .project-card, .education-item, .certificate-card, .publication-item, .stat-item').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.9)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    staggeredObserver.observe(el);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero::before, .hero::after');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.2);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Enhanced typing animation with cursor effect
function createTypewriter(element, text, speed = 80) {
    let i = 0;
    element.innerHTML = '';
    
    // Add cursor
    const cursor = document.createElement('span');
    cursor.innerHTML = '|';
    cursor.style.animation = 'blink 1s infinite';
    cursor.style.color = '#ffd700';
    
    function type() {
        if (i < text.length) {
            element.innerHTML = text.charAt(i);
            element.appendChild(cursor);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                cursor.style.display = 'none';
            }, 2000);
        }
    }
    
    type();
}

// Add cursor blink animation
const style = document.createElement('style');
style.textContent = `
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Mouse trail effect
let mouseTrail = [];
const trailLength = 20;

document.addEventListener('mousemove', (e) => {
    mouseTrail.push({ x: e.clientX, y: e.clientY, opacity: 1 });
    
    if (mouseTrail.length > trailLength) {
        mouseTrail.shift();
    }
    
    updateTrail();
});

function updateTrail() {
    // Remove existing trail elements
    document.querySelectorAll('.mouse-trail').forEach(el => el.remove());
    
    mouseTrail.forEach((point, index) => {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.cssText = `
            position: fixed;
            width: ${6 - (index * 0.2)}px;
            height: ${6 - (index * 0.2)}px;
            background: radial-gradient(circle, rgba(102, 126, 234, ${point.opacity}) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${point.x}px;
            top: ${point.y}px;
            transform: translate(-50%, -50%);
        `;
        document.body.appendChild(trail);
        
        // Fade out trail points
        mouseTrail[index].opacity -= 0.05;
    });
    
    // Remove faded points
    mouseTrail = mouseTrail.filter(point => point.opacity > 0);
}

// Enhanced modal functionality
const modal = document.getElementById('imageModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.close');

// Certificate data with enhanced SVG images
const certificateData = {
    'infosys': {
        title: 'Infosys Certifications',
        image: 'javaherbinate.png',
        description: 'Professional certifications in Java Hibernate, Python, HTML Fundamentals, and Full Stack Development from Infosys - a leading global technology services company.'
    },
    'spoken-tutorial': {
        title: 'Spoken Tutorial Certifications',
        image: 'fullstack.png',
        description: 'Comprehensive certifications in RDBMS, Python programming, and Advanced Programming techniques from Spoken Tutorial - an IIT Bombay initiative.'
    },
    'external-events': {
        title: 'External Event Certifications',
        image: 'casestudy.png',
        description: 'Achievement certificates from competitive programming events including Code Master competition at CP Patel & FH and Logix IT at Sutex Bank College for Computer Application.'
    },
    'ai-devops': {
        title: 'AI DevOps Engineering',
        image: 'AI-Devops.png',
        description: 'Advanced certification in AI DevOps Engineering covering modern programming practices, DevOps methodologies, and AI engineering principles for scalable systems.'
    },
    'cyber-security': {
        title: 'Cyber Security Certificate',
        image: 'cyber.png',
        description: 'Comprehensive certification in Cyber Security covering security fundamentals, threat analysis, risk management, and modern cybersecurity practices.'
    }
};

// Academic result data with enhanced visuals
const academicData = {
    'mca': {
        title: 'Master of Computer Applications (MCA)',
        image: 'MCA.png',
        description: 'Master of Computer Applications degree from Presidency University, Bangalore with exceptional CGPA: 9.02 (2023-2025). Comprehensive curriculum covering advanced programming, software engineering, and emerging technologies.'
    },
    'bca': {
        title: 'Bachelor of Computer Applications (BCA)',
        image: 'BCA.jpg',
        description: 'Bachelor of Computer Applications degree from Parul University, Vadodara with excellent CGPA: 8.68 (2019-2022). Strong foundation in programming, database management, and software development.'
    },
    'hsc': {
        title: 'Higher Secondary Certificate (HSC)',
        image: 'class12.png',
        description: 'Higher Secondary Certificate from International Indian School, Dammam with outstanding 85% marks. Strong academic foundation in science and mathematics.'
    },
    'ssc': {
        title: 'Secondary School Certificate (SSC)',
        image: 'class10.png',
        description: 'Secondary School Certificate from International Indian School, Dammam with good CGPA: 7.8. Solid foundation in core subjects and academic excellence.'
    }
};

// Enhanced modal animations
function showCertificate(certificateType) {
    const data = certificateData[certificateType];
    if (data) {
        modalTitle.textContent = data.title;
        modalImage.src = data.image;
        modalImage.alt = data.title;
        modalDescription.textContent = data.description;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        setTimeout(() => {
            modal.style.opacity = '1';
            document.querySelector('.modal-content').style.transform = 'translateY(0) scale(1)';
        }, 10);
    }
}

function showAcademicResult(resultType) {
    const data = academicData[resultType];
    if (data) {
        modalTitle.textContent = data.title;
        modalImage.src = data.image;
        modalImage.alt = data.title;
        modalDescription.textContent = data.description;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        setTimeout(() => {
            modal.style.opacity = '1';
            document.querySelector('.modal-content').style.transform = 'translateY(0) scale(1)';
        }, 10);
    }
}

function closeModal() {
    modal.style.opacity = '0';
    document.querySelector('.modal-content').style.transform = 'translateY(-50px) scale(0.9)';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Event listeners for modal
closeBtn?.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Enhanced form submission with animations
const contactForm = document.querySelector('.contact-form form');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Add loading animation to button
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    
    setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10c068, #059669)';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'linear-gradient(135deg, #ffd700, #ffb700)';
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Initialize typing animation when page loads
/*window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        createTypewriter(heroTitle, originalText, 60);
    }
});*/

// Enhanced particle system for hero background
function createAdvancedParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        particle.className = 'advanced-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: radial-gradient(circle, rgba(102, 126, 234, ${Math.random() * 0.8 + 0.2}) 0%, transparent 70%);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: advancedFloat ${Math.random() * 8 + 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 4}s;
            pointer-events: none;
        `;
        hero.appendChild(particle);
    }
}

// Add advanced floating animation
const advancedStyle = document.createElement('style');
advancedStyle.textContent = `
    @keyframes advancedFloat {
        0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg); 
            opacity: 0.3; 
        }
        25% { 
            transform: translateY(-30px) translateX(20px) rotate(90deg); 
            opacity: 0.8; 
        }
        50% { 
            transform: translateY(-10px) translateX(-15px) rotate(180deg); 
            opacity: 0.4; 
        }
        75% { 
            transform: translateY(-25px) translateX(10px) rotate(270deg); 
            opacity: 0.7; 
        }
    }
`;
document.head.appendChild(advancedStyle);

// Initialize advanced particles
createAdvancedParticles();

// Skill bar progress animations
function animateSkillProgress() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach((tag, index) => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateX(-30px) scale(0.8)';
        tag.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            tag.style.opacity = '1';
            tag.style.transform = 'translateX(0) scale(1)';
        }, index * 150);
    });
}

// Trigger advanced skill animations when skills section is visible
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    const advancedSkillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillProgress();
                advancedSkillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    advancedSkillsObserver.observe(skillsSection);
}

// 3D tilt effect for cards
function add3DTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .certificate-card, .stat-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Initialize 3D tilt effect
add3DTiltEffect();

// Enhanced loading animation
document.body.classList.add('loading');

window.addEventListener('load', () => {
    setTimeout(() => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    }, 500);
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    .loading * {
        animation-play-state: paused !important;
    }
    
    .loaded {
        animation: pageLoad 0.8s ease-out;
    }
    
    @keyframes pageLoad {
        from {
            opacity: 0;
            transform: scale(0.98);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(loadingStyle);

// Make functions globally available
window.showCertificate = showCertificate;
window.showAcademicResult = showAcademicResult;

// Initialize all enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth reveal animation to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
});




   // Function to redirect to email client
        function sendEmail(email) {
            window.location.href = `mailto:${email}`;
        }
        
        // Handle form submission
        document.getElementById('emailForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Encode values for mailto URL
            const encodedSubject = encodeURIComponent(`Message from ${name}`);
            const encodedBody = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
            
            // Create mailto URL
            const mailtoUrl = `mailto:khan.sananabisarvar2018@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
            
            // Redirect to mail client
            window.location.href = mailtoUrl;
        });
        
        // Make contact items clickable
        document.querySelectorAll('.contact-item').forEach(item => {
            item.addEventListener('click', function() {
                const email = this.querySelector('span').textContent;
                sendEmail(email);
            });
        });