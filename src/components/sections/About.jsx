import { ABOUT } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { handleImageError } from '../../utils/assets.js';
import { cx } from '../../utils/classNames.js';

export default function About() {
    const { ref, inView } = useReveal();

    return (
        <section id="about" className={cx('about', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">About Hox Infotech</h2>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Empowering Innovation, Enabling Excellence</h3>
                        <p>
                            Founded with a vision to transform technology education and software development,{' '}
                            <strong>Hox Infotech</strong> stands at the forefront of innovation. We specialize in
                            delivering cutting-edge solutions across Web Development, AI &amp; Machine Learning,
                            EdTech platforms, and Mobile App Development, alongside providing premier
                            industry-ready training programs.
                        </p>
                        <p>
                            Our multidisciplinary team of experts brings real-world experience to education,
                            empowering individuals and businesses to achieve excellence through technology. We
                            believe in blending technical rigor with creativity to drive impactful digital
                            transformation.
                        </p>

                        <h3>Our Mission</h3>
                        <p>{ABOUT.mission}</p>

                        <h3>Our Values</h3>
                        <ul className="values-list">
                            {ABOUT.values.map(({ name, description }) => (
                                <li key={name}>
                                    <strong>{name}:</strong> {description}
                                </li>
                            ))}
                        </ul>

                        <h3>Why Partner With Us?</h3>
                        <ul className="features-list">
                            {ABOUT.reasons.map((reason) => (
                                <li key={reason}>✓ {reason}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="about-image">
                        <img
                            loading="lazy"
                            decoding="async"
                            src={ABOUT.image}
                            alt={ABOUT.imageAlt}
                            onError={handleImageError}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
