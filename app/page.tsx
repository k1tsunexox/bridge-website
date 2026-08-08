import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { Container } from "@/components/ui/container";
import { demoRequestHref } from "@/content/site-content";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <section className="clinical-note" id="clinical-use" aria-labelledby="clinical-note-title">
          <Container className="clinical-note__inner">
            <div className="clinical-note__icon" aria-hidden="true">i</div>
            <div className="clinical-note__content">
              <p className="clinical-note__label">Clinical safety</p>
              <h2 id="clinical-note-title">Clinical judgment stays at the center.</h2>
              <p>BRIDGE is a clinical decision-support tool. Its output must be reviewed and interpreted by a qualified healthcare professional and should not be used as the sole basis for diagnosis or treatment.</p>
            </div>
            <a href={demoRequestHref} className="clinical-note__link">Discuss intended use <span aria-hidden="true">→</span></a>
          </Container>
        </section>
      </main>
      <footer className="site-footer">
        <Container className="site-footer__inner">
          <p><strong>BRIDGE</strong> — Breast Review &amp; Integrated Diagnostic Gateway Environment</p>
          <p>Clinical decision support · For professional use</p>
        </Container>
      </footer>
    </>
  );
}
