import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { apiUrl } from "@/lib/api";

export async function POST(request: NextRequest) {
  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      const orderRes = await fetch(apiUrl(`/api/orders/${orderId}`));
      if (orderRes.ok) {
        const order = await orderRes.json();
        await fetch(apiUrl(`/api/orders/${orderId}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...order,
            status: "processing",
            paymentStatus: "paid",
            paymentId: session.payment_intent as string,
          }),
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
