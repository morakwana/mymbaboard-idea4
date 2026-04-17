// ============================================
// MYMBA BOARD - Main JavaScript
// ============================================

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initMobileMenu();
    initModal();
    initFormHandlers();
    initWhatsAppButton();
    loadBossMomsProgress();
    
});

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuBtn) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// ============================================
// Modal Sign-up Form
// ============================================
function initModal() {
    const modal = document.getElementById('signupModal');
    const openBtn = document.getElementById('openSignupModal');
    const closeBtn = document.querySelector('.close');
    
    if(openBtn) {
        openBtn.addEventListener('click', function() {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
    
    if(closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if(e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// ============================================
// Form Handlers
// ============================================
function initFormHandlers() {
    
    // Sign-up Form Handler
    const signupForm = document.getElementById('signupForm');
    if(signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                full_name: document.getElementById('full_name')?.value,
                email: document.getElementById('email')?.value,
                whatsapp: document.getElementById('whatsapp')?.value,
                business_name: document.getElementById('business_name')?.value,
                monthly_turnover: document.getElementById('monthly_turnover')?.value,
                campaign: getCampaignFromURL()
            };
            
            // Validate
            if(!formData.full_name || !formData.email || !formData.whatsapp) {
                showAlert('Please fill in all required fields', 'error', 'signupAlert');
                return;
            }
            
            // Submit to WordPress (or store locally for demo)
            submitSignupForm(formData);
        });
    }
    
    // Funding Application Form Handler
    const fundingForm = document.getElementById('fundingForm');
    if(fundingForm) {
        fundingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                business_name: document.getElementById('funding_business_name')?.value,
                owner_name: document.getElementById('owner_name')?.value,
                email: document.getElementById('funding_email')?.value,
                whatsapp: document.getElementById('funding_whatsapp')?.value,
                turnover: document.getElementById('turnover')?.value,
                employees: document.getElementById('employees')?.value,
                challenge: document.getElementById('challenge')?.value,
                description: document.getElementById('description')?.value
            };
            
            // Validate
            if(!formData.business_name || !formData.email) {
                showAlert('Please fill in all required fields', 'error', 'fundingAlert');
                return;
            }
            
            submitFundingForm(formData);
        });
    }
    
    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('contact_name')?.value,
                email: document.getElementById('contact_email')?.value,
                message: document.getElementById('message')?.value
            };
            
            if(!formData.name || !formData.email || !formData.message) {
                showAlert('Please fill in all fields', 'error', 'contactAlert');
                return;
            }
            
            submitContactForm(formData);
        });
    }
}

// Submit to WordPress REST API (or store locally for demo)
async function submitSignupForm(data) {
    // For demo purposes, store in localStorage
    let clients = JSON.parse(localStorage.getItem('mymbaboard_clients') || '[]');
    clients.push({
        ...data,
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('mymbaboard_clients', JSON.stringify(clients));
    
    // Update Boss Moms count if applicable
    if(data.campaign === 'bossmoms') {
        updateBossMomsCount();
    }
    
    // Show success message
    showAlert('Success! Check your email and WhatsApp for next steps.', 'success', 'signupAlert');
    
    // Redirect to Stripe payment (simulated)
    setTimeout(() => {
        window.location.href = 'https://buy.stripe.com/your-payment-link';
    }, 2000);
}

async function submitFundingForm(data) {
    let applications = JSON.parse(localStorage.getItem('mymbaboard_applications') || '[]');
    applications.push({
        ...data,
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('mymbaboard_applications', JSON.stringify(applications));
    
    showAlert('Application submitted! We\'ll respond within 48 hours.', 'success', 'fundingAlert');
    
    setTimeout(() => {
        document.getElementById('fundingForm')?.reset();
    }, 2000);
}

async function submitContactForm(data) {
    showAlert('Message sent! We\'ll get back to you soon.', 'success', 'contactAlert');
    document.getElementById('contactForm')?.reset();
}

// ============================================
// Boss Moms Progress Bar
// ============================================
function loadBossMomsProgress() {
    const progressBar = document.getElementById('bossMomsProgress');
    const progressCount = document.getElementById('progressCount');
    
    if(progressBar && progressCount) {
        // Get count from localStorage or API
        let count = parseInt(localStorage.getItem('bossmoms_count') || '0');
        
        // For demo, simulate some sign-ups
        // In production, fetch from WordPress REST API: /wp-json/mymbaboard/v1/bossmoms-count
        
        updateProgressDisplay(count, progressBar, progressCount);
    }
}

function updateBossMomsCount() {
    let count = parseInt(localStorage.getItem('bossmoms_count') || '0');
    count++;
    localStorage.setItem('bossmoms_count', count);
    
    const progressBar = document.getElementById('bossMomsProgress');
    const progressCount = document.getElementById('progressCount');
    
    if(progressBar && progressCount) {
        updateProgressDisplay(count, progressBar, progressCount);
    }
}

function updateProgressDisplay(count, progressBar, progressCount) {
    const percent = (count / 100) * 100;
    progressBar.style.width = percent + '%';
    progressBar.innerText = percent > 10 ? Math.floor(percent) + '%' : '';
    progressCount.innerText = `Already joined: ${count}/100`;
    
    if(count >= 100) {
        progressBar.style.background = 'linear-gradient(90deg, #27ae60, #2ecc71)';
        showAlert('🎉 Goal reached! The special is now unlocked for everyone! 🎉', 'success', null);
    }
}

// ============================================
// Load Businesses for Funding
// ============================================
function loadBusinessesForFunding() {
    const businessesGrid = document.querySelector('.businesses-grid');
    
    if(businessesGrid) {
        // Sample businesses (in production, fetch from WordPress CPT)
        const businesses = getSampleBusinesses();
        
        businessesGrid.innerHTML = businesses.map(business => `
            <div class="business-card">
                <h3>${business.icon} ${business.name}</h3>
                <p class="business-detail">${business.turnover} · ${business.age}</p>
                <p class="business-detail">${business.description}</p>
                <p class="business-challenge">Needs: ${business.needs}</p>
                <a href="${business.paymentLink}" class="btn-fund">
                    💰 FUND FOR 3 MONTHS – R5,664
                </a>
            </div>
        `).join('');
    }
}

function getSampleBusinesses() {
    return [
        {
            icon: '🪠',
            name: 'Johnny\'s Plumbing',
            turnover: 'R15k/month',
            age: '8 months old',
            description: 'Reliable plumbing services in Soweto',
            needs: 'website + SARS compliance',
            paymentLink: 'https://buy.stripe.com/fund-johnny'
        },
        {
            icon: '🧵',
            name: 'Thandi\'s Textiles',
            turnover: 'R12k/month',
            age: '5 months old',
            description: 'Handmade fabrics and traditional wear',
            needs: 'invoicing + HR',
            paymentLink: 'https://buy.stripe.com/fund-thandi'
        },
        {
            icon: '🍲',
            name: 'Boniswa\'s Catering',
            turnover: 'R22k/month',
            age: '14 months old',
            description: 'Event catering and meal prep',
            needs: 'marketing + CRM',
            paymentLink: 'https://buy.stripe.com/fund-boniswa'
        }
    ];
}

// ============================================
// WhatsApp Button
// ============================================
function initWhatsAppButton() {
    // WhatsApp button is static HTML, no initialization needed
    // Auto-reply will be handled by WhatsApp Business API
}

// ============================================
// Helper Functions
// ============================================
function getCampaignFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('campaign') || 'direct';
}

function showAlert(message, type, alertElementId) {
    let alertContainer;
    
    if(alertElementId) {
        alertContainer = document.getElementById(alertElementId);
    } else {
        // Create temporary alert
        alertContainer = document.createElement('div');
        alertContainer.className = `alert ${type}`;
        alertContainer.style.position = 'fixed';
        alertContainer.style.top = '20px';
        alertContainer.style.right = '20px';
        alertContainer.style.zIndex = '3000';
        alertContainer.style.maxWidth = '300px';
        document.body.appendChild(alertContainer);
    }
    
    if(alertContainer) {
        alertContainer.className = `alert ${type}`;
        alertContainer.innerHTML = message;
        alertContainer.style.display = 'block';
        
        setTimeout(() => {
            alertContainer.style.display = 'none';
            if(!alertElementId && alertContainer.parentNode) {
                alertContainer.parentNode.removeChild(alertContainer);
            }
        }, 5000);
    }
}

// Load businesses on funding page
if(document.querySelector('.businesses-grid')) {
    loadBusinessesForFunding();
}