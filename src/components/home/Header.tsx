export default function Header() {
  return (
    <header className="hdr" id="hdr">
      <div className="nav">
        <a href="#top" aria-label="hof/one home">
          <svg className="logo" viewBox="0 0 641 174" role="img" aria-label="hof/one">
            <use href="#lg" />
          </svg>
        </a>
        {" "}
        <ul className="menu">
          <li>
            <button className="top" aria-expanded="false" aria-controls="m-prod">
              Products
              <svg>
                <use href="#chev" />
              </svg>
            </button>
            {" "}
            <div className="panel" id="m-prod">
              <a href="#crm">
                <b>CRM with Spring</b>
                <span>Leads, deals and an AI agent that follows up</span>
              </a>
              {" "}
              <a href="#products" data-s="1">
                <b>Books</b>
                <span>A ledger that posts from the source</span>
              </a>
              {" "}
              <a href="#hrms">
                <b>Horizon HRMS</b>
                <span>Attendance, leave and the time clock</span>
              </a>
              {" "}
              <a href="#copilot">
                <b>Calling Copilot</b>
                <span>Coaching and notes on every sales call</span>
              </a>
              {" "}
              <a href="#mesh">
                <b>Mesh</b>
                <span>Where all your communication syncs</span>
              </a>
              {" "}
              <a href="#demo">
                <b>Custom platforms</b>
                <span>AI software built around your process</span>
              </a>
              {" "}
              <a href="#demo">
                <b>SEO</b>
                <span>Rank higher on search and get found by buyers</span>
              </a>
              {" "}
              <a href="#demo">
                <b>Ad Management</b>
                <span>Google and Meta campaigns run for results</span>
              </a>
            </div>
          </li>
          <li>
            <button className="top" aria-expanded="false" aria-controls="m-sol">
              Solutions
              <svg>
                <use href="#chev" />
              </svg>
            </button>
            {" "}
            <div className="panel one" id="m-sol">
              <a href="#crm">
                <b>Sales</b>
              </a>
              <a href="#hrms">
                <b>HR and people</b>
              </a>
              <a href="#connected">
                <b>Operations</b>
              </a>
              <a href="#products" data-s="1">
                <b>Finance</b>
              </a>
              <a href="#customers">
                <b>Founders</b>
              </a>
            </div>
          </li>
          <li>
            <a className="top" href="#crm-features">Developers</a>
          </li>
          <li>
            <button className="top" aria-expanded="false" aria-controls="m-co">
              Company
              <svg>
                <use href="#chev" />
              </svg>
            </button>
            {" "}
            <div className="panel one" id="m-co">
              <a href="#products">
                <b>About</b>
              </a>
              <a href="#contact">
                <b>Careers</b>
              </a>
              <a href="#customers">
                <b>Partners</b>
              </a>
              <a href="#contact">
                <b>Contact</b>
              </a>
            </div>
          </li>
        </ul>
        <div className="right">
          <a className="pill w" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">
            Book a demo
          </a>
        </div>
        {" "}
        <button className="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
          <svg viewBox="0 0 24 24">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
