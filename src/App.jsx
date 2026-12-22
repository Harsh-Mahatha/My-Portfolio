import { lazy, Suspense } from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import PortfolioLayout from "./layouts/PortfolioLayout";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));

const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<PortfolioLayout />}>
    <Route index element={<HomePage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="projects" element={
      <Suspense fallback={<p role="status">Loading projects…</p>}>
        <ProjectsPage />
      </Suspense>
    } />
    <Route path="projects/:id" element={<ProjectDetailPage />} />
    <Route path="contact" element={<ContactPage />} />
  </Route>
));

export default function App() {
  return <RouterProvider router={router} />;
}
