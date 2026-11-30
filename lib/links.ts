/** Links that leave the site (http/https or mailto) use a plain <a>. */
export const isExternalHref = (href: string) =>
  /^(https?:|mailto:)/.test(href);

/** Web links open in a new tab; mailto and internal links don't. */
export const opensNewTab = (href: string) => /^https?:/.test(href);
