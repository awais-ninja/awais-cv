export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

export function isLinkedInConfigured(url) {
  return Boolean(url) && url !== "ADD_LINKEDIN_URL";
}

export function isExternalUrl(url) {
  return Boolean(url) && /^https?:\/\//i.test(url);
}
