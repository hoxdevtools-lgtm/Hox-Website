/** The ticked feature list shared by the AI Tutor and AdoDad sections. */
export default function HighlightList({ items }) {
    return (
        <ul className="ai-tutor-list">
            {items.map((item) => (
                <li key={item}>
                    <span className="list-icon">✓</span>
                    {item}
                </li>
            ))}
        </ul>
    );
}
