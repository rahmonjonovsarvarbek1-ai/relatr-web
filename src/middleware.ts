import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Redirects "/" to the best locale using the Accept-Language header (fallback: en).
export default createMiddleware(routing);

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, icons, etc.).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
