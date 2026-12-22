import { useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }
  return <header className="mast wrap" onKeyDown={closeOnEscape}>
    <Link className="brand" to="/" aria-label="Harsh Mahatha, home"><span>hm.</span> Harsh Mahatha</Link>
    <button className="menu" ref={toggle} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    <nav id="navigation" aria-label="Main navigation" className={open ? "open" : ""}>
      {["Home", "About", "Projects", "Contact"].map(label => <NavLink key={label} to={label === "Home" ? "/" : "/" + label.toLowerCase()}>{label}</NavLink>)}
    </nav>
  </header>;
}
