import { CONTACT } from '../data/site.js';

/** The hello-to-curious-devs message the original script.js printed. */
export function logConsoleWelcome() {
    console.log(`
    🚀 Welcome to Hox Infotech!

    Interested in learning more about web development?
    Contact us at ${CONTACT.email} or ${CONTACT.phone}

    This website is built with modern web technologies:
    - React + Vite, prerendered to static HTML
    - CSS3 with animations and transitions
    - Responsive design for all devices
    - WhatsApp integration for easy contact
    `);
}
