import { LIVE_SESSIONS } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useTomorrowLabel } from '../../hooks/useTomorrowLabel.js';
import { handleImageError } from '../../utils/assets.js';
import { cx } from '../../utils/classNames.js';
import { hoverLift } from '../../utils/hoverLift.js';

export default function LiveSessions() {
    const { ref, inView } = useReveal();
    const dayLabel = useTomorrowLabel();

    return (
        <section id="live" className={cx('live-sessions', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">Upcoming Hox Live Classes</h2>

                <div className="live-grid">
                    {LIVE_SESSIONS.map((session) => (
                        <div className="live-card animate-float" key={session.title}>
                            <div className="live-image">
                                <img
                                    loading="lazy"
                                    decoding="async"
                                    src={session.image}
                                    alt={session.alt}
                                    onError={handleImageError}
                                />
                            </div>
                            <div className="live-info">
                                <h3>{session.title}</h3>
                                <p className="live-date">{`${dayLabel} • ${session.time}`}</p>
                                <button type="button" className="live-button" {...hoverLift}>
                                    Join Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
