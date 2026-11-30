import { INTRO_MEASURE_SCRIPT } from "./introMeasure";

/** Intro: the full-bleed picture becomes the middle card on first scroll */
export default function Intro() {
  return (
    <section className="intro" id="top" aria-label="Introduction">
      {/* style and data-measured are written by the inline script below before hydration */}
      <div className="istage" suppressHydrationWarning>
        <div className="sheet" />
        <div className="after" id="after">
          <div className="t">
            <h2>Every system. One intelligence.</h2>
            <p className="sub">
              CRM, Books and HRMS share one record, so the AI sees the whole business and acts on it.
            </p>
            {" "}
            <a className="pill k" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
          </div>
          <div className="cards">
            <div className="card l" style={{ backgroundImage: "url(/img/float.webp)" }}>
              <div className="stat">
                <small>CRM</small>
                <strong>The CRM that closes with you.</strong>
                <span className="tag">Deal won · Pearl Heights</span>
                <div className="glass">
                  <i>SP</i>
                  <div>
                    <b>Spring</b>
                    <span>14 follow-ups sent overnight</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="slot" id="slot" aria-hidden="true" />
            <div className="card r" style={{ backgroundImage: "url(/img/tower.webp)" }}>
              <div className="stat">
                <small>Books</small>
                <strong>World-class accounting solution.</strong>
                <span className="tag">Invoice paid · $120K</span>
                <div className="glass">
                  <i>INV</i>
                  <div>
                    <b>INV-2201</b>
                    <span>Posted to the ledger</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="photo" id="photo" role="img" aria-label="Sculpted figure made of flowing green and gold lines">
          <div className="ph" />
        </div>
        <div className="frame" aria-hidden="true">
          <div className="stat">
            <small>Launching</small>
            <strong>Calling Copilot</strong>
            <span className="tag">Live coaching for sales teams</span>
            <div className="glass">
              <i>AR</i>
              <div>
                <b>Tip for Mike</b>
                <span>Ask Adam about the March move-in</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero">
          <h1>
            <span className="ln">
              <span>Building the next generation</span>
            </span>
            <span className="ln">
              <span>of intelligent products.</span>
            </span>
          </h1>
          <p className="sub fade" style={{ animationDelay: ".3s" }}>
            Premium AI-native software for businesses: CRM, Books and HRMS, with one communication channel called Mesh.
          </p>
          {" "}
          <a className="pill w fade" style={{ animationDelay: ".45s" }} href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: INTRO_MEASURE_SCRIPT }} />
    </section>
  );
}
