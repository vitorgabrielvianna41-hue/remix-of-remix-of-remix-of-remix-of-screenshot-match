// The public asset gateway works without a Lovable preview session, including
// when the page itself is hosted on Vercel or another external host.
const assetOrigin = "https://project--2c1c04cc-424b-4bec-b6b5-5e0c8cfc245c.lovable.app";

export function assetUrl(asset: { url: string }): string {
  return asset.url.startsWith("/__l5e/assets-v1/")
    ? new URL(asset.url, assetOrigin).href
    : asset.url;
}