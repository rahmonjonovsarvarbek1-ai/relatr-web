import Link from "next/link";

// Global fallback for requests that never reach a locale (for example /missing.png).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "4rem 1rem",
        }}
      >
        <h1>404</h1>
        <p>This page could not be found.</p>
        <p>
          <Link href="/en">Relatr</Link>
        </p>
      </body>
    </html>
  );
}
