import { SERVICES } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useTilt } from '../../hooks/useTilt.js';
import { cx } from '../../utils/classNames.js';
import { ServiceIcon } from '../icons.jsx';

export default function Services() {
    const { ref, inView, isRevealed } = useReveal({ count: SERVICES.length });
    const tilt = useTilt();

    return (
        <section id="services" className={cx('services', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">Hox Infotech Services</h2>

                <div className="services-grid">
                    {SERVICES.map((service, index) => (
                        <div
                            key={service.title}
                            className={cx('service-card', 'animate-slide-up', isRevealed(index) && 'animate-in')}
                            {...tilt}
                        >
                            <div className="service-icon">
                                <ServiceIcon name={service.icon} />
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
