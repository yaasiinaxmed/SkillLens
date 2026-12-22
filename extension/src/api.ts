// Firefox and Safari expose the promise-based browser namespace.
export const api =
  (globalThis as typeof globalThis & { browser?: typeof chrome }).browser ??
  chrome;
