import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { NextResponse } from "next/server"

const LANGUAGE_COOKIE = "chamby_lang"
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

// El primer idioma que pide el navegador, en dos letras.
function preferredLanguage(req) {
  const header = req.headers.get("accept-language") || ""
  return header.split(",")[0].trim().slice(0, 2).toLowerCase()
}

// Edge-compatible configuration for middleware (without EmailProvider and MongoDB adapter)
// When using NextAuth.js in middleware, you need to use the edge-compatible configuration
// This is because the middleware runs in an edge environment, and the EmailProvider is not compatible with edge environments
// The MongoDB adapter is also not compatible with edge environments, so we need to use the edge-compatible configuration
const { auth } = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
})

export default auth(async function middleware(req) {
  const { pathname, searchParams } = req.nextUrl

  // Solo la portada decide idioma: "/" es inglés y "/es" es español.
  if (pathname !== "/") return

  // El enlace "English" de la versión en español manda ?lang=en: se recuerda la elección.
  if (searchParams.get("lang") === "en") {
    const homeUrl = req.nextUrl.clone()
    homeUrl.search = ""
    const response = NextResponse.redirect(homeUrl)
    response.cookies.set(LANGUAGE_COOKIE, "en", { maxAge: ONE_YEAR_SECONDS, path: "/" })
    return response
  }

  const chosenLanguage = req.cookies.get(LANGUAGE_COOKIE)?.value
  if (!chosenLanguage && preferredLanguage(req) === "es") {
    const spanishUrl = req.nextUrl.clone()
    spanishUrl.pathname = "/es"
    return NextResponse.redirect(spanishUrl)
  }
})

// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
} 