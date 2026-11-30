export default function MobileDrawer() {
  return (
    <nav className="drawer" id="drawer" aria-label="Mobile" inert>
      <button className="x" id="dx" aria-label="Close menu">×</button>
      {" "}
      <a href="#products">Products</a>
      <a href="#crm">Solutions</a>
      <a href="#crm-features">Developers</a>
      <a href="#contact">Company</a>
      {" "}
      <a className="pill k" href="https://calendly.com/" target="_blank" rel="noopener noreferrer">
        Book a demo
      </a>
    </nav>
  );
}
