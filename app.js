// Learnova Learning Platform - JavaScript
// Mock data and authentication system (simulating Supabase functionality)

// Application state
let appState = {
    currentUser: null,
    currentPage: 'home',
    courses: [],
    categories: [],
    filteredCourses: [],
    isLoading: false
};

// Mock database - simulating Supabase data
const mockData = {
    courses: [
        {
            id: 1,
            title: "Introduction to Web Development",
            description: "Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites. Perfect for beginners starting their coding journey.",
            image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
            category: "Web Development",
            instructor: "Sarah Johnson",
            enrollment_count: 1247,
            duration: "8 weeks",
            level: "Beginner",
            price: "Free",
            enrolled: false
        },
        {
            id: 2,
            title: "React.js Masterclass",
            description: "Master React.js with hooks, context, and modern patterns. Build real-world applications with best practices and performance optimization.",
            image_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
            category: "Frontend",
            instructor: "Mike Chen",
            enrollment_count: 892,
            duration: "12 weeks",
            level: "Intermediate",
            price: "$49",
            enrolled: false
        },
        {
            id: 3,
            title: "Python for Data Science",
            description: "Comprehensive Python programming for data analysis, visualization, and machine learning using pandas, numpy, and matplotlib.",
            image_url: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400&h=250&fit=crop",
            category: "Data Science",
            instructor: "Dr. Emily Rodriguez",
            enrollment_count: 1056,
            duration: "10 weeks",
            level: "Beginner",
            price: "$39",
            enrolled: false
        },
        {
            id: 4,
            title: "UI/UX Design Fundamentals",
            description: "Learn design principles, user research, wireframing, and prototyping using Figma. Create user-centered designs that convert.",
            image_url: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop",
            category: "Design",
            instructor: "Alex Morgan",
            enrollment_count: 734,
            duration: "6 weeks",
            level: "Beginner",
            price: "$29",
            enrolled: false
        },
        {
            id: 5,
            title: "Node.js Backend Development",
            description: "Build scalable backend applications with Node.js, Express, MongoDB, and authentication. Learn API development and deployment.",
            image_url: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=400&h=250&fit=crop",
            category: "Backend",
            instructor: "David Kim",
            enrollment_count: 623,
            duration: "14 weeks",
            level: "Intermediate",
            price: "$59",
            enrolled: false
        },
        {
            id: 6,
            title: "Mobile App Development with React Native",
            description: "Create cross-platform mobile apps using React Native. Learn navigation, state management, and native device features.",
            image_url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
            category: "Mobile",
            instructor: "Lisa Park",
            enrollment_count: 445,
            duration: "10 weeks",
            level: "Advanced",
            price: "$69",
            enrolled: false
        },
        {
            id: 7,
            title: "Digital Marketing Essentials",
            description: "Master SEO, social media marketing, content strategy, and analytics. Grow your online presence and drive business results.",
            image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
            category: "Marketing",
            instructor: "Rachel Green",
            enrollment_count: 876,
            duration: "8 weeks",
            level: "Beginner",
            price: "$35",
            enrolled: false
        },
        {
            id: 8,
            title: "Machine Learning with TensorFlow",
            description: "Deep dive into machine learning algorithms, neural networks, and AI model development using TensorFlow and Python.",
            image_url: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=250&fit=crop",
            category: "AI/ML",
            instructor: "Dr. James Wilson",
            enrollment_count: 567,
            duration: "16 weeks",
            level: "Advanced",
            price: "$89",
            enrolled: false
        }
    ],
    categories: ["Web Development", "Frontend", "Backend", "Mobile", "Data Science", "AI/ML", "Design", "Marketing"],
    users: [
        {
            id: 1,
            email: "john@example.com",
            full_name: "John Doe",
            avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            password: "password123" // In real app, this would be hashed
        },
        {
            id: 2,
            email: "sarah@example.com",
            full_name: "Sarah Johnson",
            avatar_url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
            password: "password123" // In real app, this would be hashed
        }
    ]
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing Learnova...');
    initializeApp();
});

function initializeApp() {
    try {
        // Load mock data into app state
        appState.courses = [...mockData.courses];
        appState.categories = [...mockData.categories];
        appState.filteredCourses = [...mockData.courses];

        // Check for existing session (simulating Supabase session)
        checkExistingSession();

        // Setup event listeners
        setupEventListeners();
        
        // Initialize UI
        renderFeaturedCourses();
        renderAllCourses();
        setupFilters(); // Fixed function name
        
        console.log('Learnova initialized successfully!');
    } catch (error) {
        console.error('Error initializing Learnova:', error);
    }
}

// Session Management
function checkExistingSession() {
    try {
        // In a real app, this would check Supabase session
        // For now, we'll use sessionStorage to simulate persistence
        const savedUser = sessionStorage.getItem('learnova_user');
        if (savedUser) {
            appState.currentUser = JSON.parse(savedUser);
            updateUIForLoggedInUser();
        }
    } catch (error) {
        console.error('Error checking session:', error);
    }
}

function updateUIForLoggedInUser() {
    try {
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        const userAvatar = document.getElementById('user-avatar');

        if (appState.currentUser && authButtons && userMenu) {
            authButtons.classList.add('hidden');
            userMenu.classList.remove('hidden');
            if (userName) userName.textContent = appState.currentUser.full_name;
            if (userAvatar) userAvatar.src = appState.currentUser.avatar_url;
        } else if (authButtons && userMenu) {
            authButtons.classList.remove('hidden');
            userMenu.classList.add('hidden');
        }
    } catch (error) {
        console.error('Error updating UI for logged in user:', error);
    }
}

// Event Listeners Setup
function setupEventListeners() {
    try {
        // Navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavigation);
        });

        // Mobile navigation toggle
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', (e) => {
                e.preventDefault();
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });

        // Auth buttons
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const logoutBtn = document.getElementById('logout-btn');

        if (loginBtn) loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showAuthModal('login');
        });
        if (registerBtn) registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showAuthModal('register');
        });
        if (logoutBtn) logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });

        // Hero section buttons
        const exploreCourses = document.getElementById('explore-courses-btn');
        const learnMore = document.getElementById('learn-more-btn');
        const viewAllCourses = document.getElementById('view-all-courses-btn');
        const getStarted = document.getElementById('get-started-btn');

        if (exploreCourses) exploreCourses.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('courses');
        });
        if (learnMore) learnMore.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('about');
        });
        if (viewAllCourses) viewAllCourses.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('courses');
        });
        if (getStarted) getStarted.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('courses');
        });

        // Modal controls
        setupModalListeners();

        // Auth form listeners
        setupAuthFormListeners();

        // Course filters
        setupCourseFilters();

        console.log('Event listeners setup complete');
    } catch (error) {
        console.error('Error setting up event listeners:', error);
    }
}

function setupModalListeners() {
    try {
        // Auth modal
        const authModal = document.getElementById('auth-modal');
        const modalClose = document.getElementById('modal-close');
        const modalOverlay = document.getElementById('modal-overlay');

        if (modalClose) modalClose.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('auth-modal');
        });
        if (modalOverlay) modalOverlay.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('auth-modal');
        });

        // Course modal
        const courseModal = document.getElementById('course-modal');
        const courseModalClose = document.getElementById('course-modal-close');
        const courseModalOverlay = document.getElementById('course-modal-overlay');

        if (courseModalClose) courseModalClose.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('course-modal');
        });
        if (courseModalOverlay) courseModalOverlay.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('course-modal');
        });

        // ESC key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideModal('auth-modal');
                hideModal('course-modal');
            }
        });
    } catch (error) {
        console.error('Error setting up modal listeners:', error);
    }
}

function setupAuthFormListeners() {
    try {
        // Switch between login and register
        const showRegister = document.getElementById('show-register');
        const showLogin = document.getElementById('show-login');

        if (showRegister) showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Prevent form submission
            switchAuthForm('register');
        });

        if (showLogin) showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Prevent form submission
            switchAuthForm('login');
        });

        // Form submissions
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (loginForm) loginForm.addEventListener('submit', handleLogin);
        if (registerForm) registerForm.addEventListener('submit', handleRegister);

        // Real-time validation
        setupFormValidation();
    } catch (error) {
        console.error('Error setting up auth form listeners:', error);
    }
}

function setupFormValidation() {
    try {
        // Login form validation
        const loginEmail = document.getElementById('login-email');
        const loginPassword = document.getElementById('login-password');

        if (loginEmail) loginEmail.addEventListener('blur', () => validateEmail(loginEmail, 'login-email-error'));
        if (loginPassword) loginPassword.addEventListener('blur', () => validatePassword(loginPassword, 'login-password-error', false));

        // Register form validation
        const registerName = document.getElementById('register-name');
        const registerEmail = document.getElementById('register-email');
        const registerPassword = document.getElementById('register-password');
        const confirmPassword = document.getElementById('register-confirm-password');

        if (registerName) registerName.addEventListener('blur', () => validateName(registerName, 'register-name-error'));
        if (registerEmail) registerEmail.addEventListener('blur', () => validateEmail(registerEmail, 'register-email-error'));
        if (registerPassword) {
            registerPassword.addEventListener('input', () => {
                validatePassword(registerPassword, 'register-password-error', true);
                if (confirmPassword) validateConfirmPassword(confirmPassword, 'register-confirm-password-error');
            });
        }
        if (confirmPassword) confirmPassword.addEventListener('blur', () => validateConfirmPassword(confirmPassword, 'register-confirm-password-error'));
    } catch (error) {
        console.error('Error setting up form validation:', error);
    }
}

function setupCourseFilters() {
    try {
        const searchInput = document.getElementById('course-search');
        const categoryFilter = document.getElementById('category-filter');
        const levelFilter = document.getElementById('level-filter');

        let searchTimeout;

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    filterCourses();
                }, 300); // Debounced search
            });
        }

        if (categoryFilter) categoryFilter.addEventListener('change', filterCourses);
        if (levelFilter) levelFilter.addEventListener('change', filterCourses);
    } catch (error) {
        console.error('Error setting up course filters:', error);
    }
}

// Navigation Functions
function handleNavigation(e) {
    try {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        if (page) {
            navigateToPage(page);
        }
    } catch (error) {
        console.error('Error handling navigation:', error);
    }
}

function navigateToPage(page) {
    try {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });

        // Show/hide pages
        document.querySelectorAll('.page').forEach(pageEl => {
            pageEl.classList.remove('active');
        });

        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            appState.currentPage = page;
        }

        // Close mobile menu if open
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error navigating to page:', error);
    }
}

// Authentication Functions
function showAuthModal(type) {
    try {
        const modal = document.getElementById('auth-modal');
        const modalTitle = document.getElementById('modal-title');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (!modal || !modalTitle || !loginForm || !registerForm) return;

        // Clear any previous errors
        clearFormErrors();

        if (type === 'login') {
            modalTitle.textContent = 'Login to Learnova';
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            modalTitle.textContent = 'Join Learnova';
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        }

        modal.classList.remove('hidden');
        
        // Focus first input
        setTimeout(() => {
            const firstInput = type === 'login' ? 
                document.getElementById('login-email') : 
                document.getElementById('register-name');
            if (firstInput) firstInput.focus();
        }, 100);
    } catch (error) {
        console.error('Error showing auth modal:', error);
    }
}

function hideModal(modalId) {
    try {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            clearFormErrors();
        }
    } catch (error) {
        console.error('Error hiding modal:', error);
    }
}

function switchAuthForm(type) {
    try {
        const modalTitle = document.getElementById('modal-title');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (!modalTitle || !loginForm || !registerForm) return;

        // Clear any previous errors first
        clearFormErrors();

        if (type === 'register') {
            modalTitle.textContent = 'Join Learnova';
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
            setTimeout(() => {
                const nameInput = document.getElementById('register-name');
                if (nameInput) nameInput.focus();
            }, 50);
        } else {
            modalTitle.textContent = 'Login to Learnova';
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            setTimeout(() => {
                const emailInput = document.getElementById('login-email');
                if (emailInput) emailInput.focus();
            }, 50);
        }
    } catch (error) {
        console.error('Error switching auth form:', error);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    try {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const submitBtn = document.getElementById('login-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        // Validate form
        if (!validateLoginForm()) return;

        // Show loading state
        setButtonLoading(submitBtn, btnText, btnLoader, true);

        // Simulate API call delay
        setTimeout(() => {
            // Find user in mock data
            const user = mockData.users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Successful login
                appState.currentUser = {
                    id: user.id,
                    email: user.email,
                    full_name: user.full_name,
                    avatar_url: user.avatar_url
                };

                // Save to session storage
                sessionStorage.setItem('learnova_user', JSON.stringify(appState.currentUser));
                
                // Update UI
                updateUIForLoggedInUser();
                hideModal('auth-modal');
                showToast('Welcome back, ' + user.full_name + '!', 'success');
                
                // Navigate to courses page
                navigateToPage('courses');
            } else {
                // Login failed
                showFormError('login-error', 'Invalid email or password. Try john@example.com with password123');
            }

            setButtonLoading(submitBtn, btnText, btnLoader, false);
        }, 1500);
    } catch (error) {
        console.error('Error handling login:', error);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    try {
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const submitBtn = document.getElementById('register-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        // Validate form
        if (!validateRegisterForm()) return;

        // Show loading state
        setButtonLoading(submitBtn, btnText, btnLoader, true);

        // Simulate API call delay
        setTimeout(() => {
            // Check if user already exists
            const existingUser = mockData.users.find(u => u.email === email);
            
            if (existingUser) {
                showFormError('register-error', 'An account with this email already exists.');
                setButtonLoading(submitBtn, btnText, btnLoader, false);
                return;
            }

            // Create new user
            const newUser = {
                id: Date.now(),
                email: email,
                full_name: name,
                avatar_url: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face`,
                password: password
            };

            // Add to mock data
            mockData.users.push(newUser);

            // Set as current user
            appState.currentUser = {
                id: newUser.id,
                email: newUser.email,
                full_name: newUser.full_name,
                avatar_url: newUser.avatar_url
            };

            // Save to session storage
            sessionStorage.setItem('learnova_user', JSON.stringify(appState.currentUser));
            
            // Update UI
            updateUIForLoggedInUser();
            hideModal('auth-modal');
            showToast('Account created successfully! Welcome to Learnova, ' + name + '!', 'success');
            
            // Navigate to courses page
            navigateToPage('courses');

            setButtonLoading(submitBtn, btnText, btnLoader, false);
        }, 1500);
    } catch (error) {
        console.error('Error handling register:', error);
    }
}

function logout() {
    try {
        appState.currentUser = null;
        sessionStorage.removeItem('learnova_user');
        updateUIForLoggedInUser();
        showToast('You have been logged out successfully.', 'info');
        navigateToPage('home');
    } catch (error) {
        console.error('Error logging out:', error);
    }
}

// Form Validation Functions
function validateLoginForm() {
    try {
        const email = document.getElementById('login-email');
        const password = document.getElementById('login-password');
        
        if (!email || !password) return false;

        let isValid = true;

        if (!validateEmail(email, 'login-email-error')) isValid = false;
        if (!validatePassword(password, 'login-password-error', false)) isValid = false;

        return isValid;
    } catch (error) {
        console.error('Error validating login form:', error);
        return false;
    }
}

function validateRegisterForm() {
    try {
        const name = document.getElementById('register-name');
        const email = document.getElementById('register-email');
        const password = document.getElementById('register-password');
        const confirmPassword = document.getElementById('register-confirm-password');
        
        if (!name || !email || !password || !confirmPassword) return false;

        let isValid = true;

        if (!validateName(name, 'register-name-error')) isValid = false;
        if (!validateEmail(email, 'register-email-error')) isValid = false;
        if (!validatePassword(password, 'register-password-error', true)) isValid = false;
        if (!validateConfirmPassword(confirmPassword, 'register-confirm-password-error')) isValid = false;

        return isValid;
    } catch (error) {
        console.error('Error validating register form:', error);
        return false;
    }
}

function validateName(input, errorId) {
    try {
        const name = input.value.trim();
        const errorElement = document.getElementById(errorId);

        if (!errorElement) return true;

        if (!name) {
            showFieldError(errorElement, 'Full name is required');
            return false;
        }

        if (name.length < 2) {
            showFieldError(errorElement, 'Name must be at least 2 characters');
            return false;
        }

        hideFieldError(errorElement);
        return true;
    } catch (error) {
        console.error('Error validating name:', error);
        return false;
    }
}

function validateEmail(input, errorId) {
    try {
        const email = input.value.trim();
        const errorElement = document.getElementById(errorId);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!errorElement) return true;

        if (!email) {
            showFieldError(errorElement, 'Email is required');
            return false;
        }

        if (!emailRegex.test(email)) {
            showFieldError(errorElement, 'Please enter a valid email address');
            return false;
        }

        hideFieldError(errorElement);
        return true;
    } catch (error) {
        console.error('Error validating email:', error);
        return false;
    }
}

function validatePassword(input, errorId, showStrength) {
    try {
        const password = input.value;
        const errorElement = document.getElementById(errorId);

        if (!errorElement) return true;

        if (!password) {
            showFieldError(errorElement, 'Password is required');
            if (showStrength) hidePasswordStrength();
            return false;
        }

        if (password.length < 8) {
            showFieldError(errorElement, 'Password must be at least 8 characters');
            if (showStrength) showPasswordStrength(password);
            return false;
        }

        // Check password strength
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        
        if (showStrength) {
            if (!hasUpper || !hasLower || !hasNumber) {
                showFieldError(errorElement, 'Password should contain uppercase, lowercase, and number');
                showPasswordStrength(password);
                return false;
            }
            showPasswordStrength(password);
        }

        hideFieldError(errorElement);
        return true;
    } catch (error) {
        console.error('Error validating password:', error);
        return false;
    }
}

function validateConfirmPassword(input, errorId) {
    try {
        const confirmPassword = input.value;
        const passwordInput = document.getElementById('register-password');
        const password = passwordInput ? passwordInput.value : '';
        const errorElement = document.getElementById(errorId);

        if (!errorElement) return true;

        if (!confirmPassword) {
            showFieldError(errorElement, 'Please confirm your password');
            return false;
        }

        if (confirmPassword !== password) {
            showFieldError(errorElement, 'Passwords do not match');
            return false;
        }

        hideFieldError(errorElement);
        return true;
    } catch (error) {
        console.error('Error validating confirm password:', error);
        return false;
    }
}

function showPasswordStrength(password) {
    try {
        const strengthContainer = document.getElementById('password-strength');
        if (!strengthContainer) return;

        let strength = 0;
        let strengthText = '';
        let strengthClass = '';

        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        if (strength < 3) {
            strengthText = 'Weak';
            strengthClass = 'strength-weak';
        } else if (strength < 5) {
            strengthText = 'Medium';
            strengthClass = 'strength-medium';
        } else {
            strengthText = 'Strong';
            strengthClass = 'strength-strong';
        }

        strengthContainer.innerHTML = `
            <div style="font-size: 12px; color: var(--color-text-secondary);">
                Password Strength: <span style="font-weight: 500;">${strengthText}</span>
            </div>
            <div class="strength-bar ${strengthClass}"></div>
        `;
    } catch (error) {
        console.error('Error showing password strength:', error);
    }
}

function hidePasswordStrength() {
    try {
        const strengthContainer = document.getElementById('password-strength');
        if (strengthContainer) {
            strengthContainer.innerHTML = '';
        }
    } catch (error) {
        console.error('Error hiding password strength:', error);
    }
}

function showFieldError(errorElement, message) {
    try {
        if (errorElement) {
            errorElement.textContent = message;
            const formControl = errorElement.parentElement.querySelector('.form-control');
            if (formControl) {
                formControl.style.borderColor = 'var(--color-error)';
            }
        }
    } catch (error) {
        console.error('Error showing field error:', error);
    }
}

function hideFieldError(errorElement) {
    try {
        if (errorElement) {
            errorElement.textContent = '';
            const formControl = errorElement.parentElement.querySelector('.form-control');
            if (formControl) {
                formControl.style.borderColor = 'var(--color-border)';
            }
        }
    } catch (error) {
        console.error('Error hiding field error:', error);
    }
}

function showFormError(errorId, message) {
    try {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    } catch (error) {
        console.error('Error showing form error:', error);
    }
}

function clearFormErrors() {
    try {
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });
        document.querySelectorAll('.form-control').forEach(input => {
            input.style.borderColor = 'var(--color-border)';
        });
        hidePasswordStrength();
    } catch (error) {
        console.error('Error clearing form errors:', error);
    }
}

function setButtonLoading(button, textElement, loaderElement, loading) {
    try {
        if (!button) return;

        if (loading) {
            button.disabled = true;
            if (textElement) textElement.classList.add('hidden');
            if (loaderElement) loaderElement.classList.remove('hidden');
        } else {
            button.disabled = false;
            if (textElement) textElement.classList.remove('hidden');
            if (loaderElement) loaderElement.classList.add('hidden');
        }
    } catch (error) {
        console.error('Error setting button loading state:', error);
    }
}

// Course Functions
function renderFeaturedCourses() {
    try {
        const container = document.getElementById('featured-courses-grid');
        if (!container) return;

        const featuredCourses = appState.courses.slice(0, 3); // Show first 3 courses
        
        container.innerHTML = featuredCourses.map(course => createCourseCard(course)).join('');
        
        // Add click listeners to featured course cards
        container.querySelectorAll('.course-card').forEach((card, index) => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                showCourseDetail(featuredCourses[index]);
            });
            card.style.cursor = 'pointer';
        });
    } catch (error) {
        console.error('Error rendering featured courses:', error);
    }
}

function renderAllCourses() {
    try {
        const container = document.getElementById('courses-grid');
        const loadingContainer = document.getElementById('courses-loading');
        
        if (!container || !loadingContainer) return;
        
        // Show loading state
        container.style.display = 'none';
        loadingContainer.classList.remove('hidden');
        
        setTimeout(() => {
            container.innerHTML = appState.filteredCourses.map(course => createCourseCard(course)).join('');
            
            // Add click listeners
            container.querySelectorAll('.course-card').forEach((card, index) => {
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    showCourseDetail(appState.filteredCourses[index]);
                });
                card.style.cursor = 'pointer';
                card.setAttribute('tabindex', '0'); // Make focusable for accessibility
            });
            
            // Hide loading and show courses
            loadingContainer.classList.add('hidden');
            container.style.display = 'grid';
        }, 800);
    } catch (error) {
        console.error('Error rendering all courses:', error);
    }
}

function createCourseCard(course) {
    try {
        const isEnrolled = course.enrolled || false;
        
        return `
            <div class="course-card" data-course-id="${course.id}">
                <img src="${course.image_url}" alt="${course.title}" class="course-image" loading="lazy">
                <div class="course-content">
                    <div class="course-category">${course.category}</div>
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <div>
                            <div class="course-instructor">by ${course.instructor}</div>
                            <div class="course-enrollment">
                                <span class="enrollment-count">${course.enrollment_count.toLocaleString()} students</span>
                                <span class="course-level ${course.level.toLowerCase()}">${course.level}</span>
                            </div>
                        </div>
                        <div class="course-price">${course.price}</div>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Error creating course card:', error);
        return '';
    }
}

// Fixed setupFilters function to populate both dropdowns
function setupFilters() {
    try {
        // Setup category filter
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            // Clear existing options except the first one
            categoryFilter.innerHTML = '<option value="">All Categories</option>';
            
            // Add category options
            appState.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categoryFilter.appendChild(option);
            });
        }

        // Setup level filter
        const levelFilter = document.getElementById('level-filter');
        if (levelFilter) {
            // Clear existing options except the first one  
            levelFilter.innerHTML = '<option value="">All Levels</option>';
            
            // Add level options
            const levels = ['Beginner', 'Intermediate', 'Advanced'];
            levels.forEach(level => {
                const option = document.createElement('option');
                option.value = level;
                option.textContent = level;
                levelFilter.appendChild(option);
            });
        }

        console.log('Filters setup complete');
    } catch (error) {
        console.error('Error setting up filters:', error);
    }
}

function filterCourses() {
    try {
        const searchInput = document.getElementById('course-search');
        const categoryFilter = document.getElementById('category-filter');
        const levelFilter = document.getElementById('level-filter');

        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const selectedCategory = categoryFilter ? categoryFilter.value : '';
        const selectedLevel = levelFilter ? levelFilter.value : '';
        
        appState.filteredCourses = appState.courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                                course.description.toLowerCase().includes(searchTerm) ||
                                course.instructor.toLowerCase().includes(searchTerm);
            
            const matchesCategory = !selectedCategory || course.category === selectedCategory;
            const matchesLevel = !selectedLevel || course.level === selectedLevel;
            
            return matchesSearch && matchesCategory && matchesLevel;
        });
        
        renderFilteredCourses();
    } catch (error) {
        console.error('Error filtering courses:', error);
    }
}

function renderFilteredCourses() {
    try {
        const container = document.getElementById('courses-grid');
        if (!container) return;
        
        if (appState.filteredCourses.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--color-text-secondary);">
                    <h3>No courses found</h3>
                    <p>Try adjusting your search filters to find more courses.</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = appState.filteredCourses.map(course => createCourseCard(course)).join('');
        
        // Re-add click listeners
        container.querySelectorAll('.course-card').forEach((card, index) => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                showCourseDetail(appState.filteredCourses[index]);
            });
            card.style.cursor = 'pointer';
            card.setAttribute('tabindex', '0');
        });
    } catch (error) {
        console.error('Error rendering filtered courses:', error);
    }
}

function showCourseDetail(course) {
    try {
        const modal = document.getElementById('course-modal');
        const modalTitle = document.getElementById('course-modal-title');
        const courseDetail = document.getElementById('course-detail');
        
        if (!modal || !modalTitle || !courseDetail) return;
        
        modalTitle.textContent = course.title;
        
        const isLoggedIn = appState.currentUser !== null;
        const isEnrolled = course.enrolled || false;
        
        courseDetail.innerHTML = `
            <div class="course-detail-content">
                <img src="${course.image_url}" alt="${course.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
                
                <div class="course-detail-meta" style="display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap;">
                    <span class="course-category">${course.category}</span>
                    <span class="course-level ${course.level.toLowerCase()}">${course.level}</span>
                    <span style="font-size: 14px; color: var(--color-text-secondary);">${course.duration}</span>
                </div>
                
                <p style="color: var(--color-text-secondary); margin-bottom: 20px;">${course.description}</p>
                
                <div class="course-instructor-info" style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px; padding: 16px; background: var(--color-bg-1); border-radius: 8px;">
                    <div>
                        <div style="font-weight: 500; color: var(--color-text);">Instructor: ${course.instructor}</div>
                        <div style="font-size: 14px; color: var(--color-text-secondary);">${course.enrollment_count.toLocaleString()} students enrolled</div>
                    </div>
                </div>
                
                <div class="placeholder-content">
                    <h4 style="margin: 0 0 8px 0; color: var(--color-primary);">Course Content</h4>
                    <p style="margin: 0 0 12px 0; color: var(--color-text-secondary);">📄 Add PDF here - Course materials and notes will be available</p>
                    <p style="margin: 0; color: var(--color-text-secondary);">🎥 Add YouTube link here - Video lectures and tutorials</p>
                </div>
                
                <div class="course-actions" style="display: flex; gap: 12px; margin-top: 24px; justify-content: space-between; align-items: center;">
                    <div class="course-price-display" style="font-size: 24px; font-weight: bold; color: var(--color-primary);">
                        ${course.price}
                    </div>
                    <div style="display: flex; gap: 12px;">
                        ${isLoggedIn ? 
                            (isEnrolled ? 
                                '<button class="btn btn--primary" disabled>Already Enrolled</button>' :
                                `<button class="btn btn--primary" onclick="enrollInCourse(${course.id})">Enroll Now</button>`
                            ) : 
                            '<button class="btn btn--primary" onclick="showAuthModal(\'login\')">Login to Enroll</button>'
                        }
                        <button class="btn btn--outline" onclick="hideModal(\'course-modal\')">Close</button>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
    } catch (error) {
        console.error('Error showing course detail:', error);
    }
}

function enrollInCourse(courseId) {
    try {
        if (!appState.currentUser) {
            showAuthModal('login');
            return;
        }
        
        // Find and update the course
        const course = appState.courses.find(c => c.id === courseId);
        if (course) {
            course.enrolled = true;
            course.enrollment_count += 1;
            
            // Update filtered courses as well
            const filteredCourse = appState.filteredCourses.find(c => c.id === courseId);
            if (filteredCourse) {
                filteredCourse.enrolled = true;
                filteredCourse.enrollment_count = course.enrollment_count;
            }
            
            showToast(`Successfully enrolled in "${course.title}"!`, 'success');
            hideModal('course-modal');
            
            // Re-render courses to show updated enrollment status
            if (appState.currentPage === 'courses') {
                renderFilteredCourses();
            }
            renderFeaturedCourses(); // Update featured courses too
        }
    } catch (error) {
        console.error('Error enrolling in course:', error);
    }
}

// Toast Notification System
function showToast(message, type = 'info') {
    try {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div style="flex: 1;">${message}</div>
            <button onclick="this.parentElement.remove()" style="background: none; border: none; color: var(--color-text-secondary); cursor: pointer; padding: 0; margin-left: 12px;">&times;</button>
        `;
        
        container.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 5000);
    } catch (error) {
        console.error('Error showing toast:', error);
    }
}

// Global functions for inline event handlers
window.enrollInCourse = enrollInCourse;
window.showAuthModal = showAuthModal;
window.hideModal = hideModal;