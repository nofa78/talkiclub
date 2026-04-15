// Root redirect — only reached if Cloudflare _redirects doesn't fire
// (e.g. during local dev or fallback). Uses meta refresh since static export
// does not support the redirect() helper.
export const dynamic = "force-static";

export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/" />
        <title>ta!k</title>
      </head>
      <body>
        <a href="/en/">Continue to ta!k</a>
      </body>
    </html>
  );
}
