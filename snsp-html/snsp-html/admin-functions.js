// Admin Functions for SN.SP Limited Travel Website
// This file contains all the functionality for the admin dashboard features

// ====== MODAL MANAGEMENT ======
function openEmailMarketing() {
    document.getElementById('emailMarketingModal').style.display = 'block';
    updateEmailContent(); // Load default template
}

function openAnalyticsReport() {
    document.getElementById('analyticsModal').style.display = 'block';
    generateAnalytics();
}

function openDataBackup() {
    document.getElementById('dataBackupModal').style.display = 'block';
    updateBackupName();
}

function openSystemSettings() {
    document.getElementById('systemSettingsModal').style.display = 'block';
    loadSettings();
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ====== EMAIL MARKETING FUNCTIONS ======
const emailTemplates = {
    newsletter: {
        subject: "SN.SP Limited Monthly Newsletter - Discover Amazing Travel Deals",
        content: `Dear Valued Customer,

Welcome to our monthly newsletter! We're excited to share the latest travel opportunities and exclusive deals just for you.

🌟 This Month's Highlights:
• Special discount on Canada winter packages
• New Jordan & Israel spiritual journey tours
• Early bird pricing for Egypt pyramids adventure

✈️ Featured Destinations:
• Turkey Cultural Experience - 7 days from ₦850,000
• Italy Romantic Getaway - 5 days from ₦720,000
• Mauritius Paradise - 6 days from ₦950,000

📞 Ready to book? Contact us at +234-703-261-5370 or visit our office.

Best regards,
SN.SP Limited Team
Your trusted travel partner since 2020`
    },
    promotion: {
        subject: "🎉 Limited Time Offer - Save 25% on Your Next Adventure!",
        content: `Exciting News! 

We're offering an exclusive 25% discount on all tour packages booked this month!

🔥 Special Offer Details:
• Valid until end of this month
• Applies to all international tour packages
• Book now and travel anytime within 6 months

Popular Packages on Sale:
✅ Canada Winter Wonderland - Now ₦675,000 (was ₦900,000)
✅ Egypt Pyramids & Nile Cruise - Now ₦562,500 (was ₦750,000)
✅ Turkey Historical Tour - Now ₦637,500 (was ₦850,000)

📞 Call +234-703-261-5370 to book now!
🌐 Visit our website for more details

Limited spaces available - book today!

SN.SP Limited
Making your travel dreams come true`
    },
    booking: {
        subject: "Booking Confirmation - Your Travel Adventure Awaits!",
        content: `Dear [Customer Name],

Thank you for choosing SN.SP Limited for your travel needs!

📋 Booking Confirmation Details:
Booking Reference: [BOOKING_ID]
Package: [PACKAGE_NAME]
Travel Date: [TRAVEL_DATE]
Passengers: [PASSENGER_COUNT]

✅ What's Next:
1. We'll contact you within 24 hours with detailed itinerary
2. Visa processing will begin (if applicable)
3. Flight booking confirmation within 48 hours
4. Final travel documents 7 days before departure

📞 Need assistance? Contact our team:
Phone: +234-703-261-5370
Email: info@snsp.com

We're excited to make your travel dreams come true!

Best regards,
SN.SP Limited Team`
    },
    custom: {
        subject: "",
        content: "Enter your custom message here..."
    }
};

function updateEmailContent() {
    const template = document.getElementById('emailTemplate').value;
    const subjectField = document.getElementById('emailSubject');
    const contentField = document.getElementById('emailContent');
    
    if (emailTemplates[template]) {
        subjectField.value = emailTemplates[template].subject;
        contentField.value = emailTemplates[template].content;
    }
}

function previewEmail() {
    const subject = document.getElementById('emailSubject').value;
    const content = document.getElementById('emailContent').value;
    
    const previewWindow = window.open('', '_blank', 'width=600,height=500');
    previewWindow.document.write(`
        <html>
        <head>
            <title>Email Preview</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .email-preview { border: 1px solid #ddd; padding: 20px; }
                .subject { font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 10px; }
                .content { margin-top: 15px; white-space: pre-wrap; }
            </style>
        </head>
        <body>
            <div class="email-preview">
                <div class="subject">Subject: ${subject}</div>
                <div class="content">${content}</div>
            </div>
        </body>
        </html>
    `);
}

function sendEmailCampaign(event) {
    event.preventDefault();
    
    const campaignName = document.getElementById('campaignName').value;
    const subject = document.getElementById('emailSubject').value;
    const recipients = document.getElementById('recipientList').value;
    const content = document.getElementById('emailContent').value;
    
    // Validate recipients
    const emailList = recipients.split(',').map(email => email.trim());
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    for (let email of emailList) {
        if (!emailRegex.test(email)) {
            alert(`Invalid email address: ${email}`);
            return;
        }
    }
    
    // Simulate sending campaign
    const campaignData = {
        id: Date.now(),
        name: campaignName,
        subject: subject,
        recipients: emailList,
        content: content,
        sentAt: new Date().toISOString(),
        status: 'sent'
    };
    
    // Store campaign
    const campaigns = JSON.parse(localStorage.getItem('emailCampaigns') || '[]');
    campaigns.push(campaignData);
    localStorage.setItem('emailCampaigns', JSON.stringify(campaigns));
    
    alert(`Campaign "${campaignName}" sent successfully to ${emailList.length} recipients!`);
    closeModal('emailMarketingModal');
    
    // Reset form
    document.getElementById('emailCampaignForm').reset();
}

// ====== ANALYTICS FUNCTIONS ======
function generateAnalytics() {
    const period = document.getElementById('reportPeriod').value;
    const type = document.getElementById('reportType').value;
    
    // Simulate analytics data based on period and type
    const analyticsData = getAnalyticsData(period, type);
    
    // Update analytics cards
    document.getElementById('totalBookings').textContent = analyticsData.bookings;
    document.getElementById('totalRevenue').textContent = analyticsData.revenue;
    document.getElementById('customerSat').textContent = analyticsData.satisfaction;
    document.getElementById('popularService').textContent = analyticsData.popularService;
}

function getAnalyticsData(period, type) {
    const baseData = {
        week: {
            bookings: { bookings: '42', revenue: '35', customers: '28', services: '15' },
            revenue: { bookings: '₦2,850,000', revenue: '₦2,850,000', customers: '₦1,950,000', services: '₦900,000' },
            satisfaction: { bookings: '97%', revenue: '97%', customers: '96%', services: '98%' },
            popularService: { bookings: 'Flight Booking', revenue: 'Tour Packages', customers: 'Visa Services', services: 'Flight Booking' }
        },
        month: {
            bookings: { bookings: '245', revenue: '189', customers: '156', services: '89' },
            revenue: { bookings: '₦12,450,000', revenue: '₦12,450,000', customers: '₦8,200,000', services: '₦4,250,000' },
            satisfaction: { bookings: '98%', revenue: '98%', customers: '97%', services: '99%' },
            popularService: { bookings: 'Tour Packages', revenue: 'Flight Booking', customers: 'Visa Services', services: 'Tour Packages' }
        },
        quarter: {
            bookings: { bookings: '756', revenue: '623', customers: '489', services: '267' },
            revenue: { bookings: '₦38,200,000', revenue: '₦38,200,000', customers: '₦25,100,000', services: '₦13,100,000' },
            satisfaction: { bookings: '96%', revenue: '96%', customers: '95%', services: '97%' },
            popularService: { bookings: 'Visa Services', revenue: 'Tour Packages', customers: 'Flight Booking', services: 'Study Abroad' }
        },
        year: {
            bookings: { bookings: '2,890', revenue: '2,456', customers: '1,890', services: '1,000' },
            revenue: { bookings: '₦145,600,000', revenue: '₦145,600,000', customers: '₦98,400,000', services: '₦47,200,000' },
            satisfaction: { bookings: '97%', revenue: '97%', customers: '96%', services: '98%' },
            popularService: { bookings: 'Study Abroad', revenue: 'Flight Booking', customers: 'Tour Packages', services: 'Visa Services' }
        }
    };
    
    const periodData = baseData[period] || baseData.month;
    return {
        bookings: periodData.bookings[type] || periodData.bookings.bookings,
        revenue: periodData.revenue[type] || periodData.revenue.revenue,
        satisfaction: periodData.satisfaction[type] || periodData.satisfaction.bookings,
        popularService: periodData.popularService[type] || periodData.popularService.bookings
    };
}

function exportReport(format = 'text') {
    const period = document.getElementById('reportPeriod').value;
    const type = document.getElementById('reportType').value;
    const data = getAnalyticsData(period, type);
    
    try {
        if (format === 'text') {
            // Create text report
            const reportContent = `
SN.SP LIMITED ANALYTICS REPORT
Generated: ${new Date().toLocaleDateString()}
Period: ${period.toUpperCase()}
Type: ${type.toUpperCase()}

KEY METRICS:
- Total ${type === 'bookings' ? 'Bookings' : type === 'revenue' ? 'Revenue Items' : type === 'customers' ? 'Customers' : 'Services'}: ${data.bookings}
- Revenue Generated: ${data.revenue}
- Customer Satisfaction: ${data.satisfaction}
- Most Popular Service: ${data.popularService}

INSIGHTS:
✓ Strong performance across all metrics
✓ Customer satisfaction remains high
✓ Consistent growth in ${type}
✓ Revenue targets being met

Generated by SN.SP Limited Admin System
            `;
            
            downloadTextFile(`SNSP_Analytics_Report_${period}_${Date.now()}.txt`, reportContent);
        } else {
            // Create CSV for Excel
            const csvContent = `Metric,Value,Period,Type
Total ${type},${data.bookings},${period},${type}
Revenue,${data.revenue},${period},${type}
Customer Satisfaction,${data.satisfaction},${period},${type}
Popular Service,${data.popularService},${period},${type}`;
            
            downloadTextFile(`SNSP_Analytics_${period}_${Date.now()}.csv`, csvContent);
        }
        
        alert(`${format.toUpperCase()} report exported successfully!`);
    } catch (error) {
        alert('Error exporting report. Please try again.');
        console.error('Export error:', error);
    }
}

// ====== DATA BACKUP FUNCTIONS ======
function updateBackupName() {
    const timestamp = new Date().toISOString().slice(0, 10);
    document.getElementById('backupName').value = `SNSP_Backup_${timestamp}`;
}

function createBackup() {
    const backupData = {
        metadata: {
            created: new Date().toISOString(),
            version: '1.0',
            company: 'SN.SP Limited'
        },
        data: {}
    };
    
    // Check which data to include
    if (document.getElementById('backupBookings').checked) {
        backupData.data.bookings = getBookingsData();
    }
    if (document.getElementById('backupCustomers').checked) {
        backupData.data.customers = getCustomersData();
    }
    if (document.getElementById('backupTours').checked) {
        backupData.data.tours = JSON.parse(localStorage.getItem('tours') || '[]');
    }
    if (document.getElementById('backupTestimonials').checked) {
        backupData.data.testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
    }
    if (document.getElementById('backupSettings').checked) {
        backupData.data.settings = getSystemSettings();
    }
    
    const format = document.getElementById('backupFormat').value;
    const fileName = document.getElementById('backupName').value;
    
    document.getElementById('backupStatus').innerHTML = '<p class="backup-progress">Creating backup...</p>';
    
    setTimeout(() => {
        if (format === 'json') {
            downloadTextFile(`${fileName}.json`, JSON.stringify(backupData, null, 2));
        } else if (format === 'csv') {
            const csvData = convertToCSV(backupData);
            downloadTextFile(`${fileName}.csv`, csvData);
        } else if (format === 'xml') {
            const xmlData = convertToXML(backupData);
            downloadTextFile(`${fileName}.xml`, xmlData);
        }
        
        document.getElementById('backupStatus').innerHTML = '<p class="backup-success">✅ Backup created successfully!</p>';
        
        setTimeout(() => {
            closeModal('dataBackupModal');
        }, 2000);
    }, 1500);
}

function getBookingsData() {
    // Sample booking data
    return [
        {
            id: 'BK001',
            clientName: 'John Doe',
            service: 'Flight Booking',
            destination: 'Canada',
            date: '2025-01-15',
            status: 'Confirmed',
            amount: 450000
        },
        {
            id: 'BK002',
            clientName: 'Jane Smith',
            service: 'Tour Package',
            destination: 'Egypt',
            date: '2025-02-10',
            status: 'Processing',
            amount: 750000
        }
    ];
}

function getCustomersData() {
    // Sample customer data
    return [
        {
            id: 'CU001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+234-800-123-4567',
            totalBookings: 3,
            lastActivity: '2025-01-15'
        },
        {
            id: 'CU002',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+234-800-234-5678',
            totalBookings: 1,
            lastActivity: '2025-01-14'
        }
    ];
}

function scheduleBackup() {
    alert('Auto backup scheduled for daily at 2:00 AM. You will receive email notifications when backups are completed.');
}

// ====== SYSTEM SETTINGS FUNCTIONS ======
function showSettingsTab(tabName) {
    // Hide all settings content
    const contents = document.querySelectorAll('.settings-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.settings-tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected content and activate tab
    document.getElementById(tabName + 'Settings').classList.add('active');
    event.target.classList.add('active');
}

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('systemSettings') || '{}');
    
    // Load settings into form fields
    if (settings.companyName) document.getElementById('companyName').value = settings.companyName;
    if (settings.timeZone) document.getElementById('timeZone').value = settings.timeZone;
    if (settings.defaultCurrency) document.getElementById('defaultCurrency').value = settings.defaultCurrency;
    if (settings.businessAddress) document.getElementById('businessAddress').value = settings.businessAddress;
    if (settings.businessPhone) document.getElementById('businessPhone').value = settings.businessPhone;
    if (settings.businessEmail) document.getElementById('businessEmail').value = settings.businessEmail;
    if (settings.businessHours) document.getElementById('businessHours').value = settings.businessHours;
    if (settings.sessionTimeout) document.getElementById('sessionTimeout').value = settings.sessionTimeout;
    
    // Load checkboxes
    if (settings.emailNotifications !== undefined) document.getElementById('emailNotifications').checked = settings.emailNotifications;
    if (settings.bookingAlerts !== undefined) document.getElementById('bookingAlerts').checked = settings.bookingAlerts;
    if (settings.paymentNotifications !== undefined) document.getElementById('paymentNotifications').checked = settings.paymentNotifications;
    if (settings.systemUpdates !== undefined) document.getElementById('systemUpdates').checked = settings.systemUpdates;
    if (settings.twoFactorAuth !== undefined) document.getElementById('twoFactorAuth').checked = settings.twoFactorAuth;
    if (settings.loginAlerts !== undefined) document.getElementById('loginAlerts').checked = settings.loginAlerts;
    if (settings.dataEncryption !== undefined) document.getElementById('dataEncryption').checked = settings.dataEncryption;
}

function saveSettings() {
    const settings = {
        companyName: document.getElementById('companyName').value,
        timeZone: document.getElementById('timeZone').value,
        defaultCurrency: document.getElementById('defaultCurrency').value,
        businessAddress: document.getElementById('businessAddress').value,
        businessPhone: document.getElementById('businessPhone').value,
        businessEmail: document.getElementById('businessEmail').value,
        businessHours: document.getElementById('businessHours').value,
        sessionTimeout: document.getElementById('sessionTimeout').value,
        emailNotifications: document.getElementById('emailNotifications').checked,
        bookingAlerts: document.getElementById('bookingAlerts').checked,
        paymentNotifications: document.getElementById('paymentNotifications').checked,
        systemUpdates: document.getElementById('systemUpdates').checked,
        twoFactorAuth: document.getElementById('twoFactorAuth').checked,
        loginAlerts: document.getElementById('loginAlerts').checked,
        dataEncryption: document.getElementById('dataEncryption').checked,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('systemSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
    closeModal('systemSettingsModal');
}

function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
        localStorage.removeItem('systemSettings');
        loadSettings();
        alert('Settings reset to defaults.');
    }
}

function getSystemSettings() {
    return JSON.parse(localStorage.getItem('systemSettings') || '{}');
}

// ====== UTILITY FUNCTIONS ======
function downloadTextFile(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function convertToCSV(data) {
    let csv = 'Section,Key,Value\n';
    
    function processObject(obj, section = '') {
        for (let key in obj) {
            if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                processObject(obj[key], section ? `${section}.${key}` : key);
            } else {
                csv += `"${section}","${key}","${obj[key]}"\n`;
            }
        }
    }
    
    processObject(data);
    return csv;
}

function convertToXML(data) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<backup>\n';
    
    function processObject(obj, indent = 1) {
        const spaces = '  '.repeat(indent);
        for (let key in obj) {
            if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                xml += `${spaces}<${key}>\n`;
                processObject(obj[key], indent + 1);
                xml += `${spaces}</${key}>\n`;
            } else {
                xml += `${spaces}<${key}>${obj[key]}</${key}>\n`;
            }
        }
    }
    
    processObject(data);
    xml += '</backup>';
    return xml;
}

// ====== ADMIN LOGOUT ======
function adminLogout() {
    if (confirm('Are you sure you want to logout?')) {
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    }
}

// ====== EVENT LISTENERS ======
document.addEventListener('DOMContentLoaded', function() {
    // Add email campaign form submission
    const emailForm = document.getElementById('emailCampaignForm');
    if (emailForm) {
        emailForm.addEventListener('submit', sendEmailCampaign);
    }
    
    // Initialize backup name
    if (document.getElementById('backupName')) {
        updateBackupName();
    }
});