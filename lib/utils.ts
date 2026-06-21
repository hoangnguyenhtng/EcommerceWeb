export const categoryMenuList = [
  { id: 1, nameKey: "smartPhones" as const, src: "/smart phone icon.png", href: "/shop/smart-phones" },
  { id: 2, nameKey: "tablets" as const, src: "/tablet icon.png", href: "/shop/tablets" },
  { id: 3, nameKey: "mouses" as const, src: "/mouse icon.png", href: "/shop/mouses" },
  { id: 4, nameKey: "cameras" as const, src: "/camera icon.png", href: "/shop/cameras" },
  { id: 5, nameKey: "smartWatches" as const, src: "/smart watch.png", href: "/shop/watches" },
  { id: 6, nameKey: "laptops" as const, src: "/laptop icon.png", href: "/shop/laptops" },
  { id: 7, nameKey: "pcs" as const, src: "/pc icon.png", href: "/shop/computers" },
  { id: 8, nameKey: "printers" as const, src: "/printers icon.png", href: "/shop/printers" },
  { id: 9, nameKey: "earbuds" as const, src: "/ear buds icon.png", href: "/shop/earbuds" },
  { id: 10, nameKey: "headphones" as const, src: "/headphone icon.png", href: "/shop/headphones" },
];

export const isValidNameOrLastname = (input: string) => /^[a-zA-Z\s\u00C0-\u1EF9]+$/.test(input);
export const isValidEmailAddressFormat = (input: string) => /^\S+@\S+\.\S+$/.test(input);
export const isValidCardNumber = (input: string) => /^\d{13,19}$/.test(input.replace(/[^0-9]/g, ""));
export const isValidCreditCardExpirationDate = (input: string) => /^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/.test(input);
export const isValidCreditCardCVVOrCVC = (input: string) => /^[0-9]{3,4}$/.test(input);
