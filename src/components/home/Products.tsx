/** Products: product nav on the left, glass card per product, full-bleed scene behind */
export default function Products() {
  return (
    <section className="scenes" id="products" aria-label="Products">
      <div className="sc-bg on" style={{ backgroundImage: "url(/img/avenue.jpg)", backgroundPosition: "50% 38%" }} />
      <div className="sc-bg" style={{ backgroundImage: "url(/img/glow.jpg)", backgroundPosition: "50% 32%" }} />
      <div className="sc-bg gr g1" />
      <div className="sc-bg gr g2" />
      <div className="sc-bg gr g3" />
      <div className="sc-wrap">
        <div className="sc-left">
          <div className="sc-head">
            <h2 data-r="">The whole business, on one record.</h2>
            <p className="sub" data-r="">Start with one product. Each gets smarter beside the others.</p>
          </div>
          <div className="toggles glass" role="group" aria-label="Choose a product" data-r="">
            <button className="tg" aria-pressed="true">
              CRM
              <span className="bar">
                <i />
              </span>
            </button>
            {" "}
            <button className="tg" aria-pressed="false">
              Books
              <span className="bar">
                <i />
              </span>
            </button>
            {" "}
            <button className="tg" aria-pressed="false">
              HRMS
              <span className="bar">
                <i />
              </span>
            </button>
            {" "}
            <button className="tg" aria-pressed="false">
              Mesh
              <span className="bar">
                <i />
              </span>
            </button>
            {" "}
            <button className="tg" aria-pressed="false">
              Calling Copilot
              <span className="new">New</span>
              <span className="bar">
                <i />
              </span>
            </button>
          </div>
          <div className="sc-cards" data-r="">
            <div className="sc-card glass on">
              <span className="eb">CRM with Spring</span>
              <h3>The CRM that closes with you.</h3>
              <p>Spring, the AI agent, follows up within the permissions you set and shows its work.</p>
              <div className="mini">
                <div>
                  Follow-ups sent overnight
                  <b>14</b>
                </div>
                <div>
                  Meetings booked
                  <b>3</b>
                </div>
                <div>
                  Tasks for owners
                  <b>6</b>
                </div>
              </div>
              <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
            </div>
            <div className="sc-card glass">
              <span className="eb">Books</span>
              <h3>World-class accounting solution.</h3>
              <p>
                Invoices and payments post to a double-entry ledger as they happen. Month-end is a review, not a rebuild.
              </p>
              <div className="mini">
                <div>
                  Bank
                  <b>Dr $120,000</b>
                </div>
                <div>
                  Accounts receivable
                  <b>Cr $120,000</b>
                </div>
                <div style={{ color: "#B9F6CA" }}>
                  Balanced
                  <b>✓</b>
                </div>
              </div>
              <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
            </div>
            <div className="sc-card glass">
              <span className="eb">Horizon HRMS</span>
              <h3>Fair time. Accurate pay.</h3>
              <p>
                Attendance is recorded at the clock and leave policy applied as it happens, so payroll starts from facts.
              </p>
              <div className="big" id="tick">1:38:12</div>
              <div className="mini">
                <div>
                  On time this month
                  <b>96%</b>
                </div>
              </div>
              <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
            </div>
            <div className="sc-card glass">
              <span className="eb">Mesh</span>
              <h3>One communication channel.</h3>
              <p>
                WhatsApp, Instagram, Messenger and web chat sync into one inbox, and every thread sits on the customer’s record.
              </p>
              <div className="mini">
                <div>
                  All conversations
                  <b>28</b>
                </div>
                <div>
                  WhatsApp
                  <b>17</b>
                </div>
                <div>
                  Instagram and Messenger
                  <b>11</b>
                </div>
              </div>
              <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
            </div>
            <div className="sc-card glass">
              <span className="eb">
                {"Calling Copilot "}
                <span className="new">New</span>
              </span>
              <h3>Live coaching for sales teams.</h3>
              <p>
                It listens to the call, coaches your rep in the moment, then writes the notes and updates the deal.
              </p>
              <div className="tip">
                <i>AR</i>
                <div>
                  <b>Tip for Mike, live</b>
                  Ask Adam about the March move-in
                </div>
              </div>
              <div className="mini">
                <div>
                  Key moments noted
                  <b>3</b>
                </div>
                <div>
                  Deal moved to
                  <b>Proposal</b>
                </div>
              </div>
              <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">Book a demo</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
