import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { demoRequestHref } from "@/content/site-content";

function ProductPreview() {
  return (
    <div className="viewer-wrap" id="product-preview">
      <figure className="viewer-card" aria-label="Illustrative preview of the BRIDGE mammogram review interface">
        <div className="viewer-card__bar">
          <div className="viewer-card__identity"><span className="viewer-card__app">BRIDGE</span><span>Case review</span></div>
          <span className="viewer-card__status">Ready for review</span>
        </div>
        <div className="case-toolbar" aria-label="Illustrative case details">
          <span><strong>Case</strong> BR-02418</span><span><strong>View</strong> Left MLO</span><span><strong>Regions</strong> 01</span>
        </div>
        <div className="viewer-card__body">
          <div className="scan-panel" aria-hidden="true">
            <span className="scan-panel__label">Left MLO · illustrative case</span>
            <div className="mammogram" />
            <div className="roi-marker"><span>ROI 01</span></div>
            <div className="scan-tools"><span>＋</span><span>−</span><span>↻</span></div>
          </div>
          <div className="review-panel">
            <div className="review-panel__heading">
              <div><p className="review-panel__kicker">Review queue</p><h2>1 region flagged</h2></div>
              <span className="review-panel__priority">Review</span>
            </div>
            <div className="review-panel__finding">
              <div className="finding-index">01</div>
              <div><strong>Potential calcification cluster</strong><span>Upper outer region · clinician assessment required</span></div>
            </div>
            <div className="review-checklist">
              <p>Assessment checklist</p>
              <div><span className="check-box" /> Confirm region</div>
              <div><span className="check-box" /> Add clinical note</div>
              <div><span className="check-box" /> Record BI-RADS</div>
            </div>
            <div className="review-panel__export"><span>Export annotated findings</span><span aria-hidden="true">PDF ↓</span></div>
          </div>
        </div>
        <figcaption>Illustrative interface only — no patient data or diagnostic result is shown.</figcaption>
      </figure>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section className="hero" id="overview" aria-labelledby="hero-title">
        <Container className="hero__grid">
          <div className="hero__content">
            <p className="eyebrow"><span>Clinical decision support</span> Breast imaging</p>
            <h1 id="hero-title">Review mammograms with a clearer, more focused workflow.</h1>
            <p className="hero__lede">BRIDGE brings highlighted regions, structured assessment, and annotated reporting into one practical workspace—so clinicians can spend less time switching tools and more time reviewing the case.</p>
            <div className="hero__actions">
              <ButtonLink href={demoRequestHref} showArrow>Request a clinical demo</ButtonLink>
              <ButtonLink href="#workflow" variant="secondary">See how it works</ButtonLink>
            </div>
            <ul className="hero__proof" aria-label="BRIDGE workflow highlights">
              <li>Clinician-led decisions</li><li>Structured review</li><li>Export-ready findings</li>
            </ul>
          </div>
          <ProductPreview />
        </Container>
      </section>

      <section className="workflow" id="workflow" aria-labelledby="workflow-title">
        <Container>
          <div className="section-heading">
            <div><p className="section-kicker">One continuous workflow</p><h2 id="workflow-title">From image review to documented findings</h2></div>
            <p>Each step keeps the case context visible and the clinician in control.</p>
          </div>
          <ol className="workflow__steps">
            <li><span>01</span><div><h3>Review</h3><p>Open the study and inspect the relevant mammography view.</p></div></li>
            <li><span>02</span><div><h3>Assess</h3><p>Examine highlighted regions and record your clinical assessment.</p></div></li>
            <li><span>03</span><div><h3>Document</h3><p>Export annotated findings for the clinical record and next step.</p></div></li>
          </ol>
        </Container>
      </section>
    </>
  );
}
