// Single source of truth for the dates, version and contact details shown
// across all four legal pages, so they can never drift out of sync from
// one another. Bump `version` and both dates together whenever any of the
// four documents changes materially.
export const LEGAL_META = {
  entityName: "The Neighbourhood",
  effectiveDate: "August 3, 2026",
  lastUpdated: "November 25, 2026",
  version: "1.2",
  contactEmail: "founders@theneighbourhood.co.in",
  location: "Gurugram, Haryana, India",
};

// The mobile app's own Privacy Policy is a separate document from the
// four above (see LEGAL_META.version's own "bump all four together"
// rule) — it covers a different product with its own launch date, so it
// tracks its own effective date, last-updated date and version instead
// of inheriting the website's. Shares entity/contact/location since
// that's the same legal entity either way.
export const APP_LEGAL_META = {
  ...LEGAL_META,
  effectiveDate: "December 30, 2026",
  lastUpdated: "December 30, 2026",
  version: "1.0",
};
