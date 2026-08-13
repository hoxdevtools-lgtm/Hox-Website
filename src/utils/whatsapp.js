import { CONTACT } from '../data/site.js';

/** Opens a WhatsApp chat with the message pre-filled. */
export function sendWhatsAppMessage(message) {
    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
}
