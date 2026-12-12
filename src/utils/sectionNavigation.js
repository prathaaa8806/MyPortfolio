// Shared section navigation helper that emits a subtle crimson transition sweep
export function navigateToSection(hrefOrId) {
  const cleanId = String(hrefOrId || '').replace(/^#/, '');
  if (!cleanId) return;

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('portfolio:section-transition', {
        detail: { targetId: cleanId }
      })
    );
  }

  const target = document.getElementById(cleanId);
  if (target) {
    const navOffset = 68;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}
