import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { propertyId, name, email, date } = body;

  if (!propertyId || !name || !email || !date) {
    return NextResponse.json(
      { error: "Vyplňte všechna povinná pole." },
      { status: 400 }
    );
  }

  // TODO: Save to DB + send confirmation email via Resend
  console.log("Reservation received:", body);

  return NextResponse.json({ success: true });
}
