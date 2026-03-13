import { NextRequest, NextResponse } from "next/server";

function logLogoutEvent(appId: string, binding: "redirect" | "post") {
  console.info("dummyidp logout", {
    appId,
    binding,
    loggedOutAt: new Date().toISOString(),
  });
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  logLogoutEvent(params.id, "redirect");

  const url = req.nextUrl.clone();
  url.pathname = `/apps/${params.id}`;
  url.search = "";

  return NextResponse.redirect(url, 302);
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  logLogoutEvent(params.id, "post");

  const url = req.nextUrl.clone();
  url.pathname = `/apps/${params.id}`;
  url.search = "";

  return NextResponse.redirect(url, 302);
}