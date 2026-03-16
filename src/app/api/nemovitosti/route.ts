import { NextResponse } from "next/server";
import { properties } from "@/lib/properties";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const district = searchParams.get("district");
  const disposition = searchParams.get("disposition");

  let filtered = properties.filter((p) => p.isActive);

  if (type) {
    filtered = filtered.filter((p) => p.type === type);
  }
  if (district) {
    const districts = district.split(",");
    filtered = filtered.filter((p) => districts.includes(p.district));
  }
  if (disposition) {
    const dispositions = disposition.split(",");
    filtered = filtered.filter((p) => dispositions.includes(p.disposition));
  }

  return NextResponse.json(filtered);
}
