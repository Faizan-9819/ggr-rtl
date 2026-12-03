/* AR is not a translation yet: /ar is the homepage in the right-to-left
   layout with the English copy (app/ar/page.tsx). The navbar, cookie widget
   and sticky buttons use this to mirror themselves while it is open. */
export const AR_HOME = "/ar";

export const isArPath = (pathname: string | null | undefined): boolean =>
  !!pathname && (pathname === AR_HOME || pathname.startsWith(`${AR_HOME}/`));
