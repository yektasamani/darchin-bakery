import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.email !== "string" || !body.email.trim()) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();
  const source = typeof body.source === "string" ? body.source : null;

  const { error } = await getSupabase()
    .from("waitlist_subscribers")
    .upsert({ email, source }, { onConflict: "email", ignoreDuplicates: true });

  if (error) {
    console.error("Failed to insert waitlist subscriber", error);
    return NextResponse.json({ error: "Could not save signup" }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
