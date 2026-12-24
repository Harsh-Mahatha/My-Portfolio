import { Suspense, useEffect, useLayoutEffect, useState } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { projects } from "../data/projects";
import Footer from "../components/organisms/Footer";
import NavBar from "../components/organisms/NavBar";
import Seo from "../components/atoms/Seo";
import { prepareFirstPage } from "../preloader";

function PageContent({ gallery }) {
  useEffect(prepareFirstPage, []);
  return <Outlet context={gallery} />;
}

export default function PortfolioLayout() {
  const gallery = useState(projects[0]);
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (navigation !== "POP") window.scrollTo(0, 0);
  }, [location.key, navigation]);
  return <>
    <Seo />
    <a className="skip" href="#main">Skip to content</a>
    <NavBar key={location.pathname} />
    <main id="main" className={["/", "/contact"].includes(location.pathname) ? undefined : "wrap"}>
      <Suspense fallback={<p role="status">Loading projects…</p>}>
        <PageContent gallery={gallery} />
      </Suspense>
    </main>
    <Footer />
  </>;
}
