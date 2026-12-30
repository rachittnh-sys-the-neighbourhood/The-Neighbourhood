import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// "/" keeps serving the site as it's live today (the "legacy" edition —
// see .edition-legacy in index.css). /type previewed this session's
// redesign alongside it for a while; that route is retired now (see the
// retired-routes block below), but Edition itself still takes a `legacy`
// prop internally — every route below just always passes it.
const Edition = lazy(() => import("./pages/Edition.jsx"));

const TodayPage = lazy(() => import("./pages/TodayPage.jsx"));
const OneDayPage = lazy(() => import("./pages/OneDayPage.jsx"));

// The three "What we're building" pillars, each with its own indexable
// URL (see pages/PillarPage.jsx) — real, existing copy, not new content.
const PillarPage = lazy(() => import("./pages/PillarPage.jsx"));
const ChildDevelopmentPage = lazy(() => import("./pages/ChildDevelopmentPage.jsx"));
const ActivitiesPage = lazy(() => import("./pages/ActivitiesPage.jsx"));
const ActivityAgeGroupPage = lazy(() => import("./pages/ActivityAgeGroupPage.jsx"));
const EditorialPolicyPage = lazy(() => import("./pages/EditorialPolicyPage.jsx"));

// Routes with no founder-approved content yet — see ScaffoldPage.jsx.
// noindex, and intentionally left out of scripts/gen-sitemap.mjs.
const ScaffoldPage = lazy(() => import("./pages/ScaffoldPage.jsx"));

// Legal pages. Top-level routes (not per-edition), so every surface of
// the site — the main site, /today, /day — can link to one canonical
// copy.
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy.jsx"));
const AppPrivacyPolicy = lazy(() => import("./pages/legal/AppPrivacyPolicy.jsx"));
const TermsAndConditions = lazy(() => import("./pages/legal/TermsAndConditions.jsx"));
const CookiePolicy = lazy(() => import("./pages/legal/CookiePolicy.jsx"));
const Disclaimer = lazy(() => import("./pages/legal/Disclaimer.jsx"));

const page = (element) => <Suspense fallback={null}>{element}</Suspense>;

export default function App() {
  return (
    <Routes>
      {/* The live site. Story, values and contact used to be their own
          routes; they're sections on one merged /about page now, so the
          nav's "About Us" dropdown can link straight to each. */}
      <Route path="/" element={page(<Edition legacy page="home" />)} />
      <Route path="/about" element={page(<Edition legacy page="about" />)} />
      <Route path="/faq" element={page(<Edition legacy page="faq" />)} />

      {/* Product surfaces. */}
      <Route path="/today" element={page(<TodayPage />)} />
      <Route path="/day" element={page(<OneDayPage />)} />

      {/* The three pillars — real existing copy, own indexable URL each. */}
      <Route path="/parenting-app" element={page(<PillarPage slug="parenting-app" />)} />
      <Route
        path="/parenting-community"
        element={page(<PillarPage slug="parenting-community" />)}
      />
      <Route
        path="/parenting-space-gurugram"
        element={page(<PillarPage slug="parenting-space-gurugram" />)}
      />
      <Route path="/child-development" element={page(<ChildDevelopmentPage />)} />
      <Route path="/activities" element={page(<ActivitiesPage />)} />
      <Route path="/activities/:ageGroup" element={page(<ActivityAgeGroupPage />)} />
      <Route path="/editorial-policy" element={page(<EditorialPolicyPage />)} />

      {/* No founder-approved content yet — noindex, excluded from the
          sitemap (see ScaffoldPage.jsx and scripts/gen-sitemap.mjs). */}
      <Route
        path="/workshops"
        element={page(
          <ScaffoldPage
            title="Workshops"
            description="Hands-on sessions for parents and children, coming to The Neighbourhood."
          />
        )}
      />
      <Route
        path="/nutrition"
        element={page(
          <ScaffoldPage
            title="Nutrition"
            description="Nutrition guidance for children aged 0–7, coming to The Neighbourhood."
          />
        )}
      />
      <Route
        path="/fatherhood"
        element={page(
          <ScaffoldPage
            title="Fatherhood"
            description="Guidance for fathers navigating the first years of parenting, coming to The Neighbourhood."
          />
        )}
      />
      <Route
        path="/parent-guides"
        element={page(
          <ScaffoldPage
            title="Parent guides"
            description="In-depth guides for parents of children aged 0–7, coming to The Neighbourhood."
          />
        )}
      />

      {/* Legal. */}
      <Route path="/privacy-policy" element={page(<PrivacyPolicy />)} />
      <Route path="/app-privacy-policy" element={page(<AppPrivacyPolicy />)} />
      <Route path="/terms-and-conditions" element={page(<TermsAndConditions />)} />
      <Route path="/cookie-policy" element={page(<CookiePolicy />)} />
      <Route path="/disclaimer" element={page(<Disclaimer />)} />

      {/* Retired routes. /v2 and /reference were briefly live, so they
          point somewhere useful rather than 404ing. Both used to land on
          /type; that route is gone too now, so they go straight to the
          live site instead of bouncing through it. */}
      <Route path="/v2" element={<Navigate to="/" replace />} />
      <Route path="/v2/story" element={<Navigate to="/about#story" replace />} />
      <Route path="/v2/values" element={<Navigate to="/about#values" replace />} />
      <Route path="/v2/faq" element={<Navigate to="/faq" replace />} />
      <Route path="/reference/*" element={<Navigate to="/" replace />} />

      {/* Legacy redirects. */}
      <Route path="/next" element={<Navigate to="/" replace />} />
      <Route path="/next/story" element={<Navigate to="/about#story" replace />} />
      <Route path="/next/values" element={<Navigate to="/about#values" replace />} />
      <Route path="/next/faq" element={<Navigate to="/faq" replace />} />
      <Route path="/v1" element={<Navigate to="/" replace />} />
      <Route path="/v3" element={<Navigate to="/" replace />} />
      <Route path="/type" element={<Navigate to="/" replace />} />
      <Route path="/type/story" element={<Navigate to="/about#story" replace />} />
      <Route path="/type/values" element={<Navigate to="/about#values" replace />} />
      <Route path="/type/faq" element={<Navigate to="/faq" replace />} />

      {/* /story and /values were their own routes; now sections on
          /about (see the live-site block above). */}
      <Route path="/story" element={<Navigate to="/about#story" replace />} />
      <Route path="/values" element={<Navigate to="/about#values" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
