import { NextResponse } from "next/server";

export async function POST() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const now = Date.now();
    const expireTime = new Date(now + 5 * 60 * 1000).toISOString();
    const newSessionExpireTime = new Date(now + 60 * 1000).toISOString();

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/auth_tokens?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uses: 1,
          expireTime,
          newSessionExpireTime,
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Failed to mint Gemini ephemeral token:", response.status, errText);
      return NextResponse.json(
        { error: "Failed to mint ephemeral token" },
        { status: 502 }
      );
    }

    const data = await response.json();
    if (!data?.name) {
      return NextResponse.json(
        { error: "Invalid token response from Gemini" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      token: data.name,
      model: "models/gemini-2.5-flash-native-audio-latest",
    });
  } catch (error) {
    console.error("Error in /api/voice-token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
