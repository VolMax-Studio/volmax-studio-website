// Site-wide settings.
// UPWORK_URL: set to the owner's final public Upwork profile URL before publishing.
// While empty (or not a public Upwork freelancer profile URL), every Upwork card is hidden,
// so no placeholder or broken link is ever published.
export const UPWORK_URL = "";

export function hasValidUpworkUrl(url = UPWORK_URL) {
  return typeof url === 'string' && /^https:\/\/www\.upwork\.com\/freelancers\/[A-Za-z0-9_~-]+\/?$/.test(url);
}
