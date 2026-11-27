import { describe, expect, it } from "vitest";
import { offer } from "@/lib/offer";

describe("Oferta do guia visual", () => {
  it("custa R$ 10,00", () => { expect(offer.priceInCents).toBe(1000); });
  it("inclui 150 mapas visuais", () => { expect(offer.mapCount).toBe(150); });
  it("é um pagamento único", () => { expect(offer.paymentType).toBe("single"); });
  it("oferece os 7 dias de garantia confirmados pelo vendedor", () => { expect(offer.guaranteeDays).toBe(7); });
  it("usa o checkout Wiapy informado pelo vendedor", () => { expect(offer.checkoutUrl).toBe("https://pay.wiapy.com/6b08e0ebf3f790ea29bb7b27"); });
});