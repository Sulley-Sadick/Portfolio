import { Suspense } from "react";
import { Route, Routes } from "react-router";

import { AppLayout } from "./shared/layouts/AppLayout";
import { PageFallback } from "./shared/ui/PageFallback";
import { lazyNamed } from "./shared/utils/lazyNamed";
import { HomePage } from "./pages/home/HomePage";

const AboutPage = lazyNamed(
  () => import("./pages/about/AboutPage"),
  "AboutPage",
);

const ContactPage = lazyNamed(
  () => import("./pages/contact/ContactPage"),
  "ContactPage",
);

const ResumePage = lazyNamed(
  () => import("./pages/resume/ResumePage"),
  "ResumePage",
);

export function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="about"
          element={
            <Suspense fallback={<PageFallback />}>
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense fallback={<PageFallback />}>
              <ContactPage />
            </Suspense>
          }
        />
        <Route
          path="resume"
          element={
            <Suspense fallback={null}>
              <ResumePage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
