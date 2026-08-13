import { FOOTER_SECTIONS, SOCIAL_LINKS } from '../data/site.js';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {FOOTER_SECTIONS.map(({ heading, links }) => (
                        <div className="footer-section" key={heading}>
                            <h4>{heading}</h4>
                            {links.map(({ label, href }) => (
                                <a href={href} key={`${heading}-${label}`}>
                                    {label}
                                </a>
                            ))}
                        </div>
                    ))}

                    <div className="footer-section">
                        <h4>Social Media</h4>
                        <div className="social-links">
                            {SOCIAL_LINKS.map(({ label, href, ariaLabel }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel={ariaLabel ? 'noopener noreferrer me' : 'noopener noreferrer'}
                                    aria-label={ariaLabel ?? undefined}
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Hox Infotech Private Limited. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
