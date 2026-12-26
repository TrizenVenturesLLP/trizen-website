const intrinsicImageWidths: Record<string, number> = {
  "/lovable-uploads/trizen-logo.png": 1713,
  "/verticals/trizen-marketing.png": 1346,
  "/verticals/trizen-academy.png": 1348,
  "/verticals/trizen-community.png": 1365,
  "/startup-team.png": 1152,
  "/sme-business.png": 1152,
  "/established-business.png": 1152,
  "/products/trizen-hr-v2.jpg": 1024,
  "/products/trizen-dialog-v3.jpg": 2560,
  "/products/trizen-community.jpg": 1024,
  "/case-studies/extrahand.png": 1350,
  "/case-studies/drstethos.png": 1350,
  "/case-studies/normiloans.png": 1348,
  "/case-studies/rentomate.png": 1841,
  "/case-studies/happymomentsindia.png": 1883,
  "/products/hero-operations.jpg": 1713,
};

export function getWebpImageSource(src: string): string {
  if (!src.startsWith("/") || !/\.(?:jpe?g|png)$/i.test(src)) return src;
  return `/generated${src}.webp`;
}

export function getWebpSrcSet(src: string): string | undefined {
  const intrinsicWidth = intrinsicImageWidths[src];
  if (!intrinsicWidth) return undefined;
  const generated = [480, 960]
    .filter((candidate) => intrinsicWidth > candidate)
    .map(
      (candidate) =>
        `${getWebpImageSource(src).replace(/\.webp$/, `-${candidate}.webp`)} ${candidate}w`
    );
  generated.push(`${getWebpImageSource(src)} ${intrinsicWidth}w`);
  return generated.join(", ");
}
