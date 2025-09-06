// SkillsInspire JavaScript - Interactive Learning Platform

// Course data structure
const coursesData = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        category: "programming",
        description: "Master the basics of JavaScript programming with hands-on exercises and real-world projects.",
        duration: "8 weeks",
        level: "Beginner",
        icon: "fab fa-js-square",
        syllabus: [
            {
                module: "Introduction to JavaScript",
                lessons: [
                    "What is JavaScript?",
                    "Setting up Development Environment",
                    "Your First JavaScript Program",
                    "JavaScript in the Browser vs Node.js"
                ]
            },
            {
                module: "Variables and Data Types",
                lessons: [
                    "Declaring Variables",
                    "Primitive Data Types",
                    "Type Conversion",
                    "Working with Strings and Numbers"
                ]
            },
            {
                module: "Control Structures",
                lessons: [
                    "Conditional Statements",
                    "Loops and Iteration",
                    "Switch Statements",
                    "Error Handling"
                ]
            },
            {
                module: "Functions and Scope",
                lessons: [
                    "Function Declaration and Expression",
                    "Arrow Functions",
                    "Scope and Closures",
                    "Higher-Order Functions"
                ]
            }
        ]
    },
    {
        id: 2,
        title: "React Development",
        category: "web",
        description: "Build modern web applications with React, including hooks, state management, and best practices.",
        duration: "10 weeks",
        level: "Intermediate",
        icon: "fab fa-react",
        syllabus: [
            {
                module: "React Fundamentals",
                lessons: [
                    "Introduction to React",
                    "JSX and Components",
                    "Props and State",
                    "Event Handling"
                ]
            },
            {
                module: "Advanced React Concepts",
                lessons: [
                    "React Hooks",
                    "Context API",
                    "Custom Hooks",
                    "Performance Optimization"
                ]
            },
            {
                module: "State Management",
                lessons: [
                    "Redux Fundamentals",
                    "Redux Toolkit",
                    "Async Actions",
                    "Testing Redux"
                ]
            },
            {
                module: "Building Real Applications",
                lessons: [
                    "Routing with React Router",
                    "API Integration",
                    "Form Handling",
                    "Deployment Strategies"
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Python for Data Science",
        category: "data",
        description: "Learn Python programming specifically for data analysis, visualization, and machine learning.",
        duration: "12 weeks",
        level: "Beginner",
        icon: "fab fa-python",
        syllabus: [
            {
                module: "Python Basics",
                lessons: [
                    "Python Syntax and Variables",
                    "Data Structures",
                    "Control Flow",
                    "Functions and Modules"
                ]
            },
            {
                module: "Data Manipulation",
                lessons: [
                    "NumPy Arrays",
                    "Pandas DataFrames",
                    "Data Cleaning",
                    "Data Transformation"
                ]
            },
            {
                module: "Data Visualization",
                lessons: [
                    "Matplotlib Basics",
                    "Seaborn for Statistical Plots",
                    "Interactive Visualizations",
                    "Dashboard Creation"
                ]
            },
            {
                module: "Machine Learning Basics",
                lessons: [
                    "Introduction to Scikit-learn",
                    "Supervised Learning",
                    "Unsupervised Learning",
                    "Model Evaluation"
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Mobile App Development with Flutter",
        category: "mobile",
        description: "Create cross-platform mobile applications using Flutter and Dart programming language.",
        duration: "14 weeks",
        level: "Intermediate",
        icon: "fas fa-mobile-alt",
        syllabus: [
            {
                module: "Flutter Fundamentals",
                lessons: [
                    "Introduction to Flutter",
                    "Dart Programming Language",
                    "Widgets and Layouts",
                    "Navigation and Routing"
                ]
            },
            {
                module: "State Management",
                lessons: [
                    "StatefulWidget vs StatelessWidget",
                    "Provider Pattern",
                    "Bloc Architecture",
                    "Riverpod State Management"
                ]
            },
            {
                module: "Advanced Features",
                lessons: [
                    "Animations and Transitions",
                    "Custom Widgets",
                    "Platform Integration",
                    "Testing Flutter Apps"
                ]
            },
            {
                module: "Publishing and Deployment",
                lessons: [
                    "App Store Guidelines",
                    "Building for Production",
                    "App Store Deployment",
                    "Continuous Integration"
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Full-Stack Web Development",
        category: "web",
        description: "Complete web development course covering frontend, backend, and database technologies.",
        duration: "16 weeks",
        level: "Advanced",
        icon: "fas fa-code",
        syllabus: [
            {
                module: "Frontend Development",
                lessons: [
                    "HTML5 and Semantic Markup",
                    "CSS3 and Responsive Design",
                    "JavaScript ES6+",
                    "Frontend Frameworks"
                ]
            },
            {
                module: "Backend Development",
                lessons: [
                    "Node.js and Express",
                    "RESTful API Design",
                    "Authentication and Authorization",
                    "Server-Side Validation"
                ]
            },
            {
                module: "Database Management",
                lessons: [
                    "SQL Fundamentals",
                    "MongoDB and NoSQL",
                    "Database Design",
                    "ORM and ODM"
                ]
            },
            {
                module: "DevOps and Deployment",
                lessons: [
                    "Version Control with Git",
                    "CI/CD Pipelines",
                    "Cloud Deployment",
                    "Monitoring and Logging"
                ]
            }
        ]
    },
    {
        id: 6,
        title: "Machine Learning Fundamentals",
        category: "data",
        description: "Comprehensive introduction to machine learning algorithms, techniques, and applications.",
        duration: "12 weeks",
        level: "Intermediate",
        icon: "fas fa-brain",
        syllabus: [
            {
                module: "ML Foundations",
                lessons: [
                    "Introduction to Machine Learning",
                    "Types of Learning",
                    "Data Preprocessing",
                    "Feature Engineering"
                ]
            },
            {
                module: "Supervised Learning",
                lessons: [
                    "Linear and Logistic Regression",
                    "Decision Trees and Random Forest",
                    "Support Vector Machines",
                    "Neural Networks"
                ]
            },
            {
                module: "Unsupervised Learning",
                lessons: [
                    "Clustering Algorithms",
                    "Dimensionality Reduction",
                    "Association Rules",
                    "Anomaly Detection"
                ]
            },
            {
                module: "Model Evaluation and Deployment",
                lessons: [
                    "Cross-Validation",
                    "Hyperparameter Tuning",
                    "Model Deployment",
                    "MLOps Basics"
                ]
            }
        ]
    }
];

// DOM Elements
const coursesGrid = document.getElementById('coursesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.querySelector('.contact-form');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderCourses(coursesData);
    setupEventListeners();
    setupScrollAnimations();
    setupSmoothScrolling();
}

// Course rendering functions
function renderCourses(courses) {
    if (!coursesGrid) return;
    
    coursesGrid.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card fade-in';
    card.dataset.category = course.category;
    
    card.innerHTML = `
        <div class="course-image">
            <i class="${course.icon}"></i>
        </div>
        <div class="course-content">
            <span class="course-category">${capitalizeFirst(course.category)}</span>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="course-duration">
                    <i class="fas fa-clock"></i> ${course.duration}
                </span>
                <span class="course-level">${course.level}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openCourseDetail(course));
    
    return card;
}

function openCourseDetail(course) {
    const modal = createCourseModal(course);
    document.body.appendChild(modal);
    
    // Animate modal appearance
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function createCourseModal(course) {
    const modal = document.createElement('div');
    modal.className = 'course-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${course.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="course-detail">
                    <div class="course-header">
                        <div class="course-image">
                            <i class="${course.icon}"></i>
                        </div>
                        <div class="course-info">
                            <span class="course-category">${capitalizeFirst(course.category)}</span>
                            <p class="course-description">${course.description}</p>
                            <div class="course-meta">
                                <span class="course-duration">
                                    <i class="fas fa-clock"></i> ${course.duration}
                                </span>
                                <span class="course-level">${course.level}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="course-syllabus">
                        <h3>Course Syllabus</h3>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 0%"></div>
                        </div>
                        <p class="progress-text">Progress: 0% Complete</p>
                        
                        ${course.syllabus.map((module, index) => `
                            <div class="syllabus-item">
                                <div class="syllabus-header" onclick="toggleSyllabusItem(this)">
                                    <h4>Module ${index + 1}: ${module.module}</h4>
                                    <i class="fas fa-chevron-down"></i>
                                </div>
                                <div class="syllabus-content">
                                    ${module.lessons.map((lesson, lessonIndex) => `
                                        <div class="lesson-item">
                                            <span>${lesson}</span>
                                            <div class="lesson-status" onclick="toggleLessonStatus(this)">
                                                <i class="fas fa-check" style="display: none;"></i>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="course-actions">
                        <button class="btn btn-primary" onclick="startCourse(${course.id})">
                            <i class="fas fa-play"></i> Start Course
                        </button>
                        <button class="btn btn-secondary" onclick="addToWishlist(${course.id})">
                            <i class="fas fa-heart"></i> Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        <style>
            .course-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .course-modal.active {
                opacity: 1;
                visibility: visible;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                position: relative;
                max-width: 900px;
                max-height: 90vh;
                margin: 5vh auto;
                background: white;
                border-radius: 12px;
                overflow: hidden;
                transform: translateY(50px);
                transition: transform 0.3s ease;
            }
            
            .course-modal.active .modal-content {
                transform: translateY(0);
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 2rem;
                border-bottom: 1px solid var(--border-color);
                background: var(--bg-secondary);
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--text-secondary);
                transition: color 0.3s ease;
            }
            
            .modal-close:hover {
                color: var(--primary-color);
            }
            
            .modal-body {
                max-height: calc(90vh - 120px);
                overflow-y: auto;
                padding: 2rem;
            }
            
            .course-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
                padding-top: 2rem;
                border-top: 1px solid var(--border-color);
            }
            
            .progress-text {
                text-align: center;
                margin-bottom: 2rem;
                color: var(--text-secondary);
            }
        </style>
    `;
    
    if (!document.querySelector('#modal-styles')) {
        const styleElement = document.createElement('div');
        styleElement.id = 'modal-styles';
        styleElement.innerHTML = modalStyles;
        document.head.appendChild(styleElement);
    }
    
    // Event listeners for modal
    modal.querySelector('.modal-overlay').addEventListener('click', () => closeModal(modal));
    modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
    
    return modal;
}

function closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

// Syllabus interaction functions
function toggleSyllabusItem(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('i');
    
    content.classList.toggle('active');
    icon.style.transform = content.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
}

function toggleLessonStatus(statusElement) {
    const checkIcon = statusElement.querySelector('i');
    const isCompleted = statusElement.classList.contains('completed');
    
    if (isCompleted) {
        statusElement.classList.remove('completed');
        checkIcon.style.display = 'none';
    } else {
        statusElement.classList.add('completed');
        checkIcon.style.display = 'block';
    }
    
    updateCourseProgress();
}

function updateCourseProgress() {
    const modal = document.querySelector('.course-modal.active');
    if (!modal) return;
    
    const totalLessons = modal.querySelectorAll('.lesson-status').length;
    const completedLessons = modal.querySelectorAll('.lesson-status.completed').length;
    const progress = Math.round((completedLessons / totalLessons) * 100);
    
    const progressFill = modal.querySelector('.progress-fill');
    const progressText = modal.querySelector('.progress-text');
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Progress: ${progress}% Complete (${completedLessons}/${totalLessons} lessons)`;
}

// Course action functions
function startCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    showNotification(`Starting "${course.title}" course! 🚀`, 'success');
    
    // Here you would typically redirect to the course content or learning interface
    console.log(`Starting course: ${course.title}`);
}

function addToWishlist(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    showNotification(`"${course.title}" added to wishlist! ❤️`, 'success');
    
    // Here you would typically save to localStorage or send to backend
    console.log(`Added to wishlist: ${course.title}`);
}

// Filter functionality
function setupEventListeners() {
    // Course filters
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter courses
            filterCourses(filter);
        });
    });
    
    // Navigation
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Close mobile menu
                    if (navMenu) {
                        navMenu.classList.remove('active');
                    }
                }
            }
        });
    });
}

function filterCourses(filter) {
    const filteredCourses = filter === 'all' 
        ? coursesData 
        : coursesData.filter(course => course.category === filter);
    
    renderCourses(filteredCourses);
    
    // Trigger animation for new cards
    setTimeout(() => {
        const cards = document.querySelectorAll('.course-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 50);
}

// Contact form handling
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you soon. 📧', 'success');
    
    // Reset form
    e.target.reset();
    
    console.log('Contact form submitted:', { name, email, message });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    // Update active navigation based on scroll position
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Utility functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add notification styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = `
            <style id="notification-styles">
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 10001;
                    max-width: 400px;
                    padding: 1rem;
                    border-radius: 8px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification-success {
                    background: #10b981;
                    color: white;
                }
                
                .notification-info {
                    background: #3b82f6;
                    color: white;
                }
                
                .notification-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: inherit;
                    font-size: 1.5rem;
                    cursor: pointer;
                    opacity: 0.8;
                }
                
                .notification-close:hover {
                    opacity: 1;
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', notificationStyles);
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    });
}

// Initialize quiz functionality for interactive learning
function createQuiz(questions) {
    return {
        questions,
        currentQuestion: 0,
        score: 0,
        
        render(container) {
            const question = this.questions[this.currentQuestion];
            container.innerHTML = `
                <div class="quiz-container">
                    <div class="quiz-header">
                        <h3>Question ${this.currentQuestion + 1} of ${this.questions.length}</h3>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${(this.currentQuestion / this.questions.length) * 100}%"></div>
                        </div>
                    </div>
                    <div class="quiz-question">
                        <h4>${question.question}</h4>
                    </div>
                    <div class="quiz-options">
                        ${question.options.map((option, index) => `
                            <div class="quiz-option" data-index="${index}">
                                ${option}
                            </div>
                        `).join('')}
                    </div>
                    <div class="quiz-actions">
                        <button class="btn btn-primary" id="submitAnswer" disabled>Submit Answer</button>
                    </div>
                </div>
            `;
            
            this.setupQuizEvents(container);
        },
        
        setupQuizEvents(container) {
            const options = container.querySelectorAll('.quiz-option');
            const submitBtn = container.querySelector('#submitAnswer');
            let selectedOption = null;
            
            options.forEach(option => {
                option.addEventListener('click', () => {
                    options.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                    selectedOption = parseInt(option.dataset.index);
                    submitBtn.disabled = false;
                });
            });
            
            submitBtn.addEventListener('click', () => {
                this.submitAnswer(selectedOption, container);
            });
        },
        
        submitAnswer(selectedIndex, container) {
            const question = this.questions[this.currentQuestion];
            const isCorrect = selectedIndex === question.correct;
            
            if (isCorrect) {
                this.score++;
                showNotification('Correct! 🎉', 'success');
            } else {
                showNotification(`Incorrect. The correct answer was: ${question.options[question.correct]}`, 'info');
            }
            
            this.currentQuestion++;
            
            if (this.currentQuestion < this.questions.length) {
                setTimeout(() => this.render(container), 1500);
            } else {
                this.showResults(container);
            }
        },
        
        showResults(container) {
            const percentage = Math.round((this.score / this.questions.length) * 100);
            container.innerHTML = `
                <div class="quiz-results">
                    <h3>Quiz Complete!</h3>
                    <div class="score-display">
                        <div class="score-circle">
                            <span class="score-percentage">${percentage}%</span>
                        </div>
                        <p>You scored ${this.score} out of ${this.questions.length} questions correctly.</p>
                    </div>
                    <div class="quiz-actions">
                        <button class="btn btn-primary" onclick="location.reload()">Retake Quiz</button>
                        <button class="btn btn-secondary" onclick="this.parentElement.parentElement.parentElement.style.display='none'">Continue Learning</button>
                    </div>
                </div>
            `;
            
            showNotification(`Quiz completed! You scored ${percentage}%`, 'success');
        }
    };
}

// Export functions for global access
window.toggleSyllabusItem = toggleSyllabusItem;
window.toggleLessonStatus = toggleLessonStatus;
window.startCourse = startCourse;
window.addToWishlist = addToWishlist;
window.createQuiz = createQuiz;
