import { PROJECTS } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useTilt } from '../../hooks/useTilt.js';
import { handleImageError } from '../../utils/assets.js';
import { cx } from '../../utils/classNames.js';

export default function Projects() {
    const { ref, inView, isRevealed } = useReveal({ count: PROJECTS.length });
    const tilt = useTilt();

    return (
        <section id="projects" className={cx('projects', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">Real-World Projects Built at Hox</h2>

                <div className="project-grid">
                    {PROJECTS.map((project, index) => (
                        <div
                            key={project.title}
                            className={cx('project-card', 'animate-slide-up', isRevealed(index) && 'animate-in')}
                            {...tilt}
                        >
                            <div className="project-image">
                                <img
                                    loading="lazy"
                                    decoding="async"
                                    src={project.image}
                                    alt={project.alt}
                                    onError={handleImageError}
                                />
                                <div className="project-overlay" />
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
