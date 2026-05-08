import { NextResponse, type NextRequest } from "next/server";

const LOCALE_COOKIE = "NEXT_LOCALE";
const NL_PREFIX = "/nl";
const ONE_YEAR = 60 * 60 * 24 * 365;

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

// Paths that should never auto-redirect to the /nl prefix even when the
// resolved locale is Dutch. Blog posts are English-only content, and one of
// them has a configured legacy redirect (/nl/blog/electrician-... /blog/...)
// in next.config.ts; without this guard we'd ping-pong between the two.
function isLocaleAgnostic(pathname: string): boolean {
  return /^\/blog\/[^/]+/.test(pathname);
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const startsWithNl =
    pathname === NL_PREFIX || pathname.startsWith(`${NL_PREFIX}/`);

  if (startsWithNl) {
    const stripped = pathname.slice(NL_PREFIX.length) || "/";
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = stripped;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", "nl");
    requestHeaders.set("x-pathname", pathname);

    const response = NextResponse.rewrite(rewriteUrl, {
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
  const targetLocale = cookieLocale ?? browserLocale ?? "en";

  if (targetLocale === "nl" && !isLocaleAgnostic(pathname)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname =
      `${NL_PREFIX}${pathname === "/" ? "" : pathname}` || NL_PREFIX;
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
    "/((?!api|_next/static|_next/image|figma|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
