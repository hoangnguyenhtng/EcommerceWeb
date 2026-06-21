import { NextRequest, NextResponse } from "next/server";
import { apiUrl, APP_URL } from "@/lib/api";
import { localizedPath } from "@/lib/i18n-path";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { createVnpayPaymentUrl, isVnpayConfigured } from "@/lib/vnpay";
import { z } from "zod";
const checkoutSchema = z.object({
  shipping: z.object({
    name: z.string().min(1),
    lastname: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
    company: z.string().min(1),
    adress: z.string().min(1),
    apartment: z.string().min(1),
    city: z.string().min(1),
    country: z.string().min(1),
    postalCode: z.string().min(1),
    orderNotice: z.string().optional(),
  }),
  products: z.array(
    z.object({
      id: z.string(),
      quantity: z.number().int().positive(),
      price: z.number(),
      title: z.string(),
    })
  ),
  paymentMethod: z.enum(["stripe", "vnpay", "cod"]),
  locale: z.enum(["en", "vi"]).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid checkout data" }, { status: 400 });
    }

    const { shipping, products, paymentMethod, locale = "vi" } = parsed.data;
    const subtotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const total = Math.round(subtotal + subtotal / 5 + 5);
    const cancelPath = localizedPath("/checkout?cancelled=true", locale);    const orderRes = await fetch(apiUrl("/api/orders"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...shipping,
        status: paymentMethod === "cod" ? "processing" : "pending_payment",
        total,
        paymentMethod,
        paymentStatus: paymentMethod === "cod" ? "pending" : "awaiting_payment",
      }),
    });

    if (!orderRes.ok) {
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }

    const order = await orderRes.json();
    const successUrl = `${APP_URL}${localizedPath(`/checkout/success?orderId=${order.id}`, locale)}`;
    await Promise.all(
      products.map((p) =>
        fetch(apiUrl("/api/order-product"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerOrderId: order.id,
            productId: p.id,
            quantity: p.quantity,
          }),
        })
      )
    );

    if (paymentMethod === "cod") {
      return NextResponse.json({ success: true, orderId: order.id, redirectUrl: null });
    }

    if (paymentMethod === "stripe") {
      if (!isStripeConfigured()) {
        return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
      }

      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: products.map((p) => ({
          price_data: {
            currency: "usd",
            product_data: { name: p.title },
            unit_amount: p.price * 100,
          },
          quantity: p.quantity,
        })),
        metadata: { orderId: order.id },
        success_url: successUrl,
        cancel_url: `${APP_URL}${cancelPath}`,
      });
      await fetch(apiUrl(`/api/orders/${order.id}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...shipping,
          status: "pending_payment",
          total,
          paymentMethod: "stripe",
          paymentStatus: "awaiting_payment",
          paymentId: session.id,
        }),
      });

      return NextResponse.json({ redirectUrl: session.url, orderId: order.id });
    }

    if (paymentMethod === "vnpay") {
      if (!isVnpayConfigured()) {
        return NextResponse.json({ error: "VNPay not configured" }, { status: 503 });
      }

      const vndAmount = total * 25000;
      const paymentUrl = createVnpayPaymentUrl({
        amount: vndAmount,
        orderId: order.id,
        orderInfo: `Order ${order.id}`,
        locale: locale === "en" ? "en" : "vn",
        ipAddr: request.headers.get("x-forwarded-for")?.split(",")[0] || "127.0.0.1",
      });

      await fetch(apiUrl(`/api/orders/${order.id}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...shipping,
          status: "pending_payment",
          total,
          paymentMethod: "vnpay",
          paymentStatus: "awaiting_payment",
          transactionRef: order.id,
        }),
      });

      return NextResponse.json({ redirectUrl: paymentUrl, orderId: order.id });
    }

    return NextResponse.json({ error: "Unknown payment method" }, { status: 400 });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
