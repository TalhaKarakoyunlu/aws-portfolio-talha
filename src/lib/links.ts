export const isExternal = (href: string, external?: boolean) => external ?? /^https?:\/\//.test(href);
