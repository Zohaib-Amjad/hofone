export default function Proof() {
  return (
    <section className="proof c" id="customers" aria-label="Customers">
      <div className="proof-head">
        <h2 data-r="">Businesses already running on hof/one.</h2>
        <p data-r="">Teams solving real problems with our products, from consultancy to packaging.</p>
      </div>
      <div className="logos" data-r="">
        <div className="lband" aria-hidden="true" />
        <div className="lgrid">
          <div className="lg">
            <span className="w1">
              <i>V</i>
              {"Very "}
              <small>Consultancy</small>
            </span>
            <span className="note">Consultancy · Dubai</span>
          </div>
          <div className="lg">
            <span className="w2">
              {"Options "}
              <em>Partners</em>
            </span>
          </div>
          <div className="lg">
            <span className="w3">
              <i />
              zen’s migration
            </span>
            <span className="note">Migration services</span>
          </div>
          <div className="lg">
            <span className="w4">
              <i>Z</i>
              PACKS
            </span>
            <span className="note">Packaging</span>
          </div>
          {/* SAMPLE companies: placeholders only, replace with real customers before going live */}
          <div className="lg">
            <span className="w5">
              <i />
              Northwind
            </span>
          </div>
          <div className="lg">
            <span className="w6">
              ACME
              <b>.</b>
              CO
            </span>
          </div>
          <div className="lg">
            <span className="w7">
              <i />
              globex
            </span>
          </div>
          <div className="lg">
            <span className="w8">Initech</span>
          </div>
        </div>
      </div>
    </section>
  );
}
