import { NextResponse, type NextRequest } from "next/server";

export const config = { runtime: "nodejs", matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|logo.png).*)"] };

/** Kill switch: APP_LOCKED=true shows a "temporarily unavailable" page on every route. */
export function middleware(_req: NextRequest) {
  if (process.env.APP_LOCKED !== "true" || _req.nextUrl.pathname === "/healthz") return NextResponse.next();
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JipproBill</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#F4F6FA;color:#151833}
.c{text-align:center;padding:32px}.c img{width:120px;height:120px}h1{font-size:22px;margin:18px 0 6px}p{color:#7A7F98;margin:0}</style></head>
<body><div class="c"><img src="/logo.png" alt="JipproBill"/><h1>Temporarily unavailable</h1><p>JipproBill is not available right now. Please try again later.</p></div></body></html>`;
  return new NextResponse(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
