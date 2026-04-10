import { NextResponse } from "next/server";

const API_BASE_URL = "https://hackathon-nuzn.onrender.com";

export async function POST(request: Request) {
  try {
    const incomingFormData = await request.formData();
    const upstreamFormData = new FormData();

    for (const [key, value] of incomingFormData.entries()) {
      upstreamFormData.append(key, value);
    }

    const upstreamResponse = await fetch(`${API_BASE_URL}/api/v1/places`, {
      method: "POST",
      body: upstreamFormData,
      cache: "no-store",
    });

    const responseText = await upstreamResponse.text();
    return new NextResponse(responseText, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type": upstreamResponse.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error("Create place proxy error", error);
    return NextResponse.json(
      {
        timestamp: new Date().toISOString(),
        status: 500,
        error: "Create place proxy failed",
        path: "/api/places",
      },
      { status: 500 },
    );
  }
}