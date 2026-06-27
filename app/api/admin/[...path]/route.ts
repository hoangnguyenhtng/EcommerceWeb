import { auth } from "@/auth";
import prisma from "@/utils/db";
import { NextRequest, NextResponse } from "next/server";
import { apiUrl } from "@/lib/api";

async function checkAdmin() {
  const session = await auth();
  if (!session?.user?.email) return null;
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user || user.role !== "admin") return null;
  return user;
}

async function handleProxy(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const user = await checkAdmin();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { path } = await context.params;
  const targetPath = `/api/${path.join("/")}`;
  const url = new URL(req.url);
  const searchParams = url.searchParams.toString();
  const targetUrl = searchParams
    ? apiUrl(`${targetPath}?${searchParams}`)
    : apiUrl(targetPath);

  const method = req.method;
  const headers: Record<string, string> = {};

  // Copy necessary request headers
  const contentType = req.headers.get("content-type");
  if (contentType) {
    headers["content-type"] = contentType;
  }

  let body: BodyInit | undefined = undefined;
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    try {
      const cloned = req.clone();
      body = await cloned.text();
    } catch (e) {
      // Body reading failed or empty
    }
  }

  try {
    const res = await fetch(targetUrl, {
      method,
      headers,
      body,
      cache: "no-store",
    });

    const contentTypeRes = res.headers.get("content-type") || "";
    if (contentTypeRes.includes("application/json")) {
      const data = await res.json();
      return NextResponse.json(data, { status: res.status });
    } else {
      const text = await res.text();
      return new NextResponse(text, {
        status: res.status,
        headers: { "content-type": contentTypeRes },
      });
    }
  } catch (error) {
    console.error("Proxy error:", error);
    return NextResponse.json(
      { error: "Không thể kết nối đến máy chủ backend (Express)" },
      { status: 502 }
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const DELETE = handleProxy;
