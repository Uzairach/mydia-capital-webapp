import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Analytics component - Ready for Google Analytics or other providers
 * 
 * To enable Google Analytics:
 * 1. Get your GA4 Measurement ID (e.g., G-XXXXXXXXXX)
 * 2. Add to frontend/.env: REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 * 3. The component will automatically initialize and track page views
 * 
 * For other analytics providers (Plausible, Fathom, etc.):
 * - Add the provider's script in public/index.html, OR
 * - Modify this component to load the provider's SDK
 */

const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID;

// Initialize Google Analytics
const initGA = () => {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;

  // Check if already loaded
  if (window.gtag) return;

  // Load gtag script
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
    anonymize_ip: true,
  });
};

// Track page view
const trackPageView = (path) => {
  if (!GA_MEASUREMENT_ID || !window.gtag) return;
  
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: path,
  });
};

// Track custom event
export const trackEvent = (action, category, label, value) => {
  if (!GA_MEASUREMENT_ID || !window.gtag) return;

  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Predefined events for Mydia Capital
export const analyticsEvents = {
  // Contact form events
  contactFormStart: () => trackEvent("form_start", "contact", "contact_form"),
  contactFormSubmit: (service) => trackEvent("form_submit", "contact", service || "general"),
  
  // Calculator events
  calculatorUse: (type) => trackEvent("calculator_use", "tools", type),
  
  // Navigation events
  ctaClick: (location, destination) => trackEvent("cta_click", location, destination),
  
  // Lead events
  consultationRequest: (service) => trackEvent("consultation_request", "lead", service),
};

const Analytics = () => {
  const location = useLocation();

  // Initialize GA on mount
  useEffect(() => {
    initGA();
  }, []);

  // Track page views on route change
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null; // This component doesn't render anything
};

export default Analytics;

/**
 * SETUP INSTRUCTIONS:
 * 
 * 1. Google Analytics 4:
 *    - Create a GA4 property at https://analytics.google.com
 *    - Get your Measurement ID (starts with G-)
 *    - Add to /app/frontend/.env:
 *      REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 *    - Restart frontend: sudo supervisorctl restart frontend
 * 
 * 2. Plausible Analytics (privacy-friendly):
 *    - Add to public/index.html before </head>:
 *      <script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
 * 
 * 3. Fathom Analytics (privacy-friendly):
 *    - Add to public/index.html before </head>:
 *      <script src="https://cdn.usefathom.com/script.js" data-site="YOURSITE" defer></script>
 * 
 * 4. Custom Domain:
 *    - In Emergent: Settings > Custom Domain
 *    - Point your domain's DNS to the provided IP/CNAME
 *    - SSL will be auto-provisioned
 */
