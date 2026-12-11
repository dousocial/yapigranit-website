// next/image için özel loader: /images/... yolunu, build'de üretilen en uygun
// genişlikteki kopyaya (/_img/<genişlik>/images/....webp) çevirir.
// Kopyaları scripts/optimize-images.mjs üretir; genişlikler orada da aynı olmalı.
// Dış adresler (Unsplash vb.) ve /images dışındaki dosyalar olduğu gibi döner.
const WIDTHS = [640, 1080, 1920];

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (!src.startsWith("/images/")) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_img/${w}${src.replace(/\.(jpe?g|png|webp)$/i, ".webp")}`;
}
