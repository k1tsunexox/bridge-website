import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { demoRequestHref } from "@/content/site-content";

function ProductPreview() {
  return (
    <div className="viewer-wrap" id="product-preview">
      <figure
        className="viewer-card"
        aria-label="Illustrative preview of the BRIDGE mammogram review interface"
      >
        <div className="viewer-card__bar">
          <span className="viewer-card__identity">BRIDGE review workspace</span>
          <span className="viewer-card__status">Clinician review</span>
        </div>
        <div className="viewer-card__body">
          <div className="scan-panel" aria-hidden="true">
            <span className="scan-panel__label">MLO view · illustrative case</span>
            <div className="mammogram" />
            <div className="roi-marker">
              <span>ROI 01</span>
            </div>
          </div>
          <div className="review-panel">
            <p className="review-panel__kicker">Review summary</p>
            <h2>Potential calcification cluster</h2>
            <div className="review-panel__finding">
              <strong>Region of interest 01</strong>
              <span>Upper outer region highlighted for assessment</span>
            </div>
            <div className="birads">
              <div className="birads__header">
                <span>BI-RADS-informed review</span>
                <strong>Clinician input</strong>
              </div>
              <div className="birads__scale" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="review-panel__export">
              <span>Export annotated findings</span>
              <span aria-hidden="true">PDF ↓</span>
            </div>
          </div>
        </div>
        <figcaption>
          Illustrative interface only — no patient data or diagnostic result is
          shown.
        </figcaption>
      </figure>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__content">
          <p className="eyebrow">Clinical decision support for breast imaging</p>
          <h1 id="hero-title">
            A clearer path from mammogram <em>review</em> to findings.
          </h1>
          <p className="hero__lede">
            BRIDGE helps clinicians review potential calcifications, inspect
            highlighted regions of interest, and export annotated findings in
            one focused workflow.
          </p>
          <div className="hero__actions">
            <ButtonLink href={demoRequestHref} showArrow>
              Request a clinical demo
            </ButtonLink>
            <ButtonLink href="#product-preview" variant="secondary">
              Explore the workspace
            </ButtonLink>
          </div>
          <div className="hero__proof" aria-label="BRIDGE workflow highlights">
            <span>Clinician-led review</span>
            <span>ROI visualization</span>
            <span>Annotated PDF findings</span>
          </div>
        </div>
        <ProductPreview />
      </Container>
    </section>
  );
}
