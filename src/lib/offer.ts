export const offer = {
  name: "150 Mapas Visuais GTA 6 — Edição Platina & 100%",
  priceInCents: 1000,
  mapCount: 150,
  guaranteeDays: 7,
  checkoutUrl: "https://pay.wiapy.com/6b08e0ebf3f790ea29bb7b27",
  paymentType: "single" as const,
};

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}