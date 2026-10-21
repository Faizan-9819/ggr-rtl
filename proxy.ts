import { NextResponse, type NextRequest } from "next/server";
import { translateDesignsPath } from "./app/designs/design-routes";
import { localizedHref } from "./app/i18n/locale-href";

const LOCALE_COOKIE = "NEXT_LOCALE";
const NL_PREFIX = "/nl";
const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * EN routes that have no page under app/nl yet. Their /nl/… URL is rewritten
 * to the EN page (the URL stays /nl/…), so the language switch never lands on
 * a 404. Drop an entry once its app/nl page exists.
 *
 * Empty for now: the /blog listing used to fall back here, but it now has its
 * own app/nl/blog/page.tsx so /nl/blog gets Dutch metadata.
 */
const NL_FALLBACK_TO_EN: string[] = [];
const NL_FALLBACK_TO_EN_EXACT: string[] = [];

function parseAcceptLanguage(header: string | null): "en" | "nl" | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, qStr] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: qStr ? Number(qStr) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    if (tag.startsWith("nl")) return "nl";
    if (tag.startsWith("en")) return "en";
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const startsWithNl =
    pathname === NL_PREFIX || pathname.startsWith(`${NL_PREFIX}/`);

  if (startsWithNl) {
    const enPath = pathname.slice(NL_PREFIX.length) || "/";

    // /nl/designs/… and /nl/design/… were never NL URLs — the NL designs
    // section lives at /nl/ontwerpen/… with translated industry slugs.
    const enDesigns = enPath.match(/^\/designs?(\/|$)/)
      ? translateDesignsPath(enPath, "nl")
      : null;
    if (enDesigns) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = enDesigns;
      // Permanent: these URLs will never be NL pages.
      return NextResponse.redirect(redirectUrl, 308);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", "nl");
    requestHeaders.set("x-pathname", pathname);

    // Routes with no NL page yet serve the EN page under the /nl URL.
    const response =
      NL_FALLBACK_TO_EN_EXACT.includes(enPath) ||
      NL_FALLBACK_TO_EN.some(
        (base) => enPath === base || enPath.startsWith(`${base}/`),
      )
      ? NextResponse.rewrite(new URL(`${enPath}${search}`, request.url), {
          request: { headers: requestHeaders },
        })
      : NextResponse.next({
          request: { headers: requestHeaders },
        });
    response.cookies.set(LOCALE_COOKIE, "nl", {
      path: "/",
      maxAge: ONE_YEAR,
      sameSite: "lax",
    });
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const browserLocale = parseAcceptLanguage(
    request.headers.get("accept-language"),
  );

  // Only auto-redirect on first visit (no cookie). If user has a cookie they've
  // made an explicit choice via the toggle — never override it with a redirect.
  if (!cookieLocale && browserLocale === "nl") {
    const redirectUrl = request.nextUrl.clone();
    // The same EN→NL mapping every link uses (NL slugs, designs), so this
    // lands on the current NL URL in one hop instead of an old NL slug that
    // then redirects again.
    redirectUrl.pathname = localizedHref(pathname, "nl");
    redirectUrl.search = search;
    return NextResponse.redirect(redirectUrl);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", "en");
  requestHeaders.set("x-pathname", pathname);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  if (cookieLocale !== "en") {
    response.cookies.set(LOCALE_COOKIE, "en", {
      path: "/",
      maxAge: ONE_YEAR,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|figma|favicon.ico|sitemap.xml|ensitemap.xml|nlsitemap.xml|robots.txt|llms.txt).*)",
  ],
};
