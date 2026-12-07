/**
 * Central portfolio configuration for Bhanuprasad L.
 */

/**
 * Direct contact links & form delivery configuration.
 *
 * CONTACT FORM DELIVERY (zero backend required):
 * To receive contact form messages directly in your inbox without opening the visitor's email client,
 * paste either:
 * - `formEndpoint`: a Formspree endpoint (e.g. "https://formspree.io/f/your_form_id"), OR
 * - `web3formsAccessKey`: a free Web3Forms access key (https://web3forms.com) bound to your email.
 * When both are empty, submitting prepares a pre-filled `mailto:` draft to `email`.
 */
export const CONTACT_CONFIG = {
  email: "bhanuprasad.0921@gmail.com",
  linkedinUrl: "https://linkedin.com/in/bhanurx100",
  githubUrl: "https://github.com/bhanurx100",
  formEndpoint: "",
  web3formsAccessKey: "",
};

/**
 * Portfolio analytics configuration.
 *
 * Paste your Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX") into `ga4MeasurementId`
 * to track live page views, resume views/downloads, and contact submissions in GA4.
 * Local browser session telemetry is always recorded in `localStorage` as a zero-config fallback.
 */
export const ANALYTICS_CONFIG = {
  ga4MeasurementId: "",
  enabled: true,
};
