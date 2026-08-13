import { HERO } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { cx } from '../../utils/classNames.js';
import { hoverLift } from '../../utils/hoverLift.js';

// The staggered entrance script.js used to apply as inline styles (index * 0.2s).
const FADE_DELAYS = ['0s', '0.2s', '0.4s', '0.6s', '0.8s', '1s'];

export default function Hero() {
    const { ref, inView } = useReveal();

    return (
        <section id="home" className={cx('hero', inView && 'animate-in')} ref={ref}>
            {/* Ambient background */}
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-decor">
                {HERO.chips.map((chip, index) => (
                    <span key={chip} className={`hero-float hero-float-${index + 1}`}>
                        {chip}
                    </span>
                ))}
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <span
                            className="hero-badge animate-fade-in-up"
                            style={{ animationDelay: FADE_DELAYS[0] }}
                        >
                            <span className="hero-badge-dot" />
                            {HERO.badge}
                        </span>

                        <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: FADE_DELAYS[1] }}>
                            {HERO.title}
                        </h1>

                        <h2
                            className="hero-subtitle animate-fade-in-up"
                            style={{ animationDelay: FADE_DELAYS[2] }}
                        >
                            {HERO.subtitle}
                        </h2>

                        <p
                            className="hero-description animate-fade-in-up"
                            style={{ animationDelay: FADE_DELAYS[3] }}
                        >
                            <strong>Hox Infotech</strong> is a technology training and software development
                            company. Learn job-ready skills from top trainers and build a portfolio of real
                            projects that gets you hired.
                        </p>

                        <div
                            className="hero-actions animate-fade-in-up"
                            style={{ animationDelay: FADE_DELAYS[4] }}
                        >
                            <button type="button" className="cta-button" {...hoverLift}>
                                Start Learning Now
                            </button>
                            <a href="#courses" className="hero-secondary">
                                Explore Courses
                            </a>
                        </div>

                        <div className="hero-stats animate-fade-in-up" style={{ animationDelay: FADE_DELAYS[5] }}>
                            {HERO.stats.map(({ value, label }) => (
                                <div className="hero-stat" key={label}>
                                    <strong>{value}</strong>
                                    <span>{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
