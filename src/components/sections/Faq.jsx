import { FAQS } from '../../data/faqs.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import { cx } from '../../utils/classNames.js';

/** Mirrors the FAQPage structured data in index.html — keep the two in sync. */
export default function Faq() {
    const { ref, inView } = useReveal();

    return (
        <section id="faq" className={cx('faq', inView && 'animate-in')} ref={ref}>
            <div className="container">
                <h2 className="section-title">Hox Infotech — Frequently Asked Questions</h2>

                <div className="faq-list">
                    {FAQS.map(({ question, answer }) => (
                        <details className="faq-item" key={question}>
                            <summary>{question}</summary>
                            {answer}
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
