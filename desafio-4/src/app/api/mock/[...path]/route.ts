import { NextRequest, NextResponse } from "next/server";

type Params = { params: Promise<{ path: string[] }> };

export async function GET(_: NextRequest, { params }: Params) {
  const { path } = await params;
  const resource = path.join("/");

  if (resource === "segments") {
    return NextResponse.json([
      { id: "seg-1", name: "Varejo" },
      { id: "seg-2", name: "Food Service" },
    ]);
  }

  if (resource === "regions") {
    return NextResponse.json([
      { id: "reg-1", name: "Sudeste" },
      { id: "reg-2", name: "Sul" },
    ]);
  }

  if (resource === "products") {
    return NextResponse.json([
      { id: "prd-1", name: "Pix" },
      { id: "prd-2", name: "Boleto" },
    ]);
  }

  return NextResponse.json({ message: "Not found" }, { status: 404 });
}

export async function POST(request: NextRequest, { params }: Params) {
  const { path } = await params;
  const resource = path.join("/");

  if (resource === "auth") {
    const body = await request.json();

    if (!body?.access_key || !body?.secret_key) {
      return NextResponse.json(
        { code: 401, message: "Unauthenticated." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      access_token: "mock-jwt-token",
      access_token_expires_in: 3600,
      refresh_token: "mock-refresh-token",
      refresh_token_expires_in: 86400,
    });
  }

  if (resource === "leads") {
    const body = await request.json();

    return NextResponse.json(
      { message: "Lead criado com sucesso (mock).", data: body },
      { status: 201 }
    );
  }

  return NextResponse.json({ message: "Not found" }, { status: 404 });
}
