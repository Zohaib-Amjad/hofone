export default function Footer() {
  return (
    <footer className="dark" id="contact">
      <div className="fgrid">
        <div>
          <svg className="logo" viewBox="0 0 641 174" aria-hidden="true" style={{ height: "24px" }}>
            <use href="#lg" />
          </svg>
          <p style={{ color: "#8E8E93", maxWidth: "260px", fontSize: "14.5px", marginTop: "16px" }}>
            Premium AI software for the problems that slow businesses down.
          </p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            <li>
              <a href="#crm">CRM</a>
            </li>
            <li>
              <a href="#products" data-s="1">Books</a>
            </li>
            <li>
              <a href="#hrms">Horizon HRMS</a>
            </li>
            <li>
              <a href="#copilot">Calling Copilot</a>
            </li>
            <li>
              <a href="#mesh">Mesh</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Solutions</h4>
          <ul>
            <li>
              <a href="#crm">Sales</a>
            </li>
            <li>
              <a href="#hrms">HR and people</a>
            </li>
            <li>
              <a href="#connected">Operations</a>
            </li>
            <li>
              <a href="#products" data-s="1">Finance</a>
            </li>
            <li>
              <a href="#demo">Custom platforms</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#products">About</a>
            </li>
            <li>
              <a href="#contact">Careers</a>
            </li>
            <li>
              <a href="#customers">Partners</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li>
              <a href="#customers">Customers</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#help">Help centre</a>
            </li>
            <li>
              <a href="#security">Security</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <span>© 2026 hof/one</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}
