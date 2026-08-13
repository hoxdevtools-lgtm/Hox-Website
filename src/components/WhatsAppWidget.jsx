import { useEffect, useRef, useState } from 'react';
import { QUICK_MESSAGES, START_CHAT_MESSAGE } from '../data/site.js';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js';
import { cx } from '../utils/classNames.js';
import { sendWhatsAppMessage } from '../utils/whatsapp.js';
import { CloseIcon, WhatsAppIcon } from './icons.jsx';

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export default function WhatsAppWidget() {
    const [open, setOpen] = useState(false);
    const modalRef = useRef(null);

    useBodyScrollLock(open);

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };

        document.addEventListener('keydown', onKeyDown);
        modalRef.current?.querySelector(FOCUSABLE)?.focus();

        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open]);

    const send = (message) => {
        sendWhatsAppMessage(message);
        setOpen(false);
    };

    return (
        <>
            {/* Kept as a div so the CSS applies unchanged; wired up for keyboards. */}
            <div
                className="whatsapp-button"
                id="whatsappButton"
                role="button"
                tabIndex={0}
                aria-label="Chat with Hox Infotech on WhatsApp"
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
                onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return;
                    event.preventDefault();
                    setOpen(true);
                }}
            >
                <WhatsAppIcon size={30} />
            </div>

            <div
                className={cx('whatsapp-modal', open && 'active')}
                id="whatsappModal"
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="whatsappModalTitle"
                onClick={(event) => {
                    if (event.target === event.currentTarget) setOpen(false);
                }}
            >
                <div className="modal-content">
                    <div className="modal-header">
                        <div className="modal-title">
                            <WhatsAppIcon size={24} />
                            <div>
                                <h3 id="whatsappModalTitle">Chat with Hox Infotech</h3>
                                <p>We typically reply instantly</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="modal-close"
                            id="modalClose"
                            aria-label="Close chat"
                            onClick={() => setOpen(false)}
                        >
                            <CloseIcon size={24} />
                        </button>
                    </div>

                    <div className="modal-body">
                        <p>Hi there! 👋 How can we help you today? Choose a quick message or send us a custom one.</p>

                        <div className="quick-messages">
                            {QUICK_MESSAGES.map(({ label, message }) => (
                                <button
                                    type="button"
                                    className="quick-message"
                                    key={label}
                                    onClick={() => send(message)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="start-chat-button"
                            onClick={() => send(START_CHAT_MESSAGE)}
                        >
                            Start Chat on WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
