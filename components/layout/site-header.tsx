import { demoRequestHref, navigationItems } from "@/content/site-content";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

function Brand() {
  return (
    <a className="brand" href="#overview" aria-label="BRIDGE home">
      <span className="brand__mark" aria-hidden="true">B</span>
      <span className="brand__name">BRIDGE</span>
      <span className="brand__descriptor">Clinical imaging support</span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Brand />
        <nav className="site-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <ButtonLink className="button-link--compact site-header__cta" href={demoRequestHref} showArrow>
          Request a demo
        </ButtonLink>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">Menu</summary>
          <nav className="mobile-nav__panel" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
            <ButtonLink href={demoRequestHref} showArrow>Request a demo</ButtonLink>
          </nav>
        </details>
      </Container>
    </header>
  );
}
