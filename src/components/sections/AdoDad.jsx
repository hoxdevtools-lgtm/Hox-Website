import { ADODAD } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { cx } from '../../utils/classNames.js';
import { hoverLift } from '../../utils/hoverLift.js';
import { sendWhatsAppMessage } from '../../utils/whatsapp.js';
import HighlightList from '../HighlightList.jsx';

/** Static marketplace mockup — decorative, so it stays out of the reading order. */
function MarketplacePreview() {
    return (
        <div className="adodad-preview" aria-hidden="true">
            <div className="preview-glow" />
            <div className="preview-window">
                <div className="market-head">
                    <span>Marketplace</span>
                    <span className="market-live">
                        <i />
                        Live
                    </span>
                </div>

                <div className="market-grid">
                    <div className="market-col">
                        <div className="market-card market-featured">
                            <span className="market-badge">Top Pick</span>
                            <div className="market-thumb">
                                <span className="market-thumb-img" />
                                <span className="market-lines">
                                    <span />
                                    <span />
                                </span>
                            </div>
                            <p className="market-eyebrow">Featured listing</p>
                            <h4>Smart product catalog</h4>
                            <p className="market-sub">Fast browsing with vendor-ready product cards</p>
                        </div>

                        <div className="market-card market-checkout">
                            <p className="market-eyebrow">Checkout</p>
                            <h4>Cart to payment flow</h4>
                            <span className="market-progress">
                                <i />
                            </span>
                        </div>
                    </div>

                    <div className="market-col">
                        <div className="market-card market-stat">
                            <p>Orders</p>
                            <strong>1.2k</strong>
                        </div>
                        <div className="market-card market-stat market-stat-tall">
                            <p>Vendors</p>
                            <strong>48</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function AdoDad() {
    const { ref, inView } = useReveal();

    return (
        <section id="adodad" className={cx('adodad', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <div className="adodad-content">
                    <MarketplacePreview />

                    <div className="adodad-text">
                        <span className="ai-tutor-eyebrow">
                            <span className="eyebrow-dot" />
                            {ADODAD.eyebrow}
                        </span>
                        <h2 className="ai-tutor-title">
                            Ado<span className="gradient-text">Dad</span>
                        </h2>
                        <p className="ai-tutor-description">{ADODAD.description}</p>

                        <HighlightList items={ADODAD.highlights} />

                        <div className="ai-tutor-actions">
                            <button
                                type="button"
                                className="cta-button"
                                onClick={() => sendWhatsAppMessage(ADODAD.demoMessage)}
                                {...hoverLift}
                            >
                                Request Demo
                            </button>
                            <a href="#projects" className="ai-tutor-secondary">
                                View Project
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
