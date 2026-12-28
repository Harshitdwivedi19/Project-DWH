export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://dwh-tech-preview.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'DWH';
export const PERSON_NAME = 'Harshit Dwivedi';
export const PERSON_EMAIL = 'dharshit1909@gmail.com';
export const PERSON_GITHUB = 'https://github.com/Harshitdwivedi19';
export const PERSON_LINKEDIN = 'https://www.linkedin.com/in/harshitdwivedi095/';

export const DEFAULT_TITLE = 'DWH — Harshit Dwivedi | Independent Developer';
export const DEFAULT_DESCRIPTION =
  'Portfolio of Harshit Dwivedi (DWH), an independent developer based in India building digital experiences, software systems, and intelligent automation.';

export const LAST_MODIFIED = new Date('2026-12-27');

export function absoluteUrl(path = ''): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
