// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

// ===== GOOGLE ANALYTICS INTEGRATION =====
function initializeGoogleAnalytics() {
    // Add Google Analytics script
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
    document.head.appendChild(gtagScript);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID', {
        page_title: 'SN.SP Limited - Travel Agency',
        page_location: window.location.href
    });

    // Store gtag globally
    window.gtag = gtag;
}

// Track events
function trackEvent(action, category, label, value) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value
        });
    }
}

// Initialize form validation for all forms
function initializeFormValidation() {
    // Form validation initialization - flight booking removed
}



// ===== LAZY LOADING IMPLEMENTATION =====
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('lazy-loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===== ENHANCED FORM VALIDATION =====
class FormValidator {
    constructor(formElement) {
        this.form = formElement;
        this.rules = {};
        this.errors = {};
    }

    addRule(fieldName, validator, errorMessage) {
        if (!this.rules[fieldName]) {
            this.rules[fieldName] = [];
        }
        this.rules[fieldName].push({ validator, errorMessage });
        return this;
    }

    validate() {
        this.errors = {};
        let isValid = true;

        Object.keys(this.rules).forEach(fieldName => {
            const field = this.form.querySelector(`[name="${fieldName}"]`);
            const fieldErrors = [];

            this.rules[fieldName].forEach(rule => {
                if (!rule.validator(field ? field.value : '')) {
                    fieldErrors.push(rule.errorMessage);
                    isValid = false;
                }
            });

            if (fieldErrors.length > 0) {
                this.errors[fieldName] = fieldErrors;
                this.showFieldError(field, fieldErrors[0]);
            } else {
                this.clearFieldError(field);
            }
        });

        return isValid;
    }

    showFieldError(field, message) {
        if (!field) return;

        this.clearFieldError(field);

        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 4px;
            display: block;
        `;

        field.style.borderColor = '#ef4444';
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        if (!field) return;

        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    clearAllErrors() {
        Object.keys(this.rules).forEach(fieldName => {
            const field = this.form.querySelector(`[name="${fieldName}"]`);
            this.clearFieldError(field);
        });
    }
}

// Validation rules
const validationRules = {
    required: (value) => value.trim() !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    phone: (value) => /^[\+]?[0-9\s\-\(\)]{10,}$/.test(value),
    minLength: (min) => (value) => value.length >= min,
    futureDate: (value) => {
        const date = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
    },
    afterDate: (compareFieldName) => (value, form) => {
        const compareField = form.querySelector(`[name="${compareFieldName}"]`);
        if (!compareField || !compareField.value) return true;
        return new Date(value) > new Date(compareField.value);
    }
};

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const navHeight = navbar.offsetHeight;
        const elementPosition = element.offsetTop - navHeight;

        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Testimonials Slider
let currentSlide = 1;
const totalSlides = 3;

function showSlide(n) {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.testimonial-dots .dot');

    if (n > totalSlides) currentSlide = 1;
    if (n < 1) currentSlide = totalSlides;

    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    if (testimonials[currentSlide - 1]) {
        testimonials[currentSlide - 1].classList.add('active');
    }

    if (dots[currentSlide - 1]) {
        dots[currentSlide - 1].classList.add('active');
    }
}

function goToSlide(n) {
    showSlide(currentSlide = n);
}

function nextSlide() {
    showSlide(currentSlide += 1);
}

// Auto-advance testimonials
setInterval(nextSlide, 5000);

// Form Validation and Submission
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return re.test(phone);
}







// Highlight invalid form fields
function highlightInvalidFields(fields) {
    // Clear previous highlights
    resetFormStyling();

    // Highlight invalid fields
    fields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.style.borderColor = '#ef4444';
            field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';

            // Add shake animation
            field.style.animation = 'shake 0.6s ease-in-out';
            setTimeout(() => {
                if (field.style.animation === 'shake 0.6s ease-in-out') {
                    field.style.animation = '';
                }
            }, 600);
        }
    });
}

// Reset form styling
function resetFormStyling() {
    const formFields = document.querySelectorAll('#flightBookingForm input, #flightBookingForm select, #flightBookingForm textarea');
    formFields.forEach(field => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
        field.style.animation = '';
    });
}



// Format date for display
function formatDate(dateString) {
    if (!dateString) return 'Not specified';
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const contactFormData = new FormData(this);
        const contactFormObject = {};
        contactFormData.forEach((value, key) => {
            contactFormObject[key] = value;
        });

        // Validate required fields
        const requiredFields = ['contactName', 'contactEmail', 'contactPhone', 'contactService', 'contactMessage'];
        const missingFields = requiredFields.filter(field => !contactFormObject[field]);

        if (missingFields.length > 0) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Store contact form data
        const contactSubmissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        contactSubmissions.push({
            ...contactFormObject,
            timestamp: new Date().toISOString(),
            id: Date.now().toString()
        });
        localStorage.setItem('contactSubmissions', JSON.stringify(contactSubmissions));

        // Show thank you message
        showNotification('Thank you for contacting us! We have received your message and will get back to you shortly with a response to your inquiry.', 'success');

        // Reset form
        this.reset();

        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// Tour booking buttons
document.querySelectorAll('.btn-book').forEach(button => {
    button.addEventListener('click', function() {
        const tourCard = this.closest('.tour-card');
        const tourName = tourCard.querySelector('.tour-header h3').textContent;

        showNotification(`Booking request for ${tourName} tour initiated! Please fill out the contact form below.`, 'success');
        scrollToSection('contact');

        // Pre-select holiday packages in contact form
        const serviceSelect = document.getElementById('contactService');
        if (serviceSelect) {
            serviceSelect.value = 'holiday';
        }

        // Pre-fill message with tour information
        const messageTextarea = document.getElementById('contactMessage');
        if (messageTextarea) {
            messageTextarea.value = `I'm interested in booking the ${tourName} tour. Please provide more information about availability and booking process.`;
        }
    });
});

// Thank You Popup
function showThankYouPopup() {
    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    // Create popup content
    const popup = document.createElement('div');
    popup.className = 'thank-you-popup';
    popup.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 40px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;

    popup.innerHTML = `
        <div class="popup-icon" style="font-size: 60px; color: #10b981; margin-bottom: 20px;">
            ✈️
        </div>
        <h2 style="color: #1e40af; margin-bottom: 15px; font-size: 28px;">Thank You!</h2>
        <p style="color: #374151; font-size: 18px; line-height: 1.6; margin-bottom: 25px;">
            Your flight search request has been received! We will review your requirements and contact you shortly with the best flight options and pricing.
        </p>
        <div style="background: #f0f9ff; padding: 20px; border-radius: 10px; margin-bottom: 25px;">
            <p style="color: #1e40af; font-weight: 600; margin: 0;">
                📋 Request submitted successfully
            </p>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0 0 0;">
                Our travel experts will contact you within 24 hours
            </p>
        </div>
        <button class="popup-close-btn" style="
            background: linear-gradient(135deg, #1e40af, #3b82f6);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s ease;
        ">
            Close
        </button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Animate in
    setTimeout(() => {
        overlay.style.opacity = '1';
        popup.style.transform = 'scale(1)';
    }, 100);

    // Close button functionality
    const closeBtn = popup.querySelector('.popup-close-btn');
    closeBtn.addEventListener('click', closePopup);
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'translateY(-2px)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'translateY(0)';
    });

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closePopup();
        }
    });

    // Close on escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closePopup();
        }
    };
    document.addEventListener('keydown', handleEscape);

    function closePopup() {
        overlay.style.opacity = '0';
        popup.style.transform = 'scale(0.8)';
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
            document.removeEventListener('keydown', handleEscape);
        }, 300);
    }

    // Auto-close after 10 seconds
    setTimeout(closePopup, 10000);
}

// Flight Request Popup
function showFlightRequestPopup(searchData) {
    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    // Create popup content
    const popup = document.createElement('div');
    popup.className = 'thank-you-popup';
    popup.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 40px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;

    popup.innerHTML = `
        <div class="popup-icon" style="font-size: 60px; color: #10b981; margin-bottom: 20px;">
            ✅
        </div>
        <h2 style="color: #1e40af; margin-bottom: 15px; font-size: 28px;">Flight Request Sent!</h2>
        <p style="color: #374151; font-size: 18px; line-height: 1.6; margin-bottom: 25px;">
            Thank you for submitting your flight search. Your request details have been sent to our travel experts. They will contact you shortly with personalized flight options and pricing.
        </p>
        <div style="background: #f0f9ff; padding: 20px; border-radius: 10px; margin-bottom: 25px; text-align: left;">
            <h4 style="color: #1e40af; margin-top: 0; margin-bottom: 10px;">Your Request Summary:</h4>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;"><strong>From:</strong> ${searchData.departure}</p>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;"><strong>To:</strong> ${searchData.destination}</p>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;"><strong>Depart:</strong> ${searchData.departureDate}</p>
            ${searchData.returnDate ? `<p style="color: #6b7280; font-size: 14px; margin: 5px 0;"><strong>Return:</strong> ${searchData.returnDate}</p>` : ''}
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;"><strong>Passengers:</strong> ${searchData.adults} Adults, ${searchData.children} Children, ${searchData.infants} Infants</p>
        </div>
        <button class="popup-close-btn" style="
            background: linear-gradient(135deg, #1e40af, #3b82f6);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s ease;
        ">
            Close
        </button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Animate in
    setTimeout(() => {
        overlay.style.opacity = '1';
        popup.style.transform = 'scale(1)';
    }, 100);

    // Close button functionality
    const closeBtn = popup.querySelector('.popup-close-btn');
    closeBtn.addEventListener('click', closePopup);
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'translateY(-2px)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'translateY(0)';
    });

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closePopup();
        }
    });

    // Close on escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closePopup();
        }
    };
    document.addEventListener('keydown', handleEscape);

    function closePopup() {
        overlay.style.opacity = '0';
        popup.style.transform = 'scale(0.8)';
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
            document.removeEventListener('keydown', handleEscape);
        }, 300);
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            break;
        case 'warning':
            notification.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
    }

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Close button functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}



// Initialize animations on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.tour-card, .service-card, .feature-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Load sample data for demonstration
function loadSampleData() {
    // Add sample tours if none exist
    const existingTours = getFromStorage(AdminStorage.tours);
    if (existingTours.length === 0) {
        const sampleTours = [
            {
                id: 'tour_001',
                title: 'Sample Canada Winter Tour',
                subtitle: 'Winter Wonderland Experience',
                destination: 'Canada',
                duration: '14 Days / 13 Nights',
                startDate: '2025-12-15',
                endDate: '2025-12-28',
                description: 'Experience the magic of Canada in winter with visits to major cities and breathtaking landscapes.',
                image: 'attached_assets/stock_images/canada_winter_destin_8e90835e.jpg',
                singlePrice: 850000,
                sharingPrice: 750000,
                includes: ['International Flights', 'Visa Processing', 'Hotels', 'Meals', 'Local Transportation'],
                badge: 'winter',
                createdAt: new Date().toISOString()
            }
        ];
        saveToStorage(AdminStorage.tours, sampleTours);
    }

    // Add sample testimonials if none exist
    const existingTestimonials = getFromStorage(AdminStorage.testimonials);
    if (existingTestimonials.length === 0) {
        const sampleTestimonials = [
            {
                id: 'test_001',
                clientName: 'Sarah Johnson',
                clientTitle: 'Business Executive',
                clientService: 'Tour Package',
                testimonialText: 'SN.SP Limited provided exceptional service for our family vacation. Everything was perfectly organized and the experience exceeded our expectations!',
                clientPhoto: 'attached_assets/IMG-20250916-WA0022_1758385943607.jpg',
                rating: 5,
                createdAt: new Date().toISOString()
            }
        ];
        saveToStorage(AdminStorage.testimonials, sampleTestimonials);
    }
}

// Airport Data Storage
let airportsData = [];

// Load airports CSV data
async function loadAirportsData() {
    try {
        const response = await fetch('attached_assets/airports_1758395251958_1758670355916.csv');
        const csvText = await response.text();
        airportsData = parseCSV(csvText);
        console.log(`Loaded ${airportsData.length} airports`);
    } catch (error) {
        console.error('Error loading airports data:', error);
        // Fallback with some major airports
        airportsData = [
            { IATA: 'ABV', name: 'Nnamdi Azikiwe International Airport', city: 'Abuja', country: 'Nigeria' },
            { IATA: 'LOS', name: 'Murtala Muhammed International Airport', city: 'Lagos', country: 'Nigeria' },
            { IATA: 'LHR', name: 'Heathrow Airport', city: 'London', country: 'United Kingdom' },
            { IATA: 'JFK', name: 'John F Kennedy International Airport', city: 'New York', country: 'United States of America' },
            { IATA: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'United Arab Emirates' }
        ];
    }
}

// Parse CSV data
function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(h => h.replace(/"/g, ''));
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
            const values = parseCSVLine(lines[i]);
            if (values.length >= 4 && values[0] && values[2] && values[3] && values[4]) {
                data.push({
                    IATA: values[0],
                    ICAO: values[1],
                    name: values[2],
                    country: values[3],
                    city: values[4]
                });
            }
        }
    }

    return data;
}

// Parse CSV line handling quoted values
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    result.push(current.trim());
    return result;
}

// Search airports function
function searchAirports(query) {
    if (!query || query.length < 2) return [];

    const searchTerm = query.toLowerCase();
    return airportsData.filter(airport => 
        airport.IATA.toLowerCase().includes(searchTerm) ||
        airport.name.toLowerCase().includes(searchTerm) ||
        airport.city.toLowerCase().includes(searchTerm) ||
        airport.country.toLowerCase().includes(searchTerm)
    ).slice(0, 8); // Limit to 8 suggestions
}

// Show airport suggestions
function showAirportSuggestions(inputElement, suggestionsElement, airports) {
    if (airports.length === 0) {
        suggestionsElement.classList.remove('show');
        return;
    }

    const html = airports.map(airport => `
        <div class="airport-suggestion" data-iata="${airport.IATA}" data-name="${airport.name}" data-city="${airport.city}">
            <span class="airport-name">${airport.name}</span>
            <span class="airport-details">
                <span class="airport-code">${airport.IATA}</span> - ${airport.city}, ${airport.country}
            </span>
        </div>
    `).join('');

    suggestionsElement.innerHTML = html;
    suggestionsElement.classList.add('show');

    // Add click handlers for suggestions
    suggestionsElement.querySelectorAll('.airport-suggestion').forEach(suggestion => {
        suggestion.addEventListener('click', () => {
            const airportName = suggestion.dataset.name;
            const airportCity = suggestion.dataset.city;
            const airportCode = suggestion.dataset.iata;

            inputElement.value = `${airportCity} (${airportCode})`;
            inputElement.dataset.selectedIata = airportCode;
            suggestionsElement.classList.remove('show');
        });
    });
}

// Initialize flight search functionality
function initializeFlightSearch() {
    const departureInput = document.getElementById('departureAirport');
    const destinationInput = document.getElementById('destinationAirport');
    const departureSuggestions = document.getElementById('departureSuggestions');
    const destinationSuggestions = document.getElementById('destinationSuggestions');
    const swapButton = document.getElementById('swapAirports');
    const searchForm = document.getElementById('flightSearchForm');
    const departureDate = document.getElementById('departureDate');
    const returnDate = document.getElementById('returnDate');

    // Initialize trip type functionality
    initializeTripTypes();

    // Initialize passengers dropdown
    initializePassengersDropdown();

    // Initialize advanced options
    initializeAdvancedOptions();

    if (!departureInput || !destinationInput) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    departureDate.min = today;
    returnDate.min = today;

    // Update return date minimum when departure date changes
    departureDate.addEventListener('change', () => {
        returnDate.min = departureDate.value;
        if (returnDate.value && returnDate.value < departureDate.value) {
            returnDate.value = '';
        }
    });

    // Departure airport input
    departureInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const suggestions = searchAirports(query);
        showAirportSuggestions(departureInput, departureSuggestions, suggestions);
    });

    // Destination airport input
    destinationInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const suggestions = searchAirports(query);
        showAirportSuggestions(destinationInput, destinationSuggestions, suggestions);
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.airport-input-wrapper')) {
            departureSuggestions.classList.remove('show');
            destinationSuggestions.classList.remove('show');
        }
    });

    // Swap airports functionality
    if (swapButton) {
        swapButton.addEventListener('click', () => {
            const departureValue = departureInput.value;
            const destinationValue = destinationInput.value;
            const departureIata = departureInput.dataset.selectedIata;
            const destinationIata = destinationInput.dataset.selectedIata;

            departureInput.value = destinationValue;
            destinationInput.value = departureValue;
            departureInput.dataset.selectedIata = destinationIata || '';
            destinationInput.dataset.selectedIata = departureIata || '';
        });
    }

    // Form submission
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(searchForm);
            const searchData = {
                departure: departureInput.dataset.selectedIata || departureInput.value,
                destination: destinationInput.dataset.selectedIata || destinationInput.value,
                departureDate: formData.get('departureDate'),
                returnDate: formData.get('returnDate'),
                tripType: formData.get('tripType') || 'round-trip',
                adults: (document.getElementById('adultsCount') && document.getElementById('adultsCount').textContent) || '1',
                children: (document.getElementById('childrenCount') && document.getElementById('childrenCount').textContent) || '0',
                infants: (document.getElementById('infantsCount') && document.getElementById('infantsCount').textContent) || '0',
                travelClass: formData.get('travelClass') || 'economy',
                preferredAirline: formData.get('preferredAirline') || 'any',
                maxStops: formData.get('maxStops') || 'any',
                passengerName: formData.get('passengerName'),
                passengerEmail: formData.get('passengerEmail'),
                passengerPhone: formData.get('passengerPhone')
            };

            // Validate required fields
            if (!searchData.departure || !searchData.destination || !searchData.departureDate || !searchData.passengerName || !searchData.passengerEmail || !searchData.passengerPhone) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }

            if (searchData.departure === searchData.destination) {
                showNotification('Departure and destination cannot be the same.', 'error');
                return;
            }

            // Show loading state
            const submitBtn = searchForm.querySelector('.search-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;

            // Save flight request to local storage for tracking
            const flightRequests = JSON.parse(localStorage.getItem('flightRequests') || '[]');
            const requestId = Date.now().toString();
            const flightRequest = {
                id: requestId,
                ...searchData,
                timestamp: new Date().toISOString(),
                status: 'pending'
            };
            flightRequests.push(flightRequest);
            localStorage.setItem('flightRequests', JSON.stringify(flightRequests));

            // Store the flight search data and redirect to contact page
            localStorage.setItem('flightSearchData', JSON.stringify(searchData));

            // Construct email subject and body
            const emailSubject = `New Flight Search Request - ${searchData.departure} to ${searchData.destination}`;
            const emailBody = `
                Flight Search Request Details:

                Passenger Name: ${searchData.passengerName}
                Passenger Email: ${searchData.passengerEmail}
                Passenger Phone: ${searchData.passengerPhone}

                Departure Airport: ${searchData.departure}
                Destination Airport: ${searchData.destination}
                Departure Date: ${searchData.departureDate}
                Return Date: ${searchData.returnDate || 'N/A'}
                Trip Type: ${searchData.tripType}
                Adults: ${searchData.adults}
                Children: ${searchData.children}
                Infants: ${searchData.infants}
                Travel Class: ${searchData.travelClass}
                Preferred Airline: ${searchData.preferredAirline}
                Max Stops: ${searchData.maxStops}
            `;

            // Open default email client with pre-filled content
            const emailUrl = `mailto:samueloluwasegungodwin@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

            setTimeout(() => {
                // Open email client
                window.open(emailUrl, '_self');

                // Show enhanced success popup with email confirmation
                showFlightRequestPopup(searchData);

                // Track the submission
                trackEvent('flight_search', 'form', 'search_submitted');

            }, 1000);
        });
    }
}

// Trip Type Functionality
function initializeTripTypes() {
    const tripTypeInputs = document.querySelectorAll('input[name="tripType"]');
    const returnDateGroup = document.querySelector('.return-date-group');
    const returnDateInput = document.getElementById('returnDate');

    tripTypeInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value === 'one-way' || this.value === 'multi-city') {
                returnDateGroup.classList.add('disabled');
                returnDateInput.required = false;
                returnDateInput.value = '';
            } else {
                returnDateGroup.classList.remove('disabled');
                returnDateInput.required = true;
            }
        });
    });
}

// Passengers Dropdown Functionality
function initializePassengersDropdown() {
    const passengersBtn = document.getElementById('passengersBtn');
    const passengersDropdown = document.getElementById('passengersDropdown');
    const passengersDone = document.getElementById('passengersDone');
    const counters = document.querySelectorAll('.counter-btn');

    if (!passengersBtn || !passengersDropdown) return;

    // Toggle dropdown
    passengersBtn.addEventListener('click', (e) => {
        e.preventDefault();
        passengersDropdown.classList.toggle('show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.passengers-class-wrapper')) {
            passengersDropdown.classList.remove('show');
        }
    });

    // Counter buttons
    counters.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const type = button.dataset.type;
            const isPlus = button.classList.contains('plus');
            const countElement = document.getElementById(type + 'Count');
            let count = parseInt(countElement.textContent);

            if (isPlus) {
                if (type === 'adults' && count < 9) count++;
                else if (type !== 'adults' && count < 8) count++;
            } else {
                if (type === 'adults' && count > 1) count--;
                else if (type !== 'adults' && count > 0) count--;
            }

            countElement.textContent = count;
            updatePassengersDisplay();
            updateCounterButtons();
        });
    });

    // Done button
    passengersDone.addEventListener('click', (e) => {
        e.preventDefault();
        passengersDropdown.classList.remove('show');
    });

    // Class selection
    const classOptions = document.querySelectorAll('input[name="travelClass"]');
    classOptions.forEach(option => {
        option.addEventListener('change', updatePassengersDisplay);
    });

    updatePassengersDisplay(); // Initial display update
    updateCounterButtons();
}

function updatePassengersDisplay() {
    const adults = parseInt(document.getElementById('adultsCount').textContent);
    const children = parseInt(document.getElementById('childrenCount').textContent);
    const infants = parseInt(document.getElementById('infantsCount').textContent);
    const selectedClass = document.querySelector('input[name="travelClass"]:checked');

    const total = adults + children + infants;
    let passengerText = '';

    if (total === 1 && adults === 1) {
        passengerText = '1 Adult';
    } else {
        const parts = [];
        if (adults > 0) parts.push(`${adults} Adult${adults > 1 ? 's' : ''}`);
        if (children > 0) parts.push(`${children} Child${children > 1 ? 'ren' : ''}`);
        if (infants > 0) parts.push(`${infants} Infant${infants > 1 ? 's' : ''}`);
        passengerText = parts.join(', ');
    }

    const classText = selectedClass ? selectedClass.nextElementSibling.querySelector('strong').textContent : 'Economy';

    document.querySelector('.passenger-count').textContent = passengerText;
    document.querySelector('.class-type').textContent = classText;
}

function updateCounterButtons() {
    const adultsCount = parseInt(document.getElementById('adultsCount').textContent);
    const childrenCount = parseInt(document.getElementById('childrenCount').textContent);
    const infantsCount = parseInt(document.getElementById('infantsCount').textContent);

    // Adults min 1, max 9
    const adultsMinusBtn = document.querySelector('.counter-btn.minus[data-type="adults"]');
    if (adultsMinusBtn) adultsMinusBtn.disabled = adultsCount <= 1;
    const adultsPlusBtn = document.querySelector('.counter-btn.plus[data-type="adults"]');
    if (adultsPlusBtn) adultsPlusBtn.disabled = adultsCount >= 9;

    // Children min 0, max 8
    const childrenMinusBtn = document.querySelector('.counter-btn.minus[data-type="children"]');
    if (childrenMinusBtn) childrenMinusBtn.disabled = childrenCount <= 0;
    const childrenPlusBtn = document.querySelector('.counter-btn.plus[data-type="children"]');
    if (childrenPlusBtn) childrenPlusBtn.disabled = childrenCount >= 8;

    // Infants min 0, max 8
    const infantsMinusBtn = document.querySelector('.counter-btn.minus[data-type="infants"]');
    if (infantsMinusBtn) infantsMinusBtn.disabled = infantsCount <= 0;
    const infantsPlusBtn = document.querySelector('.counter-btn.plus[data-type="infants"]');
    if (infantsPlusBtn) infantsPlusBtn.disabled = infantsCount >= 8;
}

// Advanced Options Functionality
function initializeAdvancedOptions() {
    const advanceBtn = document.getElementById('advanceOptionsBtn');
    const advancedOptions = document.getElementById('advancedOptions');

    if (!advanceBtn || !advancedOptions) return;

    advanceBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isVisible = advancedOptions.style.display !== 'none';

        if (isVisible) {
            advancedOptions.style.display = 'none';
            advanceBtn.innerHTML = '<i class="fas fa-cog"></i> Advanced Options';
        } else {
            advancedOptions.style.display = 'block';
            advanceBtn.innerHTML = '<i class="fas fa-cog"></i> Hide Advanced Options';
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load airports data first
    loadAirportsData().then(() => {
        // Initialize flight search after data is loaded
        initializeFlightSearch();
    });

    animateOnScroll();

    // Show initial slide
    showSlide(1);

    // Initialize admin dashboard if on admin page
    initializeAdminDashboard();

    // Initialize live chat
    initializeLiveChat();

    // Add loading animation to page
    document.body.classList.add('loading');
});

// Handle page load
window.addEventListener('load', function() {
    // Hide any loading spinners if they exist
    const loadingSpinners = document.querySelectorAll('.loading-spinner');
    loadingSpinners.forEach(spinner => {
        spinner.style.display = 'none';
    });
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Add click event listeners to navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Hero Slider Functionality
let currentHeroSlide = 1;
const totalHeroSlides = 7;

function showHeroSlide(n) {
    const slides = document.querySelectorAll('.hero-slide');

    if (n > totalHeroSlides) currentHeroSlide = 1;
    if (n < 1) currentHeroSlide = totalHeroSlides;

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    if (slides[currentHeroSlide - 1]) {
        slides[currentHeroSlide - 1].classList.add('active');
    }
}

function nextHeroSlide() {
    showHeroSlide(currentHeroSlide += 1);
}

// Auto-advance hero slides
setInterval(nextHeroSlide, 4000);

// Tour Slider Functionality
let currentTourSlideIndex = 1;
let totalTourSlides = 2;

function showTourSlide(n) {
    const slides = document.querySelectorAll('.tour-slide');
    const dots = document.querySelectorAll('.tour-dot');
    const wrapper = document.querySelector('.tour-slides-wrapper');

    if (n > totalTourSlides) currentTourSlideIndex = 1;
    if (n < 1) currentTourSlideIndex = totalTourSlides;

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    if (slides[currentTourSlideIndex - 1]) {
        slides[currentTourSlideIndex - 1].classList.add('active');
    }

    if (dots[currentTourSlideIndex - 1]) {
        dots[currentTourSlideIndex - 1].classList.add('active');
    }

    // Move the slides wrapper
    if (wrapper) {
        const translateX = -(currentTourSlideIndex - 1) * 50;
        wrapper.style.transform = `translateX(${translateX}%)`;
    }
}

function changeTourSlide(n) {
    showTourSlide(currentTourSlideIndex += n);
}

function currentTourSlide(n) {
    showTourSlide(currentTourSlideIndex = n);
}

// Auto-advance tour slides
setInterval(() => {
    changeTourSlide(1);
}, 8000);

// Initialize sliders when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero slider
    showHeroSlide(1);

    // Only initialize tour slider if elements exist
    const tourSlides = document.querySelectorAll('.tour-slide');
    if (tourSlides.length > 0) {
        totalTourSlides = tourSlides.length;
        showTourSlide(1);
    }
});



// Open tour page
function openTourPage() {
    window.location.href = 'tours.html';
}

// FAQ Toggle Functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current item
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Tour Details Modal (placeholder function)
function showTourDetails(tourId) {
    const tourDetails = {
        'canada': {
            title: 'Canada Winter Wonderland',
            description: 'Experience the beauty of Canada in winter with visits to Toronto, Vancouver, and the Canadian Rockies.',
            itinerary: ['Day 1-3: Toronto exploration', 'Day 4-6: Niagara Falls', 'Day 7-10: Vancouver', 'Day 11-16: Canadian Rockies']
        },
        'jordan-israel': {
            title: 'Holy Land Pilgrimage',
            description: 'A spiritual journey through sacred sites in Jordan and Israel.',
            itinerary: ['Day 1-3: Jerusalem', 'Day 4-6: Bethlehem & Dead Sea', 'Day 7-9: Jordan - Petra', 'Day 10-12: Mount Nebo & departure']
        },
        'egypt': {
            title: 'Ancient Egypt Discovery',
            description: 'Explore the wonders of ancient Egypt including pyramids, temples, and the Nile.',
            itinerary: ['Day 1-2: Cairo & Pyramids', 'Day 3-4: Egyptian Museum & Old Cairo', 'Day 5-6: Luxor temples', 'Day 7: Departure']
        },
        'italy': {
            title: 'Romantic Italy Tour',
            description: 'Experience the romance and culture of Italy from Venice to Rome.',
            itinerary: ['Day 1-3: Venice', 'Day 4-6: Florence & Tuscany', 'Day 7-8: Rome', 'Day 9-10: Amalfi Coast']
        },
        'turkey': {
            title: 'Cultural Turkey Experience',
            description: 'Discover the rich culture and history of Turkey across two continents.',
            itinerary: ['Day 1-3: Istanbul', 'Day 4-5: Cappadocia', 'Day 6-7: Pamukkale & departure']
        },
        'mauritius': {
            title: 'Mauritius Paradise',
            description: 'Relax in tropical paradise with pristine beaches and luxury resorts.',
            itinerary: ['Day 1-2: Arrival & resort', 'Day 3-4: Island exploration', 'Day 5-6: Water activities', 'Day 7: Departure']
        }
    };

    const tour = tourDetails[tourId];
    if (tour) {
        showNotification(`Tour Details: ${tour.title} - ${tour.description}`, 'info');
        // In a real application, this would open a detailed modal or navigate to a details page
    }
}

// Enhanced tour booking functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tour booking buttons with enhanced functionality
    document.querySelectorAll('.btn-book').forEach(button => {
        button.addEventListener('click', function() {
            const tourName = this.getAttribute('data-tour') || 
                           this.closest('.tour-card, .tour-package-card').querySelector('.tour-header h3').textContent;

            showNotification(`Initiating booking for ${tourName} tour! Redirecting to contact form...`, 'success');

            setTimeout(() => {
                window.location.href = 'contact.html';
            }, 2000);
        });
    });

    // Initialize contact form with enhanced validation
    const generalContactForm = document.getElementById('generalContactForm');
    if (generalContactForm) {
        generalContactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const generalFormData = new FormData(this);
            const generalData = Object.fromEntries(generalFormData);

            // Enhanced validation
            if (!validateContactForm(generalData)) {
                return;
            }

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Store general contact form data
            const generalSubmissions = JSON.parse(localStorage.getItem('generalSubmissions') || '[]');
            generalSubmissions.push({
                ...generalData,
                timestamp: new Date().toISOString(),
                id: Date.now().toString()
            });
            localStorage.setItem('generalSubmissions', JSON.stringify(generalSubmissions));

            // Show thank you message and reset form
            showNotification('Thank you for your inquiry! We will get back to you shortly with detailed information about our travel services.', 'success');
            this.reset();

            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }

    // Admin dashboard functionality
    initializeAdminDashboard();
});

// ===== PROGRESSIVE ENHANCEMENT INITIALIZATION =====
// Add one more DOMContentLoaded to wire up all the enhancements
document.addEventListener('DOMContentLoaded', function() {

    // Initialize AOS animations if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            disable: 'mobile' // Keep simple on mobile
        });
    }

    // Initialize form validation
    initializeFormValidation();

    // Add simple lazy loading to images
    const images = document.querySelectorAll('img:not([loading])');
    images.forEach(img => {
        img.setAttribute('loading', 'lazy');
    });

    // Add keyboard accessibility to hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
                // Update aria-expanded state
                const navMenu = document.querySelector('.nav-menu');
                const isExpanded = navMenu.classList.contains('active');
                this.setAttribute('aria-expanded', isExpanded);
            }
        });
    }

    // Track page view
    trackEvent('page_view', 'website', window.location.pathname);
});

// Admin Dashboard Functions
function initializeAdminDashboard() {
    // Only run admin functions if we're on the admin page
    if (!window.location.pathname.includes('admin.html')) {
        return;
    }

    // Initialize admin table interactions
    document.querySelectorAll('.btn-small').forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const name = row.cells[0].textContent;
            showNotification(`Viewing details for ${name}`, 'info');
        });
    });

    // Initialize quick action buttons
    document.querySelectorAll('.action-card .btn-primary').forEach(button => {
        button.addEventListener('click', function() {
            const actionTitle = this.closest('.action-card').querySelector('h4').textContent;
            showNotification(`${actionTitle} feature will be implemented soon!`, 'info');
        });
    });

    // Simulate real-time updates for stats
    updateAdminStats();
    setInterval(updateAdminStats, 30000); // Update every 30 seconds
}

// Update admin statistics (simulated)
function updateAdminStats() {
    if (!window.location.pathname.includes('admin.html')) {
        return;
    }

    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const changeElement = card.querySelector('.stat-change');
        if (changeElement && Math.random() > 0.7) {
            // Randomly update some stats to simulate real-time data
            const currentChange = parseInt(changeElement.textContent.replace(/[^\d]/g, ''));
            const newChange = Math.max(1, currentChange + Math.floor(Math.random() * 3));
            changeElement.textContent = `+${newChange} this week`;
        }
    });
}

// Admin authentication (basic simulation)
function checkAdminAccess() {
    if (window.location.pathname.includes('admin.html')) {
        const isAdmin = localStorage.getItem('isAdmin');
        const adminExpiry = localStorage.getItem('adminExpiry');
        const now = new Date().getTime();

        // Check if admin session has expired (24 hours)
        if (isAdmin && adminExpiry && now > parseInt(adminExpiry)) {
            localStorage.removeItem('isAdmin');
            localStorage.removeItem('adminExpiry');
        }

        if (!localStorage.getItem('isAdmin')) {
            const password = prompt('🔐 Admin Access Required\n\nEnter admin password to continue:');
            if (password === 'admin123') {
                const expiry = now + (24 * 60 * 60 * 1000); // 24 hours from now
                localStorage.setItem('isAdmin', 'true');
                localStorage.setItem('adminExpiry', expiry.toString());
                showNotification('✅ Admin access granted! Welcome to the dashboard.', 'success');
            } else if (password !== null) { // User didn't cancel
                showNotification('❌ Access denied. Incorrect password. Redirecting...', 'error');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                // User cancelled
                window.location.href = 'index.html';
            }
        } else {
            showNotification('👋 Welcome back, Admin!', 'info');
        }
    }
}

// Add admin logout function
function adminLogout() {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminExpiry');
    showNotification('Logged out successfully. Redirecting...', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Check admin access on page load
window.addEventListener('load', function() {
    checkAdminAccess();
});

// Email sending function using EmailJS service
function sendEmailViaService(emailData) {
    // This function attempts to send email via EmailJS service
    // For now, we'll use mailto as the primary method for a static website

    // Try to send via EmailJS if available (requires EmailJS configuration)
    if (typeof emailjs !== 'undefined') {
        const templateParams = {
            to_email: emailData.to,
            subject: emailData.subject,
            message: emailData.body,
            from_name: emailData.formData.fullName || emailData.formData.contactName || 'SN.SP Website'
        };

        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Email sent successfully via EmailJS:', response.status, response.text);
            }, function(error) {
                console.log('EmailJS failed, using mailto fallback:', error);
            });
    } else {
        console.log('EmailJS not available, using mailto fallback');
    }

    // Always use mailto as backup for immediate user action
    return true;
}

// Enhanced contact form validation
function validateContactForm(data) {
    if (!data.firstName || !data.lastName || !data.emailAddress || !data.phoneNumber || !data.subject || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return false;
    }

    if (!validateEmail(data.emailAddress)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }

    if (!validatePhone(data.phoneNumber)) {
        showNotification('Please enter a valid phone number.', 'error');
        return false;
    }

    if (data.message.length < 10) {
        showNotification('Please provide a more detailed message (at least 10 characters).', 'error');
        return false;
    }

    return true;
}

// Helper function to populate contact form with flight data
function populateContactFormWithFlightData(searchData) {
    const message = `Flight Search Request:

Passenger: ${searchData.passengerName}
Email: ${searchData.passengerEmail}
Phone: ${searchData.passengerPhone}

From: ${searchData.departure}
To: ${searchData.destination}
Departure: ${searchData.departureDate}
${searchData.returnDate ? `Return: ${searchData.returnDate}` : 'One Way'}
Passengers: ${searchData.adults} Adults, ${searchData.children} Children, ${searchData.infants} Infants
Class: ${searchData.travelClass}

Please provide pricing and availability for these flights.`;

    // Try to populate main contact form if available
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const serviceSelect = contactForm.querySelector('#contactService');
        const messageTextarea = contactForm.querySelector('#contactMessage');
        const nameInput = contactForm.querySelector('#contactName');
        const emailInput = contactForm.querySelector('#contactEmail');
        const phoneInput = contactForm.querySelector('#contactPhone');

        if (serviceSelect) serviceSelect.value = 'flight';
        if (messageTextarea) messageTextarea.value = message;
        if (nameInput) nameInput.value = searchData.passengerName;
        if (emailInput) emailInput.value = searchData.passengerEmail;
        if (phoneInput) phoneInput.value = searchData.passengerPhone;
    }

    // Try to populate general contact form if available
    const generalContactForm = document.getElementById('generalContactForm');
    if (generalContactForm) {
        const nameInputs = generalContactForm.querySelectorAll('input[name*="Name"], input[name*="name"]');
        const emailInput = generalContactForm.querySelector('input[name*="email"], input[name*="Email"]');
        const phoneInput = generalContactForm.querySelector('input[name*="phone"], input[name*="Phone"]');
        const subjectInput = generalContactForm.querySelector('select[name*="subject"], input[name*="subject"]');
        const messageTextarea = generalContactForm.querySelector('textarea[name*="message"], textarea[name*="Message"]');

        if (nameInputs.length > 0) {
            nameInputs.forEach(input => {
                if (input.name.toLowerCase().includes('first')) {
                    input.value = searchData.passengerName.split(' ')[0] || searchData.passengerName;
                } else if (input.name.toLowerCase().includes('last')) {
                    input.value = searchData.passengerName.split(' ').slice(1).join(' ') || '';
                } else {
                    input.value = searchData.passengerName;
                }
            });
        }

        if (emailInput) emailInput.value = searchData.passengerEmail;
        if (phoneInput) phoneInput.value = searchData.passengerPhone;
        if (subjectInput && subjectInput.tagName === 'SELECT') {
            // Try to find and select flight option
            const flightOption = Array.from(subjectInput.options).find(option => 
                option.value.toLowerCase().includes('flight') || option.text.toLowerCase().includes('flight')
            );
            if (flightOption) subjectInput.value = flightOption.value;
        }
        if (messageTextarea) messageTextarea.value = message;
    }
}



// Admin Tab Management
function initializeAdminTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length === 0) return;

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Local Storage Management
const AdminStorage = {
    tours: 'admin_tours',
    blogs: 'admin_blogs',
    testimonials: 'admin_testimonials',
    bookings: 'admin_bookings'
};

function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Tour Management
function initializeTourManagement() {
    const addTourForm = document.getElementById('addTourForm');
    if (addTourForm) {
        addTourForm.addEventListener('submit', handleAddTour);
    }

    loadTours();
    updateTourCount();
}

function handleAddTour(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const tourData = {
        id: generateId(),
        title: formData.get('tourTitle'),
        subtitle: formData.get('tourSubtitle'),
        destination: formData.get('tourDestination'),
        duration: formData.get('tourDuration'),
        startDate: formData.get('tourStartDate'),
        endDate: formData.get('tourEndDate'),
        description: formData.get('tourDescription'),
        image: formData.get('tourImage'),
        singlePrice: parseInt(formData.get('tourSinglePrice')),
        sharingPrice: parseInt(formData.get('tourSharingPrice')),
        includes: formData.get('tourIncludes').split(',').map(item => item.trim()),
        badge: formData.get('tourBadge'),
        createdAt: new Date().toISOString()
    };

    // Validate required fields
    if (!tourData.title || !tourData.destination || !tourData.description || !tourData.image) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Save tour
    const tours = getFromStorage(AdminStorage.tours);
    tours.push(tourData);
    saveToStorage(AdminStorage.tours, tours);

    // Reset form and reload tours
    e.target.reset();
    loadTours();
    updateTourCount();

    showNotification('Tour package added successfully!', 'success');

    // Add to recent content
    addRecentContent('tour', `Added new tour: ${tourData.title}`);
}

function loadTours() {
    const tours = getFromStorage(AdminStorage.tours);
    const toursList = document.getElementById('toursList');

    if (!toursList) return;

    if (tours.length === 0) {
        toursList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-suitcase"></i>
                <p>No tours added yet. Create your first tour package!</p>
            </div>
        `;
        return;
    }

    toursList.innerHTML = tours.map(tour => `
        <div class="admin-list-item" data-id="${tour.id}">
            <div class="list-item-header">
                <div class="list-item-content">
                    <div class="tour-badge-preview badge-${tour.badge}">${getBadgeText(tour.badge)}</div>
                    <h4 class="list-item-title">${tour.title}</h4>
                    <div class="list-item-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${tour.destination}</span>
                        <span><i class="fas fa-clock"></i> ${tour.duration}</span>
                        <span><i class="fas fa-calendar"></i> ${formatDate(tour.startDate)} - ${formatDate(tour.endDate)}</span>
                    </div>
                    <p class="list-item-description">${tour.description.substring(0, 100)}...</p>
                    <div class="price-display">
                        <div class="price-item">
                            <div class="price-label">Single</div>
                            <div class="price-value">₦${tour.singlePrice.toLocaleString()}</div>
                        </div>
                        <div class="price-item">
                            <div class="price-label">Sharing</div>
                            <div class="price-value">₦${tour.sharingPrice.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
                <div class="list-item-actions">
                    <button class="btn-edit" onclick="editTour('${tour.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteTour('${tour.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getBadgeText(badge) {
    const badges = {
        'winter': 'Winter Special',
        'spiritual': 'Spiritual Journey',
        'historical': 'Historical',
        'romantic': 'Romantic',
        'cultural': 'Cultural',
        'tropical': 'Tropical Paradise'
    };
    return badges[badge] || badge;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
}

function editTour(tourId) {
    const tours = getFromStorage(AdminStorage.tours);
    const tour = tours.find(t => t.id === tourId);

    if (tour) {
        // Populate form with tour data
        document.getElementById('tourTitle').value = tour.title;
        document.getElementById('tourSubtitle').value = tour.subtitle;
        document.getElementById('tourDestination').value = tour.destination;
        document.getElementById('tourDuration').value = tour.duration;
        document.getElementById('tourStartDate').value = tour.startDate;
        document.getElementById('tourEndDate').value = tour.endDate;
        document.getElementById('tourDescription').value = tour.description;
        document.getElementById('tourImage').value = tour.image;
        document.getElementById('tourSinglePrice').value = tour.singlePrice;
        document.getElementById('tourSharingPrice').value = tour.sharingPrice;
        document.getElementById('tourIncludes').value = tour.includes.join(', ');
        document.getElementById('tourBadge').value = tour.badge;

        // Delete the old tour
        deleteTour(tourId, false);

        showNotification('Tour loaded for editing. Make your changes and save.', 'info');
    }
}

function deleteTour(tourId, showConfirm = true) {
    if (showConfirm && !confirm('Are you sure you want to delete this tour?')) {
        return;
    }

    const tours = getFromStorage(AdminStorage.tours);
    const updatedTours = tours.filter(tour => tour.id !== tourId);
    saveToStorage(AdminStorage.tours, updatedTours);

    loadTours();
    updateTourCount();

    if (showConfirm) {
        showNotification('Tour deleted successfully.', 'success');
    }
}

function updateTourCount() {
    const tours = getFromStorage(AdminStorage.tours);
    const countElement = document.getElementById('tourPackagesCount');
    if (countElement) {
        countElement.textContent = tours.length;
    }
}

// Blog Management
function initializeBlogManagement() {
    const addBlogForm = document.getElementById('addBlogForm');
    if (addBlogForm) {
        addBlogForm.addEventListener('submit', handleAddBlog);
    }

    loadBlogs();
    updateBlogCount();
}

function handleAddBlog(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const blogData = {
        id: generateId(),
        title: formData.get('blogTitle'),
        category: formData.get('blogCategory'),
        author: formData.get('blogAuthor'),
        excerpt: formData.get('blogExcerpt'),
        content: formData.get('blogContent'),
        image: formData.get('blogImage'),
        tags: formData.get('blogTags').split(',').map(tag => tag.trim()),
        createdAt: new Date().toISOString(),
        publishedAt: new Date().toISOString()
    };

    // Validate required fields
    if (!blogData.title || !blogData.category || !blogData.content || !blogData.image) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Save blog
    const blogs = getFromStorage(AdminStorage.blogs);
    blogs.push(blogData);
    saveToStorage(AdminStorage.blogs, blogs);

    // Reset form and reload blogs
    e.target.reset();
    loadBlogs();
    updateBlogCount();

    showNotification('Blog post published successfully!', 'success');

    // Add to recent content
    addRecentContent('blog', `Published new blog: ${blogData.title}`);
}

function loadBlogs() {
    const blogs = getFromStorage(AdminStorage.blogs);
    const blogsList = document.getElementById('blogsList');

    if (!blogsList) return;

    if (blogs.length === 0) {
        blogsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-blog"></i>
                <p>No blog posts yet. Create your first blog post!</p>
            </div>
        `;
        return;
    }

    blogsList.innerHTML = blogs.map(blog => `
        <div class="admin-list-item" data-id="${blog.id}">
            <div class="list-item-header">
                <div class="list-item-content">
                    <h4 class="list-item-title">${blog.title}</h4>
                    <div class="list-item-meta">
                        <span><i class="fas fa-folder"></i> ${blog.category}</span>
                        <span><i class="fas fa-user"></i> ${blog.author}</span>
                        <span><i class="fas fa-calendar"></i> ${formatDate(blog.publishedAt)}</span>
                    </div>
                    <p class="list-item-description">${blog.excerpt}</p>
                    ${blog.tags.length > 0 ? `<div class="blog-tags">${blog.tags.map(tag => `<span class="tag">#${tag}</span>`).join(' ')}</div>` : ''}
                </div>
                <div class="list-item-actions">
                    <button class="btn-edit" onclick="editBlog('${blog.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteBlog('${blog.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function editBlog(blogId) {
    const blogs = getFromStorage(AdminStorage.blogs);
    const blog = blogs.find(b => b.id === blogId);

    if (blog) {
        // Populate form with blog data
        document.getElementById('blogTitle').value = blog.title;
        document.getElementById('blogCategory').value = blog.category;
        document.getElementById('blogAuthor').value = blog.author;
        document.getElementById('blogExcerpt').value = blog.excerpt;
        document.getElementById('blogContent').value = blog.content;
        document.getElementById('blogImage').value = blog.image;
        document.getElementById('blogTags').value = blog.tags.join(', ');

        // Delete the old blog
        deleteBlog(blogId, false);

        showNotification('Blog loaded for editing. Make your changes and save.', 'info');
    }
}

function deleteBlog(blogId, showConfirm = true) {
    if (showConfirm && !confirm('Are you sure you want to delete this blog post?')) {
        return;
    }

    const blogs = getFromStorage(AdminStorage.blogs);
    const updatedBlogs = blogs.filter(blog => blog.id !== blogId);
    saveToStorage(AdminStorage.blogs, updatedBlogs);

    loadBlogs();
    updateBlogCount();

    if (showConfirm) {
        showNotification('Blog post deleted successfully.', 'success');
    }
}

function updateBlogCount() {
    const blogs = getFromStorage(AdminStorage.blogs);
    const countElement = document.getElementById('blogPostsCount');
    if (countElement) {
        countElement.textContent = blogs.length;
    }
}

// Testimonials Management
function initializeTestimonialManagement() {
    const addTestimonialForm = document.getElementById('addTestimonialForm');
    if (addTestimonialForm) {
        addTestimonialForm.addEventListener('submit', handleAddTestimonial);
    }

    loadTestimonials();
}

function handleAddTestimonial(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const testimonialData = {
        id: generateId(),
        clientName: formData.get('clientName'),
        clientTitle: formData.get('clientTitle'),
        clientService: formData.get('clientService'),
        testimonialText: formData.get('testimonialText'),
        clientPhoto: formData.get('clientPhoto'),
        rating: parseInt(formData.get('rating')),
        createdAt: new Date().toISOString()
    };

    // Validate required fields
    if (!testimonialData.clientName || !testimonialData.testimonialText || !testimonialData.clientPhoto) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Save testimonial
    const testimonials = getFromStorage(AdminStorage.testimonials);
    testimonials.push(testimonialData);
    saveToStorage(AdminStorage.testimonials, testimonials);

    // Reset form and reload testimonials
    e.target.reset();
    loadTestimonials();

    showNotification('Testimonial added successfully!', 'success');

    // Add to recent content
    addRecentContent('testimonial', `Added testimonial from ${testimonialData.clientName}`);
}

function loadTestimonials() {
    const testimonials = getFromStorage(AdminStorage.testimonials);
    const testimonialsList = document.getElementById('testimonialsList');

    if (!testimonialsList) return;

    if (testimonials.length === 0) {
        testimonialsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <p>No testimonials yet. Add your first testimonial!</p>
            </div>
        `;
        return;
    }

    testimonialsList.innerHTML = testimonials.map(testimonial => `
        <div class="admin-list-item" data-id="${testimonial.id}">
            <div class="testimonial-preview">
                <div class="testimonial-header">
                    <img src="${testimonial.clientPhoto}" alt="${testimonial.clientName}" class="client-photo-preview">
                    <div class="testimonial-author-info">
                        <h4>${testimonial.clientName}</h4>
                        <span>${testimonial.clientTitle}</span>
                        <p style="margin: 5px 0 0 0; font-size: 0.9rem; color: var(--text-light);">${testimonial.clientService}</p>
                    </div>
                    <div class="testimonial-rating">
                        ${Array.from({length: testimonial.rating}, () => '<i class="fas fa-star"></i>').join('')}
                    </div>
                </div>
                <p class="testimonial-text">"${testimonial.testimonialText}"</p>
                <div class="list-item-actions">
                    <button class="btn-delete" onclick="deleteTestimonial('${testimonial.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function deleteTestimonial(testimonialId) {
    if (!confirm('Are you sure you want to delete this testimonial?')) {
        return;
    }

    const testimonials = getFromStorage(AdminStorage.testimonials);
    const updatedTestimonials = testimonials.filter(testimonial => testimonial.id !== testimonialId);
    saveToStorage(AdminStorage.testimonials, updatedTestimonials);

    loadTestimonials();
    showNotification('Testimonial deleted successfully.', 'success');
}

// Recent Content Management
function addRecentContent(type, message) {
    const recentContentList = document.getElementById('recentContentList');
    if (!recentContentList) return;

    const icons = {
        'tour': 'fas fa-suitcase',
        'blog': 'fas fa-blog',
        'testimonial': 'fas fa-star'
    };

    const timeString = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

    const contentItem = document.createElement('div');
    contentItem.className = 'content-item';
    contentItem.innerHTML = `
        <i class="${icons[type] || 'fas fa-info-circle'}"></i>
        <p>${message}</p>
        <span class="content-time">${timeString}</span>
    `;

    // Remove empty state if it exists
    const emptyState = recentContentList.querySelector('.content-item');
    if (emptyState && emptyState.textContent.includes('No recent content')) {
        recentContentList.innerHTML = '';
    }

    recentContentList.insertBefore(contentItem, recentContentList.firstChild);

    // Keep only last 5 items
    const items = recentContentList.querySelectorAll('.content-item');
    if (items.length > 5) {
        items[items.length - 1].remove();
    }
}

// Export Functions
function exportBookings() {
    const bookings = getFromStorage(AdminStorage.bookings);
    if (bookings.length === 0) {
        showNotification('No booking data to export.', 'warning');
        return;
    }

    const csvContent = "data:text/csv;charset=utf-8," 
        + "ID,Client Name,Service,Date,Status\n"
        + bookings.map(booking => 
            `${booking.id},${booking.clientName},${booking.service},${booking.date},${booking.status}`
        ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `bookings_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('📊 Bookings data exported successfully!', 'success');
}

function exportTours() {
    const tours = getFromStorage(AdminStorage.tours);
    if (tours.length === 0) {
        showNotification('No tour data to export.', 'warning');
        return;
    }

    const csvContent = "data:text/csv;charset=utf-8," 
        + "ID,Title,Destination,Duration,Single Price,Sharing Price,Start Date,End Date\n"
        + tours.map(tour => 
            `${tour.id},"${tour.title}","${tour.destination}","${tour.duration}",${tour.singlePrice},${tour.sharingPrice},${tour.startDate},${tour.endDate}`
        ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `tours_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('🎯 Tours data exported successfully!', 'success');
}

// Initialize Admin Dashboard
function initializeAdminDashboard() {
    // Only run admin functions if we're on the admin page
    if (!window.location.pathname.includes('admin.html')) {
        return;
    }

    initializeAdminTabs();
    initializeTourManagement();
    initializeBlogManagement();
    initializeTestimonialManagement();

    // Load initial data
    updateTourCount();
    updateBlogCount();

    // Initialize admin table interactions
    setTimeout(() => {
        document.querySelectorAll('.btn-small').forEach(button => {
            button.addEventListener('click', function() {
                const row = this.closest('tr');
                const name = row.cells[0].textContent;
                showNotification(`Viewing details for ${name}`, 'info');
            });
        });

        // Initialize quick action buttons
        document.querySelectorAll('.action-card .btn-primary').forEach(button => {
            button.addEventListener('click', function() {
                const actionTitle = this.closest('.action-card').querySelector('h4').textContent;
                showNotification(`${actionTitle} feature will be implemented soon!`, 'info');
            });
        });
    }, 1000);

    // Simulate real-time updates for stats
    updateAdminStats();
    setInterval(updateAdminStats, 30000); // Update every 30 seconds

    // Load sample data if none exists
    loadSampleData();
}

// Live Chat Functionality
let chatOpen = false;
let chatMessages = [];
let typingTimeout;

function initializeLiveChat() {
    // Show notification dot initially
    setTimeout(() => {
        const notification = document.getElementById('chatNotification');
        if (notification) {
            notification.style.display = 'flex';
        }
    }, 3000);
}

function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.getElementById('chatButton');
    const notification = document.getElementById('chatNotification');

    if (!chatWindow) return;

    chatOpen = !chatOpen;

    if (chatOpen) {
        chatWindow.classList.add('open');
        chatButton.style.transform = 'rotate(180deg)';

        // Hide notification dot when chat is opened
        if (notification) {
            notification.style.display = 'none';
        }

        // Focus on input
        setTimeout(() => {
            const chatInput = document.getElementById('chatInput');
            if (chatInput) chatInput.focus();
        }, 300);

    } else {
        chatWindow.classList.remove('open');
        chatButton.style.transform = 'rotate(0deg)';
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';

    // Simulate typing indicator
    showTypingIndicator();

    // Generate agent response
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAgentResponse(message);
        addMessage(response, 'agent');
    }, 1500 + Math.random() * 1500); // Random delay between 1.5-3 seconds
}

function sendQuickMessage(message) {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = `I'm interested in ${message}`;
        sendMessage();
    }
}

function addMessage(text, isUser = false) {
    const message = document.createElement('div');
    message.className = `message ${isUser ? 'user' : 'agent'}`;
    message.textContent = text;

    const messagesContainer = document.querySelector('.chat-messages');
    if (messagesContainer) {
        messagesContainer.appendChild(message);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Store message in array - ensure chatMessages is always an array
    if (!Array.isArray(chatMessages)) {
        chatMessages = [];
    }
    chatMessages.push({
        text: text,
        isUser: isUser,
        timestamp: new Date()
    });
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;

    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateAgentResponse(userMessage) {
    const message = userMessage.toLowerCase();

    // Flight booking responses
    if (message.includes('flight') || message.includes('ticket') || message.includes('book')) {
        const responses = [
            "Great! I'd be happy to help you with flight booking. What's your preferred destination and travel dates?",
            "Perfect! Our flight booking service offers competitive rates worldwide. Where would you like to travel?",
            "Excellent choice! We have partnerships with major airlines. Let me know your travel details and I'll find the best options for you.",
            "I can definitely assist with flight bookings. Do you need domestic or international flights?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Visa responses
    if (message.includes('visa') || message.includes('passport') || message.includes('document')) {
        const responses = [
            "Our visa application services have a 95% success rate! Which country's visa do you need assistance with?",
            "I can help you with visa applications. We handle all the paperwork and embassy appointments. Where do you want to travel?",
            "Visa processing is one of our specialties. We'll guide you through the entire process. Where do you want to travel?",
            "Great! Our visa experts will ensure your application is complete and accurate. Which country are you applying for?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Tour package responses
    if (message.includes('tour') || message.includes('package') || message.includes('vacation') || message.includes('holiday')) {
        const responses = [
            "Wonderful! We have amazing tour packages to Canada, Egypt, Italy, Turkey, Jordan & Israel, and Mauritius. Which destination interests you?",
            "Our tour packages are all-inclusive with flights, visas, hotels, and guided tours. Are you interested in a specific destination?",
            "Perfect timing! We have special packages for various destinations. Would you prefer a winter adventure, cultural tour, or tropical getaway?",
            "Excellent! Our curated tour packages offer unforgettable experiences. What type of destination are you looking for?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Hotel responses
    if (message.includes('hotel') || message.includes('accommodation') || message.includes('stay')) {
        const responses = [
            "I can help you find perfect accommodation worldwide. What destination and dates are you considering?",
            "Our hotel booking service offers great rates and room upgrades. Where would you like to stay?",
            "We have partnerships with hotels globally, from budget to luxury. What's your preferred destination and budget range?",
            "Hotel bookings are easy with us! We guarantee the best rates. Where and when are you planning to stay?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Price/cost responses
    if (message.includes('price') || message.includes('cost') || message.includes('fee') || message.includes('cheap')) {
        const responses = [
            "Our prices are very competitive! Costs vary by destination and service. Would you like a quote for a specific service?",
            "We offer great value for money with transparent pricing. What service are you interested in so I can give you accurate pricing?",
            "Pricing depends on your specific requirements. Let me know your travel needs and I'll provide detailed costs.",
            "We have competitive rates for all our services. Would you like me to prepare a personalized quote for you?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('good')) {
        const responses = [
            "Hello! Welcome to SN.SP Limited. I'm excited to help you plan your next adventure. What can I assist you with today?",
            "Hi there! Thank you for choosing SN.SP Limited. How can I help make your travel dreams come true?",
            "Good day! I'm here to help you with all your travel needs. What destination or service interests you?",
            "Hello! Ready to explore the world with SN.SP Limited? What travel plans can I help you with?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Contact/booking responses
    if (message.includes('contact') || message.includes('call') || message.includes('phone') || message.includes('whatsapp')) {
        return "You can reach us at +234 703 261 5370 or +234 901 593 2925. We're also available on WhatsApp! Our office is in Suite 15, Damin Plaza, Ring Road, Ibadan. Would you like me to help you with anything specific right now?";
    }

    // General/default responses
    const generalResponses = [
        "That's interesting! Could you tell me more about what you're looking for? I'm here to help with flights, visas, tours, or hotel bookings.",
        "I'd love to help you with that. SN.SP Limited offers comprehensive travel services. What specific assistance do you need today?",
        "Thank you for your interest! We specialize in making travel dreams come true. How can I assist you with your travel plans?",
        "I'm here to help! Whether it's booking flights, processing visas, arranging tours, or finding hotels, I can guide you. What would you like to know more about?",
        "Great question! As Nigeria's leading travel agency, we're here to assist you. Would you like information about our services or help with a specific travel need?"
    ];

    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}