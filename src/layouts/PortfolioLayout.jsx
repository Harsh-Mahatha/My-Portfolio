import { useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Footer from "../components/organisms/Footer";
import NavBar from "../components/organisms/NavBar";

export default function PortfolioLayout() {
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (navigation !== "POP") window.scrollTo(0, 0);
  }, [location.key, navigation]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <NavBar key={location.pathname} />
    <main id="main" className={location.pathname === "/" ? undefined : "wrap"}><Outlet /></main>
    <Footer />
  </>;
}
