/**
 * SYDNEY FITNESS + LIFESTYLE 
 * Technical Tracking Suite (GTM & Meta Pixel)
 */

const Tracking = {
    // Configuration
    config: {
        pixelId: 'YOUR_META_PIXEL_ID', // Replace with actual ID
        gtmId: 'YOUR_GTM_ID' // Replace with actual ID
    },

    init() {
        console.log('⚡ Tracking Suite Initialized');
        this.trackPageView();
        this.bindEvents();
    },

    // Standard PageView
    trackPageView() {
        // Meta Pixel PageView
        if (typeof fbq !== 'undefined') {
            fbq('track', 'PageView');
        }
        
        // DataLayer Push for GTM
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'virtualPageView',
            'pagePath': window.location.pathname,
            'pageTitle': document.title
        });

        // Specific ViewContent for Funnel Pages
        const path = window.location.pathname;
        if (path.includes('consultation') || path.includes('strong-start')) {
            this.trackViewContent();
        }
    },

    // ViewContent Event
    trackViewContent() {
        const contentName = document.getElementById('hero-title')?.innerText || 'Service Page';
        
        if (typeof fbq !== 'undefined') {
            fbq('track', 'ViewContent', {
                content_name: contentName,
                content_category: 'Fitness Services'
            });
        }
        
        window.dataLayer.push({
            'event': 'view_content',
            'content_name': contentName
        });
    },

    // InitiateCheckout Event (External Triggers)
    trackInitiateCheckout(productName) {
        console.log(`🚀 Tracking Event: InitiateCheckout [${productName}]`);
        
        if (typeof fbq !== 'undefined') {
            fbq('track', 'InitiateCheckout', {
                content_name: productName,
                content_category: 'Online Program'
            });
        }

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'initiate_checkout',
            'product_name': productName
        });
    },

    // Bind UI Elements to Events
    bindEvents() {
        console.log('🔗 Binding UI Event Listeners...');
        
        // Listen to all clicks to debug
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link) {
                console.log(`🖱️ User clicked: ${link.innerText || link.id} -> ${link.href}`);
            }
        });

        // Trainerize Button Listener
        const checkoutButtons = document.querySelectorAll('a[href*="trainerize.com"]');
        checkoutButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const productName = btn.getAttribute('data-product') || 'Strong Start Program';
                this.trackInitiateCheckout(productName);
            });
        });

        // Calendly Booking Listener
        window.addEventListener('message', (e) => {
            if (e.data.event && e.data.event.indexOf('calendly.event_scheduled') !== -1) {
                this.trackLead();
            }
        });
    },

    trackLead() {
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
        window.dataLayer.push({ 'event': 'lead_generated' });
    }
};

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => Tracking.init());
