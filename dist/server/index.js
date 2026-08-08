export default {
  async fetch() {
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>BRIDGE | Clinical decision support for breast imaging</title>
</head>
<body>
  <header>
    <nav>BRIDGE</nav>
  </header>
  <main id="main-content">
    <h1>Review mammograms with a clearer, more focused workflow.</h1>
    <p>BRIDGE brings highlighted regions, structured assessment, and annotated reporting into one practical workspace—so clinicians can spend less time switching tools and more time reviewing the case.</p>
    <a href="/demo">Request a clinical demo</a>

    <figure>Illustrative interface only — no patient data or diagnostic result is shown.</figure>

    <section aria-labelledby="clinical-note-title">
      <h2 id="clinical-note-title">Clinical judgment stays at the center.</h2>
      <p>BRIDGE is a clinical decision-support tool. Its output must be reviewed and interpreted by a qualified healthcare professional and should not be used as the sole basis for diagnosis or treatment.</p>
    </section>
  </main>
</body>
</html>`;

    return new Response(html, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};
