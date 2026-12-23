// ==================== Navbar Functionality ====================
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Reset hamburger animation
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Active nav link on scroll
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ==================== Typing Effect ====================
const typedTextSpan = document.querySelector('.typed-text');
const cursorSpan = document.querySelector('.cursor');

const textArray = [
    'Data Scientist',
    'Data Analyst',
    'Data Engineer',
    'AI Engineer'
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, newTextDelay);
});

// ==================== Project Filtering ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                const categories = card.getAttribute('data-category').split(' ');
                if (categories.includes(filterValue)) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateOnScroll = document.querySelectorAll(
        '.skill-category, .timeline-item, .highlight-card, .contact-card'
    );
    
    animateOnScroll.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
    
    // Handle project cards separately to work with filtering
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.opacity = '1'; // Ensure they're visible
    });
});

// ==================== Skill Bars Animation ====================
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 200);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ==================== Stats Counter Animation ====================
function animateCounter(element, start, end, duration) {
    let startTime = null;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '+';
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const finalValue = parseInt(stat.textContent);
                animateCounter(stat, 0, finalValue, 2000);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
    statsObserver.observe(statsGrid);
}

// ==================== Dark Mode Toggle (Optional Enhancement) ====================
// You can uncomment this if you want to add a dark/light mode toggle

/*
const themeToggle = document.createElement('button');
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--gradient-1);
    color: white;
    border: none;
    cursor: pointer;
    box-shadow: var(--shadow-lg);
    z-index: 999;
    transition: var(--transition);
`;

document.body.appendChild(themeToggle);

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});
*/

// ==================== Performance Optimization ====================
// Lazy load images when implemented
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==================== Console Message ====================
console.log('%c👋 Hello! Thanks for checking out my portfolio!', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cInterested in collaborating? Feel free to reach out!', 'color: #06b6d4; font-size: 14px;');
console.log('%cEmail: sroyliza@gmail.com', 'color: #94a3b8; font-size: 12px;');

// ==================== Error Handling ====================
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ==================== Page Load Complete ====================
window.addEventListener('load', () => {
    console.log('Portfolio loaded successfully! ✨');
});


// ==================== Project Modal System ====================
let projectsExpanded = false;

function toggleProjects() {
    const allProjectItems = document.querySelectorAll('.project-item');
    const btn = document.getElementById('showMoreBtn');
    const btnText = document.getElementById('btnText');
    const btnIcon = document.getElementById('btnIcon');
    
    projectsExpanded = !projectsExpanded;
    
    if (projectsExpanded) {
        // Show all projects
        allProjectItems.forEach(project => {
            project.classList.remove('project-hidden');
            project.classList.add('project-visible');
        });
        btnText.textContent = 'Show Less Projects';
        btnIcon.classList.remove('fa-chevron-down');
        btnIcon.classList.add('fa-chevron-up');
        btn.classList.add('expanded');
    } else {
        // Hide projects 5-10 (keep first 4)
        allProjectItems.forEach((project, index) => {
            if (index >= 4) {
                project.classList.add('project-hidden');
                project.classList.remove('project-visible');
            }
        });
        btnText.textContent = 'Show More Projects';
        btnIcon.classList.remove('fa-chevron-up');
        btnIcon.classList.add('fa-chevron-down');
        btn.classList.remove('expanded');
        
        // Scroll to projects section
        document.querySelector('.projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

const projectsData = {
    project1: {
        title: "Real-Time Weather Prediction & Analytics Platform",
        year: "2026",
        github: "https://github.com/LizaSROY/Real-Time-Weather-Prediction-Analytics-Platform",
        description: "An end-to-end streaming platform built to test whether a real-time forecasting pipeline could hold together in production—data flows continuously from ingestion through to a live, self-updating forecast.",
        keyContributions: [
            "Built an end-to-end real-time weather analytics platform using Apache Kafka, PySpark, PostgreSQL, and Docker",
            "Developed streaming ETL pipelines using Bronze, Silver, and Gold data warehouse layers",
            "Implemented machine learning forecasting and interactive Streamlit dashboards",
            "Designed an automatic retraining loop that continuously updates predictions"
        ],
        technologies: ["Apache Kafka", "PySpark", "PostgreSQL", "Docker", "Machine Learning", "Streamlit"]
    },
    project2: {
        title: "Cambodia PPSHV Expressway Analytics Platform",
        year: "2026",
        github: "https://github.com/LizaSROY/Cambodia-PPSHV-Expressway-Analytics-Platform",
        description: "A Power BI analytics platform built to transform millions of toll transactions into meaningful operational insights through scalable modeling and interactive analytics.",
        keyContributions: [
            "Developed dashboards analyzing 4.9M+ toll transactions",
            "Designed a Star Schema data warehouse",
            "Created DAX measures for KPIs",
            "Built dashboards for revenue, traffic, and data quality",
            "Detected underreported transactions and sensor inconsistencies"
        ],
        technologies: ["Power BI", "DAX", "SQL", "Data Modeling"]
    },
    project3: {
        title: "Khmer Automatic Speech Recognition for E-Commerce",
        year: "2026",
        github: "https://github.com/LizaSROY/Khmer-Automatic-Speech-Recognition-for-E-Commerce",
        description: "A cutting-edge ASR pipeline designed for Khmer language e-commerce applications, featuring advanced model fine-tuning and text normalization.",
        keyContributions: [
            "Developed a Khmer ASR pipeline using 2,043 human-verified voice clips",
            "Fine-tuned Qwen3-ASR-0.6B using LoRA, reducing CER from 59.9% to 30.3% and WER from 79.5% to 40.4%",
            "Implemented a 7-stage Khmer text normalization pipeline",
            "Achieved parameter-efficient fine-tuning using only 0.84% of model parameters"
        ],
        technologies: ["NLP", "Speech Recognition", "LoRA", "Transformers", "Qwen3-ASR"]
    },
    project4: {
        title: "CTC Student Survey Analytics",
        year: "2026",
        github: "https://github.com/LizaSROY/CTC_student_survey_analytics",
        description: "Comprehensive analysis of student survey data from Community Tech Centers examining digital competencies, AI adoption, and learning experiences.",
        keyContributions: [
            "Analyzing student survey data at the Community Tech Centers(CTC) to examine digital competencies, AI adoption, and learning experiences",
            "Created visualizations and reports for policy recommendations",
            "Provided insights to improve educational technology programs"
        ],
        technologies: ["Python", "Data Analysis", "Jupyter", "Visualization"]
    },
    project5: {
        title: "Job Market Analytics & Salary Prediction System",
        year: "2025",
        github: "https://github.com/LizaSROY/Job-Market-Analytics-Salary-Prediction-System",
        description: "A full-scale data engineering and machine learning platform processing more than half a million job records using automated ETL pipelines and predictive analytics.",
        keyContributions: [
            "Built ETL pipelines with Spark and Airflow",
            "Designed Bronze, Silver, Gold architecture",
            "Trained Linear Regression, Random Forest, and Gradient Boosting models",
            "Evaluated using MAE and R²",
            "Built Streamlit dashboard"
        ],
        technologies: ["Apache Spark", "Apache Airflow", "MySQL", "Docker", "Machine Learning", "Streamlit"]
    },
    project6: {
        title: "Fake News Detection",
        year: "2025",
        github: "https://github.com/LizaSROY/fake-news-detection",
        description: "A transformer-based text classification system using RoBERTa to distinguish authentic news from fabricated content.",
        keyContributions: [
            "Fine-tuned RoBERTa model for binary classification",
            "Text preprocessing pipeline",
            "Performance evaluation",
            "Overfitting analysis"
        ],
        technologies: ["Python", "RoBERTa", "Transformers", "NLP"]
    },
    project7: {
        title: "Khmer Digits Recognition",
        year: "2025",
        github: "https://github.com/LizaSROY/Khmer-Digits-Recognition",
        description: "A CNN-based handwritten Khmer digit recognition system designed specifically for Khmer numeral datasets (០-៩).",
        keyContributions: [
            "Built CNN model",
            "Image preprocessing",
            "Achieved 97% accuracy",
            "Custom preprocessing pipeline for Khmer numerals"
        ],
        technologies: ["Python", "TensorFlow", "CNN", "OpenCV"]
    },
    project8: {
        title: "Garbage Classification using CNN",
        year: "2025",
        github: "https://github.com/LizaSROY/Garbage-Classification-CNN",
        description: "A deep learning image classification project using a custom LeNet architecture built entirely from scratch to classify waste materials.",
        keyContributions: [
            "Built CNN in PyTorch from scratch",
            "Applied data augmentation",
            "Classified TrashNet dataset into six categories",
            "Achieved 87% training accuracy and 70% testing accuracy"
        ],
        technologies: ["PyTorch", "CNN", "Python", "Computer Vision"]
    },
    project9: {
        title: "Data Analytics: Customer Behavior",
        year: "2025",
        github: "https://github.com/LizaSROY/Data-Analytics-CustomerBehavior",
        description: "Comprehensive data analytics project showcasing customer behavior analysis using Python, SQL, and Tableau for actionable business insights.",
        keyContributions: [
            "Performed exploratory data analysis on customer transaction data",
            "Created interactive Tableau dashboards for stakeholder presentations",
            "Identified key patterns and trends in customer purchasing behavior"
        ],
        technologies: ["Python", "SQL", "Tableau", "Analytics"]
    },
    project10: {
        title: "Restaurant Website with Recommendation System",
        year: "2024",
        github: "https://github.com/LizaSROY/Website-Pokefood",
        description: "A Django-based restaurant website featuring an AI-powered recommendation system to suggest personalized dishes to customers.",
        keyContributions: [
            "Developed full-stack web application using Django framework",
            "Implemented recommendation algorithm for personalized suggestions",
            "Integrated user authentication and order management system"
        ],
        technologies: ["Django", "Python", "HTML/CSS", "Recommendation System"]
    }
};

function openProjectModal(projectId) {
    const project = projectsData[projectId];
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    
    const techBadges = project.technologies.map(tech => 
        `<span class="badge">${tech}</span>`
    ).join('');
    
    const contributions = project.keyContributions.map(item => 
        `<li>${item}</li>`
    ).join('');
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${project.title}</h2>
            <div class="modal-meta">
                <span class="modal-year">${project.year}</span>
                <a href="${project.github}" target="_blank" class="modal-github-link">
                    <i class="fab fa-github"></i> View on GitHub
                </a>
            </div>
        </div>
        <p class="modal-description">${project.description}</p>
        <div class="modal-section">
            <h3>Key Contributions</h3>
            <ul>${contributions}</ul>
        </div>
        <div class="modal-section">
            <h3>Technologies</h3>
            <div class="modal-tags">${techBadges}</div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target == modal) {
        closeProjectModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProjectModal();
    }
});