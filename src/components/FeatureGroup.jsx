import { useReveal } from '../hooks/useReveal.js';
import { cx } from '../utils/classNames.js';

const STAGGER_STEP_MS = 90;

/** One titled block of feature cards, revealed item by item on scroll. */
export default function FeatureGroup({ eyebrow, title, description, items, narrow = false, accent = false }) {
    const { ref, isRevealed } = useReveal({ count: items.length, step: STAGGER_STEP_MS });

    return (
        <div className="feature-group" ref={ref}>
            <div className="feature-group-head">
                <span className="feature-group-eyebrow">{eyebrow}</span>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>

            <div className={cx('feature-grid', narrow && 'feature-grid-3')}>
                {items.map((item, index) => (
                    <div
                        key={item.title}
                        className={cx(
                            'feature-item',
                            accent && 'feature-item-accent',
                            isRevealed(index) && 'animate-in',
                        )}
                    >
                        <span className="feature-icon">{item.icon}</span>
                        <div className="feature-text">
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
