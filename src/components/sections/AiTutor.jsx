import { AI_TUTOR, AI_TUTOR_FEATURE_GROUPS } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { cx } from '../../utils/classNames.js';
import { hoverLift } from '../../utils/hoverLift.js';
import { sendWhatsAppMessage } from '../../utils/whatsapp.js';
import FeatureGroup from '../FeatureGroup.jsx';
import HighlightList from '../HighlightList.jsx';

/** Static dashboard mockup — decorative, so it stays out of the reading order. */
function PlatformPreview() {
    return (
        <div className="ai-tutor-preview" aria-hidden="true">
            <div className="preview-glow" />
            <div className="preview-window">
                <div className="preview-dots">
                    <span />
                    <span />
                    <span />
                </div>
                <div className="preview-body">
                    <div className="preview-card preview-card-main">
                        <div className="preview-card-head">
                            <h4>AI Tutor</h4>
                            <span className="preview-status">
                                <span className="status-dot" />
                                Active
                            </span>
                        </div>
                        <div className="preview-progress">
                            <div>
                                <h5>Student progress</h5>
                                <p>Live class overview</p>
                            </div>
                            <div className="preview-chart">
                                <span style={{ height: '45%' }} />
                                <span style={{ height: '85%' }} />
                                <span style={{ height: '62%' }} />
                            </div>
                        </div>
                    </div>

                    <div className="preview-stats">
                        <div className="preview-stat">
                            <p>Students</p>
                            <strong>128</strong>
                            <span className="stat-trend">↑ 12%</span>
                        </div>
                        <div className="preview-stat">
                            <p>Completion</p>
                            <strong>94%</strong>
                            <span className="stat-bar">
                                <i style={{ width: '94%' }} />
                            </span>
                        </div>
                        <div className="preview-stat">
                            <p>Live tests</p>
                            <strong>08</strong>
                            <span className="stat-trend">Today</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function AiTutor() {
    const { ref, inView } = useReveal();

    return (
        <section id="ai-tutor" className={cx('ai-tutor', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <div className="ai-tutor-content">
                    <div className="ai-tutor-text">
                        <span className="ai-tutor-eyebrow">
                            <span className="eyebrow-dot" />
                            {AI_TUTOR.eyebrow}
                        </span>
                        <h2 className="ai-tutor-title">
                            AI <span className="gradient-text">Tutor</span>
                        </h2>
                        <p className="ai-tutor-description">{AI_TUTOR.description}</p>

                        <HighlightList items={AI_TUTOR.highlights} />

                        <div className="ai-tutor-actions">
                            <button
                                type="button"
                                className="cta-button"
                                onClick={() => sendWhatsAppMessage(AI_TUTOR.demoMessage)}
                                {...hoverLift}
                            >
                                Request Demo
                            </button>
                            <a
                                href={AI_TUTOR.projectUrl}
                                className="ai-tutor-secondary"
                                target="_blank"
                                rel="noopener"
                                aria-label="Visit the Hox AI Tutor website"
                            >
                                View Project
                            </a>
                        </div>
                    </div>

                    <PlatformPreview />
                </div>

                {/* AI Tutor Platform Feature Groups */}
                <div className="ai-tutor-features">
                    {AI_TUTOR_FEATURE_GROUPS.map((group) => (
                        <FeatureGroup key={group.title} {...group} />
                    ))}
                </div>
            </div>
        </section>
    );
}
