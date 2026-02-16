import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { token, secretKey } = await request.json();

    if (!token || !secretKey) {
      return NextResponse.json(
        { success: false, message: "Missing token or secret key" },
        { status: 400 }
      );
    }

    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

    const response = await fetch(verifyUrl, { method: "POST" });
    const data = await response.json();

    if (data.success && data.score >= 0.5) {
      return NextResponse.json({ success: true, score: data.score });
    }

    return NextResponse.json(
      { success: false, message: "reCAPTCHA verification failed", score: data.score },
      { status: 400 }
    );

  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
