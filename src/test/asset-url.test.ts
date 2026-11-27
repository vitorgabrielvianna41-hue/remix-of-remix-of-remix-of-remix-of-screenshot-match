import { describe, expect, it } from "vitest";
import { assetUrl } from "@/lib/asset-url";
import city from "@/assets/vice-city-art.asset.json";
import video from "@/assets/gta-jornada-fundo.mp4.asset.json";

describe("Media on external hosting", () => {
  it("resolves images to the public gateway instead of the Vercel origin", () => {
    expect(assetUrl(city)).toBe("https://project--2c1c04cc-424b-4bec-b6b5-5e0c8cfc245c.lovable.app/__l5e/assets-v1/a9010da7-8705-4e78-a112-91acc9dd911b/vice-city-art.png");
  });

  it("resolves the background video through the same public gateway", () => {
    expect(assetUrl(video)).toBe("https://project--2c1c04cc-424b-4bec-b6b5-5e0c8cfc245c.lovable.app/__l5e/assets-v1/1d6fbd29-7c05-47fa-999a-84a1915a22ff/gta-jornada-fundo.mp4");
  });

  it("preserves already absolute URLs and ordinary local files", () => {
    expect(assetUrl({ url: "https://example.com/photo.webp" })).toBe("https://example.com/photo.webp");
    expect(assetUrl({ url: "/favicon.ico" })).toBe("/favicon.ico");
  });
});