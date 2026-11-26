// Thin wrapper around the Gainsight PX web SDK (window.aptrinsic).
// Safe to call even if the tag is blocked or the key is a placeholder.

const px = (...args) => {
  if (typeof window !== "undefined" && typeof window.aptrinsic === "function") {
    window.aptrinsic(...args);
  }
};

export function identifyUser({ email, firstName, lastName, plan }) {
  px(
    "identify",
    {
      id: email,
      email,
      firstName,
      lastName,
      signUpDate: Date.now(),
      plan,
    },
    { id: "tidewater-demo-account", name: "Tidewater Demo Customer" }
  );
}

// Custom events show up in PX under Analytics > Custom Events.
export function trackEvent(name, props = {}) {
  px("track", name, props);
}
