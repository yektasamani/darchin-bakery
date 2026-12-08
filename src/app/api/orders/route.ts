import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import type { OrderRequestPayload } from "@/lib/orders";

function isValidPayload(body: unknown): body is OrderRequestPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;

  if (!Array.isArray(b.items) || b.items.length === 0) return false;
  if (b.fulfillment !== "pickup" && b.fulfillment !== "ship") return false;
  if (typeof b.requestedDate !== "string" || !b.requestedDate) return false;

  const contact = b.contact as Record<string, unknown> | undefined;
  if (
    !contact ||
    typeof contact.name !== "string" ||
    !contact.name.trim() ||
    typeof contact.email !== "string" ||
    !contact.email.trim()
  ) {
    return false;
  }

  if (b.fulfillment === "ship") {
    const address = b.shippingAddress as Record<string, unknown> | undefined;
    if (
      !address ||
      typeof address.line1 !== "string" ||
      !address.line1.trim() ||
      typeof address.city !== "string" ||
      !address.city.trim() ||
      typeof address.state !== "string" ||
      !address.state.trim() ||
      typeof address.zip !== "string" ||
      !address.zip.trim()
    ) {
      return false;
    }
  }

  return true;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: "Invalid order request" }, { status: 400 });
  }

  const { data, error } = await getSupabase()
    .from("orders")
    .insert({
      items: body.items,
      fulfillment: body.fulfillment,
      requested_date: body.requestedDate,
      contact: body.contact,
      shipping_address: body.shippingAddress ?? null,
      notes: body.notes ?? null,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Failed to insert order", error);
    return NextResponse.json({ error: "Could not save order" }, { status: 500 });
  }

  console.log(`New order request ${data.id} from ${body.contact.email}`);

  return NextResponse.json({ id: data.id }, { status: 201 });
}
