import { NextRequest, NextResponse } from "next/server";
import { acmeClient } from "@/lib/server/acme-client";

type Params = { params: Promise<{ path: string[] }> };

export async function GET(_: NextRequest, { params }: Params) {
  try {
    const { path } = await params;
    const data = await acmeClient.get(`/${path.join("/")}`);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Upstream error", error });
  }
}

export async function POST(request: NextRequest, { params }: Params) {
  try {
    const { path } = await params;
    const body = await request.json();
    const data = await acmeClient.post(`/${path.join("/")}`, body);
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Upstream error", error }, { status: 502 });
  }
}