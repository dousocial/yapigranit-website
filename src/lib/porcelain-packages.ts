export const porcelainPackages = {
  standart: { tr: "Standart", en: "Standard", de: "Standard" },
  premium: { tr: "Premium", en: "Premium", de: "Premium" },
  ozel: { tr: "Özel", en: "Custom", de: "Sonder" },
} as const;

export type PorcelainPackage = keyof typeof porcelainPackages;

export function readPackage(value: string | null): PorcelainPackage | undefined {
  return value && Object.hasOwn(porcelainPackages, value)
    ? value as PorcelainPackage
    : undefined;
}
