export default function MobileDrawer() {
  return (
    <nav className="drawer" id="drawer" aria-label="Mobile" inert>
      <button className="x" id="dx" aria-label="Close menu">×</button>
      {" "}
      <a href="#products">Products</a>
      <a href="#products">Solutions</a>
      <a href="#developers">Developers</a>
      <a href="#contact">Company</a>
      <a href="#signin">Log in</a>
      {" "}
      <a className="pill k" href="#demo">Book a demo</a>
    </nav>
  );
}
