import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { category, name, email, message, propertyId } = body;

  if (!name || !email || !category) {
    return NextResponse.json(
      { error: "Vyplňte všechna povinná pole." },
      { status: 400 }
    );
  }

  // TODO: Save to DB + send email via Resend
  console.log("Inquiry received:", { category, name, email, message, propertyId });

  return NextResponse.json({ success: true });
}
