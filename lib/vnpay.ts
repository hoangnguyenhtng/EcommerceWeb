import crypto from "crypto";
import { APP_URL } from "./api";

export function isVnpayConfigured() {
  return Boolean(
    process.env.VNPAY_TMN_CODE && process.env.VNPAY_HASH_SECRET
  );
}

function sortObject(obj: Record<string, string>) {
  return Object.keys(obj)
    .sort()
    .reduce(
      (acc, key) => {
        acc[key] = obj[key];
        return acc;
      },
      {} as Record<string, string>
    );
}

export function createVnpayPaymentUrl(params: {
  amount: number;
  orderId: string;
  orderInfo: string;
  locale?: "vn" | "en";
  ipAddr?: string;
}) {
  const tmnCode = process.env.VNPAY_TMN_CODE!;
  const hashSecret = process.env.VNPAY_HASH_SECRET!;
  const vnpUrl =
    process.env.VNPAY_URL || "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";

  const date = new Date();
  const createDate = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
    String(date.getHours()).padStart(2, "0"),
    String(date.getMinutes()).padStart(2, "0"),
    String(date.getSeconds()).padStart(2, "0"),
  ].join("");

  const vnpParams: Record<string, string> = {
    vnp_Version: "2.1.0",
    vnp_Command: "pay",
    vnp_TmnCode: tmnCode,
    vnp_Amount: String(params.amount * 100),
    vnp_CurrCode: "VND",
    vnp_TxnRef: params.orderId,
    vnp_OrderInfo: params.orderInfo,
    vnp_OrderType: "other",
    vnp_Locale: params.locale === "en" ? "en" : "vn",
    vnp_ReturnUrl: `${APP_URL}/api/payments/vnpay/return`,
    vnp_IpAddr: params.ipAddr || "127.0.0.1",
    vnp_CreateDate: createDate,
  };

  const sorted = sortObject(vnpParams);
  const signData = new URLSearchParams(sorted).toString();
  const secureHash = crypto
    .createHmac("sha512", hashSecret)
    .update(Buffer.from(signData, "utf-8"))
    .digest("hex");

  return `${vnpUrl}?${signData}&vnp_SecureHash=${secureHash}`;
}

export function verifyVnpayReturn(query: Record<string, string>) {
  const hashSecret = process.env.VNPAY_HASH_SECRET!;
  const secureHash = query.vnp_SecureHash;
  const params = { ...query };
  delete params.vnp_SecureHash;
  delete params.vnp_SecureHashType;

  const sorted = sortObject(params);
  const signData = new URLSearchParams(sorted).toString();
  const checkHash = crypto
    .createHmac("sha512", hashSecret)
    .update(Buffer.from(signData, "utf-8"))
    .digest("hex");

  return secureHash === checkHash && query.vnp_ResponseCode === "00";
}
