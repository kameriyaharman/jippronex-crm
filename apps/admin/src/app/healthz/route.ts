export const dynamic = "force-dynamic";
/** Railway healthcheck — stays up even when APP_LOCKED=true */
export function GET() { return Response.json({ ok: true }); }
