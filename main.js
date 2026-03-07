// Particle Background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
        this.color = Math.random() > 0.5 ? '#00f0ff' : '#a855f7';
        this.alpha = Math.random();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Typewriter Effect
const typewriterSpan = document.getElementById('typewriter');
const titles = [
    "B.Tech CSE Student",
    "MERN Stack Developer",
    "AI/ML Enthusiast",
    "Aspiring Software Engineer"
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentTitle = titles[titleIndex];
    if (isDeleting) {
        typewriterSpan.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriterSpan.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    type();
});

// Project Data
const projects = [
    {
        title: "Punara.co.in",
        desc: "Full-stack web application focused on sustainability and waste management with AI-powered features.",
        tech: ["React", "Node.js", "MongoDB", "AI/ML"],
        link: "https://punara.co.in",
        color: "cyan"
    },
    {
        title: "CareerBridge AI",
        desc: "AI-powered career guidance platform using RAG technology and personalized NLP recommendations.",
        tech: ["Generative AI", "RAG", "Python", "NLP"],
        link: "#",
        color: "purple"
    },
    {
        title: "AI Waste Footprint Tracker",
        desc: "Intelligent system to track and analyze waste generation using ML and predictive models.",
        tech: ["Python", "Machine Learning", "Flask", "Pandas"],
        link: "#",
        color: "cyan"
    },
    {
        title: "Daily Wages System",
        desc: "Platform connecting daily wage workers with employers, featuring job posting and payment tracking.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "#",
        color: "purple"
    },
    {
        title: "Blithe Boom",
        desc: "Service-based website helping small businesses establish a strong online presence with custom website development and digital setup.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://blithe-boom.vercel.app/",
        color: "cyan"
    }
];

const projectsContainer = document.getElementById('projects-container');
projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <div class="glass-morph ${project.color === 'cyan' ? 'neon-border-cyan' : 'neon-border-purple'}">
            <h3 class="neon-text-${project.color}">${project.title}</h3>
            <p>${project.desc}</p>
            <div class="exp-tags">
                ${project.tech.map(t => `<span>${t}</span>`).join('')}
            </div>
            <a href="${project.link}" class="btn btn-outline-${project.color}" style="margin-top: 1.5rem; text-align: center;">${project.link !== '#' ? 'Live →' : 'Details'}</a>
        </div>
    `;
    projectsContainer.appendChild(card);
});

// Certifications Data
const certifications = [
    { title: "Hacknova", issuer: "Buddha Institute of Technology, Gorakhpur", date: "Oct 2025" },
    { title: "Ethical Considerations for Generative AI", issuer: "IBM SkillsBuild", date: "Sep 2025" },
    { title: "Introduction to RAG", issuer: "IBM SkillsBuild", date: "Sep 2025" },
    { title: "Oracle Cloud Infrastructure AI Foundations", issuer: "Oracle", date: "Jul 2025" },
    { title: "Build Website with AI", issuer: "Simplilearn | SkillUp", date: "Jul 2025" },
    { title: "Data Structures Using Java", issuer: "SRMS CET&R", date: "May 2025" }
];

const certsContainer = document.getElementById('certs-container');
certifications.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'cert-card glass-morph';
    card.innerHTML = `
        <div class="cert-content">
            <h4 class="neon-text-purple">${cert.title}</h4>
            <p>${cert.issuer}</p>
            <span class="cert-date">${cert.date}</span>
        </div>
    `;
    certsContainer.appendChild(card);
});

// Scroll Reveal
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

// CSS for reveal
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
    .reveal-active {
        opacity: 1;
        transform: translateY(0);
    }
    .neon-border-cyan { border: 1px solid rgba(0, 240, 255, 0.3); }
`;
document.head.appendChild(style);

// Form Handling
// EmailJS Init
emailjs.init("3zqqNoRpy3Raw1Eq1");

// Form Handling
const submitBtn = document.getElementById('submit-btn');
if (submitBtn) {
    submitBtn.addEventListener('click', () => {
        const name = document.querySelector('#contact-form input[type="text"]').value;
        const email = document.querySelector('#contact-form input[type="email"]').value;
        const message = document.querySelector('#contact-form textarea').value;

        if (!name || !email || !message) {
            alert('Please fill all fields!');
            return;
        }

        submitBtn.textContent = 'SENDING...';
        submitBtn.disabled = true;

        emailjs.send(
            'service_wx7nsgs',         // ✅ Tumhara Service ID
            'template_19dvmcf',  // ← Sirf yeh replace karo
            { from_name: name, from_email: email, message: message }
        )
        .then(() => {
            submitBtn.textContent = '✅ MESSAGE SENT!';
            submitBtn.style.background = 'linear-gradient(135deg, #00f0ff, #0080ff)';
            document.querySelector('#contact-form input[type="text"]').value = '';
            document.querySelector('#contact-form input[type="email"]').value = '';
            document.querySelector('#contact-form textarea').value = '';
            setTimeout(() => {
                submitBtn.textContent = 'SEND MESSAGE';
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        })
        .catch((err) => {
            console.error('EmailJS Error:', err);
            submitBtn.textContent = '❌ FAILED — TRY AGAIN';
            submitBtn.style.background = 'red';
            submitBtn.disabled = false;
            setTimeout(() => {
                submitBtn.textContent = 'SEND MESSAGE';
                submitBtn.style.background = '';
            }, 3000);
        });
    });
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.borderBottom = '1px solid rgba(0, 240, 255, 0.2)';
    } else {
        navbar.style.background = '';
        navbar.style.borderBottom = '';
    }
});

// Active Nav Link Highlight
const sectionElements = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sectionElements.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
