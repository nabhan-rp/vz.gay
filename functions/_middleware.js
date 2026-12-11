export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  const host = url.hostname;
  const viaProxy = req.headers.get("X-Proxy-Origin") === "vz-wildcard-proxy";

  // Allow internal Service Binding RPC routes to reach their secret-protected handler
  if (url.pathname.startsWith("/internal/v1/")) {
    return context.next();
  }

  if (host.endsWith(".pages.dev") && !viaProxy) {
    return new Response("Not Found", { status: 404 });
  }

  return context.next();
}
