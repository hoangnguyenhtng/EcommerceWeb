import { NextRequest, NextResponse } from "next/server";
import { verifyVnpayReturn } from "@/lib/vnpay";
import { apiUrl, APP_URL } from "@/lib/api";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const orderId = params.vnp_TxnRef;
  const locale = "vi";

  if (!orderId) {
    return NextResponse.redirect(`${APP_URL}/checkout?payment=failed`);
  }

  const isValid = verifyVnpayReturn(params);

  const orderRes = await fetch(apiUrl(`/api/orders/${orderId}`));
  if (orderRes.ok) {
    const order = await orderRes.json();
    await fetch(apiUrl(`/api/orders/${orderId}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...order,
        status: isValid ? "processing" : "cancelled",
        paymentStatus: isValid ? "paid" : "failed",
        transactionRef: params.vnp_TransactionNo || orderId,
      }),
    });
  }

  const redirectPath = isValid
    ? `/checkout/success?orderId=${orderId}`
    : `/checkout?payment=failed`;

  return NextResponse.redirect(`${APP_URL}${redirectPath}`);
}
