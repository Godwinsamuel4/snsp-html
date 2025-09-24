# SN.SP Limited Travel Website

## Overview

SN.SP Limited is a travel service company website that provides travel planning and booking services. The project is a full-stack website built with vanilla HTML, CSS, and JavaScript frontend, with a Node.js/Express backend for handling API requests, particularly flight booking requests via email integration. The site features a modern responsive design with sections for travel services, tour packages, and customer engagement. The site serves as a marketing and lead generation platform for the travel company.

**Status**: ✅ Complete - Fully functional website with frontend and backend components. Successfully imported from GitHub and running in Replit environment with Express server on port 5000.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Vanilla HTML5, CSS3, and JavaScript
- **Design System**: Custom CSS with CSS variables for consistent theming and brand colors
- **Responsive Design**: Mobile-first approach with hamburger navigation for mobile devices
- **Typography**: Google Fonts (Inter family) for modern, clean text rendering
- **Icons**: Font Awesome 6.0 for consistent iconography

### Backend Architecture
- **Technology Stack**: Node.js with Express.js framework
- **API Endpoints**: RESTful API for flight booking requests
- **Email Integration**: Replit Mail service for sending customer inquiries
- **Static File Serving**: Express middleware for serving frontend assets
- **Environment**: Configured for Replit hosting with proper port and host settings

### UI/UX Components
- **Navigation**: Fixed navbar with smooth scroll effects and mobile hamburger menu
- **Hero Section**: Large banner with call-to-action buttons and emoji decorations
- **Interactive Elements**: Smooth scrolling between sections and responsive button interactions
- **Form Design**: Flight booking form with styled inputs and dropdown selectors
- **Tour Display**: Card-based layout for showcasing travel packages

### JavaScript Functionality
- **Mobile Navigation**: Toggle functionality for hamburger menu on mobile devices
- **Scroll Effects**: Dynamic navbar styling based on scroll position
- **Smooth Scrolling**: Programmatic smooth scrolling to different page sections
- **Testimonials**: Slider functionality for customer testimonials (partially implemented)

### Styling Architecture
- **CSS Organization**: Single stylesheet with logical section organization
- **Color System**: CSS custom properties (variables) for consistent brand colors
- **Layout Strategy**: Flexbox and Grid for responsive layouts
- **Component-Based**: Reusable button and form component styles

## External Dependencies

### Third-Party Services
- **Google Fonts**: Inter font family for typography
- **Font Awesome**: Version 6.0 CDN for icons and visual elements

### Assets
- **Logo**: Custom company logo (Snowy-Spring-logo) stored in attached_assets directory
- **Images**: Local asset management for brand materials

### Browser Requirements
- Modern browsers supporting CSS Grid, Flexbox, and ES6 JavaScript features
- Mobile browser compatibility for responsive design

## Replit Environment Setup

### Development Server
- **Current Setup**: Node.js Express server running on port 5000 
- **Command**: `npm start` (runs `node server.js`)
- **Host Configuration**: 0.0.0.0:5000 for Replit environment compatibility
- **Access**: Website is accessible via Replit's webview preview
- **Status**: ✅ Running successfully with all assets loading correctly and API endpoints functional

### Production Deployment
- **Deployment Target**: Autoscale (configured for production deployment)
- **Runtime Command**: `node server.js`
- **Environment**: Optimized for Replit hosting with proper scaling

### Project Structure
```
/
├── server.js            # Express server entry point
├── package.json         # Node.js dependencies and scripts
├── index.html          # Main website entry point
├── style.css          # Main stylesheet with responsive design
├── script.js         # JavaScript functionality and interactivity
├── api/              # Backend API endpoints
│   └── send-flight-request.js  # Flight booking email handler
├── utils/            # Utility modules
│   └── replitmail.js  # Replit email service integration
├── attached_assets/  # Logo and images directory
├── replit.md        # Project documentation
└── README.md       # Original project documentation
```

### Setup Notes
- Full-stack application with Node.js backend and static frontend
- Email functionality integrated with Replit Mail service
- All external frontend dependencies loaded via CDN (Google Fonts, Font Awesome)
- Backend API handles flight booking requests and email notifications
- Ready for production deployment on Replit platform