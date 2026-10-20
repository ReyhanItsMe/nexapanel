/**
 * Merge class names conditionally.
 * @param {...(string|false|undefined|null)} classes
 * @returns {string}
 */
export function cn(...classes) { return classes.filter(Boolean).join(' ') }
