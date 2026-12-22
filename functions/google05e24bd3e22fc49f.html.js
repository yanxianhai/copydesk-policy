// Preserve the exact Search Console URL despite Pages clean-URL redirects.
export function onRequest() {
  return new Response("google-site-verification: google05e24bd3e22fc49f.html", {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}
