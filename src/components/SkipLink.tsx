/**
 * SkipLink — Accessibility: Provides a "Skip to main content" link
 * that becomes visible on keyboard focus, allowing keyboard/screen reader
 * users to bypass repetitive navigation.
 */
export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  );
}
