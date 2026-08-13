import { COURSES } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useTilt } from '../../hooks/useTilt.js';
import { handleImageError } from '../../utils/assets.js';
import { cx } from '../../utils/classNames.js';

export default function Courses() {
    const { ref, inView, isRevealed } = useReveal({ count: COURSES.length });
    const tilt = useTilt();

    return (
        <section id="courses" className={cx('courses', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">Hox Infotech Courses</h2>

                <div className="course-grid">
                    {COURSES.map((course, index) => (
                        <div
                            key={course.title}
                            className={cx('course-card', 'animate-slide-up', isRevealed(index) && 'animate-in')}
                            {...tilt}
                        >
                            <div className="course-image">
                                <img
                                    loading="lazy"
                                    decoding="async"
                                    src={course.image}
                                    alt={course.alt}
                                    onError={handleImageError}
                                />
                                <div className="course-overlay" />
                            </div>
                            <div className="course-info">
                                <h3>{course.title}</h3>
                                <p>{course.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
