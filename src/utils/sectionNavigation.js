export function navigateToSection(hrefOrId) {
  const cleanId = String(hrefOrId || '').replace(/^#/, '');
  if (!cleanId) return;

  const target = document.getElementById(cleanId);
  if (target) {
    const navOffset = 76;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}
