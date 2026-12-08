import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    !body.name.trim() ||
    typeof body.email !== "string" ||
    !body.email.trim() ||
    typeof body.message !== "string" ||
    !body.message.trim()
  ) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const { data, error } = await getSupabase()
    .from("contact_messages")
    .insert({ name: body.name, email: body.email, message: body.message })
    .select("id")
    .single();

  if (error) {
    console.error("Failed to insert contact message", error);
    return NextResponse.json({ error: "Could not save message" }, { status: 500 });
  }

  console.log(`New contact message ${data.id} from ${body.email}`);

  return NextResponse.json({ id: data.id }, { status: 201 });
}
