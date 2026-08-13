/** Joins truthy class names: cx('card', isOpen && 'active') -> "card active". */
export function cx(...values) {
    return values.filter(Boolean).join(' ');
}
